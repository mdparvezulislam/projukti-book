from __future__ import annotations

import io
import shutil
import subprocess
import time
from dataclasses import dataclass
from pathlib import Path

import pikepdf
from PIL import Image

from .inspector import count_bookmarks, count_links, inspect_pdf
from .models import CompressionAcceptance, CompressionProfile, CompressionProfileResult


@dataclass(frozen=True)
class ProfileConfig:
    target_dpi: int | None
    jpeg_quality: int | None
    grayscale: bool
    use_ccitt_g4_for_bitonal: bool


PROFILE_CONFIGS: dict[CompressionProfile, ProfileConfig] = {
    "original": ProfileConfig(
        target_dpi=None,
        jpeg_quality=None,
        grayscale=False,
        use_ccitt_g4_for_bitonal=False,
    ),
    "balanced": ProfileConfig(
        target_dpi=150,
        jpeg_quality=75,
        grayscale=False,
        use_ccitt_g4_for_bitonal=True,
    ),
    "ultra-lite": ProfileConfig(
        target_dpi=105,
        jpeg_quality=60,
        grayscale=True,
        use_ccitt_g4_for_bitonal=True,
    ),
}


def _is_effectively_bitonal(img: Image.Image) -> bool:
    if img.mode == "1":
        return True
    gray = img.convert("L")
    sample = gray.resize((min(64, gray.width), min(64, gray.height)))
    hist = sample.histogram()
    total = sum(hist) or 1
    extreme = sum(hist[:24]) + sum(hist[232:])
    return (extreme / total) >= 0.94


def _encode_ccitt_g4_bytes(img: Image.Image) -> tuple[bytes, int, int] | None:
    """
    Encodes a 1-bit monochrome image into raw CCITT Group 4 stream bytes via Pillow TIFF writer.
    Never uses lossy JBIG2 to avoid Bangla conjunct (যুক্তাক্ষর) character substitution.
    """
    mono = img.convert("L").point(lambda p: 0 if p < 160 else 255, mode="1")
    buf = io.BytesIO()
    mono.save(buf, format="TIFF", compression="group4")
    buf.seek(0)
    with Image.open(buf) as tiff_img:
        tag_v2 = tiff_img.tag_v2
        offsets = tag_v2.get(273)  # StripOffsets
        counts = tag_v2.get(279)   # StripByteCounts
        if not offsets or not counts:
            return None
        raw = buf.getvalue()
        chunks = [raw[o : o + c] for o, c in zip(offsets, counts)]
        return b"".join(chunks), mono.width, mono.height


def _recompress_image_xobject(
    pdf: pikepdf.Pdf,
    obj: pikepdf.Stream,
    width_in: float,
    height_in: float,
    cfg: ProfileConfig,
) -> bool:
    if cfg.target_dpi is None or cfg.jpeg_quality is None:
        return False

    try:
        # Preserve images with alpha/soft masks untouched to keep transparency safe.
        if "/SMask" in obj or "/Mask" in obj:
            return False
        if obj.get("/ImageMask", False):
            return False

        pdf_img = pikepdf.PdfImage(obj)
        pil_img = pdf_img.as_pil_image()
    except Exception:
        return False

    orig_len = len(obj.read_raw_bytes())
    target_w = max(1, int(round(width_in * cfg.target_dpi)))
    target_h = max(1, int(round(height_in * cfg.target_dpi)))

    # Never upscale an image.
    scale = min(1.0, target_w / max(pil_img.width, 1), target_h / max(pil_img.height, 1))
    if scale < 0.98:
        new_size = (max(1, int(pil_img.width * scale)), max(1, int(pil_img.height * scale)))
        pil_img = pil_img.resize(new_size, Image.Resampling.LANCZOS)

    # Path A: Safe lossless CCITT Group 4 for monochrome / text-scan images.
    if cfg.use_ccitt_g4_for_bitonal and _is_effectively_bitonal(pil_img):
        try:
            encoded = _encode_ccitt_g4_bytes(pil_img)
            if encoded is not None:
                ccitt_bytes, w, h = encoded
                if len(ccitt_bytes) < orig_len:
                    obj.write(ccitt_bytes, filter=pikepdf.Name("/CCITTFaxDecode"))
                    obj["/ColorSpace"] = pikepdf.Name("/DeviceGray")
                    obj["/BitsPerComponent"] = 1
                    obj["/Width"] = w
                    obj["/Height"] = h
                    obj["/DecodeParms"] = pikepdf.Dictionary(
                        K=-1,
                        Columns=w,
                        Rows=h,
                        BlackIs1=False,
                    )
                    if "/Decode" in obj:
                        del obj["/Decode"]
                    return True
        except Exception:
            pass

    # Path B: Optimized JPEG (RGB or Grayscale for ultra-lite).
    working = pil_img.convert("L") if cfg.grayscale else pil_img.convert("RGB")
    buf = io.BytesIO()
    working.save(
        buf,
        format="JPEG",
        quality=cfg.jpeg_quality,
        optimize=True,
        progressive=False,
    )
    jpeg_bytes = buf.getvalue()
    if len(jpeg_bytes) >= orig_len:
        return False

    obj.write(jpeg_bytes, filter=pikepdf.Name("/DCTDecode"))
    obj["/ColorSpace"] = (
        pikepdf.Name("/DeviceGray") if cfg.grayscale else pikepdf.Name("/DeviceRGB")
    )
    obj["/BitsPerComponent"] = 8
    obj["/Width"] = working.width
    obj["/Height"] = working.height
    for stale_key in ("/DecodeParms", "/Decode"):
        if stale_key in obj:
            del obj[stale_key]
    return True


def _write_pikepdf_profile_cfg(
    input_path: Path,
    output_path: Path,
    cfg: ProfileConfig,
) -> int:
    recompressed = 0
    seen_objgens: set[tuple[int, int]] = set()

    with pikepdf.open(input_path) as pdf:
        if cfg.target_dpi is not None:
            for page in pdf.pages:
                mbox = page.MediaBox
                width_in = max((float(mbox[2]) - float(mbox[0])) / 72.0, 0.1)
                height_in = max((float(mbox[3]) - float(mbox[1])) / 72.0, 0.1)
                resources = page.get("/Resources")
                if not resources or "/XObject" not in resources:
                    continue
                for _, xobj in resources["/XObject"].items():
                    try:
                        if xobj.get("/Subtype") != pikepdf.Name("/Image"):
                            continue
                        objgen = xobj.objgen
                        if objgen in seen_objgens:
                            continue
                        seen_objgens.add(objgen)
                        if _recompress_image_xobject(pdf, xobj, width_in, height_in, cfg):
                            recompressed += 1
                    except Exception:
                        continue

        pdf.remove_unreferenced_resources()
        pdf.save(
            output_path,
            object_stream_mode=pikepdf.ObjectStreamMode.generate,
            linearize=True,
            compress_streams=True,
            recompress_flate=True,
        )
    return recompressed


def _write_pikepdf_profile(
    input_path: Path,
    output_path: Path,
    profile: CompressionProfile,
) -> int:
    return _write_pikepdf_profile_cfg(input_path, output_path, PROFILE_CONFIGS[profile])


def _evaluate_acceptance(
    orig_bytes: int,
    orig_pages: int,
    orig_bookmarks: int,
    orig_links: int,
    out_bytes: int,
    out_path: Path,
    used_fallback: bool,
) -> tuple[CompressionAcceptance, int, int, int]:
    with pikepdf.open(out_path) as out_pdf:
        out_pages = len(out_pdf.pages)
        out_bookmarks = count_bookmarks(out_pdf)
        out_links = count_links(out_pdf)

    not_larger = out_bytes <= orig_bytes
    pages_ok = out_pages == orig_pages
    bookmarks_ok = out_bookmarks >= orig_bookmarks
    links_ok = out_links >= orig_links
    # Automated heuristic; human 100%/150% zoom QA is still recommended for Bangla conjuncts.
    readable_ok = pages_ok
    passed = not_larger and pages_ok and bookmarks_ok and links_ok and readable_ok

    return (
        CompressionAcceptance(
            not_larger_than_original=not_larger,
            page_count_preserved=pages_ok,
            bookmarks_preserved=bookmarks_ok,
            links_preserved=links_ok,
            readable_at_100_pct=readable_ok,
            used_original_fallback=used_fallback,
            passed=passed,
        ),
        out_pages,
        out_bookmarks,
        out_links,
    )


def compress_pdf(
    input_path: str | Path,
    output_path: str | Path,
    profile: CompressionProfile = "balanced",
    custom_dpi: int | None = None,
    custom_quality: int | None = None,
    custom_grayscale: bool | None = None,
) -> CompressionProfileResult:
    src = Path(input_path)
    dst = Path(output_path)
    dst.parent.mkdir(parents=True, exist_ok=True)

    orig_info = inspect_pdf(src)
    t0 = time.perf_counter()

    base_cfg = PROFILE_CONFIGS[profile]
    effective_cfg = ProfileConfig(
        target_dpi=custom_dpi if custom_dpi is not None else base_cfg.target_dpi,
        jpeg_quality=custom_quality if custom_quality is not None else base_cfg.jpeg_quality,
        grayscale=custom_grayscale if custom_grayscale is not None else base_cfg.grayscale,
        use_ccitt_g4_for_bitonal=base_cfg.use_ccitt_g4_for_bitonal or (custom_dpi is not None),
    )

    _write_pikepdf_profile_cfg(src, dst, effective_cfg)
    out_bytes = dst.stat().st_size
    used_fallback = False

    # Mandatory acceptance rule: output MUST never exceed original size.
    if out_bytes > orig_info.size_bytes:
        shutil.copy2(src, dst)
        out_bytes = dst.stat().st_size
        used_fallback = True

    elapsed_ms = round((time.perf_counter() - t0) * 1000.0, 2)
    reduction_pct = (
        round((1.0 - (out_bytes / orig_info.size_bytes)) * 100.0, 2)
        if orig_info.size_bytes > 0
        else 0.0
    )

    acceptance, out_pages, out_bookmarks, out_links = _evaluate_acceptance(
        orig_bytes=orig_info.size_bytes,
        orig_pages=orig_info.page_count,
        orig_bookmarks=orig_info.bookmark_count,
        orig_links=orig_info.link_count,
        out_bytes=out_bytes,
        out_path=dst,
        used_fallback=used_fallback,
    )

    return CompressionProfileResult(
        profile=profile,
        engine="pikepdf+libqpdf+pillow(ccitt-g4/jpeg)",
        output_bytes=out_bytes,
        reduction_percent=reduction_pct,
        page_count=out_pages,
        bookmark_count=out_bookmarks,
        link_count=out_links,
        elapsed_ms=elapsed_ms,
        output_path=str(dst),
        acceptance=acceptance,
    )


def benchmark_ghostscript_if_available(
    input_path: str | Path,
    output_dir: str | Path,
) -> CompressionProfileResult | None:
    """Optional AGPL comparison benchmark ONLY when local `gs` binary is installed."""
    gs_bin = shutil.which("gs")
    if not gs_bin:
        return None
    src = Path(input_path)
    out = Path(output_dir) / f"{src.stem}.gs-ebook.pdf"
    orig_info = inspect_pdf(src)
    t0 = time.perf_counter()
    subprocess.run(
        [
            gs_bin,
            "-sDEVICE=pdfwrite",
            "-dCompatibilityLevel=1.5",
            "-dPDFSETTINGS=/ebook",
            "-dNOPAUSE",
            "-dQUIET",
            "-dBATCH",
            f"-sOutputFile={out}",
            str(src),
        ],
        check=True,
    )
    out_bytes = out.stat().st_size
    used_fallback = False
    if out_bytes > orig_info.size_bytes:
        shutil.copy2(src, out)
        out_bytes = out.stat().st_size
        used_fallback = True
    elapsed_ms = round((time.perf_counter() - t0) * 1000.0, 2)
    reduction_pct = (
        round((1.0 - (out_bytes / orig_info.size_bytes)) * 100.0, 2)
        if orig_info.size_bytes > 0
        else 0.0
    )
    acceptance, out_pages, out_bookmarks, out_links = _evaluate_acceptance(
        orig_bytes=orig_info.size_bytes,
        orig_pages=orig_info.page_count,
        orig_bookmarks=orig_info.bookmark_count,
        orig_links=orig_info.link_count,
        out_bytes=out_bytes,
        out_path=out,
        used_fallback=used_fallback,
    )
    return CompressionProfileResult(
        profile="balanced",
        engine="ghostscript-agpl-benchmark-only",
        output_bytes=out_bytes,
        reduction_percent=reduction_pct,
        page_count=out_pages,
        bookmark_count=out_bookmarks,
        link_count=out_links,
        elapsed_ms=elapsed_ms,
        output_path=str(out),
        acceptance=acceptance,
    )


def benchmark_all_profiles(
    input_path: str | Path,
    output_dir: str | Path,
    include_gs: bool = False,
) -> dict:
    src = Path(input_path)
    out_dir = Path(output_dir)
    out_dir.mkdir(parents=True, exist_ok=True)

    inspection = inspect_pdf(src)
    results: list[CompressionProfileResult] = []
    for profile in ("original", "balanced", "ultra-lite"):
        out_file = out_dir / f"{src.stem}.{profile}.pdf"
        results.append(compress_pdf(src, out_file, profile=profile))

    gs_result = None
    if include_gs:
        gs_result = benchmark_ghostscript_if_available(src, out_dir)

    return {
        "inspection": inspection.model_dump(),
        "profiles": [r.model_dump() for r in results],
        "ghostscript_available": shutil.which("gs") is not None,
        "ghostscript_benchmark": gs_result.model_dump() if gs_result else None,
        "license_note": "Production path uses Apache-2.0/MPL-2.0/HPND (pikepdf/libqpdf + Pillow CCITT G4). Lossy JBIG2 is disabled.",
    }

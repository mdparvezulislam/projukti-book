from __future__ import annotations

from pathlib import Path
from typing import Any

import pikepdf

from .models import PdfInspection


def count_bookmarks(pdf: pikepdf.Pdf) -> int:
    total = 0

    def _walk(items: Any) -> None:
        nonlocal total
        for item in items:
            total += 1
            if getattr(item, "children", None):
                _walk(item.children)

    try:
        with pdf.open_outline() as outline:
            _walk(outline.root)
    except Exception:
        return 0
    return total


def count_links(pdf: pikepdf.Pdf) -> int:
    total = 0
    for page in pdf.pages:
        annots = page.get("/Annots")
        if not annots:
            continue
        for annot in annots:
            try:
                subtype = annot.get("/Subtype")
                if subtype == pikepdf.Name("/Link"):
                    total += 1
            except Exception:
                continue
    return total


def _page_has_text_operators(page: pikepdf.Page) -> bool:
    try:
        commands = pikepdf.parse_content_stream(page)
    except Exception:
        return False
    for _, operator in commands:
        if operator in (
            pikepdf.Operator("Tj"),
            pikepdf.Operator("TJ"),
            pikepdf.Operator("'"),
            pikepdf.Operator('"'),
        ):
            return True
    return False


def _estimate_image_stats(pdf: pikepdf.Pdf) -> tuple[int, float | None, float | None]:
    image_count = 0
    dpis: list[float] = []
    for page in pdf.pages:
        mediabox = page.MediaBox
        width_pt = float(mediabox[2]) - float(mediabox[0])
        height_pt = float(mediabox[3]) - float(mediabox[1])
        width_in = max(width_pt / 72.0, 0.1)
        height_in = max(height_pt / 72.0, 0.1)

        resources = page.get("/Resources")
        if not resources or "/XObject" not in resources:
            continue
        xobjects = resources["/XObject"]
        for _, obj in xobjects.items():
            try:
                if obj.get("/Subtype") != pikepdf.Name("/Image"):
                    continue
                image_count += 1
                w = int(obj.get("/Width", 0))
                h = int(obj.get("/Height", 0))
                if w > 0 and h > 0:
                    # Estimate assuming the image spans a typical full or half page dimension.
                    dpi_x = w / width_in
                    dpi_y = h / height_in
                    dpis.append(round(max(dpi_x, dpi_y), 1))
            except Exception:
                continue

    if not dpis:
        return image_count, None, None
    return image_count, min(dpis), max(dpis)


def inspect_pdf(pdf_path: str | Path) -> PdfInspection:
    path = Path(pdf_path)
    size_bytes = path.stat().st_size

    with pikepdf.open(path) as pdf:
        page_count = len(pdf.pages)
        bookmark_count = count_bookmarks(pdf)
        link_count = count_links(pdf)
        image_count, min_dpi, max_dpi = _estimate_image_stats(pdf)

        sample_pages = list(pdf.pages)[: min(page_count, 10)]
        text_pages = sum(1 for p in sample_pages if _page_has_text_operators(p))
        has_text_layer = text_pages > 0

        if not has_text_layer and image_count > 0:
            kind = "scanned"
        elif has_text_layer and image_count >= max(1, page_count // 2):
            kind = "hybrid"
        else:
            kind = "born-digital"

        return PdfInspection(
            filename=path.name,
            size_bytes=size_bytes,
            page_count=page_count,
            bookmark_count=bookmark_count,
            link_count=link_count,
            image_count=image_count,
            estimated_kind=kind,
            has_text_layer=has_text_layer,
            has_encrypted_flags=bool(pdf.is_encrypted),
            min_image_dpi_estimate=min_dpi,
            max_image_dpi_estimate=max_dpi,
        )

from pathlib import Path

import pikepdf

from pdf_worker.compressor import benchmark_all_profiles, compress_pdf
from pdf_worker.inspector import inspect_pdf
from pdf_worker.sample_generator import generate_sample_pdf


def test_sample_pdf_inspect_and_compress_all_profiles(tmp_path: Path) -> None:
    sample = generate_sample_pdf(tmp_path / "phy9-ch03.pdf")
    info = inspect_pdf(sample)

    assert info.page_count == 6
    assert info.bookmark_count == 6
    assert info.link_count == 6
    assert info.has_text_layer is True
    assert info.image_count == 6

    bench = benchmark_all_profiles(sample, tmp_path / "out")
    profiles = {p["profile"]: p for p in bench["profiles"]}
    assert set(profiles.keys()) == {"original", "balanced", "ultra-lite"}

    for name, result in profiles.items():
        acc = result["acceptance"]
        assert acc["passed"] is True, f"{name} failed acceptance: {acc}"
        assert acc["not_larger_than_original"] is True
        assert acc["page_count_preserved"] is True
        assert acc["bookmarks_preserved"] is True
        assert acc["links_preserved"] is True

    assert profiles["ultra-lite"]["output_bytes"] <= profiles["balanced"]["output_bytes"]
    assert profiles["balanced"]["output_bytes"] < info.size_bytes


def test_tiny_vector_pdf_never_grows(tmp_path: Path) -> None:
    tiny = tmp_path / "tiny.pdf"
    with pikepdf.Pdf.new() as pdf:
        pdf.add_blank_page(page_size=(300, 300))
        pdf.save(tiny)

    res = compress_pdf(tiny, tmp_path / "tiny-balanced.pdf", profile="balanced")
    assert res.acceptance.not_larger_than_original is True
    assert res.acceptance.passed is True
    assert res.output_bytes <= tiny.stat().st_size

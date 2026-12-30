import json
from pathlib import Path

from book_ingest.eval_runner import score_against_gold_set
from book_ingest.pipeline import (
    estimate_book_cost_usd,
    needs_reingest,
    plan_page_chunks,
    sha256_text,
)


def test_chunking_caps_at_25_pages() -> None:
    chunks = plan_page_chunks(60, chunk_size=50)
    assert chunks == [(1, 25), (26, 50), (51, 60)]
    assert plan_page_chunks(6, chunk_size=20) == [(1, 6)]


def test_cost_estimator_and_batch_discount() -> None:
    std = estimate_book_cost_usd(300, hard_stem_pages=25, batch_discount=False)
    bat = estimate_book_cost_usd(300, hard_stem_pages=25, batch_discount=True)
    assert std["total_estimated_usd"] > bat["total_estimated_usd"]
    assert std["models"]["multimodal"] == "gemini-helium"
    assert std["models"]["verify"] == "gemini-decision-2"


def test_sha256_diff_skips_unchanged_chapter() -> None:
    h1 = sha256_text("chapter-v1")
    h2 = sha256_text("chapter-v2")
    manifest = {"phy9-2026-ch03": {"content_hash": h1}}
    assert needs_reingest(manifest, "phy9-2026-ch03", h1) is False
    assert needs_reingest(manifest, "phy9-2026-ch03", h2) is True
    assert needs_reingest(manifest, "phy9-2026-ch04", h1) is True


def test_gold_set_evaluator(tmp_path: Path) -> None:
    gold_path = Path(__file__).resolve().parents[3] / "evals" / "gold-set" / "phy9-ch03-gold.json"
    gold = json.loads(gold_path.read_text(encoding="utf-8"))
    generated = [
        {"answer_index": item["expected_answer_index"], "source_citation": {"pdf_page": item["expected_page"]}}
        for item in gold["items"]
    ]
    report = score_against_gold_set(generated, gold_path)
    assert report["answer_accuracy_pct"] == 100.0
    assert report["citation_accuracy_pct"] == 100.0
    assert report["phase0_gate_passed"] is True

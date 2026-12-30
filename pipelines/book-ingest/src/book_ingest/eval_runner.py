from __future__ import annotations

import json
from pathlib import Path


def score_against_gold_set(generated_mcqs: list[dict], gold_set_path: Path) -> dict:
    """
    Compare generated MCQ list against a verified Gold Set JSON file.
    Reports answer accuracy, citation-page alignment, and Phase 0 gate (>=90%).
    """
    gold = json.loads(gold_set_path.read_text(encoding="utf-8"))
    gold_items = gold["items"]
    total = len(gold_items)

    answer_matches = 0
    citation_matches = 0
    details: list[dict] = []

    for idx, expected in enumerate(gold_items):
        candidate = generated_mcqs[idx] if idx < len(generated_mcqs) else None
        if candidate is None:
            details.append({"gold_id": expected["id"], "status": "missing"})
            continue

        ans_ok = int(candidate.get("answer_index", -1)) == int(expected["expected_answer_index"])
        page_ok = int(candidate.get("source_citation", {}).get("pdf_page", -1)) == int(
            expected["expected_page"]
        )
        if ans_ok:
            answer_matches += 1
        if page_ok:
            citation_matches += 1
        details.append(
            {
                "gold_id": expected["id"],
                "answer_ok": ans_ok,
                "citation_ok": page_ok,
            }
        )

    accuracy = round((answer_matches / total) * 100.0, 2) if total else 0.0
    citation_acc = round((citation_matches / total) * 100.0, 2) if total else 0.0
    return {
        "dataset_id": gold["dataset_id"],
        "total": total,
        "answer_matches": answer_matches,
        "citation_matches": citation_matches,
        "answer_accuracy_pct": accuracy,
        "citation_accuracy_pct": citation_acc,
        "phase0_gate_passed": answer_matches >= max(1, int(total * 0.9)) and citation_acc >= 90.0,
        "details": details,
    }

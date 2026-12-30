from __future__ import annotations

import argparse
import json
import os
from pathlib import Path

from .eval_runner import score_against_gold_set
from .pipeline import (
    estimate_book_cost_usd,
    ingest_chapter_live,
    load_manifest,
    needs_reingest,
    plan_page_chunks,
    save_manifest,
    sha256_file,
)


def main() -> None:
    parser = argparse.ArgumentParser(prog="bd-book-ingest")
    sub = parser.add_subparsers(dest="cmd", required=True)

    p_est = sub.add_parser("estimate-cost", help="Estimate one-time Gemini API ingestion cost")
    p_est.add_argument("--pages", type=int, default=300)
    p_est.add_argument("--batch", action="store_true")

    p_plan = sub.add_parser("plan-chunks", help="Split book pages into safe 10-25 page ranges")
    p_plan.add_argument("--pages", type=int, required=True)
    p_plan.add_argument("--chunk-size", type=int, default=20)

    p_eval = sub.add_parser("eval", help="Score generated MCQ JSON against a Gold Set JSON")
    p_eval.add_argument("generated_json", type=Path)
    p_eval.add_argument("gold_set_json", type=Path)

    p_ing = sub.add_parser("ingest-chapter", help="Ingest a chapter PDF using Paid/BYOK Gemini API")
    p_ing.add_argument("pdf_path", type=Path)
    p_ing.add_argument("--chapter-id", required=True)
    p_ing.add_argument("--manifest", type=Path, default=Path("data/manifest.json"))
    p_ing.add_argument("--out", type=Path, required=True)

    args = parser.parse_args()
    if args.cmd == "estimate-cost":
        print(json.dumps(estimate_book_cost_usd(args.pages, batch_discount=args.batch), indent=2))
    elif args.cmd == "plan-chunks":
        print(json.dumps({"chunks": plan_page_chunks(args.pages, args.chunk_size)}, indent=2))
    elif args.cmd == "eval":
        data = json.loads(args.generated_json.read_text(encoding="utf-8"))
        mcqs = data.get("mcqs", data if isinstance(data, list) else [])
        print(json.dumps(score_against_gold_set(mcqs, args.gold_set_json), ensure_ascii=False, indent=2))
    elif args.cmd == "ingest-chapter":
        api_key = os.getenv("GEMINI_API_KEY", "").strip()
        if not api_key:
            raise SystemExit("GEMINI_API_KEY is required for live chapter ingestion.")
        content_hash = sha256_file(args.pdf_path)
        manifest = load_manifest(args.manifest)
        if not needs_reingest(manifest, args.chapter_id, content_hash):
            print(json.dumps({"skipped": True, "reason": "SHA-256 unchanged", "chapter_id": args.chapter_id}))
            return
        extraction = ingest_chapter_live(api_key, args.pdf_path, chapter_id=args.chapter_id)
        args.out.parent.mkdir(parents=True, exist_ok=True)
        args.out.write_text(extraction.model_dump_json(indent=2), encoding="utf-8")
        manifest[args.chapter_id] = {"content_hash": content_hash, "out": str(args.out)}
        save_manifest(args.manifest, manifest)
        print(json.dumps({"ingested": True, "chapter_id": args.chapter_id, "out": str(args.out)}))


if __name__ == "__main__":
    main()

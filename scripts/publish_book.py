#!/usr/bin/env python3
"""
One-command publisher to optimize any NCTB textbook PDF and host it locally
for instant offline reading (in `apps/web-mobile/public/books/<book_id>.pdf`),
on your VPS (`data/public_books/<book_id>/`), OR print exact Cloudflare R2 upload steps.

Usage:
  uv run --directory services/pdf-worker python ../../scripts/publish_book.py \
      ~/Downloads/amar-bangla-boi-5.pdf nctb-bangla-5-2026 --profile balanced
"""
from __future__ import annotations

import argparse
import json
import shutil
from pathlib import Path

from pdf_worker.compressor import compress_pdf
from pdf_worker.inspector import inspect_pdf

ROOT = Path(__file__).resolve().parents[1]


def main() -> None:
    parser = argparse.ArgumentParser(description="Optimize and publish a textbook PDF cleanly.")
    parser.add_argument("input_pdf", type=Path, help="Path to downloaded NCTB PDF")
    parser.add_argument("book_id", help="Catalog book id (e.g. nctb-bangla-5-2026)")
    parser.add_argument("--profile", choices=["original", "balanced", "ultra-lite"], default="balanced")
    parser.add_argument("--upload-r2", action="store_true", help="Upload optimized PDF to Cloudflare R2 using R2_* env vars")
    args = parser.parse_args()

    src = args.input_pdf.expanduser().resolve()
    if not src.is_file():
        raise SystemExit(f"PDF not found: {src}")

    info = inspect_pdf(src)
    vps_dir = ROOT / "data" / "public_books" / args.book_id
    vps_dir.mkdir(parents=True, exist_ok=True)
    out_vps = vps_dir / f"{args.profile}.pdf"

    result = compress_pdf(src, out_vps, profile=args.profile)

    # Also copy into local web app public/books/ for instant zero-server dev/offline use
    web_out = ROOT / "apps" / "web-mobile" / "public" / "books" / f"{args.book_id}.pdf"
    web_out.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(out_vps, web_out)

    meta = {
        "book_id": args.book_id,
        "profile": args.profile,
        "original_bytes": info.size_bytes,
        "optimized_bytes": result.output_bytes,
        "reduction_percent": result.reduction_percent,
        "page_count": result.page_count,
        "bookmarks_preserved": result.acceptance.bookmarks_preserved,
        "links_preserved": result.acceptance.links_preserved,
        "passed": result.acceptance.passed,
        "web_path": f"/books/{args.book_id}.pdf",
        "vps_path": str(out_vps),
        "r2_upload_cmd": f"npx wrangler r2 object put bd-books/{args.book_id}.pdf --file={out_vps} --content-type=application/pdf",
        "r2_uploaded_url": None,
    }
    if args.upload_r2:
        from bd_api.storage import load_public_storage_config, upload_file_to_r2

        storage_cfg = load_public_storage_config(ROOT / "data")
        r2_url = upload_file_to_r2(out_vps, f"{args.book_id}.pdf", storage_cfg)
        meta["r2_uploaded_url"] = r2_url

    (vps_dir / "meta.json").write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(meta, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()

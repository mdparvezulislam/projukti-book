from __future__ import annotations

import argparse
import json
from pathlib import Path

from .compressor import benchmark_all_profiles, compress_pdf
from .inspector import inspect_pdf
from .sample_generator import generate_sample_pdf


def main() -> None:
    parser = argparse.ArgumentParser(
        prog="bd-pdf-worker",
        description="Inspect, generate sample PDF, and benchmark safe PDF compression profiles.",
    )
    sub = parser.add_subparsers(dest="cmd", required=True)

    p_gen = sub.add_parser("generate-sample", help="Generate 6-page Phase 0 Physics sample PDF")
    p_gen.add_argument("output", type=Path)

    p_ins = sub.add_parser("inspect", help="Inspect a PDF structure and estimate kind/DPI")
    p_ins.add_argument("input", type=Path)

    p_cmp = sub.add_parser("compress", help="Compress a PDF with one profile")
    p_cmp.add_argument("input", type=Path)
    p_cmp.add_argument("output", type=Path)
    p_cmp.add_argument("--profile", choices=["original", "balanced", "ultra-lite"], default="balanced")

    p_bench = sub.add_parser("benchmark", help="Benchmark original, balanced, ultra-lite profiles")
    p_bench.add_argument("input", type=Path)
    p_bench.add_argument("output_dir", type=Path)
    p_bench.add_argument("--include-gs", action="store_true", help="Compare against Ghostscript if installed")

    args = parser.parse_args()
    if args.cmd == "generate-sample":
        out = generate_sample_pdf(args.output)
        print(json.dumps({"generated": str(out), "size_bytes": out.stat().st_size}, indent=2))
    elif args.cmd == "inspect":
        print(inspect_pdf(args.input).model_dump_json(indent=2))
    elif args.cmd == "compress":
        print(compress_pdf(args.input, args.output, profile=args.profile).model_dump_json(indent=2))
    elif args.cmd == "benchmark":
        print(json.dumps(benchmark_all_profiles(args.input, args.output_dir, include_gs=args.include_gs), indent=2))


if __name__ == "__main__":
    main()

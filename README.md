# প্রযুক্তি বুক (bd-pdf-player) — Offline-First Interactive PDF & 3D Guidebook Platform

Phase 0 Vertical Slice & monorepo foundation for a mobile-first (Android/iOS via Capacitor + Web PWA) offline-first PDF reader and interactive Bangla guidebook platform.

## Architecture

```text
bd-pdf-player/
├── apps/
│   ├── web-mobile/            # React 19 + Vite 8 + TS + Tailwind v4 + Capacitor 9
│   │   ├── src/features/reader/    # PDF.js canvas (mobile default) + @embedpdf/viewer-react WASM
│   │   ├── src/features/guide/     # Summary, KaTeX formulas, MCQ quiz, CQ, citations, reports
│   │   ├── src/features/visual3d/  # JSON-driven Mafs 2D + Three.js/R3F 3D labs (zero eval)
│   │   ├── src/features/tutor/     # Online-only Gemini proxy chat + offline notice
│   │   ├── src/features/library/   # Offline books, live compression benchmark, Drive import
│   │   └── src/lib/storage/        # Native Capacitor FS vs Web OPFS + Dexie IndexedDB
│   └── api/                   # FastAPI gateway (Drive SSRF guard, signed URLs, rate limit, Gemini proxy)
├── services/
│   └── pdf-worker/            # Commercial-safe pikepdf/libqpdf + Pillow (CCITT G4, zero lossy JBIG2)
├── pipelines/
│   └── book-ingest/           # Chunked Gemini pipeline (gemini-3.5-flash-lite, gemini-helium, gemini-4-neon, gemini-decision-2)
├── packages/
│   └── schema/                # Shared Zod v4 + TS schemas + Physics Ch.3 seed bundle
└── evals/
    └── gold-set/              # Verified pilot Q&A gold set (phy9-ch03-gold.json)
```

## Quick Start

```bash
# 1. Shared schema build & test
pnpm --filter @bd-pdf/schema test

# 2. Python services (pdf-worker, api, book-ingest)
pnpm test:python

# 3. Generate sample PDF & compression benchmark
uv run --directory services/pdf-worker bd-pdf-worker generate-sample ../../apps/web-mobile/public/samples/phy9-ch03-sample.pdf
uv run --directory services/pdf-worker bd-pdf-worker benchmark ../../apps/web-mobile/public/samples/phy9-ch03-sample.pdf /tmp/bd-bench

# 4. Run API gateway (optional for online Drive import / AI chat / reports)
cp .env.example .env
uv run --directory apps/api uvicorn bd_api.main:app --reload --port 8000

# 5. Run Web/PWA app
pnpm dev

# 6. Build Web/PWA (with Service Worker) vs Capacitor (Service Worker disabled!)
pnpm build
pnpm build:capacitor
```

## Key Verified Design Decisions

- **No AGPL runtime dependency** in production compression: `pikepdf` (`libqpdf`) + `Pillow` (Apache/MPL/HPND). Ghostscript comparison is strictly opt-in (`--include-gs`).
- **No lossy JBIG2** (prevents Bangla conjunct / যুক্তাক্ষর character substitution); monochrome scans use **CCITT Group 4**.
- **Strict compression acceptance**: output is never larger than input (automatic original fallback), page count, bookmarks/TOC, and clickable links are verified preserved.
- **Capacitor Service Worker isolation**: `vite.config.ts` sets `__ENABLE_SERVICE_WORKER__ = false` when built with `--mode capacitor`.
- **Privacy & Gemini API**: private user Drive PDFs require Paid Tier or BYOK (`X-BYOK-Gemini-Key`). API keys never enter frontend bundles.
- **Safe visuals**: 2D (`Mafs`) and 3D (`React Three Fiber`) labs are strictly JSON-driven components — zero `eval()`.
- **Current Gemini models** (`google-genai >= 3.8.0`): `gemini-3.5-flash-lite` (bulk), `gemini-helium` (multimodal Bangla PDF), `gemini-4-neon` (hard STEM), `gemini-decision-2` (`v1beta` rubric check), `models/gemini-embedding-2` (`FileSearchStore`).

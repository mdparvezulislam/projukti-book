#!/usr/bin/env bash
# Safely clean up heavy local source PDFs, TTS cache, and temp renders after finishing a book.
# Never touches source code, packages/schema, or apps/web-mobile/dist!
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
echo "Before cleanup:"
du -sh "$ROOT/data/source_pdfs" "$ROOT/data/tts_cache" 2>/dev/null || true

rm -rf "$ROOT/data/source_pdfs/"* "$ROOT/data/tts_cache/"* 2>/dev/null || true
echo "Cleaned heavy local source PDFs and TTS cache cleanly!"

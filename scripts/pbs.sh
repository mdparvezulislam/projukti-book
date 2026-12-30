#!/usr/bin/env bash
# ==============================================================================
# pbs — Projukti Book Studio Local CLI (mirrors islamic-reel-pl hms.sh)
# Commands: doctor | bench | backup | exclude-cache | pack | build-apk
# ==============================================================================
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
APP_BUNDLE_ID="com.projuktilabs.projukti-book"
DATA_DIR="${PROJUKTI_BOOK_DATA_DIR:-$HOME/Library/Application Support/$APP_BUNDLE_ID}"
CACHE_DIR="${PROJUKTI_BOOK_CACHE_DIR:-$HOME/Library/Caches/$APP_BUNDLE_ID}"
DB_PATH="$DATA_DIR/vault/projukti_book.db"
PBS_BIN="$ROOT_DIR/target/release/pbs"

cmd="${1:-doctor}"

ensure_pbs_bin() {
  if [[ ! -x "$PBS_BIN" ]]; then
    echo "[pbs] Building Rust release binary..."
    (cd "$ROOT_DIR" && cargo build --release --bin pbs)
  fi
}

pbs_doctor() {
  echo "=== pbs doctor (Projukti Book Local Rust + Dart/Android Readiness) ==="
  echo "Arch: $(uname -m) | macOS: $(sw_vers -productVersion) | RAM: $(sysctl -n hw.memsize | awk '{printf "%.1f GB", $1/1073741824}')"
  echo "Data Dir : $DATA_DIR"
  echo "Cache Dir: $CACHE_DIR"
  echo ""

  for tool in rustc cargo node pnpm python3 uv qpdf gs ffmpeg sqlite3 tmutil flutter dart java; do
    if command -v "$tool" >/dev/null 2>&1; then
      printf "  [OK]   %-12s %s\n" "$tool" "$(command -v "$tool")"
    else
      printf "  [MISS] %-12s\n" "$tool"
    fi
  done

  echo ""
  if [[ -d "$HOME/Library/Android/sdk" ]]; then
    echo "  [OK]   Android SDK found at $HOME/Library/Android/sdk"
  else
    echo "  [MISS] Android SDK not found"
  fi
  if [[ -d "/opt/homebrew/opt/openjdk@17" ]]; then
    echo "  [OK]   OpenJDK 17 found at /opt/homebrew/opt/openjdk@17"
  fi
  if [[ -f "$DB_PATH" ]]; then
    integrity="$(sqlite3 "$DB_PATH" "PRAGMA integrity_check;" 2>/dev/null || echo "error")"
    wal_mode="$(sqlite3 "$DB_PATH" "PRAGMA journal_mode;" 2>/dev/null || echo "unknown")"
    echo "  [OK]   SQLite Vault: journal_mode=${wal_mode}, integrity=${integrity}"
  else
    echo "  [INFO] SQLite Vault not initialized yet (run: ./scripts/pbs.sh pack)"
  fi
}

case "$cmd" in
  doctor) pbs_doctor ;;
  bench)
    echo "=== pbs bench (Memory Snapshot) ==="
    ensure_pbs_bin
    "$PBS_BIN" metrics
    ;;
  backup)
    ensure_pbs_bin
    "$PBS_BIN" backup
    ;;
  exclude-cache)
    mkdir -p "$CACHE_DIR"
    tmutil addexclusion "$CACHE_DIR"
    tmutil isexcluded "$CACHE_DIR"
    ;;
  pack)
    ensure_pbs_bin
    echo "=== Step 1/3: Exporting verified TS schemas -> temp bundle JSON ==="
    mkdir -p "$CACHE_DIR/tmp_packs"
    node "$ROOT_DIR/scripts/export_packs_from_ts.mjs" "$CACHE_DIR/tmp_packs"
    echo "=== Step 2/3: Importing & validating via Rust pbs into SQLite Vault ==="
    "$PBS_BIN" import-pack "$CACHE_DIR/tmp_packs/nctb-science-5-2026.json"
    "$PBS_BIN" import-pack "$CACHE_DIR/tmp_packs/nctb-bangla-5-2026.json"
    "$PBS_BIN" import-pack "$CACHE_DIR/tmp_packs/nctb-bgs-5-2026.json"
    "$PBS_BIN" import-pack "$CACHE_DIR/tmp_packs/nctb-math-5-2026.json"
    "$PBS_BIN" import-pack "$CACHE_DIR/tmp_packs/nctb-english-5-2026.json"
    "$PBS_BIN" import-pack "$CACHE_DIR/tmp_packs/nctb-islam-5-2026.json"
    echo "=== Step 3/3: Exporting offline Android asset packs ==="
    "$PBS_BIN" export-pack nctb-science-5-2026 "$ROOT_DIR/apps/mobile-dart/assets/packs/nctb-science-5-2026"
    "$PBS_BIN" export-pack nctb-bangla-5-2026 "$ROOT_DIR/apps/mobile-dart/assets/packs/nctb-bangla-5-2026"
    "$PBS_BIN" export-pack nctb-bgs-5-2026 "$ROOT_DIR/apps/mobile-dart/assets/packs/nctb-bgs-5-2026"
    "$PBS_BIN" export-pack nctb-math-5-2026 "$ROOT_DIR/apps/mobile-dart/assets/packs/nctb-math-5-2026"
    "$PBS_BIN" export-pack nctb-english-5-2026 "$ROOT_DIR/apps/mobile-dart/assets/packs/nctb-english-5-2026"
    "$PBS_BIN" export-pack nctb-islam-5-2026 "$ROOT_DIR/apps/mobile-dart/assets/packs/nctb-islam-5-2026"
    echo "=== Done! Vault summary ==="
    "$PBS_BIN" list-books
    ;;
  build-apk)
    bash "$ROOT_DIR/scripts/build-apk.sh"
    ;;
  push-d1)
    # Pushes a verified Rust-exported pack to the Cloudflare D1 Sync Worker.
    # Defaults to the live production Worker URL and reads ~/.config/projukti-book/cf_admin_key if ADMIN_API_KEY is unset.
    CF_SYNC_URL="${CF_SYNC_URL:-https://projukti-book-sync.uniquestorebd23.workers.dev}"
    if [[ -z "${ADMIN_API_KEY:-}" && -f "$HOME/.config/projukti-book/cf_admin_key" ]]; then
      ADMIN_API_KEY="$(tr -d '\r\n' < "$HOME/.config/projukti-book/cf_admin_key")"
    fi
    : "${ADMIN_API_KEY:?Set ADMIN_API_KEY or create ~/.config/projukti-book/cf_admin_key}"
    PACK_FILE="$CACHE_DIR/tmp_packs/nctb-science-5-2026.json"
    if [[ ! -f "$PACK_FILE" ]]; then
      bash "$0" pack
    fi
    echo "[pbs] Pushing $PACK_FILE -> ${CF_SYNC_URL%/}/v1/admin/sync-pack ..."
    curl -sS -X POST "${CF_SYNC_URL%/}/v1/admin/sync-pack" \
      -H "Content-Type: application/json" \
      -H "X-Admin-Key: $ADMIN_API_KEY" \
      --data-binary "@$PACK_FILE"
    echo ""
    ;;
  *)
    echo "Usage: pbs.sh {doctor|bench|backup|exclude-cache|pack|push-d1|build-apk}"
    exit 1
    ;;
esac

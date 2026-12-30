-- Projukti Book Cloudflare D1 Schema (SQLite at the Edge)
-- Syncs books & verified chapter packs between local Rust `pbs`, Web/PWA, and Flutter/Dart Android APK.

CREATE TABLE IF NOT EXISTS books (
  book_id TEXT PRIMARY KEY,
  title_bn TEXT NOT NULL,
  title_en TEXT NOT NULL,
  subject_bn TEXT NOT NULL,
  class_label_bn TEXT NOT NULL,
  edition_year INTEGER NOT NULL,
  pdf_page_count INTEGER NOT NULL DEFAULT 0,
  pack_sha256 TEXT NOT NULL,
  chapter_count INTEGER NOT NULL DEFAULT 0,
  total_concepts INTEGER NOT NULL DEFAULT 0,
  total_mcqs INTEGER NOT NULL DEFAULT 0,
  manifest_json TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS chapters (
  chapter_id TEXT PRIMARY KEY,
  book_id TEXT NOT NULL,
  chapter_number INTEGER NOT NULL,
  title_bn TEXT NOT NULL,
  content_hash TEXT NOT NULL,
  concept_count INTEGER NOT NULL DEFAULT 0,
  mcq_count INTEGER NOT NULL DEFAULT 0,
  bundle_json TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  FOREIGN KEY (book_id) REFERENCES books(book_id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_chapters_book ON chapters(book_id, chapter_number);

CREATE TABLE IF NOT EXISTS sync_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  book_id TEXT NOT NULL,
  pack_sha256 TEXT NOT NULL,
  chapter_count INTEGER NOT NULL,
  synced_at TEXT NOT NULL
);

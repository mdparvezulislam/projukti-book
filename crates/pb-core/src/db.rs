use anyhow::{Context, Result};
use rusqlite::{params, Connection};
use std::fs;
use std::path::{Path, PathBuf};

pub const APP_BUNDLE_ID: &str = "com.projuktilabs.projukti-book";

pub struct VaultPaths {
    pub data_dir: PathBuf,
    pub cache_dir: PathBuf,
    pub db_path: PathBuf,
}

pub fn resolve_paths() -> VaultPaths {
    let data_dir = std::env::var_os("PROJUKTI_BOOK_DATA_DIR")
        .map(PathBuf::from)
        .unwrap_or_else(|| {
            dirs::data_local_dir()
                .unwrap_or_else(|| PathBuf::from("."))
                .join(APP_BUNDLE_ID)
        });
    let cache_dir = std::env::var_os("PROJUKTI_BOOK_CACHE_DIR")
        .map(PathBuf::from)
        .unwrap_or_else(|| {
            dirs::cache_dir()
                .unwrap_or_else(|| PathBuf::from("/tmp"))
                .join(APP_BUNDLE_ID)
        });
    let db_path = data_dir.join("vault").join("projukti_book.db");
    VaultPaths {
        data_dir,
        cache_dir,
        db_path,
    }
}

pub fn ensure_layout(paths: &VaultPaths) -> Result<()> {
    for sub in [
        "vault",
        "vault/books_pdf",
        "vault/packs",
        "vault/backups",
        "vault/audio_bn",
    ] {
        fs::create_dir_all(paths.data_dir.join(sub))?;
    }
    for sub in ["tmp_ocr", "tmp_pdf", "voice_drafts", "previews"] {
        fs::create_dir_all(paths.cache_dir.join(sub))?;
    }
    Ok(())
}

pub fn open_connection(db_path: &Path) -> Result<Connection> {
    if let Some(parent) = db_path.parent() {
        fs::create_dir_all(parent)?;
    }
    let conn = Connection::open(db_path)
        .with_context(|| format!("Failed to open SQLite vault '{}'", db_path.display()))?;
    conn.execute_batch(
        "PRAGMA journal_mode = WAL;
         PRAGMA synchronous = NORMAL;
         PRAGMA foreign_keys = ON;",
    )?;
    init_schema(&conn)?;
    Ok(conn)
}

pub fn init_schema(conn: &Connection) -> Result<()> {
    conn.execute_batch(
        "CREATE TABLE IF NOT EXISTS books (
            book_id TEXT PRIMARY KEY,
            title_bn TEXT NOT NULL,
            title_en TEXT NOT NULL,
            subject_bn TEXT NOT NULL,
            class_label_bn TEXT NOT NULL,
            edition_year INTEGER NOT NULL,
            pdf_page_count INTEGER NOT NULL DEFAULT 0,
            manifest_json TEXT NOT NULL,
            content_hash TEXT NOT NULL,
            updated_at TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS chapters (
            chapter_id TEXT PRIMARY KEY,
            book_id TEXT NOT NULL,
            chapter_number INTEGER NOT NULL,
            title_bn TEXT NOT NULL,
            content_hash TEXT NOT NULL,
            bundle_json TEXT NOT NULL,
            mcq_count INTEGER NOT NULL DEFAULT 0,
            concept_count INTEGER NOT NULL DEFAULT 0,
            updated_at TEXT NOT NULL,
            FOREIGN KEY (book_id) REFERENCES books(book_id) ON DELETE CASCADE
        );

        CREATE TABLE IF NOT EXISTS pipeline_stages (
            stage_key TEXT PRIMARY KEY,
            book_id TEXT NOT NULL,
            stage_name TEXT NOT NULL,
            input_hash TEXT NOT NULL,
            output_hash TEXT NOT NULL,
            output_path TEXT NOT NULL,
            updated_at TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS job_leases (
            resource_key TEXT PRIMARY KEY,
            owner_pid INTEGER NOT NULL,
            job_label TEXT NOT NULL,
            acquired_at TEXT NOT NULL,
            heartbeat_at TEXT NOT NULL,
            expires_at_epoch_sec INTEGER NOT NULL
        );",
    )?;
    Ok(())
}

pub fn record_stage(
    conn: &Connection,
    book_id: &str,
    stage_name: &str,
    input_hash: &str,
    output_hash: &str,
    output_path: &str,
) -> Result<()> {
    let key = format!("{book_id}:{stage_name}");
    let now = chrono::Utc::now().to_rfc3339();
    conn.execute(
        "INSERT INTO pipeline_stages (stage_key, book_id, stage_name, input_hash, output_hash, output_path, updated_at)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)
         ON CONFLICT(stage_key) DO UPDATE SET
           input_hash = excluded.input_hash,
           output_hash = excluded.output_hash,
           output_path = excluded.output_path,
           updated_at = excluded.updated_at",
        params![key, book_id, stage_name, input_hash, output_hash, output_path, now],
    )?;
    Ok(())
}

/// Online SQLite backup (`VACUUM INTO`) followed by `PRAGMA integrity_check`.
pub fn backup_and_verify(db_path: &Path, dest_path: &Path) -> Result<bool> {
    if let Some(parent) = dest_path.parent() {
        fs::create_dir_all(parent)?;
    }
    let conn = open_connection(db_path)?;
    conn.execute_batch("PRAGMA wal_checkpoint(TRUNCATE);")?;
    let dest_str = dest_path.to_string_lossy().replace('\'', "''");
    conn.execute_batch(&format!("VACUUM INTO '{dest_str}';"))?;
    let check_conn = Connection::open(dest_path)?;
    let status: String = check_conn.query_row("PRAGMA integrity_check;", [], |r| r.get(0))?;
    Ok(status == "ok")
}

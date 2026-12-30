use anyhow::{bail, Context, Result};
use rusqlite::{params, Connection};
use serde::{Deserialize, Serialize};
use serde_json::Value;
use sha2::{Digest, Sha256};
use std::fs;
use std::path::Path;

use crate::db;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct PackStats {
    pub book_id: String,
    pub chapter_count: usize,
    pub total_concepts: usize,
    pub total_mcqs: usize,
    pub total_short_q: usize,
    pub total_broad_q: usize,
    pub total_cqs: usize,
    pub pack_sha256: String,
}

#[derive(Debug, Clone, Serialize)]
pub struct ExportManifest {
    pub schema_version: String,
    pub generated_by: String,
    pub generated_at: String,
    pub book: Value,
    pub stats: PackStats,
    pub chapters: Vec<ExportChapterEntry>,
}

#[derive(Debug, Clone, Serialize)]
pub struct ExportChapterEntry {
    pub chapter_id: String,
    pub chapter_number: i64,
    pub title_bn: String,
    pub file: String,
    pub content_hash: String,
    pub concept_count: usize,
    pub mcq_count: usize,
}

fn sha256_str(s: &str) -> String {
    let mut h = Sha256::new();
    h.update(s.as_bytes());
    format!("sha256:{}", hex::encode(h.finalize()))
}

fn count_concepts(ch: &Value) -> usize {
    ch.get("summary_sections")
        .and_then(Value::as_array)
        .map(|secs| {
            secs.iter()
                .map(|s| {
                    s.get("points_bn")
                        .and_then(Value::as_array)
                        .map(Vec::len)
                        .unwrap_or(0)
                })
                .sum()
        })
        .unwrap_or(0)
}

/// Validates and imports a book bundle JSON (`{ "book": {...}, "chapters": [...] }`) into the SQLite Vault.
pub fn import_book_json(conn: &Connection, json_path: &Path) -> Result<PackStats> {
    let raw = fs::read_to_string(json_path)
        .with_context(|| format!("Failed to read pack JSON '{}'", json_path.display()))?;
    let root: Value = serde_json::from_str(&raw)?;
    let book = root
        .get("book")
        .context("Missing top-level 'book' object in pack JSON")?;
    let chapters = root
        .get("chapters")
        .and_then(Value::as_array)
        .context("Missing top-level 'chapters' array in pack JSON")?;

    let book_id = book
        .get("id")
        .and_then(Value::as_str)
        .context("Missing book.id")?
        .to_string();
    let title_bn = book.get("title_bn").and_then(Value::as_str).unwrap_or("");
    let title_en = book.get("title_en").and_then(Value::as_str).unwrap_or("");
    let subject_bn = book.get("subject_bn").and_then(Value::as_str).unwrap_or("");
    let class_label_bn = book
        .get("class_label_bn")
        .and_then(Value::as_str)
        .unwrap_or("");
    let edition_year = book
        .get("edition_year")
        .and_then(Value::as_i64)
        .unwrap_or(2026);
    let pdf_page_count = book
        .get("pdf_page_count")
        .and_then(Value::as_i64)
        .unwrap_or(0);

    let pack_hash = sha256_str(&raw);
    let now = chrono::Utc::now().to_rfc3339();

    conn.execute(
        "INSERT INTO books (book_id, title_bn, title_en, subject_bn, class_label_bn, edition_year, pdf_page_count, manifest_json, content_hash, updated_at)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10)
         ON CONFLICT(book_id) DO UPDATE SET
           title_bn = excluded.title_bn,
           title_en = excluded.title_en,
           subject_bn = excluded.subject_bn,
           class_label_bn = excluded.class_label_bn,
           edition_year = excluded.edition_year,
           pdf_page_count = excluded.pdf_page_count,
           manifest_json = excluded.manifest_json,
           content_hash = excluded.content_hash,
           updated_at = excluded.updated_at",
        params![
            book_id,
            title_bn,
            title_en,
            subject_bn,
            class_label_bn,
            edition_year,
            pdf_page_count,
            serde_json::to_string(book)?,
            pack_hash,
            now
        ],
    )?;

    let mut total_concepts = 0usize;
    let mut total_mcqs = 0usize;
    let mut total_short_q = 0usize;
    let mut total_broad_q = 0usize;
    let mut total_cqs = 0usize;

    for ch in chapters {
        let chapter_id = ch
            .get("chapter_id")
            .and_then(Value::as_str)
            .context("Missing chapter.chapter_id")?;
        let chapter_number = ch
            .get("chapter_number")
            .and_then(Value::as_i64)
            .unwrap_or(0);
        let ch_title = ch.get("title_bn").and_then(Value::as_str).unwrap_or("");
        let ch_hash = ch
            .get("content_hash")
            .and_then(Value::as_str)
            .map(str::to_string)
            .unwrap_or_else(|| sha256_str(&ch.to_string()));

        // Strict structural MCQ validation (matches schema rules).
        if let Some(mcqs) = ch.get("mcqs").and_then(Value::as_array) {
            for m in mcqs {
                let opts_len = m
                    .get("options")
                    .and_then(Value::as_array)
                    .map(Vec::len)
                    .unwrap_or(0);
                let ans = m.get("answer_index").and_then(Value::as_i64).unwrap_or(-1);
                if opts_len != 4 || !(0..=3).contains(&ans) {
                    bail!("Invalid MCQ in chapter '{chapter_id}': options={opts_len}, answer_index={ans}");
                }
            }
            total_mcqs += mcqs.len();
        }

        let concepts = count_concepts(ch);
        total_concepts += concepts;
        total_short_q += ch
            .get("short_questions")
            .and_then(Value::as_array)
            .map(Vec::len)
            .unwrap_or(0);
        total_broad_q += ch
            .get("broad_questions")
            .and_then(Value::as_array)
            .map(Vec::len)
            .unwrap_or(0);
        total_cqs += ch
            .get("cqs")
            .and_then(Value::as_array)
            .map(Vec::len)
            .unwrap_or(0);

        let bundle_json = serde_json::to_string(ch)?;
        let ch_mcq_count = ch
            .get("mcqs")
            .and_then(Value::as_array)
            .map(Vec::len)
            .unwrap_or(0);

        conn.execute(
            "INSERT INTO chapters (chapter_id, book_id, chapter_number, title_bn, content_hash, bundle_json, mcq_count, concept_count, updated_at)
             VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9)
             ON CONFLICT(chapter_id) DO UPDATE SET
               book_id = excluded.book_id,
               chapter_number = excluded.chapter_number,
               title_bn = excluded.title_bn,
               content_hash = excluded.content_hash,
               bundle_json = excluded.bundle_json,
               mcq_count = excluded.mcq_count,
               concept_count = excluded.concept_count,
               updated_at = excluded.updated_at",
            params![
                chapter_id,
                book_id,
                chapter_number,
                ch_title,
                ch_hash,
                bundle_json,
                ch_mcq_count as i64,
                concepts as i64,
                now
            ],
        )?;
    }

    let stats = PackStats {
        book_id: book_id.clone(),
        chapter_count: chapters.len(),
        total_concepts,
        total_mcqs,
        total_short_q,
        total_broad_q,
        total_cqs,
        pack_sha256: pack_hash.clone(),
    };
    db::record_stage(
        conn,
        &book_id,
        "import-pack",
        &pack_hash,
        &pack_hash,
        &json_path.to_string_lossy(),
    )?;
    Ok(stats)
}

/// Exports a Flutter/Dart offline-ready Android asset pack (`manifest.json` + `chapters/*.json`).
pub fn export_android_pack(
    conn: &Connection,
    book_id: &str,
    out_dir: &Path,
) -> Result<ExportManifest> {
    let (manifest_json, pack_hash): (String, String) = conn
        .query_row(
            "SELECT manifest_json, content_hash FROM books WHERE book_id = ?1",
            params![book_id],
            |row| Ok((row.get(0)?, row.get(1)?)),
        )
        .with_context(|| format!("Book '{book_id}' not found in SQLite vault"))?;
    let book: Value = serde_json::from_str(&manifest_json)?;

    let chapters_dir = out_dir.join("chapters");
    fs::create_dir_all(&chapters_dir)?;

    let mut stmt = conn.prepare(
        "SELECT chapter_id, chapter_number, title_bn, content_hash, bundle_json, mcq_count, concept_count
         FROM chapters WHERE book_id = ?1 ORDER BY chapter_number ASC",
    )?;
    let rows = stmt.query_map(params![book_id], |row| {
        Ok((
            row.get::<_, String>(0)?,
            row.get::<_, i64>(1)?,
            row.get::<_, String>(2)?,
            row.get::<_, String>(3)?,
            row.get::<_, String>(4)?,
            row.get::<_, i64>(5)?,
            row.get::<_, i64>(6)?,
        ))
    })?;

    let mut entries = Vec::new();
    let mut total_concepts = 0usize;
    let mut total_mcqs = 0usize;
    let mut total_short_q = 0usize;
    let mut total_broad_q = 0usize;
    let mut total_cqs = 0usize;

    for row in rows {
        let (chapter_id, chapter_number, title_bn, content_hash, bundle_json, mcq_count, concept_count) = row?;
        let val: Value = serde_json::from_str(&bundle_json)?;
        total_short_q += val
            .get("short_questions")
            .and_then(Value::as_array)
            .map(Vec::len)
            .unwrap_or(0);
        total_broad_q += val
            .get("broad_questions")
            .and_then(Value::as_array)
            .map(Vec::len)
            .unwrap_or(0);
        total_cqs += val
            .get("cqs")
            .and_then(Value::as_array)
            .map(Vec::len)
            .unwrap_or(0);
        total_concepts += concept_count as usize;
        total_mcqs += mcq_count as usize;

        let rel = format!("chapters/{chapter_id}.json");
        fs::write(out_dir.join(&rel), serde_json::to_string_pretty(&val)?)?;

        entries.push(ExportChapterEntry {
            chapter_id,
            chapter_number,
            title_bn,
            file: rel,
            content_hash,
            concept_count: concept_count as usize,
            mcq_count: mcq_count as usize,
        });
    }

    let stats = PackStats {
        book_id: book_id.to_string(),
        chapter_count: entries.len(),
        total_concepts,
        total_mcqs,
        total_short_q,
        total_broad_q,
        total_cqs,
        pack_sha256: pack_hash.clone(),
    };

    let manifest = ExportManifest {
        schema_version: "1.0.0".to_string(),
        generated_by: "pb-core/pbs (Rust)".to_string(),
        generated_at: chrono::Utc::now().to_rfc3339(),
        book,
        stats,
        chapters: entries,
    };

    let manifest_out = out_dir.join("manifest.json");
    let manifest_str = serde_json::to_string_pretty(&manifest)?;
    fs::write(&manifest_out, &manifest_str)?;

    db::record_stage(
        conn,
        book_id,
        "export-pack",
        &pack_hash,
        &sha256_str(&manifest_str),
        &manifest_out.to_string_lossy(),
    )?;
    Ok(manifest)
}

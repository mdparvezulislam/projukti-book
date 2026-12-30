mod db;
mod janitor;
mod pack;
mod pdf;
mod queue;
mod security;

#[cfg(test)]
mod tests;

use anyhow::{bail, Result};
use std::path::PathBuf;

fn main() {
    if let Err(err) = run() {
        eprintln!("[pbs error] {}", security::redact_secrets(&format!("{err:#}")));
        std::process::exit(1);
    }
}

fn run() -> Result<()> {
    let args: Vec<String> = std::env::args().collect();
    let cmd = args.get(1).map(String::as_str).unwrap_or("help");
    let paths = db::resolve_paths();
    db::ensure_layout(&paths)?;

    match cmd {
        "init" => {
            let conn = db::open_connection(&paths.db_path)?;
            let recovered = queue::recover_expired_leases(&conn, chrono::Utc::now().timestamp())?;
            println!(
                "{}",
                serde_json::to_string_pretty(&serde_json::json!({
                    "status": "ok",
                    "bundle_id": db::APP_BUNDLE_ID,
                    "data_dir": paths.data_dir,
                    "cache_dir": paths.cache_dir,
                    "db_path": paths.db_path,
                    "recovered_expired_leases": recovered
                }))?
            );
        }
        "metrics" => {
            let m = janitor::collect_metrics(&paths.data_dir, &paths.cache_dir);
            println!("{}", serde_json::to_string_pretty(&m)?);
        }
        "clean-cache" => {
            let freed = janitor::clean_cache_now(&paths.cache_dir)?;
            println!(
                "{}",
                serde_json::to_string_pretty(&serde_json::json!({
                    "freed_bytes": freed,
                    "cache_dir": paths.cache_dir
                }))?
            );
        }
        "backup" => {
            let ts = chrono::Utc::now().format("%Y%m%dT%H%M%SZ");
            let dest = paths
                .data_dir
                .join("vault/backups")
                .join(format!("projukti_book_{ts}.db"));
            let ok = db::backup_and_verify(&paths.db_path, &dest)?;
            println!(
                "{}",
                serde_json::to_string_pretty(&serde_json::json!({
                    "backup_path": dest,
                    "integrity_ok": ok
                }))?
            );
        }
        "compress-pdf" => {
            let input = PathBuf::from(args.get(2).ok_or_else(|| {
                anyhow::anyhow!("Usage: pbs compress-pdf <input.pdf> <output.pdf> [original|balanced|ultra-lite]")
            })?);
            let output = PathBuf::from(args.get(3).ok_or_else(|| {
                anyhow::anyhow!("Usage: pbs compress-pdf <input.pdf> <output.pdf> [original|balanced|ultra-lite]")
            })?);
            let profile = pdf::CompressionProfile::parse(
                args.get(4).map(String::as_str).unwrap_or("balanced"),
            )?;
            let conn = db::open_connection(&paths.db_path)?;
            let _lease = queue::acquire_db_lease(
                &conn,
                queue::HEAVY_JOB_RESOURCE_KEY,
                std::process::id(),
                "compress-pdf",
                queue::DEFAULT_LEASE_TTL_SEC,
                chrono::Utc::now().timestamp(),
            )?;
            let report = pdf::compress_pdf(&input, &output, profile, &paths.cache_dir.join("tmp_pdf"));
            let _ = queue::release_db_lease(&conn, queue::HEAVY_JOB_RESOURCE_KEY, std::process::id());
            println!("{}", serde_json::to_string_pretty(&report?)?);
        }
        "import-pack" => {
            let json_path = PathBuf::from(args.get(2).ok_or_else(|| {
                anyhow::anyhow!("Usage: pbs import-pack <book_bundle.json>")
            })?);
            let conn = db::open_connection(&paths.db_path)?;
            let stats = pack::import_book_json(&conn, &json_path)?;
            println!("{}", serde_json::to_string_pretty(&stats)?);
        }
        "export-pack" => {
            let book_id = args.get(2).ok_or_else(|| {
                anyhow::anyhow!("Usage: pbs export-pack <book_id> <out_dir>")
            })?;
            let out_dir = PathBuf::from(args.get(3).ok_or_else(|| {
                anyhow::anyhow!("Usage: pbs export-pack <book_id> <out_dir>")
            })?);
            let conn = db::open_connection(&paths.db_path)?;
            let manifest = pack::export_android_pack(&conn, book_id, &out_dir)?;
            println!("{}", serde_json::to_string_pretty(&manifest.stats)?);
        }
        "list-books" => {
            let conn = db::open_connection(&paths.db_path)?;
            let mut stmt = conn.prepare(
                "SELECT b.book_id, b.title_bn, b.edition_year, COUNT(c.chapter_id), COALESCE(SUM(c.mcq_count), 0), COALESCE(SUM(c.concept_count), 0)
                 FROM books b LEFT JOIN chapters c ON b.book_id = c.book_id
                 GROUP BY b.book_id ORDER BY b.book_id",
            )?;
            let list: Vec<serde_json::Value> = stmt
                .query_map([], |r| {
                    Ok(serde_json::json!({
                        "book_id": r.get::<_, String>(0)?,
                        "title_bn": r.get::<_, String>(1)?,
                        "edition_year": r.get::<_, i64>(2)?,
                        "chapters": r.get::<_, i64>(3)?,
                        "mcqs": r.get::<_, i64>(4)?,
                        "concepts": r.get::<_, i64>(5)?,
                    }))
                })?
                .filter_map(Result::ok)
                .collect();
            println!("{}", serde_json::to_string_pretty(&list)?);
        }
        "help" | "--help" | "-h" => {
            println!("pbs — Projukti Book Studio (Rust Local Processing Engine)");
            println!("Commands:");
            println!("  init                                       Initialize SQLite WAL vault & dirs");
            println!("  metrics                                    RAM, cache & vault usage snapshot");
            println!("  clean-cache                                Prune Tier-1/2 temp files (vault safe)");
            println!("  backup                                     Online VACUUM INTO + integrity_check");
            println!("  compress-pdf <in> <out> [profile]          original | balanced | ultra-lite");
            println!("  import-pack <book_bundle.json>             Validate & ingest book into SQLite");
            println!("  export-pack <book_id> <out_dir>            Export offline Android pack + SHA-256");
            println!("  list-books                                 List books in SQLite vault");
        }
        other => bail!("Unknown command '{other}'. Run `pbs help`."),
    }
    Ok(())
}

use anyhow::{bail, Result};
use serde::Serialize;
use std::fs;
use std::path::Path;
use sysinfo::System;

pub const CACHE_CAP_BYTES: u64 = 2 * 1024 * 1024 * 1024; // 2 GB Tier-2 cap
const CACHE_SUBDIRS: [&str; 4] = ["tmp_ocr", "tmp_pdf", "voice_drafts", "previews"];

#[derive(Debug, Clone, Serialize)]
pub struct SystemMetrics {
    pub ram_used_mb: u64,
    pub ram_total_mb: u64,
    pub ram_pressure_pct: f64,
    pub cache_size_bytes: u64,
    pub cache_cap_bytes: u64,
    pub vault_size_bytes: u64,
    pub exports_size_bytes: u64,
}

fn dir_size(path: &Path) -> u64 {
    let Ok(entries) = fs::read_dir(path) else {
        return 0;
    };
    entries
        .flatten()
        .map(|entry| {
            let p = entry.path();
            if p.is_dir() {
                dir_size(&p)
            } else {
                entry.metadata().map(|m| m.len()).unwrap_or(0)
            }
        })
        .sum()
}

pub fn collect_metrics(data_dir: &Path, cache_dir: &Path) -> SystemMetrics {
    let mut sys = System::new_all();
    sys.refresh_memory();
    let ram_total_mb = sys.total_memory() / (1024 * 1024);
    let ram_used_mb = sys.used_memory() / (1024 * 1024);
    let ram_pressure_pct = if ram_total_mb > 0 {
        (ram_used_mb as f64 / ram_total_mb as f64) * 100.0
    } else {
        0.0
    };

    SystemMetrics {
        ram_used_mb,
        ram_total_mb,
        ram_pressure_pct,
        cache_size_bytes: dir_size(cache_dir),
        cache_cap_bytes: CACHE_CAP_BYTES,
        vault_size_bytes: dir_size(&data_dir.join("vault")),
        exports_size_bytes: dir_size(&data_dir.join("vault").join("packs")),
    }
}

fn assert_not_vault_path(path: &Path) -> Result<()> {
    for component in path.components() {
        if component
            .as_os_str()
            .to_string_lossy()
            .eq_ignore_ascii_case("vault")
        {
            bail!(
                "Safety lock: refusing to prune protected Tier-3 vault path '{}'",
                path.display()
            );
        }
    }
    Ok(())
}

/// Cleans Tier-1 temporary PDF/OCR/audio drafts inside Cache Dir.
/// NEVER deletes anything inside the protected Tier-3 Vault (`vault/`).
pub fn clean_cache_now(cache_dir: &Path) -> Result<u64> {
    assert_not_vault_path(cache_dir)?;
    let mut freed = 0u64;
    for sub in CACHE_SUBDIRS {
        let target = cache_dir.join(sub);
        if !target.exists() {
            continue;
        }
        for entry in fs::read_dir(&target)? {
            let entry = entry?;
            let path = entry.path();
            if path.is_file() {
                freed += entry.metadata().map(|m| m.len()).unwrap_or(0);
                let _ = fs::remove_file(&path);
            } else if path.is_dir() {
                freed += dir_size(&path);
                let _ = fs::remove_dir_all(&path);
            }
        }
    }
    Ok(freed)
}

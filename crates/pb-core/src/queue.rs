use anyhow::{bail, Result};
use chrono::Utc;
use rusqlite::{params, Connection, OptionalExtension};
use serde::Serialize;

pub const HEAVY_JOB_RESOURCE_KEY: &str = "pbs_heavy_job";
pub const DEFAULT_LEASE_TTL_SEC: i64 = 180;

#[derive(Debug, Clone, Serialize, PartialEq, Eq)]
pub struct JobLeaseRecord {
    pub resource_key: String,
    pub owner_pid: u32,
    pub job_label: String,
    pub acquired_at: String,
    pub heartbeat_at: String,
    pub expires_at_epoch_sec: i64,
}

/// Recovers any crashed/stale durable SQLite job lease whose TTL has expired.
pub fn recover_expired_leases(conn: &Connection, now_epoch_sec: i64) -> Result<usize> {
    let deleted = conn.execute(
        "DELETE FROM job_leases WHERE expires_at_epoch_sec <= ?1",
        params![now_epoch_sec],
    )?;
    Ok(deleted)
}

pub fn get_db_lease(conn: &Connection, resource_key: &str) -> Result<Option<JobLeaseRecord>> {
    conn.query_row(
        "SELECT resource_key, owner_pid, job_label, acquired_at, heartbeat_at, expires_at_epoch_sec
         FROM job_leases WHERE resource_key = ?1",
        params![resource_key],
        |row| {
            Ok(JobLeaseRecord {
                resource_key: row.get(0)?,
                owner_pid: row.get(1)?,
                job_label: row.get(2)?,
                acquired_at: row.get(3)?,
                heartbeat_at: row.get(4)?,
                expires_at_epoch_sec: row.get(5)?,
            })
        },
    )
    .optional()
    .map_err(Into::into)
}

/// Acquires a single heavy-job lease inside SQLite (protects local RAM during PDF compression/AI runs).
pub fn acquire_db_lease(
    conn: &Connection,
    resource_key: &str,
    owner_pid: u32,
    job_label: &str,
    ttl_sec: i64,
    now_epoch_sec: i64,
) -> Result<JobLeaseRecord> {
    if job_label.trim().is_empty() {
        bail!("job_label must not be empty");
    }
    let expires_at = now_epoch_sec + ttl_sec.max(10);
    let now_iso = Utc::now().to_rfc3339();
    recover_expired_leases(conn, now_epoch_sec)?;

    if let Some(active) = get_db_lease(conn, resource_key)? {
        if active.owner_pid != owner_pid {
            bail!(
                "Heavy job resource '{resource_key}' is leased by pid {} ('{}') until epoch {}",
                active.owner_pid,
                active.job_label,
                active.expires_at_epoch_sec
            );
        }
    }

    conn.execute(
        "INSERT INTO job_leases (resource_key, owner_pid, job_label, acquired_at, heartbeat_at, expires_at_epoch_sec)
         VALUES (?1, ?2, ?3, ?4, ?4, ?5)
         ON CONFLICT(resource_key) DO UPDATE SET
           owner_pid = excluded.owner_pid,
           job_label = excluded.job_label,
           heartbeat_at = excluded.heartbeat_at,
           expires_at_epoch_sec = excluded.expires_at_epoch_sec",
        params![resource_key, owner_pid, job_label, now_iso, expires_at],
    )?;

    Ok(JobLeaseRecord {
        resource_key: resource_key.to_string(),
        owner_pid,
        job_label: job_label.to_string(),
        acquired_at: now_iso.clone(),
        heartbeat_at: now_iso,
        expires_at_epoch_sec: expires_at,
    })
}

pub fn release_db_lease(conn: &Connection, resource_key: &str, owner_pid: u32) -> Result<bool> {
    let changed = conn.execute(
        "DELETE FROM job_leases WHERE resource_key = ?1 AND owner_pid = ?2",
        params![resource_key, owner_pid],
    )?;
    Ok(changed > 0)
}

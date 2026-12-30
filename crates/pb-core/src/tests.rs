use crate::{db, janitor, pack, queue, security};
use std::fs;
use std::time::{SystemTime, UNIX_EPOCH};

fn temp_dir(name: &str) -> std::path::PathBuf {
    let nanos = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .unwrap()
        .as_nanos();
    let dir = std::env::temp_dir().join(format!("pb_core_test_{name}_{nanos}"));
    fs::create_dir_all(&dir).unwrap();
    dir
}

#[test]
fn secret_redaction_strips_google_keys() {
    let raw = "Error calling AIzaSyD1234567890abcdefghijklmnop failed";
    let clean = security::redact_secrets(raw);
    assert!(!clean.contains("AIzaSyD123"));
    assert!(clean.contains("[REDACTED:GOOGLE_API_KEY]"));
}

#[test]
fn job_lease_blocks_other_pid_and_recovers_expired() {
    let dir = temp_dir("lease");
    let db_path = dir.join("vault/test.db");
    let conn = db::open_connection(&db_path).unwrap();

    queue::acquire_db_lease(&conn, "pbs_heavy_job", 111, "compress", 30, 1000).unwrap();
    let blocked = queue::acquire_db_lease(&conn, "pbs_heavy_job", 222, "ocr", 30, 1010);
    assert!(blocked.is_err());

    // After TTL expires, PID 222 recovers the lease cleanly.
    let recovered = queue::acquire_db_lease(&conn, "pbs_heavy_job", 222, "ocr", 30, 1050).unwrap();
    assert_eq!(recovered.owner_pid, 222);

    assert!(queue::release_db_lease(&conn, "pbs_heavy_job", 222).unwrap());
    let _ = fs::remove_dir_all(&dir);
}

#[test]
fn import_export_pack_and_backup_integrity() {
    let dir = temp_dir("pack");
    let db_path = dir.join("vault/projukti_book.db");
    let conn = db::open_connection(&db_path).unwrap();

    let bundle_path = dir.join("sample_book.json");
    let sample = serde_json::json!({
        "book": {
            "id": "test-sci5",
            "title_bn": "প্রাথমিক বিজ্ঞান",
            "title_en": "Elementary Science",
            "subject_bn": "বিজ্ঞান",
            "class_label_bn": "পঞ্চম শ্রেণি",
            "edition_year": 2026,
            "pdf_page_count": 166
        },
        "chapters": [
            {
                "chapter_id": "test-ch01",
                "chapter_number": 1,
                "title_bn": "জীবের আবাসস্থল",
                "content_hash": "sha256:0000000000000000000000000000000000000000000000000000000000000001",
                "summary_sections": [
                    { "heading_bn": "১.১", "points_bn": ["আবাসস্থল: যেখানে জীব থাকে।"], "pdf_page": 7 }
                ],
                "mcqs": [
                    {
                        "id": "m1",
                        "question": "জলজ উদ্ভিদের বৈশিষ্ট্য কোনটি?",
                        "options": ["পাতা পুরু", "বায়ুকুঠুরি", "কাঁটা", "নখর"],
                        "answer_index": 1,
                        "explanation_bn": "বায়ুকুঠুরি ভাসতে সাহায্য করে।",
                        "source_citation": { "pdf_page": 16, "quote_bn": "বায়ুকুঠুরি" }
                    }
                ],
                "short_questions": [],
                "broad_questions": [],
                "cqs": []
            }
        ]
    });
    fs::write(&bundle_path, serde_json::to_string(&sample).unwrap()).unwrap();

    let stats = pack::import_book_json(&conn, &bundle_path).unwrap();
    assert_eq!(stats.chapter_count, 1);
    assert_eq!(stats.total_concepts, 1);
    assert_eq!(stats.total_mcqs, 1);

    let out_pack = dir.join("android_pack");
    let manifest = pack::export_android_pack(&conn, "test-sci5", &out_pack).unwrap();
    assert_eq!(manifest.chapters.len(), 1);
    assert!(out_pack.join("manifest.json").exists());
    assert!(out_pack.join("chapters/test-ch01.json").exists());

    let backup_path = dir.join("vault/backups/bkp.db");
    assert!(db::backup_and_verify(&db_path, &backup_path).unwrap());

    // Janitor MUST refuse to delete vault paths.
    assert!(janitor::clean_cache_now(&dir.join("vault")).is_err());

    let _ = fs::remove_dir_all(&dir);
}

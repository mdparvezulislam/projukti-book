from pathlib import Path

from fastapi.testclient import TestClient

from bd_api.config import Settings
from bd_api.drive import DriveFetchError, extract_drive_file_id
from bd_api.main import create_app
from bd_api.security import create_signed_token, verify_signed_token


def test_drive_id_extraction_and_ssrf_guard() -> None:
    assert extract_drive_file_id("https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrStUv/view") == "1AbCdEfGhIjKlMnOpQrStUv"
    assert extract_drive_file_id("https://drive.google.com/file/d/1tl5r94UF_9NeFC9poSv5Fdv3pTF_Qr_g/view?usp=drive_link") == "1tl5r94UF_9NeFC9poSv5Fdv3pTF_Qr_g"
    assert extract_drive_file_id("https://drive.google.com/open?id=1AbCdEfGhIjKlMnOpQrStUv") == "1AbCdEfGhIjKlMnOpQrStUv"
    assert extract_drive_file_id("1AbCdEfGhIjKlMnOpQrStUv") == "1AbCdEfGhIjKlMnOpQrStUv"

    for bad in [
        "http://169.254.169.254/latest/meta-data/",
        "https://evil.example.com/file/d/1AbCdEfGhIjKlMnOpQrStUv/view",
        "http://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrStUv/view",
    ]:
        try:
            extract_drive_file_id(bad)
            raise AssertionError(f"Should have rejected {bad}")
        except DriveFetchError:
            pass


def test_signed_url_token_and_tamper_resistance() -> None:
    token, _ = create_signed_token("u1/drv-abc", "balanced", "secret123", ttl_seconds=60)
    assert verify_signed_token("u1/drv-abc", "balanced", token, "secret123") is True
    assert verify_signed_token("u1/drv-abc", "ultra-lite", token, "secret123") is False
    assert verify_signed_token("u2/drv-abc", "balanced", token, "secret123") is False
    assert verify_signed_token("u1/drv-abc", "balanced", token, "wrong-secret") is False

    expired, _ = create_signed_token("u1/drv-abc", "balanced", "secret123", ttl_seconds=-10)
    assert verify_signed_token("u1/drv-abc", "balanced", expired, "secret123") is False


def test_api_endpoints_security_reports_and_private_delete(tmp_path: Path) -> None:
    settings = Settings(storage_root=tmp_path, signing_secret="test-secret", gemini_api_key="")
    client = TestClient(create_app(settings))

    health = client.get("/health")
    assert health.status_code == 200
    assert health.headers["x-content-type-options"] == "nosniff"
    assert health.headers["x-frame-options"] == "DENY"

    # SSRF rejected
    bad_drive = client.post("/api/drive/parse", json={"drive_url_or_id": "https://attacker.tld/x.pdf"})
    assert bad_drive.status_code == 400

    # AI chat returns 503 cleanly when no key configured
    chat = client.post(
        "/api/ai/chat",
        json={"book_id": "nctb-phy-9-2026", "question": "জড়তা কী?"},
    )
    assert chat.status_code == 503

    # Report persistence
    rpt = client.post(
        "/api/reports",
        json={
            "book_id": "nctb-phy-9-2026",
            "chapter_id": "phy9-2026-ch03",
            "item_id": "phy9-2026-ch03-mcq-01",
            "item_type": "mcq",
            "reason": "wrong-answer",
            "note": "Check page 1 quote",
        },
        headers={"X-User-Id": "student01"},
    )
    assert rpt.status_code == 200
    assert rpt.json()["saved"] is True
    assert (tmp_path / "reports" / "issues.jsonl").is_file()

    # Private book 1-click delete
    book_dir = tmp_path / "private" / "student01" / "drv-123456"
    book_dir.mkdir(parents=True)
    (book_dir / "balanced.pdf").write_bytes(b"%PDF-1.4\n")
    token, _ = create_signed_token("student01/drv-123456", "balanced", "test-secret", 300)
    dl = client.get(
        f"/api/private/books/drv-123456/file?profile=balanced&token={token}",
        headers={"X-User-Id": "student01"},
    )
    assert dl.status_code == 200
    assert dl.content.startswith(b"%PDF-")

    dele = client.delete("/api/private/books/drv-123456", headers={"X-User-Id": "student01"})
    assert dele.status_code == 200
    assert not book_dir.exists()


def test_public_book_pdf_upload_compress_and_range_serve(tmp_path: Path) -> None:
    from pdf_worker.sample_generator import generate_sample_pdf

    sample_pdf = generate_sample_pdf(tmp_path / "sample.pdf")
    settings = Settings(storage_root=tmp_path, signing_secret="test-secret", gemini_api_key="")
    client = TestClient(create_app(settings))

    with sample_pdf.open("rb") as fh:
        up = client.post(
            "/api/books/nctb-test-book/upload?profile=balanced",
            files={"file": ("sample.pdf", fh, "application/pdf")},
        )
    assert up.status_code == 200
    body = up.json()
    assert body["page_count"] == 6
    assert body["acceptance"]["passed"] is True

    dl = client.get("/api/books/nctb-test-book/pdf?profile=balanced")
    assert dl.status_code == 200
    assert dl.headers["accept-ranges"] == "bytes"
    assert "immutable" in dl.headers["cache-control"]
    assert dl.content.startswith(b"%PDF-")

    meta = client.get("/api/books/nctb-test-book/meta")
    assert meta.status_code == 200
    assert meta.json()["book_id"] == "nctb-test-book"


def test_admin_auth_lock_on_upload_and_delete(tmp_path: Path) -> None:
    from pdf_worker.sample_generator import generate_sample_pdf

    sample_pdf = generate_sample_pdf(tmp_path / "admin_sample.pdf")
    settings = Settings(
        storage_root=tmp_path,
        signing_secret="test-secret",
        gemini_api_key="",
        admin_api_key="super-secret-admin-key",
    )
    client = TestClient(create_app(settings))

    # Missing key -> 401
    with sample_pdf.open("rb") as fh:
        r_missing = client.post(
            "/api/books/nctb-locked/upload?profile=balanced",
            files={"file": ("admin_sample.pdf", fh, "application/pdf")},
        )
    assert r_missing.status_code == 401

    # Wrong key -> 401
    with sample_pdf.open("rb") as fh:
        r_wrong = client.post(
            "/api/books/nctb-locked/upload?profile=balanced",
            headers={"X-Admin-Key": "wrong-key"},
            files={"file": ("admin_sample.pdf", fh, "application/pdf")},
        )
    assert r_wrong.status_code == 401

    # Valid key -> 200
    with sample_pdf.open("rb") as fh:
        r_ok = client.post(
            "/api/books/nctb-locked/upload?profile=balanced",
            headers={"X-Admin-Key": "super-secret-admin-key"},
            files={"file": ("admin_sample.pdf", fh, "application/pdf")},
        )
    assert r_ok.status_code == 200

    # Delete without key -> 401, with key -> 200
    assert client.delete("/api/books/nctb-locked").status_code == 401
    r_del = client.delete(
        "/api/books/nctb-locked",
        headers={"X-Admin-Key": "super-secret-admin-key"},
    )
    assert r_del.status_code == 200
    assert r_del.json()["deleted"] is True

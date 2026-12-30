from __future__ import annotations

import re
from pathlib import Path
from urllib.parse import parse_qs, urlparse

import httpx

DRIVE_FILE_ID_RE = re.compile(r"^[a-zA-Z0-9_-]{10,128}$")
DRIVE_PATH_RE = re.compile(r"/file/d/([a-zA-Z0-9_-]{10,128})")
ALLOWED_DRIVE_HOSTS = {"drive.google.com", "docs.google.com", "www.googleapis.com"}
PDF_MAGIC = b"%PDF-"


class DriveFetchError(ValueError):
    """Raised when a Google Drive link or fetched file fails validation."""


def extract_drive_file_id(url_or_id: str) -> str:
    raw = url_or_id.strip()
    if not raw:
        raise DriveFetchError("Empty Google Drive URL or file ID.")

    if DRIVE_FILE_ID_RE.match(raw):
        return raw

    parsed = urlparse(raw)
    if parsed.scheme != "https":
        raise DriveFetchError("Only https:// Google Drive links are allowed.")
    host = (parsed.hostname or "").lower()
    if host not in ALLOWED_DRIVE_HOSTS:
        raise DriveFetchError(
            f"Unsupported host '{host}'. Only Google Drive URLs are allowed (SSRF protection)."
        )

    match = DRIVE_PATH_RE.search(parsed.path)
    if match:
        return match.group(1)

    qs = parse_qs(parsed.query)
    if "id" in qs and qs["id"] and DRIVE_FILE_ID_RE.match(qs["id"][0]):
        return qs["id"][0]

    raise DriveFetchError("Could not extract a valid Google Drive fileId from URL.")


async def download_drive_pdf(
    url_or_id: str,
    dest_path: Path,
    max_bytes: int,
    oauth_token: str | None = None,
    drive_api_key: str | None = None,
) -> Path:
    file_id = extract_drive_file_id(url_or_id)
    dest_path.parent.mkdir(parents=True, exist_ok=True)

    headers: dict[str, str] = {}
    if oauth_token:
        target_url = f"https://www.googleapis.com/drive/v3/files/{file_id}?alt=media"
        headers["Authorization"] = f"Bearer {oauth_token}"
    elif drive_api_key:
        target_url = f"https://www.googleapis.com/drive/v3/files/{file_id}?alt=media&key={drive_api_key}"
    else:
        target_url = f"https://drive.google.com/uc?export=download&id={file_id}"

    total = 0
    first_chunk = b""
    async with httpx.AsyncClient(timeout=60.0, follow_redirects=True) as client:
        async with client.stream("GET", target_url, headers=headers) as resp:
            if resp.status_code != 200:
                raise DriveFetchError(
                    f"Google Drive returned HTTP {resp.status_code}. Check file sharing or OAuth token."
                )
            with dest_path.open("wb") as fh:
                async for chunk in resp.aiter_bytes(chunk_size=65536):
                    if not first_chunk:
                        first_chunk = chunk[:16]
                        if not first_chunk.startswith(PDF_MAGIC):
                            preview = chunk[:2048].decode("utf-8", errors="ignore")
                            dest_path.unlink(missing_ok=True)
                            if "quota exceeded" in preview.lower():
                                raise DriveFetchError(
                                    "Google Drive download quota exceeded for this public file link. "
                                    "Use an OAuth v3 token, an official NCTB mirror, or attach the local PDF directly."
                                )
                            raise DriveFetchError(
                                "Fetched content is not a valid PDF (missing %PDF- header). "
                                "Large Drive files may require OAuth v3 API download."
                            )
                    total += len(chunk)
                    if total > max_bytes:
                        dest_path.unlink(missing_ok=True)
                        raise DriveFetchError(f"PDF exceeds size limit ({max_bytes} bytes).")
                    fh.write(chunk)

    if total == 0:
        dest_path.unlink(missing_ok=True)
        raise DriveFetchError("Downloaded file is empty.")
    return dest_path

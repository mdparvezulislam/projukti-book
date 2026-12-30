from __future__ import annotations

import os
from dataclasses import dataclass
from pathlib import Path


@dataclass(frozen=True)
class PublicPdfStorageConfig:
    local_books_dir: Path
    r2_public_base_url: str = ""
    r2_endpoint_url: str = ""
    r2_bucket: str = ""
    r2_access_key_id: str = ""
    r2_secret_access_key: str = ""

    @property
    def r2_configured(self) -> bool:
        return bool(
            self.r2_endpoint_url
            and self.r2_bucket
            and self.r2_access_key_id
            and self.r2_secret_access_key
        )


def load_public_storage_config(storage_root: Path) -> PublicPdfStorageConfig:
    books_dir = storage_root / "public_books"
    books_dir.mkdir(parents=True, exist_ok=True)
    return PublicPdfStorageConfig(
        local_books_dir=books_dir,
        r2_public_base_url=os.getenv("R2_PUBLIC_BASE_URL", "").rstrip("/"),
        r2_endpoint_url=os.getenv("R2_ENDPOINT_URL", "").rstrip("/"),
        r2_bucket=os.getenv("R2_BUCKET", ""),
        r2_access_key_id=os.getenv("R2_ACCESS_KEY_ID", ""),
        r2_secret_access_key=os.getenv("R2_SECRET_ACCESS_KEY", ""),
    )


def public_pdf_path(cfg: PublicPdfStorageConfig, book_id: str, profile: str = "balanced") -> Path:
    return cfg.local_books_dir / book_id / f"{profile}.pdf"


def public_pdf_meta_path(cfg: PublicPdfStorageConfig, book_id: str) -> Path:
    return cfg.local_books_dir / book_id / "meta.json"


def upload_file_to_r2(
    local_path: Path,
    object_key: str,
    cfg: PublicPdfStorageConfig,
    content_type: str = "application/pdf",
) -> str:
    """
    Upload a compressed PDF to Cloudflare R2 (S3-compatible API).
    Requires optional dependency `boto3` (`uv sync --extra r2`).
    """
    if not cfg.r2_configured:
        raise RuntimeError(
            "Cloudflare R2 env vars missing (R2_ENDPOINT_URL, R2_BUCKET, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY)."
        )
    if not local_path.is_file():
        raise FileNotFoundError(f"File not found for R2 upload: {local_path}")

    try:
        import boto3  # type: ignore[import-not-found]
    except ImportError as exc:
        raise RuntimeError("boto3 is not installed. Run: uv sync --extra r2") from exc

    client = boto3.client(
        "s3",
        endpoint_url=cfg.r2_endpoint_url,
        aws_access_key_id=cfg.r2_access_key_id,
        aws_secret_access_key=cfg.r2_secret_access_key,
        region_name="auto",
    )
    client.upload_file(
        str(local_path),
        cfg.r2_bucket,
        object_key,
        ExtraArgs={
            "ContentType": content_type,
            "CacheControl": "public, max-age=31536000, immutable",
        },
    )
    if cfg.r2_public_base_url:
        return f"{cfg.r2_public_base_url}/{object_key.lstrip('/')}"
    return f"s3://{cfg.r2_bucket}/{object_key.lstrip('/')}"

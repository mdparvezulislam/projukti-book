from __future__ import annotations

import os
from dataclasses import dataclass, field
from pathlib import Path

from dotenv import load_dotenv

load_dotenv()


@dataclass(frozen=True)
class Settings:
    storage_root: Path = field(
        default_factory=lambda: Path(os.getenv("STORAGE_ROOT", "./data")).resolve()
    )
    allowed_origins: tuple[str, ...] = field(
        default_factory=lambda: tuple(
            o.strip()
            for o in os.getenv(
                "ALLOWED_ORIGINS",
                "http://localhost:5173,http://127.0.0.1:5173,http://localhost:4173,http://127.0.0.1:4173,capacitor://localhost,http://localhost",
            ).split(",")
            if o.strip()
        )
    )
    signing_secret: str = field(
        default_factory=lambda: os.getenv("SIGNING_SECRET", "dev-only-secret-change-in-prod")
    )
    signed_url_ttl_seconds: int = field(
        default_factory=lambda: int(os.getenv("SIGNED_URL_TTL_SECONDS", "900"))
    )
    rate_limit_per_minute: int = field(
        default_factory=lambda: int(os.getenv("RATE_LIMIT_PER_MINUTE", "60"))
    )
    max_pdf_upload_bytes: int = field(
        default_factory=lambda: int(os.getenv("MAX_PDF_UPLOAD_BYTES", str(100 * 1024 * 1024)))
    )
    gemini_api_key: str = field(default_factory=lambda: os.getenv("GEMINI_API_KEY", ""))
    gemini_allow_private_free_tier: bool = field(
        default_factory=lambda: os.getenv("GEMINI_ALLOW_PRIVATE_FREE_TIER", "false").lower() == "true"
    )
    gemini_daily_budget_usd: float = field(
        default_factory=lambda: float(os.getenv("GEMINI_DAILY_BUDGET_USD", "2.00"))
    )
    google_drive_api_key: str = field(default_factory=lambda: os.getenv("GOOGLE_DRIVE_API_KEY", ""))
    admin_api_key: str = field(default_factory=lambda: os.getenv("ADMIN_API_KEY", ""))

    @property
    def private_dir(self) -> Path:
        return self.storage_root / "private"

    @property
    def reports_dir(self) -> Path:
        return self.storage_root / "reports"

    @property
    def tts_cache_dir(self) -> Path:
        return self.storage_root / "tts_cache"

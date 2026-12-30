from __future__ import annotations

from typing import Literal

from pydantic import BaseModel, Field

CompressionProfile = Literal["original", "balanced", "ultra-lite"]


class PdfInspection(BaseModel):
    filename: str
    size_bytes: int = Field(ge=0)
    page_count: int = Field(ge=0)
    bookmark_count: int = Field(ge=0)
    link_count: int = Field(ge=0)
    image_count: int = Field(ge=0)
    estimated_kind: Literal["born-digital", "scanned", "hybrid"]
    has_text_layer: bool
    has_encrypted_flags: bool
    min_image_dpi_estimate: float | None = None
    max_image_dpi_estimate: float | None = None


class CompressionAcceptance(BaseModel):
    not_larger_than_original: bool
    page_count_preserved: bool
    bookmarks_preserved: bool
    links_preserved: bool
    readable_at_100_pct: bool
    used_original_fallback: bool
    passed: bool


class CompressionProfileResult(BaseModel):
    profile: CompressionProfile
    engine: str
    output_bytes: int = Field(ge=0)
    reduction_percent: float
    page_count: int = Field(ge=0)
    bookmark_count: int = Field(ge=0)
    link_count: int = Field(ge=0)
    elapsed_ms: float = Field(ge=0)
    output_path: str | None = None
    acceptance: CompressionAcceptance

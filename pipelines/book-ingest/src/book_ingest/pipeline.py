from __future__ import annotations

import hashlib
import json
from dataclasses import dataclass
from pathlib import Path
from typing import Literal

import pikepdf
from pydantic import BaseModel, Field

# Current Gemini API models (updated per Gemini API docs):
MODEL_BULK = "gemini-3.5-flash-lite"       # Bulk summary / MCQ JSON
MODEL_MULTIMODAL = "gemini-helium"         # Bangla PDF + diagrams + 3D spec (preferred over gemini-4-hydrogen)
MODEL_HARD_STEM = "gemini-4-neon"          # Hard STEM proofs / derivations on demand
MODEL_DECISION = "gemini-decision-2"       # Calibrated rubric verification (v1beta)
MODEL_EMBEDDING = "models/gemini-embedding-2"


@dataclass(frozen=True)
class ModelPricingPerMillion:
    input_usd: float
    output_usd: float


PRICING_TABLE: dict[str, ModelPricingPerMillion] = {
    MODEL_BULK: ModelPricingPerMillion(input_usd=0.30, output_usd=2.50),
    MODEL_MULTIMODAL: ModelPricingPerMillion(input_usd=1.50, output_usd=7.50),
    MODEL_HARD_STEM: ModelPricingPerMillion(input_usd=3.00, output_usd=15.00),
}


class SourceCitation(BaseModel):
    pdf_page: int = Field(ge=1)
    quote_bn: str = Field(min_length=1)


class GeneratedMcq(BaseModel):
    id: str
    question: str
    options: list[str] = Field(min_length=4, max_length=4)
    answer_index: int = Field(ge=0, le=3)
    explanation_bn: str
    difficulty: Literal["easy", "medium", "hard"] = "medium"
    source_citation: SourceCitation
    ai_generated: bool = True
    reviewed: bool = False
    reviewed_by: str | None = None
    model_version: str = MODEL_BULK
    prompt_version: str = "v1.0.0"
    content_hash: str


class ChapterExtraction(BaseModel):
    title_bn: str
    summary_points_bn: list[str]
    mcqs: list[GeneratedMcq]


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(65536), b""):
            h.update(chunk)
    return f"sha256:{h.hexdigest()}"


def sha256_text(text: str) -> str:
    return f"sha256:{hashlib.sha256(text.encode('utf-8')).hexdigest()}"


def plan_page_chunks(total_pages: int, chunk_size: int = 20) -> list[tuple[int, int]]:
    """Never send a 300-page book in one call; split into 10-25 page ranges."""
    if total_pages <= 0:
        return []
    safe_size = max(1, min(chunk_size, 25))
    chunks: list[tuple[int, int]] = []
    start = 1
    while start <= total_pages:
        end = min(total_pages, start + safe_size - 1)
        chunks.append((start, end))
        start = end + 1
    return chunks


def split_pdf_chunk(src_pdf: Path, start_page: int, end_page: int, out_pdf: Path) -> Path:
    out_pdf.parent.mkdir(parents=True, exist_ok=True)
    with pikepdf.open(src_pdf) as pdf:
        chunk = pikepdf.Pdf.new()
        for page_idx in range(start_page - 1, min(end_page, len(pdf.pages))):
            chunk.pages.append(pdf.pages[page_idx])
        chunk.save(out_pdf)
    return out_pdf


def estimate_book_cost_usd(
    page_count: int,
    hard_stem_pages: int = 25,
    batch_discount: bool = False,
) -> dict:
    """Transparent one-time cost estimate matching our planning sheet."""
    input_tokens_per_page = 500  # conservative multimodal PDF page estimate
    total_input_m = (page_count * input_tokens_per_page) / 1_000_000
    hard_input_m = (min(hard_stem_pages, page_count) * input_tokens_per_page) / 1_000_000

    bulk_cost = total_input_m * PRICING_TABLE[MODEL_BULK].input_usd + (total_input_m * 0.6) * PRICING_TABLE[MODEL_BULK].output_usd
    mm_cost = total_input_m * PRICING_TABLE[MODEL_MULTIMODAL].input_usd + (total_input_m * 0.4) * PRICING_TABLE[MODEL_MULTIMODAL].output_usd
    stem_cost = hard_input_m * PRICING_TABLE[MODEL_HARD_STEM].input_usd + (hard_input_m * 0.5) * PRICING_TABLE[MODEL_HARD_STEM].output_usd
    # Decision model: ~0 output tokens ($0.10 / 1M input tokens)
    verify_cost = total_input_m * 0.10

    multiplier = 0.5 if batch_discount else 1.0
    total = (bulk_cost + mm_cost + verify_cost) * multiplier + stem_cost
    return {
        "page_count": page_count,
        "batch_discount": batch_discount,
        "bulk_pass_usd": round(bulk_cost * multiplier, 4),
        "multimodal_pass_usd": round(mm_cost * multiplier, 4),
        "verify_pass_usd": round(verify_cost * multiplier, 4),
        "hard_stem_pass_usd": round(stem_cost, 4),
        "total_estimated_usd": round(total, 4),
        "models": {
            "bulk": MODEL_BULK,
            "multimodal": MODEL_MULTIMODAL,
            "hard_stem": MODEL_HARD_STEM,
            "verify": MODEL_DECISION,
            "embedding": MODEL_EMBEDDING,
        },
    }


def load_manifest(manifest_path: Path) -> dict[str, dict]:
    if not manifest_path.is_file():
        return {}
    return json.loads(manifest_path.read_text(encoding="utf-8"))


def save_manifest(manifest_path: Path, manifest: dict[str, dict]) -> None:
    manifest_path.parent.mkdir(parents=True, exist_ok=True)
    manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")


def needs_reingest(manifest: dict[str, dict], chapter_id: str, content_hash: str) -> bool:
    entry = manifest.get(chapter_id)
    if not entry:
        return True
    return entry.get("content_hash") != content_hash


def verify_mcq_with_decisions_api(api_key: str, mcq: GeneratedMcq) -> dict:
    """Calibrated verification using Gemini Decision 2 (`v1beta`)."""
    from google import genai

    client = genai.Client(api_key=api_key, http_options={"api_version": "v1beta"})
    payload = (
        f"Question: {mcq.question}\n"
        f"Options: {mcq.options}\n"
        f"Marked Answer: {mcq.options[mcq.answer_index]}\n"
        f"Explanation: {mcq.explanation_bn}\n"
        f"Quoted Source (p.{mcq.source_citation.pdf_page}): {mcq.source_citation.quote_bn}"
    )
    result = client.decisions.create(
        model=MODEL_DECISION,
        input=payload,
        questions={
            "answer_supported_by_quote": {
                "type": "noul",
                "instructions": "Is the marked answer factually accurate and supported by the quoted source?",
            }
        },
    )
    ans = result.answers["answer_supported_by_quote"]
    return {
        "p_supported": float(ans.noul),
        "confidence": float(ans.confidence),
        "model": MODEL_DECISION,
    }


def index_pdf_in_file_search_store(api_key: str, pdf_path: Path, store_display_name: str) -> str:
    """Create a persistent FileSearchStore backed by models/gemini-embedding-2."""
    import time
    from google import genai

    client = genai.Client(api_key=api_key)
    store = client.file_search_stores.create(
        config={
            "display_name": store_display_name,
            "embedding_model": MODEL_EMBEDDING,
        }
    )
    op = client.file_search_stores.upload_to_file_search_store(
        file=str(pdf_path),
        file_search_store_name=store.name,
        config={"display_name": pdf_path.name},
    )
    while not op.done:
        time.sleep(3)
        op = client.operations.get(op)
    return store.name


def ingest_chapter_live(
    api_key: str,
    pdf_path: Path,
    chapter_id: str,
    prompt_version: str = "v1.0.0",
) -> ChapterExtraction:
    """Upload a single chapter PDF (<=25 pages) via Files API and extract structured Bangla JSON."""
    from google import genai

    client = genai.Client(api_key=api_key)
    uploaded = client.files.upload(file=str(pdf_path))
    interaction = client.interactions.create(
        model=MODEL_MULTIMODAL,
        input=[
            {"type": "document", "uri": uploaded.uri, "mime_type": "application/pdf"},
            {
                "type": "text",
                "text": (
                    "এই NCTB বাংলা অধ্যায়টি পড়ো এবং JSON স্কিমা অনুযায়ী সারাংশ ও ১০টি MCQ তৈরি করো। "
                    "প্রতিটি MCQ-তে সঠিক pdf_page নম্বর ও বই থেকে সরাসরি ছোট quote_bn দাও। "
                    f"chapter_id={chapter_id}, prompt_version={prompt_version}."
                ),
            },
        ],
        response_format={
            "type": "text",
            "mime_type": "application/json",
            "schema": ChapterExtraction.model_json_schema(),
        },
    )
    extraction = ChapterExtraction.model_validate_json(interaction.output_text)
    for mcq in extraction.mcqs:
        mcq.model_version = MODEL_MULTIMODAL
        mcq.prompt_version = prompt_version
        mcq.content_hash = sha256_text(f"{mcq.question}|{mcq.options}|{mcq.answer_index}")
    return extraction

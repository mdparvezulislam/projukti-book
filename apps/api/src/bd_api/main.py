from __future__ import annotations

import hashlib
import hmac
import json
import re
import shutil
import uuid
from datetime import datetime, timezone
from pathlib import Path
from typing import Literal

from fastapi import Depends, FastAPI, File, Header, HTTPException, Query, Request, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse
from pydantic import BaseModel, Field

from pdf_worker.compressor import compress_pdf
from pdf_worker.inspector import inspect_pdf

from .config import Settings
from .drive import DriveFetchError, download_drive_pdf, extract_drive_file_id
from .security import SlidingWindowRateLimiter, create_signed_token, verify_signed_token
from .storage import load_public_storage_config, public_pdf_meta_path, public_pdf_path

SAFE_ID_RE = re.compile(r"^[a-zA-Z0-9_-]{3,80}$")


class DriveRequest(BaseModel):
    drive_url_or_id: str = Field(min_length=5, max_length=512)
    profile: Literal["original", "balanced", "ultra-lite"] = "balanced"
    oauth_token: str | None = Field(default=None, max_length=4096)


class ChatRequest(BaseModel):
    book_id: str = Field(min_length=1, max_length=80)
    chapter_id: str | None = None
    question: str = Field(min_length=2, max_length=2000)
    file_search_store_name: str | None = None
    is_private_book: bool = False
    has_paid_tier_consent: bool = False


class AnalyzeChapterRequest(BaseModel):
    book_id: str = Field(min_length=1, max_length=80)
    chapter_id: str = Field(min_length=1, max_length=80)
    chapter_number: int = Field(ge=1)
    title_bn: str = Field(min_length=1, max_length=200)
    raw_text: str = Field(min_length=20, max_length=60000)
    page_start: int = Field(ge=1)
    page_end: int = Field(ge=1)


class IssueReportRequest(BaseModel):
    book_id: str = Field(min_length=1, max_length=80)
    chapter_id: str = Field(min_length=1, max_length=80)
    item_id: str = Field(min_length=1, max_length=80)
    item_type: Literal["mcq", "cq", "summary", "formula", "visual"]
    reason: Literal["wrong-answer", "bad-citation", "bangla-typo", "formula-error", "other"]
    note: str = Field(default="", max_length=1000)


class TtsRequest(BaseModel):
    text: str = Field(min_length=1, max_length=2500)
    lang: Literal["bn", "en"] = "bn"
    voice: Literal["female", "male"] = "female"
    rate: str = Field(default="-6%", max_length=12)


def _validate_safe_id(value: str, label: str) -> str:
    if not SAFE_ID_RE.match(value):
        raise HTTPException(status_code=400, detail=f"Invalid {label}.")
    return value


def create_app(settings: Settings | None = None) -> FastAPI:
    cfg = settings or Settings()
    cfg.private_dir.mkdir(parents=True, exist_ok=True)
    cfg.reports_dir.mkdir(parents=True, exist_ok=True)
    cfg.tts_cache_dir.mkdir(parents=True, exist_ok=True)
    public_storage = load_public_storage_config(cfg.storage_root)
    limiter = SlidingWindowRateLimiter(max_requests=cfg.rate_limit_per_minute, window_seconds=60)

    app = FastAPI(
        title="bd-pdf-player API Gateway",
        version="0.1.0",
        description="Mobile-first offline PDF platform backend (Drive fetch, safe compression, signed URLs, Gemini proxy).",
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=list(cfg.allowed_origins),
        allow_credentials=False,
        allow_methods=["GET", "POST", "DELETE", "OPTIONS"],
        allow_headers=["Content-Type", "X-User-Id", "X-BYOK-Gemini-Key", "X-Admin-Key"],
    )

    @app.middleware("http")
    async def security_and_rate_limit(request: Request, call_next):
        client_ip = request.client.host if request.client else "unknown"
        uid = request.headers.get("X-User-Id", "").strip()
        rate_key = f"{uid}:{client_ip}" if uid else client_ip
        if request.url.path != "/health" and not limiter.allow(rate_key):
            return JSONResponse(
                status_code=429,
                content={"detail": "Rate limit exceeded. Please retry in a minute."},
            )
        response = await call_next(request)
        response.headers["X-Content-Type-Options"] = "nosniff"
        response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
        response.headers["X-Frame-Options"] = "DENY"
        response.headers["Permissions-Policy"] = "camera=(), geolocation=(), microphone=()"
        return response

    def get_user_id(x_user_id: str | None = Header(default=None)) -> str:
        raw = (x_user_id or "local-demo-user").strip()
        return _validate_safe_id(raw, "user id") if len(raw) >= 3 else "local-demo-user"

    def require_admin(x_admin_key: str | None = Header(default=None)) -> None:
        """Protect public-book mutations whenever ADMIN_API_KEY is configured."""
        expected = cfg.admin_api_key.strip()
        if not expected:
            return
        supplied = (x_admin_key or "").strip()
        if not supplied or not hmac.compare_digest(supplied, expected):
            raise HTTPException(
                status_code=401,
                detail="Admin authentication required (invalid or missing X-Admin-Key).",
            )

    @app.get("/health")
    def health() -> dict:
        return {
            "status": "ok",
            "service": "bd-pdf-api",
            "gemini_server_key_configured": bool(cfg.gemini_api_key),
            "r2_configured": public_storage.r2_configured,
            "r2_public_base_url": public_storage.r2_public_base_url or None,
            "private_free_tier_allowed": cfg.gemini_allow_private_free_tier,
            "daily_budget_usd": cfg.gemini_daily_budget_usd,
        }

    @app.get("/api/books/hosted")
    def list_hosted_books() -> dict:
        """List all textbook PDFs published on this PC/VPS server with all quality profiles."""
        items: list[dict] = []
        if public_storage.local_books_dir.is_dir():
            for meta_file in sorted(public_storage.local_books_dir.glob("*/meta.json")):
                try:
                    items.append(json.loads(meta_file.read_text(encoding="utf-8")))
                except Exception:
                    continue
        return {"books": items, "count": len(items)}

    @app.post("/api/books/{book_id}/upload", dependencies=[Depends(require_admin)])
    async def upload_public_book_pdf(
        book_id: str,
        profile: Literal["original", "balanced", "ultra-lite"] = Query("balanced"),
        dpi: int | None = Query(default=None, ge=72, le=300),
        quality: int | None = Query(default=None, ge=35, le=95),
        grayscale: bool | None = Query(default=None),
        build_all_profiles: bool = Query(default=True),
        file: UploadFile = File(...),
    ) -> dict:
        """
        Upload a real textbook PDF to Local PC / VPS storage.
        Compresses with exact requested DPI/quality/grayscale (pikepdf/libqpdf + Pillow CCITT G4,
        zero lossy JBIG2), builds selectable quality variants (original / balanced / ultra-lite),
        verifies acceptance criteria, and serves with Range + immutable caching for everyone!
        """
        _validate_safe_id(book_id, "book id")
        book_dir = public_storage.local_books_dir / book_id
        book_dir.mkdir(parents=True, exist_ok=True)
        orig_path = book_dir / "source.pdf"

        total = 0
        first_chunk = b""
        with orig_path.open("wb") as fh:
            while True:
                chunk = await file.read(65536)
                if not chunk:
                    break
                if not first_chunk:
                    first_chunk = chunk[:8]
                    if not first_chunk.startswith(b"%PDF-"):
                        orig_path.unlink(missing_ok=True)
                        raise HTTPException(status_code=400, detail="Invalid PDF file (missing %PDF- header).")
                total += len(chunk)
                if total > cfg.max_pdf_upload_bytes:
                    orig_path.unlink(missing_ok=True)
                    raise HTTPException(status_code=413, detail="PDF exceeds max upload size.")
                fh.write(chunk)

        inspection = inspect_pdf(orig_path)
        profiles_report: dict[str, dict] = {}

        targets: list[str] = ["original", "balanced", "ultra-lite"] if build_all_profiles else [profile]
        for target_profile in targets:
            out_path = public_pdf_path(public_storage, book_id, target_profile)
            is_active = target_profile == profile
            res = compress_pdf(
                orig_path,
                out_path,
                profile=target_profile,  # type: ignore[arg-type]
                custom_dpi=dpi if is_active else None,
                custom_quality=quality if is_active else None,
                custom_grayscale=grayscale if is_active else None,
            )
            profiles_report[target_profile] = {
                "profile": target_profile,
                "output_bytes": res.output_bytes,
                "reduction_percent": res.reduction_percent,
                "elapsed_ms": res.elapsed_ms,
                "serve_url": f"/api/books/{book_id}/pdf?profile={target_profile}",
                "acceptance": res.acceptance.model_dump(),
            }

        active_res = profiles_report[profile]
        meta = {
            "book_id": book_id,
            "default_profile": profile,
            "custom_settings": {"dpi": dpi, "quality": quality, "grayscale": grayscale},
            "original_bytes": orig_path.stat().st_size,
            "optimized_bytes": active_res["output_bytes"],
            "reduction_percent": active_res["reduction_percent"],
            "page_count": inspection.page_count,
            "inspection": inspection.model_dump(),
            "acceptance": active_res["acceptance"],
            "profiles": profiles_report,
            "serve_url": f"/api/books/{book_id}/pdf?profile={profile}",
        }
        public_pdf_meta_path(public_storage, book_id).write_text(
            json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8"
        )
        return meta

    @app.get("/api/books/{book_id}/pdf")
    def serve_public_book_pdf(
        book_id: str,
        profile: Literal["original", "balanced", "ultra-lite"] = Query("balanced"),
    ):
        _validate_safe_id(book_id, "book id")
        pdf_path = public_pdf_path(public_storage, book_id, profile)
        if not pdf_path.is_file():
            fallback = public_pdf_path(public_storage, book_id, "original")
            if fallback.is_file():
                pdf_path = fallback
            else:
                raise HTTPException(status_code=404, detail="Book PDF not hosted on this server yet.")
        return FileResponse(
            pdf_path,
            media_type="application/pdf",
            filename=f"{book_id}.pdf",
            headers={
                "Cache-Control": "public, max-age=31536000, immutable",
                "Accept-Ranges": "bytes",
            },
        )

    @app.delete("/api/books/{book_id}", dependencies=[Depends(require_admin)])
    def delete_public_book_pdf(book_id: str) -> dict:
        _validate_safe_id(book_id, "book id")
        book_dir = public_storage.local_books_dir / book_id
        if not book_dir.exists():
            raise HTTPException(status_code=404, detail="Hosted book not found.")
        shutil.rmtree(book_dir)
        return {"deleted": True, "book_id": book_id}

    @app.get("/api/books/{book_id}/meta")
    def get_public_book_meta(book_id: str) -> dict:
        _validate_safe_id(book_id, "book id")
        meta_file = public_pdf_meta_path(public_storage, book_id)
        if not meta_file.is_file():
            raise HTTPException(status_code=404, detail="No hosted PDF metadata found.")
        return json.loads(meta_file.read_text(encoding="utf-8"))

    @app.post("/api/drive/parse")
    def parse_drive(req: DriveRequest) -> dict:
        try:
            file_id = extract_drive_file_id(req.drive_url_or_id)
        except DriveFetchError as exc:
            raise HTTPException(status_code=400, detail=str(exc)) from exc
        return {"file_id": file_id, "profile": req.profile}

    @app.post("/api/drive/compress")
    async def fetch_and_compress(
        req: DriveRequest,
        uid: str = Depends(get_user_id),
    ) -> dict:
        try:
            file_id = extract_drive_file_id(req.drive_url_or_id)
        except DriveFetchError as exc:
            raise HTTPException(status_code=400, detail=str(exc)) from exc

        book_id = f"drv-{hashlib.sha256(f'{uid}:{file_id}'.encode()).hexdigest()[:12]}"
        book_dir = cfg.private_dir / uid / book_id
        orig_path = book_dir / "original.pdf"
        out_path = book_dir / f"{req.profile}.pdf"

        try:
            await download_drive_pdf(
                req.drive_url_or_id,
                dest_path=orig_path,
                max_bytes=cfg.max_pdf_upload_bytes,
                oauth_token=req.oauth_token,
                drive_api_key=cfg.google_drive_api_key or None,
            )
        except DriveFetchError as exc:
            raise HTTPException(status_code=400, detail=str(exc)) from exc

        inspection = inspect_pdf(orig_path)
        result = compress_pdf(orig_path, out_path, profile=req.profile)
        token, expires_at = create_signed_token(
            book_id=f"{uid}/{book_id}",
            profile=req.profile,
            secret=cfg.signing_secret,
            ttl_seconds=cfg.signed_url_ttl_seconds,
        )

        return {
            "book_id": book_id,
            "is_private": True,
            "inspection": inspection.model_dump(),
            "compression": result.model_dump(exclude={"output_path"}),
            "download_url": f"/api/private/books/{book_id}/file?profile={req.profile}&token={token}",
            "expires_at": expires_at,
        }

    @app.get("/api/private/books/{book_id}/file")
    def download_private_pdf(
        book_id: str,
        profile: Literal["original", "balanced", "ultra-lite"] = Query("balanced"),
        token: str = Query(..., min_length=10),
        uid: str = Depends(get_user_id),
    ):
        _validate_safe_id(book_id, "book id")
        if not verify_signed_token(f"{uid}/{book_id}", profile, token, cfg.signing_secret):
            raise HTTPException(status_code=403, detail="Invalid or expired signed URL token.")
        pdf_path = cfg.private_dir / uid / book_id / f"{profile}.pdf"
        if not pdf_path.is_file():
            raise HTTPException(status_code=404, detail="Compressed PDF not found.")
        return FileResponse(
            pdf_path,
            media_type="application/pdf",
            filename=f"{book_id}.{profile}.pdf",
            headers={"Cache-Control": "private, no-store"},
        )

    @app.delete("/api/private/books/{book_id}")
    def delete_private_book(book_id: str, uid: str = Depends(get_user_id)) -> dict:
        _validate_safe_id(book_id, "book id")
        book_dir = cfg.private_dir / uid / book_id
        if not book_dir.exists():
            raise HTTPException(status_code=404, detail="Private book not found.")
        shutil.rmtree(book_dir)
        return {"deleted": True, "book_id": book_id}

    @app.post("/api/reports")
    def submit_issue_report(req: IssueReportRequest, uid: str = Depends(get_user_id)) -> dict:
        report_id = f"rpt-{uuid.uuid4().hex[:10]}"
        record = {
            "report_id": report_id,
            "uid": uid,
            "created_at": datetime.now(timezone.utc).isoformat(),
            **req.model_dump(),
        }
        report_file = cfg.reports_dir / "issues.jsonl"
        with report_file.open("a", encoding="utf-8") as fh:
            fh.write(json.dumps(record, ensure_ascii=False) + "\n")
        return {"saved": True, "report_id": report_id}

    @app.post("/api/ai/chat")
    def ai_chat(
        req: ChatRequest,
        x_byok_gemini_key: str | None = Header(default=None),
    ) -> dict:
        api_key = (x_byok_gemini_key or "").strip() or cfg.gemini_api_key
        if not api_key:
            raise HTTPException(
                status_code=503,
                detail="Gemini API key not configured. Add a Paid Tier server key or pass BYOK key.",
            )
        if req.is_private_book and not x_byok_gemini_key and not cfg.gemini_allow_private_free_tier and not req.has_paid_tier_consent:
            raise HTTPException(
                status_code=403,
                detail=(
                    "Private Drive PDFs require Paid Tier billing confirmation or a BYOK key "
                    "to prevent data from being used for product improvement."
                ),
            )

        from google import genai

        client = genai.Client(api_key=api_key)
        kwargs: dict = {
            "model": "gemini-helium",
            "input": (
                "তুমি একজন বাংলা NCTB শিক্ষক সহকারী। সংক্ষেপে, নির্ভুলভাবে বাংলায় উত্তর দাও। "
                "যদি সূত্র থাকে তবে KaTeX-compatible LaTeX ব্যবহার করো।\n\n"
                f"বই: {req.book_id} | অধ্যায়: {req.chapter_id or 'N/A'}\nপ্রশ্ন: {req.question}"
            ),
        }
        if req.file_search_store_name:
            kwargs["tools"] = [
                {
                    "type": "file_search",
                    "file_search_store_names": [req.file_search_store_name],
                }
            ]

        try:
            interaction = client.interactions.create(**kwargs)
        except Exception as exc:
            raise HTTPException(status_code=502, detail=f"Gemini API error: {exc}") from exc

        citations: list[dict] = []
        for step in getattr(interaction, "steps", []) or []:
            if getattr(step, "type", None) == "model_output":
                for block in getattr(step, "content", []) or []:
                    for ann in getattr(block, "annotations", []) or []:
                        if getattr(ann, "type", None) == "file_citation":
                            citations.append(
                                {
                                    "file_name": getattr(ann, "file_name", ""),
                                    "source": getattr(ann, "source", ""),
                                }
                            )

        return {
            "answer_bn": getattr(interaction, "output_text", "") or "",
            "model": "gemini-helium",
            "citations": citations,
            "ai_generated": True,
        }

    @app.post("/api/ai/analyze-chapter")
    def analyze_chapter(
        req: AnalyzeChapterRequest,
        x_byok_gemini_key: str | None = Header(default=None),
    ) -> dict:
        """Analyze one chapter's text with gemini-helium and return structured JSON guide (summary, vocab, MCQs, CQs)."""
        api_key = (x_byok_gemini_key or "").strip() or cfg.gemini_api_key
        if not api_key:
            raise HTTPException(
                status_code=503,
                detail="AI অ্যানালাইজের জন্য সেটিংস থেকে BYOK Gemini API Key দিন অথবা সার্ভারে GEMINI_API_KEY সেট করুন।",
            )

        schema = {
            "type": "object",
            "properties": {
                "summary_points_bn": {"type": "array", "items": {"type": "string"}},
                "vocab": {
                    "type": "array",
                    "items": {
                        "type": "object",
                        "properties": {
                            "word_bn": {"type": "string"},
                            "meaning_bn": {"type": "string"},
                            "pdf_page": {"type": "integer"},
                        },
                        "required": ["word_bn", "meaning_bn", "pdf_page"],
                    },
                },
                "mcqs": {
                    "type": "array",
                    "items": {
                        "type": "object",
                        "properties": {
                            "question": {"type": "string"},
                            "options": {"type": "array", "items": {"type": "string"}, "minItems": 4, "maxItems": 4},
                            "answer_index": {"type": "integer", "minimum": 0, "maximum": 3},
                            "explanation_bn": {"type": "string"},
                            "pdf_page": {"type": "integer"},
                            "quote_bn": {"type": "string"},
                        },
                        "required": ["question", "options", "answer_index", "explanation_bn", "pdf_page", "quote_bn"],
                    },
                },
            },
            "required": ["summary_points_bn", "vocab", "mcqs"],
        }

        from google import genai

        client = genai.Client(api_key=api_key)
        prompt = (
            f"নিচের NCTB বাংলা পাঠ্যবইয়ের পাঠটি বিশ্লেষণ করো (OCR-এর সামান্য ভুল ঠিক করে পরিষ্কার বাংলায় লিখবে)।\n"
            f"পাঠ {req.chapter_number}: {req.title_bn} (পৃষ্ঠা {req.page_start}–{req.page_end})\n"
            f"দাও: ৪–৬টি মূল সারাংশ পয়েন্ট, ৫–৮টি শব্দার্থ (vocab), এবং ৮–১০টি সঠিক MCQ প্রশ্নোত্তর ও ব্যাখ্যা।\n\n"
            f"পাঠের টেক্সট:\n{req.raw_text[:24000]}"
        )
        try:
            interaction = client.interactions.create(
                model="gemini-helium",
                input=prompt,
                response_format={
                    "type": "text",
                    "mime_type": "application/json",
                    "schema": schema,
                },
            )
            parsed = json.loads(interaction.output_text)
        except Exception as exc:
            raise HTTPException(status_code=502, detail=f"Gemini analyze error: {exc}") from exc

        return {
            "chapter_id": req.chapter_id,
            "chapter_number": req.chapter_number,
            "title_bn": req.title_bn,
            "model_version": "gemini-helium",
            "ai_generated": True,
            "reviewed": False,
            **parsed,
        }

    @app.post("/api/tts/speak")
    async def tts_speak(req: TtsRequest):
        """
        Studio-grade natural Bangladeshi Bangla / English neural voice via edge-tts.
        Caches MP3 files on disk by SHA-256 so repeated reads play instantly with zero lag.
        """
        import edge_tts

        clean = re.sub(r"[*_`#~>|]+", " ", req.text)
        clean = re.sub(r"\s+", " ", clean).strip()
        if not clean:
            raise HTTPException(status_code=400, detail="Empty text.")

        voice_map = {
            ("bn", "female"): "bn-BD-NabanitaNeural",
            ("bn", "male"): "bn-BD-PradeepNeural",
            ("en", "female"): "en-US-AriaNeural",
            ("en", "male"): "en-US-GuyNeural",
        }
        voice_name = voice_map[(req.lang, req.voice)]
        safe_rate = req.rate if re.match(r"^[+-]\d{1,2}%$", req.rate) else "-6%"
        digest = hashlib.sha256(f"{voice_name}|{safe_rate}|{clean}".encode("utf-8")).hexdigest()[:24]
        cache_path = cfg.tts_cache_dir / f"{digest}.mp3"

        if not cache_path.is_file() or cache_path.stat().st_size == 0:
            tmp_path = cache_path.with_suffix(".tmp")
            try:
                comm = edge_tts.Communicate(clean, voice_name, rate=safe_rate)
                await comm.save(str(tmp_path))
                tmp_path.replace(cache_path)
            except Exception as exc:
                tmp_path.unlink(missing_ok=True)
                raise HTTPException(status_code=502, detail=f"TTS generation failed: {exc}") from exc

        return FileResponse(
            cache_path,
            media_type="audio/mpeg",
            headers={
                "Cache-Control": "public, max-age=31536000, immutable",
                "X-TTS-Voice": voice_name,
            },
        )

    return app


app = create_app()

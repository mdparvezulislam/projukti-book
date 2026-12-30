import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as pdfjsLib from "pdfjs-dist";
import pdfWorkerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import {
  Bookmark,
  BookmarkCheck,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Loader2,
  Maximize2,
  Minimize2,
  Moon,
  Pause,
  Play,
  Sun,
  Upload,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { db, loadPdfOffline, savePdfOffline } from "../../lib/storage/adapter";
import { buildDrivePreviewUrl } from "../../lib/textPack";

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

type EngineMode = "continuous" | "drive-preview";
type ScrollSpeed = 0.5 | 1 | 2;
type ReadFilter = "normal" | "sepia" | "night";

const READ_FILTER_CSS: Record<ReadFilter, string> = {
  normal: "none",
  sepia: "sepia(0.32) brightness(0.97) contrast(1.02)",
  night: "invert(0.9) hue-rotate(180deg) contrast(0.95)",
};

interface PdfReaderPanelProps {
  bookId: string;
  bookTitleBn: string;
  activeChapterTitleBn?: string;
  pdfUrl: string;
  sourceDriveUrl?: string;
  textPackUrl?: string;
  apiBaseUrl?: string;
  booksCdnUrl?: string;
  isOnline: boolean;
  page: number;
  onPageChange: (next: number) => void;
  totalPagesHint: number;
  modeSignal?: { mode: "pdf" | "smart-text"; seq: number } | null;
  serverRefreshTick?: number;
  onOpenStudio?: () => void;
  isFullscreen?: boolean;
  onToggleFullscreen?: () => void;
  onLocalPdfAttached?: (bookId: string, bytes: Uint8Array, filename: string) => void;
}

/**
 * Single lazy-rendered high-DPI PDF page inside the continuous scroll stack.
 */
function LazyPdfPage({
  doc,
  pageNumber,
  zoom,
  aspectRatio,
  readFilter,
  onVisible,
  registerRef,
}: {
  doc: pdfjsLib.PDFDocumentProxy;
  pageNumber: number;
  zoom: number;
  aspectRatio: number;
  readFilter: ReadFilter;
  onVisible: (p: number) => void;
  registerRef: (p: number, el: HTMLDivElement | null) => void;
}) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [shouldRender, setShouldRender] = useState(pageNumber <= 3);
  const [renderedZoom, setRenderedZoom] = useState<number | null>(null);

  useEffect(() => {
    registerRef(pageNumber, wrapperRef.current);
    return () => registerRef(pageNumber, null);
  }, [pageNumber, registerRef]);

  // Lazy load when within 800px of viewport + report active page when crossing center
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const loadObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) setShouldRender(true);
      },
      { rootMargin: "900px 0px" }
    );

    const activeObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.45) {
            onVisible(pageNumber);
          }
        }
      },
      { threshold: [0.45] }
    );

    loadObserver.observe(el);
    activeObserver.observe(el);
    return () => {
      loadObserver.disconnect();
      activeObserver.disconnect();
    };
  }, [pageNumber, onVisible]);

  // Render crisp high-DPI canvas
  useEffect(() => {
    if (!shouldRender || !canvasRef.current || renderedZoom === zoom) return;
    let cancelled = false;
    let renderTask: pdfjsLib.RenderTask | null = null;

    doc.getPage(pageNumber).then((pdfPage) => {
      if (cancelled || !canvasRef.current) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const viewport = pdfPage.getViewport({ scale: zoom });
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      canvas.width = Math.floor(viewport.width * dpr);
      canvas.height = Math.floor(viewport.height * dpr);
      canvas.style.width = `${Math.floor(viewport.width)}px`;
      canvas.style.height = `${Math.floor(viewport.height)}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      renderTask = pdfPage.render({ canvas, canvasContext: ctx, viewport });
      renderTask.promise
        .then(() => {
          if (!cancelled) setRenderedZoom(zoom);
        })
        .catch(() => {});
    });

    return () => {
      cancelled = true;
      renderTask?.cancel();
    };
  }, [doc, pageNumber, zoom, shouldRender, renderedZoom]);

  const widthPx = Math.round(620 * zoom);
  const minHeightPx = Math.round(widthPx * aspectRatio);

  return (
    <div
      ref={wrapperRef}
      data-pdf-page={pageNumber}
      style={{
        minHeight: renderedZoom === zoom ? undefined : `${minHeightPx}px`,
        filter: READ_FILTER_CSS[readFilter],
      }}
      className="relative mx-auto flex w-fit max-w-full flex-col items-center rounded-lg bg-white shadow-[0_6px_28px_rgba(15,23,42,0.12)] ring-1 ring-black/5 overflow-hidden transition-[filter] duration-200"
    >
      <canvas ref={canvasRef} className="block max-w-full h-auto" />
      <span className="absolute bottom-2 right-2 rounded-full bg-slate-900/70 px-2 py-0.5 text-[10px] font-medium text-white tabular-nums backdrop-blur-sm">
        {pageNumber}
      </span>
    </div>
  );
}

export function PdfReaderPanel({
  bookId,
  bookTitleBn,
  activeChapterTitleBn,
  pdfUrl,
  sourceDriveUrl,
  apiBaseUrl = "http://127.0.0.1:8000",
  booksCdnUrl = "",
  isOnline,
  page,
  onPageChange,
  totalPagesHint,
  serverRefreshTick = 0,
  onOpenStudio,
  isFullscreen = false,
  onToggleFullscreen,
  onLocalPdfAttached,
}: PdfReaderPanelProps) {
  const [engine, setEngine] = useState<EngineMode>("continuous");
  const [qualityProfile, setQualityProfile] = useState<"original" | "balanced" | "ultra-lite">("balanced");
  const [readFilter, setReadFilter] = useState<ReadFilter>(() => {
    try {
      const saved = localStorage.getItem("bd-pdf-read-filter");
      if (saved === "sepia" || saved === "night" || saved === "normal") return saved;
    } catch {
      // Ignore storage errors.
    }
    return "normal";
  });
  const [zoom, setZoom] = useState(1.15);
  const [pdfBytes, setPdfBytes] = useState<Uint8Array | null>(null);
  const [pdfDoc, setPdfDoc] = useState<pdfjsLib.PDFDocumentProxy | null>(null);
  const [pageCount, setPageCount] = useState(totalPagesHint);
  const [aspectRatio, setAspectRatio] = useState(1.414);
  const [loading, setLoading] = useState(true);
  const [cachedLabel, setCachedLabel] = useState<string | null>(null);
  const [dropActive, setDropActive] = useState(false);
  const [bookmarks, setBookmarks] = useState<number[]>([]);
  const [autoScroll, setAutoScroll] = useState(false);
  const [scrollSpeed, setScrollSpeed] = useState<ScrollSpeed>(1);
  const [refreshTick, setRefreshTick] = useState(0);

  const scrollBoxRef = useRef<HTMLDivElement>(null);
  const pageRefs = useRef<Map<number, HTMLDivElement | null>>(new Map());
  const pdfTaskRef = useRef<pdfjsLib.PDFDocumentLoadingTask | null>(null);
  const programmaticJumpRef = useRef(false);

  const drivePreviewUrl = useMemo(
    () => buildDrivePreviewUrl(sourceDriveUrl, 1),
    [sourceDriveUrl]
  );

  const registerRef = useCallback((p: number, el: HTMLDivElement | null) => {
    if (el) pageRefs.current.set(p, el);
    else pageRefs.current.delete(p);
  }, []);

  const handleVisiblePage = useCallback(
    (p: number) => {
      if (programmaticJumpRef.current) return;
      onPageChange(p);
    },
    [onPageChange]
  );

  // Smooth auto-scroll animation loop (hands-free continuous reading!)
  useEffect(() => {
    if (!autoScroll || engine !== "continuous" || !scrollBoxRef.current) return;
    let rafId = 0;
    const step = () => {
      const box = scrollBoxRef.current;
      if (box) {
        box.scrollTop += scrollSpeed * 0.9;
        if (box.scrollTop + box.clientHeight >= box.scrollHeight - 2) {
          setAutoScroll(false);
          return;
        }
      }
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [autoScroll, scrollSpeed, engine]);

  // Keep page count hint synced when switching books (fixes stale /292 display bug)
  useEffect(() => {
    if (!pdfDoc) setPageCount(totalPagesHint);
  }, [totalPagesHint, bookId, pdfDoc]);

  // Load bookmarks
  useEffect(() => {
    let active = true;
    db.reading.get(bookId).then((state) => {
      if (active) setBookmarks(state?.bookmarks ?? []);
    });
    return () => {
      active = false;
    };
  }, [bookId]);

  // Persist last page
  useEffect(() => {
    db.reading
      .get(bookId)
      .then((prev) =>
        db.reading.put({
          book_id: bookId,
          last_page: page,
          bookmarks: prev?.bookmarks ?? bookmarks,
          updated_at: Date.now(),
        })
      )
      .catch(() => {});
  }, [bookId, page]);

  // Smart Multi-Source PDF Loader:
  // 1) User Offline Cache (OPFS / Capacitor FS / Dexie)
  // 2) Direct bundled/local `pdfUrl`
  // 3) Cloudflare R2 CDN (`VITE_BOOKS_CDN_URL/<bookId>.pdf`)
  // 4) Local PC / VPS FastAPI (`<apiBaseUrl>/api/books/<bookId>/pdf`)
  useEffect(() => {
    let active = true;
    setLoading(true);
    setPdfBytes(null);
    setPdfDoc(null);
    setCachedLabel(null);
    setAutoScroll(false);

    (async () => {
      try {
        let bytes = await loadPdfOffline(bookId);
        let sourceTag: string | null = bytes ? "অফলাইন সেভ" : null;

        const candidates: { url: string; tag: string }[] = [];
        if (pdfUrl) candidates.push({ url: pdfUrl, tag: "অফলাইনে সেভড" });
        if (booksCdnUrl) {
          candidates.push({
            url: `${booksCdnUrl.replace(/\/$/, "")}/${bookId}.pdf`,
            tag: "Cloudflare R2",
          });
        }
        if (apiBaseUrl && (pdfUrl || serverRefreshTick > 0)) {
          candidates.push({
            url: `${apiBaseUrl.replace(/\/$/, "")}/api/books/${bookId}/pdf?profile=${qualityProfile}`,
            tag: `সার্ভার (${qualityProfile})`,
          });
        }

        if (!bytes && isOnline) {
          for (const cand of candidates) {
            try {
              const resp = await fetch(cand.url);
              if (resp.ok) {
                const buf = await resp.arrayBuffer();
                const arr = new Uint8Array(buf);
                // Verify %PDF- header
                if (arr[0] === 0x25 && arr[1] === 0x50 && arr[2] === 0x44 && arr[3] === 0x46) {
                  bytes = arr;
                  await savePdfOffline(bookId, `${bookId}.pdf`, bytes);
                  sourceTag = `${cand.tag} → অফলাইনে সেভড`;
                  break;
                }
              }
            } catch {
              // Try next mirror silently
            }
          }
        }

        if (!active) return;
        if (bytes) {
          setPdfBytes(bytes);
          setCachedLabel(sourceTag);
          setEngine("continuous");
        }
      } finally {
        if (active) setLoading(false);
      }
    })();

    return () => {
      active = false;
    };
  }, [bookId, pdfUrl, booksCdnUrl, apiBaseUrl, isOnline, refreshTick, serverRefreshTick, qualityProfile]);

  // Parse PDF document for continuous high-DPI scroll rendering
  useEffect(() => {
    if (!pdfBytes) return;
    let cancelled = false;
    pdfTaskRef.current?.destroy().catch(() => {});
    const task = pdfjsLib.getDocument({ data: pdfBytes.slice() });
    pdfTaskRef.current = task;
    task.promise
      .then(async (doc) => {
        if (cancelled) {
          task.destroy().catch(() => {});
          return;
        }
        const firstPage = await doc.getPage(1);
        const vp = firstPage.getViewport({ scale: 1 });
        setAspectRatio(vp.height / Math.max(1, vp.width));
        setPageCount(doc.numPages);
        setPdfDoc(doc);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [pdfBytes]);

  // Smooth jump to requested page inside continuous scroll view
  function jumpToPage(nextPage: number) {
    const safe = Math.max(1, Math.min(pageCount, nextPage));
    onPageChange(safe);
    const el = pageRefs.current.get(safe);
    if (el && engine === "continuous") {
      programmaticJumpRef.current = true;
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      window.setTimeout(() => {
        programmaticJumpRef.current = false;
      }, 650);
    }
  }

  // Trigger smooth scroll when parent changes `page` via TOC click
  useEffect(() => {
    if (!pdfDoc || engine !== "continuous") return;
    const el = pageRefs.current.get(page);
    if (!el || !scrollBoxRef.current) return;
    const boxRect = scrollBoxRef.current.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    const isFarAway = elRect.top < boxRect.top - 120 || elRect.top > boxRect.bottom - 120;
    if (isFarAway) {
      programmaticJumpRef.current = true;
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      window.setTimeout(() => {
        programmaticJumpRef.current = false;
      }, 650);
    }
  }, [page, pdfDoc, engine]);

  async function ingestLocalFile(file: File) {
    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) return;
    const bytes = new Uint8Array(await file.arrayBuffer());
    await savePdfOffline(bookId, file.name, bytes);
    onLocalPdfAttached?.(bookId, bytes, file.name);
    setRefreshTick((t) => t + 1);
  }

  async function toggleBookmark() {
    const exists = bookmarks.includes(page);
    const next = exists
      ? bookmarks.filter((p) => p !== page)
      : [...bookmarks, page].sort((a, b) => a - b);
    setBookmarks(next);
    await db.reading.put({
      book_id: bookId,
      last_page: page,
      bookmarks: next,
      updated_at: Date.now(),
    });
  }

  const isBookmarked = bookmarks.includes(page);
  const progressPct = Math.min(100, Math.round((page / Math.max(1, pageCount)) * 100));

  return (
    <section
      aria-label="হাই-কোয়ালিটি অটো-স্ক্রল PDF রিডার"
      onDragOver={(e) => {
        e.preventDefault();
        setDropActive(true);
      }}
      onDragLeave={() => setDropActive(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDropActive(false);
        const f = e.dataTransfer.files?.[0];
        if (f) ingestLocalFile(f);
      }}
      className={`relative flex h-full min-h-0 flex-col overflow-hidden rounded-xl border bg-[var(--surface-card)] ${
        dropActive ? "border-[var(--accent)] ring-2 ring-[var(--accent)]" : "border-[var(--border-hairline)]"
      }`}
    >
      {/* Ultra-Clean Single Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] bg-[var(--surface-card)] px-3 py-1.5 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => jumpToPage(page - 1)}
              aria-label="আগের পৃষ্ঠা"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] disabled:opacity-35"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <input
              type="number"
              min={1}
              max={pageCount}
              value={page}
              aria-label="পৃষ্ঠা নম্বর"
              onChange={(e) => {
                const n = Number.parseInt(e.target.value, 10);
                if (!Number.isNaN(n)) jumpToPage(n);
              }}
              className="h-8 w-12 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] text-center text-xs font-bold tabular-nums"
            />
            <span className="text-xs text-[var(--ink-secondary)] tabular-nums">/{pageCount}</span>
            <button
              type="button"
              disabled={page >= pageCount}
              onClick={() => jumpToPage(page + 1)}
              aria-label="পরের পৃষ্ঠা"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] disabled:opacity-35"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {cachedLabel && (
            <span className="hidden md:inline-block rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--accent-ink)]">
              {cachedLabel}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {pdfDoc && engine === "continuous" && (
            <>
              <button
                type="button"
                onClick={() => setAutoScroll((a) => !a)}
                className={`inline-flex h-8 items-center gap-1 rounded-lg border px-2.5 text-xs font-semibold transition ${
                  autoScroll
                    ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                    : "border-[var(--border-hairline)] bg-[var(--surface-subtle)] text-[var(--ink-primary)]"
                }`}
                title="হ্যান্ডস-ফ্রি অটো-স্ক্রল"
              >
                {autoScroll ? <Pause className="h-3.5 w-3.5" aria-hidden="true" /> : <Play className="h-3.5 w-3.5" aria-hidden="true" />}
                <span className="hidden sm:inline">{autoScroll ? "থামাও" : "অটো স্ক্রল"}</span>
              </button>

              {autoScroll && (
                <select
                  aria-label="স্ক্রল গতি"
                  value={scrollSpeed}
                  onChange={(e) => setScrollSpeed(Number(e.target.value) as ScrollSpeed)}
                  className="h-8 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-1.5 text-[11px] font-medium"
                >
                  <option value={0.5}>ধীরে</option>
                  <option value={1}>মাঝারি</option>
                  <option value={2}>দ্রুত</option>
                </select>
              )}

              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.15).toFixed(2))))}
                aria-label="জুম কমান"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)]"
              >
                <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <span className="hidden sm:inline w-9 text-center text-[11px] font-medium tabular-nums text-[var(--ink-secondary)]">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(2.2, Number((z + 0.15).toFixed(2))))}
                aria-label="জুম বাড়ান"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)]"
              >
                <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  const order: ReadFilter[] = ["normal", "sepia", "night"];
                  const next = order[(order.indexOf(readFilter) + 1) % order.length]!;
                  setReadFilter(next);
                  try {
                    localStorage.setItem("bd-pdf-read-filter", next);
                  } catch {
                    // Ignore storage errors.
                  }
                }}
                aria-label="পড়ার রঙ ফিল্টার"
                title={
                  readFilter === "normal"
                    ? "রঙ: সাধারণ (ট্যাপ → সেপিয়া)"
                    : readFilter === "sepia"
                    ? "রঙ: সেপিয়া (ট্যাপ → নাইট)"
                    : "রঙ: নাইট (ট্যাপ → সাধারণ)"
                }
                className={`inline-flex h-8 items-center gap-1 rounded-lg border px-2 text-[11px] font-medium transition ${
                  readFilter === "normal"
                    ? "border-[var(--border-hairline)] bg-[var(--surface-subtle)] text-[var(--ink-primary)]"
                    : readFilter === "sepia"
                    ? "border-amber-400 bg-amber-100 text-amber-900"
                    : "border-slate-600 bg-slate-900 text-sky-200"
                }`}
              >
                {readFilter === "night" ? (
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span className="hidden md:inline">
                  {readFilter === "normal" ? "সাধারণ" : readFilter === "sepia" ? "সেপিয়া" : "নাইট"}
                </span>
              </button>
            </>
          )}

          {engine === "drive-preview" && pdfDoc && (
            <button
              type="button"
              onClick={() => setEngine("continuous")}
              className="h-8 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-2.5 text-xs font-medium"
            >
              স্ক্রল ভিউ
            </button>
          )}

          <select
            aria-label="PDF কোয়ালিটি"
            value={qualityProfile}
            onChange={(e) => {
              setQualityProfile(e.target.value as "original" | "balanced" | "ultra-lite");
            }}
            className="hidden sm:block h-8 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-1.5 text-[11px] font-medium"
            title="সার্ভার PDF কোয়ালিটি"
          >
            <option value="original">HD</option>
            <option value="balanced">Balanced</option>
            <option value="ultra-lite">Lite</option>
          </select>

          {onOpenStudio ? (
            <button
              type="button"
              onClick={onOpenStudio}
              className="inline-flex h-8 items-center gap-1 rounded-lg bg-[var(--accent)] px-2.5 text-[11px] font-semibold text-white hover:bg-[var(--accent-hover)]"
              title="সার্ভারে আপলোড ও কমপ্রেস করে সবার জন্য সেট করুন"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">সার্ভার PDF</span>
            </button>
          ) : null}

          <button
            type="button"
            onClick={toggleBookmark}
            aria-label={isBookmarked ? "বুকমার্ক সরান" : "বুকমার্ক করুন"}
            className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${
              isBookmarked
                ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-ink)]"
                : "border-[var(--border-hairline)] bg-[var(--surface-subtle)] text-[var(--ink-secondary)]"
            }`}
          >
            {isBookmarked ? <BookmarkCheck className="h-4 w-4" aria-hidden="true" /> : <Bookmark className="h-4 w-4" aria-hidden="true" />}
          </button>

          {onToggleFullscreen && (
            <button
              type="button"
              onClick={onToggleFullscreen}
              aria-label="ফুলস্ক্রিন"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)]"
            >
              {isFullscreen ? <Minimize2 className="h-4 w-4" aria-hidden="true" /> : <Maximize2 className="h-4 w-4" aria-hidden="true" />}
            </button>
          )}
        </div>
      </div>

      {/* Slim Progress Bar */}
      <div className="h-1 w-full bg-[var(--surface-subtle)] shrink-0">
        <div
          className="h-full bg-[var(--accent)] transition-all duration-200"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Main Reader Surface */}
      <div className="relative flex-1 min-h-0 overflow-hidden bg-[var(--surface-subtle)]">
        {loading ? (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-[var(--ink-secondary)]">
            <Loader2 className="h-6 w-6 animate-spin text-[var(--accent)]" aria-hidden="true" />
            <p className="text-sm">হাই-কোয়ালিটি PDF প্রস্তুত হচ্ছে...</p>
          </div>
        ) : pdfDoc && engine === "continuous" ? (
          <div
            ref={scrollBoxRef}
            onWheel={() => {
              if (autoScroll) setAutoScroll(false);
            }}
            onTouchStart={() => {
              if (autoScroll) setAutoScroll(false);
            }}
            className={`h-full overflow-y-auto px-3 py-5 sm:px-6 space-y-5 scroll-smooth ${
              readFilter === "night"
                ? "bg-[#111827]"
                : readFilter === "sepia"
                ? "bg-[#f3ead8]"
                : ""
            }`}
          >
            {Array.from({ length: pdfDoc.numPages }, (_, i) => i + 1).map((pNum) => (
              <LazyPdfPage
                key={`${bookId}-${pNum}`}
                doc={pdfDoc}
                pageNumber={pNum}
                zoom={zoom}
                aspectRatio={aspectRatio}
                readFilter={readFilter}
                onVisible={handleVisiblePage}
                registerRef={registerRef}
              />
            ))}
          </div>
        ) : engine === "drive-preview" && drivePreviewUrl ? (
          <div className="flex h-full flex-col">
            <iframe
              src={drivePreviewUrl}
              title={bookTitleBn}
              className="h-full w-full flex-1 border-0 bg-white"
              allow="autoplay; fullscreen"
            />
          </div>
        ) : (
          /* Clean, gorgeous PDF Dropzone when not yet cached on R2 / VPS / User PC */
          <div className="flex h-full items-center justify-center p-6">
            <div className="w-full max-w-md rounded-3xl border-2 border-dashed border-[var(--border-hairline)] bg-[var(--surface-card)] p-8 text-center space-y-4 shadow-sm">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-ink)]">
                <Upload className="h-7 w-7" aria-hidden="true" />
              </div>
              <div className="space-y-1.5">
                <h2 className="text-lg font-bold text-[var(--ink-primary)]">
                  {activeChapterTitleBn || bookTitleBn}
                </h2>
                <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                  এই বইটির <strong>আসল HD PDF</strong> একবার সেভ করলেই{" "}
                  <strong>অটো-স্ক্রল, ঝকঝকে বাংলা ফন্ট ও ১০০% অফলাইন</strong> পড়া চালু হবে।
                </p>
              </div>
              <div className="flex flex-col gap-2.5">
                {onOpenStudio && (
                  <button
                    type="button"
                    onClick={onOpenStudio}
                    className="rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-[var(--accent-hover)]"
                  >
                    সার্ভারে আপলোড ও কমপ্রেস করে সবার জন্য সেট করো
                  </button>
                )}
                <label className="cursor-pointer rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent)]">
                  অথবা শুধু নিজের ব্রাউজারে অফলাইন খোলো
                  <input
                    type="file"
                    accept="application/pdf,.pdf"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) ingestLocalFile(f);
                    }}
                    className="sr-only"
                  />
                </label>
                {drivePreviewUrl && isOnline && (
                  <button
                    type="button"
                    onClick={() => setEngine("drive-preview")}
                    className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent)]"
                  >
                    আপাতত লাইভ Google Drive PDF দেখো
                  </button>
                )}
                {sourceDriveUrl && (
                  <a
                    href={sourceDriveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1 pt-1 text-xs font-medium text-[var(--accent-ink)] hover:underline"
                  >
                    Google Drive থেকে আসল PDF ডাউনলোড করো
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

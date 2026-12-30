import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  BANGLA_5_BOOK,
  BANGLA_5_CH01,
  BANGLA_5_CURATED_CHAPTERS,
  BGS_5_BOOK,
  BGS_5_CHAPTERS,
  BIO_9_BOOK,
  BIO_9_CH03,
  ENGLISH_5_BOOK,
  ENGLISH_5_CHAPTERS,
  ISLAM_5_BOOK,
  ISLAM_5_CHAPTERS,
  MATH_5_BOOK,
  MATH_5_CHAPTERS,
  SAMPLE_BOOK,
  SAMPLE_CHAPTER,
  SCIENCE_5_BOOK,
  SCIENCE_5_CURATED_CHAPTERS,
  type BookRecord,
  type ChapterBundle,
} from "@bd-pdf/schema";
import {
  BookOpen,
  CheckCircle2,
  Columns2,
  FileText,
  FlaskConical,
  Library,
  List,
  Loader2,
  Maximize2,
  MessageCircle,
  Minimize2,
  Moon,
  PanelLeftClose,
  Search,
  Settings2,
  Sun,
  Wifi,
  WifiOff,
  X,
} from "lucide-react";
import { GuidePanel, type GuideViewMode } from "./features/guide/GuidePanel";
import { getChapterMeta } from "./lib/chapterIcons";
import { syncBookFromCloudflareD1 } from "./lib/cfSync";
import { ExamCenterPanel } from "./features/exam/ExamCenterPanel";
import { LibraryPanel } from "./features/library/LibraryPanel";
import { AiTutorPanel } from "./features/tutor/AiTutorPanel";
import { GlobalSearchModal } from "./components/GlobalSearchModal";
import { PdfStudioModal } from "./components/PdfStudioModal";
import { db, deletePdfOffline, savePdfOffline } from "./lib/storage/adapter";
import {
  getExamHistory,
  getStarredMcqIds,
  getStudyNotes,
  getWrongMcqIds,
  pushExamHistory,
  recordMcqOutcome,
  saveStudyNote,
  toggleStarredMcq,
  type ExamHistoryEntry,
  type StudyNote,
} from "./lib/studyStore";

const PdfReaderPanel = lazy(() =>
  import("./features/reader/PdfReaderPanel").then((m) => ({ default: m.PdfReaderPanel }))
);
const VisualLabPanel = lazy(() =>
  import("./features/visual3d/VisualLabPanel").then((m) => ({ default: m.VisualLabPanel }))
);

type TabId = "library" | "reader" | "guide" | "exam" | "lab" | "tutor";
type DesktopLayout = "split" | "pdf-only" | "guide-only";

const SEED_BOOKS: BookRecord[] = [
  BIO_9_BOOK,
  SCIENCE_5_BOOK,
  BANGLA_5_BOOK,
  MATH_5_BOOK,
  ENGLISH_5_BOOK,
  BGS_5_BOOK,
  ISLAM_5_BOOK,
  SAMPLE_BOOK,
];
const INITIAL_CHAPTER_MAP: Record<string, ChapterBundle> = {
  [BIO_9_CH03.chapter_id]: BIO_9_CH03,
  ...SCIENCE_5_CURATED_CHAPTERS,
  ...BANGLA_5_CURATED_CHAPTERS,
  ...MATH_5_CHAPTERS,
  ...ENGLISH_5_CHAPTERS,
  ...BGS_5_CHAPTERS,
  ...ISLAM_5_CHAPTERS,
  [SAMPLE_CHAPTER.chapter_id]: SAMPLE_CHAPTER,
};

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined) || "http://127.0.0.1:8000";
const BOOKS_CDN_URL = (import.meta.env.VITE_BOOKS_CDN_URL as string | undefined) || "";
declare const __APP_BUILD_ID__: string;

export function App() {
  const [tab, setTab] = useState<TabId>("guide");
  const [books, setBooks] = useState<BookRecord[]>(SEED_BOOKS);
  const [chaptersMap, setChaptersMap] = useState<Record<string, ChapterBundle>>(INITIAL_CHAPTER_MAP);
  const [activeBook, setActiveBook] = useState<BookRecord>(SCIENCE_5_BOOK);
  const [pdfPage, setPdfPage] = useState(7);
  const [modeSignal, setModeSignal] = useState<{ mode: "pdf" | "smart-text"; seq: number } | null>(null);
  const [desktopLayout, setDesktopLayout] = useState<DesktopLayout>("guide-only");
  const [tocOpen, setTocOpen] = useState(true);
  const [splitRatio, setSplitRatio] = useState(54);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [sessionSeconds, setSessionSeconds] = useState(0);
  const [serverRefreshTick, setServerRefreshTick] = useState(0);
  const [completedChapters, setCompletedChapters] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("bd-pdf-completed-chapters") || "[]");
    } catch {
      return [];
    }
  });
  const [wrongMcqIds, setWrongMcqIds] = useState<string[]>(() => getWrongMcqIds());
  const [starredMcqIds, setStarredMcqIds] = useState<string[]>(() => getStarredMcqIds());
  const [examHistory, setExamHistory] = useState<ExamHistoryEntry[]>(() => getExamHistory());
  const [studyNotes, setStudyNotes] = useState<StudyNote[]>(() => getStudyNotes());
  const [isOnline, setIsOnline] = useState(() =>
    typeof navigator !== "undefined" ? navigator.onLine : true
  );
  const [dark, setDark] = useState(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("bd-pdf-theme") === "dark";
  });
  const [byokKey, setByokKey] = useState(() => {
    if (typeof window === "undefined") return "";
    return sessionStorage.getItem("bd-pdf-byok-key") || "";
  });
  const [toast, setToast] = useState<string | null>(null);

  const appShellRef = useRef<HTMLDivElement>(null);
  const splitContainerRef = useRef<HTMLDivElement>(null);
  const driveDialogRef = useRef<HTMLDialogElement>(null);
  const settingsDialogRef = useRef<HTMLDialogElement>(null);
  const reportDialogRef = useRef<HTMLDialogElement>(null);
  const tocDialogRef = useRef<HTMLDialogElement>(null);
  const studioDialogRef = useRef<HTMLDialogElement>(null);
  const searchDialogRef = useRef<HTMLDialogElement>(null);
  const aiDialogRef = useRef<HTMLDialogElement>(null);

  const [driveUrl, setDriveUrl] = useState("");
  const [driveProfile, setDriveProfile] = useState<"original" | "balanced" | "ultra-lite">("balanced");
  const [driveBusy, setDriveBusy] = useState(false);
  const [driveError, setDriveError] = useState<string | null>(null);

  const [reportTarget, setReportTarget] = useState<{
    item_id: string;
    item_type: "mcq" | "cq" | "summary" | "formula";
    label: string;
  } | null>(null);
  const [reportReason, setReportReason] = useState("wrong-answer");
  const [reportNote, setReportNote] = useState("");

  // Dynamically determine which TOC chapter matches the current page!
  const activeTocChapter = useMemo(() => {
    if (activeBook.chapters.length === 0) return null;
    const match = activeBook.chapters.find(
      (c) => pdfPage >= c.page_start && pdfPage <= c.page_end
    );
    return match ?? activeBook.chapters[0] ?? null;
  }, [activeBook, pdfPage]);

  const activeChapterBundle =
    (activeTocChapter && chaptersMap[activeTocChapter.chapter_id]) ||
    (activeBook.id === SAMPLE_BOOK.id ? SAMPLE_CHAPTER : null);

  // Live reading session timer (ticks every second while visible)
  useEffect(() => {
    const id = window.setInterval(() => {
      if (!document.hidden) setSessionSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Theme sync
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("bd-pdf-theme", dark ? "dark" : "light");
  }, [dark]);

  // Network listeners
  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);
    return () => {
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, []);

  // Fullscreen sync + F hotkey
  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        if (appShellRef.current?.requestFullscreen) {
          await appShellRef.current.requestFullscreen();
        }
        setIsFullscreen(true);
        setTocOpen(false);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      setIsFullscreen((v) => !v);
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchDialogRef.current?.showModal();
        return;
      }
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "/") {
        e.preventDefault();
        searchDialogRef.current?.showModal();
        return;
      }
      if (e.key === "f" || e.key === "F") {
        e.preventDefault();
        toggleFullscreen();
      }
    };
    document.addEventListener("fullscreenchange", onFsChange);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("fullscreenchange", onFsChange);
      window.removeEventListener("keydown", onKey);
    };
  }, [toggleFullscreen]);

  // Hydrate offline library + auto-refresh curated chapters on every new build!
  useEffect(() => {
    (async () => {
      try {
        const lastBuild = localStorage.getItem("bd-pdf-build-id");
        if (typeof __APP_BUILD_ID__ === "string" && lastBuild !== __APP_BUILD_ID__) {
          for (const c of Object.values(INITIAL_CHAPTER_MAP)) {
            await db.chapters.put(c);
          }
          localStorage.setItem("bd-pdf-build-id", __APP_BUILD_ID__);
        }
      } catch {
        // Ignore storage errors.
      }
      for (const b of SEED_BOOKS) await db.books.put(b);
      for (const c of Object.values(INITIAL_CHAPTER_MAP)) {
        const existing = await db.chapters.get(c.chapter_id);
        // Always refresh curated bundles whenever their content_hash updates!
        if (!existing || existing.content_hash !== c.content_hash) {
          await db.chapters.put(c);
        }
      }
      const savedBooks = await db.books.toArray();
      if (savedBooks.length > 0) {
        const order = [
          BIO_9_BOOK.id,
          SCIENCE_5_BOOK.id,
          BANGLA_5_BOOK.id,
          MATH_5_BOOK.id,
          ENGLISH_5_BOOK.id,
          BGS_5_BOOK.id,
          ISLAM_5_BOOK.id,
          SAMPLE_BOOK.id,
        ];
        savedBooks.sort((a, b) => {
          const ia = order.indexOf(a.id);
          const ib = order.indexOf(b.id);
          return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
        });
        setBooks(savedBooks);
      }
      const savedChapters = await db.chapters.toArray();
      if (savedChapters.length > 0) {
        const next: Record<string, ChapterBundle> = {};
        for (const sc of savedChapters) {
          // Prefer bundled curated version if its id exists in INITIAL_CHAPTER_MAP
          next[sc.chapter_id] = INITIAL_CHAPTER_MAP[sc.chapter_id] ?? sc;
        }
        // Ensure all bundled chapters are present
        Object.assign(next, INITIAL_CHAPTER_MAP);
        setChaptersMap(next);
      }
    })().catch(() => {});
  }, []);

  // Silent background delta sync from Cloudflare D1 Worker when online
  useEffect(() => {
    if (!isOnline || activeBook.is_private) return;
    const ctrl = new AbortController();
    syncBookFromCloudflareD1(activeBook.id, ctrl.signal)
      .then((res) => {
        if (res.updatedChapters.length > 0) {
          setChaptersMap((prev) => {
            const next = { ...prev };
            for (const ch of res.updatedChapters) {
              next[ch.chapter_id] = ch;
            }
            return next;
          });
        }
      })
      .catch(() => {});
    return () => ctrl.abort();
  }, [isOnline, activeBook.id, activeBook.is_private]);

  function showToast(msg: string) {
    setToast(msg);
    window.setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 3000);
  }

  function switchBook(book: BookRecord, targetTab: TabId = "reader") {
    setActiveBook(book);
    setPdfPage(book.chapters[0]?.page_start ?? 1);
    setTab(targetTab);
    const shortTitle = book.title_bn.split(/[—(]/)[0]?.trim() || book.title_bn;
    showToast(`${shortTitle} খোলা হয়েছে`);
  }

  function handleSelectChapter(pageStart: number, titleBn: string) {
    setPdfPage(pageStart);
    // Auto-switch off un-jumpable Drive preview into smart offline book so click ALWAYS works!
    setModeSignal((prev) => ({ mode: "smart-text", seq: (prev?.seq ?? 0) + 1 }));
    tocDialogRef.current?.close();
    if (tab === "library" || tab === "tutor" || tab === "lab") setTab("reader");
    showToast(`${titleBn} • পৃষ্ঠা ${pageStart}`);
  }

  function handleToggleCompleted(chapterId: string) {
    setCompletedChapters((prev) => {
      const next = prev.includes(chapterId)
        ? prev.filter((id) => id !== chapterId)
        : [...prev, chapterId];
      localStorage.setItem("bd-pdf-completed-chapters", JSON.stringify(next));
      return next;
    });
  }

  function handleJumpToPage(page: number) {
    setPdfPage(page);
    setModeSignal((prev) => ({ mode: "smart-text", seq: (prev?.seq ?? 0) + 1 }));
    if (window.innerWidth < 1024) setTab("reader");
    showToast(`পৃষ্ঠা ${page}`);
  }

  // Smooth draggable split pane on desktop
  function startResizeSplit(e: React.PointerEvent<HTMLDivElement>) {
    e.preventDefault();
    const container = splitContainerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();

    const onMove = (ev: PointerEvent) => {
      const pct = ((ev.clientX - rect.left) / rect.width) * 100;
      setSplitRatio(Math.max(30, Math.min(76, pct)));
    };
    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  }

  async function handleDriveImport(e: React.FormEvent) {
    e.preventDefault();
    setDriveError(null);
    setDriveBusy(true);
    try {
      const resp = await fetch(`${API_BASE_URL}/api/drive/compress`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ drive_url_or_id: driveUrl.trim(), profile: driveProfile }),
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) throw new Error(data.detail || `ইমপোর্ট ব্যর্থ (HTTP ${resp.status})`);

      const fileResp = await fetch(`${API_BASE_URL}${data.download_url}`);
      if (!fileResp.ok) throw new Error("কমপ্রেসড PDF ডাউনলোড করা যায়নি।");
      const bytes = new Uint8Array(await fileResp.arrayBuffer());
      await savePdfOffline(data.book_id, `${data.book_id}.pdf`, bytes);

      const newBook: BookRecord = {
        id: data.book_id,
        title_bn: `প্রাইভেট Drive বই (${data.book_id})`,
        title_en: `Private Drive Book ${data.book_id}`,
        subject_bn: "ব্যক্তিগত PDF",
        class_label_bn: "Drive ইমপোর্ট",
        edition_year: 2026,
        is_private: true,
        visibility: "private-user",
        pdf_url: `${API_BASE_URL}${data.download_url}`,
        pdf_size_bytes: data.compression.output_bytes,
        pdf_page_count: data.inspection.page_count,
        compression_profile: driveProfile,
        chapters: [],
      };
      await db.books.put(newBook);
      setBooks((prev) => [newBook, ...prev.filter((b) => b.id !== newBook.id)]);
      setActiveBook(newBook);
      setPdfPage(1);
      setDriveUrl("");
      driveDialogRef.current?.close();
      setTab("reader");
      showToast("Drive PDF অফলাইনে যুক্ত হয়েছে!");
    } catch (err) {
      setDriveError(err instanceof Error ? err.message : "API ব্যাকএন্ড চালু নেই।");
    } finally {
      setDriveBusy(false);
    }
  }

  async function handleLocalPdfUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const bytes = new Uint8Array(await file.arrayBuffer());
    const bookId = `local-${Date.now().toString(36)}`;
    await savePdfOffline(bookId, file.name, bytes);
    const localBook: BookRecord = {
      id: bookId,
      title_bn: file.name.replace(/\.pdf$/i, ""),
      title_en: file.name,
      subject_bn: "লোকাল PDF",
      class_label_bn: "ডিভাইস ফাইল",
      edition_year: 2026,
      is_private: true,
      visibility: "private-user",
      pdf_url: "",
      pdf_size_bytes: bytes.byteLength,
      pdf_page_count: 1,
      compression_profile: "original",
      chapters: [],
    };
    await db.books.put(localBook);
    setBooks((prev) => [localBook, ...prev]);
    setActiveBook(localBook);
    setPdfPage(1);
    driveDialogRef.current?.close();
    setTab("reader");
    showToast("লোকাল PDF অফলাইন স্টোরেজে যোগ হয়েছে!");
  }

  async function handleDeleteBook(book: BookRecord) {
    if (!book.is_private) return;
    await deletePdfOffline(book.id);
    setBooks((prev) => {
      const next = prev.filter((b) => b.id !== book.id);
      if (activeBook.id === book.id) setActiveBook(next[0] ?? BANGLA_5_BOOK);
      return next;
    });
    showToast("প্রাইভেট বই মুছে ফেলা হয়েছে।");
  }

  async function handleSubmitReport(e: React.FormEvent) {
    e.preventDefault();
    if (!reportTarget) return;
    try {
      const resp = await fetch(`${API_BASE_URL}/api/reports`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          book_id: activeBook.id,
          chapter_id: activeTocChapter?.chapter_id ?? activeChapterBundle?.chapter_id ?? "unknown",
          item_id: reportTarget.item_id,
          item_type: reportTarget.item_type,
          reason: reportReason,
          note: reportNote,
        }),
      });
      showToast(resp.ok ? "রিপোর্ট পাঠানো হয়েছে!" : "অফলাইনে নোট করা হয়েছে।");
    } catch {
      showToast("অফলাইনে রিপোর্ট নোট করা হয়েছে।");
    }
    setReportNote("");
    reportDialogRef.current?.close();
  }

  const navItems: { id: TabId; label: string; icon: typeof Library }[] = [
    { id: "reader", label: "পড়ুন", icon: FileText },
    { id: "guide", label: "গাইড", icon: BookOpen },
    { id: "exam", label: "পরীক্ষা", icon: CheckCircle2 },
    { id: "lab", label: "3D ল্যাব", icon: FlaskConical },
    { id: "library", label: "বইসমূহ", icon: Library },
  ];

  const isReaderWorkspace = tab === "reader" || tab === "guide";
  const guideInitialMode: GuideViewMode = "guide";

  const chapterListContent = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-3 py-2.5 shrink-0">
        <div>
          <p className="text-[11px] font-medium text-[var(--ink-secondary)]">সূচিপত্র</p>
          <p className="text-xs font-bold text-[var(--ink-primary)] tabular-nums">
            মোট {activeBook.chapters.length}টি পাঠ •{" "}
            {activeBook.chapters.filter((c) => completedChapters.includes(c.chapter_id)).length} শেষ
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setTocOpen(false);
            tocDialogRef.current?.close();
          }}
          aria-label="সূচিপত্র লুকান"
          className="rounded-lg p-1.5 text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)]"
        >
          <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      <ul className="flex-1 overflow-y-auto p-2 space-y-1">
        {activeBook.chapters.map((ch) => {
          const active = activeTocChapter?.chapter_id === ch.chapter_id;
          const done = completedChapters.includes(ch.chapter_id);
          return (
            <li key={ch.chapter_id}>
              <button
                type="button"
                onClick={() => handleSelectChapter(ch.page_start, ch.title_bn)}
                className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition ${
                  active
                    ? "bg-[var(--accent-soft)] text-[var(--accent-ink)] font-semibold"
                    : "text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]"
                }`}
              >
                <span className="flex items-center gap-2 min-w-0">
                  {(() => {
                    const meta = getChapterMeta(ch.chapter_id, activeBook.subject_bn, ch.chapter_number);
                    const ChIcon = meta.icon;
                    return (
                      <span
                        style={!done ? { backgroundColor: meta.soft, color: meta.accent } : undefined}
                        className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[var(--border-hairline)] ${done ? "bg-emerald-100 text-emerald-700" : ""}`}
                        title={`অধ্যায় ${ch.chapter_number} • ${meta.badge_bn}`}
                      >
                        {done ? (
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                        ) : (
                          <ChIcon className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </span>
                    );
                  })()}
                  <span className="truncate">{ch.title_bn}</span>
                </span>
                <span className="text-[11px] opacity-65 tabular-nums shrink-0">
                  {ch.page_start}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );

  return (
    <div ref={appShellRef} className="flex h-[100dvh] w-full flex-col overflow-hidden bg-[var(--surface-page)]">
      {/* Seamless Warm-Paper Mobile Top Bar (matches Image 1 storybook flow & Image 2 web palette!) */}
      <header className="safe-top flex min-h-[48px] w-full shrink-0 items-center justify-between gap-1.5 bg-[var(--surface-page)] px-3 sm:h-[52px] sm:gap-2 sm:border-b sm:border-[var(--border-hairline)] sm:bg-[var(--surface-card)] sm:px-4">
        <div className="flex items-center gap-2 min-w-0 flex-1 lg:flex-none">
          <img src="/icon.svg" alt="" className="h-7 w-7 rounded-lg shrink-0" />
          <span className="hidden sm:inline text-sm font-bold text-[var(--ink-primary)] shrink-0">
            প্রযুক্তি বুক
          </span>

          {/* Dynamic Book Switcher */}
          <select
            aria-label="বই নির্বাচন করুন"
            value={activeBook.id}
            onChange={(e) => {
              const target = books.find((b) => b.id === e.target.value);
              if (target) switchBook(target, tab === "library" ? "reader" : tab);
            }}
            className="min-w-0 flex-1 max-w-[13rem] sm:max-w-[17rem] rounded-lg border border-transparent bg-[var(--surface-subtle)] px-2.5 py-1 text-[13px] sm:text-xs font-semibold text-[var(--ink-primary)] truncate sm:border-[var(--border-hairline)]"
          >
            {books.map((b) => (
              <option key={b.id} value={b.id}>
                {b.title_bn}
              </option>
            ))}
          </select>

          {/* TOC Drawer Toggle */}
          {isReaderWorkspace && activeBook.chapters.length > 0 && (
            <>
              <button
                type="button"
                onClick={() => setTocOpen((o) => !o)}
                className={`hidden lg:inline-flex shrink-0 items-center gap-1 rounded-lg border px-2 py-1 text-xs font-medium ${
                  tocOpen
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-ink)]"
                    : "border-[var(--border-hairline)] bg-[var(--surface-subtle)] text-[var(--ink-secondary)]"
                }`}
              >
                <List className="h-3.5 w-3.5" aria-hidden="true" />
                সূচিপত্র
              </button>
              <button
                type="button"
                onClick={() => tocDialogRef.current?.showModal()}
                className="lg:hidden inline-flex shrink-0 h-9 w-9 items-center justify-center rounded-lg text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]"
                aria-label="সূচিপত্র খুলুন"
              >
                <List className="h-[18px] w-[18px]" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        {/* Desktop Nav */}
        <nav aria-label="প্রধান নেভিগেশন" className="hidden lg:flex items-center gap-1">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                tab === id
                  ? "bg-[var(--accent-soft)] text-[var(--accent-ink)]"
                  : "text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)]"
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {label}
            </button>
          ))}
        </nav>

        {/* Layout & Utility Controls */}
        <div className="flex shrink-0 items-center gap-1">
          {isReaderWorkspace && (
            <div className="hidden lg:inline-flex rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-0.5 text-[11px]">
              <button
                type="button"
                onClick={() => setDesktopLayout("pdf-only")}
                title="শুধু PDF"
                className={`rounded-md px-2 py-1 font-medium ${
                  desktopLayout === "pdf-only"
                    ? "bg-[var(--accent)] text-white"
                    : "text-[var(--ink-secondary)]"
                }`}
              >
                PDF
              </button>
              <button
                type="button"
                onClick={() => setDesktopLayout("split")}
                title="স্প্লিট ভিউ"
                className={`inline-flex items-center gap-1 rounded-md px-2 py-1 font-medium ${
                  desktopLayout === "split"
                    ? "bg-[var(--accent)] text-white"
                    : "text-[var(--ink-secondary)]"
                }`}
              >
                <Columns2 className="h-3 w-3" aria-hidden="true" />
                স্প্লিট
              </button>
              <button
                type="button"
                onClick={() => setDesktopLayout("guide-only")}
                title="শুধু গাইড"
                className={`rounded-md px-2 py-1 font-medium ${
                  desktopLayout === "guide-only"
                    ? "bg-[var(--accent)] text-white"
                    : "text-[var(--ink-secondary)]"
                }`}
              >
                গাইড
              </button>
            </div>
          )}

          <span
            className={`hidden sm:inline-flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-medium ${
              isOnline
                ? "bg-[var(--accent-soft)] text-[var(--accent-ink)]"
                : "bg-[var(--danger-bg)] text-[var(--danger-ink)]"
            }`}
          >
            {isOnline ? <Wifi className="h-3 w-3" aria-hidden="true" /> : <WifiOff className="h-3 w-3" aria-hidden="true" />}
          </span>

          <button
            type="button"
            onClick={() => searchDialogRef.current?.showModal()}
            title="গ্লোবাল সার্চ (Cmd+K / /)"
            aria-label="গ্লোবাল সার্চ"
            className="inline-flex h-9 w-9 sm:h-8 sm:w-auto items-center justify-center gap-1 rounded-lg text-xs text-[var(--ink-primary)] sm:text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] sm:border sm:border-[var(--border-hairline)] sm:bg-[var(--surface-subtle)] sm:px-2 sm:hover:border-[var(--accent)]"
          >
            <Search className="h-[18px] w-[18px] sm:h-3.5 sm:w-3.5" aria-hidden="true" />
            <span className="hidden xl:inline">খুঁজুন</span>
          </button>

          {/* AI Tutor in top bar on mobile/tablet — zero floating overlap over text! */}
          <button
            type="button"
            onClick={() => aiDialogRef.current?.showModal()}
            aria-label="AI টিউটর খুলুন"
            title="AI টিউটর"
            className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg text-[var(--accent-ink)] hover:bg-[var(--accent-soft)]"
          >
            <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            title="ফুলস্ক্রিন (F)"
            aria-label="ফুলস্ক্রিন"
            className="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)]"
          >
            {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" /> : <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />}
          </button>

          <button
            type="button"
            onClick={() => setDark((d) => !d)}
            aria-label={dark ? "লাইট মোড" : "ডার্ক মোড"}
            className="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)]"
          >
            {dark ? <Sun className="h-3.5 w-3.5" aria-hidden="true" /> : <Moon className="h-3.5 w-3.5" aria-hidden="true" />}
          </button>

          <button
            type="button"
            onClick={() => settingsDialogRef.current?.showModal()}
            aria-label="সেটিংস ও BYOK"
            className="inline-flex h-9 w-9 sm:h-8 sm:w-8 items-center justify-center rounded-lg text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] sm:border sm:border-[var(--border-hairline)] sm:bg-[var(--surface-subtle)]"
          >
            <Settings2 className="h-[18px] w-[18px] sm:h-3.5 sm:w-3.5" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* FULL-WIDTH, EDGE-TO-EDGE MAIN WORKSPACE (Zero wasted mobile margins!) */}
      <main className="flex min-h-0 flex-1 w-full overflow-hidden pb-[calc(3.65rem+env(safe-area-inset-bottom,0px))] lg:pb-0">
        {tab === "library" && (
          <div className="no-mobile-scrollbar h-full w-full overflow-y-auto px-4 py-3 sm:px-6 sm:py-5 lg:px-8">
            <div className="mx-auto max-w-6xl">
              <LibraryPanel
                books={books}
                studyStats={{
                  completedCount: completedChapters.length,
                  wrongCount: wrongMcqIds.length,
                  starredCount: starredMcqIds.length,
                  notesCount: studyNotes.length,
                }}
                onBackupRestored={() => {
                  try {
                    setCompletedChapters(
                      JSON.parse(localStorage.getItem("bd-pdf-completed-chapters") || "[]")
                    );
                  } catch {
                    // Ignore parse errors.
                  }
                  setWrongMcqIds(getWrongMcqIds());
                  setStarredMcqIds(getStarredMcqIds());
                  setExamHistory(getExamHistory());
                  setStudyNotes(getStudyNotes());
                  showToast("ব্যাকআপ সফলভাবে রিস্টোর হয়েছে!");
                }}
                onOpenReader={(b) => switchBook(b, "reader")}
                onOpenGuide={(b) => switchBook(b, "guide")}
                onOpenDriveImport={() => driveDialogRef.current?.showModal()}
                onDeleteBook={handleDeleteBook}
              />
            </div>
          </div>
        )}

        {isReaderWorkspace && (
          <div className="flex h-full min-h-0 w-full gap-0 p-0 lg:gap-2 lg:p-2">
            {/* Collapsible Desktop Chapter Sidebar */}
            {tocOpen && activeBook.chapters.length > 0 && (
              <aside className="hidden lg:block w-[236px] min-w-[236px] flex-none shrink-0 overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)]">
                {chapterListContent}
              </aside>
            )}

            {/* Resizable Split / Full Reader Workspace */}
            <div
              ref={splitContainerRef}
              className="flex min-h-0 min-w-0 flex-1 flex-col lg:flex-row gap-0"
            >
              {/* Reader Pane */}
              <div
                style={desktopLayout === "split" ? { width: `${splitRatio}%`, flexShrink: 0 } : undefined}
                className={`min-h-0 min-w-0 h-full ${
                  desktopLayout === "guide-only"
                    ? "hidden"
                    : desktopLayout === "pdf-only"
                    ? "flex-1"
                    : tab === "reader"
                    ? "flex-1 lg:flex-none"
                    : "hidden lg:block"
                }`}
              >
                <Suspense
                  fallback={
                    <div className="flex h-full items-center justify-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)] text-sm text-[var(--ink-secondary)]">
                      <Loader2 className="h-5 w-5 animate-spin text-[var(--accent)]" aria-hidden="true" />
                      রিডার লোড হচ্ছে...
                    </div>
                  }
                >
                  <PdfReaderPanel
                    bookId={activeBook.id}
                    bookTitleBn={activeBook.title_bn}
                    activeChapterTitleBn={
                      activeTocChapter
                        ? `পাঠ ${activeTocChapter.chapter_number}: ${activeTocChapter.title_bn}`
                        : undefined
                    }
                    pdfUrl={activeBook.pdf_url}
                    sourceDriveUrl={activeBook.source_drive_url}
                    textPackUrl={activeBook.text_pack_url}
                    apiBaseUrl={API_BASE_URL}
                    booksCdnUrl={BOOKS_CDN_URL}
                    isOnline={isOnline}
                    page={pdfPage}
                    onPageChange={setPdfPage}
                    totalPagesHint={activeBook.pdf_page_count}
                    modeSignal={modeSignal}
                    serverRefreshTick={serverRefreshTick}
                    onOpenStudio={() => studioDialogRef.current?.showModal()}
                    isFullscreen={isFullscreen}
                    onToggleFullscreen={toggleFullscreen}
                    onLocalPdfAttached={async (bookId, bytes) => {
                      const updated: BookRecord = {
                        ...activeBook,
                        id: bookId,
                        pdf_status: "ready",
                        pdf_size_bytes: bytes.byteLength,
                      };
                      await db.books.put(updated);
                      setBooks((prev) => prev.map((b) => (b.id === bookId ? updated : b)));
                      setActiveBook(updated);
                      showToast("আসল PDF অফলাইনে সেভ হয়েছে!");
                    }}
                  />
                </Suspense>
              </div>

              {/* Draggable Divider on Desktop */}
              {desktopLayout === "split" && (
                <div
                  role="separator"
                  aria-orientation="vertical"
                  aria-label="প্যানেলের প্রস্থ পরিবর্তন করুন"
                  onPointerDown={startResizeSplit}
                  onDoubleClick={() => setSplitRatio(56)}
                  title="টেনে প্রস্থ বদলান (ডাবল ক্লিক: রিসেট)"
                  className="hidden lg:flex w-2.5 shrink-0 cursor-col-resize items-center justify-center group"
                >
                  <span className="h-12 w-1 rounded-full bg-[var(--border-hairline)] transition group-hover:bg-[var(--accent)]" />
                </div>
              )}

              {/* Guide Pane */}
              <div
                className={`min-h-0 min-w-0 h-full ${
                  desktopLayout === "pdf-only"
                    ? "hidden"
                    : desktopLayout === "guide-only"
                    ? "flex-1"
                    : tab === "guide"
                    ? "flex-1"
                    : "hidden lg:block lg:flex-1"
                }`}
              >
                <GuidePanel
                  book={activeBook}
                  activeTocChapter={activeTocChapter}
                  curatedChapter={activeChapterBundle}
                  initialMode={guideInitialMode}
                  completedCount={
                    activeBook.chapters.filter((c) => completedChapters.includes(c.chapter_id)).length
                  }
                  isCompleted={
                    activeTocChapter
                      ? completedChapters.includes(activeTocChapter.chapter_id)
                      : false
                  }
                  sessionSeconds={sessionSeconds}
                  apiBaseUrl={API_BASE_URL}
                  byokKey={byokKey}
                  isOnline={isOnline}
                  starredMcqIds={starredMcqIds}
                  chapterNote={
                    studyNotes.find(
                      (n) =>
                        n.chapter_id ===
                        (activeChapterBundle?.chapter_id ?? activeTocChapter?.chapter_id)
                    )?.text ?? ""
                  }
                  onToggleStarMcq={(mcqId) => setStarredMcqIds(toggleStarredMcq(mcqId))}
                  onRecordMcqOutcome={(mcqId, ok) => setWrongMcqIds(recordMcqOutcome(mcqId, ok))}
                  onSaveNote={(bookId, chId, titleBn, text) =>
                    setStudyNotes(saveStudyNote(bookId, chId, titleBn, text))
                  }
                  onToggleCompleted={handleToggleCompleted}
                  onJumpToPage={handleJumpToPage}
                  onSelectChapter={handleSelectChapter}
                  onOpenVisualLab={() => setTab("lab")}
                  onOpenSettings={() => settingsDialogRef.current?.showModal()}
                  onChapterGenerated={(bundle) => {
                    setChaptersMap((prev) => ({ ...prev, [bundle.chapter_id]: bundle }));
                    showToast(`${bundle.title_bn} — AI গাইড সেভ হয়েছে!`);
                  }}
                  onReportIssue={(item) => {
                    setReportTarget(item);
                    reportDialogRef.current?.showModal();
                  }}
                />
              </div>
            </div>
          </div>
        )}

        {tab === "exam" && (
          <div className="h-full w-full overflow-y-auto px-2 py-2.5 sm:px-6 sm:py-5 lg:px-8">
            <div className="mx-auto max-w-5xl">
              <ExamCenterPanel
                books={books}
                activeBook={activeBook}
                chaptersMap={chaptersMap}
                wrongMcqIds={wrongMcqIds}
                starredMcqIds={starredMcqIds}
                examHistory={examHistory}
                onRecordOutcome={(mcqId, ok) => setWrongMcqIds(recordMcqOutcome(mcqId, ok))}
                onToggleStar={(mcqId) => setStarredMcqIds(toggleStarredMcq(mcqId))}
                onPushHistory={(entry) => setExamHistory(pushExamHistory(entry))}
                onJumpToPage={(b, pg) => {
                  setActiveBook(b);
                  setPdfPage(pg);
                  setTab("reader");
                }}
              />
            </div>
          </div>
        )}

        {tab === "lab" && (
          <div className="h-full w-full overflow-y-auto px-2 py-2.5 sm:px-6 sm:py-5 lg:px-8">
            <div className="mx-auto max-w-6xl">
              <Suspense
                fallback={
                  <div className="flex min-h-[20rem] items-center justify-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)] text-sm text-[var(--ink-secondary)]">
                    <Loader2 className="h-5 w-5 animate-spin text-[var(--accent)]" aria-hidden="true" />
                    ল্যাব লোড হচ্ছে...
                  </div>
                }
              >
                <VisualLabPanel
                  visuals={
                    activeChapterBundle?.visuals ??
                    (activeBook.id === BANGLA_5_BOOK.id ? BANGLA_5_CH01.visuals : SAMPLE_CHAPTER.visuals)
                  }
                  onJumpToPage={handleJumpToPage}
                />
              </Suspense>
            </div>
          </div>
        )}

        {tab === "tutor" && (
          <div className="h-full w-full overflow-y-auto px-2 py-2.5 sm:px-6 sm:py-5 lg:px-8">
            <div className="mx-auto max-w-4xl">
              <AiTutorPanel
                bookId={activeBook.id}
                chapterId={activeTocChapter?.chapter_id ?? activeChapterBundle?.chapter_id ?? ""}
                isOnline={isOnline}
                isPrivateBook={activeBook.is_private}
                byokKey={byokKey}
                apiBaseUrl={API_BASE_URL}
                onOpenSettings={() => settingsDialogRef.current?.showModal()}
              />
            </div>
          </div>
        )}
      </main>

      {/* Clean Warm-Paper Mobile Bottom Navigation Bar (Image 1 calm warmth + Image 2 palette!) */}
      <nav
        aria-label="মোবাইল নেভিগেশন"
        className="safe-bottom fixed bottom-0 left-0 right-0 z-30 border-t border-[var(--border-quiet)] bg-[var(--surface-card)] lg:hidden"
      >
        <ul className="grid grid-cols-5">
          {navItems.map(({ id, label, icon: Icon }) => {
            const active = tab === id;
            return (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => setTab(id)}
                  aria-current={active ? "page" : undefined}
                  className={`flex w-full flex-col items-center justify-center gap-0.5 py-1.5 text-[11px] transition-transform active:scale-95 ${
                    active
                      ? "font-bold text-[var(--accent-ink)]"
                      : "font-medium text-[var(--ink-secondary)]"
                  }`}
                >
                  <span
                    className={`inline-flex h-7 w-12 items-center justify-center rounded-full transition-colors ${
                      active ? "bg-[var(--accent-soft)]" : "bg-transparent"
                    }`}
                  >
                    <Icon className="h-[19px] w-[19px]" strokeWidth={active ? 2.4 : 1.9} aria-hidden="true" />
                  </span>
                  <span className="leading-none">{label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-[calc(4.4rem+env(safe-area-inset-bottom,0px))] left-1/2 z-50 max-w-[88vw] -translate-x-1/2 truncate whitespace-nowrap rounded-full bg-[var(--ink-primary)] px-4 py-1.5 text-[12px] font-semibold text-[var(--surface-card)] shadow-lg lg:bottom-5"
        >
          {toast}
        </div>
      )}

      {/* Floating AI Help Button — Desktop only (on mobile/tablet it lives in the top bar with zero overlap!) */}
      <button
        type="button"
        onClick={() => aiDialogRef.current?.showModal()}
        aria-label="AI টিউটর খুলুন"
        className="hidden lg:inline-flex fixed bottom-5 right-5 z-30 h-10 items-center gap-1.5 rounded-full bg-[var(--accent)] px-3.5 text-xs font-bold text-white transition-colors hover:bg-[var(--accent-hover)]"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        AI
      </button>

      {/* Global Offline Search Modal (#3) */}
      <GlobalSearchModal
        dialogRef={searchDialogRef}
        books={books}
        chaptersMap={chaptersMap}
        onSelectHit={(hit) => {
          setActiveBook(hit.book);
          setPdfPage(hit.page);
          setTab(hit.targetTab);
          showToast(`${hit.title} • পৃ. ${hit.page}`);
        }}
      />

      {/* Floating AI Tutor Dialog (#14) */}
      <dialog ref={aiDialogRef} aria-label="AI টিউটর সহকারী">
        <div className="p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[var(--ink-primary)]">AI টিউটর সহকারী</h2>
            <button
              type="button"
              onClick={() => aiDialogRef.current?.close()}
              aria-label="বন্ধ করুন"
              className="rounded-lg p-1.5 hover:bg-[var(--surface-subtle)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <AiTutorPanel
            bookId={activeBook.id}
            chapterId={activeTocChapter?.chapter_id ?? activeChapterBundle?.chapter_id ?? ""}
            isOnline={isOnline}
            isPrivateBook={activeBook.is_private}
            byokKey={byokKey}
            apiBaseUrl={API_BASE_URL}
            onOpenSettings={() => settingsDialogRef.current?.showModal()}
          />
        </div>
      </dialog>

      {/* Server PDF Compression & Publish Studio */}
      <PdfStudioModal
        dialogRef={studioDialogRef}
        bookId={activeBook.id}
        bookTitleBn={activeBook.title_bn}
        apiBaseUrl={API_BASE_URL}
        onPublished={async (res) => {
          const updated: BookRecord = {
            ...activeBook,
            pdf_status: "ready",
            pdf_size_bytes: res.optimized_bytes,
            pdf_page_count: res.page_count,
            pdf_url: `${API_BASE_URL}${res.serve_url}`,
          };
          await db.books.put(updated);
          setBooks((prev) => prev.map((b) => (b.id === updated.id ? updated : b)));
          setActiveBook(updated);
          setServerRefreshTick((t) => t + 1);
          showToast("সার্ভারে কমপ্রেস ও পাবলিশ সম্পন্ন — সবাই পড়তে পারবে!");
        }}
      />

      {/* Mobile TOC Drawer */}
      <dialog ref={tocDialogRef} aria-label="সূচিপত্র">
        <div className="h-[75dvh]">{chapterListContent}</div>
      </dialog>

      {/* Drive Import Dialog */}
      <dialog ref={driveDialogRef} aria-labelledby="drive-dialog-title">
        <div className="p-5 space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 id="drive-dialog-title" className="text-lg font-bold text-[var(--ink-primary)]">
                Google Drive বা লোকাল PDF যোগ করুন
              </h2>
              <p className="text-xs text-[var(--ink-secondary)]">
                প্রাইভেট Drive ফাইল আইসোলেটেড থাকে এবং ১-ক্লিকে মুছে ফেলা যায়।
              </p>
            </div>
            <button
              type="button"
              onClick={() => driveDialogRef.current?.close()}
              aria-label="বন্ধ করুন"
              className="rounded-lg p-1.5 hover:bg-[var(--surface-subtle)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <form onSubmit={handleDriveImport} className="space-y-3">
            <input
              type="text"
              required
              value={driveUrl}
              onChange={(e) => setDriveUrl(e.target.value)}
              placeholder="https://drive.google.com/file/d/..."
              className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-3 py-2 text-sm"
            />
            <select
              value={driveProfile}
              onChange={(e) =>
                setDriveProfile(e.target.value as "original" | "balanced" | "ultra-lite")
              }
              className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-3 py-2 text-sm"
            >
              <option value="balanced">Balanced (150 DPI, CCITT G4)</option>
              <option value="ultra-lite">Ultra-Lite (105 DPI, গ্রেস্কেল)</option>
              <option value="original">Original (০% লস)</option>
            </select>
            {driveError && (
              <p className="rounded-lg bg-[var(--danger-bg)] px-3 py-2 text-xs text-[var(--danger-ink)]">
                {driveError}
              </p>
            )}
            <button
              type="submit"
              disabled={driveBusy}
              className="w-full rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
            >
              {driveBusy ? "প্রসেস হচ্ছে..." : "কমপ্রেস করে যোগ করুন"}
            </button>
          </form>
          <div className="border-t border-[var(--border-hairline)] pt-3 space-y-2">
            <p className="text-xs text-[var(--ink-secondary)]">অথবা সরাসরি ডিভাইস থেকে PDF খুলুন:</p>
            <input
              type="file"
              accept="application/pdf,.pdf"
              onChange={handleLocalPdfUpload}
              className="block w-full text-xs file:mr-3 file:rounded-lg file:border-0 file:bg-[var(--accent-soft)] file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-[var(--accent-ink)]"
            />
          </div>
        </div>
      </dialog>

      {/* Settings Dialog */}
      <dialog ref={settingsDialogRef} aria-labelledby="settings-dialog-title">
        <div className="p-5 space-y-4">
          <div className="flex items-start justify-between gap-2">
            <h2 id="settings-dialog-title" className="text-lg font-bold text-[var(--ink-primary)]">
              সেটিংস ও BYOK প্রাইভেসি
            </h2>
            <button
              type="button"
              onClick={() => settingsDialogRef.current?.close()}
              aria-label="বন্ধ করুন"
              className="rounded-lg p-1.5 hover:bg-[var(--surface-subtle)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <div className="rounded-xl bg-[var(--warn-bg)] p-3 text-xs leading-relaxed text-[var(--warn-ink)]">
            প্রাইভেট Drive PDF-এর জন্য Gemini Paid Tier বা BYOK API Key বাধ্যতামূলক। কি-টি শুধু
            `sessionStorage`-এ থাকে।
          </div>
          <input
            type="password"
            value={byokKey}
            onChange={(e) => {
              setByokKey(e.target.value);
              sessionStorage.setItem("bd-pdf-byok-key", e.target.value);
            }}
            placeholder="BYOK Gemini API Key (AIza...)"
            className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-3 py-2 text-sm"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => settingsDialogRef.current?.close()}
              className="rounded-xl bg-[var(--accent)] px-4 py-1.5 text-sm font-medium text-white"
            >
              সম্পন্ন
            </button>
          </div>
        </div>
      </dialog>

      {/* Report Dialog */}
      <dialog ref={reportDialogRef} aria-labelledby="report-dialog-title">
        <form onSubmit={handleSubmitReport} className="p-5 space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 id="report-dialog-title" className="text-lg font-bold text-[var(--ink-primary)]">
                ভুল রিপোর্ট করুন
              </h2>
              <p className="text-xs text-[var(--ink-secondary)]">{reportTarget?.label}</p>
            </div>
            <button
              type="button"
              onClick={() => reportDialogRef.current?.close()}
              aria-label="বন্ধ করুন"
              className="rounded-lg p-1.5 hover:bg-[var(--surface-subtle)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <select
            value={reportReason}
            onChange={(e) => setReportReason(e.target.value)}
            className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-3 py-2 text-sm"
          >
            <option value="wrong-answer">ভুল উত্তর</option>
            <option value="bad-citation">ভুল পৃষ্ঠা সাইটেশন</option>
            <option value="bangla-typo">বাংলা বানান/যুক্তাক্ষর ভুল</option>
            <option value="formula-error">সূত্র/গাণিতিক ত্রুটি</option>
            <option value="other">অন্যান্য</option>
          </select>
          <textarea
            rows={3}
            value={reportNote}
            onChange={(e) => setReportNote(e.target.value)}
            placeholder="মন্তব্য লিখুন..."
            className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-3 py-2 text-sm"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => reportDialogRef.current?.close()}
              className="rounded-xl border border-[var(--border-hairline)] px-3.5 py-1.5 text-sm"
            >
              বাতিল
            </button>
            <button
              type="submit"
              className="rounded-xl bg-[var(--accent)] px-4 py-1.5 text-sm font-medium text-white"
            >
              পাঠান
            </button>
          </div>
        </form>
      </dialog>
    </div>
  );
}

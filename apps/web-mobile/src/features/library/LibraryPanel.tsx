import { useEffect, useState } from "react";
import type { BookRecord } from "@bd-pdf/schema";
import {
  BookOpen,
  CheckCircle2,
  Database,
  Download,
  FileText,
  HardDrive,
  Lock,
  Plus,
  ShieldAlert,
  Trash2,
  Upload,
} from "lucide-react";
import {
  clearAllCachedPdfs,
  getStorageStats,
  requestPersistentStorage,
  storageBackendLabel,
} from "../../lib/storage/adapter";
import {
  exportStudyBackup,
  importStudyBackup,
  type StudyBackupState,
} from "../../lib/studyStore";
import { getSubjectThemeKey, SUBJECT_TILE_META } from "../../lib/subjectTheme";

interface BenchProfile {
  profile: string;
  engine: string;
  output_bytes: number;
  reduction_percent: number;
  page_count: number;
  bookmark_count: number;
  link_count: number;
  elapsed_ms: number;
  acceptance: {
    not_larger_than_original: boolean;
    page_count_preserved: boolean;
    bookmarks_preserved: boolean;
    links_preserved: boolean;
    used_original_fallback: boolean;
    passed: boolean;
  };
}

interface BenchReport {
  inspection: {
    filename: string;
    size_bytes: number;
    page_count: number;
    estimated_kind: string;
    bookmark_count: number;
    link_count: number;
  };
  profiles: BenchProfile[];
  ghostscript_available: boolean;
  license_note: string;
}

interface LibraryPanelProps {
  books: BookRecord[];
  studyStats?: {
    completedCount: number;
    wrongCount: number;
    starredCount: number;
    notesCount: number;
  };
  onBackupRestored?: () => void;
  onOpenReader: (book: BookRecord) => void;
  onOpenGuide: (book: BookRecord) => void;
  onOpenDriveImport: () => void;
  onDeleteBook: (book: BookRecord) => void;
}

function formatKb(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  return `${(bytes / 1024).toFixed(1)} KB`;
}

export function LibraryPanel({
  books,
  studyStats,
  onBackupRestored,
  onOpenReader,
  onOpenGuide,
  onOpenDriveImport,
  onDeleteBook,
}: LibraryPanelProps) {
  const [backupMessage, setBackupMessage] = useState<string | null>(null);
  const [bench, setBench] = useState<BenchReport | null>(null);
  const [stats, setStats] = useState({
    persisted: false,
    usageBytes: 0,
    quotaBytes: 0,
    cachedCount: 0,
  });

  useEffect(() => {
    getStorageStats().then(setStats).catch(() => {});
    fetch("/samples/compression-benchmark.json")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.profiles) setBench(data);
      })
      .catch(() => {});
  }, [books.length]);

  async function enablePersist() {
    const ok = await requestPersistentStorage();
    setStats((s) => ({ ...s, persisted: ok }));
  }

  function handleExportBackup() {
    const data = exportStudyBackup();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `projukti-book-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupMessage("ব্যাকআপ JSON ফাইল ডাউনলোড হয়েছে!");
  }

  async function handleImportBackup(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text()) as Partial<StudyBackupState>;
      importStudyBackup(parsed);
      onBackupRestored?.();
      setBackupMessage("প্রগ্রেস সফলভাবে রিস্টোর হয়েছে!");
    } catch {
      setBackupMessage("ভুল JSON ফাইল — রিস্টোর করা যায়নি।");
    }
    e.target.value = "";
  }

  return (
    <section aria-label="বইয়ের লাইব্রেরি ও স্টোরেজ" className="space-y-3 sm:space-y-5">
      {/* Top Action Bar — minimal Eco Family card */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-[var(--border-hairline)]/80 bg-[var(--surface-card)] p-3 sm:p-5">
        <div>
          <h2 className="text-lg font-extrabold text-[var(--ink-primary)] sm:text-xl">
            তোমার অফলাইন লাইব্রেরি
          </h2>
          <p className="mt-0.5 text-xs text-[var(--ink-secondary)] sm:text-sm">
            ইন্টারনেট ছাড়াই ৬টি বইয়ের গাইড, সূত্র, MCQ ও 3D ল্যাব পড়ো।
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenDriveImport}
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[var(--accent)] px-4 py-2 text-xs font-bold text-white transition active:scale-[0.98] hover:bg-[var(--accent-hover)] sm:w-auto sm:text-sm"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Google Drive PDF যোগ করুন
        </button>
      </div>

      {/* Bold Color-Coded Subject Shelf (Edge-to-edge full-width mobile cards!) */}
      <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-3.5 lg:grid-cols-3">
        {books.map((book) => {
          const tKey = getSubjectThemeKey(book.subject_bn, book.id);
          const meta = SUBJECT_TILE_META[tKey];
          return (
            <article
              key={book.id}
              style={{ backgroundColor: book.is_private ? undefined : meta.bg }}
              className={`rethink-tile flex flex-col justify-between rounded-2xl p-5 space-y-4 ${
                book.is_private
                  ? "border border-[var(--border-hairline)] bg-[var(--surface-card)] text-[var(--ink-primary)]"
                  : "text-[#14182e]"
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                  <span className="opacity-80">
                    {meta.emoji} {book.is_private ? "প্রাইভেট Drive" : meta.tag}
                  </span>
                  <span className="rounded-full bg-black/10 px-2 py-0.5 text-[11px] tabular-nums">
                    {book.chapters.length} পাঠ • {book.pdf_page_count} পৃ.
                  </span>
                </div>
                <h3 className="font-display text-2xl font-extrabold leading-tight">
                  {book.title_bn}
                </h3>
                <p className="text-xs font-semibold opacity-80">
                  {book.class_label_bn} • {book.edition_year} • নেড়েচেড়ে দেখার ল্যাব, সমাধান আর কুইজ
                </p>
                {book.is_private && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[var(--warn-bg)] px-2 py-0.5 text-[11px] font-medium text-[var(--warn-ink)]">
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    শুধু তোমার ডিভাইসে সেভড
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenGuide(book)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#14182e] px-4 py-2 text-xs font-bold text-white hover:opacity-90"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  অধ্যায়গুলো দেখো →
                </button>
                <button
                  type="button"
                  onClick={() => onOpenReader(book)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-current/25 bg-white/75 px-3 py-2 text-xs font-bold text-[#14182e] hover:bg-white"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  PDF পড়ো
                </button>
                {book.is_private && (
                  <button
                    type="button"
                    onClick={() => onDeleteBook(book)}
                    aria-label="প্রাইভেট বইটি মুছে ফেলুন"
                    className="inline-flex items-center gap-1 rounded-xl border border-rose-300 bg-[var(--danger-bg)] px-2.5 py-2 text-xs font-semibold text-[var(--danger-ink)]"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Real Phase 0 Compression Benchmark (collapsible so mobile shelf stays minimal!) */}
      {bench && (
        <details className="rounded-2xl border border-[var(--border-hairline)]/80 bg-[var(--surface-card)] p-3.5 sm:p-4">
          <summary className="cursor-pointer text-sm font-bold text-[var(--ink-primary)] flex items-center justify-between gap-2">
            <span>Phase 0 PDF কমপ্রেশন বেঞ্চমার্ক (টেকনিক্যাল তথ্য)</span>
            <span className="rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-[10.5px] font-semibold text-[var(--accent-ink)]">
              Apache/MPL
            </span>
          </summary>
          <div className="mt-3 space-y-3">
          <p className="text-xs text-[var(--ink-secondary)]">
            ফাইল: {bench.inspection.filename} ({formatKb(bench.inspection.size_bytes)}) • ধরন:{" "}
            {bench.inspection.estimated_kind} • পৃষ্ঠা: {bench.inspection.page_count} • বুকমার্ক:{" "}
            {bench.inspection.bookmark_count} • লিংক: {bench.inspection.link_count}
          </p>

          <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="কমপ্রেশন তুলনা টেবিল">
            <table className="w-full min-w-[30rem] border-collapse text-sm">
              <thead>
                <tr className="border-b border-[var(--border-hairline)] text-left text-xs text-[var(--ink-secondary)]">
                  <th className="py-2 pr-3 font-medium">প্রোফাইল</th>
                  <th className="py-2 pr-3 font-medium">আউটপুট সাইজ</th>
                  <th className="py-2 pr-3 font-medium">হ্রাস</th>
                  <th className="py-2 pr-3 font-medium">সময়</th>
                  <th className="py-2 font-medium">Acceptance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {bench.profiles.map((p) => (
                  <tr key={p.profile}>
                    <td className="py-2.5 pr-3 font-medium capitalize text-[var(--ink-primary)]">
                      {p.profile}
                    </td>
                    <td className="py-2.5 pr-3 tabular-nums">{formatKb(p.output_bytes)}</td>
                    <td className="py-2.5 pr-3 tabular-nums text-[var(--accent-ink)] font-medium">
                      {p.reduction_percent >= 0 ? `-${p.reduction_percent}%` : `${p.reduction_percent}%`}
                    </td>
                    <td className="py-2.5 pr-3 tabular-nums text-[var(--ink-secondary)]">
                      {p.elapsed_ms.toFixed(0)} ms
                    </td>
                    <td className="py-2.5">
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        {p.acceptance.passed ? "পাস (পৃষ্ঠা/লিংক/বুকমার্ক অক্ষত)" : "ফেইল"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {!bench.ghostscript_available && (
            <p className="text-xs text-[var(--ink-secondary)]">
              নোট: এই মেশিনে Ghostscript (`gs`) ইনস্টল নেই, তাই শুধুমাত্র কমার্শিয়াল-সেফ `pikepdf/libqpdf + Pillow (CCITT G4)` বেঞ্চমার্ক চালানো হয়েছে।
            </p>
          )}
          </div>
        </details>
      )}

      {/* Progress Backup & Restore (#8) */}
      <article className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-semibold text-[var(--ink-primary)]">
              পড়ার প্রগ্রেস ব্যাকআপ ও রিস্টোর
            </h3>
            <p className="text-xs text-[var(--ink-secondary)]">
              সম্পন্ন পাঠ, ভুল-প্রশ্ন ডেস্ক, স্টার ও নোটস `.json` ফাইলে সেভ রেখে অন্য ফোনেও চালু করো।
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleExportBackup}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent)] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-hover)]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              ব্যাকআপ ডাউনলোড (.json)
            </button>
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-3.5 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent)]">
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              রিস্টোর করুন
              <input
                type="file"
                accept="application/json,.json"
                onChange={handleImportBackup}
                className="sr-only"
              />
            </label>
          </div>
        </div>
        {studyStats && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            <div className="rounded-xl bg-[var(--surface-subtle)] p-2.5 text-center">
              <p className="text-[var(--ink-secondary)]">সম্পন্ন পাঠ</p>
              <p className="text-base font-bold tabular-nums text-[var(--accent-ink)]">{studyStats.completedCount}</p>
            </div>
            <div className="rounded-xl bg-[var(--surface-subtle)] p-2.5 text-center">
              <p className="text-[var(--ink-secondary)]">ভুল রিভিশন</p>
              <p className="text-base font-bold tabular-nums text-[var(--danger-ink)]">{studyStats.wrongCount}</p>
            </div>
            <div className="rounded-xl bg-[var(--surface-subtle)] p-2.5 text-center">
              <p className="text-[var(--ink-secondary)]">★ সেভড প্রশ্ন</p>
              <p className="text-base font-bold tabular-nums text-amber-600 dark:text-amber-300">{studyStats.starredCount}</p>
            </div>
            <div className="rounded-xl bg-[var(--surface-subtle)] p-2.5 text-center">
              <p className="text-[var(--ink-secondary)]">ব্যক্তিগত নোট</p>
              <p className="text-base font-bold tabular-nums text-[var(--ink-primary)]">{studyStats.notesCount}</p>
            </div>
          </div>
        )}
        {backupMessage && (
          <p className="text-xs font-semibold text-[var(--accent-ink)]">{backupMessage}</p>
        )}
      </article>

      {/* Offline Storage Health */}
      <article className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="inline-flex items-center gap-1.5 text-base font-semibold text-[var(--ink-primary)]">
            <HardDrive className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            অফলাইন স্টোরেজ স্ট্যাটাস
          </h3>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={async () => {
                const removed = await clearAllCachedPdfs();
                const refreshed = await getStorageStats();
                setStats(refreshed);
                setBackupMessage(
                  removed > 0
                    ? `${removed}টি ক্যাশড PDF মুছে লোকাল স্টোরেজ পরিষ্কার করা হয়েছে (নোটস ও প্রগ্রেস সুরক্ষিত!)`
                    : "কোনো বাড়তি ক্যাশড PDF নেই — স্টোরেজ ইতিমধ্যেই পরিষ্কার!"
                );
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-rose-300 bg-[var(--danger-bg)] px-3 py-1.5 text-xs font-medium text-[var(--danger-ink)]"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              ক্যাশ পরিষ্কার করুন
            </button>
            <button
              type="button"
              onClick={enablePersist}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)]"
            >
              <Database className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              {stats.persisted ? "স্থায়ী স্টোরেজ সক্রিয়" : "স্থায়ী স্টোরেজ চালু করুন"}
            </button>
          </div>
        </div>
        <div className="grid gap-2 text-xs sm:grid-cols-3">
          <div className="rounded-xl bg-[var(--surface-subtle)] p-3">
            <p className="text-[var(--ink-secondary)]">ইঞ্জিন</p>
            <p className="mt-0.5 font-medium text-[var(--ink-primary)]">{storageBackendLabel()}</p>
          </div>
          <div className="rounded-xl bg-[var(--surface-subtle)] p-3">
            <p className="text-[var(--ink-secondary)]">ক্যাশকৃত PDF</p>
            <p className="mt-0.5 font-medium tabular-nums text-[var(--ink-primary)]">
              {stats.cachedCount} টি • ব্যবহৃত {formatKb(stats.usageBytes)}
            </p>
          </div>
          <div className="rounded-xl bg-[var(--surface-subtle)] p-3">
            <p className="text-[var(--ink-secondary)]">iOS সুরক্ষা</p>
            <p className="mt-0.5 inline-flex items-center gap-1 font-medium text-[var(--warn-ink)]">
              <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Safari 7-day eviction এড়াতে হোম স্ক্রিনে ইনস্টল বা Capacitor অ্যাপ ব্যবহার করুন
            </p>
          </div>
        </div>
      </article>
    </section>
  );
}

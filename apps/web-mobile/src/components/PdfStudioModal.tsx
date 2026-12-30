import { useRef, useState } from "react";
import { CheckCircle2, CloudUpload, Loader2, Server, Sliders, X } from "lucide-react";

interface ProfileReport {
  profile: string;
  output_bytes: number;
  reduction_percent: number;
  elapsed_ms: number;
  serve_url: string;
  acceptance: {
    passed: boolean;
    page_count_preserved: boolean;
    bookmarks_preserved: boolean;
    links_preserved: boolean;
    not_larger_than_original: boolean;
  };
}

interface UploadResult {
  book_id: string;
  default_profile: string;
  original_bytes: number;
  optimized_bytes: number;
  reduction_percent: number;
  page_count: number;
  profiles?: Record<string, ProfileReport>;
  serve_url: string;
}

interface PdfStudioModalProps {
  dialogRef: React.RefObject<HTMLDialogElement | null>;
  bookId: string;
  bookTitleBn: string;
  apiBaseUrl: string;
  onPublished: (result: UploadResult) => void;
}

function fmtSize(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  return `${(bytes / 1024).toFixed(1)} KB`;
}

export function PdfStudioModal({
  dialogRef,
  bookId,
  bookTitleBn,
  apiBaseUrl,
  onPublished,
}: PdfStudioModalProps) {
  const [file, setFile] = useState<File | null>(null);
  const [profile, setProfile] = useState<"original" | "balanced" | "ultra-lite">("balanced");
  const [useCustom, setUseCustom] = useState(false);
  const [dpi, setDpi] = useState(150);
  const [quality, setQuality] = useState(75);
  const [grayscale, setGrayscale] = useState(false);
  const [adminKey, setAdminKey] = useState(() => {
    try {
      return sessionStorage.getItem("bd-pdf-admin-key") || "";
    } catch {
      return "";
    }
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<UploadResult | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handlePublish(e: React.FormEvent) {
    e.preventDefault();
    if (!file) {
      setError("প্রথমে একটি PDF ফাইল নির্বাচন করুন।");
      return;
    }
    setError(null);
    setBusy(true);
    setResult(null);

    try {
      const qs = new URLSearchParams({
        profile,
        build_all_profiles: "true",
      });
      if (useCustom) {
        qs.set("dpi", String(dpi));
        qs.set("quality", String(quality));
        qs.set("grayscale", String(grayscale));
      }
      const fd = new FormData();
      fd.append("file", file);

      const headers: Record<string, string> = {};
      if (adminKey.trim()) headers["X-Admin-Key"] = adminKey.trim();

      const resp = await fetch(`${apiBaseUrl.replace(/\/$/, "")}/api/books/${bookId}/upload?${qs}`, {
        method: "POST",
        headers,
        body: fd,
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        throw new Error(data.detail || `সার্ভার ত্রুটি (HTTP ${resp.status})`);
      }
      setResult(data as UploadResult);
      onPublished(data as UploadResult);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "API সার্ভার চালু নেই (`http://127.0.0.1:8000`)। ব্যাকএন্ড চালু করে আবার চেষ্টা করুন।"
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <dialog ref={dialogRef} aria-labelledby="studio-title">
      <div className="p-5 space-y-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 id="studio-title" className="flex items-center gap-2 text-lg font-bold text-[var(--ink-primary)]">
              <Server className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
              সার্ভার PDF স্টুডিও ও কমপ্রেশন
            </h2>
            <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
              {bookTitleBn} — সার্ভারে (PC/VPS) আপলোড ও কমপ্রেস হয়ে সবার জন্য সেট হবে।
            </p>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="বন্ধ করুন"
            className="rounded-lg p-1.5 hover:bg-[var(--surface-subtle)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handlePublish} className="space-y-4">
          {/* File Drop / Pick */}
          <div
            onClick={() => inputRef.current?.click()}
            className="cursor-pointer rounded-2xl border-2 border-dashed border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-5 text-center transition hover:border-[var(--accent)]"
          >
            <CloudUpload className="mx-auto h-7 w-7 text-[var(--accent)]" aria-hidden="true" />
            <p className="mt-1.5 text-sm font-semibold text-[var(--ink-primary)]">
              {file ? `${file.name} (${fmtSize(file.size)})` : "আসল PDF ফাইল নির্বাচন করো"}
            </p>
            <p className="text-xs text-[var(--ink-secondary)]">
              {file ? "অন্য ফাইল দিতে ক্লিক করো" : "ব্রাউজার থেকে ডাউনলোড করা NCTB PDF (.pdf)"}
            </p>
            <input
              ref={inputRef}
              type="file"
              accept="application/pdf,.pdf"
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              className="sr-only"
            />
          </div>

          {/* Quality Profile Buttons */}
          <div className="space-y-2">
            <p className="text-xs font-semibold text-[var(--ink-secondary)]">ডিফল্ট কোয়ালিটি বেছে নাও:</p>
            <div className="grid grid-cols-3 gap-2 text-xs">
              {(
                [
                  ["original", "HD Original", "০% লস"],
                  ["balanced", "Balanced", "150 DPI • সেরা"],
                  ["ultra-lite", "Ultra-Lite", "105 DPI • ছোট MB"],
                ] as const
              ).map(([id, title, sub]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setProfile(id);
                    setUseCustom(false);
                  }}
                  className={`rounded-xl border p-2.5 text-left transition ${
                    profile === id && !useCustom
                      ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-ink)]"
                      : "border-[var(--border-hairline)] bg-[var(--surface-card)]"
                  }`}
                >
                  <p className="font-bold">{title}</p>
                  <p className="mt-0.5 text-[10px] opacity-80">{sub}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Custom Quality Toggle */}
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-3 space-y-3">
            <label className="flex cursor-pointer items-center justify-between text-xs font-semibold text-[var(--ink-primary)]">
              <span className="inline-flex items-center gap-1.5">
                <Sliders className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                নিজের মতো কাস্টম DPI ও Quality সেট করো
              </span>
              <input
                type="checkbox"
                checked={useCustom}
                onChange={(e) => setUseCustom(e.target.checked)}
                className="h-4 w-4 accent-[var(--accent)]"
              />
            </label>

            {useCustom && (
              <div className="grid gap-3 sm:grid-cols-2 text-xs pt-1">
                <label className="space-y-1">
                  <span className="flex justify-between font-medium">
                    <span>DPI (শার্পনেস)</span>
                    <strong className="tabular-nums text-[var(--accent-ink)]">{dpi}</strong>
                  </span>
                  <input
                    type="range"
                    min={80}
                    max={240}
                    step={5}
                    value={dpi}
                    onChange={(e) => setDpi(Number(e.target.value))}
                    className="w-full accent-[var(--accent)]"
                  />
                </label>
                <label className="space-y-1">
                  <span className="flex justify-between font-medium">
                    <span>JPEG Quality</span>
                    <strong className="tabular-nums text-[var(--accent-ink)]">{quality}%</strong>
                  </span>
                  <input
                    type="range"
                    min={45}
                    max={95}
                    step={5}
                    value={quality}
                    onChange={(e) => setQuality(Number(e.target.value))}
                    className="w-full accent-[var(--accent)]"
                  />
                </label>
                <label className="flex items-center gap-2 sm:col-span-2">
                  <input
                    type="checkbox"
                    checked={grayscale}
                    onChange={(e) => setGrayscale(e.target.checked)}
                    className="h-4 w-4 accent-[var(--accent)]"
                  />
                  <span>সাদাকালো (Grayscale — ফাইল আরও ছোট হবে)</span>
                </label>
              </div>
            )}
          </div>

          <label className="block space-y-1 text-xs">
            <span className="font-semibold text-[var(--ink-secondary)]">
              Admin API Key (পাবলিক VPS-এ লক থাকলে দিন, লোকালহোস্টে ঐচ্ছিক)
            </span>
            <input
              type="password"
              value={adminKey}
              onChange={(e) => {
                setAdminKey(e.target.value);
                try {
                  sessionStorage.setItem("bd-pdf-admin-key", e.target.value);
                } catch {
                  // Ignore storage errors.
                }
              }}
              placeholder="X-Admin-Key..."
              className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-3 py-2 text-xs"
            />
          </label>

          {error && (
            <p className="rounded-xl bg-[var(--danger-bg)] px-3 py-2 text-xs text-[var(--danger-ink)]">
              {error}
            </p>
          )}

          {result && (
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3.5 text-xs space-y-2">
              <p className="flex items-center gap-1.5 font-bold text-emerald-800 dark:text-emerald-200">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                সার্ভারে সফলভাবে কমপ্রেস ও পাবলিশ হয়েছে!
              </p>
              <p className="text-[var(--ink-primary)] tabular-nums">
                মূল সাইজ: <strong>{fmtSize(result.original_bytes)}</strong> → অপটিমাইজড:{" "}
                <strong>{fmtSize(result.optimized_bytes)}</strong> ({result.reduction_percent >= 0 ? `-${result.reduction_percent}%` : `${result.reduction_percent}%`}) • {result.page_count} পৃষ্ঠা
              </p>
              {result.profiles && (
                <div className="grid grid-cols-3 gap-1.5 pt-1 text-[11px] tabular-nums">
                  {Object.values(result.profiles).map((p) => (
                    <div key={p.profile} className="rounded-lg bg-[var(--surface-card)] p-2 text-center">
                      <p className="font-bold capitalize">{p.profile}</p>
                      <p>{fmtSize(p.output_bytes)}</p>
                    </div>
                  ))}
                </div>
              )}
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="w-full rounded-lg bg-[var(--accent)] py-2 font-semibold text-white"
              >
                এখনই হাই-DPI অটো-স্ক্রল রিডারে পড়ো →
              </button>
            </div>
          )}

          {!result && (
            <button
              type="submit"
              disabled={busy || !file}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] py-3 text-sm font-bold text-white hover:bg-[var(--accent-hover)] disabled:opacity-45"
            >
              {busy ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  সার্ভারে কমপ্রেস ও পাবলিশ হচ্ছে...
                </>
              ) : (
                "কমপ্রেস করে সবার জন্য সার্ভারে সেট করো"
              )}
            </button>
          )}
        </form>
      </div>
    </dialog>
  );
}

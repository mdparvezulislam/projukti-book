import { useState } from "react";
import { Loader2, Send, ShieldCheck, WifiOff } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  text: string;
}

interface AiTutorPanelProps {
  bookId: string;
  chapterId: string;
  isOnline: boolean;
  isPrivateBook: boolean;
  byokKey: string;
  apiBaseUrl: string;
  onOpenSettings: () => void;
}

const SUGGESTIONS = [
  "জড়তা ও ভরের সম্পর্ক সহজ উদাহরণসহ বোঝাও।",
  "ঘর্ষণ বলকে কেন প্রয়োজনীয় উপদ্রব বলা হয়?",
  "45° কোণে প্রাসের পাল্লা কেন সর্বোচ্চ হয়?",
];

export function AiTutorPanel({
  bookId,
  chapterId,
  isOnline,
  isPrivateBook,
  byokKey,
  apiBaseUrl,
  onOpenSettings,
}: AiTutorPanelProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function ask(questionText: string) {
    const q = questionText.trim();
    if (!q || !isOnline || sending) return;
    setError(null);
    setMessages((prev) => [...prev, { role: "user", text: q }]);
    setInput("");
    setSending(true);

    try {
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (byokKey.trim()) headers["X-BYOK-Gemini-Key"] = byokKey.trim();

      const resp = await fetch(`${apiBaseUrl}/api/ai/chat`, {
        method: "POST",
        headers,
        body: JSON.stringify({
          book_id: bookId,
          chapter_id: chapterId,
          question: q,
          is_private_book: isPrivateBook,
          has_paid_tier_consent: Boolean(byokKey.trim()),
        }),
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        throw new Error(data.detail || `সার্ভার ত্রুটি (HTTP ${resp.status})`);
      }
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: data.answer_bn || "কোনো উত্তর পাওয়া যায়নি।" },
      ]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "API সার্ভারের সাথে সংযোগ করা যায়নি। ব্যাকএন্ড চালু আছে কিনা দেখুন।"
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <section
      aria-label="অনলাইন AI টিউটর"
      className="flex flex-col gap-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-4"
    >
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
        <div>
          <h2 className="text-lg font-bold text-[var(--ink-primary)]">AI শিক্ষক সহকারী</h2>
          <p className="text-xs text-[var(--ink-secondary)]">
            Gemini API প্রক্সির মাধ্যমে চলে (`FileSearchStore` সার্ভার-সাইড RAG)।
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenSettings}
          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-2.5 py-1.5 text-xs font-medium text-[var(--ink-primary)]"
        >
          <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
          {byokKey ? "BYOK সক্রিয়" : "BYOK / প্রাইভেসি"}
        </button>
      </div>

      {!isOnline && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-xl border border-rose-300 bg-[var(--danger-bg)] px-3.5 py-2.5 text-sm font-medium text-[var(--danger-ink)]"
        >
          <WifiOff className="h-4 w-4 shrink-0" aria-hidden="true" />
          AI চ্যাটের জন্য ইন্টারনেট দরকার — তবে বই, সারাংশ, MCQ, সূত্র ও 3D ল্যাব অফলাইনেই চালু আছে!
        </div>
      )}

      <div className="space-y-3 min-h-[12rem] max-h-[26rem] overflow-y-auto pr-1">
        {messages.length === 0 ? (
          <div className="space-y-2.5 py-4">
            <p className="text-sm text-[var(--ink-secondary)]">
              একটি দ্রুত প্রশ্ন বেছে নাও অথবা নিচে নিজের প্রশ্ন লেখো:
            </p>
            <div className="flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  disabled={!isOnline}
                  onClick={() => ask(s)}
                  className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-3 py-1.5 text-left text-xs text-[var(--ink-primary)] hover:border-[var(--accent)] disabled:opacity-50"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((m, i) => (
            <div
              key={i}
              className={`rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                m.role === "user"
                  ? "ml-auto max-w-[85%] bg-[var(--accent)] text-white"
                  : "mr-auto max-w-[90%] border border-[var(--border-hairline)] bg-[var(--surface-subtle)] text-[var(--ink-primary)]"
              }`}
            >
              {m.text}
            </div>
          ))
        )}
        {sending && (
          <div className="inline-flex items-center gap-2 text-sm text-[var(--ink-secondary)]">
            <Loader2 className="h-4 w-4 animate-spin text-[var(--accent)]" aria-hidden="true" />
            উত্তর তৈরি হচ্ছে...
          </div>
        )}
      </div>

      {error && (
        <p className="rounded-xl bg-[var(--warn-bg)] px-3 py-2 text-xs text-[var(--warn-ink)]">
          {error}
        </p>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(input);
        }}
        className="flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          disabled={!isOnline || sending}
          onChange={(e) => setInput(e.target.value)}
          placeholder={isOnline ? "অধ্যায় সম্পর্কে প্রশ্ন লেখো..." : "ইন্টারনেট সংযোগ নেই"}
          aria-label="প্রশ্ন লিখুন"
          className="min-w-0 flex-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-3.5 py-2 text-sm text-[var(--ink-primary)] disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={!isOnline || sending || !input.trim()}
          aria-label="পাঠান"
          className="inline-flex items-center justify-center rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white disabled:opacity-40"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
        </button>
      </form>
    </section>
  );
}

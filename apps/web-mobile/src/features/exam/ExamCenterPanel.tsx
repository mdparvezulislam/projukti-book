import { useEffect, useMemo, useState } from "react";
import type { BookRecord, ChapterBundle, McqItem } from "@bd-pdf/schema";
import {
  Award,
  CheckCircle2,
  History,
  Play,
  RotateCcw,
  Star,
  Timer,
  Volume2,
  VolumeX,
  XCircle,
} from "lucide-react";
import { speakText, stopSpeaking } from "../../lib/speech";
import type { ExamHistoryEntry } from "../../lib/studyStore";

type ExamTab = "model" | "wrong" | "starred" | "history";

interface IndexedMcq {
  mcq: McqItem;
  book: BookRecord;
  chapterTitleBn: string;
}

interface ExamCenterPanelProps {
  books: BookRecord[];
  activeBook: BookRecord;
  chaptersMap: Record<string, ChapterBundle>;
  wrongMcqIds: string[];
  starredMcqIds: string[];
  examHistory: ExamHistoryEntry[];
  onRecordOutcome: (mcqId: string, isCorrect: boolean) => void;
  onToggleStar: (mcqId: string) => void;
  onPushHistory: (entry: Omit<ExamHistoryEntry, "id" | "created_at">) => void;
  onJumpToPage: (book: BookRecord, page: number) => void;
}

const BN_LABELS = ["ক", "খ", "গ", "ঘ"];

function fmtTime(sec: number): string {
  const safe = Math.max(0, sec);
  return `${String(Math.floor(safe / 60)).padStart(2, "0")}:${String(safe % 60).padStart(2, "0")}`;
}

export function ExamCenterPanel({
  books,
  activeBook,
  chaptersMap,
  wrongMcqIds,
  starredMcqIds,
  examHistory,
  onRecordOutcome,
  onToggleStar,
  onPushHistory,
  onJumpToPage,
}: ExamCenterPanelProps) {
  const [subTab, setSubTab] = useState<ExamTab>("model");
  const [selectedBookId, setSelectedBookId] = useState(activeBook.id);
  const [selectedChapterIds, setSelectedChapterIds] = useState<string[]>([]);
  const [questionLimit, setQuestionLimit] = useState<number>(10);
  const [timeMinutes, setTimeMinutes] = useState<number>(10);

  const [sessionMcqs, setSessionMcqs] = useState<IndexedMcq[] | null>(null);
  const [sessionLabel, setSessionLabel] = useState("");
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [remainingSec, setRemainingSec] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  useEffect(() => {
    setSelectedBookId(activeBook.id);
  }, [activeBook.id]);

  const targetBook = books.find((b) => b.id === selectedBookId) ?? activeBook;

  const availableChapters = useMemo(
    () => targetBook.chapters.filter((ch) => (chaptersMap[ch.chapter_id]?.mcqs.length ?? 0) > 0),
    [targetBook, chaptersMap]
  );

  // Build global MCQ index for Wrong Deck & Starred Deck
  const allMcqs = useMemo<IndexedMcq[]>(() => {
    const out: IndexedMcq[] = [];
    for (const book of books) {
      for (const ch of book.chapters) {
        const bundle = chaptersMap[ch.chapter_id];
        if (!bundle) continue;
        for (const mcq of bundle.mcqs) {
          out.push({ mcq, book, chapterTitleBn: ch.title_bn });
        }
      }
    }
    return out;
  }, [books, chaptersMap]);

  const wrongDeck = useMemo(
    () => allMcqs.filter((item) => wrongMcqIds.includes(item.mcq.id)),
    [allMcqs, wrongMcqIds]
  );
  const starredDeck = useMemo(
    () => allMcqs.filter((item) => starredMcqIds.includes(item.mcq.id)),
    [allMcqs, starredMcqIds]
  );

  // Countdown + Elapsed timer during active Model Test
  useEffect(() => {
    if (!sessionMcqs || submitted) return;
    const id = window.setInterval(() => {
      setElapsedSec((s) => s + 1);
      setRemainingSec((r) => {
        if (r <= 1) {
          finishSession(true);
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionMcqs, submitted]);

  function startModelTest(customPool?: IndexedMcq[], customLabel?: string) {
    let pool: IndexedMcq[] = customPool ?? [];
    if (!customPool) {
      const chFilter =
        selectedChapterIds.length > 0
          ? availableChapters.filter((c) => selectedChapterIds.includes(c.chapter_id))
          : availableChapters;
      for (const ch of chFilter) {
        const bundle = chaptersMap[ch.chapter_id];
        if (!bundle) continue;
        for (const mcq of bundle.mcqs) {
          pool.push({ mcq, book: targetBook, chapterTitleBn: ch.title_bn });
        }
      }
    }
    if (pool.length === 0) return;

    // Shuffle cleanly
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const chosen = customPool
      ? shuffled
      : questionLimit > 0
      ? shuffled.slice(0, questionLimit)
      : shuffled;

    setSessionMcqs(chosen);
    setSessionLabel(customLabel ?? `${targetBook.title_bn} মডেল টেস্ট`);
    setAnswers({});
    setSubmitted(false);
    setElapsedSec(0);
    setRemainingSec(timeMinutes * 60);
    stopSpeaking();
    setSpeakingId(null);
  }

  function finishSession(auto = false) {
    if (!sessionMcqs || submitted) return;
    setSubmitted(true);
    let correct = 0;
    for (const item of sessionMcqs) {
      const picked = answers[item.mcq.id];
      const ok = picked === item.mcq.answer_index;
      if (ok) correct += 1;
      if (picked !== undefined || auto) {
        onRecordOutcome(item.mcq.id, ok);
      }
    }
    const total = sessionMcqs.length;
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    onPushHistory({
      book_id: selectedBookId,
      label_bn: sessionLabel,
      total,
      correct,
      pct,
      seconds: elapsedSec,
    });
  }

  function toggleSpeak(item: IndexedMcq) {
    if (speakingId === item.mcq.id) {
      stopSpeaking();
      setSpeakingId(null);
      return;
    }
    const lang = item.book.subject_bn === "English" ? "en" : "bn";
    const text = `${item.mcq.question}. ${item.mcq.options.join(". ")}`;
    if (speakText(text, lang)) setSpeakingId(item.mcq.id);
  }

  function renderDeckCards(items: IndexedMcq[], emptyMsg: string, practiceLabel: string) {
    if (items.length === 0) {
      return (
        <div className="rounded-2xl border border-dashed border-[var(--border-hairline)] bg-[var(--surface-card)] p-8 text-center text-sm text-[var(--ink-secondary)]">
          {emptyMsg}
        </div>
      );
    }
    return (
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-semibold text-[var(--ink-primary)] tabular-nums">
            মোট {items.length}টি প্রশ্ন
          </p>
          <button
            type="button"
            onClick={() => startModelTest(items, practiceLabel)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent)] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-hover)]"
          >
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            এগুলো দিয়ে পরীক্ষা দাও
          </button>
        </div>

        {items.map((item, idx) => {
          const isStarred = starredMcqIds.includes(item.mcq.id);
          return (
            <article
              key={item.mcq.id}
              className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-4 space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-0.5">
                  <p className="text-[11px] font-medium text-[var(--accent-ink)]">
                    {item.book.title_bn} • {item.chapterTitleBn}
                  </p>
                  <p className="text-sm font-semibold text-[var(--ink-primary)]">
                    {idx + 1}. {item.mcq.question}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => toggleSpeak(item)}
                    aria-label="প্রশ্ন শুনো"
                    className="rounded-lg border border-[var(--border-hairline)] p-1.5 text-[var(--ink-secondary)] hover:text-[var(--accent)]"
                  >
                    {speakingId === item.mcq.id ? (
                      <VolumeX className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                    ) : (
                      <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleStar(item.mcq.id)}
                    aria-label={isStarred ? "স্টার সরান" : "স্টার দিন"}
                    className="rounded-lg border border-[var(--border-hairline)] p-1.5"
                  >
                    <Star
                      className={`h-3.5 w-3.5 ${
                        isStarred ? "fill-amber-400 text-amber-500" : "text-[var(--ink-secondary)]"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
              <p className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500/12 px-3 py-1 text-xs font-semibold text-emerald-800 dark:text-emerald-200">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                সঠিক উত্তর: {BN_LABELS[item.mcq.answer_index]}. {item.mcq.options[item.mcq.answer_index]}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-secondary)]">
                <span>{item.mcq.explanation_bn}</span>
                <button
                  type="button"
                  onClick={() => onJumpToPage(item.book, item.mcq.source_citation.pdf_page)}
                  className="font-semibold text-[var(--accent-ink)] tabular-nums underline"
                >
                  পৃ. {item.mcq.source_citation.pdf_page} →
                </button>
              </div>
            </article>
          );
        })}
      </div>
    );
  }

  // Active Running Exam View
  if (sessionMcqs) {
    const answered = Object.keys(answers).length;
    const correct = sessionMcqs.filter((it) => answers[it.mcq.id] === it.mcq.answer_index).length;
    const pct = sessionMcqs.length > 0 ? Math.round((correct / sessionMcqs.length) * 100) : 0;

    return (
      <section className="space-y-4 pb-8">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-card)] px-4 py-3">
          <div>
            <p className="text-xs font-semibold text-[var(--accent-ink)]">{sessionLabel}</p>
            <p className="text-sm font-bold text-[var(--ink-primary)] tabular-nums">
              উত্তর: {answered} / {sessionMcqs.length}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-bold text-[var(--accent-ink)] tabular-nums">
              <Timer className="h-3.5 w-3.5" aria-hidden="true" />
              {submitted ? fmtTime(elapsedSec) : fmtTime(remainingSec)}
            </span>
            <button
              type="button"
              onClick={() => {
                stopSpeaking();
                setSessionMcqs(null);
              }}
              className="rounded-lg border border-[var(--border-hairline)] px-3 py-1 text-xs font-medium"
            >
              বন্ধ
            </button>
          </div>
        </div>

        {submitted && (
          <div className="rounded-2xl border border-[var(--accent)] bg-[var(--accent-soft)] p-6 text-center space-y-2">
            <Award className="mx-auto h-9 w-9 text-[var(--accent)]" aria-hidden="true" />
            <p className="text-3xl font-bold tabular-nums text-[var(--accent-ink)]">
              {correct} / {sessionMcqs.length} ({pct}%)
            </p>
            <p className="text-xs text-[var(--ink-primary)]">
              ভুল উত্তরগুলো স্বয়ংক্রিয়ভাবে “ভুল রিভিশন” ডেস্কে যোগ হয়েছে; পরেরবার ঠিক হলেই মুছে যাবে!
            </p>
            <button
              type="button"
              onClick={() => startModelTest(sessionMcqs, sessionLabel)}
              className="mt-1 inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              আবার দাও
            </button>
          </div>
        )}

        {sessionMcqs.map((item, idx) => {
          const picked = answers[item.mcq.id];
          const isStarred = starredMcqIds.includes(item.mcq.id);
          return (
            <article
              key={item.mcq.id}
              className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-4 space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-semibold text-[var(--ink-primary)]">
                  {idx + 1}. {item.mcq.question}
                </p>
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => toggleSpeak(item)}
                    aria-label="প্রশ্ন শুনো"
                    className="rounded-lg border border-[var(--border-hairline)] p-1.5"
                  >
                    <Volume2 className="h-3.5 w-3.5 text-[var(--ink-secondary)]" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleStar(item.mcq.id)}
                    aria-label="স্টার"
                    className="rounded-lg border border-[var(--border-hairline)] p-1.5"
                  >
                    <Star
                      className={`h-3.5 w-3.5 ${
                        isStarred ? "fill-amber-400 text-amber-500" : "text-[var(--ink-secondary)]"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {item.mcq.options.map((opt, oIdx) => {
                  const isPicked = picked === oIdx;
                  const isRight = oIdx === item.mcq.answer_index;
                  let cls =
                    "border-[var(--border-hairline)] bg-[var(--surface-subtle)] text-[var(--ink-primary)] hover:border-[var(--accent)]";
                  if (!submitted && isPicked) {
                    cls = "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-ink)] font-semibold";
                  } else if (submitted && isRight) {
                    cls = "border-emerald-500 bg-emerald-500/12 text-emerald-800 dark:text-emerald-200 font-semibold";
                  } else if (submitted && isPicked && !isRight) {
                    cls = "border-rose-500 bg-[var(--danger-bg)] text-[var(--danger-ink)]";
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={submitted}
                      onClick={() => setAnswers((p) => ({ ...p, [item.mcq.id]: oIdx }))}
                      className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left text-sm transition ${cls}`}
                    >
                      <span>
                        <strong className="mr-1">{BN_LABELS[oIdx]}.</strong>
                        {opt}
                      </span>
                      {submitted && isRight && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />}
                      {submitted && isPicked && !isRight && <XCircle className="h-4 w-4 shrink-0 text-rose-600" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
              {submitted && (
                <p className="rounded-xl bg-[var(--surface-subtle)] px-3 py-2 text-xs text-[var(--ink-secondary)]">
                  <strong>ব্যাখ্যা:</strong> {item.mcq.explanation_bn}
                </p>
              )}
            </article>
          );
        })}

        {!submitted && (
          <button
            type="button"
            disabled={answered === 0}
            onClick={() => finishSession(false)}
            className="w-full rounded-2xl bg-[var(--accent)] py-3.5 text-sm font-bold text-white hover:bg-[var(--accent-hover)] disabled:opacity-45"
          >
            মডেল টেস্ট জমা দাও ({answered}/{sessionMcqs.length})
          </button>
        )}
      </section>
    );
  }

  return (
    <section aria-label="মডেল টেস্ট ও ভুল-প্রশ্ন রিভিশন" className="space-y-4 pb-8">
      <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-4 space-y-3">
        <div>
          <h2 className="text-xl font-bold text-[var(--ink-primary)]">
            পরীক্ষা কেন্দ্র ও রিভিশন
          </h2>
          <p className="text-xs text-[var(--ink-secondary)]">
            মাল্টি-অধ্যায় মডেল টেস্ট, ভুল হওয়া প্রশ্নের আলাদা রিভিশন ও স্টার-সেভড প্রশ্ন।
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 rounded-xl bg-[var(--surface-subtle)] p-1 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setSubTab("model")}
            className={`rounded-lg py-2 transition ${
              subTab === "model" ? "bg-[var(--surface-card)] text-[var(--accent-ink)] shadow-sm" : "text-[var(--ink-secondary)]"
            }`}
          >
            মডেল টেস্ট
          </button>
          <button
            type="button"
            onClick={() => setSubTab("wrong")}
            className={`rounded-lg py-2 transition ${
              subTab === "wrong" ? "bg-[var(--surface-card)] text-[var(--danger-ink)] shadow-sm" : "text-[var(--ink-secondary)]"
            }`}
          >
            ভুল রিভিশন ({wrongDeck.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab("starred")}
            className={`rounded-lg py-2 transition ${
              subTab === "starred" ? "bg-[var(--surface-card)] text-amber-700 dark:text-amber-300 shadow-sm" : "text-[var(--ink-secondary)]"
            }`}
          >
            ★ সেভড ({starredDeck.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab("history")}
            className={`inline-flex items-center justify-center gap-1 rounded-lg py-2 transition ${
              subTab === "history" ? "bg-[var(--surface-card)] text-[var(--accent-ink)] shadow-sm" : "text-[var(--ink-secondary)]"
            }`}
          >
            <History className="h-3.5 w-3.5" aria-hidden="true" />
            ইতিহাস ({examHistory.length})
          </button>
        </div>
      </div>

      {subTab === "model" && (
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-5 space-y-4">
          <div className="grid gap-3 sm:grid-cols-3 text-sm">
            <label className="space-y-1">
              <span className="text-xs font-semibold text-[var(--ink-secondary)]">বই নির্বাচন</span>
              <select
                value={selectedBookId}
                onChange={(e) => {
                  setSelectedBookId(e.target.value);
                  setSelectedChapterIds([]);
                }}
                className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-3 py-2 text-xs font-medium"
              >
                {books.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.title_bn}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-1">
              <span className="text-xs font-semibold text-[var(--ink-secondary)]">প্রশ্ন সংখ্যা</span>
              <select
                value={questionLimit}
                onChange={(e) => setQuestionLimit(Number(e.target.value))}
                className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-3 py-2 text-xs font-medium"
              >
                <option value={5}>৫টি প্রশ্ন</option>
                <option value={10}>১০টি প্রশ্ন</option>
                <option value={20}>২০টি প্রশ্ন</option>
                <option value={30}>৩০টি প্রশ্ন</option>
                <option value={0}>সব প্রশ্ন</option>
              </select>
            </label>
            <label className="space-y-1">
              <span className="text-xs font-semibold text-[var(--ink-secondary)]">সময়সীমা</span>
              <select
                value={timeMinutes}
                onChange={(e) => setTimeMinutes(Number(e.target.value))}
                className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-3 py-2 text-xs font-medium"
              >
                <option value={5}>৫ মিনিট</option>
                <option value={10}>১০ মিনিট</option>
                <option value={20}>২০ মিনিট</option>
                <option value={30}>৩০ মিনিট</option>
              </select>
            </label>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[var(--ink-secondary)]">
                পাঠ বেছে নাও ({selectedChapterIds.length === 0 ? "সব পাঠ নির্বাচিত" : `${selectedChapterIds.length}টি পাঠ`})
              </span>
              {selectedChapterIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedChapterIds([])}
                  className="font-semibold text-[var(--accent-ink)] underline"
                >
                  সব সিলেক্ট করো
                </button>
              )}
            </div>
            <div className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-3 max-h-56 overflow-y-auto pr-1">
              {availableChapters.map((ch) => {
                const checked = selectedChapterIds.includes(ch.chapter_id);
                const cnt = chaptersMap[ch.chapter_id]?.mcqs.length ?? 0;
                return (
                  <label
                    key={ch.chapter_id}
                    className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs transition ${
                      checked
                        ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-ink)] font-semibold"
                        : "border-[var(--border-hairline)] bg-[var(--surface-subtle)]"
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() =>
                          setSelectedChapterIds((prev) =>
                            prev.includes(ch.chapter_id)
                              ? prev.filter((id) => id !== ch.chapter_id)
                              : [...prev, ch.chapter_id]
                          )
                        }
                        className="accent-[var(--accent)]"
                      />
                      <span className="truncate">
                        {ch.chapter_number}. {ch.title_bn}
                      </span>
                    </span>
                    <span className="shrink-0 opacity-70 tabular-nums">{cnt}</span>
                  </label>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            disabled={availableChapters.length === 0}
            onClick={() => startModelTest()}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] py-3 text-sm font-bold text-white hover:bg-[var(--accent-hover)] disabled:opacity-45"
          >
            <Play className="h-4 w-4" aria-hidden="true" />
            মডেল টেস্ট শুরু করো
          </button>
        </div>
      )}

      {subTab === "wrong" &&
        renderDeckCards(
          wrongDeck,
          "দারুণ! এই মুহূর্তে কোনো ভুল প্রশ্ন জমা নেই। পরীক্ষায় ভুল হলে সেগুলো এখানে অটো সেভ হবে।",
          "ভুল-প্রশ্ন রিভিশন"
        )}

      {subTab === "starred" &&
        renderDeckCards(
          starredDeck,
          "এখনো কোনো প্রশ্ন স্টার (★) করা হয়নি। গাইড বা পরীক্ষায় যেকোনো প্রশ্নের পাশে ★ চাপলেই এখানে জমা হবে।",
          "স্টার-সেভড প্রশ্ন পরীক্ষা"
        )}

      {subTab === "history" && (
        <div className="space-y-2.5">
          {examHistory.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[var(--border-hairline)] bg-[var(--surface-card)] p-8 text-center text-sm text-[var(--ink-secondary)]">
              এখনো কোনো মডেল টেস্ট দেওয়া হয়নি।
            </div>
          ) : (
            examHistory.map((h) => (
              <div
                key={h.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-4 text-sm"
              >
                <div>
                  <p className="font-semibold text-[var(--ink-primary)]">{h.label_bn}</p>
                  <p className="text-xs text-[var(--ink-secondary)]">
                    {new Date(h.created_at).toLocaleString("bn-BD")} • সময়: {fmtTime(h.seconds)}
                  </p>
                </div>
                <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-sm font-bold tabular-nums text-[var(--accent-ink)]">
                  {h.correct}/{h.total} ({h.pct}%)
                </span>
              </div>
            ))
          )}
        </div>
      )}
    </section>
  );
}

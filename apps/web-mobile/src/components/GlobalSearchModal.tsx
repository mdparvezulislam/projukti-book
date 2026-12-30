import { useEffect, useMemo, useRef, useState } from "react";
import type { BookRecord, ChapterBundle } from "@bd-pdf/schema";
import { BookOpen, FileText, Hash, HelpCircle, Search, X } from "lucide-react";

type SearchKind = "all" | "chapter" | "mcq" | "cq" | "vocab" | "formula";

export interface SearchHit {
  id: string;
  kind: Exclude<SearchKind, "all">;
  book: BookRecord;
  chapterId: string;
  chapterTitleBn: string;
  title: string;
  snippet: string;
  page: number;
  targetTab: "reader" | "guide" | "exam";
}

interface GlobalSearchModalProps {
  dialogRef: React.RefObject<HTMLDialogElement | null>;
  books: BookRecord[];
  chaptersMap: Record<string, ChapterBundle>;
  onSelectHit: (hit: SearchHit) => void;
}

const KIND_LABELS: Record<SearchKind, string> = {
  all: "সব",
  chapter: "পাঠ",
  mcq: "MCQ",
  cq: "সৃজনশীল",
  vocab: "শব্দার্থ",
  formula: "সূত্র",
};

export function GlobalSearchModal({
  dialogRef,
  books,
  chaptersMap,
  onSelectHit,
}: GlobalSearchModalProps) {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<SearchKind>("all");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const obs = new MutationObserver(() => {
      if (dialog.open) {
        window.setTimeout(() => inputRef.current?.focus(), 40);
      }
    });
    obs.observe(dialog, { attributes: true, attributeFilter: ["open"] });
    return () => obs.disconnect();
  }, [dialogRef]);

  const index = useMemo<SearchHit[]>(() => {
    const hits: SearchHit[] = [];
    for (const book of books) {
      for (const ch of book.chapters) {
        hits.push({
          id: `ch:${ch.chapter_id}`,
          kind: "chapter",
          book,
          chapterId: ch.chapter_id,
          chapterTitleBn: ch.title_bn,
          title: `পাঠ ${ch.chapter_number}: ${ch.title_bn}`,
          snippet: `${book.title_bn} • পৃষ্ঠা ${ch.page_start}–${ch.page_end}`,
          page: ch.page_start,
          targetTab: "guide",
        });

        const bundle = chaptersMap[ch.chapter_id];
        if (!bundle) continue;

        for (const v of bundle.vocab ?? []) {
          hits.push({
            id: `v:${ch.chapter_id}:${v.id}`,
            kind: "vocab",
            book,
            chapterId: ch.chapter_id,
            chapterTitleBn: ch.title_bn,
            title: v.word_bn,
            snippet: v.meaning_bn,
            page: v.pdf_page,
            targetTab: "guide",
          });
        }

        for (const f of bundle.formulas) {
          hits.push({
            id: `f:${ch.chapter_id}:${f.id}`,
            kind: "formula",
            book,
            chapterId: ch.chapter_id,
            chapterTitleBn: ch.title_bn,
            title: f.title_bn,
            snippet: `${f.latex} • ${f.notes_bn}`,
            page: f.pdf_page,
            targetTab: "guide",
          });
        }

        for (const m of bundle.mcqs) {
          hits.push({
            id: `m:${ch.chapter_id}:${m.id}`,
            kind: "mcq",
            book,
            chapterId: ch.chapter_id,
            chapterTitleBn: ch.title_bn,
            title: m.question,
            snippet: `উত্তর: ${m.options[m.answer_index] ?? ""} — ${m.explanation_bn}`,
            page: m.source_citation.pdf_page,
            targetTab: "guide",
          });
        }

        for (const c of bundle.cqs) {
          hits.push({
            id: `c:${ch.chapter_id}:${c.id}`,
            kind: "cq",
            book,
            chapterId: ch.chapter_id,
            chapterTitleBn: ch.title_bn,
            title: c.stem_bn,
            snippet: c.sub_questions.map((sq) => `(${sq.label}) ${sq.prompt_bn}`).join(" • "),
            page: c.source_citation.pdf_page,
            targetTab: "guide",
          });
        }
      }
    }
    return hits;
  }, [books, chaptersMap]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = index.filter((h) => {
      if (kind !== "all" && h.kind !== kind) return false;
      if (!q) return h.kind === "chapter";
      return (
        h.title.toLowerCase().includes(q) ||
        h.snippet.toLowerCase().includes(q) ||
        h.book.title_bn.toLowerCase().includes(q) ||
        h.chapterTitleBn.toLowerCase().includes(q)
      );
    });
    return filtered.slice(0, 40);
  }, [index, query, kind]);

  function pick(hit: SearchHit) {
    onSelectHit(hit);
    dialogRef.current?.close();
    setQuery("");
  }

  return (
    <dialog ref={dialogRef} aria-label="গ্লোবাল অফলাইন সার্চ">
      <div className="flex max-h-[82dvh] flex-col">
        <div className="flex items-center gap-2 border-b border-[var(--border-hairline)] p-3">
          <Search className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="সব বই, পাঠ, শব্দার্থ, MCQ, CQ বা সূত্র খুঁজুন..."
            className="w-full bg-transparent text-sm text-[var(--ink-primary)] outline-none placeholder:text-[var(--ink-secondary)]"
          />
          <kbd className="hidden sm:inline-block rounded border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-1.5 py-0.5 text-[10px] text-[var(--ink-secondary)]">
            Esc
          </kbd>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="বন্ধ করুন"
            className="rounded-lg p-1.5 hover:bg-[var(--surface-subtle)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto border-b border-[var(--border-hairline)] px-3 py-2 text-xs">
          {(Object.keys(KIND_LABELS) as SearchKind[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setKind(k)}
              className={`shrink-0 rounded-full px-2.5 py-1 font-medium transition ${
                kind === k
                  ? "bg-[var(--accent)] text-white"
                  : "bg-[var(--surface-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              }`}
            >
              {KIND_LABELS[k]}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {results.length === 0 ? (
            <p className="py-10 text-center text-sm text-[var(--ink-secondary)]">
              কোনো ফলাফল পাওয়া যায়নি। অন্য শব্দ দিয়ে চেষ্টা করুন।
            </p>
          ) : (
            results.map((hit) => (
              <button
                key={hit.id}
                type="button"
                onClick={() => pick(hit)}
                className="flex w-full items-start gap-2.5 rounded-xl p-2.5 text-left transition hover:bg-[var(--surface-subtle)]"
              >
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent-ink)]">
                  {hit.kind === "chapter" && <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />}
                  {hit.kind === "mcq" && <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />}
                  {hit.kind === "cq" && <FileText className="h-3.5 w-3.5" aria-hidden="true" />}
                  {hit.kind === "vocab" && <Hash className="h-3.5 w-3.5" aria-hidden="true" />}
                  {hit.kind === "formula" && <Hash className="h-3.5 w-3.5" aria-hidden="true" />}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-[var(--ink-primary)]">{hit.title}</p>
                  <p className="line-clamp-1 text-xs text-[var(--ink-secondary)]">{hit.snippet}</p>
                  <p className="mt-0.5 text-[10px] font-medium text-[var(--accent-ink)] tabular-nums">
                    {hit.book.title_bn} • {hit.chapterTitleBn} • পৃ. {hit.page}
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-[var(--surface-subtle)] px-2 py-0.5 text-[10px] font-semibold text-[var(--ink-secondary)]">
                  {KIND_LABELS[hit.kind]}
                </span>
              </button>
            ))
          )}
        </div>
        <div className="border-t border-[var(--border-hairline)] px-3 py-1.5 text-[11px] text-[var(--ink-secondary)] tabular-nums">
          মোট {index.length}টি অফলাইন এন্ট্রি ইনডেক্সকৃত • ১০০% ইন্টারনেট ছাড়া কাজ করে
        </div>
      </div>
    </dialog>
  );
}

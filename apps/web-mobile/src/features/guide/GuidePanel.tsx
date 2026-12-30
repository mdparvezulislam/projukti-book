import { useEffect, useState } from "react";
import type { BookRecord, ChapterBundle } from "@bd-pdf/schema";
import {
  AlertTriangle,
  Award,
  BookOpen,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  Download,
  Layers,
  Lightbulb,
  Loader2,
  RotateCcw,
  RotateCw,
  Sigma,
  Sparkles,
  Star,
  StickyNote,
  Timer,
  Volume2,
  VolumeX,
  XCircle,
} from "lucide-react";
import { MathTex } from "../../components/MathTex";
import {
  renderMathStructuredBody,
  renderRichInline,
  splitConceptPoint,
} from "./richText";
import { getChapterMeta } from "../../lib/chapterIcons";
import { speakText, stopSpeaking } from "../../lib/speech";
import { db } from "../../lib/storage/adapter";
import { getSubjectThemeKey } from "../../lib/subjectTheme";
import { extractChapterHighlights, loadBookTextPack } from "../../lib/textPack";
import {
  BanglaDiversityExplorerSvg,
  BanglaGrammarLabSvg,
  BanglaMartyrsTimelineSvg,
  BanglaPosterStudioSvg,
} from "../visual3d/BanglaInteractiveSvgs";
import {
  BgsBudgetLabSvg,
  BgsHeritageMapSvg,
  BgsOrgsExplorerSvg,
} from "../visual3d/BgsInteractiveSvgs";
import { ChromosomeShapeSvg, MitosisSimulatorSvg } from "../visual3d/CellDivisionInteractive";
import {
  EngDialogueLabSvg,
  EngStorySequencerLabSvg,
  EngVocabMatchLabSvg,
} from "../visual3d/English2027InteractiveLabs";
import {
  IslamBioLabSvg,
  IslamHarmonyLabSvg,
  IslamPillarsLabSvg,
  IslamTajweedLabSvg,
} from "../visual3d/Islam2027InteractiveSvgs";
import {
  MathArithStepLabSvg,
  MathDecimalLabSvg,
  MathMeasure3dLabSvg,
} from "../visual3d/Math2027DemoLabs";
import {
  MathLcmHcfLabSvg,
  MathPercentAvgLabSvg,
  MathPieDataLabSvg,
} from "../visual3d/Math2027ExtraLabs";
import { FractionLabSvg, GeometryLabSvg } from "../visual3d/MathGeometrySvg";
import {
  EarthRotationSvg,
  EnergyTransformSvg,
  GreenhouseLabSvg,
} from "../visual3d/ScienceExtraInteractive";
import {
  LandformsSvg,
  PollutionShieldSvg,
  TechTimelineSvg,
} from "../visual3d/ScienceFinalSvgs";
import {
  FoodChainSvg,
  FoodPyramidSvg,
  HabitatsSvg,
  LeverBalanceSvg,
  WaterCycleSvg,
} from "../visual3d/ScienceSvgDiagrams";

type TocChapter = BookRecord["chapters"][number];
export type GuideViewMode = "guide" | "exam" | "flashcards";

interface GuidePanelProps {
  book: BookRecord;
  activeTocChapter: TocChapter | null;
  curatedChapter: ChapterBundle | null;
  initialMode?: GuideViewMode;
  completedCount: number;
  isCompleted: boolean;
  sessionSeconds: number;
  apiBaseUrl: string;
  byokKey: string;
  isOnline: boolean;
  starredMcqIds?: string[];
  chapterNote?: string;
  onToggleStarMcq?: (mcqId: string) => void;
  onRecordMcqOutcome?: (mcqId: string, isCorrect: boolean) => void;
  onSaveNote?: (bookId: string, chapterId: string, titleBn: string, text: string) => void;
  onToggleCompleted: (chapterId: string) => void;
  onJumpToPage: (page: number) => void;
  onSelectChapter?: (pageStart: number, titleBn: string) => void;
  onOpenVisualLab: () => void;
  onChapterGenerated: (bundle: ChapterBundle) => void;
  onOpenSettings: () => void;
  onReportIssue: (item: {
    item_id: string;
    item_type: "mcq" | "cq" | "summary" | "formula";
    label: string;
  }) => void;
}

const BN_LABELS = ["ক", "খ", "গ", "ঘ"];

function parseQuestionBadge(raw: string): { badge: string | null; text: string } {
  const m = raw.match(/^\s*【([^】]+)】\s*(.*)$/s);
  if (!m) return { badge: null, text: raw };
  return { badge: m[1]!.trim(), text: m[2]!.trim() };
}

function splitMultiStatement(text: string): {
  lead: string;
  statements: string[];
  tail: string;
} | null {
  if (!text.includes("(i)") || !text.includes("(ii)")) return null;
  const idx = text.indexOf("(i)");
  const lead = text.slice(0, idx).trim();
  const rest = text.slice(idx);
  const parts = rest.split(/(?=\((?:i|ii|iii|iv)\))/g).map((s) => s.trim());
  if (parts.length < 2) return null;
  const last = parts[parts.length - 1]!;
  const qSplit = last.search(/(?:নিচের\s+কোনটি|কোনটি\s+সঠিক|সঠিক\s+উত্তর)/);
  let tail = "";
  if (qSplit > 0) {
    tail = last.slice(qSplit).trim();
    parts[parts.length - 1] = last.slice(0, qSplit).trim();
  }
  return { lead, statements: parts.filter(Boolean), tail };
}

function cqLabelName(label: string): string {
  if (label === "ক") return "জ্ঞানমূলক";
  if (label === "খ") return "অনুধাবনমূলক";
  if (label === "গ") return "প্রয়োগমূলক";
  return "উচ্চতর দক্ষতা";
}

function cqMarkTone(marks: number): string {
  if (marks === 1) return "bg-slate-200/80 text-slate-800 dark:bg-slate-700 dark:text-slate-100";
  if (marks === 2) return "bg-teal-100 text-teal-900 dark:bg-teal-900/50 dark:text-teal-200";
  if (marks === 3) return "bg-sky-100 text-sky-900 dark:bg-sky-900/50 dark:text-sky-200";
  return "bg-blue-100 text-blue-900 dark:bg-blue-900/40 dark:text-blue-200";
}

function formatTime(sec: number): string {
  return `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
}

type ChapterFlowVariant = "story-open" | "accent-notes" | "soft-journal" | "blueprint-steps";

function getChapterFlowVariant(themeKey: string, chapterNumber: number): ChapterFlowVariant {
  if (themeKey === "math") return "blueprint-steps";
  if (themeKey === "bangla" || themeKey === "english" || themeKey === "islam") {
    return chapterNumber % 2 === 1 ? "story-open" : "soft-journal";
  }
  const cycle: ChapterFlowVariant[] = ["accent-notes", "story-open", "soft-journal"];
  return cycle[(Math.max(1, chapterNumber) - 1) % cycle.length]!;
}

function toBnDigits(n: number | string): string {
  const digits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return String(n).replace(/\d/g, (d) => digits[Number(d)] ?? d);
}

function renderBilingualText(
  text: string,
  isCompact = false,
  isMath = false,
  hideBangla = false
) {
  const match = text.match(/^(.*?)\s+—\s+(.+)$/s);
  const hasLatin = match ? /[A-Za-z]/.test(match[1]!) : false;
  const hasBangla = match ? /[\u0980-\u09FF]/.test(match[2]!) : false;
  if (match && hasLatin && hasBangla) {
    return (
      <span className="block space-y-1.5">
        <span className={`block leading-[1.64] text-[var(--ink-primary)] ${isCompact ? "text-[14px]" : "text-[15px] font-semibold"}`}>
          {renderRichInline(match[1]!.trim(), { isMath, keyPrefix: "bl-en" })}
        </span>
        {!hideBangla && (
          <span className="block border-t border-black/8 pt-1.5 text-[13.5px] leading-[1.68] text-[var(--ink-secondary)]">
            {renderRichInline(match[2]!.trim(), { isMath, keyPrefix: "bl-bn" })}
          </span>
        )}
      </span>
    );
  }
  return <>{renderRichInline(text, { isMath })}</>;
}

const DIALOGUE_AVATAR_STYLES = [
  { bg: "#0f7a6c", ink: "#ffffff", bubble: "#e5f4ec" },
  { bg: "#1f4f9c", ink: "#ffffff", bubble: "#e8f1fc" },
  { bg: "#b45309", ink: "#ffffff", bubble: "#fef3dc" },
  { bg: "#9c2a21", ink: "#ffffff", bubble: "#fcebe7" },
];

function FlipCard({
  frontTitle,
  frontHint,
  backText,
  pdfPage,
  lang,
  onFlip,
  onJumpToPage,
}: {
  frontTitle: string;
  frontHint: string;
  backText: string;
  pdfPage: number;
  lang: "bn" | "en";
  onFlip?: () => void;
  onJumpToPage: (page: number) => void;
}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="flip-scene">
      <div
        role="button"
        tabIndex={0}
        onClick={() => {
          setFlipped((f) => !f);
          onFlip?.();
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setFlipped((f) => !f);
            onFlip?.();
          }
        }}
        className={`flip-card ${flipped ? "is-flipped" : ""}`}
      >
        <div className="flip-face flex flex-col items-center justify-between border-2 border-[var(--subj-line,var(--border-hairline))] bg-[var(--surface-card)] p-4 text-center shadow-sm">
          <div className="flex w-full items-center justify-between text-[11px] font-semibold text-[var(--ink-secondary)]">
            <span>{frontHint}</span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                speakText(`${frontTitle}`, lang);
              }}
              aria-label="উচ্চারণ শুনো"
              className="rounded-lg bg-[var(--subj-pale,var(--surface-subtle))] p-1.5 text-[var(--subj-hot,var(--accent))] hover:opacity-80"
            >
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
          <p className="font-display text-2xl font-extrabold text-[var(--ink-primary)] px-2">
            {frontTitle}
          </p>
          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--subj-pale,var(--surface-subtle))] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--subj-hot,var(--accent))]">
            <RotateCw className="h-3 w-3" aria-hidden="true" />
            উত্তর দেখতে ট্যাপ করো
          </span>
        </div>
        <div className="flip-face flip-face-back flex flex-col items-center justify-between bg-[var(--subj-sun,var(--accent))] p-4 text-center text-white shadow-md">
          <div className="flex w-full items-center justify-between text-[11px] font-semibold opacity-90">
            <span>{frontTitle}</span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                speakText(`${frontTitle}। ${backText}`, lang);
              }}
              aria-label="অর্থ শুনো"
              className="rounded-lg bg-white/20 p-1.5 text-white hover:bg-white/30"
            >
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
          <p className="text-[15px] font-semibold leading-relaxed px-1">{backText}</p>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onJumpToPage(pdfPage);
            }}
            className="rounded-full bg-white/20 px-3 py-0.5 text-[11px] font-semibold hover:bg-white/30 tabular-nums"
          >
            বই: পৃ. {pdfPage}
          </button>
        </div>
      </div>
    </div>
  );
}

function renderVisualWidget(kind: string) {
  switch (kind) {
    case "svg-cell-division":
      return <MitosisSimulatorSvg />;
    case "svg-chromosome-shape":
      return <ChromosomeShapeSvg />;
    case "svg-food-chain":
      return <FoodChainSvg />;
    case "svg-water-cycle":
      return <WaterCycleSvg />;
    case "svg-food-pyramid":
      return <FoodPyramidSvg />;
    case "svg-lever-balance":
      return <LeverBalanceSvg />;
    case "svg-habitats":
      return <HabitatsSvg />;
    case "svg-fraction-lab":
      return <FractionLabSvg />;
    case "svg-geometry-lab":
      return <GeometryLabSvg />;
    case "svg-energy-transform":
      return <EnergyTransformSvg />;
    case "svg-earth-rotation":
      return <EarthRotationSvg />;
    case "svg-greenhouse-lab":
      return <GreenhouseLabSvg />;
    case "svg-landforms":
      return <LandformsSvg />;
    case "svg-pollution-shield":
      return <PollutionShieldSvg />;
    case "svg-tech-timeline":
      return <TechTimelineSvg />;
    case "bangla-diversity-explorer":
      return <BanglaDiversityExplorerSvg />;
    case "svg-bangla-martyrs-timeline":
      return <BanglaMartyrsTimelineSvg />;
    case "svg-bangla-poster-studio":
      return <BanglaPosterStudioSvg />;
    case "svg-bangla-grammar-lab":
      return <BanglaGrammarLabSvg />;
    case "svg-bgs-heritage-map":
      return <BgsHeritageMapSvg />;
    case "svg-bgs-orgs-explorer":
      return <BgsOrgsExplorerSvg />;
    case "svg-bgs-budget-lab":
      return <BgsBudgetLabSvg />;
    case "svg-math-lcm-hcf-lab":
      return <MathLcmHcfLabSvg />;
    case "svg-math-percent-avg-lab":
      return <MathPercentAvgLabSvg />;
    case "svg-math-pie-data-lab":
      return <MathPieDataLabSvg />;
    case "svg-math-arith-lab":
      return <MathArithStepLabSvg />;
    case "svg-math-decimal-lab":
      return <MathDecimalLabSvg />;
    case "svg-math-measure-3d-lab":
      return <MathMeasure3dLabSvg />;
    case "svg-eng-dialogue-lab":
      return <EngDialogueLabSvg />;
    case "svg-eng-vocab-match":
      return <EngVocabMatchLabSvg />;
    case "svg-eng-story-sequencer":
      return <EngStorySequencerLabSvg />;
    case "svg-islam-pillars-lab":
      return <IslamPillarsLabSvg />;
    case "svg-islam-tajweed-lab":
      return <IslamTajweedLabSvg />;
    case "svg-islam-harmony-lab":
      return <IslamHarmonyLabSvg />;
    case "svg-islam-bio-lab":
      return <IslamBioLabSvg />;
    default:
      return null;
  }
}

export function GuidePanel({
  book,
  activeTocChapter,
  curatedChapter,
  initialMode = "guide",
  completedCount,
  isCompleted,
  apiBaseUrl,
  byokKey,
  isOnline,
  starredMcqIds = [],
  chapterNote = "",
  onToggleStarMcq,
  onRecordMcqOutcome,
  onSaveNote,
  onToggleCompleted,
  onJumpToPage,
  onSelectChapter,
  onOpenVisualLab,
  onChapterGenerated,
  onOpenSettings,
}: GuidePanelProps) {
  const [mode, setMode] = useState<GuideViewMode>(initialMode);
  const [instantAnswers, setInstantAnswers] = useState<Record<string, number>>({});
  const [blankWord, setBlankWord] = useState<string | null>(null);
  const [blankPicks, setBlankPicks] = useState<Record<string, string>>({});
  const [examAnswers, setExamAnswers] = useState<Record<string, number>>({});
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [examSeconds, setExamSeconds] = useState(0);
  const [dynamicHighlights, setDynamicHighlights] = useState<{ text: string; page: number }[]>([]);
  const [aiBusy, setAiBusy] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [speakingKey, setSpeakingKey] = useState<string | null>(null);
  const [voiceGender, setVoiceGender] = useState<"female" | "male">(() => {
    try {
      return localStorage.getItem("bd-pdf-tts-voice") === "male" ? "male" : "female";
    } catch {
      return "female";
    }
  });
  const [masteredLines, setMasteredLines] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("bd-pdf-mastered-lines") || "[]");
    } catch {
      return [];
    }
  });
  const [flippedCardIds, setFlippedCardIds] = useState<string[]>([]);
  const [expandAllQa, setExpandAllQa] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [activeSection, setActiveSection] = useState("sec-concept");
  const [guideWidth, setGuideWidth] = useState<"full" | "wide" | "reading">(() => {
    try {
      const saved = localStorage.getItem("bd-pdf-guide-width");
      if (saved === "full" || saved === "wide" || saved === "reading") return saved;
    } catch {
      // Ignore storage errors.
    }
    return "full";
  });
  const [textScale, setTextScale] = useState<number>(() => {
    try {
      const n = Number(localStorage.getItem("bd-pdf-guide-scale") || "100");
      return n >= 85 && n <= 130 ? n : 100;
    } catch {
      return 100;
    }
  });
  const [noteDraft, setNoteDraft] = useState(chapterNote);
  const [noteSavedTick, setNoteSavedTick] = useState(false);
  const [showEnBn, setShowEnBn] = useState(true);
  const [revealedLineKeys, setRevealedLineKeys] = useState<Record<string, boolean>>({});
  const [hideVocabMeaning, setHideVocabMeaning] = useState(false);
  const [revealedVocabIds, setRevealedVocabIds] = useState<Record<string, boolean>>({});

  const themeKey = getSubjectThemeKey(book.subject_bn, book.id);
  const speechLang: "bn" | "en" = book.subject_bn === "English" ? "en" : "bn";
  const isCuratedMatch = Boolean(
    curatedChapter && (!activeTocChapter || curatedChapter.chapter_id === activeTocChapter.chapter_id)
  );

  function toggleMasteredLine(lineKey: string) {
    setMasteredLines((prev) => {
      const next = prev.includes(lineKey) ? prev.filter((k) => k !== lineKey) : [...prev, lineKey];
      try {
        localStorage.setItem("bd-pdf-mastered-lines", JSON.stringify(next));
      } catch {
        // Ignore storage errors.
      }
      return next;
    });
  }

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  useEffect(() => {
    setExamAnswers({});
    setInstantAnswers({});
    setBlankPicks({});
    setBlankWord(null);
    setExamSubmitted(false);
    setExamSeconds(0);
  }, [curatedChapter?.chapter_id, activeTocChapter?.chapter_id]);

  useEffect(() => {
    setNoteDraft(chapterNote);
    setNoteSavedTick(false);
  }, [chapterNote, curatedChapter?.chapter_id, activeTocChapter?.chapter_id]);

  useEffect(() => {
    return () => stopSpeaking();
  }, [curatedChapter?.chapter_id]);

  useEffect(() => {
    if (mode !== "exam" || examSubmitted || !isCuratedMatch) return;
    const id = window.setInterval(() => setExamSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [mode, examSubmitted, isCuratedMatch]);

  useEffect(() => {
    if (isCuratedMatch || !activeTocChapter || !book.text_pack_url) {
      setDynamicHighlights([]);
      return;
    }
    let active = true;
    loadBookTextPack(book.text_pack_url).then((pack) => {
      if (!active || !pack) return;
      setDynamicHighlights(
        extractChapterHighlights(pack.chunks, activeTocChapter.page_start, activeTocChapter.page_end, 8)
      );
    });
    return () => {
      active = false;
    };
  }, [isCuratedMatch, activeTocChapter?.chapter_id, book.text_pack_url]);

  function handleSpeak(key: string, text: string) {
    if (speakingKey === key) {
      stopSpeaking();
      setSpeakingKey(null);
      return;
    }
    const ok = speakText(text, speechLang, {
      voice: voiceGender,
      onEnd: () => setSpeakingKey((cur) => (cur === key ? null : cur)),
    });
    if (ok) setSpeakingKey(key);
  }

  async function runAiAnalyzeChapter() {
    if (!activeTocChapter || aiBusy) return;
    setAiError(null);
    if (!isOnline) {
      setAiError("ইন্টারনেট সংযোগ নেই।");
      return;
    }
    if (!byokKey.trim()) {
      onOpenSettings();
      return;
    }
    setAiBusy(true);
    try {
      const pack = await loadBookTextPack(book.text_pack_url);
      const rawText = pack
        ? pack.chunks
            .filter((c) => c.page_end >= activeTocChapter.page_start && c.page_start <= activeTocChapter.page_end)
            .map((c) => `[পৃষ্ঠা ${c.page_start}]\n${c.text}`)
            .join("\n\n")
        : activeTocChapter.title_bn;

      const resp = await fetch(`${apiBaseUrl}/api/ai/analyze-chapter`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-BYOK-Gemini-Key": byokKey.trim(),
        },
        body: JSON.stringify({
          book_id: book.id,
          chapter_id: activeTocChapter.chapter_id,
          chapter_number: activeTocChapter.chapter_number,
          title_bn: activeTocChapter.title_bn,
          raw_text: rawText,
          page_start: activeTocChapter.page_start,
          page_end: activeTocChapter.page_end,
        }),
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) throw new Error(data.detail || `AI ত্রুটি (HTTP ${resp.status})`);

      const nowHash = `sha256:${"a".repeat(64)}`;
      const bundle: ChapterBundle = {
        schema_version: "1.0.0",
        book_id: book.id,
        edition_year: book.edition_year,
        chapter_id: activeTocChapter.chapter_id,
        chapter_number: activeTocChapter.chapter_number,
        title_bn: activeTocChapter.title_bn,
        title_en: activeTocChapter.title_bn,
        subject_bn: book.subject_bn,
        class_label_bn: book.class_label_bn,
        pdf_url: book.pdf_url,
        pdf_page_count: book.pdf_page_count,
        is_private: book.is_private,
        content_hash: nowHash,
        summary_sections: [
          {
            heading_bn: "মূল সারাংশ",
            points_bn: data.summary_points_bn || [],
            pdf_page: activeTocChapter.page_start,
          },
        ],
        formulas: [],
        vocab: (data.vocab || []).map(
          (v: { word_bn: string; meaning_bn: string; pdf_page: number }, i: number) => ({
            id: `${activeTocChapter.chapter_id}-v-${i + 1}`,
            word_bn: v.word_bn,
            meaning_bn: v.meaning_bn,
            pdf_page: Math.max(1, v.pdf_page || activeTocChapter.page_start),
          })
        ),
        mcqs: (data.mcqs || []).map(
          (
            m: {
              question: string;
              options: string[];
              answer_index: number;
              explanation_bn: string;
              pdf_page: number;
              quote_bn: string;
            },
            i: number
          ) => ({
            id: `${activeTocChapter.chapter_id}-mcq-${i + 1}`,
            question: m.question,
            options: m.options.slice(0, 4),
            answer_index: Math.max(0, Math.min(3, m.answer_index)),
            explanation_bn: m.explanation_bn,
            difficulty: "medium" as const,
            source_citation: {
              pdf_page: Math.max(1, m.pdf_page || activeTocChapter.page_start),
              quote_bn: m.quote_bn || activeTocChapter.title_bn,
            },
            ai_generated: true,
            reviewed: false,
            reviewed_by: null,
            model_version: data.model_version || "gemini-helium",
            prompt_version: "v1.0.0",
            content_hash: nowHash,
          })
        ),
        cqs: [],
        visuals: curatedChapter?.visuals ?? [],
      };
      await db.chapters.put(bundle);
      onChapterGenerated(bundle);
    } catch (err) {
      setAiError(err instanceof Error ? err.message : "AI অ্যানালাইজ ব্যর্থ।");
    } finally {
      setAiBusy(false);
    }
  }

  function exportJson(bundle: ChapterBundle) {
    const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${bundle.chapter_id}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    const scroller = el.closest('section[aria-label="ইন্টার‍্যাক্টিভ অধ্যায় গাইড"]') as HTMLElement | null;
    if (scroller) {
      const top = Math.max(0, el.offsetTop - 58);
      scroller.scrollTo({ top, behavior: "smooth" });
    } else {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  // Fallback view for uncurated chapters
  if (!isCuratedMatch && activeTocChapter) {
    return (
      <section data-subject={themeKey} className="flex h-full min-h-0 flex-col overflow-y-auto pb-8">
        <div className="rethink-hero p-5 sm:p-7 space-y-4">
          <p className="text-xs font-semibold opacity-80">
            {book.class_label_bn} • {book.subject_bn} • পাঠ {activeTocChapter.chapter_number} (পৃষ্ঠা {activeTocChapter.page_start}–{activeTocChapter.page_end})
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold leading-tight">
            {activeTocChapter.title_bn}
          </h2>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={runAiAnalyzeChapter}
              disabled={aiBusy}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--subj-sun,var(--accent))] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
            >
              {aiBusy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Sparkles className="h-4 w-4" aria-hidden="true" />}
              {aiBusy ? "প্রশ্নোত্তর তৈরি হচ্ছে..." : "AI দিয়ে গাইড ও কুইজ বানাও"}
            </button>
            <button
              type="button"
              onClick={() => onToggleCompleted(activeTocChapter.chapter_id)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-current/25 bg-white/75 px-4 py-2 text-sm font-semibold text-[#1e1b2e]"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              {isCompleted ? "পড়া শেষ" : "শেষ মার্ক"}
            </button>
          </div>
          {aiError && <p className="text-xs font-semibold text-rose-800">{aiError}</p>}
        </div>

        {dynamicHighlights.length > 0 && (
          <div className="p-4 sm:p-6 space-y-2.5">
            <h3 className="font-display text-lg font-extrabold text-[var(--ink-primary)]">
              মূল পাঠের গুরুত্বপূর্ণ অংশ
            </h3>
            {dynamicHighlights.map((item, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onJumpToPage(item.page)}
                className="block w-full rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-4 text-left transition hover:border-[var(--subj-hot,var(--accent))]"
              >
                <p className="text-sm leading-relaxed text-[var(--ink-primary)]">{item.text}</p>
                <span className="mt-2 inline-block text-xs font-semibold text-[var(--subj-hot,var(--accent))] tabular-nums">
                  বই: পৃষ্ঠা {item.page} →
                </span>
              </button>
            ))}
          </div>
        )}
      </section>
    );
  }

  if (!curatedChapter) return null;

  const svgVisuals = curatedChapter.visuals.filter((v) => v.kind.startsWith("svg-"));
  const heroVisual = svgVisuals[0] ?? null;
  const darkBandVisual = svgVisuals[1] ?? null;

  const totalMcq = curatedChapter.mcqs.length;
  const instantAnswered = Object.keys(instantAnswers).length;
  const instantCorrect = curatedChapter.mcqs.filter(
    (m) => instantAnswers[m.id] === m.answer_index
  ).length;

  const answeredCount = Object.keys(examAnswers).length;
  const correctCount = curatedChapter.mcqs.filter((m) => examAnswers[m.id] === m.answer_index).length;
  const scorePct = totalMcq > 0 ? Math.round((correctCount / totalMcq) * 100) : 0;
  const stars = scorePct >= 80 ? 3 : scorePct >= 50 ? 2 : 1;

  const flashcards =
    curatedChapter.vocab && curatedChapter.vocab.length > 0
      ? curatedChapter.vocab.map((v) => ({
          id: v.id,
          front: v.word_bn,
          hint: "শব্দার্থ — ট্যাপ করো",
          back: v.meaning_bn,
          page: v.pdf_page,
        }))
      : curatedChapter.formulas.map((f) => ({
          id: f.id,
          front: f.title_bn,
          hint: "সূত্র — ট্যাপ করো",
          back: f.notes_bn,
          page: f.pdf_page,
        }));

  async function submitExam() {
    setExamSubmitted(true);
    if (!curatedChapter) return;
    for (const m of curatedChapter.mcqs) {
      const sel = examAnswers[m.id];
      if (sel !== undefined) {
        const isCorrect = sel === m.answer_index;
        onRecordMcqOutcome?.(m.id, isCorrect);
        await db.quiz.put({
          id: `${curatedChapter.chapter_id}:${m.id}`,
          chapter_id: curatedChapter.chapter_id,
          mcq_id: m.id,
          selected_index: sel,
          is_correct: isCorrect,
          answered_at: Date.now(),
        });
      }
    }
  }

  const guideMaxW =
    guideWidth === "full" ? "100%" : guideWidth === "wide" ? "74rem" : "56rem";

  const allChapterLineKeys = curatedChapter.summary_sections.flatMap((sec, si) =>
    sec.points_bn.map((_, pi) => `${curatedChapter.chapter_id}:${si}:${pi}`)
  );
  const masteredLineCount = allChapterLineKeys.filter((k) => masteredLines.includes(k)).length;
  const sealDots = Math.min(20, allChapterLineKeys.length);

  const sectionJumpItems = ([
    ["sec-concept", "ধারণা"],
    darkBandVisual ? ["sec-lab2", "হাতে-কলমে"] : null,
    curatedChapter.comparisons?.length ? ["sec-cmp", "তুলনা"] : null,
    curatedChapter.formulas.length ? ["sec-formulas", "সূত্র"] : null,
    curatedChapter.vocab?.length ? ["sec-vocab", "শব্দার্থ"] : null,
    ["sec-quiz", `কুইজ (${totalMcq})`],
    curatedChapter.fill_blanks?.length ? ["sec-blanks", "শূন্যস্থান"] : null,
    curatedChapter.cqs.length || curatedChapter.short_questions?.length || curatedChapter.broad_questions?.length
      ? ["sec-cq", "প্রশ্নোত্তর"]
      : null,
    ["sec-notes", "নোট"],
  ] as ([string, string] | null)[]).filter((x): x is [string, string] => Boolean(x));

  const isStorySubject = themeKey === "bangla";
  const currentChIdx = activeTocChapter
    ? book.chapters.findIndex((c) => c.chapter_id === activeTocChapter.chapter_id)
    : -1;
  const prevChapter = currentChIdx > 0 ? book.chapters[currentChIdx - 1] : null;
  const nextChapter =
    currentChIdx >= 0 && currentChIdx < book.chapters.length - 1
      ? book.chapters[currentChIdx + 1]
      : null;

  return (
    <section
      key={curatedChapter.chapter_id}
      data-subject={themeKey}
      aria-label="ইন্টার‍্যাক্টিভ অধ্যায় গাইড"
      onScroll={(e) => {
        const el = e.currentTarget;
        const max = Math.max(1, el.scrollHeight - el.clientHeight);
        setScrollPct(Math.max(0, Math.min(1, el.scrollTop / max)));
        let current = "sec-concept";
        const scrollerTop = el.getBoundingClientRect().top;
        for (const [id] of sectionJumpItems) {
          const sec = el.querySelector<HTMLElement>(`#${id}`);
          if (sec && sec.getBoundingClientRect().top - scrollerTop <= 120) current = id;
        }
        setActiveSection(current);
      }}
      style={
        {
          "--guide-max-w": guideMaxW,
          fontSize: `${textScale}%`,
        } as React.CSSProperties
      }
      className="no-mobile-scrollbar flex h-full min-h-0 flex-col overflow-y-auto rounded-none border-0 bg-[var(--surface-page)] lg:rounded-xl lg:border lg:border-[var(--border-quiet)]"
    >
      {/* Top vermilion reading progress bar */}
      <div className="pb-progress shrink-0" aria-hidden="true">
        <span style={{ transform: `scaleX(${scrollPct})` }} />
      </div>

      {/* Navy postal-editorial top strip — desktop/tablet signature, hidden on mobile for calm reading */}
      <div className="pb-topbar-strip hidden shrink-0 sm:block">
        <div className="rethink-inner flex flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6">
          <p className="font-semibold text-[#ffe9b8] truncate">
            {curatedChapter.class_label_bn} › {curatedChapter.subject_bn} › অধ্যায় {curatedChapter.chapter_number}
            {activeTocChapter ? ` (পৃ. ${activeTocChapter.page_start}–${activeTocChapter.page_end})` : ""}
          </p>
          <div className="flex items-center gap-2 shrink-0" title="প্রতিটি ধারণা আয়ত্ত করলে একটি সিলমোহর ভরে">
            <svg viewBox={`0 0 ${Math.max(1, sealDots) * 8} 14`} width={Math.max(1, sealDots) * 7} height="13" aria-hidden="true">
              {Array.from({ length: sealDots }).map((_, i) => {
                const filled = i < Math.round((masteredLineCount / Math.max(1, allChapterLineKeys.length)) * sealDots);
                return (
                  <circle
                    key={i}
                    cx={i * 8 + 4}
                    cy={7}
                    r={2.5}
                    fill={filled ? "#c0352b" : "none"}
                    stroke={filled ? "#ffd23f" : "#f6efe0"}
                    strokeWidth="0.9"
                  />
                );
              })}
            </svg>
            <span className="font-bold text-[#f6efe0] tabular-nums whitespace-nowrap">
              সিলমোহর: {masteredLineCount}/{allChapterLineKeys.length}
            </span>
          </div>
        </div>
      </div>

      {/* === 1. HERO BAND (Image 1 minimal storybook flow on mobile, Image 2 editorial stamp on desktop!) === */}
      <header className="bg-[var(--surface-page)] px-4 pt-2.5 pb-2 sm:rethink-hero sm:px-6 sm:py-6">
        <div className="rethink-inner space-y-3 sm:space-y-4">
        {/* Mobile Image-1 Storybook Breadcrumb + Unique Chapter Icon Progress Pill */}
        <div className="flex items-center justify-between gap-2 sm:hidden">
          <p className="min-w-0 truncate text-[12px] font-semibold">
            <span className="text-[var(--pb-blue)]">{curatedChapter.class_label_bn}</span>
            <span className="mx-1 text-[var(--ink-secondary)]">›</span>
            <span className="text-[var(--pb-blue)]">{curatedChapter.subject_bn}</span>
            <span className="mx-1 text-[var(--ink-secondary)]">›</span>
            <span className="text-[var(--ink-primary)]">অধ্যায় {toBnDigits(curatedChapter.chapter_number)}</span>
          </p>
          {(() => {
            const meta = getChapterMeta(
              curatedChapter.chapter_id,
              curatedChapter.subject_bn,
              curatedChapter.chapter_number
            );
            const PillIcon = meta.icon;
            return (
              <button
                type="button"
                onClick={() => onToggleCompleted(curatedChapter.chapter_id)}
                title="পড়া শেষ মার্ক"
                className="inline-flex min-h-0 shrink-0 items-center gap-1.5 rounded-full border-[1.5px] border-[var(--accent)] bg-[var(--accent-soft)] px-3 py-1 text-[12.5px] font-extrabold text-[var(--accent-ink)] tabular-nums transition-transform active:scale-95"
              >
                <PillIcon className="h-4 w-4" style={{ color: meta.accent }} aria-hidden="true" />
                {toBnDigits(completedCount)}/{toBnDigits(book.chapters.length)}
              </button>
            );
          })()}
        </div>

        <div className="pb-sec-head flex-wrap !pb-0 sm:!pb-3.5 !border-b-0 sm:!border-b-2">
          <p className="pb-stamp hidden sm:grid" aria-hidden="true">
            {(() => {
              const meta = getChapterMeta(
                curatedChapter.chapter_id,
                curatedChapter.subject_bn,
                curatedChapter.chapter_number
              );
              const StampIcon = meta.icon;
              return (
                <span className="flex flex-col items-center gap-0.5">
                  <StampIcon className="h-4 w-4" style={{ color: meta.accent }} aria-hidden="true" />
                  <small>অধ্যায়</small>
                  <span style={{ color: meta.accent }}>{curatedChapter.chapter_number}</span>
                </span>
              );
            })()}
          </p>
          <div className="min-w-0 flex-1 space-y-1.5 sm:space-y-0.5">
            <h1 className="animate-storybook-in font-kid-display text-[1.88rem] sm:text-[1.95rem] font-extrabold leading-tight text-[var(--accent)] sm:text-[var(--ink-primary)]">
              {curatedChapter.title_bn}
            </h1>
            {heroVisual && (
              <p className="text-[14.5px] sm:text-[13.5px] leading-[1.72] sm:leading-relaxed text-[var(--ink-primary)] sm:text-[var(--ink-secondary)]">
                {heroVisual.description_bn}
              </p>
            )}
          </div>

          {/* Desktop toolbar (hidden on mobile to keep above-the-fold calm & spacious!) */}
          <div className="hidden sm:flex w-auto flex-wrap items-center gap-1.5">
            {/* Width toggle (Full default!) */}
            <div
              className="inline-flex rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] p-0.5 text-[11px] font-bold text-[var(--pb-ink)]"
              role="group"
              aria-label="পৃষ্ঠার প্রস্থ"
            >
              {(
                [
                  ["full", "পূর্ণ"],
                  ["wide", "বড়"],
                  ["reading", "মাঝারি"],
                ] as const
              ).map(([id, lbl]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setGuideWidth(id);
                    try {
                      localStorage.setItem("bd-pdf-guide-width", id);
                    } catch {
                      // Ignore storage errors.
                    }
                  }}
                  className={`rounded-md px-2 py-1 transition-colors ${
                    guideWidth === id ? "bg-[var(--ink-primary)] text-[var(--surface-card)]" : "opacity-75 hover:opacity-100"
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>

            {/* Text Zoom (PDF-like A- / A+!) */}
            <div className="inline-flex items-center rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] px-1 text-[11px] font-bold text-[var(--pb-ink)]">
              <button
                type="button"
                aria-label="লেখা ছোট করো"
                onClick={() =>
                  setTextScale((s) => {
                    const next = Math.max(85, s - 5);
                    try {
                      localStorage.setItem("bd-pdf-guide-scale", String(next));
                    } catch {
                      // Ignore storage errors.
                    }
                    return next;
                  })
                }
                className="px-1.5 py-1 hover:opacity-70"
              >
                A−
              </button>
              <span className="w-8 text-center tabular-nums opacity-80">{textScale}%</span>
              <button
                type="button"
                aria-label="লেখা বড় করো"
                onClick={() =>
                  setTextScale((s) => {
                    const next = Math.min(130, s + 5);
                    try {
                      localStorage.setItem("bd-pdf-guide-scale", String(next));
                    } catch {
                      // Ignore storage errors.
                    }
                    return next;
                  })
                }
                className="px-1.5 py-1 hover:opacity-70"
              >
                A+
              </button>
            </div>

            <button
              type="button"
              onClick={() => onToggleCompleted(curatedChapter.chapter_id)}
              title="পড়া শেষ মার্ক"
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] px-2.5 py-1.5 text-xs font-bold text-[var(--pb-ink)]"
            >
              <CheckCircle2 className={`h-3.5 w-3.5 ${isCompleted ? "text-[var(--pb-ok)]" : ""}`} aria-hidden="true" />
              {completedCount}/{book.chapters.length}
            </button>
            <button
              type="button"
              onClick={() => exportJson(curatedChapter)}
              aria-label="JSON ডাউনলোড"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] text-[var(--pb-ink)]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Mode Switcher: Soft pill tabs matching warm editorial palette */}
        <div
          className="grid grid-cols-3 border-b border-[var(--border-quiet)] text-xs font-bold sm:inline-grid sm:gap-1 sm:rounded-lg sm:border-b-0 sm:bg-black/8 sm:p-1"
          role="tablist"
          aria-label="পড়ার ধরন"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "guide"}
            onClick={() => setMode("guide")}
            className={`inline-flex items-center justify-center gap-1.5 border-b-2 px-2 py-2.5 transition-colors sm:border-b-0 sm:rounded-md sm:px-3 sm:py-1.5 ${
              mode === "guide"
                ? "border-[var(--accent)] text-[var(--accent-ink)] sm:bg-[var(--surface-card)] sm:text-[var(--ink-primary)]"
                : "border-transparent text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>বই</span>
            <span className="hidden sm:inline">গাইড</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "exam"}
            onClick={() => setMode("exam")}
            className={`inline-flex items-center justify-center gap-1.5 border-b-2 px-2 py-2.5 transition-colors sm:border-b-0 sm:rounded-md sm:px-3 sm:py-1.5 ${
              mode === "exam"
                ? "border-[var(--accent)] text-[var(--accent-ink)] sm:bg-[var(--surface-card)] sm:text-[var(--ink-primary)]"
                : "border-transparent text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
            }`}
          >
            <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
            পরীক্ষা
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "flashcards"}
            onClick={() => setMode("flashcards")}
            className={`inline-flex items-center justify-center gap-1.5 border-b-2 px-2 py-2.5 transition-colors sm:border-b-0 sm:rounded-md sm:px-3 sm:py-1.5 ${
              mode === "flashcards"
                ? "border-[var(--accent)] text-[var(--accent-ink)] sm:bg-[var(--surface-card)] sm:text-[var(--ink-primary)]"
                : "border-transparent text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
            }`}
          >
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            ফ্ল্যাশকার্ড
          </button>
        </div>
        </div>
      </header>

      {/* === 2. STICKY HORIZONTAL SECTION JUMP BAR (warm paper on mobile, opaque card on desktop) === */}
      {mode === "guide" && (
        <nav
          aria-label="অধ্যায়ের অংশ"
          className="no-mobile-scrollbar sticky top-0 z-10 flex shrink-0 gap-1 overflow-x-auto border-b border-[var(--border-quiet)] bg-[var(--surface-page)] px-4 py-2 text-xs font-semibold sm:bg-[var(--surface-card)] sm:px-6"
        >
          {sectionJumpItems.map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => scrollToSection(id)}
              aria-current={activeSection === id ? "location" : undefined}
              className={`shrink-0 rounded-full px-3 py-1 transition-colors ${
                activeSection === id
                  ? "bg-[var(--accent-soft)] text-[var(--accent-ink)]"
                  : "text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)]"
              }`}
            >
              {label}
            </button>
          ))}
        </nav>
      )}

      {/* === MODE 1: INTERACTIVE GUIDE === */}
      {mode === "guide" && (
        <div className="divide-y divide-[var(--border-quiet)]">
          {/* Hero Interactive Lab — borderless directly on warm paper on mobile, airmail panel on desktop! */}
          {heroVisual && (
            <section className="px-4 py-3 sm:px-6 sm:py-5">
              <div className="rethink-inner">
                <div className="pb-panel w-full">
                  <h2 className="hidden sm:block mb-2.5 font-display text-sm font-bold text-[var(--pb-blue)]">
                    নিজে করো: {heroVisual.title_bn}
                  </h2>
                  {renderVisualWidget(heroVisual.kind)}
                </div>
              </div>
            </section>
          )}

          {/* Band A: Concepts / Summary — Interactive Sentence-by-Sentence Mastery! */}
          <section id="sec-concept" className="px-4 py-4 sm:px-6 sm:py-6">
            <div className="rethink-inner space-y-4">
            {(() => {
              const allLines = curatedChapter.summary_sections.flatMap((sec, si) =>
                sec.points_bn.map((_, pi) => `${curatedChapter.chapter_id}:${si}:${pi}`)
              );
              const doneLines = allLines.filter((k) => masteredLines.includes(k)).length;
              const masteryPct = allLines.length > 0 ? Math.round((doneLines / allLines.length) * 100) : 0;
              return (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--ink-primary)]">
                        মূল ধারণা ও পাঠ বিশ্লেষণ
                      </h3>
                      <p className="text-xs font-medium text-[var(--ink-secondary)] mt-0.5 tabular-nums">
                        প্রতিটি লাইনে ট্যাপ করে “বুঝেছি” চিহ্নিত করো · আয়ত্ত: {doneLines}/{allLines.length} ({masteryPct}%)
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <select
                        aria-label="কণ্ঠস্বর নির্বাচন"
                        value={voiceGender}
                        onChange={(e) => {
                          const v = e.target.value === "male" ? "male" : "female";
                          setVoiceGender(v);
                          try {
                            localStorage.setItem("bd-pdf-tts-voice", v);
                          } catch {
                            // Ignore storage errors.
                          }
                        }}
                        className="h-8 rounded-lg border border-[var(--subj-line,var(--border-hairline))] bg-[var(--surface-subtle)] px-2 text-xs font-semibold"
                      >
                        <option value="female">নবনীতা (নারী কণ্ঠ)</option>
                        <option value="male">প্রদীপ (পুরুষ কণ্ঠ)</option>
                      </select>
                      <button
                        type="button"
                        onClick={() =>
                          handleSpeak(
                            "summary",
                            curatedChapter.summary_sections.flatMap((s) => s.points_bn).join("। ")
                          )
                        }
                        className="btn-3d-soft inline-flex h-8 items-center gap-1 rounded-xl border border-[var(--border-quiet)] bg-[var(--surface-card)] px-3 text-xs font-bold text-[var(--accent-ink)]"
                      >
                        {speakingKey === "summary" ? (
                          <>
                            <VolumeX className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                            থামাও
                          </>
                        ) : (
                          <>
                            <Volume2 className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                            পুরো পাঠ শুনো
                          </>
                        )}
                      </button>
                      {/* Mobile dynamic font size toggle (A− / A+) */}
                      <div className="sm:hidden inline-flex h-8 items-center rounded-xl border border-[var(--border-quiet)] bg-[var(--surface-card)] px-1 text-[11px] font-bold text-[var(--ink-primary)]">
                        <button
                          type="button"
                          aria-label="লেখা ছোট করো"
                          onClick={() =>
                            setTextScale((s) => {
                              const next = Math.max(85, s - 5);
                              try { localStorage.setItem("bd-pdf-guide-scale", String(next)); } catch {}
                              return next;
                            })
                          }
                          className="min-h-0 px-2 py-1"
                        >
                          অ−
                        </button>
                        <span className="tabular-nums text-[11px] opacity-75">{toBnDigits(textScale)}%</span>
                        <button
                          type="button"
                          aria-label="লেখা বড় করো"
                          onClick={() =>
                            setTextScale((s) => {
                              const next = Math.min(130, s + 5);
                              try { localStorage.setItem("bd-pdf-guide-scale", String(next)); } catch {}
                              return next;
                            })
                          }
                          className="min-h-0 px-2 py-1"
                        >
                          অ+
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Live Chapter Mastery Progress Bar */}
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)]">
                    <div
                      className="h-full rounded-full bg-[var(--subj-hot,var(--accent))] transition-[width] duration-300"
                      style={{ width: `${masteryPct}%` }}
                    />
                  </div>

                  <div className="space-y-6">
                    {curatedChapter.summary_sections.map((sec, si) => {
                      const flowVariant = getChapterFlowVariant(themeKey, curatedChapter.chapter_number);
                      const cleanHeading = sec.heading_bn
                        .replace(/^[০-৯0-9]+\.[০-৯0-9]+(?:\s*[–-]\s*[০-৯0-9]+\.[০-৯0-9]+)?\s*/, "")
                        .replace(/[\u26A0\uFE0F\u{1F4A1}]/gu, "")
                        .replace(/`/g, "")
                        .replace(/\s{2,}/g, " ")
                        .trim();
                      const isEnglishBook = themeKey === "english";
                      const dialogueSpeakers: string[] = [];
                      if (isEnglishBook) {
                        for (const rawPt of sec.points_bn) {
                          const { head: spHead, body: spBody } = splitConceptPoint(rawPt);
                          if (
                            spHead &&
                            /^[A-Za-z][A-Za-z\s.'-]{0,16}$/.test(spHead) &&
                            spHead.toLowerCase() !== "scene" &&
                            spBody.includes(" — ") &&
                            !dialogueSpeakers.includes(spHead)
                          ) {
                            dialogueSpeakers.push(spHead);
                          }
                        }
                      }
                      const isDialogueSection = isEnglishBook && dialogueSpeakers.length >= 2;
                      return (
                      <div key={sec.heading_bn} className="space-y-3">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="flex flex-wrap items-center gap-2 font-display text-[1.18rem] sm:text-lg font-extrabold text-[var(--accent)] sm:text-[var(--ink-primary)]">
                            <span className="hidden sm:inline-block pb-no">{curatedChapter.chapter_number}.{si + 1}</span>
                            <span>{cleanHeading}</span>
                          </h4>
                          <div className="flex items-center gap-2">
                            {isEnglishBook && si === 0 && (
                              <button
                                type="button"
                                onClick={() => {
                                  setShowEnBn((v) => !v);
                                  setRevealedLineKeys({});
                                }}
                                className="inline-flex min-h-0 items-center rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-[11px] font-bold text-[var(--accent-ink)]"
                              >
                                {showEnBn ? "অর্থ লুকাও" : "অর্থ দেখাও"}
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => onJumpToPage(sec.pdf_page)}
                              className="text-xs font-semibold text-[var(--pb-blue)] underline tabular-nums hover:text-[var(--pb-red)]"
                            >
                              বই: পৃ. {toBnDigits(sec.pdf_page)}
                            </button>
                          </div>
                        </div>
                        <div
                          className={
                            isDialogueSection
                              ? "flex flex-col gap-2.5"
                              : flowVariant === "story-open"
                              ? "flex flex-col divide-y divide-[var(--border-quiet)] sm:grid sm:gap-3 sm:divide-y-0 md:grid-cols-2 xl:grid-cols-3"
                              : flowVariant === "accent-notes"
                              ? "flex flex-col gap-4 sm:grid sm:gap-3 md:grid-cols-2 xl:grid-cols-3"
                              : "flex flex-col gap-3 sm:grid sm:gap-3 md:grid-cols-2 xl:grid-cols-3"
                          }
                        >
                          {sec.points_bn.map((pt, pi) => {
                            const lineKey = `${curatedChapter.chapter_id}:${si}:${pi}`;
                            const done = masteredLines.includes(lineKey);
                            const isSpk = speakingKey === lineKey;
                            const isMathBook = themeKey === "math";
                            const { head, body, kind } = splitConceptPoint(pt);
                            const isWide = body.length > 220 || (isMathBook && kind === "formula");
                            const cleanSpeakText = pt.replace(/\*\*/g, "").replace(/`/g, "");
                            const enOnlyMatch = isEnglishBook ? body.match(/^(.*?)\s+—\s+(.+)$/s) : null;
                            const speakPayload = enOnlyMatch ? enOnlyMatch[1]!.replace(/\*\*/g, "").trim() : cleanSpeakText;

                            // English Scene stage-direction banner
                            if (isEnglishBook && head && head.toLowerCase() === "scene") {
                              const bnShown = showEnBn || Boolean(revealedLineKeys[lineKey]);
                              return (
                                <div
                                  key={`${si}-${pi}`}
                                  onClick={() => {
                                    if (!showEnBn) setRevealedLineKeys((r) => ({ ...r, [lineKey]: !r[lineKey] }));
                                  }}
                                  className="rounded-2xl bg-[var(--surface-subtle)] px-4 py-3 text-[13.5px] leading-relaxed md:col-span-2 xl:col-span-3"
                                >
                                  <div className="mb-1 flex items-center justify-between gap-2">
                                    <span className="text-[11px] font-extrabold uppercase tracking-wide text-[var(--accent-ink)]">
                                      Scene
                                    </span>
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleSpeak(lineKey, speakPayload);
                                      }}
                                      aria-label="Listen to scene"
                                      className="inline-flex min-h-0 h-6 w-6 items-center justify-center rounded-full bg-white/80 text-[var(--accent)]"
                                    >
                                      {isSpk ? <VolumeX className="h-3.5 w-3.5" aria-hidden="true" /> : <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />}
                                    </button>
                                  </div>
                                  <div className="italic text-[var(--ink-primary)]">
                                    {renderBilingualText(body, true, false, !bnShown)}
                                  </div>
                                </div>
                              );
                            }

                            // English real alternating chat bubble for dialogue turns!
                            if (isDialogueSection && head && dialogueSpeakers.includes(head) && body.includes(" — ")) {
                              const spIdx = dialogueSpeakers.indexOf(head);
                              const av = DIALOGUE_AVATAR_STYLES[spIdx % DIALOGUE_AVATAR_STYLES.length]!;
                              const isRight = spIdx % 2 === 1;
                              const bnShown = showEnBn || Boolean(revealedLineKeys[lineKey]);
                              return (
                                <div
                                  key={`${si}-${pi}`}
                                  className={`flex items-end gap-2 ${isRight ? "flex-row-reverse" : "flex-row"}`}
                                >
                                  <span
                                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11.5px] font-extrabold shadow-xs"
                                    style={{ backgroundColor: av.bg, color: av.ink }}
                                    aria-hidden="true"
                                  >
                                    {head.slice(0, 2)}
                                  </span>
                                  <div
                                    onClick={() => {
                                      if (!showEnBn) setRevealedLineKeys((r) => ({ ...r, [lineKey]: !r[lineKey] }));
                                    }}
                                    className={`max-w-[84%] space-y-1 rounded-2xl px-3.5 py-2.5 ${
                                      isRight ? "rounded-br-sm" : "rounded-bl-sm"
                                    } ${!showEnBn ? "cursor-pointer" : ""}`}
                                    style={{ backgroundColor: av.bubble }}
                                  >
                                    <div className="flex items-center justify-between gap-3">
                                      <span className="text-[11px] font-extrabold" style={{ color: av.bg }}>
                                        {head}
                                      </span>
                                      <div className="flex items-center gap-1">
                                        <button
                                          type="button"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            handleSpeak(lineKey, speakPayload);
                                          }}
                                          aria-label={`Listen to ${head}`}
                                          className="inline-flex min-h-0 h-6 w-6 items-center justify-center rounded-full bg-white/85 text-[#1d2a44]"
                                        >
                                          {isSpk ? <VolumeX className="h-3.5 w-3.5" aria-hidden="true" /> : <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />}
                                        </button>
                                        <button
                                          type="button"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            toggleMasteredLine(lineKey);
                                          }}
                                          aria-label="বুঝেছি"
                                          aria-pressed={done}
                                          className={`inline-flex min-h-0 h-6 w-6 items-center justify-center rounded-full ${
                                            done ? "bg-[var(--pb-ok)] text-white" : "bg-white/60 text-[#47546e]"
                                          }`}
                                        >
                                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                        </button>
                                      </div>
                                    </div>
                                    <div className="text-[14.5px] leading-snug text-[#1d2a44]">
                                      {renderBilingualText(body, true, false, !bnShown)}
                                    </div>
                                    {!bnShown && (
                                      <p className="text-[11px] font-semibold text-[#0f7a6c]">
                                        ট্যাপ করে বাংলা অর্থ দেখো
                                      </p>
                                    )}
                                  </div>
                                </div>
                              );
                            }
                            if (kind === "def" && head) {
                              return (
                                <article
                                  key={`${si}-${pi}`}
                                  data-t={head.replace(/\s*(কাকে বলে|কী)\s*$/, "")}
                                  className={`pb-def flex flex-col gap-1.5 rounded-r-2xl border-l-4 border-[var(--accent)] bg-[var(--accent-soft)]/80 px-3.5 py-3 sm:rounded-none sm:border-l sm:bg-[var(--surface-card)] ${isWide ? "md:col-span-2 xl:col-span-3" : ""} ${done ? "!border-[var(--pb-ok)]" : ""}`}
                                >
                                  <div className="flex items-start justify-between gap-2">
                                    <div className="min-w-0 flex-1 space-y-1">
                                      <p className="text-[13px] font-extrabold text-[var(--accent-ink)] sm:hidden">
                                        {head.replace(/\s*(কাকে বলে|কী)\s*$/, "")}
                                      </p>
                                      <div className="text-[14.5px] sm:text-[14px] leading-[1.72] text-[var(--ink-primary)]">
                                        {isMathBook ? renderMathStructuredBody(body, true, kind) : renderBilingualText(body, true, false)}
                                      </div>
                                    </div>
                                    <div className="flex shrink-0 items-center gap-0.5">
                                      <button type="button" onClick={() => handleSpeak(lineKey, cleanSpeakText)} aria-label="শুনো" className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[var(--accent)] hover:bg-black/5">
                                        {isSpk ? <VolumeX className="h-3.5 w-3.5" aria-hidden="true" /> : <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />}
                                      </button>
                                      <button type="button" onClick={() => toggleMasteredLine(lineKey)} aria-label="বুঝেছি" aria-pressed={done} className={`inline-flex h-7 w-7 items-center justify-center rounded-full transition ${done ? "bg-[var(--pb-ok)] text-white" : "text-[var(--ink-secondary)] opacity-55 hover:opacity-100"}`}>
                                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                      </button>
                                    </div>
                                  </div>
                                </article>
                              );
                            }
                            const kindClass =
                              kind === "err"
                                ? "pb-note-err"
                                : kind === "tip"
                                ? "pb-note-tip"
                                : kind === "worked"
                                ? "pb-worked"
                                : kind === "formula"
                                ? "pb-formula-card"
                                : "";
                            const kindTitleColor =
                              kind === "err"
                                ? "text-[#c2372a] dark:text-rose-300"
                                : kind === "tip"
                                ? "text-[#0f7a6c] dark:text-emerald-300"
                                : kind === "worked"
                                ? "text-[#1f4e8c] dark:text-sky-300"
                                : kind === "formula"
                                ? "text-[#a86b00] dark:text-amber-300"
                                : "text-[var(--accent-ink)] sm:text-[var(--subj-hot,var(--accent-ink))]";
                            const KindIcon =
                              kind === "err"
                                ? AlertTriangle
                                : kind === "tip"
                                ? Lightbulb
                                : kind === "worked"
                                ? Calculator
                                : kind === "formula"
                                ? Sigma
                                : null;
                            const stripePalette = ["border-l-[var(--accent)]", "border-l-[var(--pb-blue)]", "border-l-[var(--pb-amber)]"];
                            const mobileVariantClass =
                              kind === "err"
                                ? "rounded-r-2xl border-l-4 border-[var(--pb-red)] bg-[var(--danger-bg)] px-3.5 py-2.5"
                                : kind === "tip"
                                ? "rounded-r-2xl border-l-4 border-[var(--accent)] bg-[var(--accent-soft)] px-3.5 py-2.5"
                                : kind === "worked" || kind === "formula"
                                ? "pb-notebook-paper rounded-2xl px-3.5 py-3 font-handwrite"
                                : flowVariant === "story-open"
                                ? "py-3.5 first:pt-1 bg-transparent"
                                : flowVariant === "accent-notes"
                                ? `border-l-[3px] ${stripePalette[pi % stripePalette.length]} pl-3.5 py-0.5 bg-transparent`
                                : "rounded-2xl bg-[var(--surface-card)] px-4 py-3.5";
                            return (
                              <article
                                key={`${si}-${pi}`}
                                className={`${mobileVariantClass} pb-concept-card ${kindClass} flex flex-col gap-1.5 sm:gap-2 ${isWide ? "md:col-span-2 xl:col-span-3" : ""} ${done ? "is-done" : ""}`}
                              >
                                {head || KindIcon ? (
                                  <>
                                    <div className="flex items-start justify-between gap-2">
                                      <div className="flex items-center gap-2 min-w-0">
                                        {KindIcon ? (
                                          <KindIcon className={`h-4 w-4 shrink-0 ${kindTitleColor}`} aria-hidden="true" />
                                        ) : (
                                          <span
                                            className="inline-block h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]"
                                            aria-hidden="true"
                                          />
                                        )}
                                        {head && (
                                          <h5 className={`font-display text-[15.5px] sm:text-[14.5px] font-extrabold leading-snug ${kindTitleColor}`}>
                                            {head}
                                          </h5>
                                        )}
                                      </div>
                                      <div className="flex shrink-0 items-center gap-0.5">
                                        <button
                                          type="button"
                                          onClick={() => handleSpeak(lineKey, cleanSpeakText)}
                                          aria-label="শুনো"
                                          title="শুনো"
                                          className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[var(--accent)] hover:bg-black/5"
                                        >
                                          {isSpk ? (
                                            <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                                          ) : (
                                            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                                          )}
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => toggleMasteredLine(lineKey)}
                                          aria-label={done ? "বুঝেছি বাতিল" : "বুঝেছি মার্ক করো"}
                                          title={done ? "বুঝেছি" : "বুঝেছি মার্ক করো"}
                                          aria-pressed={done}
                                          className={`inline-flex h-7 w-7 items-center justify-center rounded-full transition ${
                                            done
                                              ? "bg-[var(--pb-ok)] text-white"
                                              : "text-[var(--ink-secondary)] opacity-50 hover:opacity-100 hover:bg-black/5"
                                          }`}
                                        >
                                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                        </button>
                                      </div>
                                    </div>
                                    <div className={`max-w-[78ch] text-[15px] sm:text-[14.5px] leading-[1.76] sm:leading-[1.72] text-[var(--ink-primary)] pl-4 sm:pl-0 ${kind === "tip" || kind === "worked" ? "font-handwrite text-[16px]" : isStorySubject ? "font-story text-[15.5px]" : ""}`}>
                                      {isMathBook ? renderMathStructuredBody(body, true, kind) : renderBilingualText(body, false, false)}
                                    </div>
                                  </>
                                ) : (
                                  <div className="flex items-start justify-between gap-2.5">
                                    <div className={`min-w-0 flex-1 max-w-[78ch] text-[15.5px] sm:text-[14.5px] leading-[1.82] sm:leading-[1.72] text-[var(--ink-primary)] ${isStorySubject ? "font-story text-[16.5px]" : isMathBook ? "font-handwrite text-[16px]" : ""}`}>
                                      {isMathBook ? renderMathStructuredBody(body, true, kind) : renderBilingualText(body, false, false)}
                                    </div>
                                    <div className="flex shrink-0 items-center gap-0.5 pt-0.5">
                                      <button
                                        type="button"
                                        onClick={() => handleSpeak(lineKey, cleanSpeakText)}
                                        aria-label="শুনো"
                                        title="শুনো"
                                        className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[var(--accent)] hover:bg-black/5"
                                      >
                                        {isSpk ? (
                                          <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                                        ) : (
                                          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                                        )}
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => toggleMasteredLine(lineKey)}
                                        aria-label={done ? "বুঝেছি বাতিল" : "বুঝেছি মার্ক করো"}
                                        title={done ? "বুঝেছি" : "বুঝেছি মার্ক করো"}
                                        aria-pressed={done}
                                        className={`inline-flex h-7 w-7 items-center justify-center rounded-full transition ${
                                          done
                                            ? "bg-[var(--pb-ok)] text-white"
                                            : "text-[var(--ink-secondary)] opacity-50 hover:opacity-100 hover:bg-black/5"
                                        }`}
                                      >
                                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                      </button>
                                    </div>
                                  </div>
                                )}
                              </article>
                            );
                          })}
                        </div>
                      </div>
                      );
                    })}
                  </div>
                </>
              );
            })()}
            </div>
          </section>

          {/* Band B: High-Contrast Dark Interactive Lab Band (.rethink-band-sun) */}
          {darkBandVisual && (
            <section id="sec-lab2" className="rethink-band-sun px-4 py-4 sm:px-6 sm:py-6">
              <div className="rethink-inner space-y-3.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold">
                    {darkBandVisual.title_bn}
                  </h3>
                  <p className="mt-0.5 text-sm opacity-85">
                    {darkBandVisual.description_bn} • বই: পৃ. {darkBandVisual.pdf_page}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenVisualLab}
                  className="text-xs font-bold underline underline-offset-4 opacity-90 hover:opacity-100"
                >
                  3D ল্যাবে বড় করে দেখো →
                </button>
              </div>
              {renderVisualWidget(darkBandVisual.kind)}
              </div>
            </section>
          )}

          {/* Band C: Side-by-Side Comparison Tables */}
          {curatedChapter.comparisons && curatedChapter.comparisons.length > 0 && (
            <section id="sec-cmp" className="rethink-band-pale px-4 py-4 sm:px-6 sm:py-6">
              <div className="rethink-inner space-y-5">
              {curatedChapter.comparisons.map((tbl) => (
                <div key={tbl.id} className="space-y-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl font-extrabold">{tbl.title_bn}</h3>
                    <button
                      type="button"
                      onClick={() => onJumpToPage(tbl.pdf_page)}
                      className="text-xs font-semibold opacity-75 underline tabular-nums"
                    >
                      বই: পৃ. {tbl.pdf_page}
                    </button>
                  </div>
                  <div className="q-card overflow-x-auto p-0">
                    <table className="w-full min-w-[26rem] border-collapse text-[14.5px]">
                      <thead>
                        <tr className="bg-[var(--subj-hot,var(--accent))] text-left text-xs font-bold text-white">
                          {tbl.headers.map((hd) => (
                            <th key={hd} className="px-4 py-3 first:rounded-tl-2xl last:rounded-tr-2xl">
                              {hd}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--border-hairline)]">
                        {tbl.rows.map((row, ri) => (
                          <tr key={ri} className={ri % 2 === 1 ? "bg-[var(--subj-pale,var(--surface-subtle))]/45" : ""}>
                            {row.map((cell, ci) => (
                              <td
                                key={ci}
                                className={`px-4 py-3 align-top leading-relaxed ${ci === 0 ? "font-bold text-[var(--subj-hot,var(--accent-ink))]" : "text-[var(--ink-primary)]"}`}
                              >
                                {renderRichInline(cell, { isMath: themeKey === "math" })}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
              </div>
            </section>
          )}

          {/* Band D: Formulas (KaTeX) */}
          {curatedChapter.formulas.length > 0 && (
            <section id="sec-formulas" className="px-4 py-4 sm:px-6 sm:py-6 space-y-3">
              <h3 className="font-display text-2xl font-extrabold text-[var(--ink-primary)]">
                প্রয়োজনীয় সূত্র ও হিসাব
              </h3>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {curatedChapter.formulas.map((f, fIdx) => (
                  <div
                    key={f.id}
                    className="math-eq-box rounded-2xl border border-[#1f4e8c]/25 p-4 text-center space-y-2 shadow-xs"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                      <span className="text-[#1f4e8c] dark:text-sky-300">{f.title_bn}</span>
                      <span className="rounded-md bg-[#1f4e8c]/10 px-1.5 py-0.5 text-[#1f4e8c] dark:bg-sky-900/40 dark:text-sky-200 tabular-nums">
                        ({curatedChapter.chapter_number}.{fIdx + 1})
                      </span>
                    </div>
                    <div className="overflow-x-auto py-1">
                      <MathTex latex={f.latex} display className="text-sm" />
                    </div>
                    <p className="text-[11.5px] leading-relaxed text-[var(--ink-secondary)]">{f.notes_bn}</p>
                    <button
                      type="button"
                      onClick={() => onJumpToPage(f.pdf_page)}
                      className="text-[11px] font-semibold text-[#c2372a] hover:underline tabular-nums dark:text-rose-300"
                    >
                      বই: পৃ. {f.pdf_page}
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Band E: Compact 2-Column Interactive Vocabulary Glossary Deck */}
          {curatedChapter.vocab && curatedChapter.vocab.length > 0 && (
            <section id="sec-vocab" className="px-4 py-4 sm:px-6 sm:py-6">
              <div className="rethink-inner space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[var(--ink-primary)]">
                    শব্দার্থ ({toBnDigits(curatedChapter.vocab.length)}টি)
                  </h3>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setHideVocabMeaning((v) => !v);
                        setRevealedVocabIds({});
                      }}
                      className="rounded-full bg-[var(--surface-subtle)] px-3 py-1 text-[11px] font-bold text-[var(--ink-primary)]"
                    >
                      {hideVocabMeaning ? "অর্থ দেখাও" : "অর্থ লুকাও"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setMode("flashcards")}
                      className="btn-3d-soft rounded-full bg-[var(--accent-soft)] px-3 py-1 text-[11px] font-bold text-[var(--accent-ink)]"
                    >
                      ফ্ল্যাশকার্ড →
                    </button>
                  </div>
                </div>
                <dl className="grid grid-cols-2 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {curatedChapter.vocab.map((v) => {
                    const isSpk = speakingKey === `voc-${v.id}`;
                    const meaningVisible = !hideVocabMeaning || Boolean(revealedVocabIds[v.id]);
                    return (
                      <div
                        key={v.id}
                        onClick={() => {
                          if (hideVocabMeaning) {
                            setRevealedVocabIds((r) => ({ ...r, [v.id]: !r[v.id] }));
                          }
                        }}
                        className={`stage-3d-card flex flex-col justify-between gap-1.5 rounded-2xl border border-[var(--border-quiet)] bg-[var(--surface-card)] p-3 ${
                          hideVocabMeaning ? "cursor-pointer" : ""
                        }`}
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-start justify-between gap-1.5">
                            <dt className="font-display text-[14px] sm:text-[15px] font-extrabold leading-snug text-[var(--accent-ink)] break-words">
                              {v.word_bn}
                            </dt>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleSpeak(
                                  `voc-${v.id}`,
                                  themeKey === "english" ? v.word_bn : `${v.word_bn}। অর্থ: ${v.meaning_bn}`
                                );
                              }}
                              aria-label={`${v.word_bn} শুনো`}
                              className="inline-flex min-h-0 h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]"
                            >
                              {isSpk ? <VolumeX className="h-3.5 w-3.5" aria-hidden="true" /> : <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />}
                            </button>
                          </div>
                          {meaningVisible ? (
                            <dd className="text-[13px] leading-[1.55] text-[var(--ink-primary)]">
                              {renderRichInline(v.meaning_bn, { isMath: themeKey === "math" })}
                            </dd>
                          ) : (
                            <dd className="text-[11px] font-semibold text-[var(--accent)]">
                              ট্যাপ করে অর্থ দেখো
                            </dd>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onJumpToPage(v.pdf_page);
                          }}
                          className="self-start text-[11px] font-semibold text-[var(--ink-secondary)] underline tabular-nums hover:text-[var(--accent)]"
                        >
                          পৃ. {toBnDigits(v.pdf_page)}
                        </button>
                      </div>
                    );
                  })}
                </dl>
              </div>
            </section>
          )}

          {/* Band F: INSTANT-FEEDBACK QUIZ (Exact reThinkScience `#quiz` Pattern!) */}
          <section id="sec-quiz" className="rethink-band-pale px-4 py-4 sm:px-6 sm:py-6">
            <div className="rethink-inner space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold">নিজেকে যাচাই করো</h3>
                <p className="mt-1 text-sm font-semibold" aria-live="polite">
                  {instantAnswered > 0
                    ? `${instantAnswered}টির উত্তর দিয়েছ, সঠিক ${instantCorrect}টি। মোট প্রশ্ন ${totalMcq}টি।`
                    : `${totalMcq}টি প্রশ্ন। যেকোনো উত্তর বাছলেই সাথে সাথে ব্যাখ্যা দেখাবে!`}
                </p>
              </div>
              {instantAnswered > 0 && (
                <button
                  type="button"
                  onClick={() => setInstantAnswers({})}
                  className="inline-flex items-center gap-1 rounded-lg border border-current/25 bg-white/80 px-3 py-1.5 text-xs font-semibold text-[#1e1b2e]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  রিসেট
                </button>
              )}
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              {curatedChapter.mcqs.map((mcq, idx) => {
                const picked = instantAnswers[mcq.id];
                const hasPicked = picked !== undefined;
                const isStarred = starredMcqIds.includes(mcq.id);
                const { badge, text } = parseQuestionBadge(mcq.question);
                const multi = splitMultiStatement(text);
                return (
                  <article key={mcq.id} className="q-card p-4 sm:p-5 flex flex-col justify-between gap-3.5">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2.5">
                        <div className="space-y-1.5 min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
                            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-md bg-[var(--subj-pale,var(--surface-subtle))] px-1.5 text-[var(--subj-hot,var(--accent-ink))] tabular-nums">
                              প্রশ্ন {idx + 1}
                            </span>
                            {badge && (
                              <span className="rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-[var(--accent-ink)]">
                                {badge}
                              </span>
                            )}
                          </div>
                          {multi ? (
                            <div className="space-y-1.5 text-[15px] leading-relaxed text-[var(--ink-primary)]">
                              {multi.lead && <p className="font-semibold">{multi.lead}</p>}
                              <ul className="space-y-1 rounded-xl bg-[var(--surface-subtle)]/70 p-2.5 text-[14px]">
                                {multi.statements.map((st) => (
                                  <li key={st} className="font-medium">
                                    {st}
                                  </li>
                                ))}
                              </ul>
                              {multi.tail && <p className="font-semibold text-[var(--subj-hot,var(--accent-ink))]">{multi.tail}</p>}
                            </div>
                          ) : (
                            <p className="text-[15.5px] font-semibold leading-relaxed text-[var(--ink-primary)]">
                              {renderRichInline(text, { isMath: themeKey === "math" })}
                            </p>
                          )}
                        </div>
                        <div className="flex shrink-0 items-center gap-1">
                          <button
                            type="button"
                            onClick={() =>
                              handleSpeak(mcq.id, `${text}. ${mcq.options.join(". ")}`)
                            }
                            aria-label="প্রশ্ন শুনো"
                            className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-1.5 hover:border-[var(--subj-hot,var(--accent))]"
                          >
                            {speakingKey === mcq.id ? (
                              <VolumeX className="h-3.5 w-3.5 text-[var(--subj-hot,var(--accent))]" aria-hidden="true" />
                            ) : (
                              <Volume2 className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                            )}
                          </button>
                          {onToggleStarMcq && (
                            <button
                              type="button"
                              onClick={() => onToggleStarMcq(mcq.id)}
                              aria-label="স্টার"
                              className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-1.5"
                            >
                              <Star
                                className={`h-3.5 w-3.5 ${
                                  isStarred ? "fill-amber-400 text-amber-500" : "opacity-60"
                                }`}
                                aria-hidden="true"
                              />
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="grid gap-2 sm:grid-cols-2" role="radiogroup" aria-label={text}>
                        {mcq.options.map((opt, oIdx) => {
                          const isRight = oIdx === mcq.answer_index;
                          const isMe = picked === oIdx;
                          let extra = "";
                          if (hasPicked && isRight) extra = "is-ok";
                          else if (hasPicked && isMe && !isRight) extra = "is-no";
                          return (
                            <button
                              key={`${mcq.id}-opt-${oIdx}`}
                              type="button"
                              role="radio"
                              aria-checked={isMe}
                              onClick={() => {
                                setInstantAnswers((prev) => ({ ...prev, [mcq.id]: oIdx }));
                                onRecordMcqOutcome?.(mcq.id, isRight);
                              }}
                              className={`mcq-opt-card w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--subj-hot,var(--accent))] ${extra}`}
                            >
                              <span className="mcq-badge">{BN_LABELS[oIdx]}</span>
                              <span className="flex-1">{renderRichInline(opt, { isMath: themeKey === "math" })}</span>
                              {hasPicked && isRight && (
                                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                              )}
                              {hasPicked && isMe && !isRight && (
                                <XCircle className="h-4 w-4 shrink-0 text-rose-600" aria-hidden="true" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {hasPicked && (
                      <div
                        aria-live="polite"
                        className={`rounded-xl border-l-4 px-3.5 py-2.5 text-[13.5px] leading-relaxed ${
                          picked === mcq.answer_index
                            ? "border-emerald-500 bg-emerald-500/10 text-[var(--ink-primary)]"
                            : "border-rose-500 bg-rose-500/10 text-[var(--ink-primary)]"
                        }`}
                      >
                        <strong className={picked === mcq.answer_index ? "text-emerald-700 dark:text-emerald-300" : "text-rose-700 dark:text-rose-300"}>
                          {picked === mcq.answer_index ? "সঠিক উত্তর: " : "ভুল হয়েছে — সঠিক উত্তর " + BN_LABELS[mcq.answer_index] + ": "}
                        </strong>
                        {renderRichInline(mcq.explanation_bn, { isMath: themeKey === "math" })}{" "}
                        <button
                          type="button"
                          onClick={() => onJumpToPage(mcq.source_citation.pdf_page)}
                          className="ml-1 text-xs font-bold text-[var(--subj-hot,var(--accent))] underline tabular-nums"
                        >
                          (বই: পৃ. {mcq.source_citation.pdf_page})
                        </button>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
            </div>
          </section>

          {/* Band F2: Interactive Click-to-Fill Fill-in-the-Blanks (শূন্যস্থান পূরণ) */}
          {curatedChapter.fill_blanks && curatedChapter.fill_blanks.length > 0 && (
            <section id="sec-blanks" className="px-4 py-4 sm:px-6 sm:py-6">
              <div className="rethink-inner space-y-4">
              {curatedChapter.fill_blanks.map((grp) => {
                const answered = grp.items.filter((it) => blankPicks[it.id]).length;
                const rightCount = grp.items.filter(
                  (it) => blankPicks[it.id] === it.answer_bn
                ).length;
                return (
                  <div key={grp.id} className="space-y-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--ink-primary)]">
                          {grp.title_bn}
                        </h3>
                        <p className="mt-1 text-xs font-semibold text-[var(--ink-secondary)] tabular-nums">
                          প্রথমে নিচের শব্দ থেকে একটি বাছো, তারপর শূন্যস্থানে ট্যাপ করো • সঠিক: {rightCount}/{grp.items.length} (উত্তর: {answered})
                        </p>
                      </div>
                      {answered > 0 && (
                        <button
                          type="button"
                          onClick={() => {
                            setBlankPicks({});
                            setBlankWord(null);
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--subj-line,var(--border-hairline))] px-3 py-1.5 text-xs font-bold"
                        >
                          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                          রিসেট
                        </button>
                      )}
                    </div>

                    {/* Word Bank Chips */}
                    <div className="rounded-2xl border border-[var(--subj-line,var(--border-hairline))] bg-[var(--subj-pale,var(--surface-subtle))] p-3.5 space-y-2">
                      <p className="text-xs font-bold opacity-80">শব্দ তালিকা (Word Bank):</p>
                      <div className="flex flex-wrap gap-2">
                        {grp.word_bank.map((w) => {
                          const isSelected = blankWord === w;
                          return (
                            <button
                              key={w}
                              type="button"
                              onClick={() => setBlankWord(isSelected ? null : w)}
                              className={`rounded-xl border-2 px-3 py-1.5 text-sm font-bold transition ${
                                isSelected
                                  ? "border-[var(--subj-hot,var(--accent))] bg-[var(--subj-hot,var(--accent))] text-white shadow-sm"
                                  : "border-[var(--subj-line,var(--border-hairline))] bg-[var(--surface-card)] text-[var(--ink-primary)] hover:border-[var(--subj-hot,var(--accent))]"
                              }`}
                            >
                              {w}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Interactive Sentences */}
                    <div className="space-y-2.5">
                      {grp.items.map((it) => {
                        const chosen = blankPicks[it.id];
                        const isOk = chosen === it.answer_bn;
                        const parts = it.prompt_bn.split("________");
                        return (
                          <div
                            key={it.id}
                            className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border p-3.5 text-[15px] leading-relaxed transition ${
                              !chosen
                                ? "border-[var(--subj-line,var(--border-hairline))] bg-[var(--surface-card)]"
                                : isOk
                                ? "border-emerald-500 bg-emerald-500/10"
                                : "border-rose-500 bg-rose-500/10"
                            }`}
                          >
                            <p className="flex-1">
                              {parts[0]}
                              <button
                                type="button"
                                onClick={() => {
                                  if (blankWord) {
                                    setBlankPicks((p) => ({ ...p, [it.id]: blankWord }));
                                  } else if (chosen) {
                                    setBlankPicks((p) => {
                                      const n = { ...p };
                                      delete n[it.id];
                                      return n;
                                    });
                                  }
                                }}
                                className={`mx-1 inline-flex min-w-[6.5rem] items-center justify-center rounded-lg border-b-2 px-2.5 py-0.5 text-sm font-bold transition ${
                                  !chosen
                                    ? blankWord
                                      ? "border-[var(--subj-hot,var(--accent))] bg-[var(--subj-pale,var(--accent-soft))] text-[var(--subj-hot,var(--accent-ink))]"
                                      : "border-dashed border-slate-400 bg-[var(--surface-subtle)] text-[var(--ink-secondary)]"
                                    : isOk
                                    ? "border-emerald-600 bg-emerald-600 text-white"
                                    : "border-rose-600 bg-rose-600 text-white"
                                }`}
                              >
                                {chosen ?? (blankWord ? "এখানে বসাও" : "________")}
                              </button>
                              {parts[1]}
                            </p>
                            {chosen && (
                              <span className={`text-xs font-bold shrink-0 ${isOk ? "text-emerald-700 dark:text-emerald-300" : "text-rose-700 dark:text-rose-300"}`}>
                                {isOk ? "সঠিক" : `সঠিক উত্তর: ${it.answer_bn}`}
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
              </div>
            </section>
          )}

          {/* Band G: Click-to-Reveal Short (2-mark), Broad (5-mark) & CQ (ক–ঘ = 10-mark) Questions */}
          {(curatedChapter.cqs.length > 0 ||
            (curatedChapter.short_questions?.length ?? 0) > 0 ||
            (curatedChapter.broad_questions?.length ?? 0) > 0) && (
            <section id="sec-cq" className="px-4 py-4 sm:px-6 sm:py-6">
              <div className="rethink-inner space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--ink-primary)]">
                    সংক্ষিপ্ত, ৫-নম্বর বড় ও সৃজনশীল প্রশ্নোত্তর
                  </h3>
                  <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                    আগে নিজে ভেবে উত্তর দাও, তারপর কার্ডে ট্যাপ করে পূর্ণাঙ্গ নম্বরভিত্তিক উত্তর দেখো।
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setExpandAllQa((v) => !v)}
                  className="border border-[var(--pb-ink)] bg-[var(--surface-card)] px-3.5 py-2 text-xs font-bold text-[var(--pb-ink)] hover:shadow-[3px_3px_0_var(--pb-red)]"
                >
                  {expandAllQa ? "সব উত্তর লুকাও" : "সব উত্তর একসাথে খোলো"}
                </button>
              </div>

              <div className="pb-tip text-[13.5px] leading-relaxed">
                <p>
                  <span className="pb-lbl">পরীক্ষার টিপ: </span>
                  সৃজনশীল প্রশ্নে পূর্ণ নম্বর পেতে <strong>(ক)</strong> ১ লাইনের স্পষ্ট সংজ্ঞা, <strong>(খ)</strong> কারণ বা ২টি পার্থক্য, <strong>(গ)</strong> উদ্দীপকের সাথে মিলিয়ে ৩টি পয়েন্ট এবং <strong>(ঘ)</strong> ৪টি বিশ্লেষণ পয়েন্ট ও উপসংহার লেখো।
                </p>
              </div>

              {/* 1) Short Questions (2 Marks) — Crisp 2-Column Grid */}
              {curatedChapter.short_questions && curatedChapter.short_questions.length > 0 && (
                <div className="space-y-3">
                  <h4 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                    ১. সংক্ষিপ্ত-উত্তর প্রশ্ন ({curatedChapter.short_questions.length}টি • ২ নম্বর প্রতিটি)
                  </h4>
                  <div className="grid gap-3 lg:grid-cols-2">
                    {curatedChapter.short_questions.map((sq) => {
                      const { badge, text } = parseQuestionBadge(sq.prompt_bn);
                      const isSpk = speakingKey === sq.id;
                      return (
                        <details
                          key={`${sq.id}-${expandAllQa}`}
                          open={expandAllQa}
                          className="q-card rethink-det px-4 border-b-0"
                        >
                          <summary className="py-3.5">
                            <span className="flex flex-col gap-1.5 pr-2">
                              <span className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
                                <span className={`rounded-full px-2 py-0.5 ${cqMarkTone(sq.marks ?? 2)}`}>
                                  {sq.marks ?? 2} নম্বর
                                </span>
                                {badge && (
                                  <span className="rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-[var(--accent-ink)]">
                                    {badge}
                                  </span>
                                )}
                              </span>
                              <span className="text-[15px] font-semibold leading-snug text-[var(--ink-primary)]">
                                {text}
                              </span>
                            </span>
                          </summary>
                          <div className="space-y-2.5 border-t border-[var(--border-hairline)] pt-3 pb-4 text-[14.5px] leading-relaxed">
                            <div className="max-w-[75ch] space-y-1 text-[var(--ink-primary)]">
                              {sq.answer_bn.split("\n").map((ln, li) => (
                                <p key={li} className="m-0">
                                  {renderBilingualText(ln.trim(), true, themeKey === "math")}
                                </p>
                              ))}
                            </div>
                            <div className="flex items-center justify-between text-xs">
                              <button
                                type="button"
                                onClick={() => onJumpToPage(sq.pdf_page)}
                                className="font-semibold text-[var(--subj-hot,var(--accent))] underline tabular-nums"
                              >
                                বই: পৃ. {sq.pdf_page}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleSpeak(sq.id, `${text}। উত্তর: ${sq.answer_bn}`)}
                                className="inline-flex items-center gap-1 rounded-lg bg-[var(--surface-subtle)] px-2.5 py-1 font-semibold text-[var(--ink-primary)]"
                              >
                                {isSpk ? <VolumeX className="h-3.5 w-3.5" aria-hidden="true" /> : <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />}
                                {isSpk ? "থামাও" : "শুনো"}
                              </button>
                            </div>
                          </div>
                        </details>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 2) 5-Mark Full Structured Descriptive Questions */}
              {curatedChapter.broad_questions && curatedChapter.broad_questions.length > 0 && (
                <div className="space-y-3 pt-2">
                  <h4 className="font-display text-lg font-bold text-[var(--subj-hot,var(--accent-ink))]">
                    ২. বর্ণনামূলক বড় প্রশ্নোত্তর ({curatedChapter.broad_questions.length}টি • ৫ নম্বর প্রতিটি)
                  </h4>
                  <div className="space-y-3">
                    {curatedChapter.broad_questions.map((bq, bi) => {
                      const { badge, text } = parseQuestionBadge(bq.prompt_bn);
                      const fullText = `${text}। ${bq.intro_bn} ${bq.points_bn.join("। ")} ${bq.conclusion_bn}`;
                      const isSpk = speakingKey === bq.id;
                      return (
                        <details
                          key={`${bq.id}-${expandAllQa}`}
                          open={expandAllQa}
                          className="q-card rethink-det px-4 sm:px-5 border-b-0"
                        >
                          <summary className="py-4">
                            <span className="flex flex-col gap-1.5 pr-2">
                              <span className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
                                <span className="rounded-full bg-[var(--subj-hot,var(--accent))] px-2.5 py-0.5 text-white">
                                  {bq.marks} নম্বর
                                </span>
                                {badge && (
                                  <span className="rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-[var(--accent-ink)]">
                                    {badge}
                                  </span>
                                )}
                              </span>
                              <span className="text-[15.5px] font-semibold leading-snug text-[var(--ink-primary)]">
                                {bi + 1}. {text}
                              </span>
                            </span>
                          </summary>
                          <div className="space-y-3 border-t border-[var(--border-hairline)] pt-3.5 pb-5">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <p className="text-xs font-semibold text-[var(--ink-secondary)]">
                                পূর্ণ নম্বর (৫/৫) পাওয়ার আদর্শ উত্তর কাঠামো
                              </p>
                              <button
                                type="button"
                                onClick={() => handleSpeak(bq.id, fullText)}
                                className="inline-flex items-center gap-1 rounded-lg border border-[var(--subj-line,var(--border-hairline))] bg-[var(--surface-subtle)] px-3 py-1 text-xs font-bold text-[var(--subj-hot,var(--accent))]"
                              >
                                {isSpk ? (
                                  <>
                                    <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                                    থামাও
                                  </>
                                ) : (
                                  <>
                                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                                    সম্পূর্ণ উত্তর শুনো
                                  </>
                                )}
                              </button>
                            </div>
                            <div className="max-w-[75ch] rounded-xl bg-[var(--subj-pale,var(--surface-subtle))] p-3.5 text-[14.5px] leading-relaxed">
                              <strong className="text-[var(--subj-hot,var(--accent-ink))]">ভূমিকা: </strong>
                              {renderBilingualText(bq.intro_bn, true, themeKey === "math")}
                            </div>
                            <ol className="grid gap-2 sm:grid-cols-2 list-none pl-0 text-[14.5px] leading-relaxed">
                              {bq.points_bn.map((pt, pi) => (
                                <li
                                  key={pt}
                                  className="flex items-start gap-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)]/55 p-3"
                                >
                                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--subj-hot,var(--accent))] text-xs font-bold text-white tabular-nums">
                                    {pi + 1}
                                  </span>
                                  <span className="min-w-0 flex-1">{renderBilingualText(pt, true, themeKey === "math")}</span>
                                </li>
                              ))}
                            </ol>
                            <div className="max-w-[75ch] rounded-xl border-l-4 border-emerald-500 bg-emerald-500/10 p-3.5 text-[14.5px] leading-relaxed">
                              <strong className="text-emerald-800 dark:text-emerald-300">উপসংহার: </strong>
                              {renderBilingualText(bq.conclusion_bn, true, themeKey === "math")}{" "}
                              <button
                                type="button"
                                onClick={() => onJumpToPage(bq.pdf_page)}
                                className="ml-1 text-xs font-bold text-[var(--subj-hot,var(--accent))] underline tabular-nums"
                              >
                                (বই: পৃ. {bq.pdf_page})
                              </button>
                            </div>
                          </div>
                        </details>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 3) Creative Questions (সৃজনশীল ক–ঘ = ১০ নম্বর) */}
              {curatedChapter.cqs.length > 0 && (
                <div className="space-y-3 pt-2">
                  <h4 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                    ৩. সৃজনশীল প্রশ্ন ({curatedChapter.cqs.length}টি • ক–ঘ = ১০ নম্বর)
                  </h4>
                  {curatedChapter.cqs.map((cq, ci) => (
                    <article key={cq.id} className="q-card p-4 sm:p-5 space-y-3.5">
                      <div className="rounded-xl border-l-4 border-[var(--subj-hot,var(--accent))] bg-[var(--subj-pale,var(--surface-subtle))] p-4 text-[15px] leading-relaxed text-[var(--ink-primary)]">
                        <span className="mb-1.5 inline-flex items-center gap-1.5 rounded-full bg-[var(--subj-hot,var(--accent))] px-3 py-0.5 text-[11px] font-bold text-white whitespace-nowrap">
                          সৃজনশীল {ci + 1} • উদ্দীপক (মোট ১০ নম্বর)
                        </span>
                        <p className="mt-1 max-w-[75ch] font-medium">{renderBilingualText(cq.stem_bn, true)}</p>
                      </div>
                      <div className="grid gap-3 lg:grid-cols-2">
                        {cq.sub_questions.map((sq) => {
                          const spkId = `${cq.id}-${sq.label}`;
                          const isSpk = speakingKey === spkId;
                          const isWideCq = sq.marks >= 3 || sq.answer_outline_bn.length > 180;
                          return (
                            <details
                              key={`${spkId}-${expandAllQa}`}
                              open={expandAllQa}
                              className={`rethink-det rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)]/40 px-4 ${isWideCq ? "lg:col-span-2" : ""}`}
                            >
                              <summary className="py-3.5">
                                <span className="flex flex-col gap-1 pr-2">
                                  <span className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
                                    <span className={`rounded-full px-2.5 py-0.5 ${cqMarkTone(sq.marks)}`}>
                                      ({sq.label}) • {sq.marks} নম্বর
                                    </span>
                                    <span className="rounded-full bg-[var(--surface-card)] px-2 py-0.5 text-[11px] font-semibold text-[var(--ink-secondary)] border border-[var(--border-hairline)]">
                                      {cqLabelName(sq.label)}
                                    </span>
                                  </span>
                                  <span className="text-[14.5px] font-semibold leading-snug text-[var(--ink-primary)]">
                                    {sq.prompt_bn}
                                  </span>
                                </span>
                              </summary>
                              <div className="space-y-2.5 border-t border-[var(--border-hairline)] pt-3 pb-4 text-[14.5px] leading-[1.72]">
                                <div className="max-w-[80ch] space-y-1.5 text-[var(--ink-primary)]">
                                  {sq.answer_outline_bn.split("\n").map((ln, li) => (
                                    <p key={li} className="m-0">
                                      {renderBilingualText(ln.trim(), true, themeKey === "math")}
                                    </p>
                                  ))}
                                </div>
                                <div className="flex justify-end">
                                  <button
                                    type="button"
                                    onClick={() => handleSpeak(spkId, `${sq.prompt_bn}। উত্তর: ${sq.answer_outline_bn.replace(/\*\*/g, "")}`)}
                                    className="inline-flex items-center gap-1 rounded-lg bg-[var(--surface-card)] px-2.5 py-1 text-xs font-semibold border border-[var(--border-hairline)]"
                                  >
                                    {isSpk ? <VolumeX className="h-3.5 w-3.5" aria-hidden="true" /> : <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />}
                                    {isSpk ? "থামাও" : "শুনো"}
                                  </button>
                                </div>
                              </div>
                            </details>
                          );
                        })}
                      </div>
                    </article>
                  ))}
                </div>
              )}
              </div>
            </section>
          )}

          {/* Band H: Personal Note */}
          {onSaveNote && (
            <section id="sec-notes" className="rethink-band-pale p-5 sm:p-7 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="inline-flex items-center gap-1.5 font-display text-lg font-extrabold">
                  <StickyNote className="h-4 w-4 text-[var(--subj-hot,var(--accent))]" aria-hidden="true" />
                  আমার নোট (অফলাইনে সেভ থাকে)
                </h3>
                {noteSavedTick && (
                  <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300">সেভ হয়েছে!</span>
                )}
              </div>
              <textarea
                rows={3}
                value={noteDraft}
                onChange={(e) => {
                  setNoteDraft(e.target.value);
                  setNoteSavedTick(false);
                }}
                placeholder="এই অধ্যায়ের গুরুত্বপূর্ণ পয়েন্ট বা মনে রাখার টিপস লিখুন..."
                className="w-full rounded-xl border border-[var(--subj-line,var(--border-hairline))] bg-[var(--surface-card)] p-3 text-sm"
              />
              <div className="flex justify-between items-center text-xs">
                <span className="opacity-70">মূল বইয়ের সাথে মিলিয়ে পড়ো • AI সহায়ক</span>
                <button
                  type="button"
                  onClick={() => {
                    onSaveNote(book.id, curatedChapter.chapter_id, curatedChapter.title_bn, noteDraft);
                    setNoteSavedTick(true);
                  }}
                  className="btn-3d rounded-xl bg-[var(--accent)] px-4 py-2 font-bold text-white"
                >
                  নোট সেভ করো
                </button>
              </div>
            </section>
          )}

          {/* Kid-friendly Page-Turn Navigation (Prev / Next Chapter!) */}
          {onSelectChapter && (prevChapter || nextChapter) && (
            <nav aria-label="অধ্যায় পরিবর্তন" className="px-4 py-5 sm:px-6">
              <div className="rethink-inner flex items-stretch gap-3">
                {prevChapter ? (
                  <button
                    type="button"
                    onClick={() => onSelectChapter(prevChapter.page_start, prevChapter.title_bn)}
                    className="btn-3d-soft flex-1 rounded-2xl border border-[var(--border-quiet)] bg-[var(--surface-card)] px-4 py-3 text-left"
                  >
                    <p className="text-[11px] font-bold text-[var(--ink-secondary)]">← আগের পাঠ</p>
                    <p className="mt-0.5 truncate font-display text-[14.5px] font-bold text-[var(--ink-primary)]">
                      {prevChapter.title_bn}
                    </p>
                  </button>
                ) : (
                  <div className="flex-1" />
                )}
                {nextChapter && (
                  <button
                    type="button"
                    onClick={() => onSelectChapter(nextChapter.page_start, nextChapter.title_bn)}
                    className="btn-3d flex-1 rounded-2xl bg-[var(--accent)] px-4 py-3 text-right text-white"
                  >
                    <p className="text-[11px] font-bold opacity-85">পরবর্তী পাঠ →</p>
                    <p className="mt-0.5 truncate font-display text-[14.5px] font-bold">
                      {nextChapter.title_bn}
                    </p>
                  </button>
                )}
              </div>
            </nav>
          )}
        </div>
      )}

      {/* === MODE 2: TIMED EXAM === */}
      {mode === "exam" && (
        <div className="p-5 sm:p-7 space-y-4">
          <div className="flex items-center justify-between rounded-2xl border border-[var(--subj-line,var(--border-hairline))] bg-[var(--subj-pale,var(--surface-subtle))] px-4 py-3 text-sm">
            <span className="font-bold tabular-nums">
              উত্তর দেওয়া: {answeredCount} / {totalMcq}
            </span>
            <span className="inline-flex items-center gap-1.5 font-bold text-[var(--subj-hot,var(--accent-ink))] tabular-nums">
              <Timer className="h-4 w-4" aria-hidden="true" />
              {formatTime(examSeconds)}
            </span>
          </div>

          {examSubmitted && (
            <div className="animate-pop-correct rounded-2xl border border-emerald-500 bg-emerald-500/10 p-6 text-center space-y-2.5">
              <Award className="mx-auto h-9 w-9 text-emerald-600" aria-hidden="true" />
              <div className="flex justify-center gap-1">
                {[1, 2, 3].map((n) => (
                  <Star
                    key={n}
                    className={`h-6 w-6 ${n <= stars ? "fill-amber-400 text-amber-500" : "text-slate-300"}`}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="font-display text-3xl font-extrabold tabular-nums">
                {correctCount} / {totalMcq} ({scorePct}%)
              </p>
              <button
                type="button"
                onClick={() => {
                  setExamAnswers({});
                  setExamSubmitted(false);
                  setExamSeconds(0);
                }}
                className="mt-2 inline-flex items-center gap-1.5 rounded-xl bg-[var(--subj-hot,var(--accent))] px-4 py-2 text-sm font-bold text-white"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                আবার পরীক্ষা দাও
              </button>
            </div>
          )}

          {curatedChapter.mcqs.map((mcq, idx) => {
            const picked = examAnswers[mcq.id];
            return (
              <article
                key={mcq.id}
                className="rounded-2xl border border-[var(--subj-line,var(--border-hairline))] bg-[var(--surface-card)] p-4 space-y-3"
              >
                <p className="text-sm font-bold text-[var(--ink-primary)]">
                  {idx + 1}. {mcq.question}
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {mcq.options.map((opt, oIdx) => {
                    const isPicked = picked === oIdx;
                    const isRight = oIdx === mcq.answer_index;
                    let cls =
                      "border-[var(--subj-line,var(--border-hairline))] bg-[var(--surface-subtle)] hover:border-[var(--subj-hot,var(--accent))]";
                    if (!examSubmitted && isPicked) {
                      cls = "border-[var(--subj-hot,var(--accent))] bg-[var(--subj-pale,var(--accent-soft))] font-bold";
                    } else if (examSubmitted && isRight) {
                      cls = "border-emerald-500 bg-emerald-500/12 font-bold";
                    } else if (examSubmitted && isPicked && !isRight) {
                      cls = "border-rose-500 bg-rose-500/10";
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={examSubmitted}
                        onClick={() => setExamAnswers((prev) => ({ ...prev, [mcq.id]: oIdx }))}
                        className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left text-sm transition ${cls}`}
                      >
                        <span>
                          <strong className="mr-1.5">{BN_LABELS[oIdx]}.</strong>
                          {opt}
                        </span>
                        {examSubmitted && isRight && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />}
                        {examSubmitted && isPicked && !isRight && <XCircle className="h-4 w-4 shrink-0 text-rose-600" aria-hidden="true" />}
                      </button>
                    );
                  })}
                </div>
                {examSubmitted && (
                  <p className="rounded-xl bg-[var(--surface-subtle)] px-3 py-2 text-xs">
                    <strong>ব্যাখ্যা:</strong> {mcq.explanation_bn}
                  </p>
                )}
              </article>
            );
          })}

          {!examSubmitted && (
            <button
              type="button"
              disabled={answeredCount === 0}
              onClick={submitExam}
              className="w-full rounded-2xl bg-[var(--subj-hot,var(--accent))] py-3.5 text-base font-bold text-white disabled:opacity-40"
            >
              পরীক্ষা জমা দাও ({answeredCount}/{totalMcq})
            </button>
          )}
        </div>
      )}

      {/* === MODE 3: 3D FLIP FLASHCARDS === */}
      {mode === "flashcards" && (
        <div className="p-5 sm:p-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[var(--subj-pale,var(--surface-subtle))] px-4 py-2.5 text-xs font-bold">
            <span className="tabular-nums">
              দেখা হয়েছে: {flippedCardIds.filter((id) => flashcards.some((f) => f.id === id)).length} / {flashcards.length} টি কার্ড
            </span>
            <span className="opacity-75">শুনো বাটনে চাপলে পরিষ্কার বাংলায় উচ্চারণ শুনবে।</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {flashcards.map((fc) => (
              <FlipCard
                key={fc.id}
                frontTitle={fc.front}
                frontHint={fc.hint}
                backText={fc.back}
                pdfPage={fc.page}
                lang={speechLang}
                onFlip={() =>
                  setFlippedCardIds((prev) => (prev.includes(fc.id) ? prev : [...prev, fc.id]))
                }
                onJumpToPage={onJumpToPage}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

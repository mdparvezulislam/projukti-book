import type {
  ChapterBundle,
  ComparisonTableSchema,
  FillBlankGroupSchema,
  VisualSpec,
} from "./index.js";
import type { z } from "zod";
import { ENGLISH_5_FULL_CQ_ANSWERS } from "./english-5-cqs-full.js";

export type ComparisonTable = z.infer<typeof ComparisonTableSchema>;
export type FillBlankGroup = z.infer<typeof FillBlankGroupSchema>;

export const engHash = (seed: string) =>
  `sha256:${seed.toLowerCase().replace(/[^0-9a-f]/g, "").padEnd(64, "0").slice(0, 64)}`;

export const mkMcq = (
  id: string,
  question: string,
  options: [string, string, string, string],
  answer_index: number,
  explanation_bn: string,
  pdf_page: number,
  quote_bn: string,
  difficulty: "easy" | "medium" | "hard" = "easy"
) => ({
  id,
  question,
  options,
  answer_index,
  explanation_bn,
  difficulty,
  source_citation: { pdf_page, quote_bn },
  ai_generated: true,
  reviewed: false,
  reviewed_by: null,
  model_version: "nctb-eng5-2027-bilingual-v2",
  prompt_version: "v2.0.0",
  content_hash: engHash(`2027v2${id.replace(/[^a-f0-9]/g, "")}e5`),
});

export const mkCq = (
  id: string,
  stem_bn: string,
  subs: { label: "ক" | "খ" | "গ" | "ঘ"; marks: number; prompt_bn: string; answer_outline_bn: string }[],
  pdf_page: number,
  quote_bn: string
) => ({
  id,
  stem_bn,
  sub_questions: subs,
  source_citation: { pdf_page, quote_bn },
  ai_generated: true,
  reviewed: false,
  reviewed_by: null,
  model_version: "nctb-eng5-2027-bilingual-v2",
  prompt_version: "v2.0.0",
  content_hash: engHash(`2027v2${id.replace(/[^a-f0-9]/g, "")}eq`),
});

export const mkVocab = (prefix: string, items: [string, string, number, string?][]) =>
  items.map(([word_bn, meaning_bn, pdf_page, example_bn], i) => ({
    id: `${prefix}-v${i + 1}`,
    word_bn,
    meaning_bn,
    ...(example_bn ? { example_bn } : {}),
    pdf_page,
  }));

export const VIS_DIALOGUE: VisualSpec = {
  id: "en5-vis-dialogue",
  kind: "svg-eng-dialogue-lab",
  title_bn: "Bilingual Dialogue Studio (ইংরেজি ↔ বাংলা কথোপকথন)",
  description_bn: "ইংরেজি সংলাপ বাংলা অর্থ লুকিয়ে-দেখিয়ে জোড়ায় জোড়ায় অনুশীলন করো।",
  pdf_page: 7,
};

export const VIS_MATCH: VisualSpec = {
  id: "en5-vis-match",
  kind: "svg-eng-vocab-match",
  title_bn: "Vocabulary Matcher (English ↔ বাংলা শব্দ মেলানো)",
  description_bn: "ইংরেজি শব্দের সাথে সঠিক বাংলা অর্থ মিলিয়ে স্কোর করো।",
  pdf_page: 103,
};

export const VIS_STORY: VisualSpec = {
  id: "en5-vis-story",
  kind: "svg-eng-story-sequencer",
  title_bn: "Story Builder: Sequence & Plot (গল্প সাজানো ল্যাব)",
  description_bn: "ধাপে ধাপে ইংরেজি গল্প ও বাংলা অনুবাদ সাজিয়ে শেখো।",
  pdf_page: 112,
};

export const VIS_LANDFORMS: VisualSpec = {
  id: "en5-vis-sundarbans",
  kind: "svg-landforms",
  title_bn: "The Sundarbans & Bangladesh Landforms (সুন্দরবন ও ভূমিরূপ)",
  description_bn: "ম্যানগ্রোভ বন সুন্দরবন, নদী ও সমতল ভূমি তুলনা করো।",
  pdf_page: 41,
};

export const VIS_FOOD: VisualSpec = {
  id: "en5-vis-food",
  kind: "svg-food-pyramid",
  title_bn: "Healthy Food Pyramid (স্বাস্থ্যকর খাদ্য পিরামিড)",
  description_bn: "Unit 12-এর সাথে মিলিয়ে স্বাস্থ্যকর খাবার ও জাঙ্ক ফুডের পার্থক্য দেখো।",
  pdf_page: 67,
};

export const VIS_AIR: VisualSpec = {
  id: "en5-vis-air",
  kind: "svg-pollution-shield",
  title_bn: "The Air We Share — Pollution Shield (বায়ু সুরক্ষা)",
  description_bn: "Unit 17-এর বায়ু দূষণ রোধের উপায়গুলো অনুশীলন করো।",
  pdf_page: 97,
};

export interface UnitInput {
  num: number;
  title_bn: string;
  title_en: string;
  summary_sections: { heading_bn: string; points_bn: string[]; pdf_page: number }[];
  vocab: [string, string, number, string?][];
  comparisons: { id: string; title_bn: string; headers: string[]; rows: string[][]; pdf_page: number }[];
  fill_blanks: {
    id: string;
    title_bn: string;
    word_bank: string[];
    items: [string, string, number][];
    pdf_page: number;
  }[];
  mcqs: {
    q: string;
    opts: [string, string, string, string];
    ans: number;
    expBn: string;
    page: number;
    quote: string;
    diff?: "easy" | "medium" | "hard";
  }[];
  short_questions: { q: string; a: string; marks?: number; page: number }[];
  broad_questions: {
    prompt_bn: string;
    intro_bn: string;
    points_bn: string[];
    conclusion_bn: string;
    marks?: number;
    page: number;
  }[];
  cqs: {
    stem_bn: string;
    subs: { label: "ক" | "খ" | "গ" | "ঘ"; marks: number; prompt_bn: string; answer_outline_bn: string }[];
    page: number;
    quote: string;
  }[];
  visuals: VisualSpec[];
}

export function buildUnit(u: UnitInput): ChapterBundle {
  const id = `en5-u${String(u.num).padStart(2, "0")}`;
  return {
    schema_version: "1.0.0",
    book_id: "nctb-english-5-2026",
    edition_year: 2027,
    chapter_id: id,
    chapter_number: u.num,
    title_bn: u.title_bn,
    title_en: u.title_en,
    subject_bn: "English",
    class_label_bn: "পঞ্চম শ্রেণি",
    pdf_url: "",
    pdf_page_count: 118,
    is_private: false,
    content_hash: engHash(`2027eng5v4u${String(u.num).padStart(2, "0")}full`),
    summary_sections: u.summary_sections,
    formulas: [],
    vocab: mkVocab(id, u.vocab),
    comparisons: u.comparisons,
    fill_blanks: u.fill_blanks.map((fb) => ({
      id: fb.id,
      title_bn: fb.title_bn,
      word_bank: fb.word_bank,
      pdf_page: fb.pdf_page,
      items: fb.items.map(([prompt_bn, answer_bn, pdf_page], idx) => ({
        id: `${fb.id}-${idx + 1}`,
        prompt_bn,
        answer_bn,
        pdf_page,
      })),
    })),
    mcqs: u.mcqs.map((m, idx) =>
      mkMcq(`${id}-m${idx + 1}`, m.q, m.opts, m.ans, m.expBn, m.page, m.quote, m.diff ?? "easy")
    ),
    short_questions: u.short_questions.map((s, idx) => ({
      id: `${id}-sq${idx + 1}`,
      prompt_bn: s.q,
      answer_bn: s.a,
      marks: s.marks ?? 2,
      pdf_page: s.page,
    })),
    broad_questions: u.broad_questions.map((b, idx) => ({
      id: `${id}-bq${idx + 1}`,
      marks: b.marks ?? 5,
      prompt_bn: b.prompt_bn,
      intro_bn: b.intro_bn,
      points_bn: b.points_bn,
      conclusion_bn: b.conclusion_bn,
      pdf_page: b.page,
    })),
    cqs: u.cqs.map((c, idx) => {
      const rich = idx === 0 ? ENGLISH_5_FULL_CQ_ANSWERS[id] : undefined;
      return mkCq(
        `${id}-cq${idx + 1}`,
        c.stem_bn,
        c.subs.map((sq) => ({
          ...sq,
          answer_outline_bn: rich?.[sq.label] ?? sq.answer_outline_bn,
        })),
        c.page,
        c.quote
      );
    }),
    visuals: u.visuals,
  };
}

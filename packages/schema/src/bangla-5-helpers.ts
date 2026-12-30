import type { ChapterBundle, VisualSpec } from "./index.js";
import { BANGLA_5_FULL_CQ_ANSWERS } from "./bangla-5-cqs-full.js";

export const bnHash = (seed: string) =>
  `sha256:${seed.toLowerCase().replace(/[^0-9a-f]/g, "").padEnd(64, "0").slice(0, 64)}`;

export const VIS_DIVERSITY: VisualSpec = {
  id: "bn5-ch01-vis-diversity",
  kind: "bangla-diversity-explorer",
  title_bn: "বাংলাদেশের ভাষা, উৎসব ও পোশাকের বৈচিত্র্য এক্সপ্লোরার",
  description_bn: "প্রতিটি সম্প্রদায়ের অঞ্চল, ভাষা, উৎসব ও পোশাক একসাথে তুলনা করে শিখো।",
  communities: [
    { id: "bengali", name_bn: "বাঙালি", region_bn: "সারা বাংলাদেশ", language_bn: "বাংলা", festival_bn: "পহেলা বৈশাখ, ঈদ, দুর্গাপূজা, বুদ্ধপূর্ণিমা, বড়দিন", attire_bn: "শাড়ি, পাঞ্জাবি-পায়জামা, শার্ট-প্যান্ট, সালোয়ার-কামিজ", pdf_page: 10 },
    { id: "chakma", name_bn: "চাকমা", region_bn: "পার্বত্য জেলাসমূহ", language_bn: "চাকমা", festival_bn: "বিজু", attire_bn: "পিনোন ও হাদি", pdf_page: 12 },
    { id: "marma", name_bn: "মারমা", region_bn: "পার্বত্য জেলাসমূহ", language_bn: "মারমা", festival_bn: "সাংগ্রাই (ঐতিহ্য)", attire_bn: "দেয়াহ / ঐতিহ্যবাহী পোশাক", pdf_page: 12 },
    { id: "garo", name_bn: "গারো", region_bn: "ময়মনসিংহ অঞ্চল", language_bn: "মান্দি / আচিক", festival_bn: "সামাজিক ও ধর্মীয় উৎসব", attire_bn: "দকমান্দা", pdf_page: 12 },
    { id: "santal", name_bn: "সাঁওতাল", region_bn: "রাজশাহী, দিনাজপুর ও রংপুর", language_bn: "সাঁওতালি", festival_bn: "সামাজিক উৎসব", attire_bn: "পাঞ্জি", pdf_page: 12 },
    { id: "manipuri", name_bn: "মণিপুরি", region_bn: "সিলেট অঞ্চল", language_bn: "মণিপুরি", festival_bn: "সামাজিক ও ধর্মীয় উৎসব", attire_bn: "ঐতিহ্যবাহী পোশাক", pdf_page: 10 },
  ],
  pdf_page: 10,
};

export const VIS_GRAMMAR: VisualSpec = {
  id: "bn5-vis-grammar",
  kind: "svg-bangla-grammar-lab",
  title_bn: "বাংলা ব্যাকরণ ল্যাব (পদ, কাল, যুক্তবর্ণ ও বাক্য)",
  description_bn: "বাংলা ব্যাকরণের নিয়মগুলো ইন্টার‍্যাক্টিভভাবে অনুশীলন করো।",
  pdf_page: 116,
};

export const VIS_MARTYRS: VisualSpec = {
  id: "bn5-vis-martyrs",
  kind: "svg-bangla-martyrs-timeline",
  title_bn: "সংগ্রাম ও শহিদদের টাইমলাইন (১৮৩১–২০২৪)",
  description_bn: "তিতুমীর, বায়ান্ন, ঊনসত্তর, একাত্তর ও ২০২৪-এর শহিদদের ইতিহাস এক নজরে দেখো।",
  pdf_page: 133,
};

export const VIS_POSTER: VisualSpec = {
  id: "bn5-vis-poster",
  kind: "svg-bangla-poster-studio",
  title_bn: "পোস্টার ও প্ল্যাকার্ড স্টুডিও",
  description_bn: "পাখি ও পরিবেশ রক্ষার সচেতনতামূলক পোস্টার ও প্ল্যাকার্ডের পার্থক্য ও নমুনা দেখো।",
  pdf_page: 139,
};

export const VIS_LANDFORMS: VisualSpec = {
  id: "bn5-vis-landforms",
  kind: "svg-landforms",
  title_bn: "নদী, চর ও বাংলাদেশের ভূমিরূপ",
  description_bn: "নদী, সমতল ভূমি ও উপকূলীয় বনভূমি সম্পর্কে জানো।",
  pdf_page: 28,
};

export const VIS_POLLUTION: VisualSpec = {
  id: "bn5-vis-cyclone",
  kind: "svg-pollution-shield",
  title_bn: "প্রাকৃতিক দুর্যোগ ও পরিবেশ সুরক্ষা",
  description_bn: "ঘূর্ণিঝড় ও পরিবেশের ভারসাম্য রক্ষার করণীয় অনুশীলন করো।",
  pdf_page: 47,
};

export interface BanglaChapterInput {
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

export function buildBnChapter(u: BanglaChapterInput): ChapterBundle {
  const id = `bn5-2026-ch${String(u.num).padStart(2, "0")}`;
  return {
    schema_version: "1.0.0",
    book_id: "nctb-bangla-5-2026",
    edition_year: 2027,
    chapter_id: id,
    chapter_number: u.num,
    title_bn: u.title_bn,
    title_en: u.title_en,
    subject_bn: "বাংলা",
    class_label_bn: "পঞ্চম শ্রেণি",
    pdf_url: "",
    pdf_page_count: 142,
    is_private: false,
    content_hash: bnHash(`2027bn5v3ch${String(u.num).padStart(2, "0")}full`),
    summary_sections: u.summary_sections,
    formulas: [],
    vocab: u.vocab.map(([word_bn, meaning_bn, pdf_page, example_bn], idx) => ({
      id: `${id}-v${idx + 1}`,
      word_bn,
      meaning_bn,
      ...(example_bn ? { example_bn } : {}),
      pdf_page,
    })),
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
    mcqs: u.mcqs.map((m, idx) => ({
      id: `${id}-mcq-${String(idx + 1).padStart(2, "0")}`,
      question: m.q,
      options: m.opts,
      answer_index: m.ans,
      explanation_bn: m.expBn,
      difficulty: m.diff ?? "easy",
      source_citation: { pdf_page: m.page, quote_bn: m.quote },
      ai_generated: true,
      reviewed: false,
      reviewed_by: null,
      model_version: "nctb-bn5-2027-v2",
      prompt_version: "v2.0.0",
      content_hash: bnHash(`2027v2${id}m${idx + 1}`),
    })),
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
      const rich = idx === 0 ? BANGLA_5_FULL_CQ_ANSWERS[id] : undefined;
      return {
        id: `${id}-cq${idx + 1}`,
        stem_bn: c.stem_bn,
        sub_questions: c.subs.map((sq) => ({
          ...sq,
          answer_outline_bn: rich?.[sq.label] ?? sq.answer_outline_bn,
        })),
        source_citation: { pdf_page: c.page, quote_bn: c.quote },
        ai_generated: true,
        reviewed: false,
        reviewed_by: null,
        model_version: "nctb-bn5-2027-v3",
        prompt_version: "v3.0.0",
        content_hash: bnHash(`2027v3${id}cq${idx + 1}`),
      };
    }),
    visuals: u.visuals,
  };
}

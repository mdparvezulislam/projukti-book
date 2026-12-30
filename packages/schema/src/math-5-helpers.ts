import type { ChapterBundle, FormulaItem, VisualSpec } from "./index.js";

export const mathHash = (seed: string) =>
  `sha256:${seed.toLowerCase().replace(/[^0-9a-f]/g, "").padEnd(64, "0").slice(0, 64)}`;

export const VIS_ARITH: VisualSpec = {
  id: "math5-vis-arith",
  kind: "svg-math-arith-lab",
  title_bn: "গুণ-ভাগ যাচাই ও ধাপে ধাপে বন্ধনী সমাধানকারী",
  description_bn: "ভাজক × ভাগফল + ভাগশেষ = ভাজ্য যাচাই করো এবং বন্ধনীর কাজ ধাপে ধাপে দেখো।",
  pdf_page: 20,
};

export const VIS_LCM: VisualSpec = {
  id: "math5-vis-lcm",
  kind: "svg-math-lcm-hcf-lab",
  title_bn: "ল.সা.গু ও গ.সা.গু ইন্টার‍্যাক্টিভ ল্যাব",
  description_bn: "যেকোনো দুটি সংখ্যার গুণিতক, ল.সা.গু ও গ.সা.গু সরাসরি বের করে যাচাই করো।",
  pdf_page: 55,
};

export const VIS_FRACTION: VisualSpec = {
  id: "math5-vis-fraction",
  kind: "svg-fraction-lab",
  title_bn: "ইন্টার‍্যাক্টিভ ভগ্নাংশ পাই ল্যাব",
  description_bn: "লব ও হর পরিবর্তন করে ভগ্নাংশ ও শতকরা (%) চোখে দেখে শিখো।",
  pdf_page: 56,
};

export const VIS_DECIMAL: VisualSpec = {
  id: "math5-vis-decimal",
  kind: "svg-math-decimal-lab",
  title_bn: "দশমিক স্থানীয় মান ও ×১০/÷১০ শিফটার ল্যাব",
  description_bn: "১০ ও ১০০ দিয়ে গুণ বা ভাগ করলে দশমিক বিন্দু কীভাবে ডানে-বামে সরে তা দেখো।",
  pdf_page: 83,
};

export const VIS_PCT_AVG: VisualSpec = {
  id: "math5-vis-pct-avg",
  kind: "svg-math-percent-avg-lab",
  title_bn: "শতকরা ছাড় ও গড় উচ্চতা ল্যাব",
  description_bn: "ডিসকাউন্ট হিসাব করো এবং ৫ জন শিক্ষার্থীর গড় উচ্চতা চার্টে দেখো।",
  pdf_page: 111,
};

export const VIS_MEASURE_3D: VisualSpec = {
  id: "math5-vis-measure-3d",
  kind: "svg-math-measure-3d-lab",
  title_bn: "পরিমাপ সিঁড়ি, ৩D ঘনক আয়তন ও সময় ল্যাব",
  description_bn: "মেট্রিক একক রূপান্তর, ১০০০ ঘন সেমি = ১ লিটার ঘনক, ২৪ ঘণ্টা ঘড়ি ও অধিবর্ষ যাচাই করো।",
  pdf_page: 128,
};

export const VIS_GEOMETRY: VisualSpec = {
  id: "math5-vis-geometry",
  kind: "svg-geometry-lab",
  title_bn: "ইন্টার‍্যাক্টিভ জ্যামিতি ও ক্ষেত্রফল ল্যাব",
  description_bn: "দৈর্ঘ্য ও প্রস্থ বদলে আয়তক্ষেত্র ও বর্গের পরিসীমা ও ক্ষেত্রফল বের করো।",
  pdf_page: 156,
};

export const VIS_PIE: VisualSpec = {
  id: "math5-vis-pie",
  kind: "svg-math-pie-data-lab",
  title_bn: "পাই চার্ট ও উপাত্ত বিন্যস্তকরণ ল্যাব",
  description_bn: "৫০০ জন শিক্ষার্থীর পিকনিক পছন্দের পাই চার্টে প্রতিটি অংশে ট্যাপ করে সংখ্যা দেখো।",
  pdf_page: 189,
};

export interface MathChapterInput {
  num: number;
  title_bn: string;
  title_en: string;
  summary_sections: { heading_bn: string; points_bn: string[]; pdf_page: number }[];
  formulas: [string, string, string, string, number][]; // [title, latex, units, notes, page]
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

export function buildMathChapter(u: MathChapterInput): ChapterBundle {
  const id = `m5-ch${String(u.num).padStart(2, "0")}`;
  return {
    schema_version: "1.0.0",
    book_id: "nctb-math-5-2026",
    edition_year: 2027,
    chapter_id: id,
    chapter_number: u.num,
    title_bn: u.title_bn,
    title_en: u.title_en,
    subject_bn: "গণিত",
    class_label_bn: "পঞ্চম শ্রেণি",
    pdf_url: "",
    pdf_page_count: 190,
    is_private: false,
    content_hash: mathHash(`2027math5v3ch${String(u.num).padStart(2, "0")}full`),
    summary_sections: u.summary_sections,
    formulas: u.formulas.map(
      ([title_bn, latex, units_bn, notes_bn, pdf_page], idx): FormulaItem => ({
        id: `${id}-f${idx + 1}`,
        title_bn,
        latex,
        units_bn,
        notes_bn,
        pdf_page,
      })
    ),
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
      id: `${id}-m${idx + 1}`,
      question: m.q,
      options: m.opts,
      answer_index: m.ans,
      explanation_bn: m.expBn,
      difficulty: m.diff ?? "easy",
      source_citation: { pdf_page: m.page, quote_bn: m.quote },
      ai_generated: true,
      reviewed: false,
      reviewed_by: null,
      model_version: "nctb-math5-2027-v3",
      prompt_version: "v3.0.0",
      content_hash: mathHash(`2027v3${id}m${idx + 1}`),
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
    cqs: u.cqs.map((c, idx) => ({
      id: `${id}-cq${idx + 1}`,
      stem_bn: c.stem_bn,
      sub_questions: c.subs,
      source_citation: { pdf_page: c.page, quote_bn: c.quote },
      ai_generated: true,
      reviewed: false,
      reviewed_by: null,
      model_version: "nctb-math5-2027-v3",
      prompt_version: "v3.0.0",
      content_hash: mathHash(`2027v3${id}cq${idx + 1}`),
    })),
    visuals: u.visuals,
  };
}

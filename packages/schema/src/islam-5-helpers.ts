import type { ChapterBundle, VisualSpec } from "./index.js";

export const islamHash = (seed: string) =>
  `sha256:${seed.toLowerCase().replace(/[^0-9a-f]/g, "").padEnd(64, "0").slice(0, 64)}`;

export const VIS_ISLAM_PILLARS: VisualSpec = {
  id: "islam5-vis-pillars",
  kind: "svg-islam-pillars-lab",
  title_bn: "জাকাত ক্যালকুলেটর (২.৫%), সালাতের ১৪ ওয়াজিব ও হজের বিধান",
  description_bn: "নিসাব অনুযায়ী জাকাত হিসাব করো, সালাতের ১৪টি ওয়াজিব ও হজের ৩ ফরজ+৬ ওয়াজিব যাচাই করো।",
  pdf_page: 21,
};

export const VIS_ISLAM_TAJWEED: VisualSpec = {
  id: "islam5-vis-tajweed",
  kind: "svg-islam-tajweed-lab",
  title_bn: "তাজবিদ ল্যাব: ১৭ মাখরাজ (৫ স্থান) ও নুন সাকিনের ৪ বিধান",
  description_bn: "মাখরাজের প্রতিটি স্থানে ট্যাপ করে ২৯ হরফের সঠিক উচ্চারণ এবং নুন সাকিন ও তানবিনের নিয়ম শেখো।",
  pdf_page: 30,
};

export const VIS_ISLAM_HARMONY: VisualSpec = {
  id: "islam5-vis-harmony",
  kind: "svg-islam-harmony-lab",
  title_bn: "মদিনা সনদ, নৈতিক গুণাবলি ও জীববৈচিত্র্য সুরক্ষা ল্যাব",
  description_bn: "আত্মত্যাগ, ধর্মীয় সম্প্রীতির ৭ অধিকার এবং প্রকৃতি রক্ষার সুন্নত ও করণীয় এক সাথে জানো।",
  pdf_page: 72,
};

export const VIS_ISLAM_BIO: VisualSpec = {
  id: "islam5-vis-bio",
  kind: "svg-islam-bio-lab",
  title_bn: "নবি-রাসুল ও সাহাবিগণের জীবনী টাইমলাইন এক্সপ্লোরার",
  description_bn: "দাউদ (আ.), ঈসা (আ.), মহানবি (স.), উসমান (রা.), আলী (রা.) ও ফাতেমা (রা.)-এর প্রতিটি ঘটনা ও সাল ট্যাপ করে জানো।",
  pdf_page: 41,
};

export interface IslamChapterInput {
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

export function buildIslamChapter(u: IslamChapterInput): ChapterBundle {
  const id = `is5-ch${String(u.num).padStart(2, "0")}`;
  return {
    schema_version: "1.0.0",
    book_id: "nctb-islam-5-2026",
    edition_year: 2027,
    chapter_id: id,
    chapter_number: u.num,
    title_bn: u.title_bn,
    title_en: u.title_en,
    subject_bn: "ইসলাম শিক্ষা",
    class_label_bn: "পঞ্চম শ্রেণি",
    pdf_url: "",
    pdf_page_count: 86,
    is_private: false,
    content_hash: islamHash(`2027islam5v1ch${String(u.num).padStart(2, "0")}full`),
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
      items: fb.items.map(([prompt_bn, answer_bn, pdf_page], i) => ({
        id: `${fb.id}-${i + 1}`,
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
      difficulty: m.diff ?? "medium",
      source_citation: { pdf_page: m.page, quote_bn: m.quote },
      ai_generated: true,
      reviewed: false,
      reviewed_by: null,
      model_version: "nctb-islam5-2027-v1",
      prompt_version: "v1.0.0",
      content_hash: islamHash(`2027v1${id}m${idx + 1}`),
    })),
    short_questions: u.short_questions.map((sq, idx) => ({
      id: `${id}-sq${idx + 1}`,
      prompt_bn: sq.q,
      answer_bn: sq.a,
      marks: sq.marks ?? 2,
      pdf_page: sq.page,
    })),
    broad_questions: u.broad_questions.map((bq, idx) => ({
      id: `${id}-bq${idx + 1}`,
      prompt_bn: bq.prompt_bn,
      intro_bn: bq.intro_bn,
      points_bn: bq.points_bn,
      conclusion_bn: bq.conclusion_bn,
      marks: bq.marks ?? 5,
      pdf_page: bq.page,
    })),
    cqs: u.cqs.map((cq, idx) => ({
      id: `${id}-cq${idx + 1}`,
      stem_bn: cq.stem_bn,
      sub_questions: cq.subs,
      source_citation: { pdf_page: cq.page, quote_bn: cq.quote },
      ai_generated: true,
      reviewed: false,
      reviewed_by: null,
      model_version: "nctb-islam5-2027-v1",
      prompt_version: "v1.0.0",
      content_hash: islamHash(`2027v1${id}cq${idx + 1}`),
    })),
    visuals: u.visuals,
  };
}

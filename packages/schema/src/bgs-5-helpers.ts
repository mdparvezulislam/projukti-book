import type { ChapterBundle, VisualSpec } from "./index.js";

export const bgsHash = (seed: string) =>
  `sha256:${seed.toLowerCase().replace(/[^0-9a-f]/g, "").padEnd(64, "0").slice(0, 64)}`;

export const VIS_HERITAGE: VisualSpec = {
  id: "bgs5-vis-heritage",
  kind: "svg-bgs-heritage-map",
  title_bn: "বাংলাদেশের ঐতিহাসিক স্থান ও নিদর্শন এক্সপ্লোরার",
  description_bn: "মহাস্থানগড়, উয়ারী-বটেশ্বর, পাহাড়পুর, ময়নামতি, পানামনগর ও লালবাগ কেল্লা একসাথে দেখো।",
  pdf_page: 70,
};

export const VIS_ORGS: VisualSpec = {
  id: "bgs5-vis-orgs",
  kind: "svg-bgs-orgs-explorer",
  title_bn: "সার্ক · ওআইসি · জাতিসংঘ তুলনা ল্যাব",
  description_bn: "সদর দপ্তর, সদস্য দেশ ও মূল লক্ষ্য ট্যাপ করে শিখো।",
  pdf_page: 101,
};

export const VIS_BUDGET: VisualSpec = {
  id: "bgs5-vis-budget",
  kind: "svg-bgs-budget-lab",
  title_bn: "আমার ব্যক্তিগত বাজেট ও সঞ্চয় ক্যালকুলেটর",
  description_bn: "আয়-ব্যয় পরিবর্তন করে কীভাবে সঞ্চয় করতে হয় তা সরাসরি দেখো।",
  pdf_page: 157,
};

export const VIS_CLIMATE: VisualSpec = {
  id: "bgs5-vis-climate",
  kind: "svg-greenhouse-lab",
  title_bn: "গ্রিনহাউস প্রভাব ও জলবায়ু পরিবর্তন",
  description_bn: "জীবাশ্ম জ্বালানি ও কার্বন ডাইঅক্সাইড বাড়লে কীভাবে তাপমাত্রা ও সমুদ্রপৃষ্ঠের উচ্চতা বাড়ে দেখো।",
  pdf_page: 7,
};

export const VIS_MARTYRS: VisualSpec = {
  id: "bgs5-vis-martyrs",
  kind: "svg-bangla-martyrs-timeline",
  title_bn: "বাংলার মুক্তি ও সংগ্রামের ধারাবাহিক সময়রেখা",
  description_bn: "১৯৫২, ১৯৬৯, ১৯৭১, ১৯৯০ ও ২০২৪ সালের ইতিহাস দেখো।",
  pdf_page: 51,
};

export const VIS_LANDFORMS: VisualSpec = {
  id: "bgs5-vis-landforms",
  kind: "svg-landforms",
  title_bn: "বাংলাদেশের বনভূমি, নদী ও প্রাকৃতিক পর্যটন",
  description_bn: "চিরসবুজ, পাতাঝরা, ম্যানগ্রোভ ও জলাবন তুলনা করে শিখো।",
  pdf_page: 136,
};

export const VIS_POLLUTION: VisualSpec = {
  id: "bgs5-vis-disaster",
  kind: "svg-pollution-shield",
  title_bn: "জরুরি পরিস্থিতি ও পরিবেশ সুরক্ষা",
  description_bn: "জলোচ্ছ্বাস ও বজ্রপাতের সময় করণীয় অনুশীলন করো।",
  pdf_page: 163,
};

export const VIS_DIVERSITY: VisualSpec = {
  id: "bgs5-vis-diversity",
  kind: "bangla-diversity-explorer",
  title_bn: "বাংলাদেশের ক্ষুদ্র নৃ-গোষ্ঠী ও সাংস্কৃতিক বৈচিত্র্য",
  description_bn: "গারো, খাসি, ওঁরাও, ম্রো ও সাঁওতালদের ভাষা, পোশাক ও উৎসব জানো।",
  communities: [
    { id: "garo", name_bn: "গারো", region_bn: "ময়মনসিংহ, নেত্রকোনা, শেরপুর, টাঙ্গাইল, সিলেট", language_bn: "আচিক / গারো", festival_bn: "ওয়ানগালা (সালজং)", attire_bn: "দকবান্দা ও দকসারি", pdf_page: 24 },
    { id: "khasi", name_bn: "খাসি", region_bn: "সিলেট বিভাগ (গ্রাম: পুঞ্জি)", language_bn: "খাসি (মনখেমে)", festival_bn: "খাসি সেং কুটস্নেম", attire_bn: "কাজিম পিন ও ফুংগ মারুং", pdf_page: 26 },
    { id: "oraon", name_bn: "ওঁরাও", region_bn: "রাজশাহী, রংপুর ও দিনাজপুর", language_bn: "কুরুখ ও সাদরি", festival_bn: "কারাম (ভাদ্র মাস)", attire_bn: "শাড়ি-ব্লাউজ ও ধুতি-লুঙ্গি", pdf_page: 28 },
    { id: "mro", name_bn: "ম্রো", region_bn: "বান্দরবান জেলা", language_bn: "ম্রো (লিখিত রূপসহ)", festival_bn: "চাংক্রান (থোরাই/ক্রামা)", attire_bn: "ওয়াংক্লাই ও দংকের", pdf_page: 30 },
    { id: "santal", name_bn: "সাঁওতাল", region_bn: "দিনাজপুর, রাজশাহী, নওগাঁ, চাঁপাইনবাবগঞ্জ, নাটোর, রংপুর, বগুড়া", language_bn: "সাঁওতালি", festival_bn: "সোহরাই (পৌষ মাস)", attire_bn: "পানচি ও পাড়হাট", pdf_page: 32 },
  ],
  pdf_page: 24,
};

export interface BgsChapterInput {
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

export function buildBgsChapter(u: BgsChapterInput): ChapterBundle {
  const id = `bgs5-ch${String(u.num).padStart(2, "0")}`;
  return {
    schema_version: "1.0.0",
    book_id: "nctb-bgs-5-2026",
    edition_year: 2027,
    chapter_id: id,
    chapter_number: u.num,
    title_bn: u.title_bn,
    title_en: u.title_en,
    subject_bn: "বাংলাদেশ ও বিশ্বপরিচয়",
    class_label_bn: "পঞ্চম শ্রেণি",
    pdf_url: "",
    pdf_page_count: 170,
    is_private: false,
    content_hash: bgsHash(`2027bgs5v2ch${String(u.num).padStart(2, "0")}full`),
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
      model_version: "nctb-bgs5-2027-v2",
      prompt_version: "v2.0.0",
      content_hash: bgsHash(`2027v2${id}m${idx + 1}`),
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
      model_version: "nctb-bgs5-2027-v2",
      prompt_version: "v2.0.0",
      content_hash: bgsHash(`2027v2${id}cq${idx + 1}`),
    })),
    visuals: u.visuals,
  };
}

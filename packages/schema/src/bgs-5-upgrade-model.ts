import type { ChapterBundle, ComparisonTable, FillBlankGroup } from "./index.js";
import { bgsHash } from "./bgs-5-helpers.js";

export type BgsUpgradeMcq = {
  q: string;
  opts: [string, string, string, string];
  ans: number;
  expBn: string;
  page: number;
  quote: string;
  diff?: "easy" | "medium" | "hard";
};

export type BgsUpgradeCq = {
  stem: string;
  subs: { label: "ক" | "খ" | "গ" | "ঘ"; marks: number; prompt: string; answer: string }[];
  page: number;
  quote: string;
};

export interface BgsUpgrade {
  summary_sections?: { heading_bn: string; pdf_page: number; points_bn: string[] }[];
  vocab?: [string, string, number, string?][];
  comparisons?: ComparisonTable[];
  fill_blanks?: {
    id: string;
    title_bn: string;
    word_bank: string[];
    items: [string, string, number][];
    pdf_page: number;
  }[];
  mcqs?: BgsUpgradeMcq[];
  short_questions?: { q: string; a: string; marks?: number; page: number }[];
  broad_questions?: {
    prompt_bn: string;
    intro_bn: string;
    points_bn: string[];
    conclusion_bn: string;
    marks?: number;
    page: number;
  }[];
  cqs?: BgsUpgradeCq[];
}

export function applyBgsUpgrades(
  chapters: Record<string, ChapterBundle>,
  upgrades: Record<string, BgsUpgrade>
): Record<string, ChapterBundle> {
  const out: Record<string, ChapterBundle> = {};
  for (const [id, base] of Object.entries(chapters)) {
    const up = upgrades[id];
    if (!up) {
      out[id] = base;
      continue;
    }
    const extraVocab = (up.vocab ?? []).map(([word_bn, meaning_bn, pdf_page, example_bn], i) => ({
      id: `${id}-xv${i + 1}`,
      word_bn,
      meaning_bn,
      ...(example_bn ? { example_bn } : {}),
      pdf_page,
    }));
    const extraMcq = (up.mcqs ?? []).map((m, i) => ({
      id: `${id}-xm${i + 1}`,
      question: m.q,
      options: m.opts,
      answer_index: m.ans,
      explanation_bn: m.expBn,
      difficulty: m.diff ?? "medium",
      source_citation: { pdf_page: m.page, quote_bn: m.quote },
      ai_generated: true,
      reviewed: false,
      reviewed_by: null,
      model_version: "nctb-bgs5-2027-final-v3",
      prompt_version: "v3.0.0",
      content_hash: bgsHash(`2027v3${id}xm${i + 1}`),
    }));
    const extraShort = (up.short_questions ?? []).map((s, i) => ({
      id: `${id}-xs${i + 1}`,
      prompt_bn: s.q,
      answer_bn: s.a,
      marks: s.marks ?? 2,
      pdf_page: s.page,
    }));
    const extraBroad = (up.broad_questions ?? []).map((b, i) => ({
      id: `${id}-xb${i + 1}`,
      marks: b.marks ?? 5,
      prompt_bn: b.prompt_bn,
      intro_bn: b.intro_bn,
      points_bn: b.points_bn,
      conclusion_bn: b.conclusion_bn,
      pdf_page: b.page,
    }));
    const extraFill: FillBlankGroup[] = (up.fill_blanks ?? []).map((fb) => ({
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
    }));
    const extraCqs = (up.cqs ?? []).map((c, i) => ({
      id: `${id}-xcq${i + 1}`,
      stem_bn: c.stem,
      sub_questions: c.subs.map((s) => ({
        label: s.label,
        marks: s.marks,
        prompt_bn: s.prompt,
        answer_outline_bn: s.answer,
      })),
      source_citation: { pdf_page: c.page, quote_bn: c.quote },
      ai_generated: true,
      reviewed: false,
      reviewed_by: null,
      model_version: "nctb-bgs5-2027-final-v3",
      prompt_version: "v3.0.0",
      content_hash: bgsHash(`2027v3${id}xcq${i + 1}`),
    }));
    out[id] = {
      ...base,
      summary_sections: [...base.summary_sections, ...(up.summary_sections ?? [])],
      vocab: [...(base.vocab ?? []), ...extraVocab],
      comparisons: [...(base.comparisons ?? []), ...(up.comparisons ?? [])],
      fill_blanks: [...(base.fill_blanks ?? []), ...extraFill],
      mcqs: [...base.mcqs, ...extraMcq],
      short_questions: [...(base.short_questions ?? []), ...extraShort],
      broad_questions: [...(base.broad_questions ?? []), ...extraBroad],
      cqs: [...base.cqs, ...extraCqs],
      content_hash: bgsHash(`2027bgs5-final-v3-${id}-complete`),
    };
  }
  return out;
}

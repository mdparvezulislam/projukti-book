import type { ChapterBundle, ComparisonTable, FillBlankGroup } from "./index.js";
import { engHash, mkCq, mkMcq, mkVocab } from "./english-5-helpers.js";

export type UpgradeMcq = {
  q: string;
  opts: [string, string, string, string];
  ans: number;
  expBn: string;
  page: number;
  quote: string;
  diff?: "easy" | "medium" | "hard";
};

export type UpgradeShort = { q: string; a: string; marks?: number; page: number };

export type UpgradeBroad = {
  prompt_bn: string;
  intro_bn: string;
  points_bn: string[];
  conclusion_bn: string;
  marks?: number;
  page: number;
};

export type UpgradeCq = {
  stem: string;
  subs: { label: "ক" | "খ" | "গ" | "ঘ"; marks: number; prompt: string; answer: string }[];
  page: number;
  quote: string;
};

export interface EnglishUpgrade {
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
  mcqs?: UpgradeMcq[];
  short_questions?: UpgradeShort[];
  broad_questions?: UpgradeBroad[];
  cqs?: UpgradeCq[];
}

export function applyEnglishUpgrades(
  chapters: Record<string, ChapterBundle>,
  upgrades: Record<string, EnglishUpgrade>
): Record<string, ChapterBundle> {
  const out: Record<string, ChapterBundle> = {};
  for (const [id, base] of Object.entries(chapters)) {
    const up = upgrades[id];
    if (!up) {
      out[id] = base;
      continue;
    }
    const extraVocab = mkVocab(`${id}-xv`, up.vocab ?? []);
    const extraMcq = (up.mcqs ?? []).map((m, i) =>
      mkMcq(`${id}-xm${i + 1}`, m.q, m.opts, m.ans, m.expBn, m.page, m.quote, m.diff ?? "medium")
    );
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
    const finalCqs = up.cqs
      ? up.cqs.map((c, i) =>
          mkCq(
            `${id}-cq${i + 1}`,
            c.stem,
            c.subs.map((s) => ({
              label: s.label,
              marks: s.marks,
              prompt_bn: s.prompt,
              answer_outline_bn: s.answer,
            })),
            c.page,
            c.quote
          )
        )
      : base.cqs;
    out[id] = {
      ...base,
      summary_sections: [...base.summary_sections, ...(up.summary_sections ?? [])],
      vocab: [...(base.vocab ?? []), ...extraVocab],
      comparisons: [...(base.comparisons ?? []), ...(up.comparisons ?? [])],
      fill_blanks: [...(base.fill_blanks ?? []), ...extraFill],
      mcqs: [...base.mcqs, ...extraMcq],
      short_questions: [...(base.short_questions ?? []), ...extraShort],
      broad_questions: [...(base.broad_questions ?? []), ...extraBroad],
      cqs: finalCqs,
      content_hash: engHash(`2027eng5-final-v3-${id}-complete`),
    };
  }
  return out;
}

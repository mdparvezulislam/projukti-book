import { z } from "zod";

export const CompressionProfileSchema = z.enum([
  "original",
  "balanced",
  "ultra-lite",
]);

export const ProvenanceSchema = z.object({
  ai_generated: z.boolean(),
  reviewed: z.boolean(),
  reviewed_by: z.string().nullable(),
  model_version: z.string().min(1),
  prompt_version: z.string().min(1),
  content_hash: z.string().regex(/^sha256:[0-9a-f]{64}$/),
});

export const SourceCitationSchema = z.object({
  pdf_page: z.number().int().positive(),
  quote_bn: z.string().min(1),
});

export const McqItemSchema = ProvenanceSchema.extend({
  id: z.string().min(1),
  question: z.string().min(1),
  options: z.array(z.string().min(1)).length(4),
  answer_index: z.number().int().min(0).max(3),
  explanation_bn: z.string().min(1),
  difficulty: z.enum(["easy", "medium", "hard"]).default("medium"),
  source_citation: SourceCitationSchema,
});

export const CqSubQuestionSchema = z.object({
  label: z.enum(["ক", "খ", "গ", "ঘ"]),
  marks: z.number().int().min(1).max(4),
  prompt_bn: z.string().min(1),
  answer_outline_bn: z.string().min(1),
});

export const CqItemSchema = ProvenanceSchema.extend({
  id: z.string().min(1),
  stem_bn: z.string().min(1),
  sub_questions: z.array(CqSubQuestionSchema).min(2).max(4),
  source_citation: SourceCitationSchema,
});

export const FormulaItemSchema = z.object({
  id: z.string().min(1),
  title_bn: z.string().min(1),
  latex: z.string().min(1),
  units_bn: z.string().min(1),
  notes_bn: z.string().min(1),
  pdf_page: z.number().int().positive(),
});

export const VocabItemSchema = z.object({
  id: z.string().min(1),
  word_bn: z.string().min(1),
  meaning_bn: z.string().min(1),
  example_bn: z.string().optional(),
  pdf_page: z.number().int().positive(),
});

export const MafsForceVectorSpecSchema = z.object({
  id: z.string().min(1),
  kind: z.literal("mafs-force-vectors"),
  title_bn: z.string().min(1),
  description_bn: z.string().min(1),
  defaults: z.object({
    mass_kg: z.number().positive().max(100),
    applied_force_n: z.number().min(0).max(200),
    friction_coeff: z.number().min(0).max(1),
    gravity: z.number().positive().max(25).default(9.8),
  }),
  pdf_page: z.number().int().positive(),
});

export const R3fProjectileSpecSchema = z.object({
  id: z.string().min(1),
  kind: z.literal("r3f-projectile-motion"),
  title_bn: z.string().min(1),
  description_bn: z.string().min(1),
  defaults: z.object({
    speed_mps: z.number().positive().max(60),
    angle_deg: z.number().min(5).max(85),
    gravity: z.number().positive().max(25).default(9.8),
    mass_kg: z.number().positive().max(50).default(2),
  }),
  pdf_page: z.number().int().positive(),
});

export const R3fSolarSystemSpecSchema = z.object({
  id: z.string().min(1),
  kind: z.literal("r3f-solar-orbit"),
  title_bn: z.string().min(1),
  description_bn: z.string().min(1),
  defaults: z.object({
    time_scale: z.number().positive().max(5).default(1),
    show_orbits: z.boolean().default(true),
  }),
  pdf_page: z.number().int().positive(),
});

export const BanglaDiversityExplorerSpecSchema = z.object({
  id: z.string().min(1),
  kind: z.literal("bangla-diversity-explorer"),
  title_bn: z.string().min(1),
  description_bn: z.string().min(1),
  communities: z.array(
    z.object({
      id: z.string().min(1),
      name_bn: z.string().min(1),
      region_bn: z.string().min(1),
      language_bn: z.string().min(1),
      festival_bn: z.string().min(1),
      attire_bn: z.string().min(1),
      pdf_page: z.number().int().positive(),
    })
  ),
  pdf_page: z.number().int().positive(),
});

export const SimpleScienceSvgSpecSchema = z.object({
  id: z.string().min(1),
  kind: z.enum([
    "svg-food-chain",
    "svg-water-cycle",
    "svg-food-pyramid",
    "svg-lever-balance",
    "svg-habitats",
    "svg-fraction-lab",
    "svg-geometry-lab",
    "svg-cell-division",
    "svg-chromosome-shape",
    "svg-energy-transform",
    "svg-earth-rotation",
    "svg-greenhouse-lab",
    "svg-landforms",
    "svg-pollution-shield",
    "svg-tech-timeline",
    "svg-bangla-martyrs-timeline",
    "svg-bangla-poster-studio",
    "svg-bangla-grammar-lab",
    "svg-bgs-heritage-map",
    "svg-bgs-orgs-explorer",
    "svg-bgs-budget-lab",
    "svg-math-lcm-hcf-lab",
    "svg-math-percent-avg-lab",
    "svg-math-pie-data-lab",
    "svg-math-arith-lab",
    "svg-math-decimal-lab",
    "svg-math-measure-3d-lab",
    "svg-eng-dialogue-lab",
    "svg-eng-vocab-match",
    "svg-eng-story-sequencer",
    "svg-islam-pillars-lab",
    "svg-islam-tajweed-lab",
    "svg-islam-harmony-lab",
    "svg-islam-bio-lab",
  ]),
  title_bn: z.string().min(1),
  description_bn: z.string().min(1),
  pdf_page: z.number().int().positive(),
});

export const R3fMatterStatesSpecSchema = z.object({
  id: z.string().min(1),
  kind: z.literal("r3f-matter-states"),
  title_bn: z.string().min(1),
  description_bn: z.string().min(1),
  pdf_page: z.number().int().positive(),
});

/**
 * Strictly declarative, JSON-driven visual specs.
 * Never execute AI-generated JavaScript or eval() strings.
 */
export const VisualSpecSchema = z.discriminatedUnion("kind", [
  MafsForceVectorSpecSchema,
  R3fProjectileSpecSchema,
  R3fSolarSystemSpecSchema,
  BanglaDiversityExplorerSpecSchema,
  SimpleScienceSvgSpecSchema.extend({ kind: z.literal("svg-food-chain") }),
  SimpleScienceSvgSpecSchema.extend({ kind: z.literal("svg-water-cycle") }),
  SimpleScienceSvgSpecSchema.extend({ kind: z.literal("svg-food-pyramid") }),
  SimpleScienceSvgSpecSchema.extend({ kind: z.literal("svg-lever-balance") }),
  SimpleScienceSvgSpecSchema.extend({ kind: z.literal("svg-habitats") }),
  SimpleScienceSvgSpecSchema.extend({ kind: z.literal("svg-fraction-lab") }),
  SimpleScienceSvgSpecSchema.extend({ kind: z.literal("svg-geometry-lab") }),
  SimpleScienceSvgSpecSchema.extend({ kind: z.literal("svg-cell-division") }),
  SimpleScienceSvgSpecSchema.extend({ kind: z.literal("svg-chromosome-shape") }),
  SimpleScienceSvgSpecSchema.extend({ kind: z.literal("svg-energy-transform") }),
  SimpleScienceSvgSpecSchema.extend({ kind: z.literal("svg-earth-rotation") }),
  SimpleScienceSvgSpecSchema.extend({ kind: z.literal("svg-greenhouse-lab") }),
  SimpleScienceSvgSpecSchema.extend({ kind: z.literal("svg-landforms") }),
  SimpleScienceSvgSpecSchema.extend({ kind: z.literal("svg-pollution-shield") }),
  SimpleScienceSvgSpecSchema.extend({ kind: z.literal("svg-tech-timeline") }),
  SimpleScienceSvgSpecSchema.extend({ kind: z.literal("svg-bangla-martyrs-timeline") }),
  SimpleScienceSvgSpecSchema.extend({ kind: z.literal("svg-bangla-poster-studio") }),
  SimpleScienceSvgSpecSchema.extend({ kind: z.literal("svg-bangla-grammar-lab") }),
  SimpleScienceSvgSpecSchema.extend({ kind: z.literal("svg-bgs-heritage-map") }),
  SimpleScienceSvgSpecSchema.extend({ kind: z.literal("svg-bgs-orgs-explorer") }),
  SimpleScienceSvgSpecSchema.extend({ kind: z.literal("svg-bgs-budget-lab") }),
  SimpleScienceSvgSpecSchema.extend({ kind: z.literal("svg-math-lcm-hcf-lab") }),
  SimpleScienceSvgSpecSchema.extend({ kind: z.literal("svg-math-percent-avg-lab") }),
  SimpleScienceSvgSpecSchema.extend({ kind: z.literal("svg-math-pie-data-lab") }),
  SimpleScienceSvgSpecSchema.extend({ kind: z.literal("svg-math-arith-lab") }),
  SimpleScienceSvgSpecSchema.extend({ kind: z.literal("svg-math-decimal-lab") }),
  SimpleScienceSvgSpecSchema.extend({ kind: z.literal("svg-math-measure-3d-lab") }),
  SimpleScienceSvgSpecSchema.extend({ kind: z.literal("svg-eng-dialogue-lab") }),
  SimpleScienceSvgSpecSchema.extend({ kind: z.literal("svg-eng-vocab-match") }),
  SimpleScienceSvgSpecSchema.extend({ kind: z.literal("svg-eng-story-sequencer") }),
  SimpleScienceSvgSpecSchema.extend({ kind: z.literal("svg-islam-pillars-lab") }),
  SimpleScienceSvgSpecSchema.extend({ kind: z.literal("svg-islam-tajweed-lab") }),
  SimpleScienceSvgSpecSchema.extend({ kind: z.literal("svg-islam-harmony-lab") }),
  SimpleScienceSvgSpecSchema.extend({ kind: z.literal("svg-islam-bio-lab") }),
  R3fMatterStatesSpecSchema,
]);

export const ComparisonTableSchema = z.object({
  id: z.string().min(1),
  title_bn: z.string().min(1),
  headers: z.array(z.string().min(1)).min(2).max(5),
  rows: z.array(z.array(z.string().min(1)).min(2).max(5)).min(1),
  pdf_page: z.number().int().positive(),
});

export const ShortQuestionSchema = z.object({
  id: z.string().min(1),
  prompt_bn: z.string().min(1),
  answer_bn: z.string().min(1),
  marks: z.number().int().min(1).max(4).optional(),
  pdf_page: z.number().int().positive(),
});

export const BroadQuestionSchema = z.object({
  id: z.string().min(1),
  marks: z.number().int().min(4).max(10).default(5),
  prompt_bn: z.string().min(1),
  intro_bn: z.string().min(1),
  points_bn: z.array(z.string().min(1)).min(3).max(8),
  conclusion_bn: z.string().min(1),
  pdf_page: z.number().int().positive(),
});

export const FillBlankGroupSchema = z.object({
  id: z.string().min(1),
  title_bn: z.string().min(1),
  word_bank: z.array(z.string().min(1)).min(2),
  items: z
    .array(
      z.object({
        id: z.string().min(1),
        prompt_bn: z.string().min(1),
        answer_bn: z.string().min(1),
        pdf_page: z.number().int().positive(),
      })
    )
    .min(1),
  pdf_page: z.number().int().positive(),
});

export const ChapterSummarySectionSchema = z.object({
  heading_bn: z.string().min(1),
  points_bn: z.array(z.string().min(1)).min(1),
  pdf_page: z.number().int().positive(),
});

export const ChapterBundleSchema = z.object({
  schema_version: z.literal("1.0.0"),
  book_id: z.string().min(1),
  edition_year: z.number().int().min(2020).max(2040),
  chapter_id: z.string().min(1),
  chapter_number: z.number().int().positive(),
  title_bn: z.string().min(1),
  title_en: z.string().min(1),
  subject_bn: z.string().min(1),
  class_label_bn: z.string().min(1),
  pdf_url: z.string(),
  pdf_page_count: z.number().int().positive(),
  is_private: z.boolean().default(false),
  content_hash: z.string().regex(/^sha256:[0-9a-f]{64}$/),
  summary_sections: z.array(ChapterSummarySectionSchema).min(1),
  formulas: z.array(FormulaItemSchema),
  vocab: z.array(VocabItemSchema).optional(),
  comparisons: z.array(ComparisonTableSchema).optional(),
  short_questions: z.array(ShortQuestionSchema).optional(),
  broad_questions: z.array(BroadQuestionSchema).optional(),
  fill_blanks: z.array(FillBlankGroupSchema).optional(),
  mcqs: z.array(McqItemSchema),
  cqs: z.array(CqItemSchema),
  visuals: z.array(VisualSpecSchema),
});

export const BookRecordSchema = z.object({
  id: z.string().min(1),
  title_bn: z.string().min(1),
  title_en: z.string().min(1),
  subject_bn: z.string().min(1),
  class_label_bn: z.string().min(1),
  edition_year: z.number().int().min(2020).max(2040),
  is_private: z.boolean(),
  visibility: z.enum(["public-nctb", "private-user"]),
  pdf_url: z.string(),
  source_drive_url: z.string().optional(),
  text_pack_url: z.string().optional(),
  pdf_status: z.enum(["ready", "quota-exceeded-attach-local"]).optional(),
  pdf_size_bytes: z.number().int().nonnegative(),
  pdf_page_count: z.number().int().positive(),
  compression_profile: CompressionProfileSchema,
  chapters: z.array(
    z.object({
      chapter_id: z.string().min(1),
      chapter_number: z.number().int().positive(),
      title_bn: z.string().min(1),
      page_start: z.number().int().positive(),
      page_end: z.number().int().positive(),
    })
  ),
});

export const CompressionAcceptanceSchema = z.object({
  not_larger_than_original: z.boolean(),
  page_count_preserved: z.boolean(),
  bookmarks_preserved: z.boolean(),
  links_preserved: z.boolean(),
  readable_at_100_pct: z.boolean(),
  used_original_fallback: z.boolean(),
  passed: z.boolean(),
});

export const CompressionProfileResultSchema = z.object({
  profile: CompressionProfileSchema,
  engine: z.string().min(1),
  output_bytes: z.number().int().nonnegative(),
  reduction_percent: z.number(),
  page_count: z.number().int().nonnegative(),
  bookmark_count: z.number().int().nonnegative(),
  link_count: z.number().int().nonnegative(),
  elapsed_ms: z.number().nonnegative(),
  output_path: z.string().optional(),
  acceptance: CompressionAcceptanceSchema,
});

export const PdfInspectionSchema = z.object({
  filename: z.string().min(1),
  size_bytes: z.number().int().nonnegative(),
  page_count: z.number().int().nonnegative(),
  bookmark_count: z.number().int().nonnegative(),
  link_count: z.number().int().nonnegative(),
  image_count: z.number().int().nonnegative(),
  estimated_kind: z.enum(["born-digital", "scanned", "hybrid"]),
  has_text_layer: z.boolean(),
  has_encrypted_flags: z.boolean(),
  min_image_dpi_estimate: z.number().nullable(),
  max_image_dpi_estimate: z.number().nullable(),
});

export const IssueReportSchema = z.object({
  book_id: z.string().min(1),
  chapter_id: z.string().min(1),
  item_id: z.string().min(1),
  item_type: z.enum(["mcq", "cq", "summary", "formula", "visual"]),
  reason: z.enum([
    "wrong-answer",
    "bad-citation",
    "bangla-typo",
    "formula-error",
    "other",
  ]),
  note: z.string().max(1000).default(""),
});

export type CompressionProfile = z.infer<typeof CompressionProfileSchema>;
export type Provenance = z.infer<typeof ProvenanceSchema>;
export type SourceCitation = z.infer<typeof SourceCitationSchema>;
export type McqItem = z.infer<typeof McqItemSchema>;
export type CqItem = z.infer<typeof CqItemSchema>;
export type FormulaItem = z.infer<typeof FormulaItemSchema>;
export type VocabItem = z.infer<typeof VocabItemSchema>;
export type ComparisonTable = z.infer<typeof ComparisonTableSchema>;
export type ShortQuestion = z.infer<typeof ShortQuestionSchema>;
export type BroadQuestion = z.infer<typeof BroadQuestionSchema>;
export type FillBlankGroup = z.infer<typeof FillBlankGroupSchema>;
export type VisualSpec = z.infer<typeof VisualSpecSchema>;
export type ChapterBundle = z.infer<typeof ChapterBundleSchema>;
export type BookRecord = z.infer<typeof BookRecordSchema>;
export type CompressionProfileResult = z.infer<
  typeof CompressionProfileResultSchema
>;
export type PdfInspection = z.infer<typeof PdfInspectionSchema>;
export type IssueReport = z.infer<typeof IssueReportSchema>;

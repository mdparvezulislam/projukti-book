import assert from "node:assert/strict";
import {
  BANGLA_5_BOOK,
  BANGLA_5_CURATED_CHAPTERS,
  BGS_5_BOOK,
  BGS_5_CHAPTERS,
  BIO_9_BOOK,
  BIO_9_CH03,
  BookRecordSchema,
  ChapterBundleSchema,
  ENGLISH_5_BOOK,
  ENGLISH_5_CHAPTERS,
  ISLAM_5_BOOK,
  ISLAM_5_CHAPTERS,
  MATH_5_BOOK,
  MATH_5_CHAPTERS,
  SAMPLE_BOOK,
  SAMPLE_CHAPTER,
  SCIENCE_5_BOOK,
  SCIENCE_5_CURATED_CHAPTERS,
} from "../dist/exports.js";

const parsedBook = BookRecordSchema.parse(SAMPLE_BOOK);
assert.equal(parsedBook.id, "nctb-phy-9-2026");

const parsedChapter = ChapterBundleSchema.parse(SAMPLE_CHAPTER);
assert.equal(parsedChapter.mcqs.length, 10);
assert.equal(parsedChapter.formulas.length, 6);
assert.equal(parsedChapter.visuals.length, 2);

const parsedBn5 = BookRecordSchema.parse(BANGLA_5_BOOK);
assert.equal(parsedBn5.id, "nctb-bangla-5-2026");
assert.equal(parsedBn5.edition_year, 2027);
assert.equal(parsedBn5.chapters.length, 23);
assert.equal(parsedBn5.chapters.find((c) => c.chapter_number === 16)?.title_bn, "স্মরণীয় যাঁরা বরণীয় যাঁরা");

const curatedEntries = Object.values(BANGLA_5_CURATED_CHAPTERS).map((c) => ChapterBundleSchema.parse(c));
assert.equal(curatedEntries.length, 23, "ALL 23 Bangla 5 chapters must be curated!");
for (const c of curatedEntries) {
  assert.equal(c.edition_year, 2027, `${c.chapter_id} must be 2027 edition!`);
  assert.ok(c.mcqs.length >= 7, `${c.chapter_id} must have >=7 MCQs (got ${c.mcqs.length})!`);
  assert.ok((c.vocab?.length ?? 0) >= 7, `${c.chapter_id} must have >=7 vocab flashcards (got ${c.vocab?.length})!`);
  assert.ok((c.broad_questions?.length ?? 0) >= 1, `${c.chapter_id} missing 5-mark broad_questions!`);
  assert.ok((c.short_questions?.length ?? 0) >= 4, `${c.chapter_id} must have >=4 short_questions (got ${c.short_questions?.length})!`);
  assert.ok((c.fill_blanks?.length ?? 0) >= 1, `${c.chapter_id} missing fill_blanks!`);
  assert.ok((c.comparisons?.length ?? 0) >= 1, `${c.chapter_id} missing comparisons!`);
  assert.ok(c.cqs.length >= 1, `${c.chapter_id} missing CQ!`);
  for (const cq of c.cqs) {
    for (const sq of cq.sub_questions) {
      if (sq.marks === 1) assert.ok(sq.answer_outline_bn.length >= 25, `${c.chapter_id} CQ(${sq.label}) 1-mark too short (${sq.answer_outline_bn.length})`);
      if (sq.marks === 2) assert.ok(sq.answer_outline_bn.length >= 80, `${c.chapter_id} CQ(${sq.label}) 2-mark too short (${sq.answer_outline_bn.length})`);
      if (sq.marks === 3) assert.ok(sq.answer_outline_bn.length >= 160, `${c.chapter_id} CQ(${sq.label}) 3-mark too short (${sq.answer_outline_bn.length})`);
      if (sq.marks === 4) assert.ok(sq.answer_outline_bn.length >= 220, `${c.chapter_id} CQ(${sq.label}) 4-mark too short (${sq.answer_outline_bn.length})`);
    }
  }
  assert.ok(c.visuals.length >= 1, `${c.chapter_id} missing Bangla interactive visual!`);
}
const bn5Ch16 = curatedEntries.find((c) => c.chapter_id === "bn5-2026-ch16");
assert.equal(bn5Ch16?.title_bn, "স্মরণীয় যাঁরা বরণীয় যাঁরা");
assert.ok(bn5Ch16 && bn5Ch16.mcqs.length >= 8, "bn5 ch16 must have >=8 MCQs");
const totalBn5Mcqs = curatedEntries.reduce((acc, c) => acc + c.mcqs.length, 0);
const totalBn5Vocab = curatedEntries.reduce((acc, c) => acc + (c.vocab?.length ?? 0), 0);
const totalBn5Blanks = curatedEntries.reduce(
  (acc, c) => acc + (c.fill_blanks ?? []).reduce((s, g) => s + g.items.length, 0),
  0
);
const totalBn5Cqs = curatedEntries.reduce((acc, c) => acc + c.cqs.length, 0);
const totalBn5Broad = curatedEntries.reduce((acc, c) => acc + (c.broad_questions?.length ?? 0), 0);
const totalBn5Short = curatedEntries.reduce((acc, c) => acc + (c.short_questions?.length ?? 0), 0);

const parsedSci5 = BookRecordSchema.parse(SCIENCE_5_BOOK);
assert.equal(parsedSci5.chapters.length, 13);
const sci5Entries = Object.values(SCIENCE_5_CURATED_CHAPTERS).map((c) => ChapterBundleSchema.parse(c));
assert.equal(sci5Entries.length, 13);
const totalSci5Mcqs = sci5Entries.reduce((acc, c) => acc + c.mcqs.length, 0);
const totalSci5Cqs = sci5Entries.reduce((acc, c) => acc + c.cqs.length, 0);
const totalSci5Short = sci5Entries.reduce((acc, c) => acc + (c.short_questions?.length ?? 0), 0);
const totalSci5Broad = sci5Entries.reduce((acc, c) => acc + (c.broad_questions?.length ?? 0), 0);
const totalSci5Cmp = sci5Entries.reduce((acc, c) => acc + (c.comparisons?.length ?? 0), 0);
const totalSci5Vocab = sci5Entries.reduce((acc, c) => acc + (c.vocab?.length ?? 0), 0);
const totalSci5Blanks = sci5Entries.reduce(
  (acc, c) => acc + (c.fill_blanks ?? []).reduce((s, g) => s + g.items.length, 0),
  0
);
for (const c of sci5Entries) {
  assert.ok((c.broad_questions?.length ?? 0) >= 2, `${c.chapter_id} must have >=2 5-mark broad_questions!`);
  assert.ok((c.short_questions?.length ?? 0) >= 2, `${c.chapter_id} must have >=2 short_questions!`);
  assert.ok((c.vocab?.length ?? 0) >= 10, `${c.chapter_id} must have >=10 flashcards!`);
  assert.ok(c.mcqs.length >= 5, `${c.chapter_id} must have >=5 MCQs!`);
  assert.ok(c.visuals.length >= 1, `${c.chapter_id} missing interactive visual!`);
}
const sci5Ch1 = sci5Entries.find((c) => c.chapter_id === "sci5-2026-ch01");
assert.ok(sci5Ch1 && sci5Ch1.mcqs.length >= 12, "sci5 ch01 must have >=12 MCQs");
assert.ok(sci5Ch1 && (sci5Ch1.vocab?.length ?? 0) >= 14, "sci5 ch01 must have >=14 flashcards");
assert.ok(sci5Ch1 && (sci5Ch1.fill_blanks?.length ?? 0) >= 1, "sci5 ch01 must have fill_blanks");
assert.ok(sci5Ch1 && (sci5Ch1.broad_questions?.length ?? 0) >= 4, "sci5 ch01 must have >=4 5-mark broad questions");
const sci5Ch2 = sci5Entries.find((c) => c.chapter_id === "sci5-2026-ch02");
assert.ok(sci5Ch2 && sci5Ch2.mcqs.length >= 12, "sci5 ch02 must have >=12 MCQs");
assert.ok(sci5Ch2 && (sci5Ch2.vocab?.length ?? 0) >= 14, "sci5 ch02 must have >=14 flashcards");
assert.ok(sci5Ch2 && (sci5Ch2.fill_blanks?.length ?? 0) >= 1, "sci5 ch02 must have fill_blanks");
assert.ok(sci5Ch2 && (sci5Ch2.broad_questions?.length ?? 0) >= 3, "sci5 ch02 must have >=3 5-mark broad questions");

const parsedMath5 = BookRecordSchema.parse(MATH_5_BOOK);
assert.equal(parsedMath5.edition_year, 2027);
assert.equal(parsedMath5.chapters.length, 10);
const math5Entries = Object.values(MATH_5_CHAPTERS).map((c) => ChapterBundleSchema.parse(c));
assert.equal(math5Entries.length, 10, "ALL 10 Math 5 (2027) chapters must be curated!");
for (const c of math5Entries) {
  assert.equal(c.edition_year, 2027, `${c.chapter_id} must be 2027 edition!`);
  assert.ok(c.formulas.length >= 3, `${c.chapter_id} must have >=3 KaTeX formulas (got ${c.formulas.length})!`);
  assert.ok(c.mcqs.length >= 7, `${c.chapter_id} must have >=7 MCQs (got ${c.mcqs.length})!`);
  assert.ok((c.vocab?.length ?? 0) >= 6, `${c.chapter_id} must have >=6 vocab flashcards (got ${c.vocab?.length})!`);
  assert.ok((c.broad_questions?.length ?? 0) >= 2, `${c.chapter_id} must have >=2 broad_questions (got ${c.broad_questions?.length})!`);
  assert.ok((c.short_questions?.length ?? 0) >= 4, `${c.chapter_id} must have >=4 short_questions (got ${c.short_questions?.length})!`);
  assert.ok((c.fill_blanks?.length ?? 0) >= 1, `${c.chapter_id} missing fill_blanks!`);
  assert.ok((c.comparisons?.length ?? 0) >= 1, `${c.chapter_id} missing comparisons!`);
  assert.ok(c.cqs.length >= 1, `${c.chapter_id} missing CQ!`);
  for (const cq of c.cqs) {
    for (const sq of cq.sub_questions) {
      if (sq.marks === 1) assert.ok(sq.answer_outline_bn.length >= 25, `${c.chapter_id} CQ(${sq.label}) 1-mark too short (${sq.answer_outline_bn.length})`);
      if (sq.marks === 2) assert.ok(sq.answer_outline_bn.length >= 80, `${c.chapter_id} CQ(${sq.label}) 2-mark too short (${sq.answer_outline_bn.length})`);
      if (sq.marks === 3) assert.ok(sq.answer_outline_bn.length >= 160, `${c.chapter_id} CQ(${sq.label}) 3-mark too short (${sq.answer_outline_bn.length})`);
      if (sq.marks === 4) assert.ok(sq.answer_outline_bn.length >= 220, `${c.chapter_id} CQ(${sq.label}) 4-mark too short (${sq.answer_outline_bn.length})`);
    }
  }
  assert.ok(c.visuals.length >= 1, `${c.chapter_id} missing interactive Math visual!`);
}
const totalMath5Mcqs = math5Entries.reduce((acc, c) => acc + c.mcqs.length, 0);
const totalMath5Formulas = math5Entries.reduce((acc, c) => acc + c.formulas.length, 0);
const totalMath5Vocab = math5Entries.reduce((acc, c) => acc + (c.vocab?.length ?? 0), 0);
const totalMath5Blanks = math5Entries.reduce(
  (acc, c) => acc + (c.fill_blanks ?? []).reduce((s, g) => s + g.items.length, 0),
  0
);
const totalMath5Short = math5Entries.reduce((acc, c) => acc + (c.short_questions?.length ?? 0), 0);
const totalMath5Broad = math5Entries.reduce((acc, c) => acc + (c.broad_questions?.length ?? 0), 0);
const totalMath5Cqs = math5Entries.reduce((acc, c) => acc + c.cqs.length, 0);

const parsedEng5 = BookRecordSchema.parse(ENGLISH_5_BOOK);
assert.equal(parsedEng5.edition_year, 2027);
assert.equal(parsedEng5.chapters.length, 20);
const eng5Entries = Object.values(ENGLISH_5_CHAPTERS).map((c) => ChapterBundleSchema.parse(c));
assert.equal(eng5Entries.length, 20, "ALL 20 English 5 (2027) units must be curated!");
for (const c of eng5Entries) {
  assert.equal(c.edition_year, 2027, `${c.chapter_id} must be 2027 edition!`);
  assert.ok(c.mcqs.length >= 7, `${c.chapter_id} must have >=7 MCQs (got ${c.mcqs.length})!`);
  assert.ok((c.vocab?.length ?? 0) >= 11, `${c.chapter_id} must have >=11 vocab flashcards (got ${c.vocab?.length})!`);
  assert.ok((c.broad_questions?.length ?? 0) >= 1, `${c.chapter_id} missing broad_questions!`);
  assert.ok((c.short_questions?.length ?? 0) >= 4, `${c.chapter_id} must have >=4 short_questions (got ${c.short_questions?.length})!`);
  assert.ok((c.fill_blanks?.length ?? 0) >= 1, `${c.chapter_id} missing fill_blanks!`);
  assert.ok((c.comparisons?.length ?? 0) >= 1, `${c.chapter_id} missing comparisons!`);
  assert.ok(c.cqs.length >= 1, `${c.chapter_id} missing passage-based CQ!`);
  for (const cq of c.cqs) {
    for (const sq of cq.sub_questions) {
      if (sq.marks === 1) assert.ok(sq.answer_outline_bn.length >= 25, `${c.chapter_id} CQ(${sq.label}) 1-mark too short (${sq.answer_outline_bn.length})`);
      if (sq.marks === 2) assert.ok(sq.answer_outline_bn.length >= 80, `${c.chapter_id} CQ(${sq.label}) 2-mark too short (${sq.answer_outline_bn.length})`);
      if (sq.marks === 3) assert.ok(sq.answer_outline_bn.length >= 160, `${c.chapter_id} CQ(${sq.label}) 3-mark too short (${sq.answer_outline_bn.length})`);
      if (sq.marks === 4) assert.ok(sq.answer_outline_bn.length >= 220, `${c.chapter_id} CQ(${sq.label}) 4-mark too short (${sq.answer_outline_bn.length})`);
    }
  }
  assert.ok(c.visuals.length >= 1, `${c.chapter_id} missing English interactive visual!`);
}
const totalEng5Mcqs = eng5Entries.reduce((acc, c) => acc + c.mcqs.length, 0);
const totalEng5Vocab = eng5Entries.reduce((acc, c) => acc + (c.vocab?.length ?? 0), 0);
const totalEng5Short = eng5Entries.reduce((acc, c) => acc + (c.short_questions?.length ?? 0), 0);
const totalEng5Broad = eng5Entries.reduce((acc, c) => acc + (c.broad_questions?.length ?? 0), 0);
const totalEng5Blanks = eng5Entries.reduce(
  (acc, c) => acc + (c.fill_blanks ?? []).reduce((s, g) => s + g.items.length, 0),
  0
);
const totalEng5Cqs = eng5Entries.reduce((acc, c) => acc + c.cqs.length, 0);

const parsedBgs5 = BookRecordSchema.parse(BGS_5_BOOK);
assert.equal(parsedBgs5.edition_year, 2027);
assert.equal(parsedBgs5.chapters.length, 16);
const bgs5Entries = Object.values(BGS_5_CHAPTERS).map((c) => ChapterBundleSchema.parse(c));
assert.equal(bgs5Entries.length, 16, "ALL 16 BGS 5 (2027) chapters must be curated!");
for (const c of bgs5Entries) {
  assert.equal(c.edition_year, 2027, `${c.chapter_id} must be 2027 edition!`);
  assert.ok(c.mcqs.length >= 7, `${c.chapter_id} must have >=7 MCQs (got ${c.mcqs.length})!`);
  assert.ok((c.vocab?.length ?? 0) >= 6, `${c.chapter_id} must have >=6 vocab flashcards (got ${c.vocab?.length})!`);
  assert.ok((c.broad_questions?.length ?? 0) >= 1, `${c.chapter_id} missing broad_questions!`);
  assert.ok((c.short_questions?.length ?? 0) >= 4, `${c.chapter_id} must have >=4 short_questions (got ${c.short_questions?.length})!`);
  assert.ok((c.fill_blanks?.length ?? 0) >= 1, `${c.chapter_id} missing fill_blanks!`);
  assert.ok((c.comparisons?.length ?? 0) >= 1, `${c.chapter_id} missing comparisons!`);
  assert.ok(c.cqs.length >= 1, `${c.chapter_id} missing CQ!`);
  for (const cq of c.cqs) {
    for (const sq of cq.sub_questions) {
      if (sq.marks === 1) assert.ok(sq.answer_outline_bn.length >= 25, `${c.chapter_id} CQ(${sq.label}) 1-mark too short (${sq.answer_outline_bn.length})`);
      if (sq.marks === 2) assert.ok(sq.answer_outline_bn.length >= 80, `${c.chapter_id} CQ(${sq.label}) 2-mark too short (${sq.answer_outline_bn.length})`);
      if (sq.marks === 3) assert.ok(sq.answer_outline_bn.length >= 160, `${c.chapter_id} CQ(${sq.label}) 3-mark too short (${sq.answer_outline_bn.length})`);
      if (sq.marks === 4) assert.ok(sq.answer_outline_bn.length >= 220, `${c.chapter_id} CQ(${sq.label}) 4-mark too short (${sq.answer_outline_bn.length})`);
    }
  }
  assert.ok(c.visuals.length >= 1, `${c.chapter_id} missing visual!`);
}
const totalBgs5Mcqs = bgs5Entries.reduce((acc, c) => acc + c.mcqs.length, 0);
const totalBgs5Vocab = bgs5Entries.reduce((acc, c) => acc + (c.vocab?.length ?? 0), 0);
const totalBgs5Blanks = bgs5Entries.reduce(
  (acc, c) => acc + (c.fill_blanks ?? []).reduce((s, g) => s + g.items.length, 0),
  0
);
const totalBgs5Short = bgs5Entries.reduce((acc, c) => acc + (c.short_questions?.length ?? 0), 0);
const totalBgs5Broad = bgs5Entries.reduce((acc, c) => acc + (c.broad_questions?.length ?? 0), 0);
const totalBgs5Cqs = bgs5Entries.reduce((acc, c) => acc + c.cqs.length, 0);

const parsedBio9 = BookRecordSchema.parse(BIO_9_BOOK);
assert.equal(parsedBio9.id, "nctb-bio-9-2026");
const parsedBio9Ch3 = ChapterBundleSchema.parse(BIO_9_CH03);
assert.equal(parsedBio9Ch3.mcqs.length, 10);
assert.equal(parsedBio9Ch3.comparisons?.length, 2);
assert.equal(parsedBio9Ch3.short_questions?.length, 6);

const parsedIslam5 = BookRecordSchema.parse(ISLAM_5_BOOK);
assert.equal(parsedIslam5.id, "nctb-islam-5-2026");
assert.equal(parsedIslam5.edition_year, 2027);
assert.equal(parsedIslam5.chapters.length, 5);
const islam5Entries = Object.values(ISLAM_5_CHAPTERS).map((c) => ChapterBundleSchema.parse(c));
assert.equal(islam5Entries.length, 5, "ALL 5 Islam 5 (2027) chapters must be curated!");
for (const c of islam5Entries) {
  assert.equal(c.edition_year, 2027, `${c.chapter_id} must be 2027 edition!`);
  assert.ok(c.mcqs.length >= 6, `${c.chapter_id} must have >=6 MCQs (got ${c.mcqs.length})!`);
  assert.ok((c.vocab?.length ?? 0) >= 6, `${c.chapter_id} must have >=6 vocab flashcards (got ${c.vocab?.length})!`);
  assert.ok((c.broad_questions?.length ?? 0) >= 4, `${c.chapter_id} must have >=4 broad_questions (got ${c.broad_questions?.length})!`);
  assert.ok((c.short_questions?.length ?? 0) >= 4, `${c.chapter_id} must have >=4 short_questions (got ${c.short_questions?.length})!`);
  assert.ok((c.fill_blanks?.length ?? 0) >= 1, `${c.chapter_id} missing fill_blanks!`);
  assert.ok((c.comparisons?.length ?? 0) >= 2, `${c.chapter_id} must have >=2 comparisons (matching + true/false)!`);
  assert.ok(c.cqs.length >= 1, `${c.chapter_id} missing CQ!`);
  for (const cq of c.cqs) {
    for (const sq of cq.sub_questions) {
      if (sq.marks === 1) assert.ok(sq.answer_outline_bn.length >= 25, `${c.chapter_id} CQ(${sq.label}) 1-mark too short (${sq.answer_outline_bn.length})`);
      if (sq.marks === 2) assert.ok(sq.answer_outline_bn.length >= 80, `${c.chapter_id} CQ(${sq.label}) 2-mark too short (${sq.answer_outline_bn.length})`);
      if (sq.marks === 3) assert.ok(sq.answer_outline_bn.length >= 160, `${c.chapter_id} CQ(${sq.label}) 3-mark too short (${sq.answer_outline_bn.length})`);
      if (sq.marks === 4) assert.ok(sq.answer_outline_bn.length >= 220, `${c.chapter_id} CQ(${sq.label}) 4-mark too short (${sq.answer_outline_bn.length})`);
    }
  }
  assert.ok(c.visuals.length >= 1, `${c.chapter_id} missing interactive Islam visual!`);
}
const islam5Ch1 = islam5Entries.find((c) => c.chapter_id === "is5-ch01");
assert.ok(islam5Ch1 && islam5Ch1.mcqs.length >= 12, "is5-ch01 must have >=12 MCQs");
assert.ok(islam5Ch1 && (islam5Ch1.broad_questions?.length ?? 0) >= 8, "is5-ch01 must have >=8 broad_questions");
const totalIslam5Mcqs = islam5Entries.reduce((acc, c) => acc + c.mcqs.length, 0);
const totalIslam5Vocab = islam5Entries.reduce((acc, c) => acc + (c.vocab?.length ?? 0), 0);
const totalIslam5Blanks = islam5Entries.reduce(
  (acc, c) => acc + (c.fill_blanks ?? []).reduce((s, g) => s + g.items.length, 0),
  0
);
const totalIslam5Short = islam5Entries.reduce((acc, c) => acc + (c.short_questions?.length ?? 0), 0);
const totalIslam5Broad = islam5Entries.reduce((acc, c) => acc + (c.broad_questions?.length ?? 0), 0);
const totalIslam5Cqs = islam5Entries.reduce((acc, c) => acc + c.cqs.length, 0);

for (const ch of [parsedChapter, parsedBio9Ch3, ...curatedEntries, ...sci5Entries, ...math5Entries, ...eng5Entries, ...bgs5Entries, ...islam5Entries]) {
  for (const mcq of ch.mcqs) {
    assert.ok(mcq.source_citation.pdf_page <= ch.pdf_page_count);
    assert.equal(mcq.ai_generated, true);
    assert.equal(mcq.reviewed, false);
  }
}

console.log(
  `schema test ok: ALL 13/13 Science 5 (2027) (${totalSci5Mcqs} mcqs, ${totalSci5Blanks} fill-blanks, ${totalSci5Short} short, ${totalSci5Broad} 5-mark, ${totalSci5Vocab} flashcards, ${totalSci5Cmp} cmp, ${totalSci5Cqs} cqs) | ALL 23/23 Bangla 5 (2027) (${totalBn5Mcqs} mcqs, ${totalBn5Vocab} vocab, ${totalBn5Blanks} fill-blanks, ${totalBn5Short} short, ${totalBn5Broad} 5-mark, ${totalBn5Cqs} cqs) | ALL 16/16 BGS 5 (2027) (${totalBgs5Mcqs} mcqs, ${totalBgs5Vocab} vocab, ${totalBgs5Blanks} fill-blanks, ${totalBgs5Short} short, ${totalBgs5Broad} 5-mark, ${totalBgs5Cqs} cqs) | ALL 10/10 Math 5 (2027) (${totalMath5Mcqs} mcqs, ${totalMath5Formulas} formulas, ${totalMath5Vocab} vocab, ${totalMath5Blanks} fill-blanks, ${totalMath5Short} short, ${totalMath5Broad} 5-mark, ${totalMath5Cqs} cqs) | ALL 20/20 English 5 (2027) (${totalEng5Mcqs} mcqs, ${totalEng5Vocab} vocab, ${totalEng5Short} short, ${totalEng5Broad} broad, ${totalEng5Blanks} fill-blanks, ${totalEng5Cqs} cqs) | ALL 5/5 Islam 5 (2027) (${totalIslam5Mcqs} mcqs, ${totalIslam5Vocab} vocab, ${totalIslam5Blanks} fill-blanks, ${totalIslam5Short} short, ${totalIslam5Broad} 5-mark, ${totalIslam5Cqs} cqs) | bio9ch3 + phy9`
);

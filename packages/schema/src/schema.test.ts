import assert from "node:assert/strict";
import { BookRecordSchema, ChapterBundleSchema } from "./index.ts";
import { SAMPLE_BOOK, SAMPLE_CHAPTER } from "./sample-chapter.ts";

const parsedBook = BookRecordSchema.parse(SAMPLE_BOOK);
assert.equal(parsedBook.id, "nctb-phy-9-2026");

const parsedChapter = ChapterBundleSchema.parse(SAMPLE_CHAPTER);
assert.equal(parsedChapter.mcqs.length, 10);
assert.equal(parsedChapter.formulas.length, 6);
assert.equal(parsedChapter.visuals.length, 2);

for (const mcq of parsedChapter.mcqs) {
  assert.ok(mcq.source_citation.pdf_page <= parsedChapter.pdf_page_count);
  assert.equal(mcq.ai_generated, true);
  assert.equal(mcq.reviewed, false);
}

console.log(
  `schema test ok: ${parsedChapter.mcqs.length} mcqs, ${parsedChapter.formulas.length} formulas, ${parsedChapter.visuals.length} visuals`
);

/**
 * Re-exports verified 2027 NCTB Class 5 textbooks (Math, English, BGS)
 * so existing imports across web, API, and tests stay stable.
 */
export { MATH_5_BOOK_2027 as MATH_5_BOOK, MATH_5_CHAPTERS_2027 as MATH_5_CHAPTERS } from "./math-5-2027.js";
export { ENGLISH_5_BOOK_2027 as ENGLISH_5_BOOK, ENGLISH_5_CHAPTERS_2027 as ENGLISH_5_CHAPTERS } from "./english-5-2027.js";
export { ISLAM_5_BOOK_2027 as ISLAM_5_BOOK, ISLAM_5_CHAPTERS_2027 as ISLAM_5_CHAPTERS } from "./islam-5-2027.js";
import type { ChapterBundle } from "./index.js";
import { BGS_5_CH01_04 } from "./bgs-5-ch01-04.js";
import { BGS_5_CH05_08 } from "./bgs-5-ch05-08.js";
import { BGS_5_CH09_12 } from "./bgs-5-ch09-12.js";
import { BGS_5_CH13_16 } from "./bgs-5-ch13-16.js";
export { BGS_5_BOOK_2027 as BGS_5_BOOK } from "./bgs-5-2027.js";

/** Modular, OCR-verified BGS chapters (chapter 1–16). */
export const BGS_5_CHAPTERS_2027: Record<string, ChapterBundle> = {
  ...BGS_5_CH01_04,
  ...BGS_5_CH05_08,
  ...BGS_5_CH09_12,
  ...BGS_5_CH13_16,
};
export { BGS_5_CHAPTERS_2027 as BGS_5_CHAPTERS };

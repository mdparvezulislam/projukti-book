import type { BookRecord, ChapterBundle } from "./index.js";
import { MATH_5_CH01_03 } from "./math-5-ch01-03.js";
import { MATH_5_CH04_06 } from "./math-5-ch04-06.js";
import { MATH_5_CH07_10 } from "./math-5-ch07-10.js";

/**
 * NCTB 2027 Class 5 — প্রাথমিক গণিত (Elementary Mathematics — শিক্ষাবর্ষ ২০২৭)
 * Verified 100% page-by-page against `data/source_pdfs/math-5-2027.pdf` (190 pages, PDF page = printed page + 7).
 * Modularized across math-5-ch01-03.ts, math-5-ch04-06.ts, and math-5-ch07-10.ts.
 */
export const MATH_5_BOOK_2027: BookRecord = {
  id: "nctb-math-5-2026",
  title_bn: "প্রাথমিক গণিত (পঞ্চম শ্রেণি — ২০২৭)",
  title_en: "Elementary Mathematics (Class 5, 2027 Edition)",
  subject_bn: "গণিত",
  class_label_bn: "পঞ্চম শ্রেণি",
  edition_year: 2027,
  is_private: false,
  visibility: "public-nctb",
  pdf_url: "",
  source_drive_url:
    "https://drive.google.com/file/d/1H4X4rFWz2gnNHBdPfBUcBw-E0tuHpLLR/view?usp=drive_link",
  pdf_status: "quota-exceeded-attach-local",
  pdf_size_bytes: 0,
  pdf_page_count: 190,
  compression_profile: "balanced",
  chapters: [
    { chapter_id: "m5-ch01", chapter_number: 1, title_bn: "গুণ ও ভাগ", page_start: 8, page_end: 23 },
    { chapter_id: "m5-ch02", chapter_number: 2, title_bn: "গাণিতিক বাক্য", page_start: 24, page_end: 37 },
    { chapter_id: "m5-ch03", chapter_number: 3, title_bn: "গুণিতক ও গুণনীয়ক", page_start: 38, page_end: 55 },
    { chapter_id: "m5-ch04", chapter_number: 4, title_bn: "সাধারণ ভগ্নাংশ", page_start: 56, page_end: 69 },
    { chapter_id: "m5-ch05", chapter_number: 5, title_bn: "দশমিক ভগ্নাংশ", page_start: 70, page_end: 97 },
    { chapter_id: "m5-ch06", chapter_number: 6, title_bn: "শতকরা", page_start: 98, page_end: 111 },
    { chapter_id: "m5-ch07", chapter_number: 7, title_bn: "গড়", page_start: 112, page_end: 121 },
    { chapter_id: "m5-ch08", chapter_number: 8, title_bn: "পরিমাপ", page_start: 122, page_end: 155 },
    { chapter_id: "m5-ch09", chapter_number: 9, title_bn: "জ্যামিতি", page_start: 156, page_end: 177 },
    { chapter_id: "m5-ch10", chapter_number: 10, title_bn: "উপাত্ত বিন্যস্তকরণ", page_start: 178, page_end: 190 },
  ],
};

export const MATH_5_CHAPTERS_2027: Record<string, ChapterBundle> = {
  ...MATH_5_CH01_03,
  ...MATH_5_CH04_06,
  ...MATH_5_CH07_10,
};

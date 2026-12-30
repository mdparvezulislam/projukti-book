import type { BookRecord, ChapterBundle } from "./index.js";
import { ISLAM_5_CH01_02 } from "./islam-5-ch01-02.js";
import { ISLAM_5_CH03_05 } from "./islam-5-ch03-05.js";

/**
 * NCTB 2027 Class 5 — ইসলাম শিক্ষা (Islam Education — শিক্ষাবর্ষ ২০২৭)
 * Verified 100% page-by-page against `data/source_pdfs/islam-5-2027.pdf` (86 pages, PDF page = printed page + 5).
 */
export const ISLAM_5_BOOK_2027: BookRecord = {
  id: "nctb-islam-5-2026",
  title_bn: "ইসলাম শিক্ষা (পঞ্চম শ্রেণি — ২০২৭)",
  title_en: "Islam Education (Class 5, 2027 Edition)",
  subject_bn: "ইসলাম শিক্ষা",
  class_label_bn: "পঞ্চম শ্রেণি",
  edition_year: 2027,
  is_private: false,
  visibility: "public-nctb",
  pdf_url: "",
  source_drive_url: "",
  pdf_status: "quota-exceeded-attach-local",
  pdf_size_bytes: 0,
  pdf_page_count: 86,
  compression_profile: "balanced",
  chapters: [
    { chapter_id: "is5-ch01", chapter_number: 1, title_bn: "আকাইদ ও ইবাদত", page_start: 6, page_end: 40 },
    { chapter_id: "is5-ch02", chapter_number: 2, title_bn: "নবি, রাসুল ও মহানবি (স.)-এর সাহাবিগণের জীবনচরিত", page_start: 41, page_end: 58 },
    { chapter_id: "is5-ch03", chapter_number: 3, title_bn: "নৈতিক ও মানবিক গুণাবলি অর্জন", page_start: 59, page_end: 70 },
    { chapter_id: "is5-ch04", chapter_number: 4, title_bn: "ধর্মীয় সম্প্রীতি", page_start: 71, page_end: 76 },
    { chapter_id: "is5-ch05", chapter_number: 5, title_bn: "জীবজগৎ ও প্রকৃতির প্রতি ভালোবাসা", page_start: 77, page_end: 85 },
  ],
};

export const ISLAM_5_CHAPTERS_2027: Record<string, ChapterBundle> = {
  ...ISLAM_5_CH01_02,
  ...ISLAM_5_CH03_05,
};

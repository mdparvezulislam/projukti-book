import type { BookRecord, ChapterBundle } from "./index.js";
import { BGS_5_CH01_04 } from "./bgs-5-ch01-04.js";
import { BGS_5_CH05_08 } from "./bgs-5-ch05-08.js";
import { BGS_5_CH09_12 } from "./bgs-5-ch09-12.js";
import { BGS_5_CH13_16 } from "./bgs-5-ch13-16.js";

/**
 * NCTB 2027 Class 5 — বাংলাদেশ ও বিশ্বপরিচয় (Bangladesh & Global Studies — শিক্ষাবর্ষ ২০২৭)
 * Verified 100% page-by-page against `data/source_pdfs/bgs-5-2027.pdf` (170 pages, PDF page = printed page + 5).
 * Modularized across bgs-5-ch01-04.ts, bgs-5-ch05-08.ts, bgs-5-ch09-12.ts, and bgs-5-ch13-16.ts.
 */
export const BGS_5_BOOK_2027: BookRecord = {
  id: "nctb-bgs-5-2026",
  title_bn: "বাংলাদেশ ও বিশ্বপরিচয় (পঞ্চম শ্রেণি — ২০২৭)",
  title_en: "Bangladesh & Global Studies (Class 5, 2027 Edition)",
  subject_bn: "সমাজ",
  class_label_bn: "পঞ্চম শ্রেণি",
  edition_year: 2027,
  is_private: false,
  visibility: "public-nctb",
  pdf_url: "",
  source_drive_url:
    "https://drive.google.com/file/d/1GHzZDKLvGcS6M-13XtcPZu2nOsnfkVwN/view?usp=drive_link",
  pdf_status: "quota-exceeded-attach-local",
  pdf_size_bytes: 0,
  pdf_page_count: 170,
  compression_profile: "balanced",
  chapters: [
    { chapter_id: "bgs5-ch01", chapter_number: 1, title_bn: "জলবায়ু পরিবর্তন", page_start: 6, page_end: 13 },
    { chapter_id: "bgs5-ch02", chapter_number: 2, title_bn: "আমরা মানুষ", page_start: 14, page_end: 23 },
    { chapter_id: "bgs5-ch03", chapter_number: 3, title_bn: "বাংলাদেশের ক্ষুদ্র নৃ-গোষ্ঠী", page_start: 24, page_end: 36 },
    { chapter_id: "bgs5-ch04", chapter_number: 4, title_bn: "স্মরণীয় বরণীয় নেতা", page_start: 37, page_end: 49 },
    { chapter_id: "bgs5-ch05", chapter_number: 5, title_bn: "আমাদের মুক্তিযুদ্ধ", page_start: 50, page_end: 69 },
    { chapter_id: "bgs5-ch06", chapter_number: 6, title_bn: "বাংলাদেশের ঐতিহাসিক স্থান ও নিদর্শন", page_start: 70, page_end: 85 },
    { chapter_id: "bgs5-ch07", chapter_number: 7, title_bn: "দক্ষিণ এশিয়ার সাংস্কৃতিক বৈচিত্র্য", page_start: 86, page_end: 95 },
    { chapter_id: "bgs5-ch08", chapter_number: 8, title_bn: "আঞ্চলিক ও আন্তর্জাতিক সংস্থা", page_start: 96, page_end: 102 },
    { chapter_id: "bgs5-ch09", chapter_number: 9, title_bn: "রাষ্ট্র এবং সমাজে আমার অধিকার ও কর্তব্য", page_start: 103, page_end: 118 },
    { chapter_id: "bgs5-ch10", chapter_number: 10, title_bn: "নৈতিক ও সামাজিক আচরণ", page_start: 119, page_end: 123 },
    { chapter_id: "bgs5-ch11", chapter_number: 11, title_bn: "বাংলাদেশের যোগাযোগ মানচিত্র", page_start: 124, page_end: 134 },
    { chapter_id: "bgs5-ch12", chapter_number: 12, title_bn: "বাংলাদেশের বনভূমি ও প্রাকৃতিক পর্যটন স্থান", page_start: 135, page_end: 141 },
    { chapter_id: "bgs5-ch13", chapter_number: 13, title_bn: "বাংলাদেশের প্রাকৃতিক সম্পদ", page_start: 142, page_end: 149 },
    { chapter_id: "bgs5-ch14", chapter_number: 14, title_bn: "বাংলাদেশের জনসংখ্যা ও জনসম্পদ", page_start: 150, page_end: 156 },
    { chapter_id: "bgs5-ch15", chapter_number: 15, title_bn: "ব্যক্তিগত বাজেট ও ব্যাংক", page_start: 157, page_end: 162 },
    { chapter_id: "bgs5-ch16", chapter_number: 16, title_bn: "জরুরি পরিস্থিতি", page_start: 163, page_end: 168 },
  ],
};

export const BGS_5_CHAPTERS_2027: Record<string, ChapterBundle> = {
  ...BGS_5_CH01_04,
  ...BGS_5_CH05_08,
  ...BGS_5_CH09_12,
  ...BGS_5_CH13_16,
};

import type { BookRecord, ChapterBundle } from "./index.js";
import { BANGLA_5_CH01_06 } from "./bangla-5-ch01-06.js";
import { BANGLA_5_CH07_12 } from "./bangla-5-ch07-12.js";
import { BANGLA_5_CH13_18 } from "./bangla-5-ch13-18.js";
import { BANGLA_5_CH19_23 } from "./bangla-5-ch19-23.js";

/**
 * NCTB 2027 Class 5 — আমার বাংলা বই (Amar Bangla Boi — শিক্ষাবর্ষ ২০২৭)
 * Zero-missing-content v2 verified page-by-page against `data/source_pdfs/bangla-5-2027.pdf`
 * (142 pages, PDF page = printed page + 9).
 */
export const BANGLA_5_BOOK: BookRecord = {
  id: "nctb-bangla-5-2026",
  title_bn: "আমার বাংলা বই (পঞ্চম শ্রেণি — ২০২৭)",
  title_en: "Amar Bangla Boi (Class 5, 2027 Edition)",
  subject_bn: "বাংলা",
  class_label_bn: "পঞ্চম শ্রেণি",
  edition_year: 2027,
  is_private: false,
  visibility: "public-nctb",
  pdf_url: "",
  source_drive_url:
    "https://drive.google.com/file/d/1tl5r94UF_9NeFC9poSv5Fdv3pTF_Qr_g/view?usp=drive_link",
  text_pack_url: "/books/nctb-bangla-5-2026-pages.json",
  pdf_status: "quota-exceeded-attach-local",
  pdf_size_bytes: 0,
  pdf_page_count: 142,
  compression_profile: "balanced",
  chapters: [
    { chapter_id: "bn5-2026-ch01", chapter_number: 1, title_bn: "বৈচিত্র্যময় বাংলাদেশ", page_start: 10, page_end: 14 },
    { chapter_id: "bn5-2026-ch02", chapter_number: 2, title_bn: "তিতুমীর", page_start: 15, page_end: 27 },
    { chapter_id: "bn5-2026-ch03", chapter_number: 3, title_bn: "দূরের পাল্লা", page_start: 28, page_end: 32 },
    { chapter_id: "bn5-2026-ch04", chapter_number: 4, title_bn: "পত্র লিখি", page_start: 33, page_end: 36 },
    { chapter_id: "bn5-2026-ch05", chapter_number: 5, title_bn: "ঠিক আছে", page_start: 37, page_end: 40 },
    { chapter_id: "bn5-2026-ch06", chapter_number: 6, title_bn: "সুখু আর দুখু", page_start: 41, page_end: 46 },
    { chapter_id: "bn5-2026-ch07", chapter_number: 7, title_bn: "সাইক্লোন", page_start: 47, page_end: 50 },
    { chapter_id: "bn5-2026-ch08", chapter_number: 8, title_bn: "রয়েল বেঙ্গল টাইগার", page_start: 51, page_end: 55 },
    { chapter_id: "bn5-2026-ch09", chapter_number: 9, title_bn: "টুকটুক ও চিকু", page_start: 56, page_end: 61 },
    { chapter_id: "bn5-2026-ch10", chapter_number: 10, title_bn: "রাখাল ছেলে", page_start: 62, page_end: 65 },
    { chapter_id: "bn5-2026-ch11", chapter_number: 11, title_bn: "কুটির শিল্প", page_start: 66, page_end: 71 },
    { chapter_id: "bn5-2026-ch12", chapter_number: 12, title_bn: "শিষ্যের সাধনা", page_start: 72, page_end: 77 },
    { chapter_id: "bn5-2026-ch13", chapter_number: 13, title_bn: "পাখির মতো", page_start: 78, page_end: 82 },
    { chapter_id: "bn5-2026-ch14", chapter_number: 14, title_bn: "কুপোকাত", page_start: 83, page_end: 92 },
    { chapter_id: "bn5-2026-ch15", chapter_number: 15, title_bn: "সংকল্প", page_start: 93, page_end: 98 },
    { chapter_id: "bn5-2026-ch16", chapter_number: 16, title_bn: "স্মরণীয় যাঁরা বরণীয় যাঁরা", page_start: 99, page_end: 106 },
    { chapter_id: "bn5-2026-ch17", chapter_number: 17, title_bn: "মাটির নিচে পুরানো নগর", page_start: 107, page_end: 110 },
    { chapter_id: "bn5-2026-ch18", chapter_number: 18, title_bn: "ইচ্ছামতী", page_start: 111, page_end: 115 },
    { chapter_id: "bn5-2026-ch19", chapter_number: 19, title_bn: "ভাষার খেলা", page_start: 116, page_end: 120 },
    { chapter_id: "bn5-2026-ch20", chapter_number: 20, title_bn: "শিক্ষাগুরুর মর্যাদা", page_start: 121, page_end: 127 },
    { chapter_id: "bn5-2026-ch21", chapter_number: 21, title_bn: "বিদায় হজের ভাষণ", page_start: 128, page_end: 132 },
    { chapter_id: "bn5-2026-ch22", chapter_number: 22, title_bn: "আমরা তোমাদের ভুলব না", page_start: 133, page_end: 138 },
    { chapter_id: "bn5-2026-ch23", chapter_number: 23, title_bn: "পোস্টার লিখি, প্ল্যাকার্ড লিখি", page_start: 139, page_end: 142 },
  ],
};

export const BANGLA_5_CH01: ChapterBundle = BANGLA_5_CH01_06["bn5-2026-ch01"]!;

export const BANGLA_5_CURATED_CHAPTERS: Record<string, ChapterBundle> = {
  ...BANGLA_5_CH01_06,
  ...BANGLA_5_CH07_12,
  ...BANGLA_5_CH13_18,
  ...BANGLA_5_CH19_23,
};

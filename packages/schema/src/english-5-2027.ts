import type { BookRecord, ChapterBundle } from "./index.js";
import { ENGLISH_5_U01_05 } from "./english-5-u01-05.js";
import { ENGLISH_5_U06_10 } from "./english-5-u06-10.js";
import { ENGLISH_5_U11_15 } from "./english-5-u11-15.js";
import { ENGLISH_5_U16_20 } from "./english-5-u16-20.js";
import { enrichEnglishChapters } from "./english-5-upgrade.js";

/**
 * NCTB 2027 Class 5 — English For Today (Bilingual English + বাংলা গাইড — শিক্ষাবর্ষ ২০২৭)
 * Zero-missing-content v2 verified page-by-page against `data/source_pdfs/english-5-2027.pdf`
 * (118 pages, PDF page = printed page + 6).
 */
export const ENGLISH_5_BOOK_2027: BookRecord = {
  id: "nctb-english-5-2026",
  title_bn: "English For Today — Class 5 (২০২৭, English + বাংলা পূর্ণ গাইড)",
  title_en: "English For Today (Class 5, 2027 Edition)",
  subject_bn: "English",
  class_label_bn: "পঞ্চম শ্রেণি",
  edition_year: 2027,
  is_private: false,
  visibility: "public-nctb",
  pdf_url: "",
  source_drive_url:
    "https://drive.google.com/file/d/1zMTa3Xo26hByw7UJdAubIJlMg-jEZLMX/view?usp=drive_link",
  pdf_status: "quota-exceeded-attach-local",
  pdf_size_bytes: 0,
  pdf_page_count: 118,
  compression_profile: "balanced",
  chapters: [
    { chapter_id: "en5-u01", chapter_number: 1, title_bn: "Unit 1: At the Library (গ্রন্থাগারে)", page_start: 7, page_end: 12 },
    { chapter_id: "en5-u02", chapter_number: 2, title_bn: "Unit 2: Our School Garden (আমাদের স্কুলের বাগান)", page_start: 13, page_end: 17 },
    { chapter_id: "en5-u03", chapter_number: 3, title_bn: "Unit 3: Be Quiet, Please (দয়া করে চুপ করো)", page_start: 18, page_end: 21 },
    { chapter_id: "en5-u04", chapter_number: 4, title_bn: "Unit 4: My Home District (আমার নিজ জেলা — কিশোরগঞ্জ)", page_start: 22, page_end: 29 },
    { chapter_id: "en5-u05", chapter_number: 5, title_bn: "Unit 5: Student Council (স্টুডেন্ট কাউন্সিল)", page_start: 30, page_end: 35 },
    { chapter_id: "en5-u06", chapter_number: 6, title_bn: "Unit 6: An Email from Indonesia (ইন্দোনেশিয়া থেকে ইমেইল)", page_start: 36, page_end: 40 },
    { chapter_id: "en5-u07", chapter_number: 7, title_bn: "Unit 7: The Sundarbans (সুন্দরবন)", page_start: 41, page_end: 44 },
    { chapter_id: "en5-u08", chapter_number: 8, title_bn: "Unit 8: A Field Trip to Remember (মনে রাখার মতো শিক্ষা সফর)", page_start: 45, page_end: 52 },
    { chapter_id: "en5-u09", chapter_number: 9, title_bn: "Unit 9: Get Ready to Listen (মনোযোগ দিয়ে শোনো)", page_start: 53, page_end: 57 },
    { chapter_id: "en5-u10", chapter_number: 10, title_bn: "Unit 10: Poem: The Swing (কবিতা: দোলনা)", page_start: 58, page_end: 59 },
    { chapter_id: "en5-u11", chapter_number: 11, title_bn: "Unit 11: Making Request (ভদ্র অনুরোধ ও দিকনির্দেশনা)", page_start: 60, page_end: 66 },
    { chapter_id: "en5-u12", chapter_number: 12, title_bn: "Unit 12: Eating Healthy Food (স্বাস্থ্যকর খাবার খাওয়া)", page_start: 67, page_end: 74 },
    { chapter_id: "en5-u13", chapter_number: 13, title_bn: "Unit 13: Quality Time Together (একসাথে সুন্দর সময় কাটানো)", page_start: 75, page_end: 79 },
    { chapter_id: "en5-u14", chapter_number: 14, title_bn: "Unit 14: The Champion Girl (চ্যাম্পিয়ন মেয়েটি)", page_start: 80, page_end: 84 },
    { chapter_id: "en5-u15", chapter_number: 15, title_bn: "Unit 15: Poem: The Secret Song (কবিতা: গোপন গান)", page_start: 85, page_end: 87 },
    { chapter_id: "en5-u16", chapter_number: 16, title_bn: "Unit 16: The Giving Tree (দানশীল গাছ)", page_start: 88, page_end: 96 },
    { chapter_id: "en5-u17", chapter_number: 17, title_bn: "Unit 17: The Air We Share (যে বাতাসে আমরা শ্বাস নিই)", page_start: 97, page_end: 102 },
    { chapter_id: "en5-u18", chapter_number: 18, title_bn: "Unit 18: Nakshi Kantha (নকশিকাঁথা)", page_start: 103, page_end: 105 },
    { chapter_id: "en5-u19", chapter_number: 19, title_bn: "Unit 19: The Wind and the Sun (বাতাস ও সূর্য)", page_start: 106, page_end: 111 },
    { chapter_id: "en5-u20", chapter_number: 20, title_bn: "Unit 20: Writing a Story (গল্প লেখা: তৃষ্ণার্ত কাক ও দয়ালু বালক)", page_start: 112, page_end: 118 },
  ],
};

const ENGLISH_5_BASE_CHAPTERS: Record<string, ChapterBundle> = {
  ...ENGLISH_5_U01_05,
  ...ENGLISH_5_U06_10,
  ...ENGLISH_5_U11_15,
  ...ENGLISH_5_U16_20,
};

/** Final enriched chapters: every book activity, extra exam questions and 3 full-mark CQs per unit. */
export const ENGLISH_5_CHAPTERS_2027: Record<string, ChapterBundle> =
  enrichEnglishChapters(ENGLISH_5_BASE_CHAPTERS);

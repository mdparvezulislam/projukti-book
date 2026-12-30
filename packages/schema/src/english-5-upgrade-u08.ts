import type { EnglishUpgrade } from "./english-5-upgrade-model.js";

/** Unit 8 final enrichment — timeline, forms, extra questions, and three full-mark CQs. */
export const ENGLISH_5_UPGRADE_U08: Record<string, EnglishUpgrade> = {
  "en5-u08": {
    "summary_sections": [
      {
        "heading_bn": "Book Activities 1.1, 2.2, 5.2: Picture Talk, Timeline and Departure Card (বই: p.39–46)",
        "pdf_page": 45,
        "points_bn": [
          "1.1 Picture-talk (p.39): i. The pictures show a museum, old photographs, freedom fighters' letters and weapons. ii. I have visited a museum once. iii. I feel excited and curious when I go on a trip. — ছবিগুলো জাদুঘর, পুরনো ছবি, মুক্তিযোদ্ধাদের চিঠি ও অস্ত্র দেখায়; ভ্রমণে গেলে আমি আনন্দিত ও কৌতূহলী হই।",
          "2.2 Timeline: started from school — **9:00 a.m.** | reached the museum — **10:00 a.m.** | started visiting galleries — **10:30 a.m.** | left the museum — **12:30 p.m.** | returned to school — **1:30 p.m.**",
          "5.2 Departure Card model: Name: **Rafiq Ahmed** | Sex: Male | Date of Birth: 15 March 2016 | Nationality: Bangladeshi | Passport No: **B01234567** | Date of Expiry: **31 December 2030** | Flight No: **BG037** | Date of Departure: 10 January 2027 | Address in Bangladesh: 21/2 Narinda Road, Wari, Dhaka | Purpose of Visit: Tourism. — প্রদত্ত তথ্যগুলো নির্ভুলভাবে বসিয়ে বাকি ঘর নিজের তথ্য দিয়ে পূরণ করতে হয়।",
          "বড় সংখ্যা/সময় লেখার নিয়ম: 12:00 midnight = 12:00 a.m.; 12:00 midday = 12:00 p.m.; 10:15 = quarter past ten; 10:30 = half past ten; 10:45 = quarter to eleven; 1:45 = quarter to two (or one forty-five)।"
        ]
      }
    ],
    "vocab": [
      [
        "documentary",
        "প্রামাণ্যচিত্র",
        46,
        "First, they watched a short documentary."
      ],
      [
        "gallery",
        "গ্যালারি / প্রদর্শনকক্ষ",
        47,
        "They started visiting different galleries."
      ],
      [
        "memorable",
        "স্মরণীয়",
        47,
        "It was really a memorable trip for them."
      ]
    ],
    "mcqs": [
      {
        "q": "How long did the bus journey from school to the museum take?",
        "opts": [
          "30 minutes",
          "One hour",
          "Two hours",
          "90 minutes"
        ],
        "ans": 1,
        "expBn": "সকাল ৯টায় স্কুল থেকে রওনা হয়ে সকাল ১০টায় জাদুঘরে পৌঁছায়; তাই যাত্রার সময় ১ ঘণ্টা।",
        "page": 46,
        "quote": "at 9:00 a.m. ... at 10:00 a.m.",
        "diff": "easy"
      },
      {
        "q": "At what time did the students start visiting the galleries?",
        "opts": [
          "9:00 a.m.",
          "10:00 a.m.",
          "10:30 a.m.",
          "12:30 p.m."
        ],
        "ans": 2,
        "expBn": "বইয়ে বলা আছে, ‘Around half past ten (10:30 a.m.), they started visiting different galleries.’",
        "page": 47,
        "quote": "half past ten (10:30 a.m.)",
        "diff": "easy"
      },
      {
        "q": "Who was the museum guide?",
        "opts": [
          "Mr. Khan",
          "Mr. Kamal",
          "Farhana's father",
          "Rabeya's brother"
        ],
        "ans": 1,
        "expBn": "শ্রেণিশিক্ষক ছিলেন মিস্টার খান; জাদুঘরের গাইড ছিলেন মিস্টার কামাল।",
        "page": 46,
        "quote": "the museum guide, Mr. Kamal",
        "diff": "easy"
      },
      {
        "q": "Which time is correct for 'quarter to eleven'?",
        "opts": [
          "10:15",
          "10:45",
          "11:15",
          "11:45"
        ],
        "ans": 1,
        "expBn": "১১টা বাজতে ১৫ মিনিট বাকি মানে ১০:৪৫; ইংরেজিতে quarter to eleven।",
        "page": 49,
        "quote": "10:45 — quarter to eleven",
        "diff": "medium"
      }
    ],
    "short_questions": [
      {
        "q": "Extra: How long did the students stay at the museum?",
        "a": "They reached the museum at 10:00 a.m. and left at 12:30 p.m. So they stayed there for two hours and thirty minutes. — তারা সকাল ১০টায় পৌঁছে দুপুর ১২:৩০টায় বেরিয়ে যায়; অর্থাৎ জাদুঘরে সাড়ে দুই ঘণ্টা ছিল।",
        "page": 47
      }
    ],
    "broad_questions": [
      {
        "prompt_bn": "Write a diary entry about a field trip you enjoyed, using a.m. and p.m. (5 marks).",
        "intro_bn": "Date: 03 June 2027 | Dear Diary, Today our class went on a memorable field trip to the Liberation War Museum in Agargaon, Dhaka.",
        "points_bn": [
          "1. We started from school by bus at 9:00 a.m. with our class teacher, Mr. Khan. — আমরা শ্রেণিশিক্ষক মি. খানের সাথে সকাল ৯টায় বাসে স্কুল থেকে রওনা দিই।",
          "2. We reached the museum at 10:00 a.m. A guide named Mr. Kamal welcomed us warmly. — সকাল ১০টায় জাদুঘরে পৌঁছে মি. কামাল নামের এক গাইড আমাদের আন্তরিক স্বাগত জানান।",
          "3. First, we watched a short documentary about the freedom fighters. Then, at 10:30 a.m., we visited the galleries. — প্রথমে মুক্তিযোদ্ধাদের নিয়ে একটি প্রামাণ্যচিত্র দেখি; এরপর সকাল ১০:৩০টায় গ্যালারি ঘুরি।",
          "4. We saw old photographs, handwritten letters, weapons and the personal belongings of the war heroes. — পুরনো ছবি, হাতে লেখা চিঠি, অস্ত্র ও যুদ্ধবীরদের ব্যক্তিগত জিনিসপত্র দেখি।",
          "5. We left the museum at 12:30 p.m. and returned to school at 1:30 p.m. — দুপুর ১২:৩০টায় জাদুঘর ছেড়ে দুপুর ১:৩০টায় স্কুলে ফিরি।"
        ],
        "conclusion_bn": "I shared my feelings with my family. It was truly an unforgettable day! — আমি পরিবারের সাথে অনুভূতি ভাগ করে নিই। দিনটি সত্যিই অবিস্মরণীয় ছিল!",
        "page": 50
      },
      {
        "prompt_bn": "Write the full text of Farhana's Registration Form for the museum trip (Activity 5.1) and explain why such a form is needed (5 marks).",
        "intro_bn": "A Field Trip to Museum — Registration Form. Name: Farhana Akhter | Class: Five | Section: A | Roll: 08.",
        "points_bn": [
          "1. **Emergency Contact No.:** +880 17XX-XXXXXX — in an emergency, the school can contact the student's guardian. — জরুরি অবস্থায় অভিভাবকের সাথে যোগাযোগের নম্বর।",
          "2. **Present Address:** House No. 21/2, Road No. Narinda Road, Ward No. 41, Post Office: Wari, Upazila/Thana: Sutrapur, District: Dhaka. — বর্তমান ঠিকানা সঠিকভাবে লেখা হয়।",
          "3. **Date and Signature:** 03 June 2027 — Farhana Akhter. — তারিখ ও শিক্ষার্থীর স্বাক্ষর থাকে।",
          "4. **Why needed:** The form gives the school the student's name, class, roll, contact and address so that parents can be informed in an emergency. — ফর্মে নাম, শ্রেণি, রোল, যোগাযোগ ও ঠিকানা থাকে; বিপদের সময় অভিভাবককে জানানো যায়।",
          "5. **Other information:** A passport-size photograph is attached to the form. — ফর্মে পাসপোর্ট সাইজের ছবি লাগানো থাকে।"
        ],
        "conclusion_bn": "Therefore, every student should fill in the form clearly and correctly before going on a trip. — তাই ভ্রমণে যাওয়ার আগে প্রত্যেক শিক্ষার্থীর উচিত ফর্মটি স্পষ্ট ও নির্ভুলভাবে পূরণ করা।",
        "page": 51
      }
    ],
    "cqs": [
      {
        "stem": "Read the extract: Farhana's class started from school by bus at 9:00 a.m. They reached the Liberation War Museum at 10:00 a.m. At 10:30 a.m., they started visiting the galleries. They left the museum at 12:30 p.m. and returned to school at 1:30 p.m.",
        "subs": [
          {
            "label": "ক",
            "marks": 1,
            "prompt": "When did the students reach the museum?",
            "answer": "The students reached the museum at **10:00 a.m.** — শিক্ষার্থীরা সকাল ১০টায় জাদুঘরে পৌঁছায়।"
          },
          {
            "label": "খ",
            "marks": 2,
            "prompt": "How long did the students stay at the museum?",
            "answer": "They reached the museum at 10:00 a.m. and left at 12:30 p.m. So they stayed there for **two hours and thirty minutes**.\nতারা সকাল ১০টা থেকে দুপুর ১২:৩০ পর্যন্ত জাদুঘরে ছিল—অর্থাৎ সাড়ে দুই ঘণ্টা।"
          },
          {
            "label": "গ",
            "marks": 3,
            "prompt": "What did the students see in the museum? Write three points.",
            "answer": "1. They saw old photographs of the Liberation War and handwritten letters of the freedom fighters.\n2. They saw the weapons used by the freedom fighters.\n3. They saw the personal belongings of the war heroes.\nএছাড়া তারা মুক্তিযোদ্ধাদের সাহস ও আত্মত্যাগের একটি প্রামাণ্যচিত্রও দেখেছিল।"
          },
          {
            "label": "ঘ",
            "marks": 4,
            "prompt": "Why was the field trip memorable for the students? Write four reasons.",
            "answer": "1. They travelled by bus with their friends and sang songs together, which was full of joy.\n2. The guide Mr. Kamal welcomed them warmly and showed them around the museum.\n3. They watched a documentary and saw real photographs, letters, weapons and belongings of freedom fighters.\n4. The trip taught them about patriotism and sacrifice, and they shared the experience with their families.\nবন্ধুদের সাথে আনন্দময় ভ্রমণ, জাদুঘরের বাস্তব নিদর্শন, মুক্তিযোদ্ধাদের ত্যাগের শিক্ষা—সব মিলিয়ে দিনটি স্মরণীয় হয়ে আছে।"
          }
        ],
        "page": 46,
        "quote": "9:00 a.m."
      },
      {
        "stem": "Read the extract: They reached the museum at 10:00 a.m. Around half past ten, they started visiting galleries. They left the museum at 12:30 p.m. and returned to school at 1:30 p.m. a.m. means from midnight to midday, and p.m. means from midday to midnight.",
        "subs": [
          {
            "label": "ক",
            "marks": 1,
            "prompt": "What does a.m. mean?",
            "answer": "**a.m.** means the time from 12:00 midnight to 11:59 midday. — a.m. রাত ১২টা থেকে দুপুর ১১:৫৯ পর্যন্ত সময় বোঝায়।"
          },
          {
            "label": "খ",
            "marks": 2,
            "prompt": "Write these times in words: 10:45 and 3:15.",
            "answer": "10:45 — **quarter to eleven** (১১টা বাজতে ১৫ মিনিট বাকি).\n3:15 — **quarter past three** (৩টা বেজে ১৫ মিনিট).\n15 minutes = a quarter of an hour; past = বাজে, to = বাকি।"
          },
          {
            "label": "গ",
            "marks": 3,
            "prompt": "Write these times with a.m. or p.m.: (i) 10:15 in the morning (ii) 8:45 at night (iii) 12:00 at midnight (iv) 1:45 at midnight.",
            "answer": "1. 10:15 in the morning → **10:15 a.m.**\n2. 8:45 at night → **8:45 p.m.**\n3. 12:00 at midnight → **12:00 a.m.**\n4. 1:45 at midnight → **1:45 a.m.**\nmidnight থেকে দুপুর ১২টা পর্যন্ত a.m.; দুপুর ১২টা থেকে রাত ১২টা পর্যন্ত p.m.।"
          },
          {
            "label": "ঘ",
            "marks": 4,
            "prompt": "Suppose you are Farhana. Write four sentences about your field trip using a.m. and p.m.",
            "answer": "1. Our school bus started at 9:00 a.m. for the Liberation War Museum.\n2. We reached the museum at 10:00 a.m. and a guide welcomed us.\n3. At 10:30 a.m., we began visiting the galleries and saw photographs, letters and weapons.\n4. We left the museum at 12:30 p.m. and returned to school at 1:30 p.m.\nআমি সকাল ৯টায় রওনা দিয়ে ১০টায় পৌঁছাই, ১০:৩০টায় গ্যালারি ঘুরি, ১২:৩০টায় বেরিয়ে ১:৩০টায় স্কুলে ফিরি।"
          }
        ],
        "page": 48,
        "quote": "half past ten"
      },
      {
        "stem": "Read the extract: Farhana filled out a registration form for the field trip. Her name is Farhana Akhter. She is in Class Five, Section A, Roll 08. Her emergency contact number and present address were also written on the form.",
        "subs": [
          {
            "label": "ক",
            "marks": 1,
            "prompt": "Which class and section is Farhana in?",
            "answer": "Farhana is in **Class Five, Section A**, and her roll number is 08. — ফারহানা পঞ্চম শ্রেণির ‘এ’ শাখার শিক্ষার্থী; তার রোল নম্বর ০৮।"
          },
          {
            "label": "খ",
            "marks": 2,
            "prompt": "Why is an emergency contact number written on the form?",
            "answer": "An emergency contact number is written so that the school can inform the student's parents or guardian quickly if there is an accident, illness or other emergency during the trip.\nভ্রমণে দুর্ঘটনা, অসুস্থতা বা অন্য জরুরি অবস্থা হলে অভিভাবককে দ্রুত জানানোর জন্য জরুরি যোগাযোগ নম্বর লেখা হয়।"
          },
          {
            "label": "গ",
            "marks": 3,
            "prompt": "What information should a field trip registration form contain? Write three points.",
            "answer": "1. **Personal information:** the student's name, class, section and roll number.\n2. **Contact and address:** emergency contact number and present address (house, road, ward, post office, upazila and district).\n3. **Date, photograph and signature:** the date of filling the form, a passport-size photo and the student's signature.\nফর্মে শিক্ষার্থীর পরিচয়, জরুরি যোগাযোগ ও ঠিকানা এবং তারিখ-ছবি-স্বাক্ষর থাকা উচিত।"
          },
          {
            "label": "ঘ",
            "marks": 4,
            "prompt": "Fill in four fields of a field trip registration form for yourself.",
            "answer": "1. **Name:** Nafisa Akhter | **Class:** Five | **Section:** A | **Roll:** 08.\n2. **Emergency Contact No.:** +880 17XX-XXXXXX.\n3. **Present Address:** House No. 12, Road No. 4, Wari, Sutrapur, Dhaka.\n4. **Date and Signature:** 03 June 2027 — Nafisa Akhter.\nনিজের সঠিক তথ্য স্পষ্ট ও নির্ভুলভাবে লিখলে ফর্ম পূরণে পূর্ণ নম্বর পাওয়া যায়।"
          }
        ],
        "page": 51,
        "quote": "Farhana Akhter"
      }
    ]
  }
};

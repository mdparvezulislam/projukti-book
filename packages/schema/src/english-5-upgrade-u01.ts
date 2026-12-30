import type { EnglishUpgrade } from "./english-5-upgrade-model.js";

/** Unit 1 final enrichment — book activities, extra exam questions, and three full-mark CQs. */
export const ENGLISH_5_UPGRADE_U01: Record<string, EnglishUpgrade> = {
  "en5-u01": {
    "summary_sections": [
      {
        "heading_bn": "Book Activities 1.1 & 4.1: Picture Talk, Speaking Practice (বই: p.1, p.6)",
        "pdf_page": 7,
        "points_bn": [
          "1.1 Picture-talk (p.1): a. Have you ever been to a library? — Yes, I have been to our school library. — তুমি কি কখনো লাইব্রেরিতে গিয়েছ? হ্যাঁ, আমাদের স্কুলের লাইব্রেরিতে গিয়েছি। b. What do you do in the library? — I read books quietly and borrow books with my library card. — আমি নীরবে বই পড়ি ও কার্ড দিয়ে বই ধার করি। c. What kind of books do you like? — I like storybooks, science fiction and biographies. — আমার গল্প, কল্পবিজ্ঞান ও জীবনীমূলক বই পছন্দ।",
          "4.1 Act out the dialogue in Activity 1.2 with proper stress and intonation. — ১.২-এর কথোপকথনটি সঠিক stress ও tone অনুসরণ করে অভিনয় করে পড়ো।",
          "Speaking checklist: (1) Say greetings such as Hello! and Hi! with a rising tone (↗). (2) Say statements and WH-questions with a falling tone (↘). (3) Stress the important words (recently, storybooks, science fiction, tomorrow) to make your meaning clear. (4) Pause at commas and question marks, and keep a friendly, polite voice.",
          "Borrowing tip: A library card is needed to borrow books. Rupa is new, so she is waiting for her card; she has not borrowed any book yet. — নতুন সদস্যকে আগে কার্ড বানাতে হয়; রূপার কার্ড এখনো হয়নি, তাই সে আজ কোনো বই ধার নেয়নি।"
        ]
      }
    ],
    "vocab": [
      [
        "wonderful",
        "চমৎকার / দারুণ",
        8,
        "That sounds wonderful!"
      ],
      [
        "card",
        "পরিচয়পত্র (এখানে লাইব্রেরি কার্ড)",
        8,
        "I'm waiting for my library card."
      ],
      [
        "kind",
        "ধরন / প্রকার",
        8,
        "What kind of books do you like?"
      ],
      [
        "hope",
        "আশা করা",
        8,
        "I hope to be here after school."
      ]
    ],
    "mcqs": [
      {
        "q": "What does Rupa love to read?",
        "opts": [
          "Biographies",
          "Storybooks",
          "Newspapers",
          "History books"
        ],
        "ans": 1,
        "expBn": "রূপা স্পষ্ট বলেছে, ‘I love to read storybooks.’ — আমি গল্পের বই পড়তে ভালোবাসি।",
        "page": 8,
        "quote": "I love to read storybooks.",
        "diff": "easy"
      },
      {
        "q": "Which shows the correct stressed syllable in 'biographies'?",
        "opts": [
          "BI-o-graph-ies",
          "bi-o-graph-IES",
          "bi-o-GRAPH-ies",
          "bi-o-graph-ies"
        ],
        "ans": 2,
        "expBn": "বইয়ের 3.1 অনুযায়ী স্ট্রেসযুক্ত রূপ bi-o-GRAPH-ies — GRAPH অংশটি জোরে উচ্চারণ করতে হয়।",
        "page": 9,
        "quote": "bi-o-GRAPH-ies",
        "diff": "medium"
      },
      {
        "q": "Which sentence ends with a FALLING tone (↘)?",
        "opts": [
          "Are you new here?",
          "Hello!",
          "What kind of books do you like to read?",
          "Will you come to the library tomorrow?"
        ],
        "ans": 2,
        "expBn": "What দিয়ে শুরু হওয়া WH-question-এর শেষে সুর নিচে নামে (↘); বাকি তিনটি greetings বা yes/no প্রশ্ন, তাই সুর ওঠে (↗)।",
        "page": 11,
        "quote": "What kind of books do you like to read?",
        "diff": "medium"
      },
      {
        "q": "Which word from the dialogue means 'to take a book for some time and return it later'?",
        "opts": [
          "borrow",
          "enjoy",
          "introduce",
          "find"
        ],
        "ans": 0,
        "expBn": "borrow অর্থ ধার নেওয়া — পরে ফেরত দেওয়ার শর্তে কারো কাছ থেকে নেওয়া।",
        "page": 8,
        "quote": "Have you borrowed any books today?",
        "diff": "easy"
      }
    ],
    "short_questions": [
      {
        "q": "Extra: What will Rina, Rupa and Omar do after school tomorrow?",
        "a": "They will meet at the public library after school tomorrow. Rupa hopes to come there after school, and Rina says, 'See you tomorrow.' — তারা আগামীকাল স্কুলের পর লাইব্রেরিতে দেখা করবে।",
        "page": 8
      }
    ],
    "broad_questions": [
      {
        "prompt_bn": "Write a paragraph on 'The Importance of Reading Books' in five complete sentences with Bangla meaning (5 marks).",
        "intro_bn": "Reading books is one of the best habits a student can build. — বই পড়া শিক্ষার্থীর সবচেয়ে ভালো অভ্যাসগুলোর একটি।",
        "points_bn": [
          "1. Books give us knowledge about the world, history, science and different cultures. — বই আমাদের পৃথিবী, ইতিহাস, বিজ্ঞান ও বিভিন্ন সংস্কৃতি সম্পর্কে জ্ঞান দেয়।",
          "2. Reading storybooks and science fiction develops our imagination and creativity. — গল্প ও কল্পবিজ্ঞান পড়লে আমাদের কল্পনা ও সৃজনশীলতা বাড়ে।",
          "3. Biographies of famous people teach us hard work, honesty and patience. — বিখ্যাত ব্যক্তিদের জীবনী পরিশ্রম, সততা ও ধৈর্য শেখায়।",
          "4. Regular reading improves our vocabulary, spelling and sentence-making skills. — নিয়মিত পড়লে শব্দভান্ডার, বানান ও বাক্য গঠন উন্নত হয়।",
          "5. A library is a quiet place where we can read and borrow books with a library card. — লাইব্রেরি এমন শান্ত জায়গা যেখানে কার্ড দিয়ে বই পড়া ও ধার নেওয়া যায়।"
        ],
        "conclusion_bn": "Therefore, every student should read a good book every day and use the library regularly. — তাই প্রতিটি শিক্ষার্থীর উচিত প্রতিদিন একটি ভালো বই পড়া এবং নিয়মিত লাইব্রেরি ব্যবহার করা।",
        "page": 8
      }
    ],
    "cqs": [
      {
        "stem": "Read the extract: Rina and Omar met a new girl, Rupa, at the public library. Rupa's family has recently moved to the neighbourhood. She loves storybooks and science fiction, but she could not borrow any book because she was waiting for her library card.",
        "subs": [
          {
            "label": "ক",
            "marks": 1,
            "prompt": "Who is Rupa?",
            "answer": "Rupa is a new girl in the neighbourhood. She has come to the public library to read books, and she is waiting for her library card. — রূপা পাড়ার নতুন মেয়ে; সে লাইব্রেরিতে বই পড়তে এসেছে এবং লাইব্রেরি কার্ডের অপেক্ষায় আছে।"
          },
          {
            "label": "খ",
            "marks": 2,
            "prompt": "Why could Rupa not borrow any book that day? What kinds of books does she love?",
            "answer": "Rupa could not borrow any book because she was waiting for her library card. She loves to read storybooks and is also fond of science fiction.\nরূপা কার্ডের অভাবে সেদিন বই ধার নিতে পারেনি। তার প্রিয় বই হলো গল্পের বই ও কল্পবিজ্ঞান।"
          },
          {
            "label": "গ",
            "marks": 3,
            "prompt": "Write three reasons why a library is important for students.",
            "answer": "A library is important for students for three main reasons:\n1. **Reading habit:** It gives a quiet and peaceful place to read every day, so students develop a strong reading habit.\n2. **Many kinds of books:** Students can find storybooks, science fiction, biographies and reference books in one place and borrow them with a library card.\n3. **Knowledge and language:** Reading different books improves vocabulary, imagination, spelling and exam preparation.\nলাইব্রেরি শান্ত পরিবেশে পড়ার অভ্যাস গড়ে, নানা রকম বই পাওয়ার সুযোগ দেয় এবং জ্ঞান ও ভাষা সমৃদ্ধ করে।"
          },
          {
            "label": "ঘ",
            "marks": 4,
            "prompt": "Write four sentences from the dialogue and mark whether the voice rises (↗) or falls (↘) at the end. Explain why.",
            "answer": "1. **Are you new here? (↗)** — It is a yes/no question, so the voice rises at the end.\n2. **Hello! (↗)** — It is a greeting, so the voice rises.\n3. **What kind of books do you like to read? (↘)** — It is a WH-question, so the voice falls.\n4. **I love reading books. (↘)** — It is a statement, so the voice falls.\nনিয়ম: greetings ও yes/no প্রশ্নে সুর ওঠে; statements ও WH-প্রশ্নে সুর নামে।"
          }
        ],
        "page": 7,
        "quote": "waiting for my library card"
      },
      {
        "stem": "Read the extract: Omar enjoys reading biographies of famous people. Rina finds science fiction very interesting. Rupa loves storybooks. The three friends agree that reading opens a new world for them.",
        "subs": [
          {
            "label": "ক",
            "marks": 1,
            "prompt": "What kind of books does Omar enjoy reading?",
            "answer": "Omar enjoys reading biographies of famous people. — ওমর বিখ্যাত ব্যক্তিদের জীবনীমূলক বই পড়তে উপভোগ করে।"
          },
          {
            "label": "খ",
            "marks": 2,
            "prompt": "Mention the two kinds of books liked by Rina and Rupa.",
            "answer": "Rina likes science fiction very much. Rupa loves storybooks, and she is also fond of science fiction.\nরিনার প্রিয় হলো কল্পবিজ্ঞান, আর রূপা গল্পের বই ও কল্পবিজ্ঞান—দুটোই পছন্দ করে।"
          },
          {
            "label": "গ",
            "marks": 3,
            "prompt": "Why should students read different kinds of books? Write three points.",
            "answer": "Students should read different kinds of books for three reasons:\n1. **New knowledge:** Storybooks, biographies and science fiction teach us about people, places, science and history.\n2. **Better imagination:** Fiction and stories develop our creativity and help us think of new ideas.\n3. **Strong language:** Reading different books gives us new words, better spelling and clearer sentence structures.\nবিভিন্ন ধরনের বই পড়লে জ্ঞান, কল্পনা ও ভাষা—সবই সমৃদ্ধ হয়।"
          },
          {
            "label": "ঘ",
            "marks": 4,
            "prompt": "Suppose you are a member of your school library. Write four sentences about how you would use it.",
            "answer": "1. I would go to the school library during tiffin break and read for some time every day.\n2. I would borrow one storybook or science book each week with my library card and return it on time.\n3. I would keep the library quiet, handle the books carefully and never write on their pages.\n4. I would also tell my friends about good books and invite them to read together.\nআমি নিয়মিত লাইব্রেরিতে পড়ব, সময়মতো বই ফেরত দেব, বইয়ের যত্ন নেব এবং বন্ধুদেরও পড়তে উৎসাহিত করব।"
          }
        ],
        "page": 8,
        "quote": "biographies of famous people"
      },
      {
        "stem": "Read the extract: Rina asks Rupa, 'Are you new here?' Rupa answers, 'Yes, I am.' Rina also asks, 'What kind of books do you like to read?' Rupa says, 'I love to read storybooks.'",
        "subs": [
          {
            "label": "ক",
            "marks": 1,
            "prompt": "What is a stressed syllable?",
            "answer": "A stressed syllable is the part of a word that is said a little louder and more strongly than the other parts. — শব্দের যে অংশ অন্য অংশের চেয়ে একটু জোরে ও জোরালোভাবে উচ্চারিত হয়, তাকে stressed syllable বলে।"
          },
          {
            "label": "খ",
            "marks": 2,
            "prompt": "Which two sentences from the extract end with a rising tone? Why?",
            "answer": "'Are you new here?' and 'Yes, I am.' end with a rising tone. The first is a yes/no question, and the second is the short answer that completes the yes/no exchange.\n‘Are you new here?’ একটি yes/no প্রশ্ন এবং ‘Yes, I am.’ তার সংক্ষিপ্ত উত্তর—এগুলোর শেষে সুর ওঠে (↗)।"
          },
          {
            "label": "গ",
            "marks": 3,
            "prompt": "Say whether the voice rises or falls: (i) What kind of books do you like? (ii) I love to read storybooks. (iii) Hello, Rupa!",
            "answer": "1. **What kind of books do you like? (↘)** — It starts with the WH-word 'What', so the voice falls.\n2. **I love to read storybooks. (↘)** — It is a statement, so the voice falls.\n3. **Hello, Rupa! (↗)** — It is a greeting, so the voice rises.\nWH-প্রশ্ন ও বিবৃতিতে সুর নামে, আর সম্ভাষণে সুর ওঠে।"
          },
          {
            "label": "ঘ",
            "marks": 4,
            "prompt": "Write a dialogue between you and a new classmate about favourite books. Use at least four exchanges and mark one rising and one falling tone.",
            "answer": "Me: Hello! Are you new in this class? (↗)\nNew friend: Yes, I am. My name is Nabila. I have recently moved here.\nMe: Nice to meet you, Nabila! What kind of books do you like to read? (↘)\nNabila: I love storybooks and science fiction. What about you? (↘)\nMe: I enjoy reading biographies of famous people. Let's go to the library together after school.\nNabila: That's a wonderful idea! See you there.\nআলাপে সম্ভাষণ ও yes/no প্রশ্নে সুর ওঠে (↗), আর WH-প্রশ্ন ও সাধারণ বক্তব্যে সুর নামে (↘)।"
          }
        ],
        "page": 11,
        "quote": "What kind of books do you like to read?"
      }
    ]
  }
};

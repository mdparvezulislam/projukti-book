import type { EnglishUpgrade } from "./english-5-upgrade-model.js";

/** Unit 3 final enrichment — book activities, extra exam questions, and three full-mark CQs. */
export const ENGLISH_5_UPGRADE_U03: Record<string, EnglishUpgrade> = {
  "en5-u03": {
    "summary_sections": [
      {
        "heading_bn": "Book Activities 2.1–2.2, 4.1: Antonyms, Rewriting and Imperative Practice (বই: p.13–15)",
        "pdf_page": 19,
        "points_bn": [
          "2.1 Opposite pairs (Column A ↔ Column B): dark ↔ light, weak ↔ strong, near ↔ far, clean ↔ dirty, warm ↔ cold, quiet ↔ loud.",
          "2.2 Rewrite with antonyms: This water is cold. → This water is **warm**. | The boy is healthy. → The boy is **unhealthy**. | Stop writing, please. → **Start** writing, please. | Rayan is happy today. → Rayan is **sad** today. | He writes quickly. → He writes **slowly**.",
          "4.1 Imperative answers: b. Please help me carry my bag. | c. Please clean the board. | d. Let's play cricket. | e. Please don't go out in the rain. | a (given): Be quiet, please.",
          "Imperative sentence-এর ধরন: **Command** (Switch on the light.) | **Request** (Please help me.) | **Suggestion** (Let's play carrom.) | **Instruction** (Write your name.) — কাজের নির্দেশ, অনুরোধ, পরামর্শ বা আদেশ বোঝায় এবং সাধারণত verb দিয়ে শুরু হয়।"
        ]
      }
    ],
    "vocab": [
      [
        "prefer",
        "বেশি পছন্দ করা",
        18,
        "I prefer warm water."
      ],
      [
        "slowly",
        "ধীরে / আস্তে",
        18,
        "Please drink slowly."
      ],
      [
        "quickly",
        "দ্রুত / দ্রুতগতিতে",
        19,
        "He writes quickly."
      ]
    ],
    "mcqs": [
      {
        "q": "Which of the following is an imperative sentence?",
        "opts": [
          "Rayan is happy today.",
          "Please keep your voice low.",
          "The water is cold.",
          "Erhan came to Rayan's house."
        ],
        "ans": 1,
        "expBn": "‘Please keep your voice low.’ একটি অনুরোধমূলক imperative sentence—এটি verb (keep) দিয়ে শুরু হয়েছে।",
        "page": 20,
        "quote": "please keep your voice low.",
        "diff": "easy"
      },
      {
        "q": "What is the antonym (opposite) of 'near'?",
        "opts": [
          "close",
          "far",
          "quiet",
          "warm"
        ],
        "ans": 1,
        "expBn": "বইয়ের 2.1 অনুযায়ী near-এর বিপরীত শব্দ far — কাছে ↔ দূরে।",
        "page": 19,
        "quote": "near far",
        "diff": "easy"
      },
      {
        "q": "Which type of imperative sentence is 'Let's clean it first.'?",
        "opts": [
          "Command",
          "Request",
          "Suggestion",
          "Instruction"
        ],
        "ans": 2,
        "expBn": "Let's দিয়ে শুরু হওয়া বাক্য একসাথে কিছু করার পরামর্শ দেয়—তাই এটি Suggestion।",
        "page": 20,
        "quote": "Let's clean it first.",
        "diff": "medium"
      },
      {
        "q": "Which one is a polite REQUEST?",
        "opts": [
          "Wash your hands.",
          "Have a seat, please.",
          "Don't make a noise.",
          "Sit down quietly."
        ],
        "ans": 1,
        "expBn": "‘Have a seat, please.’-এ please ব্যবহার করে ভদ্রভাবে অনুরোধ করা হয়েছে। বাকিগুলো আদেশ বা নির্দেশ।",
        "page": 20,
        "quote": "Have a seat, please.",
        "diff": "medium"
      }
    ],
    "short_questions": [
      {
        "q": "Extra: Why did Rayan ask Erhan not to be loud?",
        "a": "Rayan asked Erhan not to be loud because his little sister was sleeping in the next room. — রায়ানের ছোট বোন পাশের ঘরে ঘুমাচ্ছিল, তাই এরহানকে শান্ত থাকতে বলেছিল।",
        "page": 18
      }
    ],
    "broad_questions": [
      {
        "prompt_bn": "Write five imperative sentences you can use to keep your classroom clean and peaceful (5 marks).",
        "intro_bn": "A clean and peaceful classroom helps everyone learn better. — পরিষ্কার ও শান্ত শ্রেণিকক্ষ সবাইকে ভালোভাবে শিখতে সাহায্য করে।",
        "points_bn": [
          "1. Please keep the classroom clean and put your waste paper in the bin. — দয়া করে শ্রেণিকক্ষ পরিষ্কার রাখো এবং বর্জ্য কাগজ ডাস্টবিনে ফেলো।",
          "2. Don't talk loudly when the teacher is teaching. — শিক্ষক পড়ানোর সময় জোরে কথা বলো না।",
          "3. Switch off the lights and fans when you leave the room. — ঘর ছাড়ার সময় বাতি ও ফ্যান বন্ধ করো।",
          "4. Please arrange the desks and chairs before the class begins. — ক্লাস শুরু হওয়ার আগে ডেস্ক-চেয়ার গুছিয়ে রাখো।",
          "5. Let's help each other and never tease our classmates. — চলো একে অন্যকে সাহায্য করি এবং কখনো সহপাঠীদের খ্যাতি করি না।"
        ],
        "conclusion_bn": "Following these simple imperative sentences will make our classroom a happy place to learn. — এই সহজ নির্দেশনাগুলো মানলে শ্রেণিকক্ষ শেখার আনন্দময় জায়গা হয়ে উঠবে।",
        "page": 20
      }
    ],
    "cqs": [
      {
        "stem": "Read the extract: Erhan came to play at Rayan's house. Rayan's little sister was sleeping in the next room. Rayan said, 'Erhan, please don't be loud. Be quiet, please.' Erhan apologised and said, 'Can we play carrom?'",
        "subs": [
          {
            "label": "ক",
            "marks": 1,
            "prompt": "What is the opposite word of 'dirty'?",
            "answer": "The opposite word of 'dirty' is **clean**. — dirty (নোংরা)-এর বিপরীত শব্দ clean (পরিষ্কার)।"
          },
          {
            "label": "খ",
            "marks": 2,
            "prompt": "Why did Rayan ask Erhan to be quiet?",
            "answer": "Rayan asked Erhan to be quiet because Rayan's little sister was sleeping in the next room. Loud voices could wake her up and disturb her sleep.\nরায়ানের ছোট বোন পাশের ঘরে ঘুমাচ্ছিল; জোরে কথা বললে তার ঘুম ভেঙে যেত, তাই তিনি চুপ থাকতে বলেছিলেন।"
          },
          {
            "label": "গ",
            "marks": 3,
            "prompt": "Write three polite imperative sentences Rayan used in the dialogue.",
            "answer": "1. **Be quiet, please.** — It politely asks Erhan not to make noise.\n2. **Please keep your voice low.** — It requests Erhan to speak softly.\n3. **Please drink slowly.** — It politely advises Erhan to drink carefully.\nএগুলো অনুরোধ ও পরামর্শ বোঝানোর ভদ্র imperative sentence; এতে please যোগ করা হয়েছে।"
          },
          {
            "label": "ঘ",
            "marks": 4,
            "prompt": "Classify these imperative sentences: (i) Switch on the light. (ii) Please help me. (iii) Let's play carrom. (iv) Write your name.",
            "answer": "1. **Switch on the light.** → **Command (আদেশ)**: a direct order to do an action.\n2. **Please help me.** → **Request (অনুরোধ)**: the word 'please' makes it polite.\n3. **Let's play carrom.** → **Suggestion (পরামর্শ)**: 'Let's' invites someone to do something together.\n4. **Write your name.** → **Instruction (নির্দেশ)**: it tells someone exactly what to do.\nপ্রতিটি imperative বাক্য ভিন্ন ভিন্ন উদ্দেশ্য প্রকাশ করে; তাই পরিস্থিতি বুঝে সঠিক ধরনটি ব্যবহার করা উচিত।"
          }
        ],
        "page": 18,
        "quote": "Be quiet, please."
      },
      {
        "stem": "Read the extract: Erhan said, 'Could you bring me a glass of water, please? I'm thirsty.' Rayan brought a glass of water and said, 'Here you are. Please drink slowly.' Erhan said, 'Thanks. But the water is a bit cold. I prefer warm water.'",
        "subs": [
          {
            "label": "ক",
            "marks": 1,
            "prompt": "What did Erhan ask Rayan to bring?",
            "answer": "Erhan asked Rayan to bring a glass of water because he was thirsty. — এরহান তৃষ্ণার্ত ছিলেন, তাই রায়ানকে এক গ্লাস পানি আনতে অনুরোধ করেছিলেন।"
          },
          {
            "label": "খ",
            "marks": 2,
            "prompt": "Why did Rayan say, 'Please drink slowly'? How did Rayan respond to Erhan's request?",
            "answer": "Rayan said 'Please drink slowly' as a polite piece of advice, so that Erhan could drink carefully without choking or spilling the water. Rayan replied 'Sure' and brought the glass of water for him.\nরায়ান বিনয়ের সাথে ধীরে পান করার পরামর্শ দিয়েছিলেন এবং এরহানের অনুরোধে সাগ্রহে পানি এনে দিয়েছিলেন।"
          },
          {
            "label": "গ",
            "marks": 3,
            "prompt": "Write three sentences using the antonyms of 'dark', 'cold' and 'dirty'.",
            "answer": "1. The room is **light** in the morning because sunlight comes through the window.\n2. I like to drink **warm** water in winter.\n3. Please keep your desk **clean** and put the waste paper in the bin.\nএখানে dark ↔ light, cold ↔ warm, dirty ↔ clean—প্রতিটি বিপরীত শব্দ সঠিকভাবে বাক্যে ব্যবহার করা হয়েছে।"
          },
          {
            "label": "ঘ",
            "marks": 4,
            "prompt": "Write four imperative sentences you would use in your classroom to keep it clean and peaceful.",
            "answer": "1. Please put your waste paper in the dustbin.\n2. Don't talk loudly when the teacher is teaching.\n3. Please arrange the desks and chairs before the class begins.\n4. Let's help each other and keep our classroom clean.\nএগুলো অনুরোধ, নিষেধ, নির্দেশ ও পরামর্শমূলক imperative sentence—শ্রেণিকক্ষ পরিষ্কার ও শান্ত রাখতে এগুলো কাজে লাগে।"
          }
        ],
        "page": 18,
        "quote": "Could you bring me a glass of water, please?"
      },
      {
        "stem": "Read the extract: Rayan's room is dark. The carrom board is dirty. Erhan says, 'Let's clean it first.' Rayan says, 'Let me switch on the light.'",
        "subs": [
          {
            "label": "ক",
            "marks": 1,
            "prompt": "Which word is the opposite of 'dark'?",
            "answer": "The opposite of 'dark' is **light**. — dark (অন্ধকার)-এর বিপরীত শব্দ light (আলো)।"
          },
          {
            "label": "খ",
            "marks": 2,
            "prompt": "Rewrite these sentences using antonyms: (i) The boy is healthy. (ii) He writes quickly.",
            "answer": "1. The boy is **unhealthy**.\n2. He writes **slowly**.\nhealthy-এর বিপরীত unhealthy এবং quickly-এর বিপরীত slowly—দুটি বাক্যেই সঠিক বিপরীত শব্দ বসেছে।"
          },
          {
            "label": "গ",
            "marks": 3,
            "prompt": "Identify the type of each imperative sentence: (i) Switch on the light. (ii) Please help me. (iii) Let's play carrom. (iv) Write your name.",
            "answer": "1. Switch on the light. — **Command**\n2. Please help me. — **Request**\n3. Let's play carrom. — **Suggestion**\n4. Write your name. — **Instruction**\nকোনোটি আদেশ, কোনোটি অনুরোধ, কোনোটি পরামর্শ এবং কোনোটি নির্দেশ বোঝায়।"
          },
          {
            "label": "ঘ",
            "marks": 4,
            "prompt": "Write a dialogue between two friends about keeping their classroom clean. Use at least three imperative sentences.",
            "answer": "Rafi: Hello, Mina! Our classroom looks dirty today.\nMina: Yes. Let's clean it before the teacher comes. (Suggestion)\nRafi: Please pick up the waste paper from the floor. (Request)\nMina: Sure. Please arrange the desks and chairs in a line. (Request)\nRafi: Don't write on the walls or desks. (Command)\nMina: I will also put the duster and chalk in their box. Let's keep our classroom clean every day.\nএই সংলাপে suggestion, request ও command—তিন ধরনের imperative sentence-ই ব্যবহার করা হয়েছে।"
          }
        ],
        "page": 20,
        "quote": "Let me switch on the light."
      }
    ]
  }
};

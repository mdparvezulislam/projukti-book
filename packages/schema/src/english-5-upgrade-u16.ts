import type { EnglishUpgrade } from "./english-5-upgrade-model.js";

/** Unit 16 final enrichment — Giving Tree, WH-question answers, extra questions, three CQs. */
export const ENGLISH_5_UPGRADE_U16: Record<string, EnglishUpgrade> = {
  "en5-u16": {
    "summary_sections": [
      {
        "heading_bn": "Book Activities 3.1.1–3.1.3: WH Questions, Matching and Speech Bubbles (বই: p.88–89)",
        "pdf_page": 93,
        "points_bn": [
          "3.1.1 WH-questions: b. He would sleep in her shade. → **Where would he sleep?** c. The boy sold the apples in the city. → **Where did the boy sell the apples?** d. The tree felt happy helping the boy. → **How did the tree feel?** / **Why did the tree feel happy?** e. The boy made a boat. → **What did the boy make?** f. The boy could not climb the tree because he grew up. → **Why could the boy not climb the tree?** g. The boy came back to the tree after a long time. → **When did the boy come back to the tree?**",
          "3.1.2 Make WH questions: **Who** loved the tree? | **Where** did the boy sleep in her shade? | **Why** did the boy build his house? | **What** did the tree give the boy? | **What** did the boy make? | **Where** did the boy sell the apples?",
          "3.1.3 Speech-bubble answers (your own answers): What is your favourite book? — My favourite book is 'The Giving Tree'. | When do you go to school? — I go to school at 8:00 a.m. | Where do you live? — I live in Kishoreganj. | Why do you like ice cream? — Because it is sweet and cold. | How do you go to school? — I go to school on foot. | Who is your English teacher? — Mr. Rahman is my English teacher.",
          "WH-word rules: Who (people), What (things/activities), When (time), Where (place), Why (reason), Which (choice), Whose (ownership), Whom (person as object), How (manner/quantity/quality). — প্রশ্নের তথ্য অনুযায়ী সঠিক WH-word বেছে নিতে হয়।"
        ]
      },
      {
        "heading_bn": "Book Activity 4.1 & Story Timeline: WH-question Game and the Five Stages (বই: p.83–90)",
        "pdf_page": 96,
        "points_bn": [
          "4.1 Ball game: Sit in a group of six and pass a ball. When the ball comes to you, choose a topic—school, hobby, family, pets, sports, favourite book, holidays, festivals, teacher or friends—and ask a WH question. Example: 'What is your favourite book?' — বল পেয়ে একটি বিষয় নিয়ে WH প্রশ্ন করো।",
          "Story timeline: Stage 1 — the boy plays with leaves, branches and shade. Stage 2 — the boy takes **apples** and sells them for money. Stage 3 — he takes **branches** to build a house. Stage 4 — he takes the **trunk** to make a boat. Stage 5 — the old stump gives him a quiet place to rest.",
          "The tree's feelings: She is happy when she can help the boy, but when her trunk is cut for the boat, she is 'happy, but not really'. — সাহায্য করতে পারলে গাছ সুখী হয়; কিন্তু নিজের কাণ্ড কাটার সময় সে সত্যিকার অর্থে সুখী ছিল না।",
          "Central theme: Selfless love, kindness and gratitude. Trees give us oxygen, fruits, shade and protection, so we should love and protect them. — গাছ নিঃস্বার্থভাবে সব দেয়; তাই আমাদের কৃতজ্ঞ হতে ও গাছ রক্ষা করতে হবে।"
        ]
      }
    ],
    "vocab": [
      [
        "grateful",
        "কৃতজ্ঞ",
        89,
        "We should be grateful to trees for their gifts."
      ],
      [
        "selfless",
        "নিঃস্বার্থ",
        89,
        "The tree showed selfless love for the boy."
      ],
      [
        "stump",
        "গাছের গোড়ার অবশিষ্ট অংশ",
        91,
        "The tree was just an old stump."
      ]
    ],
    "mcqs": [
      {
        "q": "What did the boy use the tree's branches to build?",
        "opts": [
          "A boat",
          "A house",
          "A crown",
          "A chair"
        ],
        "ans": 1,
        "expBn": "ছেলেটি গাছের ডাল কেটে ঘর বানিয়েছিল—‘cut off my branches and build a house.’",
        "page": 90,
        "quote": "cut off my branches and build a house",
        "diff": "easy"
      },
      {
        "q": "What did the tree give the boy when he wanted money?",
        "opts": [
          "Her leaves",
          "Her apples",
          "Her branches",
          "Her trunk"
        ],
        "ans": 1,
        "expBn": "গাছ বলেছিল, ‘Take my apples, Boy, and sell them in the city.’ — ছেলেটি আপেল বিক্রি করে টাকা পেয়েছিল।",
        "page": 89,
        "quote": "Take my apples, Boy, and sell them in the city",
        "diff": "easy"
      },
      {
        "q": "Why did the boy come back to the tree after a long time?",
        "opts": [
          "He was hungry",
          "He was old, tired and wanted a quiet place to rest",
          "He wanted more apples",
          "He wanted to play"
        ],
        "ans": 1,
        "expBn": "অনেকদিন পর ছেলেটি ক্লান্ত ও বৃদ্ধ হয়ে ফিরে আসে এবং শান্তিতে বিশ্রামের জায়গা চায়।",
        "page": 91,
        "quote": "Just a quiet place to sit and rest. I am very tired",
        "diff": "medium"
      },
      {
        "q": "What is the central theme of 'The Giving Tree'?",
        "opts": [
          "Money is everything",
          "Selfless love and gratitude",
          "How to build a house",
          "The beauty of a boat"
        ],
        "ans": 1,
        "expBn": "গাছের নিঃস্বার্থ ভালোবাসা, দান ও ছেলেটির কৃতজ্ঞতা—এগুলোই গল্পের মূল বিষয়।",
        "page": 91,
        "quote": "And the tree was happy",
        "diff": "medium"
      }
    ],
    "short_questions": [
      {
        "q": "Extra: What did the boy make with the tree's leaves?",
        "a": "The boy gathered the tree's leaves and made them into crowns. He played as the king of the forest wearing the crown. — ছেলেটি গাছের পাতা সংগ্রহ করে মুকুট বানাত এবং বনের রাজার মতো খেলত।",
        "page": 89
      }
    ],
    "broad_questions": [
      {
        "prompt_bn": "Write a dialogue between the Giving Tree and the boy when the boy comes back as an old man (5 marks).",
        "intro_bn": "Tree: Welcome back, my dear boy! I was waiting for you for a long time. — গাছ: ফিরে এসেছ, আমার প্রিয় ছেলে! অনেকদিন তোমার অপেক্ষা করেছি।",
        "points_bn": [
          "1. Boy: I am old and tired now. I have no home, no money and no strength to climb. — ছেলে: আমি এখন বৃদ্ধ ও ক্লান্ত; ঘর, টাকা বা ওঠার শক্তি কিছুই নেই।",
          "2. Tree: I am sorry. I have nothing left to give you—no apples, no branches, no trunk. I am just an old stump. — গাছ: দুঃখিত; আমার আর কিছু নেই—না আপেল, না ডাল, না কাণ্ড; আমি শুধু পুরনো গোড়া।",
          "3. Boy: I don't need much now. I only want a quiet place to sit and rest. — ছেলে: এখন আমার বেশি কিছু দরকার নেই; শুধু বিশ্রামের জন্য একটু শান্ত জায়গা চাই।",
          "4. Tree: Then come, sit down and rest on my stump. I am happy to help you. — গাছ: তাহলে এসো, আমার গোড়ায় বসে বিশ্রাম নাও; তোমাকে সাহায্য করতে পেরে আমি খুশি।",
          "5. Boy: Thank you for your love. I am sorry I never gave you anything in return. — ছেলে: তোমার ভালোবাসার জন্য ধন্যবাদ; আমি দুঃখিত, কিছুই দিতে পারিনি।"
        ],
        "conclusion_bn": "Moral: We must be grateful and give love and care back to those who help us. — যারা আমাদের সাহায্য করে তাদের প্রতি কৃতজ্ঞ থাকতে ও ভালোবাসা ফিরিয়ে দিতে হবে।",
        "page": 91
      },
      {
        "prompt_bn": "Write a letter to your friend about the importance of trees and why we should protect them (5 marks).",
        "intro_bn": "Dhaka, 12 June 2027 | Dear Rafi, I hope you are well. Today I want to tell you about the importance of trees.",
        "points_bn": [
          "1. Trees give us oxygen and keep the air clean, so we cannot live without them. — গাছ আমাদের অক্সিজেন দেয় ও বাতাস পরিষ্কার রাখে; গাছ ছাড়া আমরা বাঁচতে পারি না।",
          "2. They give us fruits, wood, shade and medicines. — গাছ আমাদের ফল, কাঠ, ছায়া ও ওষুধ দেয়।",
          "3. Trees hold the soil, stop erosion and protect us from storms and floods. — গাছ মাটি আঁকড়ে ধরে, ভূমিক্ষয় রোধ করে এবং ঝড়-বন্যা থেকে রক্ষা করে।",
          "4. Birds and animals make their homes in trees. — পাখি ও পশুরা গাছে বাসা বাঁধে।",
          "5. We should plant trees every year and never cut them down carelessly. — প্রতি বছর গাছ লাগানো উচিত এবং অবহেলায় গাছ কাটা উচিত নয়।"
        ],
        "conclusion_bn": "Please plant a tree near your home and protect it. Yours lovingly, Nabil. — বাড়ির কাছে একটি গাছ লাগাও ও তাকে রক্ষা করো।",
        "page": 91
      }
    ],
    "cqs": [
      {
        "stem": "Read the extract: Once there was a tree and she loved a little boy. Every day the boy gathered leaves and made them into crowns. He climbed up her trunk and swung from her branches. When he was tired, he would sleep in her shade. And the tree was happy.",
        "subs": [
          {
            "label": "ক",
            "marks": 1,
            "prompt": "What did the boy make with the leaves?",
            "answer": "The boy made **crowns** with the leaves and played as the king of the forest. — ছেলেটি পাতা দিয়ে মুকুট বানিয়ে বনের রাজার মতো খেলত।"
          },
          {
            "label": "খ",
            "marks": 2,
            "prompt": "How did the boy play with the tree when he was a child?",
            "answer": "He gathered leaves and made crowns, climbed up her trunk and swung from her branches. When he was tired, he slept in her shade.\nছেলেটি পাতা দিয়ে মুকুট বানাত, গাছে উঠে ডাল ধরে দোল খেত এবং ক্লান্ত হলে ছায়ায় ঘুমাত।"
          },
          {
            "label": "গ",
            "marks": 3,
            "prompt": "What things did the boy take from the tree? Write three points.",
            "answer": "1. He took her **apples** and sold them in the city for money.\n2. He cut off her **branches** and carried them away to build a house.\n3. He cut down her **trunk** and made a boat. At the end, he sat on her stump to rest.\nছেলেটি গাছের আপেল, ডাল ও কাণ্ড নিয়েছিল; শেষে গাছের গোড়ায় বসে বিশ্রাম নিয়েছিল।"
          },
          {
            "label": "ঘ",
            "marks": 4,
            "prompt": "What do we learn from the story 'The Giving Tree'? Write four points.",
            "answer": "1. A tree gives everything selflessly without asking for anything in return.\n2. We should be grateful and should not only take from nature.\n3. Trees give us oxygen, fruits, shade and protection, so we must protect them.\n4. We should plant more trees and never cut them down carelessly.\nগাছ নিঃস্বার্থভাবে সব দেয়; তাই আমাদের কৃতজ্ঞ হয়ে গাছ রক্ষা ও রোপণ করতে হবে।"
          }
        ],
        "page": 89,
        "quote": "And the tree was happy."
      },
      {
        "stem": "Read the extract: 'I am too big to climb and play,' said the boy. 'I want to buy things. I want some money.' The tree said, 'Take my apples, Boy, and sell them in the city.' Later the boy cut off her branches to build a house and cut down her trunk to make a boat.",
        "subs": [
          {
            "label": "ক",
            "marks": 1,
            "prompt": "Why did the boy want money?",
            "answer": "The boy wanted money to buy things. — ছেলেটি জিনিস কিনতে টাকা চেয়েছিল।"
          },
          {
            "label": "খ",
            "marks": 2,
            "prompt": "What did the tree give the boy for money and for a house?",
            "answer": "The tree gave him her **apples** to sell in the city for money. She gave him her **branches** to build a house.\nটাকার জন্য গাছ তার আপেল এবং ঘরের জন্য তার ডাল দিয়েছিল।"
          },
          {
            "label": "গ",
            "marks": 3,
            "prompt": "How do we know that the tree was selfless? Write three points.",
            "answer": "1. She gave her apples, branches and trunk whenever the boy needed them.\n2. She never asked for anything in return and always wanted the boy to be happy.\n3. Even as an old stump, she offered him a place to sit and rest.\nগাছ কখনো বিনিময়ে কিছু চায়নি; সবকিছু দিয়ে ছেলেটিকে সুখী করতে চেয়েছিল।"
          },
          {
            "label": "ঘ",
            "marks": 4,
            "prompt": "Write four sentences about a tree in your school or home and how you would care for it.",
            "answer": "1. There is a big mango tree in our school garden, and it gives us cool shade.\n2. Birds build nests in its branches, and we love to sit under it.\n3. I will water it regularly and keep the soil around its roots clean.\n4. I will never cut its branches or tie ropes around its trunk, and I will plant another tree beside it.\nআমাদের স্কুলবাগানের বড় আমগাছটি ছায়া দেয় ও পাখিদের আশ্রয় দেয়; আমি নিয়মিত পানি দেব, মাটি পরিষ্কার রাখব এবং গাছ কাটব না।"
          }
        ],
        "page": 89,
        "quote": "Take my apples"
      },
      {
        "stem": "Read these sentences: The boy loved the tree very much. He would sleep in her shade. The boy sold the apples in the city. The boy made a boat.",
        "subs": [
          {
            "label": "ক",
            "marks": 1,
            "prompt": "What is a WH-question?",
            "answer": "A WH-question is a question that starts with words like who, what, when, where, why, which, whose, whom or how. — WH-word দিয়ে শুরু হয়ে নির্দিষ্ট তথ্য জানতে চাওয়া প্রশ্নকে WH-question বলে।"
          },
          {
            "label": "খ",
            "marks": 2,
            "prompt": "Make WH-questions: (i) He would sleep in her shade. (ii) The boy made a boat.",
            "answer": "1. **Where would he sleep?**\n2. **What did the boy make?**\nপ্রথমটিতে স্থান জানতে Where এবং দ্বিতীয়টিতে বস্তু জানতে What ব্যবহৃত হয়েছে।"
          },
          {
            "label": "গ",
            "marks": 3,
            "prompt": "Make WH-questions for these statements: (i) The boy sold the apples in the city. (ii) The tree felt happy helping the boy. (iii) The boy came back after a long time.",
            "answer": "1. **Where did the boy sell the apples?**\n2. **Why/How did the tree feel happy?**\n3. **When did the boy come back?**\nপ্রতিটি প্রশ্নে সময়, স্থান ও কারণ/উপায় জানতে সঠিক WH-word বসেছে।"
          },
          {
            "label": "ঘ",
            "marks": 4,
            "prompt": "Suppose you can interview the Giving Tree. Write four WH-questions you would ask.",
            "answer": "1. Who was the little boy you loved so much?\n2. Why did you give all your branches and your trunk to him?\n3. How did you feel when the boy made a boat from your trunk?\n4. What message would you give to children about trees and nature?\nগাছের প্রতি ভালোবাসা, আত্মত্যাগের কারণ, অনুভূতি ও শিশুদের প্রতি বার্তা জানতে চারটি WH-question লেখা হয়েছে।"
          }
        ],
        "page": 93,
        "quote": "Where did the boy sell the apples?"
      }
    ]
  }
};

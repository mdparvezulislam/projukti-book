import type { EnglishUpgrade } from "./english-5-upgrade-model.js";

/** Unit 2 final enrichment — book activities, extra exam questions, and three full-mark CQs. */
export const ENGLISH_5_UPGRADE_U02: Record<string, EnglishUpgrade> = {
  "en5-u02": {
    "summary_sections": [
      {
        "heading_bn": "Book Activities 4.1 & 4.4: Collective Nouns in Blanks and Guided Writing (বই: p.10–11)",
        "pdf_page": 16,
        "points_bn": [
          "4.1 Fill in the blanks with the correct collective nouns (swarm, flock, crowd, pair, set): a. A **crowd** of people is working in the field. b. We saw a **swarm** of butterflies flying over the flowers. c. There is a **flock** of birds on the trees. d. We used a **set** of gardening tools to clean the garden. e. She bought a **pair** of shoes.",
          "4.1-এর কারণ: crowd = 사람ের দল, swarm = প্রজাপতি/মৌমাছির ঝাঁক, flock = পাখির ঝাঁক, set = একসেট জিনিস, pair = জোড়া।",
          "4.4 Model answer: A herd of cows is grazing in the green field. A flock of birds is flying over the pond. A swarm of bees is sitting on the mango tree. A pair of ducks is swimming in the water. — এখানে herd, flock, swarm, pair হলো collective noun; cow, field, bird, pond, bee, tree, duck, water হলো common noun।",
          "4.4 Task: Imagine you are visiting a farm or a zoo. Write four sentences using common nouns and collective nouns. Underline the common nouns and circle the collective nouns. — তুমি একটি খামার বা চিড়িয়াখানায় বেড়াতে গেছ; সেখানে যা দেখো তার চারটি বাক্য লেখো।"
        ]
      }
    ],
    "vocab": [
      [
        "joy",
        "আনন্দ / খুশি",
        13,
        "The garden gives us joy and happiness."
      ],
      [
        "happiness",
        "সুখ / আনন্দ",
        13,
        "The garden gives us joy and happiness."
      ]
    ],
    "fill_blanks": [
      {
        "id": "en5-u02-fb2",
        "title_bn": "Book Activity 4.1: Choose the Correct Collective Noun (p.10)",
        "word_bank": [
          "swarm",
          "flock",
          "crowd",
          "pair",
          "set"
        ],
        "items": [
          [
            "A _____ of people is working in the field.",
            "crowd",
            16
          ],
          [
            "We saw a _____ of butterflies flying over the flowers.",
            "swarm",
            16
          ],
          [
            "There is a _____ of birds on the trees.",
            "flock",
            16
          ],
          [
            "We used a _____ of gardening tools to clean the garden.",
            "set",
            16
          ],
          [
            "She bought a _____ of shoes.",
            "pair",
            16
          ]
        ],
        "pdf_page": 16
      }
    ],
    "mcqs": [
      {
        "q": "Which collective noun is used for a group of frogs?",
        "opts": [
          "flock",
          "army",
          "swarm",
          "pair"
        ],
        "ans": 1,
        "expBn": "বইয়ে ‘An army of frogs lives there’—ব্যাঙের দলের জন্য army ব্যবহৃত হয়েছে।",
        "page": 13,
        "quote": "An army of frogs lives there.",
        "diff": "medium"
      },
      {
        "q": "Complete: 'We used a _____ of gardening tools.'",
        "opts": [
          "flock",
          "pair",
          "set",
          "swarm"
        ],
        "ans": 2,
        "expBn": "একসেট বাগানের যন্ত্রপাতি বোঝাতে a set of gardening tools বলা হয়।",
        "page": 16,
        "quote": "a set of gardening tools",
        "diff": "easy"
      },
      {
        "q": "Which word is a collective noun?",
        "opts": [
          "garden",
          "flower",
          "swarm",
          "rose"
        ],
        "ans": 2,
        "expBn": "swarm (ঝাঁক) একদল প্রজাপতি বা মৌমাছির সমষ্টিকে বোঝায়; বাকিগুলো সাধারণ/common noun।",
        "page": 15,
        "quote": "A swarm of butterflies",
        "diff": "easy"
      },
      {
        "q": "Which word is a common noun?",
        "opts": [
          "army",
          "flock",
          "garden",
          "band"
        ],
        "ans": 2,
        "expBn": "garden একটি সাধারণ স্থানের নাম; army, flock ও band হলো collective noun।",
        "page": 15,
        "quote": "school, garden, flower, plant",
        "diff": "easy"
      }
    ],
    "short_questions": [
      {
        "q": "Extra: What do students do on a particular day to keep the garden clean?",
        "a": "On a particular day, students from each class work together. They remove the weeds, water the plants and clean the garden. — নির্দিষ্ট দিনে প্রতিটি শ্রেণির শিক্ষার্থীরা একসাথে আগাছা তোলে, গাছে পানি দেয় ও বাগান পরিষ্কার করে।",
        "page": 13
      },
      {
        "q": "Extra: Why does the writer say 'We love our school garden'?",
        "a": "The writer says so because the garden is full of beautiful flowers, butterflies, birds and green plants. It gives them joy and happiness. — বাগানটি ফুল, প্রজাপতি, পাখি ও গাছপালায় ভরা; এটি তাদের আনন্দ দেয় বলে তারা বাগান ভালোবাসে।",
        "page": 13
      }
    ],
    "broad_questions": [
      {
        "prompt_bn": "Suppose you are given a small piece of land in your school. Write five sentences about how you would make and care for a garden there (5 marks).",
        "intro_bn": "A garden makes a school beautiful and gives us fresh air, flowers and joy. — বাগান স্কুলকে সুন্দর করে এবং আমাদের বিশুদ্ধ বাতাস, ফুল ও আনন্দ দেয়।",
        "points_bn": [
          "1. First, I would clean the land, remove stones and make a strong fence around it. — প্রথমে জমি পরিষ্কার করে পাথর সরাব এবং চারপাশে মজবুত বেড়া দেব।",
          "2. Then, I would dig the soil with a spade, add compost and make the soil fertile. — এরপর কোদাল দিয়ে মাটি খুঁড়ে জৈব সার মিশিয়ে মাটি উর্বর করব।",
          "3. I would plant roses, sunflowers, jasmines and marigolds in rows. — সারি সারি গোলাপ, সূর্যমুখী, জুঁই ও গাঁদা লাগাব।",
          "4. Every day, my friends and I would water the plants, remove weeds and keep the garden clean. — প্রতিদিন বন্ধুদের সাথে গাছে পানি দেব, আগাছা তুলব ও বাগান পরিষ্কার রাখব।",
          "5. We would use a set of gardening tools carefully and never pluck flowers or harm butterflies and birds. — বাগানের যন্ত্রপাতি যত্নে ব্যবহার করব এবং ফুল ছিঁড়ব না বা প্রজাপতি-পাখির ক্ষতি করব না।"
        ],
        "conclusion_bn": "A little care every day will turn the empty land into a lovely green garden for everyone. — প্রতিদিনের সামান্য যত্নেই খালি জমিটি সবার জন্য সুন্দর সবুজ বাগানে পরিণত হবে।",
        "page": 17
      }
    ],
    "cqs": [
      {
        "stem": "Read the extract: A swarm of butterflies dances over the flowers in our school garden. An army of frogs lives in a ditch near the corner. Students use a set of gardening tools—spades, rakes and sickles—to clean the garden.",
        "subs": [
          {
            "label": "ক",
            "marks": 1,
            "prompt": "Which collective noun describes the butterflies?",
            "answer": "The collective noun is **a swarm of butterflies**. — প্রজাপতির ঝাঁক বোঝাতে a swarm of butterflies ব্যবহৃত হয়েছে।"
          },
          {
            "label": "খ",
            "marks": 2,
            "prompt": "Name three gardening tools used by the students.",
            "answer": "The students use three main gardening tools:\n1. **Spades** — to dig and loosen the soil.\n2. **Rakes** — to gather dry leaves and level the soil.\n3. **Sickles** — to cut grass and remove weeds.\nএই তিনটি যন্ত্র বাগানের মাটি তৈরি, পাতা সংগ্রহ ও আগাছা পরিষ্কার করতে ব্যবহৃত হয়।"
          },
          {
            "label": "গ",
            "marks": 3,
            "prompt": "Why is removing weeds and adding compost important for a garden? Write three points.",
            "answer": "1. **Weeds steal food:** Weeds take water, sunlight and nutrients from the flowering plants, so removing them helps the flowers grow well.\n2. **Fertile soil:** Compost adds natural nutrients and makes the soil soft and fertile.\n3. **Healthy plants:** Clean, fertile soil gives plants more strength to bloom brightly and attract butterflies and birds.\nআগাছা জল-খাদ্য কেড়ে নেয়; জৈব সার মাটি উর্বর করে—তাই দুটোই বাগানের জন্য জরুরি।"
          },
          {
            "label": "ঘ",
            "marks": 4,
            "prompt": "Identify the common nouns and collective nouns: (i) A herd of deer ran into the forest. (ii) A pair of shoes is under the bed.",
            "answer": "1. **A herd of deer ran into the forest.**\n• Collective noun: **herd** — it names a group of deer.\n• Common nouns: **deer, forest** — general names of an animal and a place.\n2. **A pair of shoes is under the bed.**\n• Collective noun: **pair** — it names a group of two matching shoes.\n• Common nouns: **shoes, bed** — general names of objects.\nএকক সাধারণ নাম common noun, আর দল বা সমষ্টির নাম collective noun।"
          }
        ],
        "page": 13,
        "quote": "A swarm of butterflies"
      },
      {
        "stem": "Read the extract: Our school garden has roses, sunflowers, jasmines and marigolds. On a particular day, students from every class clean the garden together. They water the plants, remove weeds and add compost to the soil.",
        "subs": [
          {
            "label": "ক",
            "marks": 1,
            "prompt": "What do students add to the soil to make it fertile?",
            "answer": "The students add **compost** to the soil to make it fertile. — শিক্ষার্থীরা মাটি উর্বর করতে জৈব সার (compost) দেয়।"
          },
          {
            "label": "খ",
            "marks": 2,
            "prompt": "How do the students take care of the garden?",
            "answer": "They water the plants, remove weeds and add compost to the soil. On a particular day, students from every class work together to clean the garden.\nতারা গাছে পানি দেয়, আগাছা তোলে ও জৈব সার দেয়; নির্দিষ্ট দিনে সব শ্রেণির শিক্ষার্থীরা একসাথে বাগান পরিষ্কার করে।"
          },
          {
            "label": "গ",
            "marks": 3,
            "prompt": "Write three ways to keep your school garden beautiful.",
            "answer": "1. **Water and clean:** Water the plants regularly and pick up dry leaves and rubbish from the garden.\n2. **Remove weeds and add compost:** Pull out weeds and mix compost into the soil so the plants get enough food.\n3. **Protect plants and animals:** Do not pluck flowers or break branches; do not harm butterflies, birds or frogs that live there.\nনিয়মিত পরিচর্যা, আগাছা পরিষ্কার ও প্রাণীদের রক্ষা করলে বাগান সুন্দর থাকে।"
          },
          {
            "label": "ঘ",
            "marks": 4,
            "prompt": "Imagine there is an empty space beside your classroom. Write four sentences about how you would make a garden there.",
            "answer": "1. I would clean the empty space and make a low fence around it with my friends.\n2. We would dig the soil with spades, add compost and plant rose, marigold and sunflower seeds.\n3. Every day, a group of students would water the plants and remove the weeds.\n4. We would place a small signboard saying 'Keep our garden green and clean' and invite every class to care for it.\nআমরা খালি জায়গা পরিষ্কার করে বেড়া দেব, মাটি খুঁড়ে ফুলের চারা লাগাব, প্রতিদিন পানি দেব এবং সবার জন্য একটি সুন্দর সবুজ বাগান গড়ব।"
          }
        ],
        "page": 13,
        "quote": "We take care of the garden regularly."
      },
      {
        "stem": "Read the following: A flock of birds is sitting on the trees. A set of gardening tools is in the shed. The students of Class Five are cleaning the school garden.",
        "subs": [
          {
            "label": "ক",
            "marks": 1,
            "prompt": "What is a collective noun?",
            "answer": "A collective noun is the name of a group of people, animals or things. — একদল মানুষ, প্রাণী বা বস্তুর সমষ্টির নামকে collective noun বলে।"
          },
          {
            "label": "খ",
            "marks": 2,
            "prompt": "Fill in the blanks: (i) We saw a _____ of birds on the trees. (ii) She bought a _____ of shoes.",
            "answer": "1. We saw a **flock** of birds on the trees.\n2. She bought a **pair** of shoes.\nflock পাখির ঝাঁক এবং pair দুটি মিলিত জিনিসের জোড়া বোঝায়।"
          },
          {
            "label": "গ",
            "marks": 3,
            "prompt": "Rearrange the words to make meaningful sentences: (i) is / raining / it / outside (ii) the / stars / twinkle / at night / brightly (iii) in the garden / beautiful / flowers / bloom",
            "answer": "1. It is raining outside.\n2. The stars twinkle brightly at night.\n3. Beautiful flowers bloom in the garden.\nবাক্যে subject ও verb-এর সঠিক ক্রম মেনে শব্দ সাজালেই অর্থপূর্ণ বাক্য তৈরি হয়।"
          },
          {
            "label": "ঘ",
            "marks": 4,
            "prompt": "Write four sentences about a zoo or a farm. Use two common nouns and two collective nouns, and mark them.",
            "answer": "1. A **flock** of birds is sitting on the **trees** in the zoo.\n2. A **herd** of deer is eating grass on the **field**.\n3. The **children** are watching a **swarm** of butterflies.\n4. We saw a **pair** of **rabbits** near the **fence**.\nএখানে flock, herd, swarm ও pair হলো collective nouns; trees, field, children, rabbits ও fence হলো common nouns।"
          }
        ],
        "page": 16,
        "quote": "flock, crowd, pair, set"
      }
    ]
  }
};

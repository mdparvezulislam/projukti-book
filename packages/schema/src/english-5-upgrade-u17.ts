import type { EnglishUpgrade } from "./english-5-upgrade-model.js";

/** Unit 17 final enrichment — air pollution answers, extra questions, three CQs. */
export const ENGLISH_5_UPGRADE_U17: Record<string, EnglishUpgrade> = {
  "en5-u17": {
    "summary_sections": [
      {
        "heading_bn": "Book Activities 2.1, 3.1 & 4.1: All MCQ Answers, Paragraph Model and Diary Help (বই: p.92–96)",
        "pdf_page": 98,
        "points_bn": [
          "2.1 Answers: 1. Air pollution is **the mixture of smoke, dust and chemicals in the air** (b). 2. Fossil fuels are **coal, oil and natural gas** (a). 3. Air pollution can cause **asthma** (b). 4. A great way of reducing air pollution is **planting trees** (b). 5. The role of trees is **to absorb harmful gases** (c).",
          "3.1 Model paragraph 'My Favourite Sport': I love playing football. Football is a fun sport. We get to run around and kick a ball. Playing football is teamwork. We pass the ball to our teammates, and all the players try to score goals. That is why I like football the most. — প্রথম বাক্যটি topic sentence, মাঝের বাক্যগুলো supporting sentence ও details, শেষটি closing sentence।",
          "3.1 Paragraph-এর চার ধাপ: (1) Choose a topic (2) Write the topic sentence (3) Add supporting sentences and details (4) Write the closing sentence. — এই চার ধাপ অনুসরণ করলে প্যারাগ্রাফ গঠনবদ্ধ ও সুন্দর হয়।",
          "4.1 Diary of a tree: 'Today was another tough day in the city. As a tree, I stood tall and tried to do my best to clean the air. But the air around me was filled with smoke and dirt from factories, cars and buses. My leaves became dusty and gray. Still, I absorbed harmful gases and released oxygen for the people. I wish everyone would plant more trees and walk or ride bicycles for short distances.' — গাছের দৃষ্টিতে দূষিত শহরের দিনের বর্ণনা।",
          "Air pollution fact file: Smoke + dust + chemicals → dirty air → asthma, bronchitis, global warming and damage to the ozone layer. — ধোঁয়া, ধুলা ও রাসায়নিক পদার্থ মিলে বাতাস দূষিত হয়; এতে হাঁপানি, ব্রংকাইটিস, বৈশ্বিক উষ্ণতা ও ওজোন স্তরের ক্ষতি হয়।",
          "Solution ladder: (1) Plant trees (2) walk or cycle for short distances (3) save energy (4) never burn rubbish. — সমাধান: গাছ লাগানো, হাঁটা বা সাইকেল চালানো, বিদ্যুৎ সাশ্রয় ও আবর্জনা না পোড়ানো।",
          "Tree power: Trees absorb harmful gases, filter out pollutants and release oxygen. That is why the newspaper calls planting trees “a great way of reducing air pollution.” — গাছ ক্ষতিকর গ্যাস শোষণ করে, দূষণ ছেঁকে ফেলে ও অক্সিজেন ছাড়ে; তাই গাছ লাগানোই দূষণ কমানোর দারুণ উপায়।"
        ]
      }
    ],
    "vocab": [
      [
        "asthma",
        "হাঁপানি / শ্বাসকষ্টের রোগ",
        97,
        "Air pollution can cause diseases like asthma."
      ],
      [
        "bronchitis",
        "শ্বাসনালীর প্রদাহ / ব্রংকাইটিস",
        97,
        "Air pollution can cause diseases like bronchitis."
      ],
      [
        "absorb",
        "শোষণ করা",
        98,
        "Trees absorb harmful gases and release oxygen."
      ]
    ],
    "mcqs": [
      {
        "q": "What is the ozone layer?",
        "opts": [
          "A layer of soil",
          "A part of the atmosphere that protects us from the Sun's harmful rays",
          "A cloud of smoke",
          "A group of trees"
        ],
        "ans": 1,
        "expBn": "ওজোন স্তর বায়ুমণ্ডলের একটি অংশ, যা সূর্যের ক্ষতিকর রশ্মি থেকে আমাদের রক্ষা করে।",
        "page": 97,
        "quote": "It is a part of the atmosphere. It protects us from the harmful rays of the sun.",
        "diff": "medium"
      },
      {
        "q": "What do trees release after absorbing harmful gases?",
        "opts": [
          "Smoke",
          "Oxygen",
          "Dust",
          "Chemicals"
        ],
        "ans": 1,
        "expBn": "গাছ ক্ষতিকর গ্যাস শোষণ করে অক্সিজেন ছাড়ে; এতে বাতাস পরিষ্কার হয়।",
        "page": 98,
        "quote": "Trees absorb harmful gases and release oxygen.",
        "diff": "easy"
      },
      {
        "q": "Which activity does NOT require fossil fuels?",
        "opts": [
          "Driving a car",
          "Riding a bicycle",
          "Running a power plant",
          "Burning coal"
        ],
        "ans": 1,
        "expBn": "সাইকেল চালাতে জীবাশ্ম জ্বালানি লাগে না; তাই ছোট দূরত্বে সাইকেল চালানো বাতাস দূষণ কমায়।",
        "page": 98,
        "quote": "Walking or cycling does not require fossil fuels.",
        "diff": "easy"
      },
      {
        "q": "Which disease can polluted air cause?",
        "opts": [
          "Chicken pox",
          "Bronchitis",
          "Malaria",
          "Typhoid"
        ],
        "ans": 1,
        "expBn": "দূষিত বাতাসে শ্বাস নিলে হাঁপানি (asthma) ও ব্রংকাইটিসের মতো রোগ হতে পারে।",
        "page": 97,
        "quote": "asthma, bronchitis etc.",
        "diff": "easy"
      }
    ],
    "short_questions": [
      {
        "q": "Extra: What are the effects of air pollution on human health and the environment?",
        "a": "Air pollution causes diseases like asthma and bronchitis, leads to global warming and harms the ozone layer. It also makes the air dirty and dangerous to breathe. — বায়ু দূষণ হাঁপানি ও ব্রংকাইটিস ঘটায়, বৈশ্বিক উষ্ণতা বাড়ায় এবং ওজোন স্তরের ক্ষতি করে।",
        "page": 97
      }
    ],
    "broad_questions": [
      {
        "prompt_bn": "Write a letter to your local mayor about air pollution in your area and suggest four ways to reduce it (5 marks).",
        "intro_bn": "Dhaka, 12 June 2027 | To: The Mayor, Dhaka City Corporation | Subject: Air pollution in our area and ways to reduce it.",
        "points_bn": [
          "1. Air pollution is caused by smoke, dust and chemicals, especially the burning of fossil fuels in factories, power plants and cars. — বায়ু দূষণ হয় ধোঁয়া, ধুলা ও রাসায়নিক পদার্থে—বিশেষত কারখানা, বিদ্যুৎকেন্দ্র ও গাড়িতে জীবাশ্ম জ্বালানি পোড়ানো থেকে।",
          "2. Polluted air causes asthma and bronchitis and leads to global warming. — দূষিত বাতাসে হাঁপানি ও ব্রংকাইটিস হয় এবং বৈশ্বিক উষ্ণতা বাড়ে।",
          "3. We should plant more trees because they absorb harmful gases and release oxygen. — গাছ বেশি লাগানো উচিত, কারণ তারা ক্ষতিকর গ্যাস শোষণ করে ও অক্সিজেন ছাড়ে।",
          "4. For short distances, we should walk or ride bicycles instead of using cars. — ছোট দূরত্বে গাড়ির বদলে হাঁটা বা সাইকেল চালানো উচিত।",
          "5. Factories and vehicles should use clean energy and follow pollution-control rules. — কারখানা ও যানবাহনে পরিচ্ছন্ন শক্তি ব্যবহার করা উচিত এবং দূষণ নিয়ন্ত্রণের নিয়ম মানা উচিত।"
        ],
        "conclusion_bn": "Therefore, please take proper steps to make our air clean and safe. Yours faithfully, Rina. — আমাদের বাতাস পরিষ্কার ও নিরাপদ করতে যথাযথ পদক্ষেপ নিন।",
        "page": 100
      }
    ],
    "cqs": [
      {
        "stem": "Read the extract: Air is all around us. We breathe air in and out every day. We cannot live without air. But sometimes the air can get dirty. Smoke, dust and chemicals cause air pollution. Burning fossil fuels is one of the main causes of air pollution.",
        "subs": [
          {
            "label": "ক",
            "marks": 1,
            "prompt": "What is air pollution?",
            "answer": "Air pollution is the presence of smoke, dust and chemicals in the air, which makes the air dirty and harmful. — বাতাসে ধোঁয়া, ধুলা ও রাসায়নিক পদার্থ মিশে বাতাসকে নোংরা ও ক্ষতিকর করাকে বায়ু দূষণ বলে।"
          },
          {
            "label": "খ",
            "marks": 2,
            "prompt": "What are fossil fuels? Give examples.",
            "answer": "Fossil fuels are natural fuels such as **coal, oil and natural gas**. Factories, power plants and cars burn them to make energy.\nজীবাশ্ম জ্বালানি হলো কয়লা, তেল ও প্রাকৃতিক গ্যাস; কারখানা, বিদ্যুৎকেন্দ্র ও গাড়ি এগুলো পুড়িয়ে শক্তি তৈরি করে।"
          },
          {
            "label": "গ",
            "marks": 3,
            "prompt": "What causes air pollution and what can it do to our health? Write three points.",
            "answer": "1. **Causes:** smoke, dust and chemicals; burning coal, oil and natural gas in factories, power plants and cars.\n2. **Diseases:** breathing polluted air can cause asthma and bronchitis.\n3. **Environment:** it leads to global warming and harms the ozone layer, which protects us from the Sun's harmful rays.\nবায়ু দূষণের কারণ, স্বাস্থ্যে প্রভাব ও পরিবেশের ক্ষতি—তিনটিই এখানে স্পষ্ট।"
          },
          {
            "label": "ঘ",
            "marks": 4,
            "prompt": "Write four ways to reduce air pollution in your area.",
            "answer": "1. Plant more trees because they absorb harmful gases and release oxygen.\n2. Walk or ride bicycles for short distances instead of using cars.\n3. Stop burning coal, oil and natural gas unnecessarily and use clean energy.\n4. Keep factories and vehicles well maintained and never burn rubbish in the open.\nগাছ লাগানো, হাঁটা-সাইকেল চালানো, পরিষ্কার জ্বালানি ব্যবহার ও কারখানা-যানবাহন নিয়ন্ত্রণ—এই চার উপায়ে বায়ু দূষণ কমানো যায়।"
          }
        ],
        "page": 97,
        "quote": "Smoke, dust and chemicals cause air pollution."
      },
      {
        "stem": "Read the extract: Air pollution leads to global warming. Global warming means a gradual rise in the Earth's temperature over time. Air pollution can also harm the ozone layer. It is a part of the atmosphere. It protects us from the harmful rays of the sun.",
        "subs": [
          {
            "label": "ক",
            "marks": 1,
            "prompt": "What is global warming?",
            "answer": "Global warming means a **gradual rise in the Earth's temperature over time**. — বৈশ্বিক উষ্ণতা মানে সময়ের সাথে সাথে পৃথিবীর তাপমাত্রা ধীরে ধীরে বেড়ে যাওয়া।"
          },
          {
            "label": "খ",
            "marks": 2,
            "prompt": "What is the ozone layer and how does it help us?",
            "answer": "The ozone layer is a part of the atmosphere. It protects us from the harmful rays of the Sun.\nওজোন স্তর বায়ুমণ্ডলের একটি অংশ, যা সূর্যের ক্ষতিকর রশ্মি থেকে আমাদের রক্ষা করে।"
          },
          {
            "label": "গ",
            "marks": 3,
            "prompt": "Why are trees important for clean air? Write three points.",
            "answer": "1. Trees absorb harmful gases from the air.\n2. They release oxygen, which is necessary for our life.\n3. They filter out harmful pollutants and help keep the air clean and cool.\nগাছ ক্ষতিকর গ্যাস শোষণ করে, অক্সিজেন ছাড়ে ও দূষণকণা ছেঁকে বাতাস পরিষ্কার রাখে।"
          },
          {
            "label": "ঘ",
            "marks": 4,
            "prompt": "Imagine you are a tree in a polluted city. Write four sentences about your day.",
            "answer": "1. Today was another tough day in the city, and the air around me was full of smoke and dust.\n2. My green leaves became dusty and gray, and I could hear people coughing.\n3. Still, I stood tall and absorbed harmful gases and released fresh oxygen for everyone.\n4. I wish people would plant more trees, walk or cycle, and keep our air clean.\nআমি শহরের একটি গাছ—ধোঁয়া-ধুলায় আমার পাতা ধূসর হয়ে যায়, তবু আমি ক্ষতিকর গ্যাস শোষণ করে অক্সিজেন দিই; মানুষ বেশি গাছ লাগালে বাতাস পরিষ্কার হবে।"
          }
        ],
        "page": 97,
        "quote": "global warming"
      },
      {
        "stem": "Read the extract: Planting trees is a great way of reducing air pollution. Trees absorb harmful gases and release oxygen. They also filter out harmful pollutants. We can also walk or ride bicycles for a short distance. Every effort helps and together we can make a big difference.",
        "subs": [
          {
            "label": "ক",
            "marks": 1,
            "prompt": "Which activity is a great way of reducing air pollution?",
            "answer": "**Planting trees** is a great way of reducing air pollution. — গাছ লাগানো বায়ু দূষণ কমানোর একটি দারুণ উপায়।"
          },
          {
            "label": "খ",
            "marks": 2,
            "prompt": "How do trees help to clean the air?",
            "answer": "Trees absorb harmful gases, release oxygen and filter out harmful pollutants. In this way, they help to clean the air.\nগাছ ক্ষতিকর গ্যাস শোষণ করে, অক্সিজেন ছাড়ে এবং ক্ষতিকর দূষণকণা ছেঁকে বাতাস পরিষ্কার করতে সাহায্য করে।"
          },
          {
            "label": "গ",
            "marks": 3,
            "prompt": "Why should we walk or ride bicycles for short distances? Write three points.",
            "answer": "1. Walking and cycling do not require fossil fuels, so they do not create smoke or harmful gases.\n2. They keep our body healthy and strong.\n3. If everyone walks or cycles for short trips, together we can make a big difference to the air.\nহাঁটা ও সাইকেল চালানোতে জ্বালানি লাগে না, শরীর সুস্থ থাকে এবং সবাই মিলে বাতাস পরিষ্কার করতে পারি।"
          },
          {
            "label": "ঘ",
            "marks": 4,
            "prompt": "Write four sentences about how you and your family can keep the air clean.",
            "answer": "1. We will plant a tree in front of our house and water it regularly.\n2. For short trips, we will walk or ride bicycles instead of taking a car.\n3. We will never burn rubbish or dry leaves in the open.\n4. We will switch off lights and fans when we leave a room to save energy.\nপরিবারের সাথে গাছ লাগানো, হাঁটা-সাইকেল চালানো, আবর্জনা না পোড়ানো ও বিদ্যুৎ সাশ্রয় করে বাতাস পরিষ্কার রাখা যায়।"
          }
        ],
        "page": 98,
        "quote": "Planting trees is a great way"
      }
    ]
  }
};

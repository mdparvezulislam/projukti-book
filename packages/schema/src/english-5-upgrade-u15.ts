import type { EnglishUpgrade } from "./english-5-upgrade-model.js";

/** Unit 15 final enrichment — Secret Song answers, rhyme work, senses, three CQs. */
export const ENGLISH_5_UPGRADE_U15: Record<string, EnglishUpgrade> = {
  "en5-u15": {
    "summary_sections": [
      {
        "heading_bn": "Book Activities 2.2 & 3.1: Rhyming Match and Senses Table (বই: p.80–81)",
        "pdf_page": 86,
        "points_bn": [
          "2.2 Matching rhyming words: **rose — knows**, **sea — me**, **sun — one**, **bird — heard**, **stone — alone**। — একই ধ্বনিতে শেষ হওয়া শব্দগুলো মিলিয়ে নাও; এতে কবিতার ছন্দ ও সুর বোঝা যায়।",
          "3.1 Things we can SEE: leaves, petals, birds, clouds, sunset, moss, flowers, trees, the blue sky. — আমরা যা দেখতে পাই।",
          "3.1 Things we can HEAR: thunderstorm, birds chirping, rustling leaves, sea waves, wind blowing. — আমরা যা শুনতে পাই।",
          "3.1 Things we can SMELL: flowers, wet soil after rain, fresh grass, ripe fruits. — আমরা যার গন্ধ পাই।",
          "কবিতার বার্তা: প্রকৃতির ভেতরে quiet, secret wonders ঘটে—গোলাপের পাপড়ি ঝরা, সূর্যাস্তের আলো, কুয়াশা, ভোরের প্রথম আলো ও পাথরে শ্যাওলা জমা। শুধু মনোযোগী প্রাণীরাই এগুলো দেখতে পায়। — তাই আমাদের চারপাশের প্রকৃতিকে ভালোবাসতে ও রক্ষা করতে হবে।"
        ]
      },
      {
        "heading_bn": "Book Activities 4.1 & 4.2: Word Sentences and Poster Design (বই: p.81)",
        "pdf_page": 87,
        "points_bn": [
          "4.1 Sentences: a. **petals** — Pink petals fell gently from the rose. b. **sunset** — The orange sunset looked beautiful over the river. c. **fog** — Thick fog covered the village road in winter. d. **sea** — Big waves rolled across the blue sea. e. **gray** — A gray fox walked quietly near the stone.",
          "4.2 Poster: Design a poster titled 'The Beautiful Things around Our School'. — 'আমাদের স্কুলের চারপাশের সুন্দর জিনিস' শিরোনামে পোস্টার তৈরি করো।",
          "Poster content ideas: green trees, blooming flowers, butterflies, birds' songs, blue sky, clouds, the school garden, a small pond and happy children. Use short headings, colourful drawings and a clear message such as 'Love Nature, Protect Nature'. — গাছপালা, ফুল, প্রজাপতি, পাখির ডাক, নীল আকাশ, মেঘ, বাগান ও শিশুদের ছবি এঁকে পোস্টার সাজাও।",
          "Presentation tips: Stand straight, speak clearly and point to each part of the poster. Say what you can see, hear and smell around your school. End with the message 'We must keep our environment clean and green.' — সোজা দাঁড়িয়ে স্পষ্টভাবে পোস্টারের অংশগুলো দেখিয়ে প্রকৃতির সৌন্দর্যের কথা বলো এবং পরিবেশ রক্ষার বার্তা দাও।"
        ]
      }
    ],
    "vocab": [
      [
        "moss",
        "শ্যাওলা",
        85,
        "Who saw the moss creep over the stone?"
      ],
      [
        "creep",
        "ধীরে ধীরে ছড়িয়ে পড়া / হামাগুড়ি দেওয়া",
        85,
        "The moss crept over the stone."
      ],
      [
        "sea pigeon",
        "সমুদ্রের কবুতর",
        85,
        "I, said the sea pigeon, only me."
      ]
    ],
    "mcqs": [
      {
        "q": "What did the fish see?",
        "opts": [
          "Petals falling from a rose",
          "The sunset flash on a bird",
          "The fog over the sea",
          "The first green light of the sun"
        ],
        "ans": 1,
        "expBn": "মাছ বলল, ‘Who saw the sunset flash on a bird? I, said the fish.’ — মাছ পাখির গায়ে সূর্যাস্তের আলো পড়তে দেখেছিল।",
        "page": 85,
        "quote": "sunset flash on a bird",
        "diff": "easy"
      },
      {
        "q": "Who saw the first green light of the sun?",
        "opts": [
          "The spider",
          "The sea pigeon",
          "The night owl",
          "The gray fox"
        ],
        "ans": 2,
        "expBn": "নিশাচর পেঁচা ভোরের প্রথম সবুজ আলো দেখেছিল—‘I, said the night owl, the only one.’",
        "page": 85,
        "quote": "I, said the night owl",
        "diff": "easy"
      },
      {
        "q": "Which word rhymes with 'sea' in the poem?",
        "opts": [
          "see",
          "me",
          "tree",
          "sun"
        ],
        "ans": 1,
        "expBn": "কবিতায় sea-এর সাথে me শব্দটি মিলিয়ে ছন্দ তৈরি হয়েছে: ‘over the sea? ... Only me.’",
        "page": 85,
        "quote": "sea ... me",
        "diff": "medium"
      },
      {
        "q": "What did the gray fox see?",
        "opts": [
          "The fog over the sea",
          "Moss creeping over the stone",
          "Petals falling from the rose",
          "The sunset on a bird"
        ],
        "ans": 1,
        "expBn": "ধূসর শিয়াল পাথরের ওপর শ্যাওলা ধীরে ধীরে ছড়িয়ে পড়া দেখেছিল।",
        "page": 85,
        "quote": "the moss creep over the stone",
        "diff": "easy"
      }
    ],
    "short_questions": [
      {
        "q": "Extra: Why is the poem called 'The Secret Song'?",
        "a": "The poem is called 'The Secret Song' because quiet, unnoticed events of nature—falling petals, sunset light, fog, dawn and moss—happen secretly. Only a few silent creatures notice them. — প্রকৃতির নীরব, unnoticed সৌন্দর্য শুধু কিছু মনোযোগী প্রাণী দেখতে পায় বলে কবিতার নাম ‘The Secret Song’।",
        "page": 85
      }
    ],
    "broad_questions": [
      {
        "prompt_bn": "Write a paragraph on 'The Beauty of Nature' in five sentences (5 marks).",
        "intro_bn": "Nature is full of wonderful sights, sounds and smells that make our life beautiful. — প্রকৃতি অসাধারণ দৃশ্য, শব্দ ও গন্ধে ভরা, যা আমাদের জীবনকে সুন্দর করে।",
        "points_bn": [
          "1. In the morning, the first green light of the sun makes the sky golden and fresh. — সকালে সূর্যের প্রথম আলো আকাশকে সোনালি ও সতেজ করে তোলে।",
          "2. Colourful flowers bloom in the garden, and their sweet smell fills the air. — বাগানে রঙিন ফুল ফোটে এবং তাদের মিষ্টি গন্ধ বাতাসে ছড়ায়।",
          "3. Birds sing sweet songs, and green leaves rustle in the gentle wind. — পাখিরা মিষ্টি গান গায় এবং সবুজ পাতাগুলো মৃদু বাতাসে ঝরঝর করে।",
          "4. Rivers, hills, clouds and the wide sea make our world look like a beautiful picture. — নদী, পাহাড়, মেঘ ও বিস্তীর্ণ সমুদ্র আমাদের পৃথিবীকে সুন্দর ছবির মতো করে তোলে।",
          "5. We should keep nature clean, plant trees and protect animals and birds. — আমাদের প্রকৃতি পরিষ্কার রাখা, গাছ লাগানো এবং পশুপাখি রক্ষা করা উচিত।"
        ],
        "conclusion_bn": "If we look closely, we will find a secret song of beauty all around us. — মনোযোগ দিয়ে তাকালে চারপাশেই সৌন্দর্যের এক গোপন গান খুঁজে পাব।",
        "page": 85
      },
      {
        "prompt_bn": "Design a short poster message titled 'The Beautiful Things around Our School'. Write four lines for the poster (5 marks).",
        "intro_bn": "THE BEAUTIFUL THINGS AROUND OUR SCHOOL — Love Nature, Love Life!",
        "points_bn": [
          "1. See the green trees and colourful flowers in our school garden. — আমাদের স্কুলবাগানের সবুজ গাছ ও রঙিন ফুল দেখো।",
          "2. Hear the sweet songs of birds and the rustling of leaves. — পাখির মিষ্টি গান ও পাতার ঝরঝর শব্দ শোনো।",
          "3. Smell the fresh flowers and the wet soil after rain. — ফুলের গন্ধ ও বৃষ্টির পর ভেজা মাটির সোঁদা গন্ধ নাও।",
          "4. Keep our school clean and green—never pluck flowers or throw plastic. — স্কুল পরিষ্কার ও সবুজ রাখো—ফুল ছেঁড়ো না, প্লাস্টিক ফেলো না।",
          "5. Plant a tree today for a beautiful tomorrow! — সুন্দর আগামীর জন্য আজই একটি গাছ লাগাও!"
        ],
        "conclusion_bn": "Use bright colours, drawings of trees, birds and butterflies, and write these lines neatly on your poster. — উজ্জ্বল রং, গাছ-পাখি-প্রজাপতির ছবি ও এই লাইনগুলো সুন্দর হাতের লেখায় পোস্টারে বসাও।",
        "page": 87
      }
    ],
    "cqs": [
      {
        "stem": "Read the poem extract: 'Who saw the petals drop from the rose? I, said the spider, but nobody knows. Who saw the sunset flash on a bird? I, said the fish, but nobody heard.'",
        "subs": [
          {
            "label": "ক",
            "marks": 1,
            "prompt": "Who saw the petals drop from the rose?",
            "answer": "The **spider** saw the petals drop from the rose. — গোলাপের পাপড়ি ঝরতে মাকড়সা দেখেছিল।"
          },
          {
            "label": "খ",
            "marks": 2,
            "prompt": "What did the fish see?",
            "answer": "The fish saw the sunset flash on a bird. — মাছ পাখির গায়ে সূর্যাস্তের আলো পড়তে দেখেছিল।"
          },
          {
            "label": "গ",
            "marks": 3,
            "prompt": "Write three beautiful things of nature mentioned in the poem.",
            "answer": "1. Petals drop softly from a rose.\n2. The sunset flashes on a bird.\n3. Fog comes over the sea. Other wonders are the first green light of the sun and moss creeping over a stone.\nপ্রকৃতির এই দৃশ্যগুলো নীরবে ঘটে, তাই সবাই সেগুলো লক্ষ্য করে না।"
          },
          {
            "label": "ঘ",
            "marks": 4,
            "prompt": "Write four sentences about the beautiful things you see around your school.",
            "answer": "1. Our school garden is full of red roses, yellow marigolds and white jasmines.\n2. Tall green trees stand around the field, and birds sing in their branches.\n3. Butterflies dance over the flowers, and bees collect honey from them.\n4. In the morning, the blue sky and white clouds make our school look very beautiful.\nআমাদের স্কুলবাগানে রঙিন ফুল, সবুজ গাছ, পাখির গান, প্রজাপতি ও নীল আকাশ—সবই সুন্দর।"
          }
        ],
        "page": 85,
        "quote": "petals drop from the rose"
      },
      {
        "stem": "Read the poem extract: 'Who saw the fog come over the sea? I, said the sea pigeon, only me. Who saw the first green light of the sun? I, said the night owl, the only one. Who saw the moss creep over the stone? I, said the gray fox, all alone.'",
        "subs": [
          {
            "label": "ক",
            "marks": 1,
            "prompt": "Which bird saw the fog coming over the sea?",
            "answer": "The **sea pigeon** was the only one to see the fog coming over the sea. — সমুদ্রের কবুতর একমাত্র কুয়াশা আসতে দেখেছিল।"
          },
          {
            "label": "খ",
            "marks": 2,
            "prompt": "Match the rhyming words: rose, sea, sun, bird, stone — heard, one, alone, knows, me.",
            "answer": "rose — knows | sea — me | sun — one | bird — heard | stone — alone.\nএকই ধ্বনিতে শেষ হওয়া শব্দগুলোকে rhyming words বলে; এগুলো কবিতার ছন্দ তৈরি করে।"
          },
          {
            "label": "গ",
            "marks": 3,
            "prompt": "What is the message of the poem 'The Secret Song'? Write three points.",
            "answer": "1. Nature is full of quiet, beautiful events that we often do not notice.\n2. Animals and birds notice these wonders—the spider, fish, sea pigeon, night owl and gray fox each see a secret moment.\n3. We should be attentive, love nature and protect its beauty.\nকবিতার বার্তা: মনোযোগী হয়ে প্রকৃতির নীরব সৌন্দর্য দেখা ও তা রক্ষা করা উচিত।"
          },
          {
            "label": "ঘ",
            "marks": 4,
            "prompt": "Write four lines of a short poem or a slogan about the beauty of nature.",
            "answer": "Nature is a treasure, quiet and true,\nGreen trees and flowers wait for you.\nHear the bird and smell the rose,\nKeep our earth happy wherever she grows.\n— এই চার লাইনের ছড়ায় প্রকৃতির সৌন্দর্য ও তা রক্ষার বার্তা রয়েছে। Nature, rose ও grows শব্দগুলোতে ছন্দের মিল আছে।"
          }
        ],
        "page": 85,
        "quote": "sea pigeon"
      },
      {
        "stem": "Read the poem extract: 'Who saw the sunset flash on a bird? I, said the fish. Who saw the moss creep over the stone? I, said the gray fox, all alone.'",
        "subs": [
          {
            "label": "ক",
            "marks": 1,
            "prompt": "Which sense do we use to see the sunset?",
            "answer": "We use our **sense of sight** (eyes) to see the sunset. — সূর্যাস্ত দেখতে আমরা দৃষ্টিশক্তি (চোখ) ব্যবহার করি।"
          },
          {
            "label": "খ",
            "marks": 2,
            "prompt": "Write two things you can hear and two things you can smell in nature.",
            "answer": "Hear: birds chirping and thunderstorm (or rustling leaves).\nSmell: flowers and wet soil after rain (or fresh grass).\nপ্রকৃতিতে আমরা পাখির ডাক ও বজ্রঝড় শুনতে পাই এবং ফুল ও ভেজা মাটির গন্ধ পাই।"
          },
          {
            "label": "গ",
            "marks": 3,
            "prompt": "Why should we observe nature carefully? Write three points.",
            "answer": "1. We can discover quiet and beautiful things such as falling petals, fog and the first light of the sun.\n2. It makes us calm, curious and grateful.\n3. It teaches us to love and protect trees, birds, animals and our environment.\nপ্রকৃতি মনোযোগে দেখলে সৌন্দর্য আবিষ্কার, শান্তি ও পরিবেশ রক্ষার শিক্ষা মেলে।"
          },
          {
            "label": "ঘ",
            "marks": 4,
            "prompt": "Write four sentences about a walk in a garden or a park.",
            "answer": "1. Last Sunday, I walked in our school garden in the morning.\n2. I saw colourful flowers, green leaves and butterflies dancing over them.\n3. I heard birds chirping and the wind rustling through the trees.\n4. I smelled the sweet flowers and the wet soil, and I felt very calm and happy.\nগত রবিবার সকালে বাগানে হাঁটতে গিয়ে রঙিন ফুল, প্রজাপতি, পাখির ডাক, পাতার শব্দ ও ভেজা মাটির গন্ধ উপভোগ করেছিলাম।"
          }
        ],
        "page": 85,
        "quote": "the moss creep over the stone"
      }
    ]
  }
};

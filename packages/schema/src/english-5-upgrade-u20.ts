import type { EnglishUpgrade } from "./english-5-upgrade-model.js";

/** Unit 20 final enrichment — story writing, picture story answers, extra questions, three CQs. */
export const ENGLISH_5_UPGRADE_U20: Record<string, EnglishUpgrade> = {
  "en5-u20": {
    "summary_sections": [
      {
        "heading_bn": "Book Activities 1.1–1.2: Picture Story 'The Crow and the Jar' Captions (বই: p.106)",
        "pdf_page": 112,
        "points_bn": [
          "1.1 Picture discussion: The six pictures show a thirsty crow, a jar with a little water, some pebbles, the crow dropping pebbles into the jar, the water rising and the crow drinking water happily. — ছবিগুলোতে তৃষ্ণার্ত কাক, অল্প পানি ভরা কলস, নুড়ি পাথর, কলসে নুড়ি ফেলা, পানি ওপরে ওঠা ও কাকের পানি পান করার দৃশ্য আছে।",
          "1.2 Picture captions: 1. The crow was looking for water. (given) 2. The crow saw a jar. 3. The crow sat on the edge of the jar and looked inside. 4. The water was at the bottom of the jar. 5. The crow saw some pebbles near the jar. 6. The crow picked up the pebbles one by one and dropped them into the jar. 7. The water rose to the brim. 8. The crow drank the water and flew away happily.",
          "Story sequence: A thirsty crow looked for water → found a jar → water was too low to reach → saw pebbles → dropped pebbles into the jar → water rose to the brim → drank water and flew away. — ঘটনার ধারাবাহিক ক্রম অনুসরণ করে গল্পটি সাজানো হয়েছে।",
          "Title ideas: 'The Crow and the Jar' or 'The Thirsty Crow' or 'The Clever Crow'. — গল্পের মূল চরিত্র, ঘটনা বা শিক্ষা থেকে শিরোনাম বেছে নেওয়া যায়।"
        ]
      },
      {
        "heading_bn": "Book Activity 3.2: Six Story Elements Applied to 'The Crow and the Jar' (বই: p.109)",
        "pdf_page": 115,
        "points_bn": [
          "1. **Character:** a crow. — মূল চরিত্র একটি কাক।",
          "2. **Plot or setting:** a hot day, an open field, a jar and some pebbles near the jar. — কাহিনির পটভূমি: গরমের দিন, খোলা মাঠ, একটি কলস ও পাশে নুড়ি।",
          "3. **Problem or challenge:** The crow was thirsty, but the water was at the bottom of the jar and its beak could not reach it. — সমস্যা: কাক তৃষ্ণার্ত, কিন্তু কলসের তলায় থাকা পানিতে ঠোঁট পৌঁছায় না।",
          "4. **Solution:** The crow saw some pebbles near the jar, picked them up one by one with its beak and dropped them into the jar. The water rose to the brim. — সমাধান: কাক নুড়ি একে একে কলসে ফেলে পানিকে কানায় তুলে আনে।",
          "5. **Ending:** The crow drank the water and flew away happily. — সমাপ্তি: কাক পানি খেয়ে আনন্দে উড়ে যায়।",
          "6. **Title:** The Crow and the Jar / The Thirsty Crow. — শিরোনাম: ‘দ্য ক্রো অ্যান্ড দ্য জার’ বা ‘দ্য থার্স্টি ক্রো’।",
          "Four parts of planning a story: **Title → Beginning (characters and setting) → Middle (problem and what the characters do) → End (solution and ending)**. — গল্পের চারটি অংশ: শিরোনাম, সূচনা, মধ্য ও শেষ।"
        ]
      }
    ],
    "vocab": [
      [
        "pebble",
        "নুড়ি পাথর",
        113,
        "The crow picked up the pebbles one by one."
      ],
      [
        "brim",
        "কানায় / প্রান্ত",
        113,
        "The water rose to the brim of the jar."
      ],
      [
        "sequence",
        "ধারাবাহিক ক্রম",
        112,
        "Follow the sequence of the pictures."
      ]
    ],
    "mcqs": [
      {
        "q": "What did the crow see near the jar?",
        "opts": [
          "Some flowers",
          "Some pebbles",
          "A big fish",
          "A small boy"
        ],
        "ans": 1,
        "expBn": "কাকটি কলসের কাছে কিছু নুড়ি পাথর দেখতে পেয়েছিল, যা পানির উচ্চতা বাড়াতে কাজে লাগে।",
        "page": 113,
        "quote": "It saw some pebbles near the jar.",
        "diff": "easy"
      },
      {
        "q": "What are the four parts of planning a story?",
        "opts": [
          "Title, beginning, middle and end",
          "Characters, money, house and boat",
          "Morning, noon, evening and night",
          "See, hear, smell and taste"
        ],
        "ans": 0,
        "expBn": "বইয়ের 3.2 অনুযায়ী গল্পের পরিকল্পনার চারটি অংশ: Title, Beginning, Middle ও End।",
        "page": 115,
        "quote": "the title, the beginning, the middle, and the end",
        "diff": "easy"
      },
      {
        "q": "What is the 'setting' of a story?",
        "opts": [
          "The name of the writer",
          "The time and place where the story happens",
          "The prize of the story",
          "The last sentence only"
        ],
        "ans": 1,
        "expBn": "Setting হলো গল্প ঘটে যাওয়ার সময় ও স্থান—যেমন গরমের দিন, খোলা মাঠ ও কলসের পাশের নুড়ি।",
        "page": 114,
        "quote": "when, where and/or how does it happen?",
        "diff": "medium"
      },
      {
        "q": "In the picture story 4.1, how did the deer thank the kind boy?",
        "opts": [
          "By giving him money",
          "By guiding him out of the forest with a stag",
          "By singing a song",
          "By building him a house"
        ],
        "ans": 1,
        "expBn": "দয়ালু বালক হরিণের বাঁচানো�ျေးလাপ এভাবে দেয় যে সে হরিণের সাথে বন থেকে বের হওয়ার পথ দেখিয়ে দেয়।",
        "page": 116,
        "quote": "spotted deer",
        "diff": "medium"
      }
    ],
    "short_questions": [
      {
        "q": "Extra: What did the crow do after it saw the water at the bottom of the jar?",
        "a": "The crow looked around and saw some pebbles near the jar. It picked them up one by one with its beak and dropped them into the jar until the water rose to the brim.\nকলসের তলায় পানি দেখে কাকটি চারপাশে তাকিয়ে নুড়ি খুঁজে নেয় এবং ঠোঁটে করে একে একে কলসে ফেলে পানিকে কানায় তোলে।",
        "page": 113
      }
    ],
    "broad_questions": [
      {
        "prompt_bn": "Write a paragraph on 'Where There Is a Will, There Is a Way' in five sentences (5 marks).",
        "intro_bn": "Where there is a will, there is a way—this proverb teaches us never to give up. — ইচ্ছা থাকলে উপায় হয়—এই প্রবাদটি আমাদের কখনো হাল ছাড়তে শেখায় না।",
        "points_bn": [
          "1. The thirsty crow in the story did not lose hope even though the water was at the bottom of the jar. — গল্পের তৃষ্ণার্ত কাক পানি কলসের তলায় থাকা সত্ত্বেও আশা ছাড়েনি।",
          "2. It looked around, found pebbles and dropped them one by one into the jar. — সে চারপাশে তাকিয়ে নুড়ি খুঁজে পেল এবং একে একে কলসে ফেলল।",
          "3. Slowly, the water rose to the brim, and the crow drank water and flew away happily. — ধীরে ধীরে পানি কানায় উঠল; কাক পানি খেয়ে আনন্দে উড়ে গেল।",
          "4. In our life too, a difficult problem can be solved by patience, thinking and hard work. — আমাদের জীবনেও ধৈর্য, চিন্তা ও পরিশ্রম দিয়ে কঠিন সমস্যার সমাধান করা যায়।",
          "5. We should never give up when we fail at first; we should try again with a new idea. — প্রথমে ব্যর্থ হলেও হাল ছাড়া উচিত নয়; নতুন ভাবনা নিয়ে আবার চেষ্টা করা উচিত।"
        ],
        "conclusion_bn": "Therefore, a strong will and a clever mind can turn every difficulty into success. — দৃঢ় ইচ্ছা ও বুদ্ধিমত্তা প্রতিটি কঠিনকে সফলতায় বদলে দিতে পারে।",
        "page": 113
      }
    ],
    "cqs": [
      {
        "stem": "Read the extract: A crow was tired and thirsty. It flew here and there. It was looking for water. The crow suddenly saw a jar. The water was at the bottom of the jar. The crow saw some pebbles near the jar. It picked up the pebbles one by one with its beak and dropped them into the jar. The water rose to the brim.",
        "subs": [
          {
            "label": "ক",
            "marks": 1,
            "prompt": "Why was the crow flying here and there?",
            "answer": "The crow was flying here and there because it was **tired and thirsty and looking for water**. — কাকটি ক্লান্ত ও তৃষ্ণার্ত হয়ে পানির খোঁজে এদিক-ওদিক উড়ছিল।"
          },
          {
            "label": "খ",
            "marks": 2,
            "prompt": "How did the crow solve its problem?",
            "answer": "The crow saw some pebbles near the jar. It picked them up one by one with its beak and dropped them into the jar. The water rose to the brim, and the crow drank it.\nকাকটি নুড়ি পাথর একে একে ঠোঁটে করে কলসে ফেলেছিল; পানির উচ্চতা বেড়ে কানায় ওঠে এবং কাক পানি পান করে।"
          },
          {
            "label": "গ",
            "marks": 3,
            "prompt": "What qualities of the crow helped it to succeed? Write three points.",
            "answer": "1. **Patience:** It did not give up when the water was too low.\n2. **Observation:** It looked around and noticed the pebbles near the jar.\n3. **Clever thinking:** It dropped the pebbles into the jar so that the water rose to the brim.\nধৈর্য, পর্যবেক্ষণ ও বুদ্ধিমত্তা—এই গুণগুলোর কারণেই কাক সফল হয়েছিল।"
          },
          {
            "label": "ঘ",
            "marks": 4,
            "prompt": "Write four sentences about a problem you solved by thinking patiently.",
            "answer": "1. One day, I could not find my favourite storybook before school.\n2. Instead of crying, I thought carefully about where I had last read it.\n3. I remembered that I had left it in the school library and went there to check.\n4. The book was there, and I felt proud that patience and thinking helped me solve the problem.\nএকদিন প্রিয় গল্পের বই খুঁজে না পেয়ে কাঁদার বদলে ভেবে দেখি, শেষ কোথায় পড়েছিলাম; লাইব্রেরিতে গিয়ে বইটি পেয়ে বুঝি ধৈর্য ও চিন্তা সমস্যা সমাধান করে।"
          }
        ],
        "page": 113,
        "quote": "picked up the pebbles one by one"
      },
      {
        "stem": "Read the story elements: Character — a crow; Setting — a hot day, an open field, a jar and some pebbles; Problem — the water was at the bottom of the jar; Solution — the crow dropped pebbles into the jar; Ending — the crow drank water and flew away happily.",
        "subs": [
          {
            "label": "ক",
            "marks": 1,
            "prompt": "How many elements does a good story have?",
            "answer": "A good story has **six elements**: character, plot/setting, problem, solution, ending and title. — একটি ভালো গল্পের ছয়টি উপাদান থাকে।"
          },
          {
            "label": "খ",
            "marks": 2,
            "prompt": "What is the problem and the solution in 'The Crow and the Jar'?",
            "answer": "Problem: The crow was thirsty, but the water was at the bottom of the jar and it could not reach it.\nSolution: It dropped pebbles into the jar one by one, so the water rose to the brim.\nসমস্যা: পানির স্তর খুব নিচে ছিল; সমাধান: নুড়ি ফেলে পানি ওপরে তোলা।"
          },
          {
            "label": "গ",
            "marks": 3,
            "prompt": "Name three elements of a story and explain them with examples from the story.",
            "answer": "1. **Character** — the crow, who was thirsty and clever.\n2. **Problem** — the water was too low in the jar.\n3. **Solution** — the crow dropped pebbles into the jar to raise the water.\nচরিত্র, সমস্যা ও সমাধান—গল্পের এই তিনটি উপাদান ‘The Crow and the Jar’ থেকে ব্যাখ্যা করা হলো।"
          },
          {
            "label": "ঘ",
            "marks": 4,
            "prompt": "Write four sentences about how you would plan a story of your own.",
            "answer": "1. First, I will choose a title and introduce the main characters and the setting.\n2. Then, I will describe a problem or challenge faced by the characters.\n3. Next, I will show how the characters try to solve the problem.\n4. Finally, I will write a happy or meaningful ending with a clear moral.\nপ্রথমে শিরোনাম ও চরিত্র-পটভূমি, তারপর সমস্যা, সমাধানের চেষ্টা এবং শেষে অর্থপূর্ণ সমাপ্তি—এভাবেই গল্পের পরিকল্পনা করব।"
          }
        ],
        "page": 114,
        "quote": "character, plot, problem, solution, ending, title"
      },
      {
        "stem": "Read the picture story: A kind boy saw a little spotted deer trapped in a hunter's net. He freed the deer. Later, the boy lost his way in the dark forest. The grateful deer returned with a stag and guided him safely home.",
        "subs": [
          {
            "label": "ক",
            "marks": 1,
            "prompt": "What animal did the kind boy save?",
            "answer": "The kind boy saved a **little spotted deer** trapped in a hunter's net. — দয়ালু বালকটি শিকারের জালে আটকে পড়া একটি ছোট চিত্রা হরিণকে বাঁচিয়েছিল।"
          },
          {
            "label": "খ",
            "marks": 2,
            "prompt": "How did the deer help the boy later?",
            "answer": "When the boy lost his way in the dark forest, the grateful deer returned with a stag and guided him safely out of the forest to his home.\nবালকটি অন্ধকার বনে পথ হারালে কৃতজ্ঞ হরিণটি একটি পুরুষ হরিণের সাথে ফিরে এসে তাকে নিরাপদে বাড়ি পৌঁছে দেয়।"
          },
          {
            "label": "গ",
            "marks": 3,
            "prompt": "What is the moral of the picture story? Write three points.",
            "answer": "1. Kindness is never wasted; a good deed always comes back to us.\n2. We should help helpless animals and protect them from danger.\n3. Gratitude and friendship can solve even our biggest problems.\nভালো কাজ কখনো বৃথা যায় না; অসহায় প্রাণীদের সাহায্য করা উচিত এবং কৃতজ্ঞতা বড় সমস্যার সমাধান করে।"
          },
          {
            "label": "ঘ",
            "marks": 4,
            "prompt": "Write four sentences about a time when someone helped you or you helped someone.",
            "answer": "1. Last month, I saw a small boy crying near our school gate because he had lost his school bag.\n2. I helped him look for the bag and asked his class teacher for help.\n3. We found the bag in the playground, and the boy smiled with joy.\n4. His gratitude made me feel very happy, and I learned that helping others brings real joy.\nগত মাসে স্কুলের গেটে ব্যাগ হারানো এক ছোট ছেলেকে দেখে সাহায্য করি; ব্যাগ পাওয়ার পর তার হাসি দেখে বুঝি, অন্যকে সাহায্য করলে সত্যিকারের আনন্দ মেলে।"
          }
        ],
        "page": 117,
        "quote": "spotted deer"
      }
    ]
  }
};

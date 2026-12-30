import type { EnglishUpgrade } from "./english-5-upgrade-model.js";

/** Unit 13 final enrichment — story, affixes, extra questions, and three CQs. */
export const ENGLISH_5_UPGRADE_U13: Record<string, EnglishUpgrade> = {
  "en5-u13": {
    "summary_sections": [
      {
        "heading_bn": "Book Activities 4.1 & Story Review: Prefix–Suffix Hunt and Complete Answers (বই: p.73)",
        "pdf_page": 79,
        "points_bn": [
          "4.1 Words with prefix, suffix or both from Unit 13: **unhappy** (un- + happy), **unhappiness** (un- + happy + -ness), **disagreement** (dis- + agree + -ment), **happiness** (happy + -ness), **easily** (easy + -ly), **slowly** (slow + -ly), **softly** (soft + -ly), **suddenly** (sudden + -ly), **surprised** (surprise + -ed), **worried** (worry + -ed), **exciting** (excite + -ing), **annoying** (annoy + -ing), **spending** (spend + -ing), **playing** (play + -ing).",
          "Prefix = মূল শব্দের আগে যোগ হয় (un-, dis-, re-, ir-) এবং অর্থ বদলে দেয়: happy → unhappy, agree → disagree, appear → reappear. Suffix = মূল শব্দের পরে যোগ হয় (-ly, -ness, -ment, -er, -est, -ing, -ed) এবং শব্দের কাজ বা অর্থ বদলায়: happy → happiness, slow → slowly, sing → singer.",
          "Both prefix and suffix: **unhappiness** = un- + happy + -ness; **disagreement** = dis- + agree + -ment. — একসাথে prefix ও suffix যোগ করলে নতুন শব্দ তৈরি হয়।",
          "Story moral: Screens are useful, but too much screen time harms our sleep, eyes, studies and family relationships. We should use a tablet or phone only with our parents' permission and spend quality time outdoors with family and friends. — অতিরিক্ত স্ক্রিন-সময় ঘুম, চোখ, পড়াশোনা ও পারিবারিক সম্পর্কের ক্ষতি করে; অভিভাবকের অনুমতি নিয়ে সীমিত ব্যবহার করা উচিত।",
          "Central message: Too much screen time can change our behaviour, harm our health and take us away from our loved ones. Use screens wisely, take parents' permission and spend quality time with family and friends. — অতিরিক্ত স্ক্রিন-সময় আচরণ ও স্বাস্থ্যের ক্ষতি করে; বুদ্ধিমানের সাথে সীমিত ব্যবহার করে পরিবার-বন্ধুদের সাথে সময় কাটাও।"
        ]
      }
    ],
    "vocab": [
      [
        "addiction",
        "আসক্তি / নেশা",
        76,
        "The twins became addicted to the tablet."
      ],
      [
        "permission",
        "অনুমতি",
        76,
        "They promised not to use the tablet without their parents' permission."
      ],
      [
        "precious",
        "মূল্যবান",
        76,
        "This tablet is wasting your precious time."
      ]
    ],
    "mcqs": [
      {
        "q": "What did the father say the tablet was wasting?",
        "opts": [
          "Their money",
          "Their precious time",
          "Their school bag",
          "Their food"
        ],
        "ans": 1,
        "expBn": "বাবা বলেছিলেন, ‘This tablet is wasting your precious time.’ — ট্যাবলেট তাদের মূল্যবান সময় নষ্ট করছে।",
        "page": 76,
        "quote": "wasting your precious time",
        "diff": "easy"
      },
      {
        "q": "What did Naima and Masuk promise their parents?",
        "opts": [
          "To buy a new tablet",
          "Not to use the tablet without their parents' permission",
          "To play only video games",
          "To stay at home all day"
        ],
        "ans": 1,
        "expBn": "যমজরা অভিভাবকের অনুমতি ছাড়া ট্যাবলেট ব্যবহার না করার প্রতিশ্রুতি দিয়েছিল।",
        "page": 76,
        "quote": "not to use the tablet without their parents' permission",
        "diff": "easy"
      },
      {
        "q": "Which word has BOTH a prefix and a suffix?",
        "opts": [
          "happiness",
          "unhappiness",
          "slowly",
          "playing"
        ],
        "ans": 1,
        "expBn": "unhappiness = un- (prefix) + happy + -ness (suffix); এতে prefix ও suffix দুটোই আছে।",
        "page": 78,
        "quote": "unhappiness",
        "diff": "medium"
      },
      {
        "q": "How did the twins feel when their father spoke to them softly?",
        "opts": [
          "Proud",
          "Ashamed",
          "Angry",
          "Excited"
        ],
        "ans": 1,
        "expBn": "বাবা কথা বলার পর যমজরা লজ্জিত (ashamed) বোধ করেছিল এবং বুঝতে পেরেছিল তারা বেশি ট্যাবলেট ব্যবহার করছে।",
        "page": 76,
        "quote": "They felt ashamed.",
        "diff": "easy"
      }
    ],
    "short_questions": [
      {
        "q": "Extra: What did the twins' parents decide after noticing the changes in them?",
        "a": "Their parents were worried and unhappy. They realised the children were spending too much time on screens, so they decided to talk to Naima and Masuk. — অভিভাবকরা চিন্তিত হয়ে সিদ্ধান্ত নেন যে তারা যমজদের সাথে কথা বলবেন।",
        "page": 76
      }
    ],
    "broad_questions": [
      {
        "prompt_bn": "Write a letter to your friend about the harmful effects of spending too much time on a mobile or tablet (5 marks).",
        "intro_bn": "12 June 2027 | Dear Rina, I hope you are well. Today I want to tell you about a serious problem—spending too much time on screens.",
        "points_bn": [
          "1. Too much screen time harms our eyes and makes us feel sleepy all day. — অতিরিক্ত স্ক্রিন-সময় চোখের ক্ষতি করে এবং সারাদিন ঘুমঘুম ভাব তৈরি করে।",
          "2. It takes away our sleep, wastes precious time and harms our school work. — এটি ঘুম কেড়ে নেয়, মূল্যবান সময় নষ্ট করে এবং পড়াশোনার ক্ষতি করে।",
          "3. Children become grumpy, angry and stay away from their friends and family. — শিশুরা খিটখিটে ও রাগী হয়ে ওঠে এবং বন্ধু-পরিবার থেকে দূরে সরে যায়।",
          "4. We should use phones or tablets only with our parents' permission and for a limited time. — অভিভাবকের অনুমতি নিয়ে সীমিত সময়ের জন্য ফোন বা ট্যাবলেট ব্যবহার করা উচিত।",
          "5. We should play outdoor games, read books and spend quality time with our family instead. — এর বদলে বাইরে খেলাধুলা, বই পড়া এবং পরিবারের সাথে সুন্দর সময় কাটানো উচিত।"
        ],
        "conclusion_bn": "Please think about this and use your tablet wisely. Yours lovingly, Nabila. — ভেবে দেখো এবং ট্যাবলেট বুদ্ধিমানের সাথে ব্যবহার করো।",
        "page": 76
      },
      {
        "prompt_bn": "Write a paragraph on 'Quality Time with Family' in five sentences (5 marks).",
        "intro_bn": "Quality time with family is a source of true happiness. — পরিবারের সাথে সুন্দর সময় কাটানো সত্যিকারের সুখের উৎস।",
        "points_bn": [
          "1. Every weekend, our family sits together and shares funny stories. — প্রতি সপ্তাহান্তে আমাদের পরিবার একসাথে বসে মজার গল্প শেয়ার করে।",
          "2. We talk about our school, our friends and our dreams without using phones or tablets. — ফোন-ট্যাবলেট বন্ধ রেখে আমরা স্কুল, বন্ধু ও স্বপ্ন নিয়ে কথা বলি।",
          "3. We play outdoor games, cook together and help each other in household work. — আমরা বাইরের খেলা খেলি, একসাথে রান্না করি এবং ঘরের কাজে একে অন্যকে সাহায্য করি।",
          "4. This time makes us feel loved and reduces anger, stress and screen addiction. — এই সময় আমাদের ভালোবাসা অনুভব করায় এবং রাগ, দুশ্চিন্তা ও স্ক্রিন-আসক্তি কমায়।",
          "5. Family members learn to listen, forgive and support one another. — পরিবারের সদস্যরা শোনা, ক্ষমা করা ও একে অন্যকে.সহযোগিতা করা শেখে।"
        ],
        "conclusion_bn": "So, we should keep our weekends free for family and create happy memories together. — তাই পরিবারের জন্য সময় বের করে একসাথে সুখের স্মৃতি তৈরি করা উচিত।",
        "page": 76
      }
    ],
    "cqs": [
      {
        "stem": "Read the extract: Naima and Masuk were twins. Their friend Rana called them from the gate to play, but Naima replied, 'Not now!' Her eyes were stuck to a YouTube video. Soon the twins became grumpy and angry. They could not sleep properly at night.",
        "subs": [
          {
            "label": "ক",
            "marks": 1,
            "prompt": "Who called the twins from the gate?",
            "answer": "Their friend **Rana** called Naima and Masuk from the gate to come and play outside. — তাদের বন্ধু রানা গেট থেকে ডেকে বাইরে খেলতে বলেছিল।"
          },
          {
            "label": "খ",
            "marks": 2,
            "prompt": "How did the twins' behaviour change after they started using the tablet?",
            "answer": "They stopped playing outside and became grumpy and angry. Masuk shouted at his mother, Naima rubbed her eyes, and both could not sleep properly at night.\nতারা বাইরে খেলা বন্ধ করে দেয়, খিটখিটে ও রাগী হয়ে যায়; মাসুক মায়ের সাথে রাগ করে কথা বলে এবং দুজনেই ঠিকমতো ঘুমাতে পারেনি।"
          },
          {
            "label": "গ",
            "marks": 3,
            "prompt": "What were the main problems faced by the twins because of too much screen time? Write three points.",
            "answer": "1. They could not sleep properly and felt sleepy all day.\n2. Their eyes hurt, and they became grumpy and angry very easily.\n3. They wasted their precious time, neglected school work and stayed away from friends and family.\nঅতিরিক্ত স্ক্রিন-সময় তাদের ঘুম, চোখ, পড়াশোনা ও পারিবারিক সম্পর্কের ক্ষতি করেছিল।"
          },
          {
            "label": "ঘ",
            "marks": 4,
            "prompt": "Write four rules you would follow to use a mobile phone or tablet responsibly.",
            "answer": "1. I will use the phone or tablet only with my parents' permission.\n2. I will set a time limit and never use it during study or sleeping time.\n3. I will keep the screen at a safe distance and take a break every 20 minutes.\n4. I will spend more time playing outside, reading books and talking with my family.\nঅভিভাবকের অনুমতি নিয়ে সীমিত সময় ব্যবহার, পড়াশোনা ও ঘুমের সময় বন্ধ রাখা, চোখের যত্ন নেওয়া এবং পরিবারের সাথে সময় কাটানো—এই চারটি নিয়ম মানব।"
          }
        ],
        "page": 75,
        "quote": "Her eyes were stuck to a YouTube video."
      },
      {
        "stem": "Read the words: happy, agree, appear, act, magic. We can make new words by adding a prefix before a root word or a suffix after it. For example: happy → unhappy, happiness, unhappiness.",
        "subs": [
          {
            "label": "ক",
            "marks": 1,
            "prompt": "What is a prefix?",
            "answer": "A prefix is a word part added before a root word to make a new word. — মূল শব্দের আগে যোগ করা অংশকে prefix বলে, যেমন un- + happy = unhappy."
          },
          {
            "label": "খ",
            "marks": 2,
            "prompt": "Make new words from 'agree' and 'appear' using prefixes or suffixes.",
            "answer": "1. agree → **disagree** (prefix dis-), **agreement** (suffix -ment), **disagreement** (both).\n2. appear → **reappear** / **disappear** (prefixes re-/dis-), **appearance** (suffix -ance).\nনতুন শব্দগুলোতে prefix, suffix বা দুটোই যোগ হয়েছে।"
          },
          {
            "label": "গ",
            "marks": 3,
            "prompt": "Find four words with prefixes or suffixes from Unit 13 and explain them.",
            "answer": "1. **unhappy** = un- (prefix) + happy — not happy.\n2. **happiness** = happy + -ness (suffix) — the feeling of being happy.\n3. **slowly** = slow + -ly (suffix) — in a slow way.\n4. **surprised** = surprise + -ed (suffix) — feeling wonder at something unexpected.\nএছাড়া disagreement, easily, worried ও annoying শব্দগুলোতেও affix আছে।"
          },
          {
            "label": "ঘ",
            "marks": 4,
            "prompt": "Write four sentences about how you would spend quality time with your family without screens.",
            "answer": "1. Every evening, we will sit together and share funny stories.\n2. On weekends, we will play outdoor games in the field.\n3. We will cook healthy food together and help our parents at home.\n4. We will read books and visit our grandparents without using phones.\nপ্রতিদিন সন্ধ্যায় গল্প শেয়ার, সপ্তাহান্তে বাইরে খেলা, একসাথে রান্না ও দাদা-দাদির বাড়িতে যাওয়া—এভাবেই স্ক্রিন ছাড়া সুন্দর সময় কাটাব।"
          }
        ],
        "page": 78,
        "quote": "unhappy, happily, happiness"
      },
      {
        "stem": "Read the extract: 'This tablet is wasting your precious time,' their dad said softly. 'It's taking away your sleep, affecting your school work and keeping you away from your friends.' The twins saw the sadness in their parents' eyes. They felt ashamed.",
        "subs": [
          {
            "label": "ক",
            "marks": 1,
            "prompt": "What did the twins see in their parents' eyes?",
            "answer": "The twins saw **sadness** in their parents' eyes. — যমজরা বাবা-মায়ের চোখে দুঃখ দেখতে পেয়েছিল।"
          },
          {
            "label": "খ",
            "marks": 2,
            "prompt": "What three things did the father say the tablet was taking away?",
            "answer": "The father said the tablet was wasting their precious time, taking away their sleep, and affecting their school work. It was also keeping them away from their friends.\nবাবা বলেছিলেন, ট্যাবলেট তাদের মূল্যবান সময় নষ্ট করছে, ঘুম কেড়ে নিচ্ছে, পড়াশোনার ক্ষতি করছে এবং বন্ধুদের থেকে দূরে সরিয়ে দিচ্ছে।"
          },
          {
            "label": "গ",
            "marks": 3,
            "prompt": "Why is too much screen time harmful for children? Write three points.",
            "answer": "1. It spoils sleep and makes children tired and sleepy all day.\n2. It hurts their eyes and makes them grumpy and angry.\n3. It wastes study time and keeps them away from friends and family.\nঅতিরিক্ত স্ক্রিন-সময় ঘুম, চোখ, পড়াশোনা ও সামাজিক সম্পর্কের ক্ষতি করে।"
          },
          {
            "label": "ঘ",
            "marks": 4,
            "prompt": "Write four sentences about what you would do to bring back joy to your home without a tablet.",
            "answer": "1. I would put the tablet away and spend time talking with my parents every evening.\n2. I would play badminton or football outside with my friends.\n3. I would read storybooks and draw colourful pictures in my free time.\n4. I would share funny stories with my family every weekend and help with household work.\nট্যাবলেট দূরে রেখে পরিবারের সাথে কথা বলা, বাইরে খেলা, বই পড়া ও ছবি আঁকা—এসব করলে ঘরে আবার আনন্দ ফিরে আসবে।"
          }
        ],
        "page": 76,
        "quote": "They felt ashamed."
      }
    ]
  }
};

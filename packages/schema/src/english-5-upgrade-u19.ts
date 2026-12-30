import type { EnglishUpgrade } from "./english-5-upgrade-model.js";

/** Unit 19 final enrichment — Wind and Sun answers, adjective table, three CQs. */
export const ENGLISH_5_UPGRADE_U19: Record<string, EnglishUpgrade> = {
  "en5-u19": {
    "summary_sections": [
      {
        "heading_bn": "Book Activities 2.1 & 3.1.1: Gap-fill Answers and Complete Adjective Table (বই: p.102–104)",
        "pdf_page": 108,
        "points_bn": [
          "2.1 Gap-fill answers: a. The wind and the sun were **arguing** about who is stronger. b. The wind claimed that it could blow **trees** to the ground. c. The sun pulled the **clouds** apart. d. The contest was to see who could remove the man's **jacket** first. e. The man finally removed his jacket because he began to **sweat**.",
          "3.1.1 Complete table: close → closer → closest | strong → stronger → strongest | warm → warmer → warmest | weak → weaker → weakest | happy → happier → happiest | fast → faster → fastest | good → better → best | careful → more careful → most careful | colourful → more colourful → most colourful | comfortable → more comfortable → most comfortable.",
          "নিয়ম: এক syllable-এর শব্দে -er/-est (strong → stronger → strongest); একের বেশি syllable-এ more/most (careful → more careful → most careful)। happy-তে y মুছে i হয়ে happier/happiest এবং good একটি irregular adjective (good → better → best)।",
          "Comparative বাক্যে than বসে: Kabir is stronger than Sumon. Superlative বাক্যে the বসে: Farhan is the strongest boy in the class. — তুলনা বোঝাতে comparative-এর সাথে than এবং superlative-এর সাথে the ব্যবহৃত হয়।"
        ]
      },
      {
        "heading_bn": "Book Activity 4.1: Five Adjective Sentence Sets and Story Moral (বই: p.105)",
        "pdf_page": 111,
        "points_bn": [
          "4.1 Model sets: 1. **strong:** Sumon is strong. Kabir is stronger than Sumon. Farhan is the strongest boy in the class. 2. **warm:** Dhaka is warm. Khulna is warmer than Dhaka. Today is the warmest day of the week. 3. **happy:** Rina is happy. Mina is happier than Rina. Lipi is the happiest girl after winning the chess game.",
          "4.1 আরও দুটি set: 4. **fast:** A horse is fast. A deer is faster than a horse. The cheetah is the fastest animal in the jungle. 5. **colourful:** A marigold is colourful. A rose is more colourful. A peacock is the most colourful bird.",
          "Story moral: Kindness and gentle warmth are stronger than anger and force. The wind blew hard but failed; the sun shone gently and won. — দয়া ও কোমলতা রাগ ও জোরের চেয়ে বেশি শক্তিশালী; বাতাস জোরে বয়ে ব্যর্থ হলো, সূর্য কোমলভাবে জিতল।",
          "The wind's method: He blew cold gusts, rain and a storm. The man only zipped up his jacket and covered his nose. The sun's method: It stopped the rain, pulled the clouds apart, shone gently and increased the temperature until the man removed his jacket. — বাতাস যত জোরে বইল, মানুষ তত বেশি জ্যাকেট চড়াল; সূর্য নরমভাবে তাপ বাড়িয়ে জ্যাকেট খুলিয়ে নিল।"
        ]
      }
    ],
    "vocab": [
      [
        "argument",
        "তর্ক / বিতর্ক",
        106,
        "The wind and the sun were having an argument."
      ],
      [
        "gust",
        "ঝাপটা / হঠাৎ বাতাসের ঝোঁক",
        106,
        "He blew a gust of cold wind at the man."
      ],
      [
        "shiver",
        "কাঁপা (ঠান্ডায়)",
        106,
        "The man kept shivering and zipped up his jacket."
      ]
    ],
    "mcqs": [
      {
        "q": "What did the wind claim it could do?",
        "opts": [
          "Make flowers bloom",
          "Blow trees to the ground and make tornadoes",
          "Stop the rain",
          "Increase the temperature"
        ],
        "ans": 1,
        "expBn": "বাতাস দাবি করেছিল, সে গাছ মাটিতে ফেলে দিতে, জাহাজ চালাতে ও টর্নেডো বানাতে পারে।",
        "page": 106,
        "quote": "I can blow trees to the ground!",
        "diff": "easy"
      },
      {
        "q": "What did the sun do first before shining brightly?",
        "opts": [
          "It blew cold wind",
          "It stopped the rain and storm",
          "It made the man sweat",
          "It pulled the trees down"
        ],
        "ans": 1,
        "expBn": "প্রথমে সূর্য এতটা আলো দিল যাতে বৃষ্টি ও ঝড় থেমে যায়; এরপর মেঘ সরিয়ে ধীরে ধীরে আলো বাড়ায়।",
        "page": 107,
        "quote": "First, the sun was shining enough to stop the rain and storm.",
        "diff": "medium"
      },
      {
        "q": "What is the comparative form of 'warm'?",
        "opts": [
          "warmest",
          "more warm",
          "warmer",
          "warmly"
        ],
        "ans": 2,
        "expBn": "এক syllable-এর adjective warm-এর comparative রূপ warmer, superlative warmest।",
        "page": 110,
        "quote": "warm warmer warmest",
        "diff": "easy"
      },
      {
        "q": "What did the man do after removing his jacket?",
        "opts": [
          "He went home",
          "He rested under the shade of the tallest tree",
          "He jumped into the river",
          "He put on a coat"
        ],
        "ans": 1,
        "expBn": "জ্যাকেট খুলে মানুষটি পাশের সবচেয়ে উঁচু গাছের ছায়ায় বিশ্রাম নিয়েছিল।",
        "page": 108,
        "quote": "He took a rest for a while under the shade of the tallest tree.",
        "diff": "easy"
      }
    ],
    "short_questions": [
      {
        "q": "Extra: Why did the wind fail to remove the man's jacket?",
        "a": "The wind blew cold air, rain and a strong storm. But the man only shivered, zipped up his jacket and covered his nose. Force made him hold the jacket tighter, so the wind failed. — ঠান্ডা বাতাস ও ঝড়ে মানুষ শুধু জ্যাকেট আরও চড়িয়ে নিল; জোর খাটালে সে আরও আঁটসাঁট করে ধরে, তাই বাতাস ব্যর্থ হয়।",
        "page": 107
      }
    ],
    "broad_questions": [
      {
        "prompt_bn": "Write the story 'The Wind and the Sun' in your own words in five sentences (5 marks).",
        "intro_bn": "One day, the wind and the sun were arguing about who was stronger. — একদিন বাতাস ও সূর্যের মধ্যে কে বেশি শক্তিশালী তা নিয়ে তর্ক হচ্ছিল।",
        "points_bn": [
          "1. They saw a man walking along the road in a winter jacket and agreed on a contest. — তারা রাস্তা দিয়ে শীতের জ্যাকেট পরা এক মানুষকে দেখে প্রতিযোগিতার প্রস্তাব করে।",
          "2. The wind blew cold wind, rain and a strong storm, but the man zipped up his jacket higher. — বাতাস ঠান্ডা বাতাস, বৃষ্টি ও প্রবল ঝড় বইল, কিন্তু মানুষ জ্যাকেট আরও চড়িয়ে নিল।",
          "3. Then the sun shone gently, stopped the rain, pulled the clouds apart and increased the temperature. — এরপর সূর্য কোমলভাবে আলো দিল, বৃষ্টি থামাল, মেঘ সরাল ও তাপ বাড়াল।",
          "4. The man began to sweat, removed his jacket and rested under the tallest tree. — মানুষ ঘামতে শুরু করে, জ্যাকেট খুলে সবচেয়ে উঁচু গাছের ছায়ায় বিশ্রাম নেয়।",
          "5. The sun won the contest because gentleness worked better than force. — কোমলতা জোরের চেয়ে বেশি কাজে লাগে বলে সূর্য প্রতিযোগিতা জিতে নেয়।"
        ],
        "conclusion_bn": "Moral: Kindness and gentle persuasion are stronger than anger and force. — নীতিকথা: দয়া ও কোমলতা রাগ ও জোরের চেয়ে শক্তিশালী।",
        "page": 106
      },
      {
        "prompt_bn": "Write a paragraph on 'Gentleness is Stronger than Force' in five sentences (5 marks).",
        "intro_bn": "Gentleness can win hearts, but force can make people more stubborn. — কোমলতা হৃদয় জয় করতে পারে, কিন্তু জোর মানুষকে আরও একগুঁয়ে করে তোলে।",
        "points_bn": [
          "1. In the story, the wind used force but the man only zipped his jacket tighter. — গল্পে বাতাস জোর খাটিয়েছিল, কিন্তু মানুষ জ্যাকেট আরও চেপে ধরেছিল।",
          "2. The sun used gentle warmth, and the man willingly removed his jacket. — সূর্য কোমল উষ্ণতা দিয়েছিল, মানুষ স্বেচ্ছায় জ্যাকেট খুলেছিল।",
          "3. In real life, angry words often create arguments, while kind words build friendship. — বাস্তব জীবনে রাগের কথা তর্ক বাড়ায়, আর ভদ্র কথা বন্ধুত্ব গড়ে।",
          "4. Parents and teachers win respect by being patient and loving, not by shouting. — বাবা-মা ও শিক্ষক ধৈর্য ও ভালোবাসা দিয়ে সম্মান অর্জন করেন, চিৎকার করে নয়।",
          "5. Therefore, we should solve problems with patience, kindness and clear words. — তাই ধৈর্য, দয়া ও স্পষ্ট কথায় সমস্যার সমাধান করা উচিত।"
        ],
        "conclusion_bn": "Gentle persuasion is truly more powerful than force. — কোমল persuasion সত্যিই জোরের চেয়ে বেশি শক্তিশালী।",
        "page": 108
      }
    ],
    "cqs": [
      {
        "stem": "Read the extract: The wind and the sun were having an argument about who was stronger. The wind said, 'I can blow trees to the ground! I can push ships across the ocean. I can make tornadoes!' The sun said, 'No, I am the most powerful!'",
        "subs": [
          {
            "label": "ক",
            "marks": 1,
            "prompt": "What were the wind and the sun arguing about?",
            "answer": "They were arguing about **who was stronger than the other**. — তারা কে বেশি শক্তিশালী তা নিয়ে তর্ক করছিল।"
          },
          {
            "label": "খ",
            "marks": 2,
            "prompt": "What did the wind claim it could do?",
            "answer": "The wind claimed it could blow trees to the ground, push ships across the ocean and make tornadoes.\nবাতাস দাবি করেছিল, সে গাছ মাটিতে ফেলে দিতে, জাহাজ চালাতে ও টর্নেডো বানাতে পারে।"
          },
          {
            "label": "গ",
            "marks": 3,
            "prompt": "What did the sun do to win the contest? Write three points.",
            "answer": "1. First, the sun shone enough to stop the rain and storm.\n2. Then it pulled the clouds apart and gently shone down on the man.\n3. It increased the temperature until the man began to sweat and removed his jacket.\nসূর্য বৃষ্টি-ঝড় থামিয়ে, মেঘ সরিয়ে কোমল আলো ও তাপ বাড়িয়ে মানুষকে জ্যাকেট খুলতে বাধ্য করে জিতেছিল।"
          },
          {
            "label": "ঘ",
            "marks": 4,
            "prompt": "What is the moral of the story? Write four sentences about how you can use it in your life.",
            "answer": "1. The story teaches us that kindness and gentleness are stronger than force.\n2. When I disagree with a friend, I will listen patiently instead of shouting.\n3. If a classmate is angry, I will speak softly and try to solve the problem calmly.\n4. I will remember that force can make people stubborn, while love can win their hearts.\nগল্পের শিক্ষা—জোরের চেয়ে দয়া ও কোমলতা বেশি শক্তিশালী; বন্ধুদের সাথে ধৈর্য ধরে কথা বললে সমস্যা সহজে সমাধান হয়।"
          }
        ],
        "page": 106,
        "quote": "having an argument"
      },
      {
        "stem": "Read the extract: They saw a man walking along the road in his winter jacket. The wind blew a gust of cold wind at the man. The man kept shivering and zipped up his jacket. Then it started raining and the wind blew even harder. The man zipped the jacket higher to cover his nose.",
        "subs": [
          {
            "label": "ক",
            "marks": 1,
            "prompt": "What was the man wearing?",
            "answer": "The man was wearing a **winter jacket**. — লোকটি শীতের জ্যাকেট পরেছিল।"
          },
          {
            "label": "খ",
            "marks": 2,
            "prompt": "What did the man do when the wind blew strongly?",
            "answer": "The man kept shivering and zipped up his jacket. When the wind blew even harder, he zipped the jacket higher to cover his nose.\nপ্রচণ্ড ঠান্ডা বাতাসে লোকটি কাঁপতে কাঁপতে জ্যাকেট আরও চড়িয়ে নিল এবং নাক ঢাকতে আরও উঁচু করে টেনে নিল।"
          },
          {
            "label": "গ",
            "marks": 3,
            "prompt": "Why did the man finally take off his jacket?",
            "answer": "The sun stopped the rain and storm, pulled the clouds apart and shone gently. It increased the temperature until the man felt hot, began to sweat and removed his jacket.\nসূর্য কোমলভাবে তাপ বাড়ালে মানুষটি গরম অনুভব করে ঘামতে শুরু করল এবং জ্যাকেট খুলে ফেলল।"
          },
          {
            "label": "ঘ",
            "marks": 4,
            "prompt": "If you were the man in the story, how would you feel about the sudden change in weather? Write four sentences.",
            "answer": "1. I would be surprised to see the weather change from a cold storm to a hot sunny day in a few minutes.\n2. I would feel confused and wonder why the weather was so strange.\n3. I would feel relieved when the gentle sunlight warmed my body.\n4. I would take off my jacket, sit under a tall tree and rest for a while.\nহঠাৎ আবহাওয়া বদলে যাওয়ায় আমি অবাক ও বিভ্রান্ত হতাম, কোমল রোদে স্বস্তি পেতাম এবং গাছের ছায়ায় বিশ্রাম নিতাম।"
          }
        ],
        "page": 107,
        "quote": "zipped the jacket higher to cover his nose"
      },
      {
        "stem": "Read these adjective forms: strong — stronger — strongest; happy — happier — happiest; good — better — best; careful — more careful — most careful.",
        "subs": [
          {
            "label": "ক",
            "marks": 1,
            "prompt": "What is the comparative and superlative form of 'strong'?",
            "answer": "The comparative form of strong is **stronger**, and the superlative form is **strongest**. — strong → stronger → strongest."
          },
          {
            "label": "খ",
            "marks": 2,
            "prompt": "Write the comparative and superlative forms of 'happy' and 'good'.",
            "answer": "happy → **happier** → **happiest**\ngood → **better** → **best**\nhappy-তে y মুছে i হয়; good একটি irregular adjective।"
          },
          {
            "label": "গ",
            "marks": 3,
            "prompt": "Make three sentences using the comparative or superlative forms of 'strong', 'fast' and 'careful'.",
            "answer": "1. Kabir is **stronger** than Sumon.\n2. The cheetah is the **fastest** animal in the jungle.\n3. Mina is **more careful** than her brother.\nতুলনায় comparative (stronger/faster) এবং সবার মধ্যে শ্রেষ্ঠ বোঝাতে superlative (fastest/most careful) ব্যবহৃত হয়।"
          },
          {
            "label": "ঘ",
            "marks": 4,
            "prompt": "Compare yourself with a friend using four sentences with comparative adjectives.",
            "answer": "1. I am taller than my friend Rafi.\n2. Rafi is stronger than me, because he plays football every day.\n3. I am more attentive than Rafi in the classroom.\n4. Rafi is faster than me in running, but I am better at chess.\nআমি রাফির চেয়ে লম্বা, রাফি আমার চেয়ে শক্তিশালী, আমি ক্লাসে বেশি মনোযোগী এবং দাবায় ভালো—এভাবেই তুলনা করা যায়।"
          }
        ],
        "page": 110,
        "quote": "strong — stronger — strongest"
      }
    ]
  }
};

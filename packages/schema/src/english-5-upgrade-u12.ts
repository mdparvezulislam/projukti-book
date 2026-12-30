import type { EnglishUpgrade } from "./english-5-upgrade-model.js";

/** Unit 12 final enrichment — healthy-food answers, extra questions, and three CQs. */
export const ENGLISH_5_UPGRADE_U12: Record<string, EnglishUpgrade> = {
  "en5-u12": {
    "summary_sections": [
      {
        "heading_bn": "Book Activities 1.1, 2.1–2.4 & 3.3.1: Food Lists, Frequency Adverbs, Advice and Modal Answers (বই: p.61–68)",
        "pdf_page": 67,
        "points_bn": [
          "1.1 Grocery-shop food names (p.61): rice, fish, meat, milk, eggs, bread, bananas, mangoes, vegetables, potatoes, lentils, oil, sugar, salt and spices. — মুদি দোকানে পাওয়া খাবারের নামগুলো ইংরেজিতে লেখা ও উচ্চারণ করা শেখো।",
          "2.1 Healthy foods: bread, banana, noodles with sliced eggs and green vegetables, fresh fruits and vegetables. Unhealthy foods: chicken burger, sweet cake, sugary juice, junk food. — স্বাস্থ্যকর খাবারে ভিটামিন, শক্তি ও পুষ্টি আছে; জাঙ্ক ফুড ও অতিরিক্ত মিষ্টি খাবার শরীরের জন্য ক্ষতিকর।",
          "2.3 Frequency adverbs from the conversation: **always, regularly, sometimes, often, usually**। — এগুলো বলে খাবার কত ঘন ঘন খাওয়া হয়।",
          "2.4 Advice sentences from the conversation: 'You shouldn't eat them too often.' | 'You also should try.' | 'We must wash vegetables properly before cooking.' — উপদেশে should/shouldn't এবং বাধ্যতামূলক কাজে must ব্যবহৃত হয়।",
          "3.3.1 Nusair's letter modal answers: My mom says that we **should** try to stay strong and healthy. We **shouldn't** eat junk food because it can make us sick. We **should** take plenty of fruits and vegetables because they give us energy. We **must** drink pure water. I think you **should** follow this advice too. — এই বাক্যগুলোতে উপদেশে should/shouldn't এবং অবশ্যই করতে হবে বোঝাতে must বসেছে।",
          "3.1.1 Nusair story adjectives: green grapes, leafy vegetables, fresh potatoes, mangoes were sweet, grapes were sour, French fries were crispy. — খাবারের রং, স্বাদ ও গুণ বোঝাতে adjective ব্যবহৃত হয়েছে।"
        ]
      }
    ],
    "vocab": [
      [
        "vitamins",
        "ভিটামিন (শরীরের পুষ্টি উপাদান)",
        68,
        "This banana has vitamins to give you energy."
      ],
      [
        "hastily",
        "তাড়াহুড়ো করে",
        68,
        "Eating hastily can cause a digestion problem."
      ],
      [
        "properly",
        "সঠিকভাবে / ভালোভাবে",
        68,
        "We must wash vegetables properly before cooking."
      ]
    ],
    "mcqs": [
      {
        "q": "Which of the following is a healthy food?",
        "opts": [
          "Chicken burger",
          "Sweet cake",
          "Bread and banana",
          "Sugary juice"
        ],
        "ans": 2,
        "expBn": "আলোচনায় রুটি ও কলাকে স্বাস্থ্যকর খাবার বলা হয়েছে; বার্গার, কেক ও মিষ্টি জুস জাঙ্ক ফুড।",
        "page": 67,
        "quote": "I have bread and banana today.",
        "diff": "easy"
      },
      {
        "q": "What does 'hastily' mean?",
        "opts": [
          "Slowly",
          "Too fast / hurriedly",
          "Carefully",
          "Quietly"
        ],
        "ans": 1,
        "expBn": "hastily অর্থ তাড়াহুড়ো করে—খুব দ্রুত খাওয়া বা কাজ করা।",
        "page": 68,
        "quote": "eating hastily",
        "diff": "easy"
      },
      {
        "q": "Which word is a modal verb?",
        "opts": [
          "properly",
          "must",
          "fresh",
          "banana"
        ],
        "ans": 1,
        "expBn": "must একটি modal verb; এটি অবশ্যই করতে হবে এমন বাধ্যতামূলক কাজ বোঝায়।",
        "page": 73,
        "quote": "We must wash vegetables properly",
        "diff": "easy"
      },
      {
        "q": "Which word tells HOW OFTEN Sarah eats homemade cakes?",
        "opts": [
          "sometimes",
          "fresh",
          "properly",
          "crispy"
        ],
        "ans": 0,
        "expBn": "sometimes (মাঝে মাঝে) একটি frequency adverb—কত ঘন ঘন খায় তা বোঝায়।",
        "page": 73,
        "quote": "sometimes",
        "diff": "medium"
      }
    ],
    "short_questions": [
      {
        "q": "Extra: What should we do before cooking vegetables and why?",
        "a": "We must wash vegetables properly before cooking, because dirty vegetables may contain dust and germs that can make us sick. — রান্নার আগে শাকসবজি ভালোভাবে ধুতে হবে, কারণ ধুলা ও জীবাণু থাকলে আমরা অসুস্থ হতে পারি।",
        "page": 73
      }
    ],
    "broad_questions": [
      {
        "prompt_bn": "Write a paragraph on 'Healthy Food Habit' in five sentences with Bangla meaning (5 marks).",
        "intro_bn": "A healthy food habit helps us grow strong, active and happy. — স্বাস্থ্যকর খাদ্যাভ্যাস আমাদের শক্ত, সক্রিয় ও সুখী হতে সাহায্য করে।",
        "points_bn": [
          "1. We should eat fresh fruits, leafy vegetables, eggs, milk and rice regularly. — আমাদের নিয়মিত তাজা ফল, শাকসবজি, ডিম, দুধ ও ভাত খাওয়া উচিত।",
          "2. We shouldn't eat junk food, burgers, sweet cakes and sugary juice too often. — জাঙ্ক ফুড, বার্গার, মিষ্টি কেক ও চিনিযুক্ত জুস বেশি খাওয়া উচিত নয়।",
          "3. We must wash vegetables properly before cooking and drink pure water every day. — রান্নার আগে শাকসবজি ভালোভাবে ধুতে হবে এবং প্রতিদিন বিশুদ্ধ পানি পান করতে হবে।",
          "4. We should never eat hastily, because eating too fast can cause a digestion problem. — কখনো তাড়াহুড়ো করে খাওয়া উচিত নয়; এতে হজমের সমস্যা হতে পারে।",
          "5. Eating healthy food regularly gives us vitamins, energy and protection from many diseases. — নিয়মিত স্বাস্থ্যকর খাবার আমাদের ভিটামিন, শক্তি ও রোগ প্রতিরোধ ক্ষমতা দেয়।"
        ],
        "conclusion_bn": "Therefore, we should avoid junk food and build a healthy food habit for a long, happy life. — তাই দীর্ঘ ও সুখী জীবনের জন্য জাঙ্ক ফুড এড়িয়ে স্বাস্থ্যকর খাদ্যাভ্যাস গড়ে তোলা উচিত।",
        "page": 68
      },
      {
        "prompt_bn": "Write a dialogue between two friends about the importance of eating healthy food (5 marks).",
        "intro_bn": "Rafi: Hello, Mina! You look weak today. Are you ill?",
        "points_bn": [
          "1. Mina: Yes, I ate too much junk food yesterday and now my stomach is upset. — মিনা: হ্যাঁ, গতকাল অনেক জাঙ্ক ফুড খেয়েছিলাম, এখন পেট খারাপ।",
          "2. Rafi: I'm sorry. You shouldn't eat burgers, chips and sweet cakes regularly. — রাফি: দুঃখিত। তুমি নিয়মিত বার্গার, চিপস ও মিষ্টি কেক খাওয়া উচিত নয়।",
          "3. Mina: What should I eat then? — মিনা: তাহলে কী খাব?",
          "4. Rafi: You should eat fresh fruits, green vegetables, eggs and bread. You must wash vegetables properly before cooking. — রাফি: তুমি তাজা ফল, শাকসবজি, ডিম ও রুটি খাও। রান্নার আগে শাকসবজি ভালোভাবে ধুবে।",
          "5. Mina: Thank you. I will also avoid eating hastily and drink pure water every day. — মিনা: ধন্যবাদ। আমি তাড়াহুড়ো করে খাওয়া এড়াব এবং প্রতিদিন বিশুদ্ধ পানি খাব।"
        ],
        "conclusion_bn": "Rafi: That's a good decision! Let's eat healthy food together. — রাফি: দারুণ সিদ্ধান্ত! চলো একসাথে স্বাস্থ্যকর খাবার খাই।",
        "page": 68
      }
    ],
    "cqs": [
      {
        "stem": "Read the extract: Sarah says, 'I wish to have a chicken burger for tiffin every day.' Mong says, 'If you eat them regularly, you'll get fat and sick.' Shihab says, 'You shouldn't eat them too often, Sarah.'",
        "subs": [
          {
            "label": "क",
            "marks": 1,
            "prompt": "What does Sarah want to eat every day?",
            "answer": "Sarah wants to eat a **chicken burger** for tiffin every day. — সারা প্রতিদিন টিফিনে চিকেন বার্গার খেতে চায়।"
          },
          {
            "label": "ख",
            "marks": 2,
            "prompt": "Why shouldn't Sarah eat chicken burgers every day?",
            "answer": "Chicken burgers are junk food. If she eats them regularly, she will get fat and sick. So she shouldn't eat them too often.\nচিকেন বার্গার জাঙ্ক ফুড; নিয়মিত খেলে শরীর মোটা ও অসুস্থ হতে পারে, তাই প্রতিদিন খাওয়া উচিত নয়।"
          },
          {
            "label": "ग",
            "marks": 3,
            "prompt": "Write three pieces of advice using should, shouldn't and must.",
            "answer": "1. **should:** You should eat fresh fruits and green vegetables regularly for vitamins and energy.\n2. **shouldn't:** You shouldn't eat sugary cakes, burgers and junk food too often.\n3. **must:** We must wash vegetables properly before cooking and drink pure water every day.\nএই তিনটি বাক্যে উপদেশ, নিষেধ ও অবশ্যই করণীয় বোঝানো হয়েছে।"
          },
          {
            "label": "घ",
            "marks": 4,
            "prompt": "Write four sentences about your own tiffin and how you keep it healthy.",
            "answer": "1. I bring bread, a banana and an egg for my tiffin every day.\n2. My mother sometimes prepares fresh vegetable khichuri for me.\n3. I always wash my hands before eating and never eat hastily.\n4. I avoid sweet cakes and sugary juice because they are not good for my health.\nআমার টিফিনে রুটি, কলা ও ডিম থাকে; মা মাঝে মাঝে শাকসবজির খিচুড়ি বানান; আমি খাওয়ার আগে হাত ধুই এবং মিষ্টি খাবার এড়িয়ে চলি।"
          }
        ],
        "page": 67,
        "quote": "chicken burger"
      },
      {
        "stem": "Read the extract: Nusair picked some yellow mangoes and some grapes. He also bought vegetables and potatoes. The mangoes were sweet, but the grapes were sour. He added sugar to the grapes and made juice. His mother made French fries with the potatoes.",
        "subs": [
          {
            "label": "क",
            "marks": 1,
            "prompt": "What did Nusair pick first from the grocery shop?",
            "answer": "Nusair picked some **yellow mangoes** first. — নুসাইর প্রথমে কিছু পাকা হলুদ আম নিয়েছিল।"
          },
          {
            "label": "ख",
            "marks": 2,
            "prompt": "How were the mangoes and the grapes?",
            "answer": "The mangoes were **sweet**, but the grapes were **sour**. Nusair added sugar to the grapes and blended them to make juice.\nআমগুলো মিষ্টি ছিল, কিন্তু আঙুর ছিল টক; নুসাইর আঙুরে চিনি মিশিয়ে জুস বানিয়েছিল।"
          },
          {
            "label": "ग",
            "marks": 3,
            "prompt": "Make sentences with these adjectives: tasty, fresh, crispy.",
            "answer": "1. Ripe mangoes are **tasty**.\n2. I bought some **fresh** vegetables from the market.\n3. The French fries were very **crispy**.\nAdjective বিশেষ্যের গুণ, স্বাদ বা অবস্থা বর্ণনা করে।"
          },
          {
            "label": "घ",
            "marks": 4,
            "prompt": "Write four sentences about a healthy breakfast you would like to eat.",
            "answer": "1. I would like to eat bread, an egg and a banana for my healthy breakfast.\n2. I would drink a glass of fresh milk instead of sugary juice.\n3. I would add some leafy green vegetables to my plate.\n4. I would wash my hands properly and eat slowly without haste.\nআমি সকালে রুটি, ডিম, কলা, দুধ ও শাকসবজি খাব এবং ধীরে ধীরে পরিষ্কারভাবে খাব।"
          }
        ],
        "page": 71,
        "quote": "mangoes were sweet"
      },
      {
        "stem": "Read the extract: 'We should try to stay strong and healthy. We shouldn't eat junk food because it can make us sick. We should take plenty of fruits and vegetables because they give us energy. We must drink pure water.'",
        "subs": [
          {
            "label": "क",
            "marks": 1,
            "prompt": "Which modal verb is used for something compulsory?",
            "answer": "**Must** is used when something is compulsory to follow. — অবশ্যই করতে হবে এমন কাজে must ব্যবহৃত হয়।"
          },
          {
            "label": "ख",
            "marks": 2,
            "prompt": "Write two sentences of advice from the extract using should and shouldn't.",
            "answer": "1. We **should** take plenty of fruits and vegetables.\n2. We **shouldn't** eat junk food because it can make us sick.\nshould উপদেশ দেয়, shouldn't নিষেধ বোঝায়।"
          },
          {
            "label": "ग",
            "marks": 3,
            "prompt": "Identify whether the underlined words are adjectives or adverbs: (i) fresh banana (ii) wash properly (iii) crispy fries.",
            "answer": "1. fresh banana → **adjective** (describes the noun 'banana')\n2. wash properly → **adverb** (describes how we wash)\n3. crispy fries → **adjective** (describes the noun 'fries')\nবিশেষ্যের গুণ বোঝায় adjective, আর ক্রিয়ার ধরন বোঝায় adverb।"
          },
          {
            "label": "घ",
            "marks": 4,
            "prompt": "Write a letter to your cousin advising him to eat healthy food and avoid junk food.",
            "answer": "12 May 2027\nDear Mamun,\nI am sorry to hear that you often fall sick after eating junk food. You shouldn't eat burgers, chips and sweet cakes regularly. You should eat fresh fruits, leafy vegetables, eggs and rice every day. Remember to wash vegetables properly and never eat hastily. You must drink pure water and take regular exercise. I hope you will follow my advice and stay healthy.\nYours lovingly,\nRina\nস্বাস্থ্যকর খাবার ও সঠিক অভ্যাস গড়তে চাচাতো ভাইকে সুন্দর পরামর্শ দেওয়া হয়েছে।"
          }
        ],
        "page": 74,
        "quote": "We must wash vegetables properly"
      }
    ]
  }
};

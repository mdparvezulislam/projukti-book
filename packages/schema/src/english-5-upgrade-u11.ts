import type { EnglishUpgrade } from "./english-5-upgrade-model.js";

/** Unit 11 final enrichment — requests, directions, extra questions, three CQs. */
export const ENGLISH_5_UPGRADE_U11: Record<string, EnglishUpgrade> = {
  "en5-u11": {
    "summary_sections": [
      {
        "heading_bn": "Book Activities 1.1, 2.1–2.4 & 4.3: Requests, Directions and Map Work (বই: p.54–60)",
        "pdf_page": 60,
        "points_bn": [
          "1.1 Picture-talk (p.54): a. I see two students, Salma and Mamun, talking in the classroom. b. They are talking about a pencil, a sharpener and a drawing book. c. We can request someone by saying 'Excuse me. Could you ... please?' — ছবিতে সালমা ও মামুন পেন্সিল, শার্পনার ও আঁকার খাতা নিয়ে কথা বলছে; ভদ্র অনুরোধে Excuse me ও Could you ... please? ব্যবহার করা যায়।",
          "2.1 Request sentences from the conversation: 'Can I use your sharpener, please?' (example), 'Can I see the pictures you have coloured?', 'Can you suggest a place where I can buy this?', 'Could you tell me how to get there?'",
          "2.3 Direction phrases from the conversation: 'Go straight', 'turn left on the College Road', 'It is on the College Road, next to the government college', 'The library will be on your right.' 2.4 আরও phrases: Turn right. Go to the left. Go to the right. At your right. At your left. Opposite to the park. Behind the school.",
          "4.3 Map work: Start from the point marked 'Start journey'. Walk straight along the road, then turn right at the first crossing and turn left at the next corner. The English Language Club is on your right. — ম্যাপের 'Start journey' বিন্দু থেকে সোজা হেঁটে প্রথম মোড়ে ডানে এবং পরের মোড়ে বামে ঘুরলে ডান দিকে English Language Club পাওয়া যাবে।"
        ]
      }
    ],
    "vocab": [
      [
        "request",
        "অনুরোধ",
        63,
        "We make requests politely."
      ],
      [
        "direction",
        "দিকনির্দেশনা",
        64,
        "Mamun gave directions to Salma."
      ],
      [
        "preposition",
        "পদান্বয়ী অব্যয় (স্থান বোঝায়)",
        64,
        "We use prepositions to show location."
      ]
    ],
    "mcqs": [
      {
        "q": "Which is the MOST polite way to ask for a pencil?",
        "opts": [
          "Give me a pencil.",
          "Excuse me. Could you lend me a pencil, please?",
          "I want your pencil now.",
          "Bring a pencil."
        ],
        "ans": 1,
        "expBn": "Excuse me দিয়ে দৃষ্টি আকর্ষণ করে Could you ... please? দিয়ে ভদ্র অনুরোধ করা সবচেয়ে ভদ্র ও সঠিক।",
        "page": 63,
        "quote": "Could you please",
        "diff": "easy"
      },
      {
        "q": "How did Mamun say 'no' politely to Salma's request for a sharpener?",
        "opts": [
          "No, go away.",
          "I'm sorry. I don't have a sharpener.",
          "Don't ask me.",
          "Never."
        ],
        "ans": 1,
        "expBn": "বইয়ে মামুন বলে, ‘I'm sorry. I don't have a sharpener.’ — ভদ্রভাবে কারণসহ অনুরোধ প্রত্যাখ্যান করা হয়েছে।",
        "page": 60,
        "quote": "I'm sorry. I don't have a sharpener.",
        "diff": "easy"
      },
      {
        "q": "Where is the City Library?",
        "opts": [
          "Behind the City School",
          "On College Road, next to the government college",
          "Opposite the railway station",
          "Outside the town"
        ],
        "ans": 1,
        "expBn": "মামুন জানায়, সিটি লাইব্রেরি কলেজ রোডে সরকারি কলেজের পাশে।",
        "page": 61,
        "quote": "on the College Road, next to the government college",
        "diff": "easy"
      },
      {
        "q": "Which preposition completes: 'The library is ___ your right.'?",
        "opts": [
          "in",
          "on",
          "at",
          "under"
        ],
        "ans": 1,
        "expBn": "দিক বোঝাতে ‘on your right’ বলা হয়—তোমার ডান দিকে।",
        "page": 61,
        "quote": "The library will be on your right.",
        "diff": "medium"
      }
    ],
    "short_questions": [
      {
        "q": "Extra: What did Mamun say when Salma asked for a sharpener?",
        "a": "Mamun said politely, 'I'm sorry. I don't have a sharpener.' He refused the request politely and gave a reason. — মামুন ভদ্রভাবে বলেছিল, ‘দুঃখিত, আমার কাছে শার্পনার নেই।’",
        "page": 60
      }
    ],
    "broad_questions": [
      {
        "prompt_bn": "Write a dialogue between you and a stranger asking for directions to your nearest hospital. Use polite requests and direction phrases (5 marks).",
        "intro_bn": "Me: Excuse me, sir. Could you please tell me how to get to the nearest hospital?",
        "points_bn": [
          "1. Stranger: Sure. Go straight along this road and turn left at the first crossing. — আগন্তুক: অবশ্যই। এই রাস্তা ধরে সোজা গিয়ে প্রথম মোড়ে বামে ঘুরুন।",
          "2. Me: Is it far from here? — আমি: এখান থেকে কি অনেক দূরে?",
          "3. Stranger: No, it is not far. After turning left, go straight for about five minutes. — আগন্তুক: না, বেশি দূরে নয়। বামে ঘুরে প্রায় পাঁচ মিনিট সোজা যান।",
          "4. Me: On which side will I find it? — আমি: এটি কোন দিকে পাব?",
          "5. Stranger: The hospital is on your right, opposite the big park. You will see a red sign. — আগন্তুক: হাসপাতাল ডান দিকে, বড় পার্কের বিপরীতে। লাল সাইন দেখতে পাবেন।"
        ],
        "conclusion_bn": "Me: Thank you very much for your kind help. / Stranger: You're welcome. — ভদ্র অনুরোধ, স্পষ্ট দিকনির্দেশ ও ধন্যবাদ দিয়ে সংলাপ শেষ হয়েছে।",
        "page": 63
      },
      {
        "prompt_bn": "Write a polite dialogue at a pharmacy asking for medicines (5 marks).",
        "intro_bn": "Customer: Excuse me. Could you please help me? I have a prescription from a doctor.",
        "points_bn": [
          "1. Pharmacist: Of course. May I see the prescription, please? — ফার্মাসিস্ট: অবশ্যই। দয়া করে প্রেসক্রিপশনটি দেখব?",
          "2. Customer: Here it is. Could you give me these medicines? — গ্রাহক: এই যে। দয়া করে ওষুধগুলো দেবেন?",
          "3. Pharmacist: Sure. Do you need anything else? — ফার্মাসিস্ট: নিশ্চয়ই। আর কিছু লাগবে?",
          "4. Customer: No, thank you. Could you tell me how many times a day I should take them? — গ্রাহক: না, ধন্যবাদ। দিনে কতবার খাব বলবেন?",
          "5. Pharmacist: Take one tablet twice a day after meals. — ফার্মাসিস্ট: প্রতিদিন খাবারের পর দুইবার একটি করে ট্যাবলেট নেবেন।"
        ],
        "conclusion_bn": "Customer: Thank you for your help. — অনুরোধ, স্পষ্ট প্রশ্ন ও ভদ্র উত্তরেই একটি ভালো কথোপকথন হয়।",
        "page": 66
      }
    ],
    "cqs": [
      {
        "stem": "Read the extract: Salma: Excuse me. Do you have an extra pencil? Mamun: Sure, Salma. Here you are. Salma: Thanks. Can I use your sharpener, please? I have forgotten to bring mine. Mamun: I'm sorry. I don't have a sharpener.",
        "subs": [
          {
            "label": "ক",
            "marks": 1,
            "prompt": "What did Salma forget to bring?",
            "answer": "Salma forgot to bring her **sharpener** to class. — সালমা তার শার্পনার (পেন্সিল কাটার) ক্লাসে আনতে ভুলে গিয়েছিল।"
          },
          {
            "label": "খ",
            "marks": 2,
            "prompt": "Write two polite requests Salma made to Mamun.",
            "answer": "1. **Do you have an extra pencil?** — a polite request for a pencil.\n2. **Can I use your sharpener, please?** — a polite request to borrow his sharpener.\nদুটি অনুরোধেই সালমা ভদ্রভাবে প্রশ্ন করেছে এবং দ্বিতীয়টিতে please যোগ করেছে।"
          },
          {
            "label": "গ",
            "marks": 3,
            "prompt": "How can we make a polite request and respond to it? Write three points with examples.",
            "answer": "1. Start with **Excuse me** to draw the person's attention: 'Excuse me, could you ...?'\n2. Use **Can I / Could I / Could you / Would you ... please?**: 'Could you please tell me how to get there?'\n3. If you agree, say **Sure / Of course / Here you are**. If you cannot, say **I'm sorry, I don't have it** and give a reason.\nভদ্র অনুরোধে Excuse me ও please ব্যবহার করতে হয়; রাজি হলে Sure, না পারলে দুঃখ প্রকাশ করে কারণ জানাতে হয়।"
          },
          {
            "label": "ঘ",
            "marks": 4,
            "prompt": "Write a dialogue between you and a shopkeeper asking for a notebook and a pen. Use polite requests.",
            "answer": "Me: Excuse me. Could you please show me a notebook?\nShopkeeper: Sure. Here is a nice notebook.\nMe: Thank you. Could you also give me a blue pen, please?\nShopkeeper: Of course. Here you are.\nMe: How much do they cost?\nShopkeeper: The notebook costs 50 taka and the pen 15 taka.\nMe: Here is 65 taka. Thank you for your help.\nShopkeeper: You're welcome.\nভদ্র অনুরোধ, স্পষ্ট প্রশ্ন ও ধন্যবাদ—সবই এই দোকানের কথোপকথনে রয়েছে।"
          }
        ],
        "page": 60,
        "quote": "Can I use your sharpener, please?"
      },
      {
        "stem": "Read the extract: Mamun: It is on College Road, next to the government college. Go straight and then turn left on the College Road. The library will be on your right. Salma: Thanks for your help, Mamun.",
        "subs": [
          {
            "label": "ক",
            "marks": 1,
            "prompt": "Where is the City Library located?",
            "answer": "The City Library is on **College Road, next to the government college**. — সিটি লাইব্রেরি কলেজ রোডে সরকারি কলেজের পাশে অবস্থিত।"
          },
          {
            "label": "খ",
            "marks": 2,
            "prompt": "What directions did Mamun give Salma to reach the library?",
            "answer": "Mamun said: 'Go straight and then turn left on the College Road. The library will be on your right.'\nমামুন বলল, সোজা গিয়ে কলেজ রোডে বামে ঘুরলে লাইব্রেরি ডান পাশে পড়বে।"
          },
          {
            "label": "গ",
            "marks": 3,
            "prompt": "Write three sentences giving directions to your school from your home.",
            "answer": "1. Go straight along the main road from my home.\n2. Turn right at the first crossing and walk for two minutes.\n3. My school is on your left, opposite the green park.\nআমার বাড়ি থেকে মূল রাস্তা ধরে সোজা গিয়ে প্রথম মোড়ে ডানে ঘুরলে দুপুরের মধ্যে স্কুল বাম দিকে পড়বে।"
          },
          {
            "label": "ঘ",
            "marks": 4,
            "prompt": "Suppose a new student asks you how to get to the school library. Write four clear sentences using prepositions of place.",
            "answer": "1. Go straight along this corridor and turn left at the corner.\n2. Walk past the science room, and you will see a big blue door.\n3. The school library is next to the head teacher's office.\n4. It is opposite the computer lab, and the reading tables are inside the first room.\nনতুন শিক্ষার্থীকে করিডোর, মোড়, দরজা, পাশের অফিস ও বিপরীত ল্যাবের কথা বলে স্পষ্ট দিকনির্দেশ দেওয়া হয়েছে।"
          }
        ],
        "page": 61,
        "quote": "on the College Road"
      },
      {
        "stem": "Read the sentences: a. The jeep is in front of the house. b. The school is opposite to the park. c. The cow is next to the cow-shed. d. The girl is behind the tree. e. The butterflies are outside the window.",
        "subs": [
          {
            "label": "ক",
            "marks": 1,
            "prompt": "What does the preposition 'behind' mean?",
            "answer": "'Behind' means at the back of something. — behind অর্থ কোনো কিছুর পেছনে।"
          },
          {
            "label": "খ",
            "marks": 2,
            "prompt": "Which prepositions complete the sentences? (i) The school is ___ the park. (ii) The butterflies are ___ the window.",
            "answer": "1. The school is **opposite to** the park.\n2. The butterflies are **outside** the window.\nopposite to অর্থ বিপরীতে, outside অর্থ বাইরে।"
          },
          {
            "label": "গ",
            "marks": 3,
            "prompt": "Fill in the blanks with appropriate prepositions: How do I get ___ the public library? Go ___ the end ___ this road and turn right. You will find the library ___ your left.",
            "answer": "How do I get **to** the public library? Go **to** the end **of** this road and turn right. You will find the library **on** your left.\n‘get to’ গন্তব্যে পৌঁছানো, ‘at the end of’ রাস্তার শেষ প্রান্তে এবং ‘on your left’ বাম দিকে বোঝায়।"
          },
          {
            "label": "ঘ",
            "marks": 4,
            "prompt": "Write four sentences using the prepositions behind, next to, opposite to and in front of about places in your school.",
            "answer": "1. Our library is **next to** the head teacher's office.\n2. The school garden is **in front of** the main building.\n3. The playground is **behind** our classroom.\n4. The computer lab is **opposite to** the library.\nএই বাক্যগুলোতে প্রতিটি preposition স্থান বা অবস্থান স্পষ্টভাবে বোঝাচ্ছে।"
          }
        ],
        "page": 65,
        "quote": "opposite to, next to, near, behind"
      }
    ]
  }
};

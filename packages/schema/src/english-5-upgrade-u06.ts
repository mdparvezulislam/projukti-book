import type { EnglishUpgrade } from "./english-5-upgrade-model.js";

/** Unit 6 final enrichment — email answers, extra questions, and three full-mark CQs. */
export const ENGLISH_5_UPGRADE_U06: Record<string, EnglishUpgrade> = {
  "en5-u06": {
    "summary_sections": [
      {
        "heading_bn": "Book Activities 1.1 & 2.1: Picture Talk and Email Gap-fill (বই: p.30, p.32)",
        "pdf_page": 36,
        "points_bn": [
          "1.1 Picture-talk (p.30): i. I see different ways people communicate: a letter, a mobile phone, a computer and the internet. ii. All of them carry messages from one person to another. iii. I communicate with my friends by mobile phone and email. — ছবিগুলোতে চিঠি, মোবাইল, কম্পিউটার ও ইন্টারনেট দেখা যায়; সবগুলোর কাজই একজনের বার্তা অন্যজনের কাছে পৌঁছানো।",
          "2.1 Fill in the blanks from Intan's email: a. Intan is from **Indonesia**. b. **Bali** is a popular beach in the world. c. Indonesia is a large country with many **islands**. d. Nasi goreng is a traditional **food** of Indonesia. e. Eid-ul-Fitr and Independence Day are grand **festivals** in Indonesia.",
          "Email-এর ৯টি অংশ (Activity 3.1): 1. Email address (To box) 2. Subject 3. Greeting 4. First paragraph 5. Body 6. Last paragraph 7. End the email 8. Type your name 9. Press 'Send'। — এই ধাপগুলো সঠিক ক্রমে অনুসরণ করলে ইমেইল স্পষ্ট ও ভদ্র হয়।",
          "ভালো ইমেইলের বৈশিষ্ট্য: Subject সংক্ষিপ্ত ও বিষয়বস্তুর সাথে মিলিয়ে লেখো; greeting-এ Dear + নাম; প্রথম অনুচ্ছেদে লেখার উদ্দেশ্য; body-তে মূল তথ্য; শেষে Take care/write back soon; friend-এর জন্য 'Your friend' এবং নিজের নাম; শেষে Send-এ ক্লিক করো।"
        ]
      }
    ],
    "vocab": [
      [
        "island",
        "দ্বীপ",
        37,
        "Indonesia has more than 17,000 islands."
      ],
      [
        "traditional",
        "ঐতিহ্যবাহী",
        37,
        "Indonesia is famous for its traditional dances."
      ],
      [
        "capital",
        "রাজধানী",
        37,
        "Jakarta is the capital city of Indonesia."
      ]
    ],
    "mcqs": [
      {
        "q": "What is the capital city of Indonesia?",
        "opts": [
          "Bali",
          "Jakarta",
          "Sumatra",
          "Kalimantan"
        ],
        "ans": 1,
        "expBn": "ইমেইলে লেখা আছে ‘I live in Jakarta, the capital city of Indonesia.’",
        "page": 37,
        "quote": "Jakarta, the capital city of Indonesia",
        "diff": "easy"
      },
      {
        "q": "How many islands does Indonesia have?",
        "opts": [
          "More than 1,700",
          "More than 7,000",
          "More than 17,000",
          "Exactly 17,000"
        ],
        "ans": 2,
        "expBn": "Intan লিখেছে, ‘There are more than 17,000 islands.’ — ইন্দোনেশিয়ায় ১৭ হাজারেরও বেশি দ্বীপ আছে।",
        "page": 37,
        "quote": "more than 17,000 islands",
        "diff": "easy"
      },
      {
        "q": "What is nasi goreng like?",
        "opts": [
          "Fried rice",
          "Noodles",
          "Vegetable soup",
          "Fried fish"
        ],
        "ans": 0,
        "expBn": "Nasi goreng হলো ইন্দোনেশিয়ার ঐতিহ্যবাহী খাবার, যা দেখতে ও খেতে ফ্রায়েড রাইস (fried rice)-এর মতো।",
        "page": 37,
        "quote": "nasi goreng which is like fried rice",
        "diff": "easy"
      },
      {
        "q": "Which is the national language of Indonesia?",
        "opts": [
          "English",
          "Javanese",
          "Indonesian",
          "Bengali"
        ],
        "ans": 2,
        "expBn": "Intan লিখেছে, ‘Our national language is Indonesian but many people also speak local languages.’",
        "page": 37,
        "quote": "Our national language is Indonesian",
        "diff": "medium"
      }
    ],
    "short_questions": [
      {
        "q": "Extra: Which main islands of Indonesia are mentioned in the email?",
        "a": "The main islands mentioned in the email are Bali, Java, Sumatra and Kalimantan. — ইমেইলে উল্লিখিত প্রধান দ্বীপগুলো হলো বালি, জাভা, সুমাত্রা ও কালিমান্তান।",
        "page": 37
      }
    ],
    "broad_questions": [
      {
        "prompt_bn": "Write an email to Intan describing the beauty of Bangladesh in five sentences. Use the parts of an email correctly (5 marks).",
        "intro_bn": "To: intan@email.com | Subject: About my beautiful country Bangladesh | Dear Intan, I received your email and I am very happy to tell you about my country.",
        "points_bn": [
          "1. Bangladesh is a beautiful country in South Asia with many rivers and green fields. — বাংলাদেশ দক্ষিণ এশিয়ার একটি সুন্দর দেশ, যেখানে অনেক নদী ও সবুজ মাঠ আছে।",
          "2. Our capital city is Dhaka, and our national language is Bangla. — আমাদের রাজধানী ঢাকা এবং রাষ্ট্রভাষা বাংলা।",
          "3. Cox's Bazar is the longest natural sea beach in the world, and the Sundarbans is a wonderful mangrove forest. — কক্সবাজার পৃথিবীর দীর্ঘতম প্রাকৃতিক সমুদ্রসৈকত এবং সুন্দরবন একটি চমৎকার ম্যানগ্রোভ বন।",
          "4. We love rice, fish, pitha and many delicious foods, and we celebrate Eid-ul-Fitr, Durga Puja and Pahela Baishakh with joy. — আমরা ভাত, মাছ, পিঠা ও সুস্বাদু খাবার ভালোবাসি এবং ঈদুল ফিতর, দুর্গাপূজা ও পহেলা বৈশাখ আনন্দে উদযাপন করি।",
          "5. I hope you will visit Bangladesh someday and enjoy its natural beauty. — আশা করি তুমি একদিন বাংলাদেশে আসবে এবং এর প্রাকৃতিক সৌন্দর্য উপভোগ করবে।"
        ],
        "conclusion_bn": "Take care and write back soon. Your friend, Shahin. — ভালো থেকো, তাড়াতাড়ি উত্তর দিও। তোমার বন্ধু শাহিন।",
        "page": 40
      }
    ],
    "cqs": [
      {
        "stem": "Read the extract: Intan lives in Jakarta, the capital city of Indonesia. Indonesia is a large country consisting of more than 17,000 islands. Bali is one of the most popular sea beaches in the world. The weather there is usually warm and sunny, so people love going to the beach.",
        "subs": [
          {
            "label": "ক",
            "marks": 1,
            "prompt": "Where does Intan live?",
            "answer": "Intan lives in **Jakarta**, the capital city of Indonesia. — ইনতান ইন্দোনেশিয়ার রাজধানী জাকার্তায় থাকে।"
          },
          {
            "label": "খ",
            "marks": 2,
            "prompt": "Name two main islands of Indonesia and one popular beach.",
            "answer": "Two main islands of Indonesia are Java and Sumatra. Other main islands are Bali and Kalimantan. **Bali** is one of the most popular sea beaches in the world.\nইন্দোনেশিয়ার প্রধান দ্বীপগুলোর মধ্যে জাভা ও সুমাত্রা; বালি পৃথিবীর সবচেয়ে জনপ্রিয় সমুদ্রসৈকতগুলোর একটি।"
          },
          {
            "label": "গ",
            "marks": 3,
            "prompt": "Why do people in Indonesia love going to the beach? Write three points.",
            "answer": "1. **Warm and sunny weather:** The weather there is usually warm and sunny throughout the year.\n2. **Beautiful sea beaches:** Bali is one of the most popular sea beaches in the world, with blue water and natural beauty.\n3. **Relaxation and enjoyment:** People can swim, play and spend happy time with family and friends on the beach.\nউষ্ণ ও রৌদ্রোজ্জ্বল আবহাওয়া, সুন্দর সৈকত এবং পরিবার-বন্ধুদের সাথে আনন্দ করার সুযোগের কারণে তারা সৈকতে যায়।"
          },
          {
            "label": "ঘ",
            "marks": 4,
            "prompt": "Suppose you are Shahin. Write four sentences to Intan about your country, Bangladesh.",
            "answer": "1. Bangladesh is a beautiful country with many rivers, green fields and friendly people.\n2. Our capital city is Dhaka, and we speak Bangla.\n3. Cox's Bazar, the longest natural sea beach in the world, and the Sundarbans are our great natural treasures.\n4. We celebrate Eid-ul-Fitr, Durga Puja and Pahela Baishakh with much joy, and we love eating rice, fish and pitha.\nবাংলাদেশের নদী, সবুজ মাঠ, কক্সবাজার ও সুন্দরবনের সৌন্দর্য এবং আমাদের উৎসব ও খাবারের কথা ইনতানকে জানানো হলো।"
          }
        ],
        "page": 37,
        "quote": "Jakarta, the capital city of Indonesia"
      },
      {
        "stem": "Read the extract: 'Dear Shahin, I am very happy to write to you about my country, Indonesia. ... Take care and write me back soon. Your friend, Intan'",
        "subs": [
          {
            "label": "ক",
            "marks": 1,
            "prompt": "What is Intan's email about?",
            "answer": "Intan's email is about her country, **Indonesia** — its islands, beaches, weather, language, food and festivals. — ইনতানের ইমেইলটি তার দেশ ইন্দোনেশিয়ার দ্বীপ, সৈকত, আবহাওয়া, ভাষা, খাবার ও উৎসব নিয়ে।"
          },
          {
            "label": "খ",
            "marks": 2,
            "prompt": "What does Intan want Shahin to do?",
            "answer": "Intan hopes that Shahin will visit Indonesia someday and enjoy the beauty of her country. She also asks Shahin to take care and write back soon.\nইনতান চায় শাহিন একদিন ইন্দোনেশিয়া ঘুরতে আসুক এবং সুন্দর দৃশ্য উপভোগ করুক; সে তাড়াতাড়ি উত্তর দেওয়ার অনুরোধও করেছে।"
          },
          {
            "label": "গ",
            "marks": 3,
            "prompt": "Name three parts of an email and explain what is written in them.",
            "answer": "1. **Subject:** A short sentence about the email, e.g. 'About my country Indonesia'.\n2. **Greeting:** A friendly opening, e.g. 'Dear Shahin'.\n3. **Body:** The main information the writer wants to share, e.g. about Indonesia's islands, food and festivals.\nএছাড়া email address (To), first paragraph, last paragraph, ending, name ও Send বাটনও email-এর গুরুত্বপূর্ণ অংশ।"
          },
          {
            "label": "ঘ",
            "marks": 4,
            "prompt": "Write an email to your friend describing a festival of Bangladesh.",
            "answer": "To: friend@email.com\nSubject: A festival of my country Bangladesh\nDear Rifat,\nI am very happy to tell you about a grand festival of Bangladesh. Eid-ul-Fitr is celebrated after the holy month of Ramadan. People wear new clothes, say prayers, visit relatives and share sweets. On Eid day, the roads and homes look bright and cheerful. Children get Eid gifts and everyone forgives one another. It is a festival of joy, unity and kindness.\nTake care and write back soon.\nYour friend,\nNabila\nউৎসবের নাম, কীভাবে উদযাপিত হয় এবং এর আনন্দের কথা ইমেইলে স্পষ্টভাবে লেখা হয়েছে।"
          }
        ],
        "page": 37,
        "quote": "write me back soon"
      },
      {
        "stem": "Read the extract: Indonesia is famous for its traditional dances and music. One of its favourite foods is nasi goreng. People also celebrate grand festivals like Eid-ul-Fitr and Independence Day.",
        "subs": [
          {
            "label": "ক",
            "marks": 1,
            "prompt": "What is the national language of Indonesia?",
            "answer": "The national language of Indonesia is **Indonesian**, though many people also speak local languages. — ইন্দোনেশিয়ার রাষ্ট্রভাষা ইন্দোনেশিয়ান; অনেকে স্থানীয় ভাষাও বলে।"
          },
          {
            "label": "খ",
            "marks": 2,
            "prompt": "Name two grand festivals of Indonesia.",
            "answer": "The two grand festivals of Indonesia are **Eid-ul-Fitr** and **Independence Day**. — ইন্দোনেশিয়ার দুটি বড় উৎসব হলো ঈদুল ফিতর ও স্বাধীনতা দিবস।"
          },
          {
            "label": "গ",
            "marks": 3,
            "prompt": "Why is food an important part of a country's culture? Write three points.",
            "answer": "1. **Identity:** Traditional food like nasi goreng gives a country its own identity and makes it known worldwide.\n2. **Family and friendship:** Families and friends eat together during festivals and happy moments.\n3. **History and tradition:** Recipes are passed from generation to generation, carrying stories of the past.\nঐতিহ্যবাহী খাবার দেশের পরিচয়, পারিবারিক বন্ধন ও পুরনো সংস্কৃতির ধারক।"
          },
          {
            "label": "ঘ",
            "marks": 4,
            "prompt": "Imagine you are a tour guide in Indonesia. Write four sentences inviting a visitor to your country.",
            "answer": "1. Welcome to Indonesia, a land of more than 17,000 beautiful islands!\n2. You can visit the sunny beaches of Bali and enjoy the warm weather every day.\n3. Do not forget to taste our traditional food, nasi goreng, and watch our dances and music.\n4. You will also love the joyful festivals, Eid-ul-Fitr and Independence Day.\nপর্যটককে ইন্দোনেশিয়ার দ্বীপ, বালির সৈকত, খাবার, নৃত্য-সংগীত ও উৎসবের আমন্ত্রণ জানানো হয়েছে।"
          }
        ],
        "page": 37,
        "quote": "traditional dances and music"
      }
    ]
  }
};

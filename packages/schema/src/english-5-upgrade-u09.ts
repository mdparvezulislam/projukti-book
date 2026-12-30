import type { EnglishUpgrade } from "./english-5-upgrade-model.js";

/** Unit 9 final enrichment — announcements, notices, extra questions, and three full-mark CQs. */
export const ENGLISH_5_UPGRADE_U09: Record<string, EnglishUpgrade> = {
  "en5-u09": {
    "summary_sections": [
      {
        "heading_bn": "Book Activities 1.1, 2.1, 3.1.1 & 3.2.1: All Announcement Questions Answered (বই: p.47–50)",
        "pdf_page": 53,
        "points_bn": [
          "1.1 Picture-talk (p.47): a. Yes, I have listened to announcements at a railway station, a bus terminal and a school. b. They tell passengers about trains, platforms, departure times and safety rules. — স্টেশন ও বিদ্যালয়ের ঘোষণাগুলো ট্রেন, প্ল্যাটফর্ম, ছাড়ার সময় ও নিরাপত্তা সম্পর্কে জানায়।",
          "2.1 Answers: a. The announcement is about the school's **annual sports day**. b. The girls' 100-metre race starts at **9:30 a.m.** c. The boys should go to the **east side of the field, marked with a red flag**. d. The blue flag is marked for boys' tennis ball throw. e. The girls should go to the **north side, marked with a yellow flag**. f. The main events are the **100-metre race** and the **tennis ball throw**.",
          "3.1.1 Answers: a. Nishat is taking the **Rangpur Express**. b. The train is going to **Dhaka**. c. She should go to **Platform Number 2**. d. The train will leave in **15 minutes**.",
          "3.2.1 Answers: a. The metro train is going to **Uttara North**. b. The next station is **Bangladesh Secretariat**. c. The doors will open on the **left side**. d. Rahat should take **all his belongings** with him before getting off, and mind the gap.",
          "4.1 Notice clues (p.51): write about stories, rhymes, poems and jokes; mention the number of words; give the submission date; invite students to submit writings for the Wall Magazine. — ওয়াল ম্যাগাজিনের জন্য গল্প, ছড়া, কবিতা ও কৌতুক লেখা জমা দেওয়ার নোটিশ; শব্দসংখ্যা ও জমা দেওয়ার তারিখ উল্লেখ করতে হবে।",
          "Exam tip: In announcement questions, first note the name, time, place, platform or flag colour, then the safety instruction. — ঘোষণার প্রশ্নে আগে নাম, সময়, স্থান/প্ল্যাটফর্ম/পতাকা এবং নিরাপত্তা নির্দেশ আলাদা করে নোট করো।",
          "Quick check: 9:30 a.m. = half past nine; 9:45 a.m. = quarter to ten; 10:15 a.m. = quarter past ten; 10:30 a.m. = half past ten। — এই সময়গুলো ইংরেজি কথায় ও ডিজিটাল ঘড়িতে দুভাবে চিনে রাখো।"
        ]
      }
    ],
    "vocab": [
      [
        "announcement",
        "ঘোষণা",
        53,
        "Listen to the announcement at a railway station."
      ],
      [
        "platform",
        "প্ল্যাটফর্ম / রেলপথের পাশের ধাপ",
        55,
        "The train is ready for boarding on Platform Number 2."
      ],
      [
        "belongings",
        "ব্যক্তিগত জিনিসপত্র",
        56,
        "Please take all your belongings with you."
      ]
    ],
    "mcqs": [
      {
        "q": "When does the girls' 100-metre race start?",
        "opts": [
          "9:15 a.m.",
          "9:30 a.m.",
          "9:45 a.m.",
          "10:15 a.m."
        ],
        "ans": 1,
        "expBn": "ঘোষণায় বলা হয়েছে, মেয়েদের ১০০ মিটার দৌড় সকাল সাড়ে নয়টায় (9:30 a.m.) শুরু হবে।",
        "page": 54,
        "quote": "at half past nine (9:30 a.m.)",
        "diff": "easy"
      },
      {
        "q": "Which colour flag marks the area for girls' tennis ball throw?",
        "opts": [
          "Green",
          "Red",
          "Blue",
          "Yellow"
        ],
        "ans": 3,
        "expBn": "মেয়েদের টেনিস বল থ্রো মাঠের উত্তর দিকে হলুদ পতাকায় (yellow flag) হবে।",
        "page": 54,
        "quote": "yellow flag marked north side",
        "diff": "medium"
      },
      {
        "q": "On which platform is the Rangpur Express ready for boarding?",
        "opts": [
          "Platform 1",
          "Platform 2",
          "Platform 3",
          "Platform 4"
        ],
        "ans": 1,
        "expBn": "রংপুর এক্সপ্রেস ২ নম্বর প্ল্যাটফর্মে বোর্ডিংয়ের জন্য প্রস্তুত।",
        "page": 55,
        "quote": "Platform Number 2",
        "diff": "easy"
      },
      {
        "q": "What is the next station of the metro train?",
        "opts": [
          "Motijheel",
          "Uttara North",
          "Bangladesh Secretariat",
          "Agargaon"
        ],
        "ans": 2,
        "expBn": "মেট্রোর পরবর্তী স্টেশন বাংলাদেশ সচিবালয়; শেষ গন্তব্য উত্তরা নর্থ।",
        "page": 56,
        "quote": "Next station is Bangladesh Secretariat.",
        "diff": "medium"
      }
    ],
    "short_questions": [
      {
        "q": "Extra: What are the main events announced for the annual sports day?",
        "a": "The main events announced for the annual sports day are the 100-metre race and the tennis ball throw for both boys and girls. — বার্ষিক ক্রীড়া দিবসের প্রধান ইভেন্ট দুটি হলো ১০০ মিটার দৌড় ও টেনিস বল থ্রো (ছেলে-মেয়ে উভয়ের জন্য)।",
        "page": 54
      },
      {
        "q": "Extra: What should Rahat do before getting off the metro train?",
        "a": "Rahat should stand clear of the doors, mind the gap and remember to take all his belongings with him before getting off. — রাহাতকে দরজা থেকে সরে থাকতে, ফাঁকটি খেয়াল রাখতে এবং নামার আগে সব জিনিসপত্র সঙ্গে নিতে হবে।",
        "page": 56
      }
    ],
    "broad_questions": [
      {
        "prompt_bn": "Write a notice for your school notice board inviting students to take part in the Annual Sports Day (5 marks).",
        "intro_bn": "GOVERNMENT PRIMARY SCHOOL, DHAKA | NOTICE | Date: 10 January 2027 | Subject: Annual Sports Day.",
        "points_bn": [
          "1. All students of Class Five are informed that our school's Annual Sports Day will be held on 25 January 2027. — পঞ্চম শ্রেণির সব শিক্ষার্থীকে জানানো যাচ্ছে যে ২৫ জানুয়ারি ২০২৭ আমাদের বার্ষিক ক্রীড়া দিবস অনুষ্ঠিত হবে।",
          "2. The events are the 100-metre race and the tennis ball throw for boys and girls. — ইভেন্টগুলো হলো ছেলে ও মেয়েদের ১০০ মিটার দৌড় ও টেনিস বল থ্রো।",
          "3. Interested students should give their names to their class teacher by 20 January 2027. — আগ্রহী শিক্ষার্থীরা ২০ জানুয়ারি ২০২৭ এর মধ্যে শ্রেণিশিক্ষকের কাছে নাম জমা দেবে।",
          "4. All participants must come to the school field at 9:00 a.m. on the day of the sports. — অংশগ্রহণকারীদের ক্রীড়া দিবসের দিন সকাল ৯টায় স্কুল মাঠে আসতে হবে।",
          "5. The head teacher will give prizes to the winners. — বিজয়ীদের প্রধান শিক্ষক পুরস্কার দেবেন।"
        ],
        "conclusion_bn": "Signed: Head Teacher, Government Primary School, Dhaka. — ইতি, প্রধান শিক্ষক।",
        "page": 57
      },
      {
        "prompt_bn": "Write a short paragraph about your school's Annual Sports Day in five sentences (5 marks).",
        "intro_bn": "The Annual Sports Day is a joyful day in our school life. — বার্ষিক ক্রীড়া দিবস আমাদের স্কুলজীবনের আনন্দময় দিন।",
        "points_bn": [
          "1. Last year, our Annual Sports Day was held on our school field in the month of January. — গত বছর জানুয়ারি মাসে আমাদের স্কুল মাঠে বার্ষিক ক্রীড়া দিবস অনুষ্ঠিত হয়।",
          "2. The field was decorated with colourful flags and a loudspeaker announced the events. — মাঠ রঙিন পতাকায় সাজানো হয়েছিল এবং লাউডস্পিকার থেকে ইভেন্ট ঘোষণা করা হয়েছিল।",
          "3. Students took part in the 100-metre race and the tennis ball throw. — শিক্ষার্থীরা ১০০ মিটার দৌড় ও টেনিস বল থ্রো-তে অংশ নেয়।",
          "4. My friend Sumon ran fast and won the first prize in the 100-metre race. — আমার বন্ধু সুমন দ্রুত দৌড়ে ১০০ মিটার দৌড়ে প্রথম পুরস্কার জিতেছিল।",
          "5. The head teacher gave prizes, and all of us clapped and cheered happily. — প্রধান শিক্ষক পুরস্কার দিলেন এবং আমরা সবাই হাততালি দিয়ে আনন্দ করলাম।"
        ],
        "conclusion_bn": "It was a day full of excitement and happiness for all of us. — সেদিনটি আমাদের সবার জন্য আনন্দ ও উৎসাহে ভরা ছিল।",
        "page": 53
      }
    ],
    "cqs": [
      {
        "stem": "Read the extract: 'Attention, please! Welcome to our annual sports day! Girls participating in the 100-metre race, please go to the green flag area on the west side of the field. Your race will start at 9:30 a.m. Boys, your 100-metre race is going to start at 9:45 a.m. from the east side marked with a red flag.'",
        "subs": [
          {
            "label": "ক",
            "marks": 1,
            "prompt": "When does the girls' 100-metre race start?",
            "answer": "The girls' 100-metre race starts at **9:30 a.m.** — মেয়েদের ১০০ মিটার দৌড় সকাল সাড়ে নয়টায় শুরু হবে।"
          },
          {
            "label": "খ",
            "marks": 2,
            "prompt": "Where should the boys and the girls go for the 100-metre race?",
            "answer": "The girls should go to the **green flag area on the west side** of the field. The boys should go to the **east side marked with a red flag**.\nমেয়েরা মাঠের পশ্চিম দিকের সবুজ পতাকার কাছে এবং ছেলেরা পূর্ব দিকের লাল পতাকার কাছে যাবে।"
          },
          {
            "label": "গ",
            "marks": 3,
            "prompt": "Write the four events with their times and flag colours from the announcement.",
            "answer": "1. Girls' 100-metre race — 9:30 a.m. — green flag, west side.\n2. Boys' 100-metre race — 9:45 a.m. — red flag, east side.\n3. Boys' tennis ball throw — 10:15 a.m. — blue flag, south side.\n4. Girls' tennis ball throw — 10:30 a.m. — yellow flag, north side.\nএই চারটি ইভেন্টের সময়, পতাকার রঙ ও দিক ঘোষণায় স্পষ্টভাবে বলা হয়েছে।"
          },
          {
            "label": "ঘ",
            "marks": 4,
            "prompt": "Write four sentences about what you would announce to make your school's sports day successful.",
            "answer": "1. Welcome everyone to our annual sports day and request them to listen carefully.\n2. Ask each group to go to the correct flag area and be ready before their event starts.\n3. Request the participants to follow the instructions of the teachers and Cub Scout volunteers.\n4. Remind everyone to keep the field clean and cheer for all the players with respect.\nসবাইকে স্বাগত জানিয়ে সঠিক পতাকার জায়গায় যেতে বলা, নির্দেশ মানতে অনুরোধ করা এবং মাঠ পরিষ্কার রাখার কথা ঘোষণায় বলা হয়েছে।"
          }
        ],
        "page": 54,
        "quote": "at half past nine (9:30 a.m.)"
      },
      {
        "stem": "Read the extract: 'This is an important announcement for the passengers travelling on the Rangpur Express. The Rangpur Express, bound for Dhaka, is now ready for boarding on Platform Number 2. ... The train is scheduled to depart in 15 minutes.'",
        "subs": [
          {
            "label": "ক",
            "marks": 1,
            "prompt": "Which train is the announcement about?",
            "answer": "The announcement is about the **Rangpur Express**. — ঘোষণাটি রংপুর এক্সপ্রেস ট্রেন সম্পর্কে।"
          },
          {
            "label": "খ",
            "marks": 2,
            "prompt": "Where is the train going, and on which platform is it ready for boarding?",
            "answer": "The train is bound for **Dhaka**, and it is ready for boarding on **Platform Number 2**.\nট্রেনটি ঢাকার উদ্দেশে যাবে এবং ২ নম্বর প্ল্যাটফর্মে বোর্ডিংয়ের জন্য প্রস্তুত।"
          },
          {
            "label": "গ",
            "marks": 3,
            "prompt": "What information does the announcement give to the passengers? Write three points.",
            "answer": "1. It gives the **name of the train** — Rangpur Express.\n2. It says the train is bound for **Dhaka** and will leave from **Platform Number 2**.\n3. It says the train will **depart in 15 minutes** and wishes the passengers a pleasant journey.\nঘোষণায় ট্রেনের নাম, গন্তব্য, প্ল্যাটফর্ম, ছাড়ার সময় ও শুভেচ্ছা জানানো হয়।"
          },
          {
            "label": "ঘ",
            "marks": 4,
            "prompt": "Suppose you are waiting for a train at a station. Write four instructions you must follow to have a safe journey.",
            "answer": "1. Listen carefully to every announcement and check the platform number.\n2. Stand behind the safety line and never try to board a moving train.\n3. Mind the gap between the train and the platform while getting on or off.\n4. Keep your tickets and belongings safe and do not accept food or packets from strangers.\nনিরাপদ ভ্রমণের জন্য ঘোষণা শোনা, প্ল্যাটফর্ম যাচাই, চলন্ত ট্রেনে না ওঠা, ফাঁক খেয়াল রাখা এবং জিনিসপত্র সুরক্ষিত রাখা জরুরি।"
          }
        ],
        "page": 55,
        "quote": "Platform Number 2"
      },
      {
        "stem": "Read the extract: 'Please stand clear of the doors. This train is bound for Uttara North. Next station is Bangladesh Secretariat. Doors will open on the left. Please mind the gap. Please remember to take all your belongings with you.'",
        "subs": [
          {
            "label": "ক",
            "marks": 1,
            "prompt": "Where is this metro train going?",
            "answer": "This metro train is bound for **Uttara North**. — এই মেট্রো ট্রেনটি উত্তরা নর্থের উদ্দেশে যাচ্ছে।"
          },
          {
            "label": "খ",
            "marks": 2,
            "prompt": "What is the next station, and on which side will the doors open?",
            "answer": "The next station is **Bangladesh Secretariat**, and the doors will open on the **left side**.\nপরবর্তী স্টেশন বাংলাদেশ সচিবালয় এবং দরজা বাম দিকে খুলবে।"
          },
          {
            "label": "গ",
            "marks": 3,
            "prompt": "Write three safety instructions from the metro announcement.",
            "answer": "1. **Stand clear of the doors** — do not stand too close to the doors.\n2. **Mind the gap** — be careful while stepping between the train and the platform.\n3. **Take all your belongings with you** — do not leave your bag or other things behind.\nএই তিনটি নির্দেশ দুর্ঘটনা এড়াতে ও জিনিসপত্র না হারাতে সাহায্য করে।"
          },
          {
            "label": "ঘ",
            "marks": 4,
            "prompt": "Why is listening carefully to public announcements important? Write four points.",
            "answer": "1. It helps us know the right platform, time and place for a train, bus or event.\n2. Safety instructions like 'stand clear of the doors' and 'mind the gap' prevent accidents.\n3. It reminds us to take our belongings, so we do not lose important things.\n4. When everyone follows the announcement, journeys and school programmes become smooth and joyful.\nতাই সব সময় মনোযোগ দিয়ে ঘোষণা শোনা আমাদের দায়িত্ব।"
          }
        ],
        "page": 56,
        "quote": "Doors will open on the left."
      }
    ]
  }
};

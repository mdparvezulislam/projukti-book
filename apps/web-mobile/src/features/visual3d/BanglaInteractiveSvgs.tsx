import { useState } from "react";

const COMMUNITIES = [
  {
    id: "bengali",
    name: "বাঙালি",
    region: "সারা বাংলাদেশ",
    lang: "বাংলা",
    festival: "পহেলা বৈশাখ, ঈদুল ফিতর, ঈদুল আজহা, দুর্গাপূজা, বুদ্ধপূর্ণিমা, বড়দিন",
    attire: "শাড়ি-ব্লাউজ, পাঞ্জাবি-পায়জামা, শার্ট-প্যান্ট, সালোয়ার-কামিজ",
    color: "#0f7a6c",
    soft: "#e5f4ec",
  },
  {
    id: "chakma",
    name: "চাকমা",
    region: "পার্বত্য জেলাসমূহ",
    lang: "চাকমা",
    festival: "বিজু",
    attire: "পিনোন ও হাদি",
    color: "#c0352b",
    soft: "#fcebe7",
  },
  {
    id: "marma",
    name: "মারমা",
    region: "পার্বত্য জেলাসমূহ",
    lang: "মারমা",
    festival: "সাংগ্রাই (রাখাইনদের উৎসব হিসেবেও পরিচিত)",
    attire: "দেয়াহ",
    color: "#1f4f9c",
    soft: "#dbeafe",
  },
  {
    id: "garo",
    name: "গারো",
    region: "ময়মনসিংহ অঞ্চল",
    lang: "মান্দি",
    festival: "সামাজিক ও ধর্মীয় উৎসব",
    attire: "দকমান্দা",
    color: "#a8690a",
    soft: "#fef3c7",
  },
  {
    id: "santal",
    name: "সাঁওতাল",
    region: "রাজশাহী, দিনাজপুর ও রংপুর",
    lang: "সাঁওতালি",
    festival: "সামাজিক উৎসব",
    attire: "পাঞ্জি",
    color: "#6d28d9",
    soft: "#ede9fe",
  },
  {
    id: "manipuri",
    name: "মণিপুরি",
    region: "সিলেট অঞ্চল",
    lang: "মণিপুরি",
    festival: "সামাজিক ও ধর্মীয় উৎসব",
    attire: "ঐতিহ্যবাহী পোশাক",
    color: "#be185d",
    soft: "#fce7f3",
  },
] as const;

export function BanglaDiversityExplorerSvg() {
  const [selected, setSelected] = useState<string>("bengali");
  const [seen, setSeen] = useState<string[]>(["bengali"]);
  const active = COMMUNITIES.find((c) => c.id === selected) ?? COMMUNITIES[0];

  function pick(id: string) {
    setSelected(id);
    setSeen((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }

  return (
    <div className="space-y-3 rounded-2xl border border-[#e3d7be] bg-[#fffdf7] p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-bold text-[#1d2a44]">
          বাংলাদেশের ভাষা, উৎসব ও পোশাকের বৈচিত্র্য (২০২৭ পাঠ ১)
        </p>
        <span className="rounded-full bg-[#e5f4ec] px-2.5 py-0.5 text-[11px] font-bold text-[#0f7a6c] tabular-nums">
          দেখা হয়েছে: {seen.length}/{COMMUNITIES.length}
        </span>
      </div>

      {/* Decorative woven SVG ribbon */}
      <svg
        viewBox="0 0 600 54"
        className="h-12 w-full rounded-xl border border-[#e3d7be] bg-[#fbf6ea]"
        role="img"
        aria-label="বাংলাদেশের নানা সম্প্রদায়ের ঐক্যের নকশা"
      >
        {COMMUNITIES.map((c, idx) => {
          const x = 14 + idx * 96;
          const isSel = c.id === active.id;
          return (
            <g
              key={c.id}
              onClick={() => pick(c.id)}
              style={{ cursor: "pointer" }}
            >
              <rect
                x={x}
                y={isSel ? 5 : 9}
                width="88"
                height={isSel ? 44 : 36}
                rx="10"
                fill={isSel ? c.color : c.soft}
                stroke={c.color}
                strokeWidth={isSel ? 2.5 : 1.2}
              />
              <text
                x={x + 44}
                y="32"
                textAnchor="middle"
                fontSize="13"
                fontWeight="700"
                fill={isSel ? "#ffffff" : "#1d2a44"}
              >
                {c.name}
              </text>
            </g>
          );
        })}
      </svg>

      <div
        className="grid gap-3 rounded-xl border p-3.5 sm:grid-cols-2"
        style={{ borderColor: active.color, backgroundColor: active.soft }}
      >
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wide text-[#526078]">
            সম্প্রদায় ও অঞ্চল
          </p>
          <p className="mt-0.5 text-base font-extrabold text-[#1d2a44]">
            {active.name} · <span className="font-semibold">{active.region}</span>
          </p>
          <p className="mt-2 text-xs text-[#1d2a44]">
            <b>মাতৃভাষা:</b> {active.lang}
          </p>
        </div>
        <div className="space-y-1 text-xs text-[#1d2a44]">
          <p>
            <b>প্রধান উৎসব:</b> {active.festival}
          </p>
          <p>
            <b>ঐতিহ্যবাহী পোশাক:</b> {active.attire}
          </p>
        </div>
      </div>

      <div className="rethink-tsk">
        <strong>কাজ:</strong> উপরের ৬টি সম্প্রদায়েই ট্যাপ করে মিলিয়ে দেখো — চাকমাদের
        উৎসব <b>বিজু</b> আর মারমাদের পোশাক <b>দেয়াহ</b>, গারোদের <b>দকমান্দা</b> এবং
        সাঁওতালদের <b>পাঞ্জি</b>! ({seen.length}/6)
      </div>
    </div>
  );
}

const MARTYR_EVENTS = [
  {
    id: "titumir",
    year: "১৭৮২–১৮৩১",
    title: "তিতুমীর",
    color: "#78350f",
    people: "শহিদ মীর নিসার আলী তিতুমীর",
    detail: "ইংরেজদের নির্যাতন থেকে কৃষকদের রক্ষা করতে বাঁশের কেল্লা গড়ে যুদ্ধ করে জীবন দেন।",
    page: 133,
  },
  {
    id: "surya",
    year: "১৯৩০-এর দশক",
    title: "সূর্য সেন ও প্রীতিলতা",
    color: "#9a3412",
    people: "মাস্টারদা সূর্য সেন, প্রীতিলতা ওয়াদ্দেদার",
    detail: "ইংরেজ শাসন থেকে দেশ মুক্ত করতে লড়াই করেন। সূর্য সেনকে ফাঁসিতে হত্যা করা হয় এবং প্রীতিলতা আত্মাহুতি দেন।",
    page: 133,
  },
  {
    id: "1952",
    year: "১৯৫২",
    title: "ভাষা আন্দোলন",
    color: "#c0352b",
    people: "সালাম, বরকত, রফিক, জব্বার প্রমুখ",
    detail: "বাংলা ভাষাকে রাষ্ট্রভাষা করার দাবিতে প্রাণ দেন। তাঁদের স্মরণে ২১ ফেব্রুয়ারি পালন করা হয় ও শহিদ মিনার তৈরি হয়েছে।",
    page: 133,
  },
  {
    id: "1969",
    year: "১৯৬৯",
    title: "গণ-অভ্যুত্থান",
    color: "#1f4f9c",
    people: "আসাদ, মতিউর, আনোয়ারা বেগম, সার্জেন্ট জহুরুল হক, ড. শামসুজ্জোহা",
    detail: "আইয়ুব খানের শাসনের বিরুদ্ধে ছাত্র-জনতার অভ্যুত্থান। আসাদের স্মরণে ঢাকায় ‘আসাদ গেট’ নামকরণ হয়।",
    page: 133,
  },
  {
    id: "1971",
    year: "১৯৭১",
    title: "মুক্তিযুদ্ধ ও বুদ্ধিজীবী",
    color: "#0f7a6c",
    people: "এম. মুনিরুজ্জামান, জ্যোতির্ময় গুহঠাকুরতা, গোবিন্দচন্দ্র দেব, মুনীর চৌধুরী, শহীদুল্লা কায়সার, ডা. ফজলে রাব্বী, আলতাফ মাহমুদ, সেলিনা পারভীন প্রমুখ",
    detail: "২৫ মার্চ কালরাত ও ১৪ ডিসেম্বর পরাজয় অবধারিত জেনে পাকিস্তানি সেনারা দেশকে মেধাশূন্য করতে নির্মম হত্যাযজ্ঞ চালায়।",
    page: 99,
  },
  {
    id: "1983-90",
    year: "১৯৮৩–১৯৯০",
    title: "গণতন্ত্রের লড়াই",
    color: "#6d28d9",
    people: "সেলিম-দেলোয়ার (১৯৮৩), নূর হোসেন (১৯৮৭), ডা. মিলন ও জেহাদ (১৯৯০)",
    detail: "শিক্ষার অধিকার ও গণতন্ত্র রক্ষার দাবিতে জীবন দেন। নূর হোসেন বুকে-পিঠে স্লোগান লিখে রাজপথে শহিদ হন।",
    page: 134,
  },
  {
    id: "2024",
    year: "২০২৪",
    title: "জুলাই গণ-অভ্যুত্থান",
    color: "#b91c1c",
    people: "আবু সাঈদ (রংপুর), মীর মাহফুজুর রহমান মুগ্ধ (উত্তরা), ওয়াসিম আকরাম (চট্টগ্রাম), গোলাম নাফিজ, নাহিদসহ দেড় হাজারের বেশি শহিদ",
    detail: "বৈষম্যহীন বাংলাদেশের দাবিতে শিক্ষার্থীদের আন্দোলনে বহু মানুষ জীবন দেন এবং অনেকে দৃষ্টিশক্তি হারান ও পঙ্গুত্ব বরণ করেন।",
    page: 135,
  },
] as const;

export function BanglaMartyrsTimelineSvg() {
  const [selected, setSelected] = useState<string>("1971");
  const [seen, setSeen] = useState<string[]>(["1971"]);
  const item = MARTYR_EVENTS.find((e) => e.id === selected) ?? MARTYR_EVENTS[4];

  function pick(id: string) {
    setSelected(id);
    setSeen((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }

  return (
    <div className="space-y-3 rounded-2xl border border-[#e3d7be] bg-[#fffdf7] p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-bold text-[#1d2a44]">
          বীর শহিদদের ধারাবাহিক সময়রেখা (১৭৮২ → ২০২৪)
        </p>
        <span className="rounded-full bg-[#fcebe7] px-2.5 py-0.5 text-[11px] font-bold text-[#c0352b] tabular-nums">
          অন্বেষণ: {seen.length}/{MARTYR_EVENTS.length}
        </span>
      </div>

      <svg
        viewBox="0 0 700 112"
        className="w-full rounded-xl border border-[#e3d7be] bg-[#fbf6ea]"
        role="img"
        aria-label="বাংলাদেশের বীর শহিদদের ঐতিহাসিক সময়রেখা"
      >
        <line x1="40" y1="54" x2="660" y2="54" stroke="#d5c6a7" strokeWidth="4" strokeLinecap="round" />
        {MARTYR_EVENTS.map((ev, i) => {
          const cx = 54 + i * 98;
          const isSel = ev.id === item.id;
          return (
            <g
              key={ev.id}
              onClick={() => pick(ev.id)}
              style={{ cursor: "pointer" }}
            >
              <circle
                cx={cx}
                cy="54"
                r={isSel ? 18 : 13}
                fill={isSel ? ev.color : "#fffdf7"}
                stroke={ev.color}
                strokeWidth="3"
              />
              <text
                x={cx}
                y="58"
                textAnchor="middle"
                fontSize="10"
                fontWeight="800"
                fill={isSel ? "#ffffff" : ev.color}
              >
                {i + 1}
              </text>
              <text
                x={cx}
                y="24"
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="700"
                fill="#1d2a44"
              >
                {ev.year}
              </text>
              <text
                x={cx}
                y="92"
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fill={isSel ? ev.color : "#526078"}
              >
                {ev.title.slice(0, 12)}
              </text>
            </g>
          );
        })}
      </svg>

      <div
        className="rounded-xl border-l-4 bg-[#fbf6ea] p-3.5"
        style={{ borderLeftColor: item.color }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-extrabold text-[#1d2a44]">
            {item.year} — {item.title}
          </p>
          <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#526078]">
            বই: PDF পৃ. {item.page}
          </span>
        </div>
        <p className="mt-1.5 text-xs text-[#1d2a44]">
          <b>স্মরণীয় ব্যক্তিত্ব:</b> {item.people}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-[#3a465c]">{item.detail}</p>
      </div>

      <div className="rethink-tsk">
        <strong>কাজ:</strong> প্রতিটি বৃত্তে ট্যাপ করে ১৭৮২ থেকে ২০২৪ পর্যন্ত ৭টি পর্ব
        পড়ে ফেলো এবং দেখো কীভাবে <b>‘পাঠ ১৬’</b> ও <b>‘পাঠ ২২’</b> একসাথে যুক্ত! ({seen.length}/7)
      </div>
    </div>
  );
}

const SAMPLE_SLOGANS = [
  { text: "বেশি বেশি গাছ লাগাই", bg: "#84cc16", fg: "#143018" },
  { text: "পাখির জন্য নিরাপদ পৃথিবী গড়ি", bg: "#a7f3d0", fg: "#064e3b" },
  { text: "পরিবেশ সুন্দর রাখি", bg: "#bfdbfe", fg: "#1e3a8a" },
  { text: "গাছ বাঁচলে সবাই বাঁচবে", bg: "#fde68a", fg: "#713f12" },
] as const;

export function BanglaPosterStudioSvg() {
  const [mode, setMode] = useState<"poster" | "placard">("poster");
  const [slogan, setSlogan] = useState<string>(SAMPLE_SLOGANS[0].text);
  const [themeIdx, setThemeIdx] = useState<number>(0);
  const theme = SAMPLE_SLOGANS[themeIdx] ?? SAMPLE_SLOGANS[0];

  return (
    <div className="space-y-3 rounded-2xl border border-[#e3d7be] bg-[#fffdf7] p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-bold text-[#1d2a44]">
          নিজে বানাও: পোস্টার ও প্ল্যাকার্ড স্টুডিও (২০২৭ পাঠ ২৩)
        </p>
        <div className="inline-flex rounded-xl border border-[#e3d7be] bg-[#fbf6ea] p-0.5 text-xs font-bold">
          <button
            type="button"
            onClick={() => setMode("poster")}
            className={`rounded-lg px-3 py-1 transition ${
              mode === "poster" ? "bg-[#0f7a6c] text-white" : "text-[#1d2a44]"
            }`}
          >
            পোস্টার
          </button>
          <button
            type="button"
            onClick={() => setMode("placard")}
            className={`rounded-lg px-3 py-1 transition ${
              mode === "placard" ? "bg-[#c0352b] text-white" : "text-[#1d2a44]"
            }`}
          >
            প্ল্যাকার্ড (কাঠি সহ)
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#d5c6a7] bg-[#fbf6ea] p-4">
          <svg
            viewBox="0 0 240 220"
            className="h-48 w-full max-w-[230px]"
            role="img"
            aria-label={mode === "poster" ? "পোস্টার প্রিভিউ" : "প্ল্যাকার্ড প্রিভিউ"}
          >
            {mode === "placard" && (
              <rect x="114" y="138" width="12" height="78" rx="4" fill="#92400e" />
            )}
            {mode === "poster" && (
              <>
                <circle cx="48" cy="24" r="6" fill="#c0352b" />
                <circle cx="192" cy="24" r="6" fill="#c0352b" />
              </>
            )}
            <rect
              x="22"
              y="26"
              width="196"
              height={mode === "poster" ? "174" : "120"}
              rx="10"
              fill={theme.bg}
              stroke="#1d2a44"
              strokeWidth={mode === "placard" ? "4" : "2"}
            />
            <foreignObject
              x="34"
              y="40"
              width="172"
              height={mode === "poster" ? "144" : "92"}
            >
              <div
                style={{
                  display: "flex",
                  height: "100%",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  color: theme.fg,
                  fontWeight: 800,
                  fontSize: "19px",
                  lineHeight: 1.35,
                  wordBreak: "break-word",
                }}
              >
                {slogan || "তোমার স্লোগান লেখো"}
              </div>
            </foreignObject>
          </svg>
          <p className="mt-1 text-[11px] font-semibold text-[#526078]">
            {mode === "poster"
              ? "বড় কাগজে লিখে দেয়ালে বা বোর্ডে সাঁটানো হয়"
              : "শক্ত মোটা কাগজে লিখে নিচে বাঁশ/কাঠের কাঠি লাগানো হয়"}
          </p>
        </div>

        <div className="space-y-3">
          <div>
            <label htmlFor="bn-slogan-input" className="text-xs font-bold text-[#1d2a44]">
              নিজের বার্তা বা স্লোগান লেখো:
            </label>
            <input
              id="bn-slogan-input"
              type="text"
              value={slogan}
              maxLength={48}
              onChange={(e) => setSlogan(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#d5c6a7] bg-white px-3 py-2 text-sm text-[#1d2a44] focus:border-[#0f7a6c] focus:outline-none"
            />
          </div>
          <div>
            <p className="text-xs font-bold text-[#1d2a44]">বইয়ের নমুনা স্লোগান (ট্যাপ করো):</p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {SAMPLE_SLOGANS.map((s, idx) => (
                <button
                  key={s.text}
                  type="button"
                  onClick={() => {
                    setSlogan(s.text);
                    setThemeIdx(idx);
                  }}
                  className="rounded-lg border px-2.5 py-1 text-xs font-bold transition hover:scale-[1.02]"
                  style={{
                    backgroundColor: s.bg,
                    color: s.fg,
                    borderColor: themeIdx === idx ? "#1d2a44" : "transparent",
                  }}
                >
                  {s.text}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="rethink-tsk">
        <strong>কাজ:</strong> পাখি বা গাছ রক্ষার জন্য একটি নতুন স্লোগান লিখে <b>পোস্টার</b> ও{" "}
        <b>প্ল্যাকার্ড</b> দুই রূপেই দেখে নাও!
      </div>
    </div>
  );
}

const TENSE_VERBS = [
  { word: "দেখব", tense: "future" },
  { word: "শুনছি", tense: "present" },
  { word: "থাকব", tense: "future" },
  { word: "খেয়েছিলাম", tense: "past" },
  { word: "যাচ্ছি", tense: "present" },
  { word: "পড়ছি", tense: "present" },
  { word: "দেখেছিলাম", tense: "past" },
  { word: "বলেছিল", tense: "past" },
  { word: "নাচবে", tense: "future" },
  { word: "চলছে", tense: "present" },
  { word: "আসবে", tense: "future" },
  { word: "ঘুমাত", tense: "past" },
] as const;

const ORDINALS = [
  ["১ম", "প্রথম"],
  ["২য়", "দ্বিতীয়"],
  ["৩য়", "তৃতীয়"],
  ["৪র্থ", "চতুর্থ"],
  ["৫ম", "পঞ্চম"],
  ["৬ষ্ঠ", "ষষ্ঠ"],
  ["৭ম", "সপ্তম"],
  ["৮ম", "অষ্টম"],
  ["৯ম", "নবম"],
  ["১০ম", "দশম"],
] as const;

const ANTONYMS = [
  ["বন্দি", "মুক্ত"],
  ["ন্যায়", "অন্যায়"],
  ["যুদ্ধ", "শান্তি"],
  ["নির্মম", "কোমল / দয়ালু"],
  ["গণতন্ত্র", "স্বৈরতন্ত্র"],
  ["বৈষম্য", "সমতা"],
] as const;

export function BanglaGrammarLabSvg() {
  const [sub, setSub] = useState<"tense" | "ordinal" | "antonym">("tense");
  const [verbIdx, setVerbIdx] = useState(0);
  const [feedback, setFeedback] = useState<string>("সঠিক সময়টি বেছে নাও!");
  const [ordIdx, setOrdIdx] = useState(0);
  const [openAnt, setOpenAnt] = useState<string[]>([]);

  const verb = TENSE_VERBS[verbIdx] ?? TENSE_VERBS[0];

  function checkTense(choice: "past" | "present" | "future") {
    if (choice === verb.tense) {
      setFeedback(`দারুণ! ‘${verb.word}’ হলো সঠিক — পরের শব্দে চলো।`);
      setVerbIdx((i) => (i + 1) % TENSE_VERBS.length);
    } else {
      const label =
        verb.tense === "past"
          ? "আগে ঘটেছিল (অতীত)"
          : verb.tense === "present"
            ? "এখন ঘটছে (বর্তমান)"
            : "পরে ঘটবে (ভবিষ্যৎ)";
      setFeedback(`আবার চেষ্টা করো! ‘${verb.word}’ মানে — ${label}।`);
    }
  }

  return (
    <div className="space-y-3 rounded-2xl border border-[#e3d7be] bg-[#fffdf7] p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-bold text-[#1d2a44]">
          বাংলা ভাষার মজার খেলার ল্যাব (কাল · ক্রমবাচক · বিপরীত শব্দ)
        </p>
        <div className="inline-flex flex-wrap gap-1 rounded-xl border border-[#e3d7be] bg-[#fbf6ea] p-0.5 text-xs font-bold">
          {(
            [
              ["tense", "কালের খেলা"],
              ["ordinal", "ক্রমবাচক"],
              ["antonym", "বিপরীত শব্দ"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setSub(id)}
              className={`rounded-lg px-2.5 py-1 transition ${
                sub === id ? "bg-[#1f4f9c] text-white" : "text-[#1d2a44]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {sub === "tense" && (
        <div className="space-y-3 rounded-xl border border-[#e3d7be] bg-[#fbf6ea] p-4 text-center">
          <p className="text-xs font-bold text-[#526078]">
            শব্দ {verbIdx + 1}/{TENSE_VERBS.length} (পাঠ ১৫ ও ১৯ থেকে)
          </p>
          <p className="text-2xl font-extrabold text-[#1d2a44]">“{verb.word}”</p>
          <div className="flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => checkTense("past")}
              className="rounded-xl border border-[#78350f]/30 bg-white px-3.5 py-2 text-xs font-bold text-[#78350f] hover:bg-[#f5e9dc]"
            >
              আগে ঘটেছিল (অতীত)
            </button>
            <button
              type="button"
              onClick={() => checkTense("present")}
              className="rounded-xl border border-[#0f7a6c]/30 bg-white px-3.5 py-2 text-xs font-bold text-[#0f7a6c] hover:bg-[#e5f4ec]"
            >
              এখন ঘটছে (বর্তমান)
            </button>
            <button
              type="button"
              onClick={() => checkTense("future")}
              className="rounded-xl border border-[#1f4f9c]/30 bg-white px-3.5 py-2 text-xs font-bold text-[#1f4f9c] hover:bg-[#dbeafe]"
            >
              পরে ঘটবে (ভবিষ্যৎ)
            </button>
          </div>
          <p className="text-xs font-semibold text-[#1d2a44]" aria-live="polite">
            {feedback}
          </p>
        </div>
      )}

      {sub === "ordinal" && (
        <div className="space-y-3 rounded-xl border border-[#e3d7be] bg-[#fbf6ea] p-4 text-center">
          <p className="text-3xl font-extrabold text-[#0f7a6c]">
            {ORDINALS[ordIdx]![0]} = {ORDINALS[ordIdx]![1]}
          </p>
          <input
            type="range"
            min={0}
            max={ORDINALS.length - 1}
            value={ordIdx}
            onChange={(e) => setOrdIdx(Number(e.target.value))}
            aria-label="ক্রমবাচক সংখ্যা স্লাইডার"
            className="w-full max-w-sm accent-[#0f7a6c]"
          />
          <div className="flex flex-wrap justify-center gap-1.5">
            {ORDINALS.map(([num, word], i) => (
              <button
                key={num}
                type="button"
                onClick={() => setOrdIdx(i)}
                className={`rounded-lg px-2 py-1 text-xs font-bold ${
                  i === ordIdx
                    ? "bg-[#0f7a6c] text-white"
                    : "border border-[#d5c6a7] bg-white text-[#1d2a44]"
                }`}
              >
                {num} · {word}
              </button>
            ))}
          </div>
        </div>
      )}

      {sub === "antonym" && (
        <div className="grid gap-2 sm:grid-cols-3">
          {ANTONYMS.map(([word, opp]) => {
            const shown = openAnt.includes(word);
            return (
              <button
                key={word}
                type="button"
                onClick={() =>
                  setOpenAnt((prev) =>
                    prev.includes(word) ? prev.filter((x) => x !== word) : [...prev, word]
                  )
                }
                className="rounded-xl border border-[#d5c6a7] bg-[#fbf6ea] p-3 text-left transition hover:border-[#c0352b]"
              >
                <p className="text-[10px] font-bold text-[#526078]">
                  {shown ? "বিপরীত শব্দ" : "ট্যাপ করে দেখো"}
                </p>
                <p className="mt-0.5 text-sm font-extrabold text-[#1d2a44]">
                  {word} →{" "}
                  <span className={shown ? "text-[#c0352b]" : "text-[#a89b82]"}>
                    {shown ? opp : "???"}
                  </span>
                </p>
              </button>
            );
          })}
        </div>
      )}

      <div className="rethink-tsk">
        <strong>কাজ:</strong> তিনটা ট্যাবেই ঘুরে দেখো — ক্রিয়াপদের কাল, ১ম–১০ম ক্রমবাচক
        বানান এবং ২০২৭ বইয়ের বিপরীত শব্দগুলো!
      </div>
    </div>
  );
}

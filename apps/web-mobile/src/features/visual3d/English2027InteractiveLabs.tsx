import { useState } from "react";

const DIALOGUES = [
  {
    id: "u1",
    title: "Unit 1: At the Library",
    color: "#0f7a6c",
    soft: "#e5f4ec",
    lines: [
      { who: "Rina", en: "What kind of books do you like to read?", bn: "তুমি কোন ধরনের বই পড়তে পছন্দ করো?" },
      { who: "Rupa", en: "I love to read storybooks. What about you, Omar?", bn: "আমি গল্পের বই পড়তে ভালোবাসি। তোমার কী অবস্থা, ওমর?" },
      { who: "Omar", en: "I enjoy reading biographies of famous people.", bn: "আমি বিখ্যাত ব্যক্তিদের জীবনী পড়তে উপভোগ করি।" },
      { who: "Rina", en: "Oh, I find science fiction very interesting.", bn: "ওহ, আমি কল্পবিজ্ঞান খুব আকর্ষণীয় মনে করি।" },
      { who: "Rupa", en: "I'm waiting for my library card.", bn: "আমি আমার লাইব্রেরি কার্ডের জন্য অপেক্ষা করছি।" },
    ],
  },
  {
    id: "u3",
    title: "Unit 3: Be Quiet, Please",
    color: "#1f4f9c",
    soft: "#dbeafe",
    lines: [
      { who: "Rayan", en: "Erhan, please don't be loud. My little sister is sleeping.", bn: "এরহান, দয়া করে জোরে শব্দ কোরো না। আমার ছোট বোন ঘুমাচ্ছে।" },
      { who: "Erhan", en: "Oh, I'm sorry. I didn't mean to be so loud. Can we play carrom?", bn: "ওহ, আমি দুঃখিত। আমি ইচ্ছে করে জোরে বলিনি। আমরা কি ক্যারম খেলতে পারি?" },
      { who: "Erhan", en: "Could you bring me a glass of water, please? I'm thirsty.", bn: "তুমি কি দয়া করে আমাকে এক গ্লাস পানি এনে দেবে? আমার তৃষ্ণা পেয়েছে।" },
      { who: "Rayan", en: "Sure. Here you are. Please drink slowly.", bn: "অবশ্যই। এই নাও। দয়া করে ধীরে ধীরে পান করো।" },
    ],
  },
  {
    id: "u11",
    title: "Unit 11: Making Request",
    color: "#c0352b",
    soft: "#fcebe7",
    lines: [
      { who: "Salma", en: "Excuse me. Do you have an extra pencil?", bn: "শুনছেন/মাফ করবেন। তোমার কাছে কি অতিরিক্ত একটি পেন্সিল আছে?" },
      { who: "Mamun", en: "Sure, Salma. Here you are.", bn: "অবশ্যই, সালমা। এই নাও।" },
      { who: "Salma", en: "Thanks. Can I use your sharpener, please? I have forgotten to bring mine.", bn: "ধন্যবাদ। আমি কি দয়া করে তোমার শার্পনারটি ব্যবহার করতে পারি? আমি আমারটা আনতে ভুলে গেছি।" },
    ],
  },
] as const;

export function EngDialogueLabSvg() {
  const [selected, setSelected] = useState<string>("u1");
  const [showBn, setShowBn] = useState(true);
  const active = DIALOGUES.find((d) => d.id === selected) ?? DIALOGUES[0];

  return (
    <div className="space-y-3 rounded-2xl border border-[#e3d7be] bg-[#fffdf7] p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-bold text-[#1d2a44]">
          Bilingual Dialogue Studio (ইংরেজি ↔ বাংলা কথোপকথন)
        </p>
        <button
          type="button"
          onClick={() => setShowBn((v) => !v)}
          className="rounded-lg border border-[#d5c6a7] bg-[#fbf6ea] px-2.5 py-1 text-[11px] font-bold text-[#1d2a44]"
        >
          {showBn ? "বাংলা অর্থ লুকাও" : "বাংলা অর্থ দেখাও"}
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {DIALOGUES.map((d) => (
          <button
            key={d.id}
            type="button"
            onClick={() => setSelected(d.id)}
            className="rounded-xl border px-3 py-1.5 text-xs font-bold transition"
            style={{
              backgroundColor: d.id === active.id ? d.color : d.soft,
              borderColor: d.color,
              color: d.id === active.id ? "#ffffff" : "#1d2a44",
            }}
          >
            {d.title}
          </button>
        ))}
      </div>

      <div className="space-y-2 rounded-xl border border-[#e3d7be] bg-[#fbf6ea] p-3.5">
        {active.lines.map((ln, idx) => (
          <div
            key={`${active.id}-${idx}`}
            className="rounded-xl border border-[#e3d7be] bg-white p-2.5"
          >
            <p className="text-[10px] font-extrabold uppercase tracking-wide" style={{ color: active.color }}>
              {ln.who}
            </p>
            <p className="mt-0.5 text-sm font-bold text-[#1d2a44]">{ln.en}</p>
            {showBn && (
              <p className="mt-1 border-t border-dashed border-[#e3d7be] pt-1 text-xs text-[#526078]">{ln.bn}</p>
            )}
          </div>
        ))}
      </div>

      <div className="rethink-tsk">
        <strong>Practice (কাজ):</strong> প্রথমে <b>বাংলা অর্থ লুকাও</b> বাটনে চাপ দিয়ে ইংরেজি বাক্যগুলো পড়ে নিজে অনুবাদ বলো, তারপর মিলিয়ে দেখো!
      </div>
    </div>
  );
}

const MATCH_PAIRS = [
  { id: "stitch", en: "stitch", bn: "সেলাই করা (সুই-সুতা দিয়ে জোড়া লাগানো)" },
  { id: "quilt", en: "quilt", bn: "কাঁথা / লেপ (নরম স্তরযুক্ত বিছানার আচ্ছাদন)" },
  { id: "wrap", en: "wrap", bn: "মুড়িয়ে দেওয়া বা ঢেকে রাখা" },
  { id: "pattern", en: "pattern", bn: "নকশা (আকৃতি, রঙ ও রেখার ছন্দ)" },
  { id: "tradition", en: "tradition", bn: "ঐতিহ্য (দীর্ঘদিনের রীতিনীতি)" },
  { id: "swarm", en: "a swarm of butterflies", bn: "এক ঝাঁক প্রজাপতি (সমষ্টিবাচক)" },
] as const;

export function EngVocabMatchLabSvg() {
  const [pickEn, setPickEn] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [msg, setMsg] = useState<string>("বাম দিকের English শব্দে ট্যাপ করে ডান দিকের বাংলা অর্থ মেলাও!");

  const shuffledBn = [
    MATCH_PAIRS[3],
    MATCH_PAIRS[0],
    MATCH_PAIRS[5],
    MATCH_PAIRS[2],
    MATCH_PAIRS[4],
    MATCH_PAIRS[1],
  ];

  function tryMatch(bnId: string) {
    if (!pickEn) {
      setMsg("আগে বাম দিক থেকে একটি English শব্দ বেছে নাও!");
      return;
    }
    if (pickEn === bnId) {
      setMatched((prev) => (prev.includes(bnId) ? prev : [...prev, bnId]));
      setPickEn(null);
      setMsg(`Correct! দারুণ — ‘${bnId}’ সঠিক মিলেছে!`);
    } else {
      setMsg("Oops! মিলেনি — আরেকবার চেষ্টা করো।");
    }
  }

  return (
    <div className="space-y-3 rounded-2xl border border-[#e3d7be] bg-[#fffdf7] p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-bold text-[#1d2a44]">
          Vocabulary Matcher: English ↔ বাংলা (Unit 2 & 18)
        </p>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-[#e5f4ec] px-2.5 py-0.5 text-[11px] font-bold text-[#0f7a6c] tabular-nums">
            {matched.length}/{MATCH_PAIRS.length} Matched
          </span>
          {matched.length === MATCH_PAIRS.length && (
            <button
              type="button"
              onClick={() => { setMatched([]); setPickEn(null); setMsg("আবার খেলো!"); }}
              className="rounded-lg border border-[#d5c6a7] px-2 py-0.5 text-[11px] font-bold text-[#1d2a44]"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-1.5">
          {MATCH_PAIRS.map((p) => {
            const done = matched.includes(p.id);
            const active = pickEn === p.id;
            return (
              <button
                key={p.id}
                type="button"
                disabled={done}
                onClick={() => setPickEn(p.id)}
                className="w-full rounded-xl border px-3 py-2 text-left text-xs font-bold transition"
                style={{
                  backgroundColor: done ? "#e5f4ec" : active ? "#1f4f9c" : "#fbf6ea",
                  borderColor: done ? "#0f7a6c" : active ? "#1f4f9c" : "#d5c6a7",
                  color: done ? "#0f7a6c" : active ? "#ffffff" : "#1d2a44",
                }}
              >
                {done ? "✓ " : ""}{p.en}
              </button>
            );
          })}
        </div>

        <div className="space-y-1.5">
          {shuffledBn.map((p) => {
            const done = matched.includes(p.id);
            return (
              <button
                key={p.id}
                type="button"
                disabled={done}
                onClick={() => tryMatch(p.id)}
                className="w-full rounded-xl border px-3 py-2 text-left text-xs font-semibold transition hover:border-[#0f7a6c]"
                style={{
                  backgroundColor: done ? "#e5f4ec" : "#ffffff",
                  borderColor: done ? "#0f7a6c" : "#e3d7be",
                  color: done ? "#0f7a6c" : "#1d2a44",
                }}
              >
                {done ? "✓ " : ""}{p.bn}
              </button>
            );
          })}
        </div>
      </div>

      <p className="text-xs font-bold text-[#1d2a44]" aria-live="polite">{msg}</p>
    </div>
  );
}

const STORY_STEPS = [
  {
    step: 1,
    en: "A thirsty crow was looking for water. He saw a jar with a little water at the bottom.",
    bn: "একটি তৃষ্ণার্ত কাক পানি খুঁজছিল। সে একটি কলসি দেখল, যার একেবারে তলায় অল্প পানি ছিল।",
    label: "Step 1: Search",
    color: "#0369a1",
  },
  {
    step: 2,
    en: "His beak could not reach the water. He thought of a clever plan.",
    bn: "তার ঠোঁট পানির নাগাল পেল না। তখন সে একটি চতুর বুদ্ধি ভাবল।",
    label: "Step 2: Problem",
    color: "#b45309",
  },
  {
    step: 3,
    en: "He picked up small pebbles one by one and dropped them into the jar.",
    bn: "সে একে একে ছোট ছোট নুড়িপাথর তুলে কলসির ভেতরে ফেলতে লাগল।",
    label: "Step 3: Action",
    color: "#6d28d9",
  },
  {
    step: 4,
    en: "The water rose up to the top! The crow drank happily and flew away.",
    bn: "পানি ওপরে উঠে এল! কাকটি আনন্দে পানি পান করে উড়ে গেল। (শিক্ষা: Where there is a will, there is a way!)",
    label: "Step 4: Success!",
    color: "#0f7a6c",
  },
] as const;

export function EngStorySequencerLabSvg() {
  const [idx, setIdx] = useState(0);
  const [showBn, setShowBn] = useState(true);
  const s = STORY_STEPS[idx] ?? STORY_STEPS[0];
  const waterLevel = 115 - idx * 20;

  return (
    <div className="space-y-3 rounded-2xl border border-[#e3d7be] bg-[#fffdf7] p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-bold text-[#1d2a44]">
          Story Builder: The Thirsty Crow (Unit 20 — PDF p. 112)
        </p>
        <button
          type="button"
          onClick={() => setShowBn((v) => !v)}
          className="rounded-lg border border-[#d5c6a7] bg-[#fbf6ea] px-2.5 py-1 text-[11px] font-bold text-[#1d2a44]"
        >
          {showBn ? "বাংলা অনুবাদ লুকাও" : "বাংলা অনুবাদ দেখাও"}
        </button>
      </div>

      <div className="grid items-center gap-4 sm:grid-cols-2">
        <svg viewBox="0 0 220 145" className="mx-auto h-36 w-full max-w-[230px] rounded-xl border border-[#e3d7be] bg-[#fbf6ea]" role="img" aria-label="কলসি ও পানি বৃদ্ধির চিত্র">
          <rect x="65" y="34" width="90" height="96" rx="18" fill="#ffffff" stroke="#1d2a44" strokeWidth="3" />
          <rect x="78" y="20" width="64" height="18" rx="6" fill="#ffffff" stroke="#1d2a44" strokeWidth="3" />
          <rect x="68" y={waterLevel} width="84" height={128 - waterLevel} rx="10" fill="#7dd3fc" />
          {idx >= 2 && (
            <>
              <circle cx="88" cy="119" r="6" fill="#78716c" />
              <circle cx="105" cy="120" r="6" fill="#57534e" />
              <circle cx="122" cy="119" r="6" fill="#78716c" />
            </>
          )}
          {idx === 3 && (
            <>
              <circle cx="96" cy="108" r="5" fill="#57534e" />
              <circle cx="114" cy="107" r="5" fill="#78716c" />
            </>
          )}
          <text x="110" y="14" textAnchor="middle" fontSize="10" fontWeight="800" fill={s.color}>
            {s.label}
          </text>
        </svg>

        <div className="space-y-3">
          <div className="rounded-xl border-l-4 bg-[#fbf6ea] p-3" style={{ borderLeftColor: s.color }}>
            <p className="text-sm font-bold text-[#1d2a44]">{s.en}</p>
            {showBn && <p className="mt-1 border-t border-dashed border-[#d5c6a7] pt-1 text-xs text-[#526078]">{s.bn}</p>}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {STORY_STEPS.map((st, i) => (
              <button
                key={st.step}
                type="button"
                onClick={() => setIdx(i)}
                className="rounded-lg border px-2.5 py-1 text-xs font-bold transition"
                style={{
                  backgroundColor: i === idx ? st.color : "#ffffff",
                  borderColor: st.color,
                  color: i === idx ? "#ffffff" : "#1d2a44",
                }}
              >
                Step {st.step}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="rethink-tsk">
        <strong>Writing Tip (কাজ):</strong> Step 1 → Step 4 ক্লিক করে দেখো কীভাবে নুড়িপাথর ফেলায় পানি ওপরে উঠল — <b>Moral: ইচ্ছা থাকলে উপায় হয় (Where there is a will, there is a way)!</b>
      </div>
    </div>
  );
}

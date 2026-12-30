import { useState } from "react";
import { Check, Eye, EyeOff, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { speakText, stopSpeaking } from "../../lib/speech";

const AVATAR_PALETTE = [
  { bg: "#0f7a6c", ink: "#ffffff", bubble: "#e5f4ec" },
  { bg: "#1f4f9c", ink: "#ffffff", bubble: "#e8f1fc" },
  { bg: "#b45309", ink: "#ffffff", bubble: "#fef3dc" },
  { bg: "#9c2a21", ink: "#ffffff", bubble: "#fcebe7" },
];

const DIALOGUES = [
  {
    id: "u1",
    title: "Unit 1: Library",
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
    title: "Unit 3: Be Quiet",
    color: "#1f4f9c",
    soft: "#e8f1fc",
    lines: [
      { who: "Rayan", en: "Erhan, please don't be loud. My little sister is sleeping.", bn: "এরহান, দয়া করে জোরে শব্দ কোরো না। আমার ছোট বোন ঘুমাচ্ছে।" },
      { who: "Erhan", en: "Oh, I'm sorry. I didn't mean to be so loud. Can we play carrom?", bn: "ওহ, আমি দুঃখিত। আমি ইচ্ছে করে জোরে বলিনি। আমরা কি ক্যারম খেলতে পারি?" },
      { who: "Erhan", en: "Could you bring me a glass of water, please? I'm thirsty.", bn: "তুমি কি দয়া করে আমাকে এক গ্লাস পানি এনে দেবে? আমার তৃষ্ণা পেয়েছে।" },
      { who: "Rayan", en: "Sure. Here you are. Please drink slowly.", bn: "অবশ্যই। এই নাও। দয়া করে ধীরে ধীরে পান করো।" },
    ],
  },
  {
    id: "u11",
    title: "Unit 11: Requests",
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
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [speakingIdx, setSpeakingIdx] = useState<string | null>(null);
  const active = DIALOGUES.find((d) => d.id === selected) ?? DIALOGUES[0];

  const speakerOrder = Array.from(new Set(active.lines.map((l) => l.who)));

  function toggleSpeak(key: string, text: string) {
    if (speakingIdx === key) {
      stopSpeaking();
      setSpeakingIdx(null);
      return;
    }
    const ok = speakText(text, "en", {
      onEnd: () => setSpeakingIdx((cur) => (cur === key ? null : cur)),
    });
    if (ok) setSpeakingIdx(key);
  }

  return (
    <div className="space-y-3.5 sm:rounded-2xl sm:border sm:border-[var(--border-quiet)] sm:bg-[var(--surface-card)] sm:p-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {DIALOGUES.map((d) => {
            const on = d.id === active.id;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => {
                  setSelected(d.id);
                  setRevealed({});
                  stopSpeaking();
                  setSpeakingIdx(null);
                }}
                className={`btn-3d-soft rounded-full px-3 py-1.5 text-[11.5px] font-bold transition-colors ${
                  on ? "text-white" : "bg-[var(--surface-card)] text-[var(--ink-primary)]"
                }`}
                style={on ? { backgroundColor: d.color } : undefined}
              >
                {d.title}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => {
            setShowBn((v) => !v);
            setRevealed({});
          }}
          className="inline-flex min-h-0 shrink-0 items-center gap-1 rounded-full bg-[var(--surface-subtle)] px-2.5 py-1.5 text-[11px] font-bold text-[var(--ink-primary)]"
        >
          {showBn ? <EyeOff className="h-3.5 w-3.5" aria-hidden="true" /> : <Eye className="h-3.5 w-3.5" aria-hidden="true" />}
          {showBn ? "অর্থ লুকাও" : "অর্থ দেখাও"}
        </button>
      </div>

      {/* Real alternating chat bubbles with avatars & audio! */}
      <div className="space-y-2.5">
        {active.lines.map((ln, idx) => {
          const spIdx = Math.max(0, speakerOrder.indexOf(ln.who));
          const avatar = AVATAR_PALETTE[spIdx % AVATAR_PALETTE.length]!;
          const isRight = spIdx % 2 === 1;
          const key = `${active.id}-${idx}`;
          const isSpeaking = speakingIdx === key;
          const bnVisible = showBn || Boolean(revealed[key]);

          return (
            <div
              key={key}
              className={`flex items-end gap-2 ${isRight ? "flex-row-reverse" : "flex-row"}`}
            >
              <span
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11.5px] font-extrabold shadow-xs"
                style={{ backgroundColor: avatar.bg, color: avatar.ink }}
                aria-hidden="true"
              >
                {ln.who.slice(0, 2)}
              </span>

              <div
                onClick={() => {
                  if (!showBn) {
                    setRevealed((r) => ({ ...r, [key]: !r[key] }));
                  }
                }}
                className={`max-w-[82%] space-y-1 rounded-2xl px-3.5 py-2.5 transition-colors ${
                  isRight ? "rounded-br-sm" : "rounded-bl-sm"
                } ${!showBn ? "cursor-pointer" : ""}`}
                style={{ backgroundColor: avatar.bubble }}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11px] font-extrabold" style={{ color: avatar.bg }}>
                    {ln.who}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleSpeak(key, ln.en);
                    }}
                    aria-label={`Listen to ${ln.who}`}
                    className="inline-flex min-h-0 h-6 w-6 items-center justify-center rounded-full bg-white/80 text-[#1d2a44] transition-transform active:scale-90"
                  >
                    {isSpeaking ? <VolumeX className="h-3.5 w-3.5" aria-hidden="true" /> : <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />}
                  </button>
                </div>
                <p className="text-[14.5px] font-semibold leading-snug text-[#1d2a44]">
                  {ln.en}
                </p>
                {bnVisible ? (
                  <p className="border-t border-black/8 pt-1 text-[12.5px] leading-relaxed text-[#47546e]">
                    {ln.bn}
                  </p>
                ) : (
                  <p className="text-[11px] font-semibold text-[#0f7a6c]">
                    ট্যাপ করে বাংলা অর্থ দেখো
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <p className="rounded-xl bg-[var(--accent-soft)] px-3.5 py-2 text-[12px] font-semibold text-[var(--accent-ink)]">
        <strong>Practice:</strong> স্পিকার আইকনে ট্যাপ করে উচ্চারণ শুনো, তারপর <b>অর্থ লুকাও</b> দিয়ে নিজে নিজে অনুবাদ বলো!
      </p>
    </div>
  );
}

const MATCH_PAIRS = [
  { id: "stitch", en: "stitch", bn: "সেলাই করা" },
  { id: "quilt", en: "quilt", bn: "কাঁথা / লেপ" },
  { id: "wrap", en: "wrap", bn: "মুড়িয়ে দেওয়া" },
  { id: "pattern", en: "pattern", bn: "নকশা" },
  { id: "tradition", en: "tradition", bn: "ঐতিহ্য" },
  { id: "swarm", en: "a swarm of butterflies", bn: "এক ঝাঁক প্রজাপতি" },
] as const;

export function EngVocabMatchLabSvg() {
  const [pickEn, setPickEn] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [msg, setMsg] = useState<string>("বাম দিকের English শব্দে ট্যাপ করে ডান দিকের অর্থ মেলাও!");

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
      setMsg(`Correct! ‘${bnId}’ সঠিক মিলেছে!`);
    } else {
      setMsg("মিলেনি — আরেকবার চেষ্টা করো!");
    }
  }

  return (
    <div className="space-y-3 sm:rounded-2xl sm:border sm:border-[var(--border-quiet)] sm:bg-[var(--surface-card)] sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-display text-sm font-extrabold text-[var(--ink-primary)]">
          Word Match Game (English ↔ বাংলা)
        </p>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--accent-ink)] tabular-nums">
            {matched.length}/{MATCH_PAIRS.length} Matched
          </span>
          {matched.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setMatched([]);
                setPickEn(null);
                setMsg("আবার খেলো!");
              }}
              aria-label="রিসেট"
              className="inline-flex min-h-0 items-center gap-1 rounded-full bg-[var(--surface-subtle)] px-2.5 py-1 text-[11px] font-bold text-[var(--ink-primary)]"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Reset
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div className="space-y-2">
          {MATCH_PAIRS.map((p) => {
            const done = matched.includes(p.id);
            const active = pickEn === p.id;
            return (
              <button
                key={p.id}
                type="button"
                disabled={done}
                onClick={() => {
                  setPickEn(p.id);
                  speakText(p.en, "en");
                }}
                className={`btn-3d-soft flex w-full items-center justify-between gap-1.5 rounded-xl px-3 py-2.5 text-left text-[13px] font-bold transition-colors ${
                  done
                    ? "bg-[#e5f4ec] text-[#0f7a6c]"
                    : active
                    ? "bg-[#1f4f9c] text-white"
                    : "bg-[var(--surface-card)] text-[var(--ink-primary)]"
                }`}
              >
                <span className="truncate">{p.en}</span>
                {done && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
              </button>
            );
          })}
        </div>

        <div className="space-y-2">
          {shuffledBn.map((p) => {
            const done = matched.includes(p.id);
            return (
              <button
                key={p.id}
                type="button"
                disabled={done}
                onClick={() => tryMatch(p.id)}
                className={`btn-3d-soft flex w-full items-center justify-between gap-1.5 rounded-xl px-3 py-2.5 text-left text-[13px] font-semibold transition-colors ${
                  done
                    ? "bg-[#e5f4ec] text-[#0f7a6c]"
                    : "bg-[var(--surface-subtle)] text-[var(--ink-primary)]"
                }`}
              >
                <span className="truncate">{p.bn}</span>
                {done && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      </div>

      <p className="text-[12px] font-bold text-[var(--accent-ink)]" aria-live="polite">
        {msg}
      </p>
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
    color: "#1f4f9c",
  },
  {
    step: 4,
    en: "The water rose up to the top! The crow drank happily and flew away.",
    bn: "পানি ওপরে উঠে এল! কাকটি আনন্দে পানি পান করে উড়ে গেল। (Moral: Where there is a will, there is a way!)",
    label: "Step 4: Success!",
    color: "#0f7a6c",
  },
] as const;

export function EngStorySequencerLabSvg() {
  const [idx, setIdx] = useState(0);
  const [showBn, setShowBn] = useState(true);
  const [isSpk, setIsSpk] = useState(false);
  const s = STORY_STEPS[idx] ?? STORY_STEPS[0];
  const waterLevel = 115 - idx * 20;

  return (
    <div className="space-y-3 sm:rounded-2xl sm:border sm:border-[var(--border-quiet)] sm:bg-[var(--surface-card)] sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-display text-sm font-extrabold text-[var(--ink-primary)]">
          The Thirsty Crow (Unit 20 · p. 112)
        </p>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              if (isSpk) {
                stopSpeaking();
                setIsSpk(false);
              } else {
                const ok = speakText(s.en, "en", { onEnd: () => setIsSpk(false) });
                if (ok) setIsSpk(true);
              }
            }}
            aria-label="Listen"
            className="inline-flex min-h-0 h-7 w-7 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent-ink)]"
          >
            {isSpk ? <VolumeX className="h-3.5 w-3.5" aria-hidden="true" /> : <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />}
          </button>
          <button
            type="button"
            onClick={() => setShowBn((v) => !v)}
            className="inline-flex min-h-0 items-center gap-1 rounded-full bg-[var(--surface-subtle)] px-2.5 py-1 text-[11px] font-bold text-[var(--ink-primary)]"
          >
            {showBn ? "অর্থ লুকাও" : "অর্থ দেখাও"}
          </button>
        </div>
      </div>

      <div className="grid items-center gap-3.5 sm:grid-cols-2">
        <svg
          viewBox="0 0 220 145"
          className="mx-auto h-36 w-full max-w-[230px] rounded-2xl bg-[var(--surface-card)] shadow-xs"
          role="img"
          aria-label="কলসি ও পানি বৃদ্ধির চিত্র"
        >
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
          <text x="110" y="14" textAnchor="middle" fontSize="11" fontWeight="800" fill={s.color}>
            {s.label}
          </text>
        </svg>

        <div className="space-y-3">
          <div className="rounded-r-2xl border-l-4 bg-[var(--surface-card)] p-3" style={{ borderLeftColor: s.color }}>
            <p className="text-[14.5px] font-bold leading-snug text-[var(--ink-primary)]">{s.en}</p>
            {showBn && (
              <p className="mt-1.5 border-t border-black/8 pt-1.5 text-[12.5px] leading-relaxed text-[var(--ink-secondary)]">
                {s.bn}
              </p>
            )}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {STORY_STEPS.map((st, i) => (
              <button
                key={st.step}
                type="button"
                onClick={() => {
                  setIdx(i);
                  stopSpeaking();
                  setIsSpk(false);
                }}
                className="btn-3d-soft rounded-xl px-3 py-1.5 text-xs font-bold transition-colors"
                style={{
                  backgroundColor: i === idx ? st.color : "#ffffff",
                  color: i === idx ? "#ffffff" : "#1d2a44",
                }}
              >
                Step {st.step}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="rounded-xl bg-[var(--accent-soft)] px-3.5 py-2 text-[12px] font-semibold text-[var(--accent-ink)]">
        <strong>Moral:</strong> ইচ্ছা থাকলে উপায় হয় (Where there is a will, there is a way!)
      </p>
    </div>
  );
}

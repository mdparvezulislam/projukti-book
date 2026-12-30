import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";

const STAGES = [
  { t: 0, name: "ইন্টারফেজ", desc: "প্রস্তুতিমূলক ধাপ — DNA-এর অনুলিপি তৈরি হচ্ছে।" },
  { t: 1.2, name: "প্রোফেজ", desc: "নিউক্লিয়াস বড় হচ্ছে, ক্রোমোজোম খাটো ও মোটা হচ্ছে।" },
  { t: 2.3, name: "প্রো-মেটাফেজ", desc: "নিউক্লিয়ার ঝিল্লি বিলুপ্ত, স্পিন্ডল যন্ত্র তৈরি হচ্ছে।" },
  { t: 3.4, name: "মেটাফেজ", desc: "ক্রোমোজোমগুলো বিষুবীয় অঞ্চলে এক সারিতে দাঁড়িয়ে!" },
  { t: 4.6, name: "অ্যানাফেজ", desc: "সেন্ট্রোমিয়ার দুভাগ! ক্রোমাটিডগুলো বিপরীত মেরুতে ছুটছে।" },
  { t: 5.8, name: "টেলোফেজ", desc: "দুই মেরুতে নতুন দুটি নিউক্লিয়াস গঠিত হচ্ছে।" },
  { t: 6.9, name: "সাইটোকাইনেসিস", desc: "কোষ দুটি সম্পূর্ণ আলাদা হয়ে গেল!" },
] as const;

function lerp(a: number, b: number, p: number): number {
  return a + (b - a) * Math.max(0, Math.min(1, p));
}

export function MitosisSimulatorSvg() {
  const [t, setT] = useState(3.4);
  const [playing, setPlaying] = useState(false);
  const [isPlant, setIsPlant] = useState(false);
  const [pairs, setPairs] = useState<2 | 3>(2); // 2n = 4 or 2n = 6

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setT((prev) => {
        if (prev >= 7) {
          setPlaying(false);
          return 7;
        }
        return Number((prev + 0.06).toFixed(2));
      });
    }, 50);
    return () => window.clearInterval(id);
  }, [playing]);

  const stage =
    t < 0.8
      ? STAGES[0]
      : t < 1.9
      ? STAGES[1]
      : t < 2.9
      ? STAGES[2]
      : t < 4.0
      ? STAGES[3]
      : t < 5.3
      ? STAGES[4]
      : t < 6.4
      ? STAGES[5]
      : STAGES[6];

  const isAnaphaseChallengeDone = t >= 4.1 && t <= 5.2;
  const totalChromosomes = t >= 4.2 && t < 6.4 ? pairs * 4 : pairs * 2;
  const cellCount = t >= 6.4 ? 2 : 1;

  // Dynamic positions
  const sep = t >= 4.0 ? lerp(0, 96, (t - 4.0) / 1.4) : 0;
  const pinch = !isPlant && t >= 5.6 ? lerp(0, 48, (t - 5.6) / 1.3) : 0;
  const plateAlpha = isPlant && t >= 5.7 ? lerp(0, 1, (t - 5.7) / 1.1) : 0;
  const spindleAlpha = t >= 1.8 && t <= 5.8 ? (t < 2.6 ? (t - 1.8) / 0.8 : t > 5.0 ? (5.8 - t) / 0.8 : 1) : 0;
  const nucleusAlpha = t < 2.1 ? lerp(1, 0, Math.max(0, (t - 1.4) / 0.7)) : t > 5.4 ? lerp(0, 1, (t - 5.4) / 1.0) : 0;
  const rowWidth = pairs === 2 ? [-54, -18, 18, 54] : [-72, -43, -14, 14, 43, 72];

  return (
    <div className="grid gap-5 lg:grid-cols-[1.15fr_1fr] items-start">
      <div className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-black/5 overflow-hidden">
        <svg viewBox="0 0 460 300" className="w-full h-auto" role="img" aria-label={`মাইটোসিস পর্যায়: ${stage.name}`}>
          <rect x="0" y="0" width="460" height="300" rx="14" fill="#fffafc" />

          {/* Cell Body: Plant (Rectangle) vs Animal (Pinching Ellipse) */}
          {isPlant ? (
            <g>
              <rect x="85" y="42" width="290" height="216" rx="22" fill="#fdedf2" stroke="#6d1238" strokeWidth="7" />
              <rect x="94" y="51" width="272" height="198" rx="16" fill="#fff4f8" stroke="#c96b8e" strokeWidth="2" />
              {plateAlpha > 0 && (
                <line
                  x1="230"
                  y1={150 - plateAlpha * 98}
                  x2="230"
                  y2={150 + plateAlpha * 98}
                  stroke="#6d1238"
                  strokeWidth="6"
                  strokeDasharray="10 6"
                  strokeLinecap="round"
                />
              )}
            </g>
          ) : (
            <path
              d={`M ${230 - 150} 150
                  C ${230 - 150} ${40}, ${230 - 50} ${40}, 230 ${42 + pinch * 1.95}
                  C ${230 + 50} ${40}, ${230 + 150} ${40}, ${230 + 150} 150
                  C ${230 + 150} ${260}, ${230 + 50} ${260}, 230 ${258 - pinch * 1.95}
                  C ${230 - 50} ${260}, ${230 - 150} ${260}, ${230 - 150} 150 Z`}
              fill="#fdedf2"
              stroke="#a8124a"
              strokeWidth="4"
            />
          )}

          {/* Poles */}
          {spindleAlpha > 0 && (
            <g opacity={spindleAlpha * 0.8}>
              <circle cx="96" cy="150" r="6" fill="#a8124a" />
              <circle cx="364" cy="150" r="6" fill="#a8124a" />
              {rowWidth.map((dy, idx) => (
                <g key={idx}>
                  <path
                    d={`M 96 150 Q ${162} ${150 + dy * 1.15} ${230 - sep * 0.72} ${150 + dy * 0.92}`}
                    fill="none"
                    stroke="#d98aa8"
                    strokeWidth="1.4"
                  />
                  <path
                    d={`M 364 150 Q ${298} ${150 + dy * 1.15} ${230 + sep * 0.72} ${150 + dy * 0.92}`}
                    fill="none"
                    stroke="#d98aa8"
                    strokeWidth="1.4"
                  />
                </g>
              ))}
            </g>
          )}

          {/* Nuclear Membrane (Interphase / Prophase / Telophase) */}
          {nucleusAlpha > 0 && t < 3 && (
            <circle cx="230" cy="150" r="76" fill="#fbe2ec" stroke="#8a2c52" strokeWidth="2.5" strokeDasharray="7 5" opacity={nucleusAlpha} />
          )}
          {nucleusAlpha > 0 && t > 5 && (
            <g opacity={nucleusAlpha}>
              <circle cx="152" cy="150" r="54" fill="#fbe2ec" stroke="#8a2c52" strokeWidth="2.5" />
              <circle cx="308" cy="150" r="54" fill="#fbe2ec" stroke="#8a2c52" strokeWidth="2.5" />
            </g>
          )}

          {/* Chromosomes (maternal red / paternal blue) */}
          {rowWidth.map((dy, idx) => {
            const isMaternal = idx % 2 === 0;
            const col = isMaternal ? "#c81e5c" : "#1d4ed8";
            const y = 150 + dy * (t < 1.2 ? 0.65 : t < 3.0 ? 0.85 : 0.95);
            const scatterX = t < 2.2 ? Math.sin(idx * 2.1) * 28 : 0;
            const split = t >= 4.0;
            if (!split) {
              const x = 230 + scatterX;
              return (
                <g key={idx} transform={`translate(${x},${y})`}>
                  <path d="M -8 -10 Q 0 0 8 10 M 8 -10 Q 0 0 -8 10" stroke={col} strokeWidth="4.2" strokeLinecap="round" fill="none" />
                  <circle cx="0" cy="0" r="3" fill="#1e1b2e" />
                </g>
              );
            }
            const leftX = 230 - Math.min(82, sep * 0.85);
            const rightX = 230 + Math.min(82, sep * 0.85);
            return (
              <g key={idx}>
                <g transform={`translate(${leftX},${y})`}>
                  <path d="M 8 -9 L -4 0 L 8 9" stroke={col} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  <circle cx="-4" cy="0" r="2.6" fill="#1e1b2e" />
                </g>
                <g transform={`translate(${rightX},${y})`}>
                  <path d="M -8 -9 L 4 0 L -8 9" stroke={col} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  <circle cx="4" cy="0" r="2.6" fill="#1e1b2e" />
                </g>
              </g>
            );
          })}

          {/* Cell label */}
          <text x="16" y="282" fontSize="11.5" fontWeight="700" fill="#6d1238">
            {isPlant ? "উদ্ভিদকোষ (কোষপ্লেট)" : "প্রাণিকোষ (ঝিল্লি খাঁজ)"} • 2n = {pairs * 2}
          </text>
          <text x="444" y="282" textAnchor="end" fontSize="11.5" fontWeight="700" fill="#1d4ed8">
            কোষ সংখ্যা: {cellCount}
          </text>
        </svg>
      </div>

      {/* Interactive Controls Column */}
      <div className="space-y-3.5">
        <label className="block space-y-1">
          <span className="flex justify-between text-xs font-semibold">
            <span>বিভাজনের সময়রেখা টানো</span>
            <span className="tabular-nums">{t.toFixed(1)} / 7.0</span>
          </span>
          <input
            type="range"
            min={0}
            max={7}
            step={0.05}
            value={t}
            onChange={(e) => {
              setPlaying(false);
              setT(Number(e.target.value));
            }}
            className="w-full accent-[var(--subj-hot,#a8124a)]"
          />
        </label>

        {/* Stage quick-jump pills */}
        <div className="flex flex-wrap gap-1.5">
          {STAGES.map((st) => (
            <button
              key={st.name}
              type="button"
              onClick={() => {
                setPlaying(false);
                setT(st.t);
              }}
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold border transition ${
                stage.name === st.name
                  ? "border-[var(--subj-hot,#a8124a)] bg-[var(--subj-hot,#a8124a)] text-white"
                  : "border-[var(--subj-line,#e6c4d0)] bg-white/80 text-[var(--subj-ink,#2b1220)] hover:border-[var(--subj-hot,#a8124a)]"
              }`}
            >
              {st.name}
            </button>
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              if (t >= 6.9) setT(0);
              setPlaying((p) => !p);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--subj-hot,#a8124a)] px-4 py-2 text-xs font-bold text-white"
          >
            {playing ? <Pause className="h-3.5 w-3.5" aria-hidden="true" /> : <Play className="h-3.5 w-3.5" aria-hidden="true" />}
            {playing ? "থামাও" : "শুরু থেকে চালাও"}
          </button>
          <button
            type="button"
            onClick={() => setIsPlant((p) => !p)}
            aria-pressed={isPlant}
            className="rounded-xl border border-current/30 bg-white/75 px-3 py-2 text-xs font-semibold text-[#2b1220]"
          >
            {isPlant ? "প্রাণিকোষ দেখাও" : "উদ্ভিদকোষ দেখাও"}
          </button>
          <button
            type="button"
            onClick={() => setPairs((p) => (p === 2 ? 3 : 2))}
            aria-pressed={pairs === 3}
            className="rounded-xl border border-current/30 bg-white/75 px-3 py-2 text-xs font-semibold text-[#2b1220]"
          >
            {pairs === 2 ? "2n = 6 করো" : "2n = 4 করো"}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setT(0);
            }}
            aria-label="রিসেট"
            className="rounded-xl border border-current/30 bg-white/75 px-2.5 py-2 text-[#2b1220]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Big live readout */}
        <div className="pt-1">
          <p className="rethink-big text-3xl sm:text-4xl">{stage.name}</p>
          <p className="mt-1 text-sm font-medium" aria-live="polite">
            {stage.desc}
          </p>
        </div>

        {/* Mini live ledger */}
        <div className="grid grid-cols-2 gap-2 text-xs tabular-nums">
          <div className="rounded-xl bg-white/75 px-3 py-2 text-[#2b1220]">
            <span className="opacity-70">মোট ক্রোমোজোম</span>
            <p className="text-base font-bold">{totalChromosomes} টি</p>
          </div>
          <div className="rounded-xl bg-white/75 px-3 py-2 text-[#2b1220]">
            <span className="opacity-70">কোষ সংখ্যা</span>
            <p className="text-base font-bold">{cellCount} টি</p>
          </div>
        </div>

        {/* Micro-Challenge Box (.tsk) */}
        <p className={`rethink-tsk ${isAnaphaseChallengeDone ? "is-done" : ""}`}>
          {isAnaphaseChallengeDone
            ? "দারুণ হয়েছে! অ্যানাফেজেই একটি কোষের ভেতর ক্রোমাটিড আলাদা হওয়ায় ক্রোমোজোম সংখ্যা সাময়িক দ্বিগুণ থাকে।"
            : "কাজ: এমন জায়গায় থামাও যেখানে কোষ একটিই, অথচ তাতে ক্রোমোজোম সংখ্যা দ্বিগুণ।"}
        </p>
      </div>
    </div>
  );
}

export function ChromosomeShapeSvg() {
  const [pos, setPos] = useState(50); // 0 = end (I), 50 = middle (V)

  const meta =
    pos >= 43
      ? { letter: "V", name: "মেটাসেন্ট্রিক", desc: "সেন্ট্রোমিয়ার একেবারে মাঝখানে — দুই বাহু সমান।" }
      : pos >= 26
      ? { letter: "L", name: "সাবমেটাসেন্ট্রিক", desc: "সেন্ট্রোমিয়ার মাঝখান থেকে একটু সরে — এক বাহু বড়, এক বাহু ছোট।" }
      : pos >= 8
      ? { letter: "J", name: "অ্যাক্রোসেন্ট্রিক", desc: "সেন্ট্রোমিয়ার প্রান্তের কাছে — এক বাহু বেশ লম্বা, আরেকটি খুব ছোট।" }
      : { letter: "I", name: "টেলোসেন্ট্রিক", desc: "সেন্ট্রোমিয়ার একেবারে প্রান্তে — দেখতে সোজা দণ্ডের মতো।" };

  const armA = 18 + (pos / 100) * 110;
  const armB = 128 - armA;
  const angleSpread = pos < 8 ? 0 : lerp(22, 42, (pos - 8) / 42);
  const rad = (angleSpread * Math.PI) / 180;
  const cx = 250;
  const cy = 110;
  const isJChallengeDone = meta.letter === "J";

  return (
    <div className="grid gap-5 md:grid-cols-[1.1fr_1fr] items-center">
      <div className="rounded-2xl bg-white p-3 text-[#2b1220] shadow-sm">
        <svg viewBox="0 0 360 220" className="w-full h-auto" role="img" aria-label={`ক্রোমোজোম আকৃতি ${meta.letter}`}>
          <rect x="0" y="0" width="360" height="220" rx="12" fill="#fffafc" />
          {/* Metaphase X view on left */}
          <g transform="translate(88,110)">
            <text x="0" y="-76" textAnchor="middle" fontSize="11" fontWeight="700" fill="#6d4a59">মেটাফেজ</text>
            <line x1="-10" y1={-armA * 0.52} x2="-10" y2={armB * 0.52} stroke="#c81e5c" strokeWidth="9" strokeLinecap="round" />
            <line x1="10" y1={-armA * 0.52} x2="10" y2={armB * 0.52} stroke="#c81e5c" strokeWidth="9" strokeLinecap="round" />
            <circle cx="0" cy={((armB - armA) * 0.25) * 0.2} r="7" fill="#1e1b2e" />
            <text x="0" y="92" textAnchor="middle" fontSize="11" fill="#6d4a59">({pos}%)</text>
          </g>

          {/* Divider arrow */}
          <text x="172" y="114" textAnchor="middle" fontSize="22" fontWeight="800" fill="#a8124a">→</text>

          {/* Anaphase V/L/J/I view on right */}
          <g transform={`translate(${cx},${cy - 22})`}>
            <text x="0" y="-54" textAnchor="middle" fontSize="11" fontWeight="700" fill="#6d4a59">অ্যানাফেজ ({meta.letter})</text>
            <line
              x1="0"
              y1="0"
              x2={-Math.sin(rad) * armA * 0.85}
              y2={Math.cos(rad) * armA * 0.85}
              stroke="#1d4ed8"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <line
              x1="0"
              y1="0"
              x2={Math.sin(rad) * armB * 0.85}
              y2={Math.cos(rad) * armB * 0.85}
              stroke="#1d4ed8"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <circle cx="0" cy="0" r="8" fill="#1e1b2e" />
            <text x="0" y="114" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1d4ed8">
              আকৃতি: {meta.letter}
            </text>
          </g>
        </svg>
      </div>

      <div className="space-y-3">
        <label className="block space-y-1">
          <span className="flex justify-between text-xs font-semibold">
            <span>সেন্ট্রোমিয়ার ওপর থেকে</span>
            <span className="tabular-nums">{pos}%</span>
          </span>
          <input
            type="range"
            min={0}
            max={50}
            value={pos}
            onChange={(e) => setPos(Number(e.target.value))}
            className="w-full accent-[#ff9dbd]"
          />
        </label>

        <div className="pt-1">
          <p className="font-display text-4xl font-extrabold text-[#ffd84a] tabular-nums">
            {meta.letter} • {meta.name}
          </p>
          <p className="mt-1 text-sm opacity-90" aria-live="polite">
            {meta.desc}
          </p>
        </div>

        <p className={`rethink-tsk text-[#2b1220] ${isJChallengeDone ? "is-done" : ""}`}>
          {isJChallengeDone
            ? "চমৎকার! ঠিক অ্যাক্রোসেন্ট্রিক (J আকৃতি) তৈরি করেছ।"
            : "কাজ: স্লাইডার সরিয়ে অ্যাক্রোসেন্ট্রিক (J আকৃতি) বানাও!"}
        </p>
      </div>
    </div>
  );
}

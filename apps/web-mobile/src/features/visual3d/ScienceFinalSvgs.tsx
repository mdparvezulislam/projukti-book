import { useState } from "react";

const LANDFORMS = [
  {
    id: "mountain",
    name: "পাহাড় ও পর্বত",
    emoji: "⛰️",
    desc: "সমুদ্রপৃষ্ঠ থেকে অনেক উঁচু ও খাড়া ঢালযুক্ত ভূমিরূপ।",
    bd: "বাংলাদেশের উদাহরণ: বান্দরবান, রাঙামাটি ও খাগড়াছড়ির পাহাড় (তাজিংডং, কেওক্রাডং)।",
    risk: "সতর্কতা: পাহাড় কাটলে ভূমিধস হয় — তাই গাছ লাগানো জরুরি।",
  },
  {
    id: "plain",
    name: "সমতল ভূমি",
    emoji: "🌾",
    desc: "সমুদ্রপৃষ্ঠ থেকে সামান্য উঁচু, প্রায় সমান ও উর্বর জমি।",
    bd: "বাংলাদেশের বেশির ভাগ অংশ নদীর পলি দিয়ে তৈরি উর্বর সমতল ভূমি।",
    risk: "সুবিধা: ধান-পাট চাষ, বসতি ও রাস্তাঘাট তৈরির জন্য সবচেয়ে উপযোগী।",
  },
  {
    id: "river",
    name: "নদী ও মোহনা",
    emoji: "🌊",
    desc: "পাহাড় থেকে প্রবাহিত হয়ে পলি বয়ে সমুদ্রে গিয়ে মেশে।",
    bd: "বাংলাদেশের উদাহরণ: পদ্মা, মেঘনা, যমুনা ও ব্রহ্মপুত্র।",
    risk: "পরিবর্তন: বন্যায় ক্ষয় ও ভাঙন ঘটে; তীরে গাছ লাগালে ভাঙন কমে।",
  },
  {
    id: "mangrove",
    name: "ম্যানগ্রোভ বন",
    emoji: "🌿",
    desc: "সমুদ্র উপকূলের লবণাক্ত ও জোয়ার-ভাটার মাটিতে গড়ে ওঠা বন।",
    bd: "বাংলাদেশের গর্ব: বিশ্বের বৃহত্তম ম্যানগ্রোভ বন সুন্দরবন।",
    risk: "সুরক্ষা: ঘূর্ণিঝড়, জলোচ্ছ্বাস ও উপকূল ভাঙন থেকে ঢাল হয়ে রক্ষা করে!",
  },
] as const;

export function LandformsSvg() {
  const [selected, setSelected] = useState<string>("mountain");
  const [seen, setSeen] = useState<string[]>(["mountain"]);
  const zone = LANDFORMS.find((l) => l.id === selected) ?? LANDFORMS[0];

  function pick(id: string) {
    setSelected(id);
    setSeen((p) => (p.includes(id) ? p : [...p, id]));
  }

  return (
    <div className="space-y-3.5">
      <div className="rounded-2xl bg-white p-3 shadow-md ring-1 ring-black/5 overflow-hidden">
        <svg viewBox="0 0 640 250" className="w-full h-auto" role="img" aria-label={`ভূমিরূপ: ${zone.name}`}>
          <defs>
            <linearGradient id="lf-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7dd3fc" />
              <stop offset="65%" stopColor="#e0f2fe" />
              <stop offset="100%" stopColor="#fef9c3" />
            </linearGradient>
            <linearGradient id="lf-mtn-dark" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#475569" />
              <stop offset="100%" stopColor="#1e293b" />
            </linearGradient>
            <linearGradient id="lf-mtn-light" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>
            <linearGradient id="lf-plain" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4ade80" />
              <stop offset="100%" stopColor="#15803d" />
            </linearGradient>
            <linearGradient id="lf-river" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="50%" stopColor="#0284c7" />
              <stop offset="100%" stopColor="#0f766e" />
            </linearGradient>
            <linearGradient id="lf-earth" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#a16207" />
              <stop offset="100%" stopColor="#713f12" />
            </linearGradient>
            <radialGradient id="lf-sun" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="70%" stopColor="#facc15" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Sky, Sun & Clouds */}
          <rect x="0" y="0" width="640" height="250" rx="14" fill="url(#lf-sky)" />
          <circle cx="535" cy="52" r="38" fill="url(#lf-sun)" opacity="0.55" />
          <circle cx="535" cy="52" r="21" fill="#fde047" />
          <g fill="#ffffff" opacity="0.88">
            <ellipse cx="145" cy="48" rx="34" ry="12" />
            <circle cx="132" cy="40" r="14" />
            <circle cx="155" cy="36" r="16" />
            <ellipse cx="348" cy="44" rx="28" ry="10" />
            <circle cx="340" cy="36" r="12" />
            <circle cx="358" cy="38" r="10" />
          </g>
          {/* Soaring birds */}
          <path d="M 255 68 Q 261 62 267 68 Q 273 62 279 68" fill="none" stroke="#334155" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M 412 58 Q 417 53 422 58 Q 427 53 432 58" fill="none" stroke="#334155" strokeWidth="1.5" strokeLinecap="round" />

          {/* 1. Mountain Range (Clickable) */}
          <g
            onClick={() => pick("mountain")}
            className="cursor-pointer transition-opacity"
            opacity={selected === "mountain" ? 1 : 0.78}
          >
            {/* Distant ridge */}
            <polygon points="18,185 82,78 148,185" fill="#64748b" opacity="0.7" />
            {/* Main peak */}
            <polygon points="-4,192 98,36 200,192" fill="url(#lf-mtn-light)" />
            {/* Shaded face */}
            <polygon points="98,36 122,192 200,192" fill="url(#lf-mtn-dark)" opacity="0.6" />
            {/* Snow cap */}
            <polygon points="98,36 74,74 88,69 98,80 109,68 122,74" fill="#f8fafc" />
            {/* Side peak */}
            <polygon points="108,192 152,102 208,192" fill="#334155" opacity="0.82" />
            {/* Green foothill */}
            <path d="M 0 185 Q 65 148 135 170 T 215 185 L 215 200 L 0 200 Z" fill="#166534" />
            {selected === "mountain" && (
              <rect x="44" y="12" width="108" height="22" rx="11" fill="#0f172a" />
            )}
            {selected === "mountain" && (
              <text x="98" y="27" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                ⛰️ পাহাড় ও পর্বত
              </text>
            )}
          </g>

          {/* 2. Fertile Plain & Village (Clickable) */}
          <g
            onClick={() => pick("plain")}
            className="cursor-pointer transition-opacity"
            opacity={selected === "plain" ? 1 : 0.78}
          >
            <path d="M 180 165 Q 260 156 340 166 L 340 200 L 180 200 Z" fill="url(#lf-plain)" />
            {/* Paddy field rows */}
            <path d="M 192 178 H 324 M 196 186 H 320 M 202 193 H 316" stroke="#bbf7d0" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.7" />
            {/* Tiny Bangladesh village cottage */}
            <rect x="236" y="148" width="32" height="19" rx="2" fill="#fef3c7" stroke="#92400e" strokeWidth="1.2" />
            <polygon points="230,149 252,135 274,149" fill="#b45309" />
            <rect x="249" y="156" width="7" height="11" fill="#78350f" />
            {/* Coconut palm */}
            <path d="M 284 166 Q 288 148 282 132" fill="none" stroke="#78350f" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M 282 132 Q 270 128 265 136 M 282 132 Q 296 126 300 135 M 282 132 Q 286 120 276 120" fill="none" stroke="#15803d" strokeWidth="2.8" strokeLinecap="round" />
            {selected === "plain" && (
              <rect x="206" y="106" width="98" height="22" rx="11" fill="#15803d" />
            )}
            {selected === "plain" && (
              <text x="255" y="121" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                🌾 সমতল ভূমি
              </text>
            )}
          </g>

          {/* 3. Winding River & Boat (Clickable) */}
          <g
            onClick={() => pick("river")}
            className="cursor-pointer transition-opacity"
            opacity={selected === "river" ? 1 : 0.78}
          >
            <path d="M 326 164 Q 390 156 468 168 L 468 202 L 326 202 Z" fill="url(#lf-river)" />
            {/* Shimmer ripples */}
            <path d="M 340 176 Q 358 172 376 176 T 412 176" fill="none" stroke="#e0f2fe" strokeWidth="2" strokeLinecap="round" opacity="0.85">
              <animate attributeName="stroke-dashoffset" from="18" to="0" dur="2.2s" repeatCount="indefinite" />
            </path>
            <path d="M 358 188 Q 378 184 398 188 T 436 188" fill="none" stroke="#bae6fd" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
            {/* Classic Bangladeshi wooden boat */}
            <g transform="translate(382, 162)">
              <path d="M 0 10 Q 18 18 38 10 L 32 16 Q 18 20 6 16 Z" fill="#78350f" />
              <path d="M 14 10 L 14 -6 Q 26 -2 28 8 Z" fill="#fef08a" stroke="#ca8a04" strokeWidth="1" />
            </g>
            {selected === "river" && (
              <rect x="348" y="122" width="96" height="22" rx="11" fill="#0369a1" />
            )}
            {selected === "river" && (
              <text x="396" y="137" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                🌊 নদী ও মোহনা
              </text>
            )}
          </g>

          {/* 4. Sundarbans Mangrove Forest (Clickable) */}
          <g
            onClick={() => pick("mangrove")}
            className="cursor-pointer transition-opacity"
            opacity={selected === "mangrove" ? 1 : 0.78}
          >
            <path d="M 456 168 Q 545 160 640 166 L 640 202 L 456 202 Z" fill="#0f766e" />
            {[486, 536, 588].map((x, i) => (
              <g key={x}>
                {/* Arched Sundari breathing roots (শ্বাসমূল) */}
                <path d={`M ${x - 16} 180 Q ${x - 8} 166 ${x - 2} 174 M ${x + 16} 180 Q ${x + 8} 166 ${x + 2} 174`} fill="none" stroke="#451a03" strokeWidth="2.4" />
                <line x1={x} y1={126 - (i % 2) * 8} x2={x} y2="174" stroke="#78350f" strokeWidth="5.5" strokeLinecap="round" />
                <ellipse cx={x} cy={118 - (i % 2) * 8} rx="24" ry="18" fill="#15803d" />
                <ellipse cx={x - 9} cy={112 - (i % 2) * 8} rx="14" ry="12" fill="#22c55e" opacity="0.82" />
                <ellipse cx={x + 10} cy={120 - (i % 2) * 8} rx="13" ry="10" fill="#166534" opacity="0.85" />
              </g>
            ))}
            {/* Tiny শ্বাসমূল tips */}
            {[472, 512, 560, 612].map((rx) => (
              <line key={rx} x1={rx} y1="168" x2={rx} y2="157" stroke="#78350f" strokeWidth="2.2" strokeLinecap="round" />
            ))}
            {selected === "mangrove" && (
              <rect x="488" y="80" width="110" height="22" rx="11" fill="#0f766e" />
            )}
            {selected === "mangrove" && (
              <text x="543" y="95" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                🌿 ম্যানগ্রোভ বন
              </text>
            )}
          </g>

          {/* Ground Cross-Section & Interactive Labels */}
          <rect x="0" y="196" width="640" height="54" fill="url(#lf-earth)" />
          <path d="M 0 196 Q 160 191 320 196 T 640 196" fill="none" stroke="#166534" strokeWidth="4" />
          {[
            { id: "mountain", x: 96, lbl: "পাহাড়" },
            { id: "plain", x: 256, lbl: "সমতল ভূমি" },
            { id: "river", x: 396, lbl: "নদী ও মোহনা" },
            { id: "mangrove", x: 545, lbl: "ম্যানগ্রোভ বন" },
          ].map((item) => (
            <g key={item.id} onClick={() => pick(item.id)} className="cursor-pointer">
              <rect
                x={item.x - 46}
                y="209"
                width="92"
                height="26"
                rx="13"
                fill={selected === item.id ? "#fef08a" : "#ffffff"}
                opacity={selected === item.id ? 1 : 0.88}
              />
              <text
                x={item.x}
                y="226"
                textAnchor="middle"
                fontSize="11.5"
                fontWeight="700"
                fill={selected === item.id ? "#0f172a" : "#334155"}
              >
                {item.lbl}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className="flex flex-wrap gap-2">
        {LANDFORMS.map((l) => (
          <button
            key={l.id}
            type="button"
            onClick={() => pick(l.id)}
            className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
              selected === l.id
                ? "border-[var(--subj-hot,var(--accent))] bg-[var(--subj-hot,var(--accent))] text-white"
                : "border-[var(--subj-line,var(--border-hairline))] bg-white/85 text-[#14182e]"
            }`}
          >
            {l.emoji} {l.name}
          </button>
        ))}
      </div>

      <div className="rounded-xl bg-white/90 p-3.5 text-sm text-[#0f172a] space-y-1 ring-1 ring-black/5">
        <p className="font-bold text-[#0f766e]">{zone.emoji} {zone.name}</p>
        <p>{zone.desc}</p>
        <p className="text-xs font-semibold text-[#334155]">{zone.bd}</p>
        <p className="text-xs text-[#92400e]">{zone.risk}</p>
      </div>

      <p className={`rethink-tsk ${seen.length === 4 ? "is-done" : ""}`}>
        {seen.length === 4
          ? "চমৎকার! পাহাড় থেকে সুন্দরবন পর্যন্ত বাংলাদেশের ৪টি ভূমিরূপই চিনে ফেলেছ!"
          : `কাজ: ছবির ৪টি ভূমিরূপেই ট্যাপ করে পার্থক্য দেখো (${seen.length}/4)।`}
      </p>
    </div>
  );
}

const POLLUTIONS = [
  { id: "air", label: "বায়ু দূষণ", cause: "গাড়ি ও কলকারখানার কালো ধোঁয়া", fix: "গাছ লাগানো ও ধোঁয়ামুক্ত যানবাহন ব্যবহার" },
  { id: "water", label: "পানি দূষণ", cause: "প্লাস্টিক, ময়লা ও রাসায়নিক বর্জ্য ফেলা", fix: "পানিতে বর্জ্য না ফেলা ও বর্জ্য শোধন" },
  { id: "soil", label: "মাটি দূষণ", cause: "পলিথিন ও অতিরিক্ত রাসায়নিক সার", fix: "পাটের ব্যাগ ও জৈব সার ব্যবহার" },
  { id: "sound", label: "শব্দ দূষণ", cause: "অপ্রয়োজনীয় হর্ন ও উচ্চ শব্দের মাইক", fix: "হর্ন কম বাজানো ও নীরব এলাকা মানা" },
] as const;

export function PollutionShieldSvg() {
  const [cleaned, setCleaned] = useState<string[]>([]);
  const pct = Math.round((cleaned.length / POLLUTIONS.length) * 100);

  function toggle(id: string) {
    setCleaned((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  }

  return (
    <div className="space-y-3.5">
      <div className="rounded-2xl bg-white p-4 text-[#0f172a] shadow-sm ring-1 ring-black/5 space-y-3">
        <div className="flex items-center justify-between text-sm font-bold">
          <span>পরিবেশ সুরক্ষা স্কোর</span>
          <span className="tabular-nums text-[#0f766e]">{pct}% পরিচ্ছন্ন</span>
        </div>
        <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${pct}%`,
              backgroundColor: pct === 100 ? "#16a34a" : pct >= 50 ? "#0f766e" : "#ea580c",
            }}
          />
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          {POLLUTIONS.map((p) => {
            const ok = cleaned.includes(p.id);
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => toggle(p.id)}
                className={`rounded-xl border-2 p-3 text-left transition ${
                  ok
                    ? "border-emerald-500 bg-emerald-50 text-emerald-950"
                    : "border-rose-200 bg-rose-50/70 text-rose-950 hover:border-emerald-400"
                }`}
              >
                <p className="text-xs font-extrabold">
                  {ok ? "✅ পরিচ্ছন্ন: " : "⚠️ দূর করো: "}
                  {p.label}
                </p>
                <p className="mt-0.5 text-[11px] opacity-85">
                  {ok ? `প্রতিকার: ${p.fix}` : `কারণ: ${p.cause}`}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      <p className={`rethink-tsk ${pct === 100 ? "is-done" : ""}`}>
        {pct === 100
          ? "সাবাশ! ৪ ধরনের দূষণই বন্ধ করে সবুজ বাংলাদেশ গড়ে তুলেছ (৩R: Reduce, Reuse, Recycle)!"
          : `কাজ: সবগুলো দূষণ কার্ডে ট্যাপ করে পরিবেশকে ১০০% পরিচ্ছন্ন করো (${pct}%)।`}
      </p>
    </div>
  );
}

const TECH_ERAS = [
  { id: "transport", name: "যাতায়াত", old: "পায়ে হাঁটা, গরুর গাড়ি ও পালতোলা নৌকা", modern: "ট্রেন, উড়োজাহাজ ও বৈদ্যুতিক গাড়ি", emoji: "🚄" },
  { id: "agri", name: "কৃষি", old: "লাঙল-জোয়াল ও হাতে পানি সেচ", modern: "ট্রাক্টর, সেচ পাম্প ও উচ্চফলনশীল বীজ", emoji: "🚜" },
  { id: "medical", name: "চিকিৎসা", old: "গাছপালার টোটকা ও সাধারণ পর্যবেক্ষণ", modern: "ভ্যাকসিন, এক্স-রে, আল্ট্রাসনোগ্রাম ও থার্মোমিটার", emoji: "🏥" },
  { id: "ict", name: "যোগাযোগ ও ICT", old: "ডাকপিয়ন ও কাগজের চিঠি", modern: "মোবাইল, ইন্টারনেট, ই-বুক ও নিরাপদ পাসওয়ার্ড", emoji: "💻" },
] as const;

export function TechTimelineSvg() {
  const [selected, setSelected] = useState<string>("transport");
  const [modernView, setModernView] = useState(true);
  const era = TECH_ERAS.find((e) => e.id === selected) ?? TECH_ERAS[0];

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap gap-2">
        {TECH_ERAS.map((e) => (
          <button
            key={e.id}
            type="button"
            onClick={() => setSelected(e.id)}
            className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
              selected === e.id
                ? "border-[var(--subj-hot,var(--accent))] bg-[var(--subj-hot,var(--accent))] text-white"
                : "border-[var(--subj-line,var(--border-hairline))] bg-white/85 text-[#14182e]"
            }`}
          >
            {e.emoji} {e.name}
          </button>
        ))}
      </div>

      <div className="rounded-2xl bg-white p-4 text-[#0f172a] shadow-sm ring-1 ring-black/5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-display text-xl font-extrabold">{era.emoji} {era.name} প্রযুক্তি</span>
          <div className="inline-flex rounded-lg bg-slate-100 p-0.5 text-xs font-bold">
            <button
              type="button"
              onClick={() => setModernView(false)}
              className={`rounded-md px-2.5 py-1 ${!modernView ? "bg-amber-600 text-white" : "text-slate-600"}`}
            >
              আদিম যুগ
            </button>
            <button
              type="button"
              onClick={() => setModernView(true)}
              className={`rounded-md px-2.5 py-1 ${modernView ? "bg-[#0f766e] text-white" : "text-slate-600"}`}
            >
              আধুনিক যুগ
            </button>
          </div>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-2 text-sm">
          <div className={`rounded-xl p-3 border-2 ${!modernView ? "border-amber-500 bg-amber-50" : "border-slate-200 bg-slate-50 opacity-65"}`}>
            <p className="text-xs font-bold text-amber-800">আগে (পুরাতন প্রযুক্তি)</p>
            <p className="mt-1 font-medium">{era.old}</p>
          </div>
          <div className={`rounded-xl p-3 border-2 ${modernView ? "border-teal-600 bg-teal-50" : "border-slate-200 bg-slate-50 opacity-65"}`}>
            <p className="text-xs font-bold text-teal-800">এখন (আধুনিক প্রযুক্তি)</p>
            <p className="mt-1 font-medium">{era.modern}</p>
          </div>
        </div>
      </div>

      <p className={`rethink-tsk ${!modernView ? "is-done" : ""}`}>
        {!modernView
          ? "দারুণ! অতীত আর বর্তমান তুলনা করে বুঝে গেছ প্রযুক্তি কীভাবে জীবন সহজ করেছে।"
          : "কাজ: “আদিম যুগ” বাটনে ট্যাপ করে আগের প্রযুক্তির সাথে তুলনা করো!"}
      </p>
    </div>
  );
}

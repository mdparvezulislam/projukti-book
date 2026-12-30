import { useState } from "react";

export function FoodChainSvg() {
  const nodes = [
    { id: "sun", emoji: "☀️", label: "সূর্য", role: "সকল শক্তির মূল উৎস", color: "#f59e0b", bg: "#fef3c7", x: 56 },
    { id: "grass", emoji: "🌿", label: "ঘাস / উদ্ভিদ", role: "উৎপাদক (খাদ্য তৈরি করে)", color: "#16a34a", bg: "#dcfce7", x: 162 },
    { id: "hopper", emoji: "🦗", label: "ঘাসফড়িং", role: "১ম স্তরের খাদক", color: "#65a30d", bg: "#ecfccb", x: 268 },
    { id: "frog", emoji: "🐸", label: "ব্যাঙ", role: "২য় স্তরের খাদক (উভচর)", color: "#0d9488", bg: "#ccfbf1", x: 374 },
    { id: "snake", emoji: "🐍", label: "সাপ", role: "৩য় স্তরের খাদক", color: "#ea580c", bg: "#ffedd5", x: 480 },
    { id: "eagle", emoji: "🦅", label: "ঈগল", role: "সর্বোচ্চ খাদক", color: "#7c3aed", bg: "#ede9fe", x: 586 },
  ];
  const [selected, setSelected] = useState(nodes[0]!);

  return (
    <div className="space-y-3">
      <div className="overflow-x-auto rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-3">
        <svg viewBox="0 0 642 150" className="w-full min-w-[34rem] h-auto" role="img" aria-label="খাদ্যশৃঙ্খল ডায়াগ্রাম">
          <defs>
            <marker id="fc-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#0f766e" />
            </marker>
          </defs>
          {nodes.slice(0, -1).map((n, i) => {
            const next = nodes[i + 1]!;
            return (
              <line
                key={n.id}
                x1={n.x + 36}
                y1={68}
                x2={next.x - 36}
                y2={68}
                stroke="#0f766e"
                strokeWidth="3"
                strokeDasharray="6 4"
                markerEnd="url(#fc-arrow)"
              >
                <animate attributeName="stroke-dashoffset" from="20" to="0" dur="1.1s" repeatCount="indefinite" />
              </line>
            );
          })}
          {nodes.map((n) => {
            const active = selected.id === n.id;
            return (
              <g
                key={n.id}
                transform={`translate(${n.x}, 68)`}
                onClick={() => setSelected(n)}
                className="cursor-pointer"
              >
                <circle
                  r={active ? 36 : 31}
                  fill={n.bg}
                  stroke={n.color}
                  strokeWidth={active ? 3.5 : 2}
                />
                <text textAnchor="middle" dominantBaseline="central" fontSize="26" y="-2">
                  {n.emoji}
                </text>
                <text textAnchor="middle" y="54" fontSize="12" fontWeight="700" fill="currentColor">
                  {n.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[var(--accent-soft)] px-4 py-2.5 text-sm text-[var(--accent-ink)]">
        <span>
          <strong>{selected.emoji} {selected.label}:</strong> {selected.role}
        </span>
        <span className="text-xs opacity-80">প্রতিটি ধাপে ট্যাপ করে দেখো</span>
      </div>
    </div>
  );
}

export function WaterCycleSvg() {
  const [stage, setStage] = useState<"evap" | "cond" | "rain" | "collect">("evap");
  const info = {
    evap: "১. বাষ্পীভবন: সূর্যের তাপে নদী-সাগরের পানি জলীয় বাষ্প হয়ে উপরে ওঠে।",
    cond: "২. ঘনীভবন: উপরে ঠান্ডায় বাষ্প জমে ছোট পানিকণা হয়ে মেঘ তৈরি করে।",
    rain: "৩. বৃষ্টিপাত: পানিকণাগুলো ভারী হয়ে বৃষ্টি আকারে মাটিতে ঝরে পড়ে।",
    collect: "৪. সংগ্রহ: বৃষ্টির পানি নদী-খাল হয়ে আবার সাগরে ফিরে যায়।",
  };

  return (
    <div className="space-y-3">
      <div className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-gradient-to-b from-sky-100 to-sky-50 dark:from-slate-900 dark:to-slate-800 p-2">
        <svg viewBox="0 0 600 220" className="w-full h-auto" role="img" aria-label="পানিচক্র ডায়াগ্রাম">
          {/* Sun */}
          <circle cx="80" cy="52" r="28" fill="#facc15" />
          <circle cx="80" cy="52" r="35" fill="#facc15" opacity="0.25">
            <animate attributeName="r" values="32;40;32" dur="3s" repeatCount="indefinite" />
          </circle>

          {/* Mountain */}
          <polygon points="360,175 460,82 560,175" fill="#64748b" />
          <polygon points="434,106 460,82 486,106" fill="#f8fafc" />

          {/* River & Sea */}
          <rect x="0" y="170" width="600" height="50" fill="#0d9488" opacity="0.88" />
          <path d="M 0 170 Q 150 162 300 170 T 600 170 L 600 220 L 0 220 Z" fill="#0284c7" opacity="0.55" />

          {/* Rising Evaporation Arrows */}
          {[115, 165, 215].map((x, idx) => (
            <path
              key={x}
              d={`M ${x} 162 Q ${x - 8} 135 ${x} 108`}
              fill="none"
              stroke="#0284c7"
              strokeWidth="3"
              strokeDasharray="6 4"
            >
              <animate
                attributeName="stroke-dashoffset"
                from="0"
                to="20"
                dur={`${1.2 + idx * 0.2}s`}
                repeatCount="indefinite"
              />
            </path>
          ))}

          {/* Cloud */}
          <g transform="translate(275, 50)" onClick={() => setStage("cond")} className="cursor-pointer">
            <ellipse cx="0" cy="14" rx="44" ry="20" fill="#cbd5e1" />
            <circle cx="-18" cy="6" r="18" fill="#e2e8f0" />
            <circle cx="8" cy="2" r="22" fill="#f8fafc" />
            <circle cx="28" cy="10" r="15" fill="#e2e8f0" />
            <text x="0" y="18" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">
              ঘনীভবন (মেঘ)
            </text>
          </g>

          {/* Falling Raindrops */}
          {[250, 270, 290, 310, 410, 435].map((x, i) => (
            <line key={x} x1={x} y1="86" x2={x - 4} y2="104" stroke="#0284c7" strokeWidth="2.5" strokeLinecap="round">
              <animate
                attributeName="y1"
                values="84;156"
                dur={`${0.9 + (i % 3) * 0.2}s`}
                repeatCount="indefinite"
              />
              <animate
                attributeName="y2"
                values="98;170"
                dur={`${0.9 + (i % 3) * 0.2}s`}
                repeatCount="indefinite"
              />
            </line>
          ))}

          {/* Labels */}
          <text x="165" y="198" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">
            নদী / সাগর (সংগ্রহ)
          </text>
          <text x="165" y="128" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369a1">
            বাষ্পীভবন ↑
          </text>
          <text x="395" y="138" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369a1">
            বৃষ্টিপাত ↓
          </text>
        </svg>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {(
          [
            ["evap", "বাষ্পীভবন"],
            ["cond", "ঘনীভবন"],
            ["rain", "বৃষ্টিপাত"],
            ["collect", "সংগ্রহ"],
          ] as const
        ).map(([k, lbl]) => (
          <button
            key={k}
            type="button"
            onClick={() => setStage(k)}
            className={`rounded-lg border px-3 py-1 text-xs font-semibold transition ${
              stage === k
                ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                : "border-[var(--border-hairline)] bg-[var(--surface-subtle)]"
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>
      <p className="rounded-xl bg-[var(--accent-soft)] px-4 py-2 text-sm font-medium text-[var(--accent-ink)]">
        {info[stage]}
      </p>
    </div>
  );
}

export function FoodPyramidSvg() {
  const tiers = [
    { id: 0, label: "তেল, চর্বি ও মিষ্টি", qty: "সবচেয়ে কম পরিমাণে", ex: "ঘি, মাখন, চিনি, চিপস", color: "#ef4444" },
    { id: 1, label: "আমিষ ও দুগ্ধজাত", qty: "পরিমিত পরিমাণে", ex: "মাছ, মাংস, ডিম, ডাল, দুধ", color: "#f59e0b" },
    { id: 2, label: "ফলমূল ও শাকসবজি", qty: "পর্যাপ্ত পরিমাণে", ex: "আম, কলা, শাক, গাজর, টমেটো", color: "#16a34a" },
    { id: 3, label: "শর্করা / শস্যদানা", qty: "সবচেয়ে বেশি পরিমাণে", ex: "ভাত, রুটি, আলু, চিড়া, মুড়ি", color: "#0f766e" },
  ];
  const [active, setActive] = useState(3);
  const sel = tiers.find((t) => t.id === active) ?? tiers[3]!;

  return (
    <div className="space-y-3">
      <div className="flex flex-col items-center gap-1.5 py-2">
        {tiers.map((t, i) => {
          const widths = ["42%", "62%", "82%", "100%"];
          const isOn = active === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActive(t.id)}
              style={{ width: widths[i], backgroundColor: t.color }}
              className={`rounded-xl py-3 px-2 text-center text-white font-bold text-xs sm:text-sm transition transform ${
                isOn ? "scale-[1.03] ring-2 ring-offset-2 ring-[var(--accent)] shadow-md" : "opacity-85 hover:opacity-100"
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-3.5 text-sm space-y-1">
        <p className="font-bold text-[var(--ink-primary)]">
          {sel.label} — <span className="text-[var(--accent-ink)]">{sel.qty}</span>
        </p>
        <p className="text-xs text-[var(--ink-secondary)]">উদাহরণ: {sel.ex}</p>
      </div>
    </div>
  );
}

export function LeverBalanceSvg() {
  const [leftMass, setLeftMass] = useState(4);
  const [rightMass, setRightMass] = useState(2);
  const [rightDist, setRightDist] = useState(2);
  const leftTorque = leftMass * 1;
  const rightTorque = rightMass * rightDist;
  const angle = Math.max(-18, Math.min(18, (rightTorque - leftTorque) * 4));
  const balanced = Math.abs(leftTorque - rightTorque) < 0.1;

  return (
    <div className="space-y-3">
      <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-3">
        <svg viewBox="0 0 460 155" className="w-full h-auto" role="img" aria-label="লিভার ভারসাম্য ল্যাব">
          {/* Fulcrum */}
          <polygon points="210,145 230,100 250,145" fill="#0f766e" />
          {/* Beam */}
          <g transform={`rotate(${angle}, 230, 100)`} style={{ transition: "transform 0.35s cubic-bezier(.22,1,.36,1)" }}>
            <rect x="45" y="92" width="370" height="12" rx="6" fill="#334155" />
            {/* Left Load (fixed distance = 1) */}
            <rect x={150 - leftMass * 2} y={54} width={34 + leftMass * 4} height="38" rx="6" fill="#e11d48" />
            <text x="167" y="77" textAnchor="middle" fill="white" fontSize="12" fontWeight="700">
              {leftMass}kg
            </text>
            {/* Right Effort (variable distance) */}
            <rect x={230 + rightDist * 55 - 20} y={56} width={30 + rightMass * 4} height="36" rx="6" fill="#0284c7" />
            <text x={230 + rightDist * 55} y="78" textAnchor="middle" fill="white" fontSize="12" fontWeight="700">
              {rightMass}kg
            </text>
          </g>
        </svg>
      </div>
      <div className="grid gap-3 sm:grid-cols-3 text-xs">
        <label className="space-y-1">
          <span className="flex justify-between font-medium">
            <span>বাম ভার</span>
            <strong className="tabular-nums">{leftMass} kg</strong>
          </span>
          <input type="range" min={1} max={8} value={leftMass} onChange={(e) => setLeftMass(Number(e.target.value))} className="w-full accent-rose-600" />
        </label>
        <label className="space-y-1">
          <span className="flex justify-between font-medium">
            <span>ডান বল/ভর</span>
            <strong className="tabular-nums">{rightMass} kg</strong>
          </span>
          <input type="range" min={1} max={8} value={rightMass} onChange={(e) => setRightMass(Number(e.target.value))} className="w-full accent-sky-600" />
        </label>
        <label className="space-y-1">
          <span className="flex justify-between font-medium">
            <span>দূরত্ব</span>
            <strong className="tabular-nums">{rightDist}x</strong>
          </span>
          <input type="range" min={1} max={3} step={0.5} value={rightDist} onChange={(e) => setRightDist(Number(e.target.value))} className="w-full accent-[var(--accent)]" />
        </label>
      </div>
      <p className={`rounded-xl px-4 py-2 text-center text-sm font-semibold ${balanced ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "bg-[var(--surface-subtle)] text-[var(--ink-primary)]"}`}>
        {balanced ? "ভারসাম্য মিলেছে! কম বলে বেশি ভার তোলা সম্ভব।" : leftTorque > rightTorque ? "বাম দিক ভারী — ডান দিকের দূরত্ব বা ভর বাড়াও!" : "ডান দিক বেশি শক্তিশালী — সহজেই ভার উঠেছে!"}
      </p>
    </div>
  );
}

export function HabitatsSvg() {
  const habitats = [
    {
      id: "forest",
      name: "বনজ পরিবেশ",
      sub: "সুন্দরবন ও পাহাড়ি বন",
      plants: "শাল, সেগুন, সুন্দরী, গরান",
      animals: "বাঘ, হরিণ, বানর, পাখি",
      tip: "ধারালো নখ ও শক্তিশালী পা; সুন্দরী গাছের শ্বাসমূল",
      accent: "#15803d",
      soft: "#dcfce7",
      border: "#86efac",
      scene: (
        <svg viewBox="0 0 120 68" preserveAspectRatio="xMidYMid slice" className="h-20 w-full rounded-xl" aria-hidden="true">
          <rect width="120" height="68" fill="#d1fae5" />
          <circle cx="96" cy="18" r="10" fill="#fde047" />
          <path d="M 0 52 Q 35 42 75 50 T 120 48 V 68 H 0 Z" fill="#166534" />
          <rect x="24" y="32" width="6" height="24" rx="2" fill="#78350f" />
          <ellipse cx="27" cy="28" rx="16" ry="14" fill="#15803d" />
          <ellipse cx="21" cy="24" rx="9" ry="8" fill="#22c55e" />
          <rect x="64" y="26" width="7" height="28" rx="2" fill="#78350f" />
          <ellipse cx="67" cy="22" rx="19" ry="16" fill="#16a34a" />
          <ellipse cx="73" cy="20" rx="10" ry="9" fill="#4ade80" opacity="0.8" />
        </svg>
      ),
    },
    {
      id: "water",
      name: "জলজ পরিবেশ",
      sub: "পুকুর, হাওড় ও সাগর",
      plants: "কচুরিপানা, শাপলা, শৈবাল",
      animals: "মাছ, হাঁস, ব্যাঙ, কচ্ছপ",
      tip: "ফাঁপা বায়ুকুঠুরি (ভাসা) ও পর্দাযুক্ত পা (সাঁতার)",
      accent: "#0369a1",
      soft: "#e0f2fe",
      border: "#7dd3fc",
      scene: (
        <svg viewBox="0 0 120 68" preserveAspectRatio="xMidYMid slice" className="h-20 w-full rounded-xl" aria-hidden="true">
          <rect width="120" height="68" fill="#bae6fd" />
          <rect y="36" width="120" height="32" fill="#0284c7" />
          <path d="M 0 36 Q 20 31 40 36 T 80 36 T 120 36" fill="none" stroke="#e0f2fe" strokeWidth="2.5" />
          <ellipse cx="42" cy="39" rx="15" ry="5" fill="#16a34a" />
          <path d="M 38 35 L 42 27 L 46 35 Z" fill="#f472b6" />
          <path d="M 35 36 L 40 30 L 42 36 Z M 42 36 L 44 30 L 49 36 Z" fill="#fbcfe8" />
          <ellipse cx="82" cy="52" rx="11" ry="5.5" fill="#f59e0b" />
          <polygon points="92,52 100,46 100,58" fill="#f59e0b" />
          <circle cx="77" cy="51" r="1.4" fill="#0f172a" />
        </svg>
      ),
    },
    {
      id: "desert",
      name: "মরু পরিবেশ",
      sub: "শুষ্ক ও তপ্ত বালুভূমি",
      plants: "খেজুর, ফণীমনসা, ক্যাকটাস",
      animals: "উট, গিরগিটি, সান্ডা",
      tip: "পাতা কাঁটায় রূপান্তর ও কাণ্ডে পানি সঞ্চয়",
      accent: "#b45309",
      soft: "#fef3c7",
      border: "#fcd34d",
      scene: (
        <svg viewBox="0 0 120 68" preserveAspectRatio="xMidYMid slice" className="h-20 w-full rounded-xl" aria-hidden="true">
          <rect width="120" height="68" fill="#fef3c7" />
          <circle cx="28" cy="20" r="11" fill="#f97316" opacity="0.85" />
          <path d="M 0 46 Q 35 30 75 46 T 120 40 V 68 H 0 Z" fill="#f59e0b" />
          <path d="M 0 54 Q 48 44 120 56 V 68 H 0 Z" fill="#d97706" />
          <rect x="80" y="24" width="8" height="28" rx="4" fill="#15803d" />
          <path d="M 80 38 H 72 V 30" fill="none" stroke="#15803d" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 88 34 H 95 V 27" fill="none" stroke="#15803d" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      id: "polar",
      name: "মেরু পরিবেশ",
      sub: "তুষারাবৃত ও তীব্র শীত",
      plants: "অল্প মস ও শৈবাল",
      animals: "পেঙ্গুইন, মেরু ভাল্লুক",
      tip: "ঘন লোম ও চামড়ার নিচে মোটা চর্বির স্তর",
      accent: "#1f4f9c",
      soft: "#e6f0fa",
      border: "#93b9e8",
      scene: (
        <svg viewBox="0 0 120 68" preserveAspectRatio="xMidYMid slice" className="h-20 w-full rounded-lg" aria-hidden="true">
          <rect width="120" height="68" fill="#e6f0fa" />
          <polygon points="8,54 38,16 68,54" fill="#cbd5e1" />
          <polygon points="38,16 26,31 50,31" fill="#ffffff" />
          <polygon points="56,56 84,22 114,56" fill="#94a3b8" />
          <polygon points="84,22 72,37 96,37" fill="#f8fafc" />
          <rect y="50" width="120" height="18" fill="#f8fafc" />
          <rect y="58" width="120" height="10" fill="#60a5fa" opacity="0.55" />
          <circle cx="24" cy="14" r="2" fill="#ffffff" />
          <circle cx="64" cy="12" r="1.8" fill="#ffffff" />
          <circle cx="102" cy="18" r="2.2" fill="#ffffff" />
        </svg>
      ),
    },
  ];
  const [active, setActive] = useState(habitats[0]!);

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {habitats.map((h) => {
          const isOn = active.id === h.id;
          return (
            <button
              key={h.id}
              type="button"
              onClick={() => setActive(h)}
              style={
                isOn
                  ? { outlineColor: h.accent, backgroundColor: h.soft }
                  : undefined
              }
              className={`group rounded-2xl p-1.5 text-left transition-all duration-200 active:scale-[0.98] ${
                isOn
                  ? "outline-2 -outline-offset-1"
                  : "bg-[var(--surface-card)] hover:opacity-95"
              }`}
            >
              {h.scene}
              <div className="mt-1.5 px-1 pb-0.5">
                <p className={`text-[12.5px] font-bold leading-tight ${isOn ? "text-[#14223d]" : "text-[var(--ink-primary)]"}`}>
                  {h.name}
                </p>
                <p className={`mt-0.5 text-[11px] font-medium truncate ${isOn ? "text-[#47546e]" : "text-[var(--ink-secondary)]"}`}>
                  {h.sub}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Single soft tinted discovery note — open, warm, zero nested boxes */}
      <div
        className="grid gap-2.5 sm:grid-cols-3 rounded-2xl px-4 py-3 text-xs"
        style={{ backgroundColor: active.soft }}
      >
        <div className="min-w-0">
          <p className="text-[11px] font-bold text-[#47546e]">প্রধান উদ্ভিদ</p>
          <p className="mt-0.5 text-[13.5px] font-semibold text-[#14223d] leading-snug">
            {active.plants}
          </p>
        </div>
        <div className="min-w-0 sm:border-l sm:border-black/10 sm:pl-3.5">
          <p className="text-[11px] font-bold text-[#47546e]">প্রধান প্রাণী</p>
          <p className="mt-0.5 text-[13.5px] font-semibold text-[#14223d] leading-snug">
            {active.animals}
          </p>
        </div>
        <div className="min-w-0 sm:border-l sm:border-black/10 sm:pl-3.5">
          <p className="text-[11px] font-bold" style={{ color: active.accent }}>
            অভিযোজন কৌশল
          </p>
          <p className="mt-0.5 text-[13.5px] font-semibold text-[#14223d] leading-snug">
            {active.tip}
          </p>
        </div>
      </div>
    </div>
  );
}

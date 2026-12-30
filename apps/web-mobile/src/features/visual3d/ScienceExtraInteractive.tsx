import { useState } from "react";

const ENERGY_DEVICES = [
  { id: "fan", name: "বৈদ্যুতিক পাখা", emoji: "🌀", from: "বিদ্যুৎ শক্তি", to: "যান্ত্রিক শক্তি (বাতাস)", fromColor: "#0284c7", toColor: "#0f766e", note: "বিদ্যুৎ মোটর ঘোরায় — ঘূর্ণন থেকেই বাতাস তৈরি হয়।" },
  { id: "bulb", name: "বৈদ্যুতিক বাতি", emoji: "💡", from: "বিদ্যুৎ শক্তি", to: "আলো ও তাপ শক্তি", fromColor: "#0284c7", toColor: "#f59e0b", note: "বিদ্যুৎ প্রবাহিত হলে ফিলামেন্ট/LED আলো ও সামান্য তাপ ছড়ায়।" },
  { id: "solar", name: "সোলার প্যানেল", emoji: "☀️", from: "আলোক শক্তি (সূর্য)", to: "বিদ্যুৎ শক্তি", fromColor: "#f59e0b", toColor: "#0f766e", note: "সূর্যের আলো সরাসরি নবায়নযোগ্য বিদ্যুতে রূপান্তরিত হয়।" },
  { id: "stove", name: "গ্যাসের চুলা", emoji: "🔥", from: "রাসায়নিক শক্তি", to: "তাপ ও আলোক শক্তি", fromColor: "#7c3aed", toColor: "#ea580c", note: "জ্বালানি পুড়লে সঞ্চিত রাসায়নিক শক্তি তাপ ও আলোতে বদলে যায়।" },
  { id: "torch", name: "ব্যাটারি টর্চ", emoji: "🔦", from: "রাসায়নিক শক্তি", to: "বিদ্যুৎ → আলোক শক্তি", fromColor: "#7c3aed", toColor: "#eab308", note: "ব্যাটারির রাসায়নিক শক্তি প্রথমে বিদ্যুতে ও পরে আলোতে রূপান্তরিত হয়।" },
] as const;

export function EnergyTransformSvg() {
  const [selected, setSelected] = useState<string>("fan");
  const [visited, setVisited] = useState<string[]>(["fan"]);
  const dev = ENERGY_DEVICES.find((d) => d.id === selected) ?? ENERGY_DEVICES[0];

  function pick(id: string) {
    setSelected(id);
    setVisited((p) => (p.includes(id) ? p : [...p, id]));
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {ENERGY_DEVICES.map((d) => (
          <button
            key={d.id}
            type="button"
            onClick={() => pick(d.id)}
            className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
              selected === d.id
                ? "border-[var(--subj-hot,var(--accent))] bg-[var(--subj-hot,var(--accent))] text-white shadow-sm"
                : "border-[var(--subj-line,var(--border-hairline))] bg-white/85 text-[#14182e]"
            }`}
          >
            {d.emoji} {d.name}
          </button>
        ))}
      </div>
      <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5">
        <svg viewBox="0 0 540 130" className="w-full h-auto" role="img" aria-label={`শক্তির রূপান্তর: ${dev.name}`}>
          <rect x="8" y="25" width="165" height="80" rx="16" fill={dev.fromColor} opacity="0.14" stroke={dev.fromColor} strokeWidth="2.5" />
          <text x="90" y="56" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={dev.fromColor}>মূল শক্তি</text>
          <text x="90" y="79" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#0f172a">{dev.from}</text>
          <line x1="178" y1="65" x2="218" y2="65" stroke="#0f766e" strokeWidth="4" strokeDasharray="6 4" />
          <polygon points="218,57 234,65 218,73" fill="#0f766e" />
          <circle cx="270" cy="65" r="32" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="2" />
          <text x="270" y="74" textAnchor="middle" fontSize="26">{dev.emoji}</text>
          <line x1="306" y1="65" x2="346" y2="65" stroke="#ea580c" strokeWidth="4" strokeDasharray="6 4" />
          <polygon points="346,57 362,65 346,73" fill="#ea580c" />
          <rect x="367" y="25" width="165" height="80" rx="16" fill={dev.toColor} opacity="0.14" stroke={dev.toColor} strokeWidth="2.5" />
          <text x="450" y="56" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={dev.toColor}>রূপান্তরিত শক্তি</text>
          <text x="450" y="79" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#0f172a">{dev.to}</text>
        </svg>
        <p className="mt-2 text-center text-sm font-medium text-[#1e293b]">{dev.note}</p>
      </div>
      <p className={`rethink-tsk ${visited.length >= 4 ? "is-done" : ""}`}>
        {visited.length >= 4
          ? "দারুণ! শক্তির রূপান্তরের ৪টি উদাহরণই দেখে নিয়েছ — শক্তি কখনো সৃষ্টি বা ধ্বংস হয় না, শুধু রূপ বদলায়!"
          : `কাজ: অন্তত ৪টি যন্ত্রে ট্যাপ করে শক্তির রূপান্তর দেখো (${visited.length}/4)।`}
      </p>
    </div>
  );
}

export function EarthRotationSvg() {
  const [angle, setAngle] = useState(120);
  const rad = ((angle - 90) * Math.PI) / 180;
  const bdX = 240 + Math.cos(rad) * 58;
  const bdY = 110 + Math.sin(rad) * 58;
  const isDay = angle >= 90 && angle <= 270;
  const timeLabel =
    angle < 60 || angle > 315
      ? "গভীর রাত"
      : angle < 115
      ? "সকাল (সূর্যোদয়)"
      : angle < 160
      ? "দুপুর (প্রখর রোদ)"
      : angle < 215
      ? "বিকাল"
      : angle < 275
      ? "সন্ধ্যা (সূর্যাস্ত)"
      : "রাত";
  const isMidnightDone = angle <= 35 || angle >= 325;

  return (
    <div className="grid gap-4 md:grid-cols-[1.15fr_1fr] items-center">
      <div className="rounded-2xl bg-[#071526] p-3 text-white shadow-sm">
        <svg viewBox="0 0 380 220" className="w-full h-auto" role="img" aria-label={`পৃথিবীর আহ্নিক গতি: ${timeLabel}`}>
          <circle cx="48" cy="110" r="34" fill="#facc15" />
          {[56, 72, 92, 110, 128, 148, 164].map((y) => (
            <line key={y} x1="90" y1={y} x2="170" y2={y} stroke="#fde047" strokeWidth="2" strokeDasharray="5 5" opacity="0.7" />
          ))}
          <text x="48" y="168" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#fde047">সূর্য</text>
          <clipPath id="earthDayClip">
            <rect x="170" y="30" width="70" height="160" />
          </clipPath>
          <circle cx="240" cy="110" r="64" fill="#1e293b" stroke="#38bdf8" strokeWidth="2.5" />
          <circle cx="240" cy="110" r="64" fill="#0ea5e9" clipPath="url(#earthDayClip)" />
          <line x1="220" y1="36" x2="260" y2="184" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" />
          <text x="274" y="42" fontSize="10" fill="#cbd5e1">২৩.৫° অক্ষ</text>
          <circle cx={bdX} cy={bdY} r="7.5" fill={isDay ? "#22c55e" : "#fb7185"} stroke="#ffffff" strokeWidth="2" />
          <text x={bdX} y={bdY - 12} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ffffff">বাংলাদেশ</text>
          <text x="240" y="206" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={isDay ? "#fde047" : "#93c5fd"}>
            {isDay ? "☀️ দিন (সূর্যের দিকে মুখ)" : "🌙 রাত (উল্টো দিকে)"}
          </text>
        </svg>
      </div>
      <div className="space-y-3">
        <label className="block space-y-1">
          <span className="flex justify-between text-xs font-semibold">
            <span>পৃথিবী ঘোরাও (আহ্নিক গতি)</span>
            <span className="tabular-nums">{angle}°</span>
          </span>
          <input type="range" min={0} max={360} value={angle} onChange={(e) => setAngle(Number(e.target.value))} className="w-full accent-[var(--subj-hot,#0f766e)]" />
        </label>
        <p className="rethink-big text-3xl">{timeLabel}</p>
        <p className="text-xs leading-relaxed opacity-85">
          পৃথিবী নিজ অক্ষে পশ্চিম থেকে পূর্বে ২৪ ঘণ্টায় একবার ঘুরে আসে — একে <strong>আহ্নিক গতি</strong> বলে।
        </p>
        <p className={`rethink-tsk ${isMidnightDone ? "is-done" : ""}`}>
          {isMidnightDone ? "চমৎকার! বাংলাদেশ এখন সূর্যের ঠিক উল্টো দিকে — তাই গভীর রাত!" : "কাজ: স্লাইডার ঘুরিয়ে বাংলাদেশকে “গভীর রাত”-এ নিয়ে যাও!"}
        </p>
      </div>
    </div>
  );
}

export function GreenhouseLabSvg() {
  const [co2, setCo2] = useState(320);
  const tempRise = Math.max(0, Number((((co2 - 280) / 220) * 2.4).toFixed(1)));
  const isDanger = co2 >= 420;
  const raysTrapped = Math.round(((co2 - 280) / 220) * 5);

  return (
    <div className="grid gap-4 md:grid-cols-[1.15fr_1fr] items-center">
      <div className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-black/5">
        <svg viewBox="0 0 380 210" className="w-full h-auto" role="img" aria-label={`গ্রিনহাউস প্রভাব CO2 ${co2} ppm`}>
          <rect x="0" y="0" width="380" height="210" rx="12" fill={isDanger ? "#fee2e2" : "#e0f2fe"} />
          <path d="M 20 74 Q 190 36 360 74" fill="none" stroke={isDanger ? "#dc2626" : "#0284c7"} strokeWidth={3 + raysTrapped * 1.6} strokeDasharray="10 6" opacity="0.7" />
          <text x="190" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill={isDanger ? "#991b1b" : "#075985"}>বায়ুমণ্ডলে CO₂ স্তর: {co2} ppm</text>
          <rect x="0" y="168" width="380" height="42" fill="#15803d" />
          <rect x="235" y="168" width="145" height="42" fill="#0284c7" />
          {[75, 140, 205].map((x) => (
            <g key={x}>
              <line x1={x} y1="12" x2={x + 25} y2="165" stroke="#f59e0b" strokeWidth="2.8" />
              <line x1={x + 25} y1="165" x2={x + 55} y2={x / 200 < raysTrapped / 5 + 0.15 ? 64 : 16} stroke="#ef4444" strokeWidth="2.5" strokeDasharray="4 4" />
            </g>
          ))}
          <text x="190" y="194" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">গড় তাপমাত্রা বৃদ্ধি: +{tempRise} °C</text>
        </svg>
      </div>
      <div className="space-y-3">
        <label className="block space-y-1">
          <span className="flex justify-between text-xs font-semibold">
            <span>কার্বন ডাইঅক্সাইড (CO₂)</span>
            <span className="tabular-nums">{co2} ppm</span>
          </span>
          <input type="range" min={280} max={500} step={10} value={co2} onChange={(e) => setCo2(Number(e.target.value))} className="w-full accent-[#dc2626]" />
        </label>
        <p className="rethink-big text-3xl">+{tempRise} °C</p>
        <p className="text-xs leading-relaxed opacity-85">
          {isDanger ? "সতর্কতা! অতিরিক্ত CO₂ পৃথিবীর তাপ আটকে রাখছে — সমুদ্রপৃষ্ঠ ও লবণাক্ততা বেড়ে যাচ্ছে!" : "স্বাভাবিক মাত্রায় পৃথিবী বাসযোগ্য থাকে।"}
        </p>
        <p className={`rethink-tsk ${co2 <= 300 ? "is-done" : ""}`}>
          {co2 <= 300 ? "দারুণ! বৃক্ষরোপণ ও নবায়নযোগ্য শক্তি ব্যবহারে CO₂ কমিয়ে নিরাপদ রেখেছ!" : "কাজ: CO₂ কমিয়ে ৩০০ ppm বা তার নিচে নামাও!"}
        </p>
      </div>
    </div>
  );
}

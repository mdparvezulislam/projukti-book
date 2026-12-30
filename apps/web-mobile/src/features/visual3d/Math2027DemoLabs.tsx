import { useState } from "react";

const toBn = (n: number | string) =>
  String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[Number(d)]!);

/**
 * Ch 1 & Ch 2 — Multiplication/Division Check + Step-by-Step Bracket Solver (porashona.bd .derive style)
 */
const ORDER_STEPS = [
  { expr: "৩ + {(১৪ − ১০) × (২০ − ১৫) ÷ ৩০} + ২৫ − ৪", note: "মূল প্রশ্ন: প্রথমে প্রথম বন্ধনীর () কাজ শুরু করব।" },
  { expr: "৩ + {৪ × ৫ ÷ ৩০} + ২৫ − ৪", note: "ধাপ ১: (১৪−১০)=৪ এবং (২০−১৫)=৫। এবার দ্বিতীয় বন্ধনী {} এর ভেতরে বাম থেকে ডানে গুণ ও ভাগ।" },
  { expr: "৩ + {২০ ÷ ৩০} + ২৫ − ৪  (নোট: বই পৃ. ২০-এ ২০ ÷ ১০ = ২)", note: "বইয়ের সরল অঙ্কটি যাচাই করো — বন্ধনীর ভেতরের কাজ আগে শেষ করে তবেই বাইরে আসো!" },
  { expr: "অন্য উদাহরণ: ১২ − (৬ ÷ ২ + ১) = ১২ − (৩ + ১) = ১২ − ৪ = ৮", note: "আগে ভাগের কাজ (৬÷২=৩), তারপর যোগ (৩+১=৪), শেষে বিয়োগ (১২−৪=৮)!" },
  { expr: "উত্তর: বন্ধনী না থাকলে বাম থেকে ডানে গুণ/ভাগ আগে, তারপর যোগ/বিয়োগ।", note: "সফলভাবে সবগুলো ধাপ সম্পন্ন হয়েছে!" },
] as const;

export function MathArithStepLabSvg() {
  const [tab, setTab] = useState<"div" | "order">("div");
  const [dividend, setDividend] = useState(6674);
  const [divisor, setDivisor] = useState(214);
  const [stepIdx, setStepIdx] = useState(0);

  const quotient = Math.floor(dividend / divisor);
  const remainder = dividend % divisor;
  const check = divisor * quotient + remainder;

  return (
    <div className="math-blueprint-card space-y-3 rounded-2xl border-2 border-[#1f4e8c]/30 bg-[#f7fbff] p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-bold tracking-wide text-[#c2372a]">শিট ১–২ · ইন্টার‍্যাক্টিভ গণিত ল্যাব</p>
          <p className="text-sm font-extrabold text-[#14294a]">গুণ-ভাগ যাচাই ও ধাপে ধাপে বন্ধনী সমাধানকারী</p>
        </div>
        <div className="inline-flex rounded-xl border border-[#1f4e8c]/30 bg-white p-0.5 text-xs font-bold">
          <button
            type="button"
            onClick={() => setTab("div")}
            className={`rounded-lg px-3 py-1 transition ${tab === "div" ? "bg-[#1f4e8c] text-white" : "text-[#14294a]"}`}
          >
            ভাজ্য-ভাজক যাচাই
          </button>
          <button
            type="button"
            onClick={() => setTab("order")}
            className={`rounded-lg px-3 py-1 transition ${tab === "order" ? "bg-[#c2372a] text-white" : "text-[#14294a]"}`}
          >
            ধাপে ধাপে সরল
          </button>
        </div>
      </div>

      {tab === "div" ? (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5 text-[11px] font-bold">
            {[
              { l: "৬৬৭৪ ÷ ২১৪ (পৃ. ৯)", a: 6674, b: 214 },
              { l: "৪২৭৫ ÷ ৪৫ (পৃ. ৮)", a: 4275, b: 45 },
              { l: "৯৮০০০ ÷ ৬৫০ (চাল)", a: 98000, b: 650 },
              { l: "৩৩৪ ÷ ১৫ (আম)", a: 334, b: 15 },
            ].map((p) => (
              <button
                key={p.l}
                type="button"
                onClick={() => { setDividend(p.a); setDivisor(p.b); }}
                className="rounded-lg border border-[#1f4e8c]/30 bg-white px-2.5 py-1 text-[#1f4e8c] hover:bg-[#e6f0fb]"
              >
                {p.l}
              </button>
            ))}
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-2.5 rounded-xl border border-[#1f4e8c]/20 bg-white p-3 text-xs">
              <label className="block">
                <span className="flex justify-between font-bold text-[#14294a]">
                  <span>ভাজ্য</span><span className="tabular-nums">{toBn(dividend)}</span>
                </span>
                <input type="range" min={100} max={10000} step={1} value={Math.min(dividend, 10000)} onChange={(e) => setDividend(Number(e.target.value))} className="mt-1 w-full accent-[#1f4e8c]" />
              </label>
              <label className="block">
                <span className="flex justify-between font-bold text-[#14294a]">
                  <span>ভাজক</span><span className="tabular-nums">{toBn(divisor)}</span>
                </span>
                <input type="range" min={2} max={500} step={1} value={Math.min(divisor, 500)} onChange={(e) => setDivisor(Number(e.target.value))} className="mt-1 w-full accent-[#c2372a]" />
              </label>
            </div>

            <div className="grid grid-cols-2 gap-2 text-center">
              <div className="rounded-xl border border-[#1f4e8c]/25 bg-[#e8f1fc] p-2.5">
                <p className="text-[11px] font-bold text-[#1f4e8c]">ভাগফল</p>
                <p className="text-2xl font-extrabold text-[#14294a] tabular-nums">{toBn(quotient)}</p>
              </div>
              <div className="rounded-xl border border-[#c2372a]/25 bg-[#fdecea] p-2.5">
                <p className="text-[11px] font-bold text-[#c2372a]">ভাগশেষ (&lt; ভাজক)</p>
                <p className="text-2xl font-extrabold text-[#c2372a] tabular-nums">{toBn(remainder)}</p>
              </div>
              <div className="col-span-2 rounded-xl border border-[#1f4e8c]/20 bg-[#fff9e6] p-2 text-xs font-bold text-[#14294a] tabular-nums">
                যাচাই: ({toBn(divisor)} × {toBn(quotient)}) + {toBn(remainder)} = {toBn(check)} ✓
              </div>
            </div>
          </div>
          <svg viewBox="0 0 420 56" className="w-full" role="img" aria-label="ভাগের সূত্র ভিজ্যুয়াল">
            <rect x="4" y="8" width="90" height="40" rx="8" fill="#1f4e8c" />
            <text x="49" y="25" textAnchor="middle" fontSize="10" fill="#dbeafe" fontWeight="700">ভাজক</text>
            <text x="49" y="40" textAnchor="middle" fontSize="12" fill="#fff" fontWeight="800">{toBn(divisor)}</text>
            <text x="106" y="34" textAnchor="middle" fontSize="18" fill="#14294a" fontWeight="800">×</text>
            <rect x="118" y="8" width="90" height="40" rx="8" fill="#0f7a6c" />
            <text x="163" y="25" textAnchor="middle" fontSize="10" fill="#ccfbf1" fontWeight="700">ভাগফল</text>
            <text x="163" y="40" textAnchor="middle" fontSize="12" fill="#fff" fontWeight="800">{toBn(quotient)}</text>
            <text x="220" y="34" textAnchor="middle" fontSize="18" fill="#14294a" fontWeight="800">+</text>
            <rect x="232" y="8" width="76" height="40" rx="8" fill="#c2372a" />
            <text x="270" y="25" textAnchor="middle" fontSize="10" fill="#fee2e2" fontWeight="700">ভাগশেষ</text>
            <text x="270" y="40" textAnchor="middle" fontSize="12" fill="#fff" fontWeight="800">{toBn(remainder)}</text>
            <text x="320" y="34" textAnchor="middle" fontSize="18" fill="#14294a" fontWeight="800">=</text>
            <rect x="332" y="8" width="84" height="40" rx="8" fill="#14294a" />
            <text x="374" y="25" textAnchor="middle" fontSize="10" fill="#e2e8f0" fontWeight="700">ভাজ্য</text>
            <text x="374" y="40" textAnchor="middle" fontSize="12" fill="#ffd23f" fontWeight="800">{toBn(check)}</text>
          </svg>
        </div>
      ) : (
        <div className="space-y-2.5 rounded-xl border border-[#1f4e8c]/25 bg-white p-3.5">
          <p className="text-xs font-bold text-[#1f4e8c]">ধাপে ধাপে সমাধান (হিসাবের ধারাবাহিকতা — পৃ. ২০):</p>
          <ol className="space-y-2">
            {ORDER_STEPS.map((st, i) => (
              <li
                key={i}
                className={`rounded-xl border p-2.5 text-xs transition ${
                  i <= stepIdx
                    ? i === stepIdx
                      ? "border-[#c2372a] bg-[#fff5f4] text-[#14294a]"
                      : "border-[#1f4e8c]/20 bg-[#f0f6fc] text-[#14294a]"
                    : "border-dashed border-slate-300 bg-slate-50 text-slate-400"
                }`}
              >
                <p className="font-bold">{i <= stepIdx ? st.expr : `ধাপ ${toBn(i + 1)} লুকানো — “পরের ধাপ” চাপো`}</p>
                {i <= stepIdx && <p className="mt-1 text-[11px] text-[#47546e]">{st.note}</p>}
              </li>
            ))}
          </ol>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              disabled={stepIdx >= ORDER_STEPS.length - 1}
              onClick={() => setStepIdx((s) => Math.min(s + 1, ORDER_STEPS.length - 1))}
              className="rounded-lg bg-[#1f4e8c] px-3 py-1.5 text-xs font-bold text-white disabled:opacity-40"
            >
              পরের ধাপ →
            </button>
            <button
              type="button"
              onClick={() => setStepIdx(0)}
              className="rounded-lg border border-[#1f4e8c]/30 bg-white px-3 py-1.5 text-xs font-bold text-[#1f4e8c]"
            >
              আবার শুরু
            </button>
            <span className="ml-auto text-xs font-bold text-[#47546e] tabular-nums">
              ধাপ {toBn(stepIdx + 1)}/{toBn(ORDER_STEPS.length)}
            </span>
          </div>
        </div>
      )}

      <p className="rethink-tsk">
        <strong>কাজ:</strong> <b>৬৬৭৪ ÷ ২১৪</b> বাটনে ট্যাপ করে যাচাই করো — ভাগশেষ <b>৪০</b> যা ভাজক ২১৪ থেকে ছোট!
      </p>
    </div>
  );
}

/**
 * Ch 5 — Interactive Decimal Place-Value & ×10 / ×100 / ÷10 / ÷100 Shifter Lab
 */
export function MathDecimalLabSvg() {
  const [base, setBase] = useState(2.395);
  const [pow, setPow] = useState(0); // -2 to +2
  const shifted = +(base * Math.pow(10, pow)).toFixed(6);
  const filledCells = Math.round(((base % 1) || 0.35) * 100);

  return (
    <div className="math-blueprint-card space-y-3 rounded-2xl border-2 border-[#1f4e8c]/30 bg-[#f7fbff] p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-bold text-[#c2372a]">শিট ৫ · দশমিক বিন্দু সরানোর জাদু (পৃ. ৭৬, ৮২)</p>
          <p className="text-sm font-extrabold text-[#14294a]">দশমিক স্থানীয় মান ও ×১০/÷১০ শিফটার ল্যাব</p>
        </div>
        <span className="rounded-full bg-[#e8f1fc] px-2.5 py-0.5 text-xs font-bold text-[#1f4e8c] tabular-nums">
          {toBn(base)} {pow >= 0 ? `× ${toBn(Math.pow(10, pow))}` : `÷ ${toBn(Math.pow(10, -pow))}`} = {toBn(shifted)}
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 items-center">
        <div className="space-y-3 rounded-xl border border-[#1f4e8c]/20 bg-white p-3.5">
          <div className="flex flex-wrap gap-1.5 text-[11px] font-bold">
            {[2.395, 0.32, 0.75, 4.209].map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => { setBase(v); setPow(0); }}
                className={`rounded-lg border px-2 py-1 ${base === v ? "border-[#1f4e8c] bg-[#1f4e8c] text-white" : "border-[#1f4e8c]/30 text-[#1f4e8c]"}`}
              >
                {toBn(v)}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-5 gap-1 text-center text-[11px] font-bold">
            {[-2, -1, 0, 1, 2].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPow(p)}
                className={`rounded-lg border py-1.5 transition ${pow === p ? "border-[#c2372a] bg-[#c2372a] text-white" : "border-slate-200 bg-slate-50 text-[#14294a]"}`}
              >
                {p === -2 ? "÷১০০" : p === -1 ? "÷১০" : p === 0 ? "মূল" : p === 1 ? "×১০" : "×১০০"}
              </button>
            ))}
          </div>
          <div className="rounded-xl border border-[#1f4e8c]/20 bg-[#fff9e6] p-3 text-center">
            <p className="text-[11px] text-[#47546e]">
              {pow > 0 ? `দশমিক বিন্দু ডানে ${toBn(pow)} ঘর সরেছে →` : pow < 0 ? `← দশমিক বিন্দু বামে ${toBn(-pow)} ঘর সরেছে` : "মূল দশমিক সংখ্যা"}
            </p>
            <p className="mt-1 font-display text-2xl font-extrabold text-[#14294a] tabular-nums">{toBn(shifted)}</p>
          </div>
        </div>

        <div className="rounded-xl border border-[#1f4e8c]/20 bg-white p-3 text-center">
          <svg viewBox="0 0 120 120" className="mx-auto h-32 w-32" role="img" aria-label="শতাংশ গ্রিড">
            {Array.from({ length: 100 }, (_, i) => {
              const r = Math.floor(i / 10);
              const c = i % 10;
              return (
                <rect
                  key={i}
                  x={10 + c * 10}
                  y={10 + r * 10}
                  width="9"
                  height="9"
                  rx="1.5"
                  fill={i < Math.min(filledCells, 100) ? "#1f4e8c" : "#e6eef8"}
                />
              );
            })}
          </svg>
          <p className="mt-1 text-[11px] font-bold text-[#1f4e8c] tabular-nums">
            ভগ্নাংশ অংশ: {toBn(filledCells)} / ১০০ ({toBn(filledCells)}%)
          </p>
        </div>
      </div>

      <p className="rethink-tsk">
        <strong>কাজ:</strong> <b>২.৩৯৫</b> বেছে <b>×১০০</b> চাপো — দেখো দশমিক ডানে ২ ঘর সরে <b>২৩৯.৫</b> হয়!
      </p>
    </div>
  );
}

/**
 * Ch 8 — Interactive Metric Unit Staircase + 24-Hour Clock + 3D Isometric Cube (1000 cm³ = 1 L)
 */
const STAIRS = [
  { unit: "কিমি / কেজি / কিলি", factor: 1000 },
  { unit: "হেমি / হেগ্রা / হেলি", factor: 100 },
  { unit: "ডেকামি / ডেকাগ্রা / ডেকালি", factor: 10 },
  { unit: "মিটার / গ্রাম / লিটার", factor: 1 },
  { unit: "ডেসিমি / ডেসিগ্রা / ডেসিলি", factor: 0.1 },
  { unit: "সেমি / সেন্টিগ্রা / সেলি", factor: 0.01 },
  { unit: "মিমি / মিগ্রা / মিলি", factor: 0.001 },
] as const;

export function MathMeasure3dLabSvg() {
  const [val, setVal] = useState(1);
  const [fromIdx, setFromIdx] = useState(3);
  const [toIdx, setToIdx] = useState(5);
  const [hr12, setHr12] = useState(8);
  const [isPm, setIsPm] = useState(true);
  const [year, setYear] = useState(2024);

  const result = +(val * (STAIRS[fromIdx]!.factor / STAIRS[toIdx]!.factor)).toFixed(6);
  const hr24 = isPm ? (hr12 === 12 ? 12 : hr12 + 12) : hr12 === 12 ? 0 : hr12;
  const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;

  return (
    <div className="math-blueprint-card space-y-3 rounded-2xl border-2 border-[#1f4e8c]/30 bg-[#f7fbff] p-4 shadow-sm">
      <p className="text-[11px] font-bold text-[#c2372a]">শিট ৮ · পরিমাপ, ৩D ঘনক আয়তন ও সময় ল্যাব (পৃ. ১১৫–১৪৫)</p>
      <div className="grid gap-3 md:grid-cols-2">
        <div className="space-y-2.5 rounded-xl border border-[#1f4e8c]/20 bg-white p-3 text-xs">
          <p className="font-extrabold text-[#14294a]">মেট্রিক একক রূপান্তর সিঁড়ি</p>
          <div className="grid grid-cols-3 gap-2">
            <input type="number" min={0} value={val} onChange={(e) => setVal(Math.max(0, Number(e.target.value) || 0))} className="rounded-lg border border-slate-300 px-2 py-1 font-bold" aria-label="মান" />
            <select value={fromIdx} onChange={(e) => setFromIdx(Number(e.target.value))} className="rounded-lg border border-slate-300 px-1.5 py-1 text-[11px]" aria-label="থেকে একক">
              {STAIRS.map((s, i) => <option key={s.unit} value={i}>{s.unit.split(" / ")[0]}</option>)}
            </select>
            <select value={toIdx} onChange={(e) => setToIdx(Number(e.target.value))} className="rounded-lg border border-slate-300 px-1.5 py-1 text-[11px]" aria-label="এ একক">
              {STAIRS.map((s, i) => <option key={s.unit} value={i}>{s.unit.split(" / ")[0]}</option>)}
            </select>
          </div>
          <p className="rounded-lg bg-[#e8f1fc] p-2 text-center text-sm font-extrabold text-[#1f4e8c] tabular-nums">
            {toBn(val)} {STAIRS[fromIdx]!.unit.split(" / ")[0]} = {toBn(result)} {STAIRS[toIdx]!.unit.split(" / ")[0]}
          </p>
          <div className="border-t border-dashed border-slate-200 pt-2">
            <p className="font-bold text-[#14294a]">১২ ↔ ২৪ ঘণ্টা ঘড়ি ও অধিবর্ষ</p>
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
              <input type="number" min={1} max={12} value={hr12} onChange={(e) => setHr12(Math.min(12, Math.max(1, Number(e.target.value) || 1)))} className="w-14 rounded-lg border border-slate-300 px-2 py-1 font-bold" aria-label="১২ ঘণ্টার ঘণ্টা" />
              <button type="button" onClick={() => setIsPm((p) => !p)} className="rounded-lg bg-[#1f4e8c] px-2.5 py-1 font-bold text-white">{isPm ? "অপরাহ্ণ/রাত" : "পূর্বাহ্ণ/সকাল"}</button>
              <span className="rounded-lg bg-[#fff9e6] px-2 py-1 font-extrabold text-[#14294a] tabular-nums">→ {toBn(String(hr24).padStart(2, "0"))}:০০</span>
            </div>
            <div className="mt-2 flex items-center gap-2">
              <input type="number" min={1000} max={2400} value={year} onChange={(e) => setYear(Number(e.target.value) || 2024)} className="w-20 rounded-lg border border-slate-300 px-2 py-1 font-bold" aria-label="সাল" />
              <span className={`rounded-lg px-2 py-1 text-[11px] font-bold ${isLeap ? "bg-[#e5f4ec] text-[#17694a]" : "bg-[#fdecea] text-[#c2372a]"}`}>
                {toBn(year)}: {isLeap ? "অধিবর্ষ (ফেব্রুয়ারি ২৯ দিন)" : "সাধারণ বছর (২৮ দিন)"}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center rounded-xl border border-[#1f4e8c]/20 bg-white p-3 text-center">
          <svg viewBox="0 0 220 155" className="h-36 w-52" role="img" aria-label="৩D ১০ সেমি ঘনক = ১০০০ ঘন সেমি = ১ লিটার">
            <polygon points="110,16 176,50 110,84 44,50" fill="#dbeafe" stroke="#1f4e8c" strokeWidth="2.2" />
            <polygon points="44,50 110,84 110,138 44,104" fill="#93c5fd" stroke="#1f4e8c" strokeWidth="2.2" />
            <polygon points="176,50 110,84 110,138 176,104" fill="#60a5fa" stroke="#1f4e8c" strokeWidth="2.2" />
            <text x="110" y="54" textAnchor="middle" fontSize="12" fontWeight="800" fill="#14294a">১০ সেমি × ১০ সেমি</text>
            <text x="72" y="102" textAnchor="middle" fontSize="11" fontWeight="800" fill="#14294a">১০০০ ঘন সেমি</text>
            <text x="148" y="100" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">= ১ লিটার</text>
          </svg>
          <p className="text-[11px] font-bold text-[#1f4e8c]">৩D ঘনক আয়তন: ১ ঘন সেমি = ১ মিলি | ১০০০ ঘন সেমি = ১ লিটার</p>
        </div>
      </div>

      <p className="rethink-tsk">
        <strong>কাজ:</strong> অধিবর্ষ যাচাইয়ে <b>১৯০০</b> ও <b>২০০০</b> লিখে দেখো — ৪০০ দিয়ে বিভাজ্য না হওয়ায় ১৯০০ অধিবর্ষ নয়, কিন্তু ২০০০ অধিবর্ষ!
      </p>
    </div>
  );
}

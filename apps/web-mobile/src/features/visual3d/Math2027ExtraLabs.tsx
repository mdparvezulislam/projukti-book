import { useState } from "react";

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export function MathLcmHcfLabSvg() {
  const [a, setA] = useState(12);
  const [b, setB] = useState(18);
  const hcf = gcd(a, b);
  const lcm = (a * b) / hcf;

  const multA = Array.from({ length: 6 }, (_, i) => a * (i + 1));
  const multB = Array.from({ length: 6 }, (_, i) => b * (i + 1));

  return (
    <div className="space-y-3 rounded-2xl border border-[#e3d7be] bg-[#fffdf7] p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-bold text-[#1d2a44]">
          গুণিতক ও গুণনীয়ক: ল.সা.গু ও গ.সা.গু ল্যাব (২০২৭ অধ্যায় ৩)
        </p>
        <div className="flex gap-1.5 text-[11px] font-bold">
          <button
            type="button"
            onClick={() => { setA(9); setB(12); }}
            className="rounded-lg border border-[#d5c6a7] bg-[#fbf6ea] px-2 py-0.5 text-[#1d2a44]"
          >
            ৯, ১২
          </button>
          <button
            type="button"
            onClick={() => { setA(48); setB(36); }}
            className="rounded-lg border border-[#d5c6a7] bg-[#fbf6ea] px-2 py-0.5 text-[#1d2a44]"
          >
            ৪৮, ৩৬ (কার্পেট!)
          </button>
          <button
            type="button"
            onClick={() => { setA(22); setB(55); }}
            className="rounded-lg border border-[#d5c6a7] bg-[#fbf6ea] px-2 py-0.5 text-[#1d2a44]"
          >
            ২২, ৫৫ (আম-লিচু)
          </button>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-3 rounded-xl border border-[#e3d7be] bg-[#fbf6ea] p-3.5 text-xs">
          <label className="block">
            <div className="flex justify-between font-bold text-[#1d2a44]">
              <span>প্রথম সংখ্যা (a)</span>
              <span className="tabular-nums">{a}</span>
            </div>
            <input
              type="range"
              min={2}
              max={60}
              value={a}
              onChange={(e) => setA(Number(e.target.value))}
              className="mt-1 w-full accent-[#1f4f9c]"
            />
          </label>
          <label className="block">
            <div className="flex justify-between font-bold text-[#1d2a44]">
              <span>দ্বিতীয় সংখ্যা (b)</span>
              <span className="tabular-nums">{b}</span>
            </div>
            <input
              type="range"
              min={2}
              max={60}
              value={b}
              onChange={(e) => setB(Number(e.target.value))}
              className="mt-1 w-full accent-[#0f7a6c]"
            />
          </label>
          <div className="space-y-1 text-[11px] text-[#3a465c]">
            <p><b>{a}-এর গুণিতক:</b> {multA.join(", ")}...</p>
            <p><b>{b}-এর গুণিতক:</b> {multB.join(", ")}...</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div className="flex flex-col items-center justify-center rounded-xl border border-[#0f7a6c]/40 bg-[#e5f4ec] p-3 text-center">
            <p className="text-[11px] font-bold text-[#0f7a6c]">গ.সা.গু (HCF)</p>
            <p className="mt-1 text-3xl font-extrabold text-[#1d2a44] tabular-nums">{hcf}</p>
            <p className="mt-1 text-[10px] text-[#3a465c]">বৃহত্তম সাধারণ গুণনীয়ক</p>
          </div>
          <div className="flex flex-col items-center justify-center rounded-xl border border-[#1f4f9c]/40 bg-[#dbeafe] p-3 text-center">
            <p className="text-[11px] font-bold text-[#1f4f9c]">ল.সা.গু (LCM)</p>
            <p className="mt-1 text-3xl font-extrabold text-[#1d2a44] tabular-nums">{lcm}</p>
            <p className="mt-1 text-[10px] text-[#3a465c]">ক্ষুদ্রতম সাধারণ গুণিতক</p>
          </div>
          <div className="col-span-2 rounded-xl border border-[#e3d7be] bg-[#fbf6ea] p-2.5 text-center text-[11px] text-[#1d2a44]">
            যাচাই সূত্র: <b>{a} × {b} = {a * b}</b> এবং <b>গ.সা.গু × ল.সা.গু = {hcf} × {lcm} = {hcf * lcm}</b>
          </div>
        </div>
      </div>

      <div className="rethink-tsk">
        <strong>কাজ:</strong> উপরের <b>৪৮, ৩৬ (কার্পেট!)</b> বাটনে ট্যাপ করো — দেখো মেঝেতে
        বসানো বৃহত্তম বর্গাকার কার্পেটের বাহুর দৈর্ঘ্য <b>১২ মিটার</b>!
      </div>
    </div>
  );
}

const HEIGHTS = [
  { name: "সবুজ", h: 142 },
  { name: "রাখি", h: 144 },
  { name: "মকবুল", h: 137 },
  { name: "সানিয়া", h: 146 },
  { name: "রিতা", h: 141 },
] as const;

export function MathPercentAvgLabSvg() {
  const [mode, setMode] = useState<"percent" | "avg">("percent");
  const [price, setPrice] = useState(3200);
  const [rate, setRate] = useState(20);
  const discount = Math.round((price * rate) / 100);
  const finalPrice = price - discount;

  const avgH = HEIGHTS.reduce((s, x) => s + x.h, 0) / HEIGHTS.length;

  return (
    <div className="space-y-3 rounded-2xl border border-[#e3d7be] bg-[#fffdf7] p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-bold text-[#1d2a44]">
          শতকরা (%) ছাড় ও গড় উচ্চতা ল্যাব (২০২৭ অধ্যায় ৬ ও ৭)
        </p>
        <div className="inline-flex rounded-xl border border-[#e3d7be] bg-[#fbf6ea] p-0.5 text-xs font-bold">
          <button
            type="button"
            onClick={() => setMode("percent")}
            className={`rounded-lg px-3 py-1 transition ${
              mode === "percent" ? "bg-[#c0352b] text-white" : "text-[#1d2a44]"
            }`}
          >
            শতকরা ছাড়
          </button>
          <button
            type="button"
            onClick={() => setMode("avg")}
            className={`rounded-lg px-3 py-1 transition ${
              mode === "avg" ? "bg-[#1f4f9c] text-white" : "text-[#1d2a44]"
            }`}
          >
            গড় চার্ট (পৃ. ১১৪)
          </button>
        </div>
      </div>

      {mode === "percent" ? (
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-3 rounded-xl border border-[#e3d7be] bg-[#fbf6ea] p-3.5 text-xs">
            <label className="block">
              <div className="flex justify-between font-bold text-[#1d2a44]">
                <span>পণ্যের মূল্য</span>
                <span className="tabular-nums">{price} টাকা</span>
              </div>
              <input
                type="range"
                min={200}
                max={5000}
                step={100}
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="mt-1 w-full accent-[#c0352b]"
              />
            </label>
            <label className="block">
              <div className="flex justify-between font-bold text-[#1d2a44]">
                <span>ছাড়ের হার (%)</span>
                <span className="tabular-nums">{rate}%</span>
              </div>
              <input
                type="range"
                min={5}
                max={50}
                step={5}
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="mt-1 w-full accent-[#0f7a6c]"
              />
            </label>
          </div>

          <div className="flex flex-col justify-center gap-2 rounded-xl border border-[#e3d7be] bg-[#fbf6ea] p-4 text-center">
            <p className="text-xs text-[#526078]">
              ছাড় = {price} × ({rate} ÷ ১০০) = <b className="text-[#c0352b]">{discount} টাকা</b>
            </p>
            <p className="text-2xl font-extrabold text-[#0f7a6c] tabular-nums">
              বিক্রয়মূল্য: {finalPrice} টাকা
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-2 rounded-xl border border-[#e3d7be] bg-[#fbf6ea] p-3.5">
          <svg viewBox="0 0 500 155" className="w-full" role="img" aria-label="৫ জন শিক্ষার্থীর উচ্চতার বার চার্ট">
            <line x1="30" y1="125" x2="470" y2="125" stroke="#1d2a44" strokeWidth="1.5" />
            <line x1="30" y1={125 - (avgH - 125) * 3.8} x2="470" y2={125 - (avgH - 125) * 3.8} stroke="#c0352b" strokeDasharray="5 4" strokeWidth="2" />
            {HEIGHTS.map((st, i) => {
              const barH = (st.h - 125) * 3.8;
              const x = 58 + i * 82;
              return (
                <g key={st.name}>
                  <rect x={x} y={125 - barH} width="48" height={barH} rx="6" fill={st.h >= avgH ? "#0f7a6c" : "#1f4f9c"} />
                  <text x={x + 24} y={120 - barH} textAnchor="middle" fontSize="11" fontWeight="800" fill="#1d2a44">{st.h}</text>
                  <text x={x + 24} y="143" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1d2a44">{st.name}</text>
                </g>
              );
            })}
            <text x="468" y={120 - (avgH - 125) * 3.8} textAnchor="end" fontSize="10.5" fontWeight="800" fill="#c0352b">
              গড় = {avgH} সেমি
            </text>
          </svg>
        </div>
      )}

      <div className="rethink-tsk">
        <strong>কাজ:</strong> ৩২০০ টাকার পণ্যে ২০% ছাড়ে বিক্রয়মূল্য মিলিয়ে দেখো (<b>২৫৬০ টাকা</b>),
        তারপর <b>গড় চার্ট</b> ট্যাবে ৫ জন শিক্ষার্থীর গড় উচ্চতা <b>১৪২ সেমি</b> দেখো!
      </div>
    </div>
  );
}

const PICNIC_SLICES = [
  { id: "park", label: "শিশুপার্ক", pct: 55, color: "#eab308", soft: "#fef9c3" },
  { id: "museum", label: "জাদুঘর", pct: 33, color: "#15803d", soft: "#dcfce7" },
  { id: "zoo", label: "চিড়িয়াখানা", pct: 12, color: "#ea580c", soft: "#ffedd5" },
] as const;

export function MathPieDataLabSvg() {
  const [total, setTotal] = useState(500);
  const [selected, setSelected] = useState<string>("park");
  const active = PICNIC_SLICES.find((s) => s.id === selected) ?? PICNIC_SLICES[0];

  const r = 64;
  const c = 2 * Math.PI * r;
  let acc = 0;

  return (
    <div className="space-y-3 rounded-2xl border border-[#e3d7be] bg-[#fffdf7] p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-bold text-[#1d2a44]">
          উপাত্ত বিন্যস্তকরণ: পাই চার্ট এক্সপ্লোরার (২০২৭ অধ্যায় ১০, পৃ. ১৮২)
        </p>
        <span className="rounded-full bg-[#dbeafe] px-2.5 py-0.5 text-[11px] font-bold text-[#1f4f9c] tabular-nums">
          মোট শিক্ষার্থী: {total} জন
        </span>
      </div>

      <div className="grid items-center gap-4 sm:grid-cols-2">
        <svg viewBox="0 0 180 180" className="mx-auto h-44 w-44" role="img" aria-label="পিকনিক পছন্দের পাই চার্ট">
          <g transform="rotate(-90 90 90)">
            {PICNIC_SLICES.map((s) => {
              const dash = (s.pct / 100) * c;
              const offset = -(acc / 100) * c;
              acc += s.pct;
              return (
                <circle
                  key={s.id}
                  cx="90"
                  cy="90"
                  r={r}
                  fill="none"
                  stroke={s.color}
                  strokeWidth={s.id === active.id ? 38 : 30}
                  strokeDasharray={`${dash} ${c}`}
                  strokeDashoffset={offset}
                  style={{ cursor: "pointer", transition: "stroke-width 0.2s" }}
                  onClick={() => setSelected(s.id)}
                />
              );
            })}
          </g>
          <text x="90" y="87" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1d2a44">
            {active.pct}%
          </text>
          <text x="90" y="104" textAnchor="middle" fontSize="11" fontWeight="700" fill="#526078">
            {active.label}
          </text>
        </svg>

        <div className="space-y-2.5">
          <label className="block rounded-xl border border-[#e3d7be] bg-[#fbf6ea] p-2.5 text-xs">
            <div className="flex justify-between font-bold text-[#1d2a44]">
              <span>মোট শিক্ষার্থী বদলে দেখো</span>
              <span className="tabular-nums">{total} জন</span>
            </div>
            <input
              type="range"
              min={100}
              max={1000}
              step={100}
              value={total}
              onChange={(e) => setTotal(Number(e.target.value))}
              className="mt-1 w-full accent-[#1f4f9c]"
            />
          </label>
          {PICNIC_SLICES.map((s) => {
            const count = Math.round((total * s.pct) / 100);
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setSelected(s.id)}
                className="flex w-full items-center justify-between rounded-xl border px-3 py-2 text-xs font-bold transition"
                style={{
                  backgroundColor: s.id === active.id ? s.soft : "#fffdf7",
                  borderColor: s.id === active.id ? s.color : "#e3d7be",
                }}
              >
                <span className="flex items-center gap-2 text-[#1d2a44]">
                  <span className="h-3 w-3 rounded-full" style={{ backgroundColor: s.color }} />
                  {s.label} ({s.pct}%)
                </span>
                <span className="tabular-nums text-[#1d2a44]">{count} জন</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="rethink-tsk">
        <strong>কাজ:</strong> ৫০০ জন শিক্ষার্থীর ক্ষেত্রে প্রতিটি অংশে ট্যাপ করে মিলিয়ে দেখো —
        <b>চিড়িয়াখানা ৬০ জন, শিশুপার্ক ২৭৫ জন, জাদুঘর ১৬৫ জন</b> (মোট ৫০০ জন)!
      </div>
    </div>
  );
}

import { useState } from "react";

export function FractionLabSvg() {
  const [num, setNum] = useState(3);
  const [den, setDen] = useState(4);
  const safeNum = Math.min(num, den);
  const pct = Math.round((safeNum / den) * 100);

  const cx = 80;
  const cy = 80;
  const r = 64;

  const slices = Array.from({ length: den }, (_, i) => {
    const startAngle = (i / den) * Math.PI * 2 - Math.PI / 2;
    const endAngle = ((i + 1) / den) * Math.PI * 2 - Math.PI / 2;
    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);
    const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;
    const filled = i < safeNum;
    const d = den === 1
      ? `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx - 0.01} ${cy - r} Z`
      : `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
    return <path key={i} d={d} fill={filled ? "#0f766e" : "#e2e8f0"} stroke="#ffffff" strokeWidth="2.5" />;
  });

  return (
    <div className="flex flex-col sm:flex-row items-center gap-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-4">
      <svg viewBox="0 0 160 160" className="h-36 w-36 shrink-0" role="img" aria-label="ভগ্নাংশ পাই চার্ট">
        {slices}
        <circle cx={cx} cy={cy} r="24" fill="var(--surface-card)" />
        <text x={cx} y={cy + 5} textAnchor="middle" fontSize="14" fontWeight="800" fill="var(--accent-ink)">
          {pct}%
        </text>
      </svg>
      <div className="w-full space-y-3 text-sm">
        <p className="text-lg font-bold text-[var(--ink-primary)] tabular-nums">
          ভগ্নাংশ = <span className="text-[var(--accent-ink)]">{safeNum} / {den}</span> ({(safeNum / den).toFixed(2)})
        </p>
        <label className="block space-y-1 text-xs">
          <span className="flex justify-between font-medium"><span>লব (উপরের অংশ)</span><strong className="tabular-nums">{safeNum}</strong></span>
          <input type="range" min={1} max={den} value={safeNum} onChange={(e) => setNum(Number(e.target.value))} className="w-full accent-[var(--accent)]" />
        </label>
        <label className="block space-y-1 text-xs">
          <span className="flex justify-between font-medium"><span>হর (মোট ভাগ)</span><strong className="tabular-nums">{den}</strong></span>
          <input type="range" min={2} max={12} value={den} onChange={(e) => { const d = Number(e.target.value); setDen(d); if (num > d) setNum(d); }} className="w-full accent-[var(--accent)]" />
        </label>
        <p className={`rethink-tsk ${pct === 60 ? "is-done" : ""}`}>
          {pct === 60
            ? "চমৎকার! ঠিক ৬০% (যেমন ৩/৫ বা ৬/১০) বানিয়ে ফেলেছ!"
            : "কাজ: লব ও হর বদলে ঠিক ৬০% ভগ্নাংশ বানাও!"}
        </p>
      </div>
    </div>
  );
}

export function GeometryLabSvg() {
  const [length, setLength] = useState(8);
  const [width, setWidth] = useState(5);
  const area = length * width;
  const perimeter = 2 * (length + width);
  const scale = 16;

  return (
    <div className="flex flex-col sm:flex-row items-center gap-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-4">
      <svg viewBox="0 0 240 160" className="h-36 w-56 shrink-0" role="img" aria-label="জ্যামিতি আয়তক্ষেত্র">
        <rect
          x={(240 - length * scale) / 2}
          y={(160 - width * scale) / 2}
          width={length * scale}
          height={width * scale}
          rx="6"
          fill="#ccfbf1"
          stroke="#0f766e"
          strokeWidth="3"
        />
        <text x="120" y="85" textAnchor="middle" fontSize="13" fontWeight="700" fill="#115e59">
          {area} ব.মি.
        </text>
      </svg>
      <div className="w-full space-y-3 text-xs">
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="rounded-xl bg-[var(--surface-subtle)] p-2.5">
            <p className="text-[11px] text-[var(--ink-secondary)]">ক্ষেত্রফল</p>
            <p className="font-bold text-[var(--accent-ink)] tabular-nums">{area} ব.মি.</p>
          </div>
          <div className="rounded-xl bg-[var(--surface-subtle)] p-2.5">
            <p className="text-[11px] text-[var(--ink-secondary)]">পরিসীমা</p>
            <p className="font-bold text-[var(--ink-primary)] tabular-nums">{perimeter} মি.</p>
          </div>
        </div>
        <label className="block space-y-1">
          <span className="flex justify-between font-medium"><span>দৈর্ঘ্য</span><strong className="tabular-nums">{length} মি.</strong></span>
          <input type="range" min={2} max={12} value={length} onChange={(e) => setLength(Number(e.target.value))} className="w-full accent-[var(--accent)]" />
        </label>
        <label className="block space-y-1">
          <span className="flex justify-between font-medium"><span>প্রস্থ</span><strong className="tabular-nums">{width} মি.</strong></span>
          <input type="range" min={2} max={8} value={width} onChange={(e) => setWidth(Number(e.target.value))} className="w-full accent-[var(--accent)]" />
        </label>
        <p className={`rethink-tsk ${area === 36 && length === width ? "is-done" : ""}`}>
          {area === 36 && length === width
            ? "সাবাশ! ৬×৬ = ৩৬ ব.মি. — এটি একটি পূর্ণ বর্গক্ষেত্র!"
            : "কাজ: এমন একটি বর্গক্ষেত্র বানাও যার ক্ষেত্রফল ৩৬ ব.মি.!"}
        </p>
      </div>
    </div>
  );
}

import { useState } from "react";

const HERITAGE_SITES = [
  {
    id: "mahasthangarh",
    name: "মহাস্থানগড়",
    district: "বগুড়া",
    river: "করতোয়া",
    color: "#78350f",
    soft: "#f5e9dc",
    detail: "পূর্বনাম পুণ্ড্রনগর। বাংলাদেশের সবচেয়ে প্রাচীন নগর-সভ্যতার প্রত্নতাত্ত্বিক নিদর্শন; করতোয়া নদীর তীরে অবস্থিত।",
    page: 70,
  },
  {
    id: "wari",
    name: "উয়ারী-বটেশ্বর",
    district: "নরসিংদী",
    river: "ব্রহ্মপুত্র (প্রাচীন)",
    color: "#b45309",
    soft: "#fef3c7",
    detail: "সমুদ্রবাণিজ্যের সাথে সম্পর্কিত প্রাচীন নগর। এখানে ছাপাঙ্কিত রৌপ্যমুদ্রা, পুঁতি ও লোহার নিদর্শন পাওয়া গেছে।",
    page: 70,
  },
  {
    id: "paharpur",
    name: "পাহাড়পুর",
    district: "নওগাঁ (রাজশাহী বিভাগ)",
    river: "—",
    color: "#0f7a6c",
    soft: "#e5f4ec",
    detail: "সোমপুর মহাবিহার — প্রাচীন বৌদ্ধ বিহার ও ইউনেস্কো বিশ্ব ঐতিহ্যবাহী স্থান।",
    page: 85,
  },
  {
    id: "mainamati",
    name: "ময়নামতি",
    district: "কুমিল্লা",
    river: "গোমতী",
    color: "#1f4f9c",
    soft: "#dbeafe",
    detail: "শালবন বিহারসহ প্রাচীন বৌদ্ধ সভ্যতা, পোড়ামাটির ফলক ও তাম্রশাসনের নিদর্শন পাওয়া গেছে।",
    page: 85,
  },
  {
    id: "panam",
    name: "পানামনগর",
    district: "নারায়ণগঞ্জ (সোনারগাঁ)",
    river: "মেঘনা/শীতলক্ষ্যা",
    color: "#6d28d9",
    soft: "#ede9fe",
    detail: "প্রাচীন বাংলার মুসলিম সুলতানদের রাজধানী সোনারগাঁয়ের ঐতিহ্যবাহী বাণিজ্যকেন্দ্র।",
    page: 85,
  },
  {
    id: "lalbagh",
    name: "লালবাগ কেল্লা",
    district: "ঢাকা",
    river: "বুড়িগঙ্গা",
    color: "#c0352b",
    soft: "#fcebe7",
    detail: "মোগল আমলের ঐতিহাসিক দুর্গ। এর প্রথম নাম ছিল আওরঙ্গবাদ কেল্লা।",
    page: 85,
  },
] as const;

export function BgsHeritageMapSvg() {
  const [selected, setSelected] = useState<string>("mahasthangarh");
  const [seen, setSeen] = useState<string[]>(["mahasthangarh"]);
  const site = HERITAGE_SITES.find((s) => s.id === selected) ?? HERITAGE_SITES[0];

  function pick(id: string) {
    setSelected(id);
    setSeen((p) => (p.includes(id) ? p : [...p, id]));
  }

  return (
    <div className="space-y-3 rounded-2xl border border-[#e3d7be] bg-[#fffdf7] p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-bold text-[#1d2a44]">
          বাংলাদেশের ঐতিহাসিক স্থান ও নিদর্শন এক্সপ্লোরার (২০২৭ অধ্যায় ৬)
        </p>
        <span className="rounded-full bg-[#fef3c7] px-2.5 py-0.5 text-[11px] font-bold text-[#92400e] tabular-nums">
          ঘোরা হয়েছে: {seen.length}/{HERITAGE_SITES.length}
        </span>
      </div>

      <svg
        viewBox="0 0 600 132"
        className="w-full rounded-xl border border-[#e3d7be] bg-[#fbf6ea]"
        role="img"
        aria-label="বাংলাদেশের ৬টি ঐতিহাসিক স্থান"
      >
        {HERITAGE_SITES.map((s, idx) => {
          const col = idx % 3;
          const row = Math.floor(idx / 3);
          const x = 14 + col * 194;
          const y = 12 + row * 58;
          const active = s.id === site.id;
          return (
            <g key={s.id} onClick={() => pick(s.id)} style={{ cursor: "pointer" }}>
              <rect
                x={x}
                y={y}
                width="184"
                height="48"
                rx="12"
                fill={active ? s.color : s.soft}
                stroke={s.color}
                strokeWidth={active ? 2.5 : 1.2}
              />
              <text
                x={x + 92}
                y={y + 22}
                textAnchor="middle"
                fontSize="13.5"
                fontWeight="800"
                fill={active ? "#ffffff" : "#1d2a44"}
              >
                {s.name}
              </text>
              <text
                x={x + 92}
                y={y + 39}
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="600"
                fill={active ? "#fdf8ef" : "#526078"}
              >
                {s.district}
              </text>
            </g>
          );
        })}
      </svg>

      <div
        className="rounded-xl border-l-4 p-3.5"
        style={{ borderLeftColor: site.color, backgroundColor: site.soft }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-extrabold text-[#1d2a44]">
            {site.name} · {site.district}
          </p>
          <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#526078]">
            নদী: {site.river} · PDF পৃ. {site.page}
          </span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-[#1d2a44]">{site.detail}</p>
      </div>

      <div className="rethink-tsk">
        <strong>কাজ:</strong> ৬টি প্রত্নতাত্ত্বিক স্থানেই ট্যাপ করে মনে রাখো — কোনটি কোন জেলায়
        এবং মহাস্থানগড় কোন নদীর তীরে! ({seen.length}/6)
      </div>
    </div>
  );
}

const ORGS = [
  {
    id: "saarc",
    name: "সার্ক (SAARC)",
    hq: "কাঠমান্ডু (নেপাল)",
    color: "#0f7a6c",
    soft: "#e5f4ec",
    members: "প্রতিষ্ঠাকালীন সদস্য ৭টি দেশ (বর্তমানে ৮টি — আফগানিস্তানসহ)।",
    role: "দক্ষিণ এশিয়ার দেশগুলোর মধ্যে শিক্ষা, সংস্কৃতি, বাণিজ্য ও পরস্পরের সার্বভৌমত্বের প্রতি শ্রদ্ধাশীল সহযোগিতা বৃদ্ধি।",
  },
  {
    id: "oic",
    name: "ওআইসি (OIC)",
    hq: "জেদ্দা (সৌদি আরব)",
    color: "#047857",
    soft: "#d1fae5",
    members: "বিশ্বের মুসলিম দেশগুলোর আন্তর্জাতিক সহযোগিতা সংস্থা।",
    role: "মুসলিম দেশগুলোর স্বার্থরক্ষা, ঐক্য বৃদ্ধি এবং বৈষম্য ও দারিদ্র্য নির্মূলে কাজ করা।",
  },
  {
    id: "un",
    name: "জাতিসংঘ (UN)",
    hq: "নিউইয়র্ক (যুক্তরাষ্ট্র)",
    color: "#1f4f9c",
    soft: "#dbeafe",
    members: "বিশ্বের স্বাধীন জাতিসমূহের সর্ববৃহৎ সংগঠন (বাংলাদেশ সদস্য)।",
    role: "বিশ্বশান্তি ও নিরাপত্তা প্রতিষ্ঠা, মানবাধিকার রক্ষা এবং সবার মৌলিক অধিকার নিশ্চিত করতে কাজ করে।",
  },
] as const;

export function BgsOrgsExplorerSvg() {
  const [selected, setSelected] = useState<string>("saarc");
  const org = ORGS.find((o) => o.id === selected) ?? ORGS[0];

  return (
    <div className="space-y-3 rounded-2xl border border-[#e3d7be] bg-[#fffdf7] p-4 shadow-sm">
      <p className="text-sm font-bold text-[#1d2a44]">
        আঞ্চলিক ও আন্তর্জাতিক সংস্থা তুলনা ল্যাব (২০২৭ অধ্যায় ৮)
      </p>
      <div className="grid gap-2 sm:grid-cols-3">
        {ORGS.map((o) => {
          const active = o.id === org.id;
          return (
            <button
              key={o.id}
              type="button"
              onClick={() => setSelected(o.id)}
              className="rounded-xl border px-3 py-2.5 text-left transition"
              style={{
                backgroundColor: active ? o.color : o.soft,
                borderColor: o.color,
                color: active ? "#ffffff" : "#1d2a44",
              }}
            >
              <p className="text-sm font-extrabold">{o.name}</p>
              <p className="mt-0.5 text-[11px] opacity-90">সদর দপ্তর: {o.hq}</p>
            </button>
          );
        })}
      </div>
      <div
        className="space-y-1.5 rounded-xl border-l-4 p-3.5 text-xs text-[#1d2a44]"
        style={{ borderLeftColor: org.color, backgroundColor: org.soft }}
      >
        <p>
          <b>সদর দপ্তর:</b> {org.hq}
        </p>
        <p>
          <b>পরিচয়:</b> {org.members}
        </p>
        <p>
          <b>প্রধান কাজ:</b> {org.role}
        </p>
      </div>
      <div className="rethink-tsk">
        <strong>কাজ:</strong> ৩টি সংস্থার সদর দপ্তর মিলিয়ে রাখো — <b>সার্ক → কাঠমান্ডু</b>,{" "}
        <b>ওআইসি → জেদ্দা</b>, <b>জাতিসংঘ → নিউইয়র্ক</b>!
      </div>
    </div>
  );
}

export function BgsBudgetLabSvg() {
  const [income] = useState(170); // ৮০ (বাবা) + ৬০ (মা) + ৩০ (বড় ভাই) — 2027 চ্যাপ্টার ১৫ অনুশীলনী ঙ.১
  const [tiffin, setTiffin] = useState(60);
  const [notebook, setNotebook] = useState(40);
  const [pen, setPen] = useState(20);
  const [pencil, setPencil] = useState(15);

  const totalExp = tiffin + notebook + pen + pencil;
  const savings = income - totalExp;
  const pct = Math.min(100, Math.round((totalExp / income) * 100));

  return (
    <div className="space-y-3 rounded-2xl border border-[#e3d7be] bg-[#fffdf7] p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-bold text-[#1d2a44]">
          আমার ব্যক্তিগত বাজেট ও সঞ্চয় ক্যালকুলেটর (২০২৭ অধ্যায় ১৫)
        </p>
        <span className="rounded-full bg-[#e5f4ec] px-2.5 py-0.5 text-[11px] font-bold text-[#0f7a6c] tabular-nums">
          মোট আয়: {income} টাকা (৮০+৬০+৩০)
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-2.5 rounded-xl border border-[#e3d7be] bg-[#fbf6ea] p-3.5 text-xs">
          {(
            [
              ["টিফিন", tiffin, setTiffin, 120],
              ["খাতা", notebook, setNotebook, 100],
              ["কলম", pen, setPen, 60],
              ["পেন্সিল", pencil, setPencil, 50],
            ] as const
          ).map(([label, val, setter, max]) => (
            <label key={label} className="block">
              <div className="flex justify-between font-bold text-[#1d2a44]">
                <span>{label}</span>
                <span className="tabular-nums">{val} টাকা</span>
              </div>
              <input
                type="range"
                min={0}
                max={max}
                step={5}
                value={val}
                onChange={(e) => setter(Number(e.target.value))}
                className="mt-1 w-full accent-[#0f7a6c]"
              />
            </label>
          ))}
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-[#e3d7be] bg-[#fbf6ea] p-4">
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-[#1d2a44]">
              <span>মোট আয় (বাবা ৮০ + মা ৬০ + ভাই ৩০)</span>
              <span className="tabular-nums">{income} টাকা</span>
            </div>
            <div className="flex justify-between text-xs font-bold text-[#c0352b]">
              <span>মোট ব্যয়</span>
              <span className="tabular-nums">{totalExp} টাকা</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-[#e3d7be]">
              <div
                className="h-full transition-all"
                style={{
                  width: `${pct}%`,
                  backgroundColor: savings >= 0 ? "#0f7a6c" : "#c0352b",
                }}
              />
            </div>
          </div>

          <div
            className="mt-4 rounded-xl border p-3 text-center"
            style={{
              backgroundColor: savings >= 0 ? "#e5f4ec" : "#fcebe7",
              borderColor: savings >= 0 ? "#0f7a6c" : "#c0352b",
            }}
          >
            <p className="text-[11px] font-bold text-[#526078]">
              {savings >= 0 ? "হাতে জমা (সঞ্চয়)" : "ঘাটতি (আয়ের চেয়ে বেশি খরচ!)"}
            </p>
            <p
              className="text-2xl font-extrabold tabular-nums"
              style={{ color: savings >= 0 ? "#0f7a6c" : "#c0352b" }}
            >
              {savings} টাকা
            </p>
          </div>
        </div>
      </div>

      <div className="rethink-tsk">
        <strong>কাজ:</strong> স্লাইডার সরিয়ে এমন একটি বাজেট বানাও যাতে টিফিন-খাতা-কলম-পেন্সিল
        কেনার পরেও অন্তত <b>৩০ টাকা সঞ্চয়</b> থাকে!
      </div>
    </div>
  );
}

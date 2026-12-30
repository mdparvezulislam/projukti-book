import { useState } from "react";

const toBn = (n: number | string) =>
  String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[Number(d)]!);

/**
 * Islam 5 (2027) Ch 1 — আকাইদ ও ইবাদত:
 * Interactive Zakat 2.5% Calculator + Salat (13 Farz / 14 Wajib) + Hajj (3 Farz / 6 Wajib)
 */
const SALAT_WAJIB = [
  "প্রত্যেক রাকাতে সূরা ফাতিহা পাঠ করা",
  "ফরজ নামাজের প্রথম ২ রাকাতে সূরা ফাতিহার সাথে অন্য সূরা বা ৩ আয়াত মেলানো",
  "ফরজ, ওয়াজিব ও সুন্নত নামাজের ধারাবাহিকতা রক্ষা করা",
  "রুকু ও সিজদায় স্থিরভাবে (তাদিল আরকান) অবস্থান করা",
  "রুকু থেকে সোজা হয়ে দাঁড়ানো (কাওমা)",
  "দুই সিজদার মাঝখানে সোজা হয়ে বসা (জালসা)",
  "দুই রাকাতবিশিষ্ট ও তিন/চার রাকাতের দ্বিতীয় রাকাতে তাশাহহুদের জন্য বসা",
  "প্রথম ও শেষ বৈঠকে তাশাহহুদ পাঠ করা",
  "নামাজের প্রতিটি রুকন যথাযথভাবে আদায় করা",
  "বিতর নামাজে দু'আ কুনুত পাঠ করা",
  "দুই ঈদের নামাজে অতিরিক্ত ৬টি তাকবির বলা",
  "ইমামের জন্য ফজর, মাগরিব, এশা, জুমা ও ঈদে জোরে কিরাত পড়া",
  "ইমামের জন্য জোহর ও আসরে চুপে চুপে কিরাত পড়া",
  "আসসালামু আলাইকুম বলে নামাজ শেষ করা",
];

const HAJJ_FARZ = [
  { t: "ইহরাম বাঁধা", d: "নির্দিষ্ট স্থান (মিকাত) থেকে নিয়ত ও তালবিয়াহ পড়ে ইহরামের পোশাক পরিধান করা।" },
  { t: "উকুফে আরাফাহ", d: "৯ জিলহজ সূর্য হেলার পর থেকে ১০ জিলহজ ফজরের আগ পর্যন্ত আরাফাতের ময়দানে অবস্থান করা।" },
  { t: "তাওয়াফে জিয়ারত", d: "১০ জিলহজ থেকে ১২ জিলহজ সূর্যাস্তের মধ্যে কাবা শরিফের ৭ চক্কর তাওয়াফ করা।" },
];

const HAJJ_WAJIB = [
  "মুযদালিফায় রাতযাপন করা",
  "মিনায় শয়তানের প্রতি কংকর নিক্ষেপ (রমি)",
  "মাথা কামানো (হলক) বা চুল ছোট করা (কসর)",
  "সাফা ও মারওয়া পাহাড়ের মাঝে ৭ বার সা'ঈ করা",
  "বিদায়ী তাওয়াফ করা (বহিরাগত হাজিদের জন্য)",
  "কুরবানি করা (তামাত্তু ও কিরান হাজিদের জন্য)",
];

export function IslamPillarsLabSvg() {
  const [tab, setTab] = useState<"zakat" | "salat" | "hajj">("zakat");
  const [wealth, setWealth] = useState(200000);
  const [goldTola, setGoldTola] = useState(7.5);
  const [visited, setVisited] = useState<string[]>(["zakat"]);

  const mark = (k: string) => {
    setVisited((prev) => (prev.includes(k) ? prev : [...prev, k]));
  };

  const zakatAmount = Math.round(wealth * 0.025);
  const isNisabMet = goldTola >= 7.5 || wealth >= 150000;

  return (
    <div className="space-y-3 rounded-2xl border-2 border-[#0f766e]/30 bg-[#f0fdf9] p-4 shadow-sm dark:border-[#14b8a6]/30 dark:bg-[#082421]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-bold tracking-wide text-[#b45309] dark:text-[#fbbf24]">
            অধ্যায় ১ · ইন্টার‍্যাক্টিভ ইবাদত ল্যাব
          </p>
          <p className="text-sm font-extrabold text-[#064e3b] dark:text-[#ccfbf1]">
            জাকাত ক্যালকুলেটর (২.৫%), সালাতের ১৪ ওয়াজিব ও হজের বিধান
          </p>
        </div>
        <div className="inline-flex rounded-xl border border-[#0f766e]/30 bg-white p-0.5 text-xs font-bold dark:bg-[#0d332f]">
          {(
            [
              ["zakat", "জাকাত ২.৫%"],
              ["salat", "সালাত (১৪)"],
              ["hajj", "হজ (৩+৬)"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setTab(id);
                mark(id);
              }}
              className={`rounded-lg px-2.5 py-1 transition ${
                tab === id
                  ? "bg-[#0f766e] text-white"
                  : "text-[#064e3b] hover:bg-[#ccfbf1]/60 dark:text-[#ccfbf1]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {tab === "zakat" && (
        <div className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-2.5 rounded-xl border border-[#0f766e]/20 bg-white p-3 text-xs dark:bg-[#0d332f]">
              <label className="block">
                <span className="flex justify-between font-bold text-[#064e3b] dark:text-[#ccfbf1]">
                  <span>নগদ / ব্যাংক সঞ্চয় (টাকা)</span>
                  <span className="tabular-nums text-[#b45309] dark:text-[#fbbf24]">
                    {toBn(wealth.toLocaleString("en-US"))} ৳
                  </span>
                </span>
                <input
                  type="range"
                  min={50000}
                  max={2000000}
                  step={10000}
                  value={wealth}
                  onChange={(e) => setWealth(Number(e.target.value))}
                  className="mt-1 w-full accent-[#0f766e]"
                />
              </label>
              <label className="block">
                <span className="flex justify-between font-bold text-[#064e3b] dark:text-[#ccfbf1]">
                  <span>সঞ্চিত স্বর্ণ (তোলা) — নিসাব: ৭.৫</span>
                  <span className="tabular-nums text-[#0f766e] dark:text-[#5eead4]">
                    {toBn(goldTola)} তোলা
                  </span>
                </span>
                <input
                  type="range"
                  min={0}
                  max={20}
                  step={0.5}
                  value={goldTola}
                  onChange={(e) => setGoldTola(Number(e.target.value))}
                  className="mt-1 w-full accent-[#b45309]"
                />
              </label>
            </div>
            <div className="grid grid-cols-2 gap-2 text-center">
              <div className="rounded-xl border border-[#0f766e]/25 bg-[#ccfbf1]/50 p-2.5 dark:bg-[#115e59]/40">
                <p className="text-[11px] font-bold text-[#0f766e] dark:text-[#5eead4]">জাকাতের হার</p>
                <p className="text-2xl font-extrabold text-[#064e3b] tabular-nums dark:text-white">
                  ২.৫%
                </p>
                <p className="text-[10px] text-[#064e3b]/80 dark:text-[#ccfbf1]/80">(প্রতি ৪০ ভাগের ১ ভাগ)</p>
              </div>
              <div className="rounded-xl border border-[#b45309]/25 bg-[#fef3c7] p-2.5 dark:bg-[#78350f]/40">
                <p className="text-[11px] font-bold text-[#b45309] dark:text-[#fcd34d]">প্রদেয় জাকাত</p>
                <p className="text-xl font-extrabold text-[#78350f] tabular-nums dark:text-[#fde68a]">
                  {isNisabMet ? `${toBn(zakatAmount.toLocaleString("en-US"))} ৳` : "ফরজ নয়"}
                </p>
                <p className="text-[10px] text-[#78350f]/80 dark:text-[#fde68a]/80">
                  {isNisabMet ? "১ বছর স্থায়ী হলে" : "নিসাব পূর্ণ হয়নি"}
                </p>
              </div>
              <div className="col-span-2 rounded-xl border border-[#0f766e]/20 bg-white p-2 text-[11px] font-bold text-[#064e3b] dark:bg-[#0d332f] dark:text-[#ccfbf1]">
                সূত্র: জাকাত = মোট সম্পদ ÷ ৪০ (সূরা তাওবা: ৬০ অনুযায়ী ৮টি মাসারিফে ব্যয় করতে হবে)।
              </div>
            </div>
          </div>
          <svg viewBox="0 0 420 52" className="mx-auto w-full max-w-xl" role="img" aria-label="জাকাতের নিসাব ও হার">
            <rect x="4" y="6" width="128" height="40" rx="10" fill="#0f766e" />
            <text x="68" y="23" textAnchor="middle" fontSize="10" fill="#ccfbf1" fontWeight="700">স্বর্ণের নিসাব</text>
            <text x="68" y="38" textAnchor="middle" fontSize="12" fill="#fff" fontWeight="800">৭.৫ তোলা</text>
            <rect x="146" y="6" width="128" height="40" rx="10" fill="#047857" />
            <text x="210" y="23" textAnchor="middle" fontSize="10" fill="#d1fae5" fontWeight="700">রুপার নিসাব</text>
            <text x="210" y="38" textAnchor="middle" fontSize="12" fill="#fff" fontWeight="800">৫২.৫ তোলা</text>
            <rect x="288" y="6" width="128" height="40" rx="10" fill="#b45309" />
            <text x="352" y="23" textAnchor="middle" fontSize="10" fill="#fef3c7" fontWeight="700">মাসারিফ (খাত)</text>
            <text x="352" y="38" textAnchor="middle" fontSize="12" fill="#fff" fontWeight="800">৮টি খাত</text>
          </svg>
        </div>
      )}

      {tab === "salat" && (
        <div className="space-y-2 rounded-xl border border-[#0f766e]/20 bg-white p-3 dark:bg-[#0d332f]">
          <p className="text-xs font-extrabold text-[#064e3b] dark:text-[#ccfbf1]">
            সালাতের ১৪টি ওয়াজিব (কোনোটি ভুলবশত ছুটে গেলে সাহু সিজদা দিতে হয়):
          </p>
          <div className="grid gap-1.5 sm:grid-cols-2">
            {SALAT_WAJIB.map((item, i) => (
              <div
                key={item}
                className="flex items-start gap-2 rounded-lg border border-[#0f766e]/15 bg-[#f0fdf9] px-2.5 py-1.5 text-[11.5px] text-[#064e3b] dark:bg-[#082421] dark:text-[#ccfbf1]"
              >
                <span className="shrink-0 rounded-full bg-[#0f766e] px-1.5 py-0.5 text-[10px] font-bold text-white tabular-nums">
                  {toBn(i + 1)}
                </span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "hajj" && (
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-1.5 rounded-xl border border-[#0f766e]/25 bg-white p-3 dark:bg-[#0d332f]">
            <p className="text-xs font-extrabold text-[#0f766e] dark:text-[#5eead4]">
              হজের ৩টি ফরজ (একটি বাদ পড়লে হজ বাতিল):
            </p>
            {HAJJ_FARZ.map((f, i) => (
              <div key={f.t} className="rounded-lg bg-[#f0fdf9] p-2 text-xs dark:bg-[#082421]">
                <p className="font-bold text-[#064e3b] dark:text-[#ccfbf1]">
                  {toBn(i + 1)}. {f.t}
                </p>
                <p className="mt-0.5 text-[11px] text-[#064e3b]/80 dark:text-[#ccfbf1]/80">{f.d}</p>
              </div>
            ))}
          </div>
          <div className="space-y-1.5 rounded-xl border border-[#b45309]/25 bg-white p-3 dark:bg-[#0d332f]">
            <p className="text-xs font-extrabold text-[#b45309] dark:text-[#fbbf24]">
              হজের ৬টি ওয়াজিব (বাদ পড়লে দম/কুরবানি দিতে হয়):
            </p>
            <ul className="space-y-1 text-xs text-[#064e3b] dark:text-[#ccfbf1]">
              {HAJJ_WAJIB.map((w, i) => (
                <li key={w} className="flex items-start gap-2 rounded-lg bg-[#fef3c7]/60 px-2.5 py-1.5 dark:bg-[#78350f]/30">
                  <span className="font-extrabold text-[#b45309] dark:text-[#fcd34d]">{toBn(i + 1)}.</span>
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <div className="rethink-tsk">
        <span>চ্যালেঞ্জ: ৩টি ট্যাবই (জাকাত, সালাত, হজ) দেখে বোঝো — কোনোটি মিস কোরো না!</span>
        <span className="font-bold tabular-nums">{toBn(visited.length)}/৩ দেখা হয়েছে</span>
      </div>
    </div>
  );
}

/**
 * Islam 5 (2027) Ch 1 — তাজবিদ, ১৭ মাখরাজ (৫ স্থান), নুন সাকিনের ৪ বিধান ও সূরা আল-কাওসার
 */
const MAKHRAJ_ZONES = [
  {
    id: "halq",
    name: "কণ্ঠনালি (হালক)",
    count: "৩টি মাখরাজ · ৬ হরফ",
    detail: "কণ্ঠনালির শুরু: হামজা (ء), হা (ه) · মধ্যভাগ: আইন (ع), হা (ح) · শেষভাগ: গাইন (غ), খা (خ)।",
    cx: 112,
    cy: 118,
    fill: "#0f766e",
  },
  {
    id: "lisan",
    name: "জিহ্বা (লিসান)",
    count: "১০টি মাখরাজ · ১৮ হরফ",
    detail: "ক্বাফ (ق) জিহ্বার গোড়া ও উপরের তালু, কাফ (ك), জিম-শিন-ইয়া, ত্বা-দাল-তা, ছিন-সোয়াদ-যায় ইত্যাদি।",
    cx: 186,
    cy: 88,
    fill: "#047857",
  },
  {
    id: "shafatan",
    name: "দুই ঠোঁট (শাফাতান)",
    count: "২টি মাখরাজ · ৪ হরফ",
    detail: "ফা (ف) নিচের ঠোঁটের পেট ও উপরের দাঁতের আগা; বা (ب), মিম (م), ওয়াও (و) দুই ঠোঁট থেকে।",
    cx: 266,
    cy: 90,
    fill: "#b45309",
  },
  {
    id: "jawf",
    name: "মুখের খালি জায়গা (জাওফ)",
    count: "১টি মাখরাজ · ৩ মাদের হরফ",
    detail: "মাদের হরফ আলিফ (ا), ওয়াও (و), ইয়া (ي) টেনে পড়ার সময় মুখের খালি জায়গা থেকে উচ্চারিত হয়।",
    cx: 196,
    cy: 64,
    fill: "#0369a1",
  },
  {
    id: "khayshum",
    name: "নাকের বাঁশি (খাইশুম)",
    count: "১টি মাখরাজ · গুন্নাহ",
    detail: "গুন্নাহযুক্ত নুন ও মিম (نّ / مّ) উচ্চারণে নাকের বাঁশি থেকে এক আলিফ পরিমাণ সুরেলা শব্দ হয়।",
    cx: 242,
    cy: 52,
    fill: "#6d28d9",
  },
];

const NUN_SAKIN_RULES = [
  { name: "ইযহার (স্পষ্ট করে পড়া)", huroof: "৬ হরফ: ء ه ع ح غ خ", rule: "গুন্নাহ ছাড়া নুন সাকিন স্পষ্ট উচ্চারণ।" },
  { name: "ইদগাম (মিলিয়ে পড়া)", huroof: "৬ হরফ: ي ر م ل و ن (ইয়ারমালুন)", rule: "৪ হরফে গুন্নাহসহ (ينمو), ২ হরফে (رل) গুন্নাহ ছাড়া।" },
  { name: "ইকলাব (পরিবর্তন করা)", huroof: "১ হরফ: ب (বা)", rule: "নুন সাকিনকে ছোট মিম (م)-এ বদলে গুন্নাহসহ পড়া।" },
  { name: "ইখফা (গোপন করে পড়া)", huroof: "১৫ হরফ (অবশিষ্ট)", rule: "ইযহার ও ইদগামের মাঝামাঝি নাকের সুরে গুন্নাহসহ পড়া।" },
];

export function IslamTajweedLabSvg() {
  const [zoneId, setZoneId] = useState("halq");
  const [checked, setChecked] = useState<string[]>(["halq"]);
  const active = MAKHRAJ_ZONES.find((z) => z.id === zoneId) ?? MAKHRAJ_ZONES[0]!;

  return (
    <div className="space-y-3 rounded-2xl border-2 border-[#0f766e]/30 bg-[#f0fdf9] p-4 shadow-sm dark:border-[#14b8a6]/30 dark:bg-[#082421]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-bold text-[#b45309] dark:text-[#fbbf24]">
            তাজবিদ ল্যাব · ২৯ হরফ · ১৭ মাখরাজ · ৫ প্রধান স্থান
          </p>
          <p className="text-sm font-extrabold text-[#064e3b] dark:text-[#ccfbf1]">
            মাখরাজের ৫টি স্থান ট্যাপ করে হরফের উচ্চারণ জানো
          </p>
        </div>
      </div>

      <svg viewBox="0 0 360 150" className="mx-auto w-full max-w-xl rounded-xl border border-[#0f766e]/20 bg-white dark:bg-[#0d332f]" role="img" aria-label="মাখরাজের ৫টি স্থান">
        <path d="M56 138 Q66 76 112 52 Q160 22 232 30 Q268 38 278 68 Q282 98 258 106 L190 108 L152 138 Z" fill="#e6fffa" stroke="#0f766e" strokeWidth="2" />
        <path d="M262 72 Q278 72 284 60" stroke="#0f766e" strokeWidth="2" fill="none" />
        <text x="16" y="22" fontSize="10" fontWeight="700" fill="#064e3b">মাখরাজ চিত্র (ট্যাপ করো)</text>
        {MAKHRAJ_ZONES.map((z) => {
          const isSel = z.id === zoneId;
          return (
            <g
              key={z.id}
              onClick={() => {
                setZoneId(z.id);
                setChecked((p) => (p.includes(z.id) ? p : [...p, z.id]));
              }}
              style={{ cursor: "pointer" }}
            >
              <circle cx={z.cx} cy={z.cy} r={isSel ? 17 : 12} fill={z.fill} opacity={isSel ? 1 : 0.78} stroke={isSel ? "#fbbf24" : "#fff"} strokeWidth={isSel ? 3 : 1.5} />
              <text x={z.cx} y={z.cy + 3.5} textAnchor="middle" fontSize="8" fill="#fff" fontWeight="800">
                {z.id === "halq" ? "৩" : z.id === "lisan" ? "১০" : z.id === "shafatan" ? "২" : "১"}
              </text>
            </g>
          );
        })}
        <rect x="292" y="16" width="58" height="118" rx="8" fill="#fef3c7" stroke="#b45309" strokeWidth="1" />
        <text x="321" y="34" textAnchor="middle" fontSize="9" fontWeight="800" fill="#92400e">মোট</text>
        <text x="321" y="54" textAnchor="middle" fontSize="15" fontWeight="900" fill="#0f766e">১৭</text>
        <text x="321" y="68" textAnchor="middle" fontSize="9" fontWeight="700" fill="#064e3b">মাখরাজ</text>
        <text x="321" y="92" textAnchor="middle" fontSize="15" fontWeight="900" fill="#b45309">২৯</text>
        <text x="321" y="106" textAnchor="middle" fontSize="9" fontWeight="700" fill="#064e3b">হরফ</text>
        <text x="321" y="124" textAnchor="middle" fontSize="8" fontWeight="700" fill="#047857">৫ স্থান</text>
      </svg>

      <div className="rounded-xl border border-[#0f766e]/25 bg-white p-3 text-xs dark:bg-[#0d332f]">
        <div className="flex flex-wrap items-center justify-between gap-1">
          <span className="font-extrabold text-[#0f766e] dark:text-[#5eead4]">{active.name}</span>
          <span className="rounded-full bg-[#fef3c7] px-2 py-0.5 text-[10px] font-bold text-[#92400e]">
            {active.count}
          </span>
        </div>
        <p className="mt-1 text-[#064e3b] dark:text-[#ccfbf1]">{active.detail}</p>
      </div>

      <div className="grid gap-1.5 sm:grid-cols-2">
        {NUN_SAKIN_RULES.map((r) => (
          <div key={r.name} className="rounded-xl border border-[#0f766e]/20 bg-white p-2.5 text-[11px] dark:bg-[#0d332f]">
            <p className="font-extrabold text-[#064e3b] dark:text-[#ccfbf1]">{r.name}</p>
            <p className="font-bold text-[#b45309] dark:text-[#fbbf24]">{r.huroof}</p>
            <p className="mt-0.5 text-[#064e3b]/80 dark:text-[#ccfbf1]/80">{r.rule}</p>
          </div>
        ))}
      </div>

      <div className="rethink-tsk">
        <span>চ্যালেঞ্জ: চিত্রের ৫টি মাখরাজ স্থানের সবকটিতে ট্যাপ করো!</span>
        <span className="font-bold tabular-nums">{toBn(checked.length)}/৫ সম্পন্ন</span>
      </div>
    </div>
  );
}

/**
 * Islam 5 (2027) Ch 3–5 — নৈতিক গুণাবলি, মদিনা সনদ ও জীববৈচিত্র্য সুরক্ষা
 */
const HARMONY_CARDS = [
  {
    id: "madina",
    badge: "মদিনা সনদ (৬২২ খ্রি.)",
    title: "ধর্মীয় সম্প্রীতির ৭ অধিকার",
    items: [
      "মুসলিম ও অমুসলিম মিলে এক জাতিগোষ্ঠী ও রাষ্ট্র",
      "নিজ নিজ ধর্ম পালনের পূর্ণ স্বাধীনতা",
      "জোরপূর্বক কাউকে ধর্মান্তরিত না করা",
      "সকলের জীবন, সম্ভ্রম ও সম্পদের নিরাপত্তা",
      "ন্যায়বিচারের ভিত্তিতে বিরোধ নিষ্পত্তি",
      "দুর্বল ও অসহায়দের সুরক্ষা নিশ্চিত করা",
      "মিত্র অমুসলিমদের ওপর অত্যাচার না করা",
    ],
  },
  {
    id: "ethics",
    badge: "অধ্যায় ৩ · নৈতিক গুণাবলি",
    title: "৪টি মূল আদর্শ ও দৃষ্টান্ত",
    items: [
      "আত্মত্যাগ: আবু তালহা (রা.) বাইরুহা বাগান দান; তাবুকে আবু বকর (রা.)-এর সর্বস্ব দান",
      "পারস্পরিক শ্রদ্ধাবোধ: ছোটদের স্নেহ ও বড়দের সম্মান (তিরমিজি)",
      "পরমতসহিষ্ণুতা: উহুদ যুদ্ধে মহানবি (স.)-এর পরামর্শ গ্রহণ ও উমর (রা.)-এর মোহরানা ঘটনা",
      "দেশপ্রেম: মক্কা ছেড়ে যাওয়ার সময় মহানবি (স.)-এর ভালোবাসা ও ইবরাহিম (আ.)-এর দু'আ",
    ],
  },
  {
    id: "nature",
    badge: "অধ্যায় ৫ · প্রকৃতি ও জীববৈচিত্র্য",
    title: "পরিবেশ রক্ষার করণীয় ও সুন্নত",
    items: [
      "কুরআনের প্রায় ২০০ আয়াতে প্রাণিজগতের কথা আছে (বাকারা, নাহল, নামল, আনকাবুত, ফিল)",
      "বৃক্ষরোপণ ও ফসল উৎপাদন সদকা হিসেবে গণ্য (সহিহ বুখারি)",
      "প্রবাহিত নদীর পাশেও অজুতে পানির অপচয় নিষিদ্ধ (ইবনে মাজাহ)",
      "অতিথি পাখি শিকার ও পশুপাখিকে কষ্ট দেওয়া কঠোরভাবে নিষিদ্ধ",
      "একটি দেশের মোট ভূখণ্ডের অন্তত ২৫% বনভূমি থাকা জরুরি",
    ],
  },
];

export function IslamHarmonyLabSvg() {
  const [activeId, setActiveId] = useState("madina");
  const [seen, setSeen] = useState<string[]>(["madina"]);
  const card = HARMONY_CARDS.find((c) => c.id === activeId) ?? HARMONY_CARDS[0]!;

  return (
    <div className="space-y-3 rounded-2xl border-2 border-[#0f766e]/30 bg-[#f0fdf9] p-4 shadow-sm dark:border-[#14b8a6]/30 dark:bg-[#082421]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-bold text-[#b45309] dark:text-[#fbbf24]">
            নৈতিকতা · ধর্মীয় সম্প্রীতি · জীববৈচিত্র্য
          </p>
          <p className="text-sm font-extrabold text-[#064e3b] dark:text-[#ccfbf1]">
            তিনটি স্তম্ভে ট্যাপ করে কুরআন-হাদিস ও মদিনা সনদের শিক্ষা জানো
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {HARMONY_CARDS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setActiveId(c.id);
                setSeen((p) => (p.includes(c.id) ? p : [...p, c.id]));
              }}
              className={`rounded-xl px-2.5 py-1 text-xs font-bold transition ${
                activeId === c.id
                  ? "bg-[#0f766e] text-white"
                  : "border border-[#0f766e]/25 bg-white text-[#064e3b] dark:bg-[#0d332f] dark:text-[#ccfbf1]"
              }`}
            >
              {c.id === "madina" ? "মদিনা সনদ" : c.id === "ethics" ? "নৈতিক গুণ" : "জীববৈচিত্র্য"}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-[#0f766e]/20 bg-white p-3.5 dark:bg-[#0d332f]">
        <span className="inline-block rounded-full bg-[#fef3c7] px-2.5 py-0.5 text-[10px] font-bold text-[#92400e]">
          {card.badge}
        </span>
        <h4 className="mt-1.5 text-sm font-extrabold text-[#064e3b] dark:text-[#ccfbf1]">{card.title}</h4>
        <ul className="mt-2 space-y-1.5">
          {card.items.map((it, idx) => (
            <li
              key={it}
              className="flex items-start gap-2 rounded-lg bg-[#f0fdf9] px-2.5 py-1.5 text-xs text-[#064e3b] dark:bg-[#082421] dark:text-[#ccfbf1]"
            >
              <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#0f766e] text-[10px] font-bold text-white">
                {toBn(idx + 1)}
              </span>
              <span>{it}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rethink-tsk">
        <span>চ্যালেঞ্জ: ৩টি স্তম্ভই পড়ে দেখো — মদিনা সনদ, নৈতিক গুণ ও জীববৈচিত্র্য!</span>
        <span className="font-bold tabular-nums">{toBn(seen.length)}/৩ সম্পন্ন</span>
      </div>
    </div>
  );
}

/**
 * Islam 5 (2027) Ch 2 — নবি, রাসুল ও সাহাবিগণের জীবনী টাইমলাইন এক্সপ্লোরার
 */
const BIO_PROFILES = [
  {
    id: "prophet",
    tab: "মহানবি (স.)",
    title: "হজরত মুহাম্মদ (স.) — ৫৭০ থেকে ৬৩২ খ্রিষ্টাব্দ",
    badge: "আল-আমিন · সর্বশ্রেষ্ঠ ও সর্বশেষ নবি",
    timeline: [
      ["৫৭০ খ্রি.", "মক্কার কুরাইশ বংশে জন্ম (পিতা আব্দুল্লাহ, মাতা আমিনা)।"],
      ["যৌবনকাল", "সততা ও বিশ্বস্ততার জন্য ‘আল-আমিন’; হাজরে আসওয়াদ স্থাপনে বিবাদ মীমাংসা; ২৫ বছর বয়সে ৪০ বছর বয়সি খাদিজা (রা.)-এর সাথে বিবাহ।"],
      ["৬১০ খ্রি.", "৪০ বছর বয়সে হেরা গুহায় প্রথম ওহি লাভ (কুরআন অবতীর্ণ শুরু)।"],
      ["৬১৯–৬২১ খ্রি.", "৬১৯ ‘শোকের বছর’ (খাদিজা রা. ও আবু তালিবের ইন্তিকাল); ৬২১ ২৭ রজব রাতে ইসরা ও মিরাজ — ৫ ওয়াক্ত সালাতের নির্দেশ।"],
      ["৬২২ খ্রি.", "আবিসিনিয়ায় প্রথম হিজরত (নাজ্জাশী আশ্রয় দেন), এরপর মদিনায় হিজরত (হিজরি সাল শুরু) ও ‘মদিনা সনদ’ প্রণয়ন।"],
      ["৬২৮–৬৩০ খ্রি.", "৬২৮ হুদায়বিয়ার সন্ধি (১০ বছরের শান্তিচুক্তি); ৬৩০ বিনা রক্তপাতে মক্কা বিজয় ও সাধারণ ক্ষমা ঘোষণা।"],
      ["৬৩২ খ্রি.", "লক্ষাধিক সাহাবিসহ বিদায় হজ ও ঐতিহাসিক ভাষণ; ১২ রবিউল আউয়াল ইন্তিকাল।"],
    ],
  },
  {
    id: "daud",
    tab: "দাউদ (আ.)",
    title: "হজরত দাউদ (আ.) — যাবুরপ্রাপ্ত নবি ও ন্যায়পরায়ণ বাদশাহ",
    badge: "বেথেলহেম · নিজ হাতে উপার্জন",
    timeline: [
      ["জন্ম", "ফিলিস্তিনের বেথেলহেমে বনি ইসরাইল বংশে জন্ম; শৈশবে মেষ চরাতেন।"],
      ["বীরত্ব", "বাদশাহ তালুতের সেনাপতি হয়ে অত্যাচারী জালুতকে পরাজিত করেন ও বাদশাহর কন্যাকে বিবাহ করেন।"],
      ["আসমানি কিতাব", "তাঁর ওপর ‘যাবুর’ নাযিল হয় (সূরা বনি ইসরাইল: ৫৫)। একদিন পরপর রোজা রাখতেন।"],
      ["জীবনাদর্শ", "রাজকোষ থেকে সম্মানি নিতেন না; নিজ হাতে ইস্পাতের বর্ম তৈরি করে সংসার চালাতেন ও ছদ্মবেশে প্রজাদের খোঁজ নিতেন।"],
    ],
  },
  {
    id: "isa",
    tab: "ঈসা (আ.)",
    title: "হজরত ঈসা (আ.) — ইনজিলপ্রাপ্ত নবি ও মানবসেবার প্রতীক",
    badge: "বেথেলহেম · মাতা মারিয়াম (আ.)",
    timeline: [
      ["জন্ম", "প্রায় দুই হাজার বছর আগে বেথেলহেমে মাতা হজরত মারিয়াম (আ.)-এর গর্ভে জন্ম।"],
      ["মুজিযা", "দোলনায় কথা বলা, মৃতকে জীবিত করা, জন্মান্ধকে দৃষ্টি দেওয়া, কুষ্ঠরোগী সুস্থ করা ও অল্প খাবারে অনেককে খাওয়ানো।"],
      ["উপদেশ ও আদর্শ", "বিনয়, ক্ষমা ও অসহায়-অসুস্থদের নিঃস্বার্থ সেবা — কুষ্ঠরোগীকে স্পর্শ করে সুস্থ করেন।"],
      ["পুনরাগমন", "আল্লাহ জীবিত অবস্থায় আসমানে তুলে নেন; কিয়ামতের আগে ফিরে এসে ৪০ বছর থাকবেন।"],
    ],
  },
  {
    id: "uthman",
    tab: "উসমান (রা.)",
    title: "হজরত উসমান (রা.) — তৃতীয় খলিফা ও জামিউল কুরআন",
    badge: "যুন-নুরাইন · গণি",
    timeline: [
      ["পরিচয়", "৫৭৩ (মতান্তরে ৫৭৬) খ্রি. মক্কায় জন্ম। মহানবি (স.)-এর দুই কন্যা রুকাইয়া ও উম্মে কুলসুমকে বিবাহ করায় ‘যুন-নুরাইন’।"],
      ["বির-ই-রুমাহ", "মদিনার পানির কষ্ট দূর করতে ২০,০০০ দিরহামে কূপ কিনে জনগণের জন্য উন্মুক্ত করে দেন।"],
      ["খিলাফত (৬৪৪)", "তৃতীয় খলিফা নিযুক্ত হয়ে ন্যায় ও দক্ষতার সাথে শাসন করেন।"],
      ["কুরআন সংকলন", "পাঠরীতির অভিন্নতা রক্ষায় চূড়ান্ত প্রমিত কুরআন সংকলন করায় ‘জামিউল কুরআন’। ৬৫৬ খ্রি. তিলাওয়াতরত অবস্থায় শাহাদাত।"],
    ],
  },
  {
    id: "ali",
    tab: "আলী (রা.)",
    title: "হজরত আলী (রা.) — চতুর্থ খলিফা ও জ্ঞানের ভান্ডার",
    badge: "আসাদুল্লাহ · জুলফিকার · দিওয়ানে আলী",
    timeline: [
      ["পরিচয়", "৬০০ খ্রি. মক্কায় জন্ম (পিতা আবু তালিব)। মাত্র ১০ বছর বয়সে কিশোরদের মধ্যে প্রথম ইসলাম গ্রহণ।"],
      ["বীরত্ব", "বদর যুদ্ধে ‘জুলফিকার’ তরবারি লাভ; খাইবারের কামুস দুর্গ জয়ে ‘আসাদুল্লাহ’ (আল্লাহর সিংহ) উপাধি।"],
      ["সন্ধিপত্র", "৬২৮ খ্রি. হুদায়বিয়ার সন্ধিপত্রের লেখক। ৬২৪ খ্রি. হজরত ফাতেমা (রা.)-এর সাথে বিবাহ।"],
      ["ন্যায়বিচার", "সিফফিন যুদ্ধে হারানো বর্ম কুফার বাজারে দেখেও জোর না করে আদালতে যান; প্রমাণ না থাকায় বিচারক অমুসলিমের পক্ষে রায় দেন — লোকটি মুগ্ধ হয়ে ইসলাম গ্রহণ করেন!"],
    ],
  },
  {
    id: "fatima",
    tab: "ফাতেমা (রা.)",
    title: "হজরত ফাতেমা (রা.) — সায়্যিদাতুন নিসা",
    badge: "৬০৫ খ্রি. · জান্নাতে নারীদের সর্দার",
    timeline: [
      ["পরিচয়", "মহানবি (স.) ও খাদিজা (রা.)-এর কনিষ্ঠ কন্যা (৬০৫ খ্রি. জন্ম)। ৬২২ খ্রি. মদিনায় হিজরত।"],
      ["পরিবার", "৬২৪ খ্রি. হজরত আলী (রা.)-এর সাথে বিবাহ; ৪ সন্তান: হাসান, হুসাইন, জয়নব ও কুলসুম। নিজ হাতে সংসারের সব কাজ করতেন।"],
      ["উদারতা", "ঘরে কিছু না থাকায় এক দরিদ্র আরব বৃদ্ধকে নিজের গলার হারটি খুলে দান করেন।"],
      ["উহুদ যুদ্ধ", "আহত মহানবি (স.)-এর রক্ত বন্ধ করতে খেজুরের চাটাই পুড়িয়ে তার ছাই ক্ষতস্থানে লাগিয়ে দেন।"],
    ],
  },
];

export function IslamBioLabSvg() {
  const [activeId, setActiveId] = useState("prophet");
  const [visited, setVisited] = useState<string[]>(["prophet"]);
  const prof = BIO_PROFILES.find((p) => p.id === activeId) ?? BIO_PROFILES[0]!;

  return (
    <div className="space-y-3 rounded-2xl border-2 border-[#0f766e]/30 bg-[#f0fdf9] p-4 shadow-sm dark:border-[#14b8a6]/30 dark:bg-[#082421]">
      <div className="space-y-2">
        <div>
          <p className="text-[11px] font-bold text-[#b45309] dark:text-[#fbbf24]">
            অধ্যায় ২ · জীবনী টাইমলাইন এক্সপ্লোরার
          </p>
          <p className="text-sm font-extrabold text-[#064e3b] dark:text-[#ccfbf1]">
            ৬ জন মহান ব্যক্তিত্বের প্রতিটি ঘটনা ও সাল ট্যাপ করে জানো
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {BIO_PROFILES.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setActiveId(p.id);
                setVisited((prev) => (prev.includes(p.id) ? prev : [...prev, p.id]));
              }}
              className={`rounded-xl px-2.5 py-1.5 text-xs font-bold transition ${
                activeId === p.id
                  ? "bg-[#0f766e] text-white shadow-xs"
                  : "border border-[#0f766e]/25 bg-white text-[#064e3b] hover:bg-[#ccfbf1]/50 dark:bg-[#0d332f] dark:text-[#ccfbf1]"
              }`}
            >
              {p.tab}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-[#0f766e]/25 bg-white p-3.5 dark:bg-[#0d332f]">
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <h4 className="text-sm font-extrabold text-[#064e3b] dark:text-[#ccfbf1]">{prof.title}</h4>
          <span className="rounded-full bg-[#fef3c7] px-2.5 py-0.5 text-[10.5px] font-bold text-[#92400e]">
            {prof.badge}
          </span>
        </div>
        <ol className="mt-2.5 space-y-2 border-l-2 border-[#0f766e]/35 pl-3.5">
          {prof.timeline.map(([date, desc]) => (
            <li key={date} className="relative text-xs leading-relaxed text-[#064e3b] dark:text-[#ccfbf1]">
              <span className="inline-block rounded-md bg-[#ccfbf1] px-1.5 py-0.5 text-[10.5px] font-extrabold text-[#064e3b] mr-1.5 dark:bg-[#115e59] dark:text-white">
                {date}
              </span>
              <span>{desc}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="rethink-tsk">
        <span>চ্যালেঞ্জ: ৬ জন নবি-রাসুল ও সাহাবির সবার টাইমলাইন দেখে সম্পন্ন করো!</span>
        <span className="font-bold tabular-nums">{toBn(visited.length)}/৬ দেখা হয়েছে</span>
      </div>
    </div>
  );
}

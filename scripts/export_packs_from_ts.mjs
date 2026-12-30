#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const outDir = process.argv[2] || path.join(rootDir, "data/exported_packs");
fs.mkdirSync(outDir, { recursive: true });

async function exportBook(modFile, bookExport, chaptersExport, outName) {
  const mod = await import(path.join(rootDir, "packages/schema/dist", modFile));
  const chapters = Object.values(mod[chaptersExport]).sort(
    (a, b) => a.chapter_number - b.chapter_number
  );
  const bundle = { book: mod[bookExport], chapters };
  const outPath = path.join(outDir, outName);
  fs.writeFileSync(outPath, JSON.stringify(bundle, null, 2), "utf8");
  console.log(
    `[export] Wrote ${outPath} (${chapters.length} chapters, ${(fs.statSync(outPath).size / 1024).toFixed(1)} KB)`
  );
}

await exportBook("science-5.js", "SCIENCE_5_BOOK", "SCIENCE_5_CURATED_CHAPTERS", "nctb-science-5-2026.json");
await exportBook("bangla-5.js", "BANGLA_5_BOOK", "BANGLA_5_CURATED_CHAPTERS", "nctb-bangla-5-2026.json");
await exportBook("bgs-5-2027.js", "BGS_5_BOOK_2027", "BGS_5_CHAPTERS_2027", "nctb-bgs-5-2026.json");
await exportBook("math-5-2027.js", "MATH_5_BOOK_2027", "MATH_5_CHAPTERS_2027", "nctb-math-5-2026.json");
await exportBook("english-5-2027.js", "ENGLISH_5_BOOK_2027", "ENGLISH_5_CHAPTERS_2027", "nctb-english-5-2026.json");
await exportBook("islam-5-2027.js", "ISLAM_5_BOOK_2027", "ISLAM_5_CHAPTERS_2027", "nctb-islam-5-2026.json");

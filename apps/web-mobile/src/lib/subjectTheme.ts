export type SubjectThemeKey =
  | "biology"
  | "physics"
  | "science"
  | "math"
  | "bangla"
  | "english"
  | "bgs"
  | "islam";

export function getSubjectThemeKey(subjectBn: string, bookId = ""): SubjectThemeKey {
  const s = `${subjectBn} ${bookId}`.toLowerCase();
  if (s.includes("জীব") || s.includes("bio")) return "biology";
  if (s.includes("পদার্থ") || s.includes("phy")) return "physics";
  if (s.includes("গণিত") || s.includes("math")) return "math";
  if (s.includes("ইসলাম") || s.includes("islam")) return "islam";
  if (s.includes("বাংলা") && !s.includes("বিশ্ব") || s.includes("bangla")) return "bangla";
  if (s.includes("english") || s.includes("ইংরেজি")) return "english";
  if (s.includes("সমাজ") || s.includes("বিশ্বপরিচয়") || s.includes("bgs")) return "bgs";
  return "science";
}

export const SUBJECT_TILE_META: Record<
  SubjectThemeKey,
  { bg: string; tag: string; emoji: string }
> = {
  biology: { bg: "#f4bccd", tag: "Biology • জীববিজ্ঞান", emoji: "🧬" },
  physics: { bg: "#ffd84a", tag: "Physics • পদার্থবিজ্ঞান", emoji: "⚡" },
  science: { bg: "#a9e3d4", tag: "Science • বিজ্ঞান", emoji: "🔬" },
  math: { bg: "#ffbfa6", tag: "Math • গণিত", emoji: "📐" },
  bangla: { bg: "#fde68a", tag: "Bangla • বাংলা", emoji: "📖" },
  english: { bg: "#bae6fd", tag: "English • ইংরেজি", emoji: "💬" },
  bgs: { bg: "#cdc3f7", tag: "BGS • বাংলাদেশ ও বিশ্বপরিচয়", emoji: "🌍" },
  islam: { bg: "#99f6e4", tag: "Islam • ইসলাম শিক্ষা", emoji: "🕌" },
};

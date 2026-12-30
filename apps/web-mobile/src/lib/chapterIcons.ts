import {
  Leaf,
  GitBranch,
  Apple,
  HeartPulse,
  Atom,
  Zap,
  Scale,
  Mountain,
  Recycle,
  Globe2,
  CloudRain,
  Cpu,
  Wifi,
  BookOpen,
  Calculator,
  Languages,
  Landmark,
  FlaskConical,
  Microscope,
  Flag,
  Shield,
  Sailboat,
  Mail,
  Smile,
  HeartHandshake,
  Wind,
  PawPrint,
  Cat,
  Trees,
  Palette,
  Target,
  Feather,
  Drama,
  Compass,
  Flame,
  Hourglass,
  Waves,
  Sparkles,
  GraduationCap,
  ScrollText,
  Award,
  Megaphone,
  // Added icons for BGS 2027
  Users,
  Landmark as CastleIcon,
  Map as MapIcon,
  Wallet,
  Siren,
  HandHeart,
  MapPin,
  Building2,
  Percent,
  BarChart3,
  PieChart,
  Shapes,
  Ruler,
  Binary,
  SlidersHorizontal,
  Hash,
  Library,
  Sprout,
  VolumeX,
  Send,
  Utensils,
  Clock,
  Music,
  TreeDeciduous,
  Sparkle,
  PenTool,
  Sun,
  MessageSquare,
  Headphones,
  Accessibility,
  type LucideIcon,
} from "lucide-react";

export interface ChapterVisualMeta {
  icon: LucideIcon;
  accent: string;
  soft: string;
  badge_bn: string;
}

/**
 * Unique, topic-matched icon & accent color for every Class 5 Science chapter (1–13),
 * every Class 5 Bangla lesson (1–23), and every subject — zero identical chapter icons!
 */
export const CHAPTER_ICON_MAP: Record<string, ChapterVisualMeta> = {
  // Class 5 Science (2027)
  "sci5-2026-ch01": { icon: Leaf, accent: "#15803d", soft: "#dcfce7", badge_bn: "আবাসস্থল" },
  "sci5-2026-ch02": { icon: GitBranch, accent: "#0f7a6c", soft: "#e5f4ec", badge_bn: "খাদ্যজাল" },
  "sci5-2026-ch03": { icon: Apple, accent: "#c0352b", soft: "#fcebe7", badge_bn: "খাদ্য ও পুষ্টি" },
  "sci5-2026-ch04": { icon: HeartPulse, accent: "#be185d", soft: "#fce7f3", badge_bn: "বয়ঃসন্ধি" },
  "sci5-2026-ch05": { icon: Atom, accent: "#1f4f9c", soft: "#dbeafe", badge_bn: "অণু ও পরমাণু" },
  "sci5-2026-ch06": { icon: Zap, accent: "#b45309", soft: "#fef3c7", badge_bn: "শক্তি" },
  "sci5-2026-ch07": { icon: Scale, accent: "#4338ca", soft: "#e0e7ff", badge_bn: "বল ও প্রয়োগ" },
  "sci5-2026-ch08": { icon: Mountain, accent: "#78350f", soft: "#f5e9dc", badge_bn: "ভূমিরূপ" },
  "sci5-2026-ch09": { icon: Recycle, accent: "#047857", soft: "#d1fae5", badge_bn: "সংরক্ষণ" },
  "sci5-2026-ch10": { icon: Globe2, accent: "#0369a1", soft: "#e0f2fe", badge_bn: "পৃথিবীর গতি" },
  "sci5-2026-ch11": { icon: CloudRain, accent: "#334155", soft: "#e2e8f0", badge_bn: "জলবায়ু" },
  "sci5-2026-ch12": { icon: Cpu, accent: "#6d28d9", soft: "#ede9fe", badge_bn: "প্রযুক্তি" },
  "sci5-2026-ch13": { icon: Wifi, accent: "#0e7490", soft: "#cffafe", badge_bn: "ICT ও কোডিং" },

  // Class 5 Bangla (2027 — আমার বাংলা বই)
  "bn5-2026-ch01": { icon: Flag, accent: "#0f7a6c", soft: "#e5f4ec", badge_bn: "বৈচিত্র্য" },
  "bn5-2026-ch02": { icon: Shield, accent: "#78350f", soft: "#f5e9dc", badge_bn: "বাঁশের কেল্লা" },
  "bn5-2026-ch03": { icon: Sailboat, accent: "#0369a1", soft: "#e0f2fe", badge_bn: "নৌকাযাত্রা" },
  "bn5-2026-ch04": { icon: Mail, accent: "#1f4f9c", soft: "#dbeafe", badge_bn: "পত্রলিখন" },
  "bn5-2026-ch05": { icon: Smile, accent: "#a8690a", soft: "#fef3c7", badge_bn: "হাস্যরস" },
  "bn5-2026-ch06": { icon: HeartHandshake, accent: "#be185d", soft: "#fce7f3", badge_bn: "লোকগল্প" },
  "bn5-2026-ch07": { icon: Wind, accent: "#334155", soft: "#e2e8f0", badge_bn: "ঘূর্ণিঝড়" },
  "bn5-2026-ch08": { icon: PawPrint, accent: "#c2410c", soft: "#ffedd5", badge_bn: "সুন্দরবন" },
  "bn5-2026-ch09": { icon: Cat, accent: "#9333ea", soft: "#f3e8ff", badge_bn: "পশুপাখি" },
  "bn5-2026-ch10": { icon: Trees, accent: "#15803d", soft: "#dcfce7", badge_bn: "রাখাল" },
  "bn5-2026-ch11": { icon: Palette, accent: "#b45309", soft: "#fef3c7", badge_bn: "কুটির শিল্প" },
  "bn5-2026-ch12": { icon: Target, accent: "#4338ca", soft: "#e0e7ff", badge_bn: "সাধনা" },
  "bn5-2026-ch13": { icon: Feather, accent: "#0e7490", soft: "#cffafe", badge_bn: "স্বাধীনতা" },
  "bn5-2026-ch14": { icon: Drama, accent: "#db2777", soft: "#fce7f3", badge_bn: "নাটিকা" },
  "bn5-2026-ch15": { icon: Compass, accent: "#1d4ed8", soft: "#dbeafe", badge_bn: "সংকল্প" },
  "bn5-2026-ch16": { icon: Flame, accent: "#c0352b", soft: "#fcebe7", badge_bn: "বুদ্ধিজীবী" },
  "bn5-2026-ch17": { icon: Hourglass, accent: "#92400e", soft: "#fef3c7", badge_bn: "প্রত্নতত্ত্ব" },
  "bn5-2026-ch18": { icon: Waves, accent: "#0284c7", soft: "#e0f2fe", badge_bn: "নদীকাব্য" },
  "bn5-2026-ch19": { icon: Sparkles, accent: "#6d28d9", soft: "#ede9fe", badge_bn: "ভাষার খেলা" },
  "bn5-2026-ch20": { icon: GraduationCap, accent: "#047857", soft: "#d1fae5", badge_bn: "গুরুমর্যাদা" },
  "bn5-2026-ch21": { icon: ScrollText, accent: "#0f766e", soft: "#ccfbf1", badge_bn: "ভাষণ" },
  "bn5-2026-ch22": { icon: Award, accent: "#b91c1c", soft: "#fee2e2", badge_bn: "বীর শহিদ" },
  "bn5-2026-ch23": { icon: Megaphone, accent: "#ea580c", soft: "#ffedd5", badge_bn: "পোস্টার" },

  // Class 5 BGS (2027 — বাংলাদেশ ও বিশ্বপরিচয়, ১৬ অধ্যায়)
  "bgs5-ch01": { icon: CloudRain, accent: "#0369a1", soft: "#e0f2fe", badge_bn: "জলবায়ু" },
  "bgs5-ch02": { icon: HandHeart, accent: "#be185d", soft: "#fce7f3", badge_bn: "আমরা মানুষ" },
  "bgs5-ch03": { icon: Users, accent: "#0f7a6c", soft: "#e5f4ec", badge_bn: "ক্ষুদ্র নৃ-গোষ্ঠী" },
  "bgs5-ch04": { icon: Award, accent: "#b45309", soft: "#fef3c7", badge_bn: "বরণীয় নেতা" },
  "bgs5-ch05": { icon: Flame, accent: "#c0352b", soft: "#fcebe7", badge_bn: "মুক্তিযুদ্ধ" },
  "bgs5-ch06": { icon: CastleIcon, accent: "#78350f", soft: "#f5e9dc", badge_bn: "ঐতিহাসিক স্থান" },
  "bgs5-ch07": { icon: Globe2, accent: "#6d28d9", soft: "#ede9fe", badge_bn: "দক্ষিণ এশিয়া" },
  "bgs5-ch08": { icon: Building2, accent: "#1f4f9c", soft: "#dbeafe", badge_bn: "আন্তর্জাতিক সংস্থা" },
  "bgs5-ch09": { icon: Scale, accent: "#047857", soft: "#d1fae5", badge_bn: "অধিকার ও কর্তব্য" },
  "bgs5-ch10": { icon: HeartHandshake, accent: "#db2777", soft: "#fce7f3", badge_bn: "নৈতিক আচরণ" },
  "bgs5-ch11": { icon: MapIcon, accent: "#0e7490", soft: "#cffafe", badge_bn: "যোগাযোগ মানচিত্র" },
  "bgs5-ch12": { icon: Trees, accent: "#15803d", soft: "#dcfce7", badge_bn: "বনভূমি ও পর্যটন" },
  "bgs5-ch13": { icon: Mountain, accent: "#92400e", soft: "#fef3c7", badge_bn: "প্রাকৃতিক সম্পদ" },
  "bgs5-ch14": { icon: GraduationCap, accent: "#4338ca", soft: "#e0e7ff", badge_bn: "জনসম্পদ" },
  "bgs5-ch15": { icon: Wallet, accent: "#0f766e", soft: "#ccfbf1", badge_bn: "বাজেট ও ব্যাংক" },
  "bgs5-ch16": { icon: Siren, accent: "#b91c1c", soft: "#fee2e2", badge_bn: "জরুরি পরিস্থিতি" },

  // Class 5 Math (2027 — প্রাথমিক গণিত, ১০ অধ্যায়)
  "m5-ch01": { icon: Calculator, accent: "#c2410c", soft: "#ffedd5", badge_bn: "গুণ ও ভাগ" },
  "m5-ch02": { icon: SlidersHorizontal, accent: "#1f4f9c", soft: "#dbeafe", badge_bn: "গাণিতিক বাক্য" },
  "m5-ch03": { icon: Hash, accent: "#0f7a6c", soft: "#e5f4ec", badge_bn: "ল.সা.গু/গ.সা.গু" },
  "m5-ch04": { icon: PieChart, accent: "#be185d", soft: "#fce7f3", badge_bn: "সাধারণ ভগ্নাংশ" },
  "m5-ch05": { icon: Binary, accent: "#6d28d9", soft: "#ede9fe", badge_bn: "দশমিক ভগ্নাংশ" },
  "m5-ch06": { icon: Percent, accent: "#c0352b", soft: "#fcebe7", badge_bn: "শতকরা" },
  "m5-ch07": { icon: BarChart3, accent: "#0369a1", soft: "#e0f2fe", badge_bn: "গড়" },
  "m5-ch08": { icon: Ruler, accent: "#b45309", soft: "#fef3c7", badge_bn: "পরিমাপ" },
  "m5-ch09": { icon: Shapes, accent: "#047857", soft: "#d1fae5", badge_bn: "জ্যামিতি" },
  "m5-ch10": { icon: Target, accent: "#4338ca", soft: "#e0e7ff", badge_bn: "উপাত্ত বিন্যস্ত" },

  // Class 5 English For Today (2027 — ২০টি ইউনিট, Bilingual)
  "en5-u01": { icon: Library, accent: "#0f7a6c", soft: "#e5f4ec", badge_bn: "Library" },
  "en5-u02": { icon: Sprout, accent: "#15803d", soft: "#dcfce7", badge_bn: "Garden" },
  "en5-u03": { icon: VolumeX, accent: "#1f4f9c", soft: "#dbeafe", badge_bn: "Politeness" },
  "en5-u04": { icon: MapPin, accent: "#b45309", soft: "#fef3c7", badge_bn: "Home District" },
  "en5-u05": { icon: Users, accent: "#6d28d9", soft: "#ede9fe", badge_bn: "Council" },
  "en5-u06": { icon: Send, accent: "#0369a1", soft: "#e0f2fe", badge_bn: "Email" },
  "en5-u07": { icon: Trees, accent: "#047857", soft: "#d1fae5", badge_bn: "Sundarbans" },
  "en5-u08": { icon: Compass, accent: "#c2410c", soft: "#ffedd5", badge_bn: "Field Trip" },
  "en5-u09": { icon: Headphones, accent: "#0e7490", soft: "#cffafe", badge_bn: "Listening" },
  "en5-u10": { icon: Wind, accent: "#be185d", soft: "#fce7f3", badge_bn: "Poem" },
  "en5-u11": { icon: MessageSquare, accent: "#c0352b", soft: "#fcebe7", badge_bn: "Request" },
  "en5-u12": { icon: Utensils, accent: "#a8690a", soft: "#fef3c7", badge_bn: "Healthy Food" },
  "en5-u13": { icon: Clock, accent: "#4338ca", soft: "#e0e7ff", badge_bn: "Family Time" },
  "en5-u14": { icon: Accessibility, accent: "#9333ea", soft: "#f3e8ff", badge_bn: "Inclusion" },
  "en5-u15": { icon: Music, accent: "#db2777", soft: "#fce7f3", badge_bn: "Poem" },
  "en5-u16": { icon: TreeDeciduous, accent: "#15803d", soft: "#dcfce7", badge_bn: "Giving Tree" },
  "en5-u17": { icon: CloudRain, accent: "#334155", soft: "#e2e8f0", badge_bn: "Clean Air" },
  "en5-u18": { icon: Sparkle, accent: "#b91c1c", soft: "#fee2e2", badge_bn: "Nakshi Kantha" },
  "en5-u19": { icon: Sun, accent: "#ea580c", soft: "#ffedd5", badge_bn: "Fable" },
  "en5-u20": { icon: PenTool, accent: "#0f766e", soft: "#ccfbf1", badge_bn: "Story Writing" },

  // Class 5 Islam Education (2027 — ইসলাম শিক্ষা, ৫ অধ্যায়)
  "is5-ch01": { icon: Sparkles, accent: "#0f766e", soft: "#ccfbf1", badge_bn: "আকাইদ ও ইবাদত" },
  "is5-ch02": { icon: ScrollText, accent: "#b45309", soft: "#fef3c7", badge_bn: "নবি ও সাহাবিগণ" },
  "is5-ch03": { icon: HeartHandshake, accent: "#047857", soft: "#d1fae5", badge_bn: "নৈতিক গুণাবলি" },
  "is5-ch04": { icon: Globe2, accent: "#0369a1", soft: "#e0f2fe", badge_bn: "ধর্মীয় সম্প্রীতি" },
  "is5-ch05": { icon: Sprout, accent: "#15803d", soft: "#dcfce7", badge_bn: "জীবজগৎ ও প্রকৃতি" },
};

export const SUBJECT_ICON_MAP: Record<string, ChapterVisualMeta> = {
  "বিজ্ঞান": { icon: FlaskConical, accent: "#0f7a6c", soft: "#e5f4ec", badge_bn: "বিজ্ঞান" },
  "জীববিজ্ঞান": { icon: Microscope, accent: "#a8124a", soft: "#fdedf2", badge_bn: "জীববিজ্ঞান" },
  "বাংলা": { icon: BookOpen, accent: "#b45309", soft: "#fef3c7", badge_bn: "বাংলা" },
  "গণিত": { icon: Calculator, accent: "#c2410c", soft: "#ffedd5", badge_bn: "গণিত" },
  "English": { icon: Languages, accent: "#0369a1", soft: "#e0f2fe", badge_bn: "English" },
  "বাংলাদেশ ও বিশ্বপরিচয়": { icon: Landmark, accent: "#6d28d9", soft: "#ede9fe", badge_bn: "বাওবি" },
  "সমাজ": { icon: MapPin, accent: "#6d28d9", soft: "#ede9fe", badge_bn: "বাওবি" },
  "পদার্থবিজ্ঞান": { icon: Atom, accent: "#1f4f9c", soft: "#dbeafe", badge_bn: "পদার্থবিজ্ঞান" },
  "ইসলাম শিক্ষা": { icon: Sparkles, accent: "#0f766e", soft: "#ccfbf1", badge_bn: "ইসলাম শিক্ষা" },
};

export function getChapterMeta(chapterId: string, subjectBn: string, chapterNumber?: number): ChapterVisualMeta {
  const exact = CHAPTER_ICON_MAP[chapterId];
  if (exact) return exact;
  const fallbackPalette: ChapterVisualMeta[] = [
    { icon: BookOpen, accent: "#1f4f9c", soft: "#dbeafe", badge_bn: subjectBn },
    { icon: FlaskConical, accent: "#0f7a6c", soft: "#e5f4ec", badge_bn: subjectBn },
    { icon: Atom, accent: "#c0352b", soft: "#fcebe7", badge_bn: subjectBn },
    { icon: Globe2, accent: "#0369a1", soft: "#e0f2fe", badge_bn: subjectBn },
    { icon: Cpu, accent: "#6d28d9", soft: "#ede9fe", badge_bn: subjectBn },
    { icon: Leaf, accent: "#15803d", soft: "#dcfce7", badge_bn: subjectBn },
  ];
  const subj = SUBJECT_ICON_MAP[subjectBn];
  if (subj && !chapterNumber) return subj;
  if (typeof chapterNumber === "number" && chapterNumber > 0) {
    return fallbackPalette[(chapterNumber - 1) % fallbackPalette.length]!;
  }
  return subj ?? fallbackPalette[0]!;
}

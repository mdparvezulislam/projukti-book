import 'package:flutter/material.dart';

class ChapterVisualMeta {
  final IconData icon;
  final Color accent;
  final Color soft;
  final String badgeBn;

  const ChapterVisualMeta({
    required this.icon,
    required this.accent,
    required this.soft,
    required this.badgeBn,
  });
}

/// Unique, topic-matched icon & accent color for every Class 5 Science chapter (1–13)
/// and every subject — zero duplicate icons across chapters!
const Map<String, ChapterVisualMeta> chapterIconMap = {
  'sci5-2026-ch01': ChapterVisualMeta(
    icon: Icons.eco_rounded,
    accent: Color(0xFF15803D),
    soft: Color(0xFFDCFCE7),
    badgeBn: 'আবাসস্থল',
  ),
  'sci5-2026-ch02': ChapterVisualMeta(
    icon: Icons.account_tree_rounded,
    accent: Color(0xFF0F7A6C),
    soft: Color(0xFFE5F4EC),
    badgeBn: 'খাদ্যজাল',
  ),
  'sci5-2026-ch03': ChapterVisualMeta(
    icon: Icons.restaurant_rounded,
    accent: Color(0xFFC0352B),
    soft: Color(0xFFFCEBE7),
    badgeBn: 'খাদ্য ও পুষ্টি',
  ),
  'sci5-2026-ch04': ChapterVisualMeta(
    icon: Icons.favorite_rounded,
    accent: Color(0xFFBE185D),
    soft: Color(0xFFFCE7F3),
    badgeBn: 'বয়ঃসন্ধি',
  ),
  'sci5-2026-ch05': ChapterVisualMeta(
    icon: Icons.science_rounded,
    accent: Color(0xFF1F4F9C),
    soft: Color(0xFFDBEAFE),
    badgeBn: 'অণু ও পরমাণু',
  ),
  'sci5-2026-ch06': ChapterVisualMeta(
    icon: Icons.bolt_rounded,
    accent: Color(0xFFB45309),
    soft: Color(0xFFFEF3C7),
    badgeBn: 'শক্তি',
  ),
  'sci5-2026-ch07': ChapterVisualMeta(
    icon: Icons.balance_rounded,
    accent: Color(0xFF4338CA),
    soft: Color(0xFFE0E7FF),
    badgeBn: 'বল ও যন্ত্র',
  ),
  'sci5-2026-ch08': ChapterVisualMeta(
    icon: Icons.terrain_rounded,
    accent: Color(0xFF78350F),
    soft: Color(0xFFF5E9DC),
    badgeBn: 'ভূমিরূপ',
  ),
  'sci5-2026-ch09': ChapterVisualMeta(
    icon: Icons.recycling_rounded,
    accent: Color(0xFF047857),
    soft: Color(0xFFD1FAE5),
    badgeBn: 'সংরক্ষণ',
  ),
  'sci5-2026-ch10': ChapterVisualMeta(
    icon: Icons.public_rounded,
    accent: Color(0xFF0369A1),
    soft: Color(0xFFE0F2FE),
    badgeBn: 'পৃথিবীর গতি',
  ),
  'sci5-2026-ch11': ChapterVisualMeta(
    icon: Icons.thunderstorm_rounded,
    accent: Color(0xFF334155),
    soft: Color(0xFFE2E8F0),
    badgeBn: 'জলবায়ু',
  ),
  'sci5-2026-ch12': ChapterVisualMeta(
    icon: Icons.memory_rounded,
    accent: Color(0xFF6D28D9),
    soft: Color(0xFFEDE9FE),
    badgeBn: 'প্রযুক্তি',
  ),
  'sci5-2026-ch13': ChapterVisualMeta(
    icon: Icons.wifi_rounded,
    accent: Color(0xFF0E7490),
    soft: Color(0xFFCFFAFE),
    badgeBn: 'ICT ও কোডিং',
  ),
  // Class 5 Bangla (2027 — আমার বাংলা বই)
  'bn5-2026-ch01': ChapterVisualMeta(icon: Icons.flag_rounded, accent: Color(0xFF0F7A6C), soft: Color(0xFFE5F4EC), badgeBn: 'বৈচিত্র্য'),
  'bn5-2026-ch02': ChapterVisualMeta(icon: Icons.shield_rounded, accent: Color(0xFF78350F), soft: Color(0xFFF5E9DC), badgeBn: 'বাঁশের কেল্লা'),
  'bn5-2026-ch03': ChapterVisualMeta(icon: Icons.sailing_rounded, accent: Color(0xFF0369A1), soft: Color(0xFFE0F2FE), badgeBn: 'নৌকাযাত্রা'),
  'bn5-2026-ch04': ChapterVisualMeta(icon: Icons.mail_rounded, accent: Color(0xFF1F4F9C), soft: Color(0xFFDBEAFE), badgeBn: 'পত্রলিখন'),
  'bn5-2026-ch05': ChapterVisualMeta(icon: Icons.sentiment_satisfied_alt_rounded, accent: Color(0xFFA8690A), soft: Color(0xFFFEF3C7), badgeBn: 'হাস্যরস'),
  'bn5-2026-ch06': ChapterVisualMeta(icon: Icons.volunteer_activism_rounded, accent: Color(0xFFBE185D), soft: Color(0xFFFCE7F3), badgeBn: 'লোকগল্প'),
  'bn5-2026-ch07': ChapterVisualMeta(icon: Icons.air_rounded, accent: Color(0xFF334155), soft: Color(0xFFE2E8F0), badgeBn: 'ঘূর্ণিঝড়'),
  'bn5-2026-ch08': ChapterVisualMeta(icon: Icons.pets_rounded, accent: Color(0xFFC2410C), soft: Color(0xFFFFEDD5), badgeBn: 'সুন্দরবন'),
  'bn5-2026-ch09': ChapterVisualMeta(icon: Icons.cruelty_free_rounded, accent: Color(0xFF9333EA), soft: Color(0xFFF3E8FF), badgeBn: 'পশুপাখি'),
  'bn5-2026-ch10': ChapterVisualMeta(icon: Icons.park_rounded, accent: Color(0xFF15803D), soft: Color(0xFFDCFCE7), badgeBn: 'রাখাল'),
  'bn5-2026-ch11': ChapterVisualMeta(icon: Icons.palette_rounded, accent: Color(0xFFB45309), soft: Color(0xFFFEF3C7), badgeBn: 'কুটির শিল্প'),
  'bn5-2026-ch12': ChapterVisualMeta(icon: Icons.track_changes_rounded, accent: Color(0xFF4338CA), soft: Color(0xFFE0E7FF), badgeBn: 'সাধনা'),
  'bn5-2026-ch13': ChapterVisualMeta(icon: Icons.flutter_dash_rounded, accent: Color(0xFF0E7490), soft: Color(0xFFCFFAFE), badgeBn: 'স্বাধীনতা'),
  'bn5-2026-ch14': ChapterVisualMeta(icon: Icons.theater_comedy_rounded, accent: Color(0xFFDB2777), soft: Color(0xFFFCE7F3), badgeBn: 'নাটিকা'),
  'bn5-2026-ch15': ChapterVisualMeta(icon: Icons.explore_rounded, accent: Color(0xFF1D4ED8), soft: Color(0xFFDBEAFE), badgeBn: 'সংকল্প'),
  'bn5-2026-ch16': ChapterVisualMeta(icon: Icons.local_fire_department_rounded, accent: Color(0xFFC0352B), soft: Color(0xFFFCEBE7), badgeBn: 'বুদ্ধিজীবী'),
  'bn5-2026-ch17': ChapterVisualMeta(icon: Icons.hourglass_bottom_rounded, accent: Color(0xFF92400E), soft: Color(0xFFFEF3C7), badgeBn: 'প্রত্নতত্ত্ব'),
  'bn5-2026-ch18': ChapterVisualMeta(icon: Icons.waves_rounded, accent: Color(0xFF0284C7), soft: Color(0xFFE0F2FE), badgeBn: 'নদীকাব্য'),
  'bn5-2026-ch19': ChapterVisualMeta(icon: Icons.auto_awesome_rounded, accent: Color(0xFF6D28D9), soft: Color(0xFFEDE9FE), badgeBn: 'ভাষার খেলা'),
  'bn5-2026-ch20': ChapterVisualMeta(icon: Icons.school_rounded, accent: Color(0xFF047857), soft: Color(0xFFD1FAE5), badgeBn: 'গুরুমর্যাদা'),
  'bn5-2026-ch21': ChapterVisualMeta(icon: Icons.history_edu_rounded, accent: Color(0xFF0F766E), soft: Color(0xFFCCFBF1), badgeBn: 'ভাষণ'),
  'bn5-2026-ch22': ChapterVisualMeta(icon: Icons.military_tech_rounded, accent: Color(0xFFB91C1C), soft: Color(0xFFFEE2E2), badgeBn: 'বীর শহিদ'),
  'bn5-2026-ch23': ChapterVisualMeta(icon: Icons.campaign_rounded, accent: Color(0xFFEA580C), soft: Color(0xFFFFEDD5), badgeBn: 'পোস্টার'),
  // Class 5 BGS (2027 — বাংলাদেশ ও বিশ্বপরিচয়, ১৬ অধ্যায়)
  'bgs5-ch01': ChapterVisualMeta(icon: Icons.thunderstorm_rounded, accent: Color(0xFF0369A1), soft: Color(0xFFE0F2FE), badgeBn: 'জলবায়ু'),
  'bgs5-ch02': ChapterVisualMeta(icon: Icons.diversity_1_rounded, accent: Color(0xFFBE185D), soft: Color(0xFFFCE7F3), badgeBn: 'আমরা মানুষ'),
  'bgs5-ch03': ChapterVisualMeta(icon: Icons.groups_rounded, accent: Color(0xFF0F7A6C), soft: Color(0xFFE5F4EC), badgeBn: 'ক্ষুদ্র নৃ-গোষ্ঠী'),
  'bgs5-ch04': ChapterVisualMeta(icon: Icons.workspace_premium_rounded, accent: Color(0xFFB45309), soft: Color(0xFFFEF3C7), badgeBn: 'বরণীয় নেতা'),
  'bgs5-ch05': ChapterVisualMeta(icon: Icons.local_fire_department_rounded, accent: Color(0xFFC0352B), soft: Color(0xFFFCEBE7), badgeBn: 'মুক্তিযুদ্ধ'),
  'bgs5-ch06': ChapterVisualMeta(icon: Icons.castle_rounded, accent: Color(0xFF78350F), soft: Color(0xFFF5E9DC), badgeBn: 'ঐতিহাসিক স্থান'),
  'bgs5-ch07': ChapterVisualMeta(icon: Icons.public_rounded, accent: Color(0xFF6D28D9), soft: Color(0xFFEDE9FE), badgeBn: 'দক্ষিণ এশিয়া'),
  'bgs5-ch08': ChapterVisualMeta(icon: Icons.apartment_rounded, accent: Color(0xFF1F4F9C), soft: Color(0xFFDBEAFE), badgeBn: 'আন্তর্জাতিক সংস্থা'),
  'bgs5-ch09': ChapterVisualMeta(icon: Icons.balance_rounded, accent: Color(0xFF047857), soft: Color(0xFFD1FAE5), badgeBn: 'অধিকার ও কর্তব্য'),
  'bgs5-ch10': ChapterVisualMeta(icon: Icons.volunteer_activism_rounded, accent: Color(0xFFDB2777), soft: Color(0xFFFCE7F3), badgeBn: 'নৈতিক আচরণ'),
  'bgs5-ch11': ChapterVisualMeta(icon: Icons.map_rounded, accent: Color(0xFF0E7490), soft: Color(0xFFCFFAFE), badgeBn: 'যোগাযোগ মানচিত্র'),
  'bgs5-ch12': ChapterVisualMeta(icon: Icons.forest_rounded, accent: Color(0xFF15803D), soft: Color(0xFFDCFCE7), badgeBn: 'বনভূমি ও পর্যটন'),
  'bgs5-ch13': ChapterVisualMeta(icon: Icons.terrain_rounded, accent: Color(0xFF92400E), soft: Color(0xFFFEF3C7), badgeBn: 'প্রাকৃতিক সম্পদ'),
  'bgs5-ch14': ChapterVisualMeta(icon: Icons.school_rounded, accent: Color(0xFF4338CA), soft: Color(0xFFE0E7FF), badgeBn: 'জনসম্পদ'),
  'bgs5-ch15': ChapterVisualMeta(icon: Icons.account_balance_wallet_rounded, accent: Color(0xFF0F766E), soft: Color(0xFFCCFBF1), badgeBn: 'বাজেট ও ব্যাংক'),
  'bgs5-ch16': ChapterVisualMeta(icon: Icons.emergency_rounded, accent: Color(0xFFB91C1C), soft: Color(0xFFFEE2E2), badgeBn: 'জরুরি পরিস্থিতি'),
  // Class 5 Math (2027 — প্রাথমিক গণিত, ১০ অধ্যায়)
  'm5-ch01': ChapterVisualMeta(icon: Icons.calculate_rounded, accent: Color(0xFFC2410C), soft: Color(0xFFFFEDD5), badgeBn: 'গুণ ও ভাগ'),
  'm5-ch02': ChapterVisualMeta(icon: Icons.functions_rounded, accent: Color(0xFF1F4F9C), soft: Color(0xFFDBEAFE), badgeBn: 'গাণিতিক বাক্য'),
  'm5-ch03': ChapterVisualMeta(icon: Icons.tag_rounded, accent: Color(0xFF0F7A6C), soft: Color(0xFFE5F4EC), badgeBn: 'ল.সা.গু/গ.সা.গু'),
  'm5-ch04': ChapterVisualMeta(icon: Icons.pie_chart_rounded, accent: Color(0xFFBE185D), soft: Color(0xFFFCE7F3), badgeBn: 'সাধারণ ভগ্নাংশ'),
  'm5-ch05': ChapterVisualMeta(icon: Icons.pin_rounded, accent: Color(0xFF6D28D9), soft: Color(0xFFEDE9FE), badgeBn: 'দশমিক ভগ্নাংশ'),
  'm5-ch06': ChapterVisualMeta(icon: Icons.percent_rounded, accent: Color(0xFFC0352B), soft: Color(0xFFFCEBE7), badgeBn: 'শতকরা'),
  'm5-ch07': ChapterVisualMeta(icon: Icons.bar_chart_rounded, accent: Color(0xFF0369A1), soft: Color(0xFFE0F2FE), badgeBn: 'গড়'),
  'm5-ch08': ChapterVisualMeta(icon: Icons.straighten_rounded, accent: Color(0xFFB45309), soft: Color(0xFFFEF3C7), badgeBn: 'পরিমাপ'),
  'm5-ch09': ChapterVisualMeta(icon: Icons.category_rounded, accent: Color(0xFF047857), soft: Color(0xFFD1FAE5), badgeBn: 'জ্যামিতি'),
  'm5-ch10': ChapterVisualMeta(icon: Icons.donut_large_rounded, accent: Color(0xFF4338CA), soft: Color(0xFFE0E7FF), badgeBn: 'উপাত্ত বিন্যস্ত'),
  // Class 5 English For Today (2027 — ২০টি ইউনিট, Bilingual)
  'en5-u01': ChapterVisualMeta(icon: Icons.local_library_rounded, accent: Color(0xFF0F7A6C), soft: Color(0xFFE5F4EC), badgeBn: 'Library'),
  'en5-u02': ChapterVisualMeta(icon: Icons.yard_rounded, accent: Color(0xFF15803D), soft: Color(0xFFDCFCE7), badgeBn: 'Garden'),
  'en5-u03': ChapterVisualMeta(icon: Icons.volume_off_rounded, accent: Color(0xFF1F4F9C), soft: Color(0xFFDBEAFE), badgeBn: 'Politeness'),
  'en5-u04': ChapterVisualMeta(icon: Icons.location_on_rounded, accent: Color(0xFFB45309), soft: Color(0xFFFEF3C7), badgeBn: 'Home District'),
  'en5-u05': ChapterVisualMeta(icon: Icons.groups_rounded, accent: Color(0xFF6D28D9), soft: Color(0xFFEDE9FE), badgeBn: 'Council'),
  'en5-u06': ChapterVisualMeta(icon: Icons.send_rounded, accent: Color(0xFF0369A1), soft: Color(0xFFE0F2FE), badgeBn: 'Email'),
  'en5-u07': ChapterVisualMeta(icon: Icons.park_rounded, accent: Color(0xFF047857), soft: Color(0xFFD1FAE5), badgeBn: 'Sundarbans'),
  'en5-u08': ChapterVisualMeta(icon: Icons.explore_rounded, accent: Color(0xFFC2410C), soft: Color(0xFFFFEDD5), badgeBn: 'Field Trip'),
  'en5-u09': ChapterVisualMeta(icon: Icons.headphones_rounded, accent: Color(0xFF0E7490), soft: Color(0xFFCFFAFE), badgeBn: 'Listening'),
  'en5-u10': ChapterVisualMeta(icon: Icons.air_rounded, accent: Color(0xFFBE185D), soft: Color(0xFFFCE7F3), badgeBn: 'Poem'),
  'en5-u11': ChapterVisualMeta(icon: Icons.chat_bubble_rounded, accent: Color(0xFFC0352B), soft: Color(0xFFFCEBE7), badgeBn: 'Request'),
  'en5-u12': ChapterVisualMeta(icon: Icons.restaurant_rounded, accent: Color(0xFFA8690A), soft: Color(0xFFFEF3C7), badgeBn: 'Healthy Food'),
  'en5-u13': ChapterVisualMeta(icon: Icons.schedule_rounded, accent: Color(0xFF4338CA), soft: Color(0xFFE0E7FF), badgeBn: 'Family Time'),
  'en5-u14': ChapterVisualMeta(icon: Icons.accessible_rounded, accent: Color(0xFF9333EA), soft: Color(0xFFF3E8FF), badgeBn: 'Inclusion'),
  'en5-u15': ChapterVisualMeta(icon: Icons.music_note_rounded, accent: Color(0xFFDB2777), soft: Color(0xFFFCE7F3), badgeBn: 'Poem'),
  'en5-u16': ChapterVisualMeta(icon: Icons.nature_rounded, accent: Color(0xFF15803D), soft: Color(0xFFDCFCE7), badgeBn: 'Giving Tree'),
  'en5-u17': ChapterVisualMeta(icon: Icons.cloud_rounded, accent: Color(0xFF334155), soft: Color(0xFFE2E8F0), badgeBn: 'Clean Air'),
  'en5-u18': ChapterVisualMeta(icon: Icons.auto_awesome_rounded, accent: Color(0xFFB91C1C), soft: Color(0xFFFEE2E2), badgeBn: 'Nakshi Kantha'),
  'en5-u19': ChapterVisualMeta(icon: Icons.wb_sunny_rounded, accent: Color(0xFFEA580C), soft: Color(0xFFFFEDD5), badgeBn: 'Fable'),
  'en5-u20': ChapterVisualMeta(icon: Icons.edit_rounded, accent: Color(0xFF0F766E), soft: Color(0xFFCCFBF1), badgeBn: 'Story Writing'),
};

ChapterVisualMeta getChapterVisualMeta(String chapterId, int chapterNumber) {
  final exact = chapterIconMap[chapterId];
  if (exact != null) return exact;
  const fallback = [
    ChapterVisualMeta(icon: Icons.menu_book_rounded, accent: Color(0xFF1F4F9C), soft: Color(0xFFDBEAFE), badgeBn: 'পাঠ'),
    ChapterVisualMeta(icon: Icons.science_rounded, accent: Color(0xFF0F7A6C), soft: Color(0xFFE5F4EC), badgeBn: 'পাঠ'),
    ChapterVisualMeta(icon: Icons.auto_stories_rounded, accent: Color(0xFFC0352B), soft: Color(0xFFFCEBE7), badgeBn: 'পাঠ'),
    ChapterVisualMeta(icon: Icons.public_rounded, accent: Color(0xFF0369A1), soft: Color(0xFFE0F2FE), badgeBn: 'পাঠ'),
  ];
  return fallback[(chapterNumber > 0 ? chapterNumber - 1 : 0) % fallback.length];
}

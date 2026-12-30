import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

/// Matches the warm postal-editorial textbook palette (porashona.bd):
/// cream paper (#FBF6EA), ivory card (#FFFDF7), navy ink (#1D2A44),
/// vermilion red (#C0352B), royal blue (#1F4F9C), heritage teal (#0F7A6C), amber (#A8690A).
class AppTheme {
  static const Color paper = Color(0xFFFBF6EA);
  static const Color card = Color(0xFFFFFDF7);
  static const Color wash = Color(0xFFF3ECD9);
  static const Color line = Color(0xFFCDBF9F);
  static const Color lineSoft = Color(0xFFE6DCC3);
  static const Color ink = Color(0xFF1D2A44);
  static const Color ink2 = Color(0xFF47546E);
  static const Color red = Color(0xFFC0352B);
  static const Color blue = Color(0xFF1F4F9C);
  static const Color tealPrimary = Color(0xFF0F7A6C);
  static const Color tealSoft = Color(0xFFE5F4EC);
  static const Color tealPale = Color(0xFFE9F3EF);
  static const Color amber = Color(0xFFA8690A);
  static const Color amberBg = Color(0xFFFBF0D8);
  static const Color ok = Color(0xFF17694A);
  static const Color no = Color(0xFF9C2A21);

  static const Color surfaceDark = Color(0xFF0C1421);
  static const Color cardDark = Color(0xFF142033);
  static const Color inkDark = Color(0xFFF4EFE3);

  static ThemeData light() {
    final base = ThemeData(
      useMaterial3: true,
      brightness: Brightness.light,
      colorScheme: ColorScheme.fromSeed(
        seedColor: ink,
        primary: ink,
        secondary: red,
        surface: card,
      ),
      scaffoldBackgroundColor: paper,
    );
    return base.copyWith(
      textTheme: GoogleFonts.notoSansBengaliTextTheme(base.textTheme).apply(
        bodyColor: ink,
        displayColor: ink,
      ),
      appBarTheme: const AppBarTheme(
        backgroundColor: ink,
        foregroundColor: Color(0xFFF6EFE0),
        elevation: 0,
        scrolledUnderElevation: 0,
      ),
      cardTheme: CardThemeData(
        color: card,
        elevation: 0,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
          side: const BorderSide(color: line),
        ),
      ),
    );
  }

  static ThemeData dark() {
    final base = ThemeData(
      useMaterial3: true,
      brightness: Brightness.dark,
      colorScheme: ColorScheme.fromSeed(
        seedColor: const Color(0xFF5EEAD4),
        brightness: Brightness.dark,
        primary: const Color(0xFF5EEAD4),
        secondary: const Color(0xFFF87171),
        surface: cardDark,
      ),
      scaffoldBackgroundColor: surfaceDark,
    );
    return base.copyWith(
      textTheme: GoogleFonts.notoSansBengaliTextTheme(base.textTheme).apply(
        bodyColor: inkDark,
        displayColor: inkDark,
      ),
      appBarTheme: const AppBarTheme(
        backgroundColor: Color(0xFF0A111C),
        foregroundColor: inkDark,
        elevation: 0,
      ),
      cardTheme: CardThemeData(
        color: cardDark,
        elevation: 0,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
          side: const BorderSide(color: Color(0xFF2D405D)),
        ),
      ),
    );
  }
}

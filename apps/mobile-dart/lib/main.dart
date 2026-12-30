import 'package:flutter/material.dart';
import 'data/pack_repository.dart';
import 'screens/library_screen.dart';
import 'theme/app_theme.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  runApp(const ProjuktiBookApp());
}

class ProjuktiBookApp extends StatefulWidget {
  const ProjuktiBookApp({super.key});

  @override
  State<ProjuktiBookApp> createState() => _ProjuktiBookAppState();
}

class _ProjuktiBookAppState extends State<ProjuktiBookApp> {
  final PackRepository _repository = PackRepository();
  bool _isDark = false;

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'প্রযুক্তি বুক',
      debugShowCheckedModeBanner: false,
      theme: AppTheme.light(),
      darkTheme: AppTheme.dark(),
      themeMode: _isDark ? ThemeMode.dark : ThemeMode.light,
      home: LibraryScreen(
        repository: _repository,
        isDark: _isDark,
        onToggleTheme: () => setState(() => _isDark = !_isDark),
      ),
    );
  }
}

import 'package:flutter/material.dart';
import '../data/chapter_icons.dart';
import '../data/pack_repository.dart';
import '../models/book_models.dart';
import '../theme/app_theme.dart';
import 'chapter_guide_screen.dart';

class LibraryScreen extends StatefulWidget {
  final PackRepository repository;
  final VoidCallback onToggleTheme;
  final bool isDark;

  const LibraryScreen({
    super.key,
    required this.repository,
    required this.onToggleTheme,
    required this.isDark,
  });

  @override
  State<LibraryScreen> createState() => _LibraryScreenState();
}

class _LibraryScreenState extends State<LibraryScreen> {
  late final Future<List<BookManifest>> _manifestsFuture;

  @override
  void initState() {
    super.initState();
    _manifestsFuture = widget.repository.loadBundledManifests();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text(
          'প্রযুক্তি বুক',
          style: TextStyle(fontWeight: FontWeight.w700),
        ),
        actions: [
          IconButton(
            tooltip: 'Cloudflare থেকে আপডেট সিঙ্ক',
            onPressed: () async {
              final messenger = ScaffoldMessenger.of(context);
              if (!widget.repository.syncService.isConfigured) {
                messenger.showSnackBar(
                  const SnackBar(
                    content: Text('অফলাইন প্যাক চালু আছে — সিঙ্ক সার্ভার যুক্ত হলে অটো আপডেট হবে।'),
                  ),
                );
                return;
              }
              try {
                final count = await widget.repository.syncService
                    .syncBookFromCloudflare('nctb-science-5-2026');
                messenger.showSnackBar(
                  SnackBar(
                    content: Text(
                      count > 0
                          ? '$countটি অধ্যায় অফলাইনে আপডেট হয়েছে!'
                          : 'সব অধ্যায় আগে থেকেই সর্বশেষ সংস্করণে আছে।',
                    ),
                  ),
                );
              } catch (e) {
                messenger.showSnackBar(
                  SnackBar(content: Text('সিঙ্ক ব্যর্থ (অফলাইন মোড চালু): $e')),
                );
              }
            },
            icon: const Icon(Icons.sync_rounded),
          ),
          IconButton(
            tooltip: widget.isDark ? 'লাইট মোড' : 'ডার্ক মোড',
            onPressed: widget.onToggleTheme,
            icon: Icon(widget.isDark ? Icons.light_mode : Icons.dark_mode),
          ),
        ],
      ),
      body: FutureBuilder<List<BookManifest>>(
        future: _manifestsFuture,
        builder: (context, snapshot) {
          if (snapshot.connectionState == ConnectionState.waiting) {
            return const Center(child: CircularProgressIndicator());
          }
          if (snapshot.hasError) {
            return Center(
              child: Padding(
                padding: const EdgeInsets.all(24),
                child: Text('প্যাক লোড করতে সমস্যা হয়েছে: ${snapshot.error}'),
              ),
            );
          }
          final books = snapshot.data ?? const [];
          return ListView.separated(
            padding: const EdgeInsets.all(16),
            itemCount: books.length,
            separatorBuilder: (_, __) => const SizedBox(height: 16),
            itemBuilder: (context, index) {
              final book = books[index];
              return Card(
                child: Padding(
                  padding: const EdgeInsets.all(16),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        children: [
                          Container(
                            padding: const EdgeInsets.symmetric(
                                horizontal: 10, vertical: 4),
                            decoration: BoxDecoration(
                              color: AppTheme.tealSoft,
                              borderRadius: BorderRadius.circular(999),
                            ),
                            child: Text(
                              '${book.classLabelBn} • ${book.editionYear}',
                              style: const TextStyle(
                                color: AppTheme.tealPrimary,
                                fontSize: 12,
                                fontWeight: FontWeight.w700,
                              ),
                            ),
                          ),
                          const Spacer(),
                          const Icon(Icons.offline_pin,
                              color: AppTheme.tealPrimary, size: 18),
                          const SizedBox(width: 4),
                          const Text(
                            'অফলাইন রেডি',
                            style: TextStyle(
                                fontSize: 11, fontWeight: FontWeight.w600),
                          ),
                        ],
                      ),
                      const SizedBox(height: 10),
                      Text(
                        book.titleBn,
                        style: const TextStyle(
                          fontSize: 20,
                          fontWeight: FontWeight.w700,
                        ),
                      ),
                      const SizedBox(height: 6),
                      Text(
                        '${book.stats.chapterCount}টি অধ্যায় • ${book.stats.totalConcepts}টি ধারণা • ${book.stats.totalMcqs}টি MCQ • ${book.stats.totalCqs}টি সৃজনশীল',
                        style: TextStyle(
                          fontSize: 13,
                          color: Theme.of(context).colorScheme.onSurfaceVariant,
                        ),
                      ),
                      const SizedBox(height: 14),
                      const Divider(height: 1),
                      const SizedBox(height: 8),
                      ...book.chapters.map(
                        (ch) => ListTile(
                          contentPadding: EdgeInsets.zero,
                          dense: true,
                          leading: CircleAvatar(
                            radius: 17,
                            backgroundColor:
                                getChapterVisualMeta(ch.chapterId, ch.chapterNumber)
                                    .soft,
                            child: Icon(
                              getChapterVisualMeta(ch.chapterId, ch.chapterNumber)
                                  .icon,
                              color: getChapterVisualMeta(
                                      ch.chapterId, ch.chapterNumber)
                                  .accent,
                              size: 18,
                            ),
                          ),
                          title: Text(
                            ch.titleBn,
                            style: const TextStyle(fontWeight: FontWeight.w600),
                          ),
                          subtitle: Text(
                            'অধ্যায় ${ch.chapterNumber} • ${ch.conceptCount} ধারণা • ${ch.mcqCount} MCQ',
                            style: const TextStyle(fontSize: 12),
                          ),
                          trailing: const Icon(Icons.chevron_right),
                          onTap: () => Navigator.of(context).push(
                            MaterialPageRoute(
                              builder: (_) => ChapterGuideScreen(
                                repository: widget.repository,
                                bookId: book.bookId,
                                entry: ch,
                              ),
                            ),
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
              );
            },
          );
        },
      ),
    );
  }
}

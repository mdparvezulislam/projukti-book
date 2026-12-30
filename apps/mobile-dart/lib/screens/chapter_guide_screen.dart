import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';
import '../data/pack_repository.dart';
import '../models/book_models.dart';
import '../theme/app_theme.dart';

class ChapterGuideScreen extends StatefulWidget {
  final PackRepository repository;
  final String bookId;
  final BookChapterEntry entry;

  const ChapterGuideScreen({
    super.key,
    required this.repository,
    required this.bookId,
    required this.entry,
  });

  @override
  State<ChapterGuideScreen> createState() => _ChapterGuideScreenState();
}

class _ChapterGuideScreenState extends State<ChapterGuideScreen> {
  static const List<String> _bnLabels = ['ক', 'খ', 'গ', 'ঘ'];
  late final Future<ChapterBundle> _chapterFuture;
  final Map<String, int> _mcqAnswers = {};
  final Set<String> _expandedConcepts = {};
  Set<String> _mastered = {};
  bool _expandAllConcepts = false;

  @override
  void initState() {
    super.initState();
    _chapterFuture = widget.repository.loadChapter(widget.bookId, widget.entry);
    _loadMastered();
  }

  Future<void> _loadMastered() async {
    final prefs = await SharedPreferences.getInstance();
    final saved = prefs.getStringList('mastered_${widget.entry.chapterId}');
    if (saved != null && mounted) {
      setState(() => _mastered = saved.toSet());
    }
  }

  Future<void> _toggleMastered(String key) async {
    setState(() {
      if (_mastered.contains(key)) {
        _mastered.remove(key);
      } else {
        _mastered.add(key);
      }
    });
    final prefs = await SharedPreferences.getInstance();
    await prefs.setStringList(
        'mastered_${widget.entry.chapterId}', _mastered.toList());
  }

  @override
  Widget build(BuildContext context) {
    return DefaultTabController(
      length: 4,
      child: Scaffold(
        appBar: AppBar(
          title: Text(
            'পাঠ ${widget.entry.chapterNumber}: ${widget.entry.titleBn}',
            style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700),
          ),
          bottom: const TabBar(
            isScrollable: true,
            labelColor: AppTheme.tealPrimary,
            indicatorColor: AppTheme.tealPrimary,
            tabs: [
              Tab(text: 'মূল ধারণা'),
              Tab(text: 'MCQ কুইজ'),
              Tab(text: 'বড় ও সৃজনশীল'),
              Tab(text: 'শব্দার্থ'),
            ],
          ),
        ),
        body: FutureBuilder<ChapterBundle>(
          future: _chapterFuture,
          builder: (context, snapshot) {
            if (snapshot.connectionState == ConnectionState.waiting) {
              return const Center(child: CircularProgressIndicator());
            }
            if (snapshot.hasError) {
              return Center(child: Text('ত্রুটি: ${snapshot.error}'));
            }
            final ch = snapshot.data!;
            return TabBarView(
              children: [
                _buildConceptsTab(ch),
                _buildMcqTab(ch),
                _buildQaTab(ch),
                _buildVocabTab(ch),
              ],
            );
          },
        ),
      ),
    );
  }

  Widget _buildConceptsTab(ChapterBundle ch) {
    return ListView(
      padding: const EdgeInsets.all(14),
      children: [
        Align(
          alignment: Alignment.centerRight,
          child: OutlinedButton(
            onPressed: () =>
                setState(() => _expandAllConcepts = !_expandAllConcepts),
            child: Text(
                _expandAllConcepts ? 'সংক্ষিপ্ত ভিউ' : 'সব বিস্তারিত খোলো'),
          ),
        ),
        ...ch.summarySections.asMap().entries.expand((secEntry) {
          final si = secEntry.key;
          final sec = secEntry.value;
          return [
            Padding(
              padding: const EdgeInsets.only(top: 12, bottom: 8),
              child: Text(
                sec.headingBn,
                style: const TextStyle(
                  color: AppTheme.tealPrimary,
                  fontSize: 16,
                  fontWeight: FontWeight.w700,
                ),
              ),
            ),
            ...sec.pointsBn.asMap().entries.map((ptEntry) {
              final pi = ptEntry.key;
              final pt = ptEntry.value;
              final key = '${ch.chapterId}:$si:$pi';
              final done = _mastered.contains(key);
              final colon = pt.indexOf(':');
              final hasHead = colon > 0 && colon <= 42;
              final head = hasHead ? pt.substring(0, colon).trim() : null;
              final body = hasHead ? pt.substring(colon + 1).trim() : pt;
              final isLong = body.length > 125;
              final isOpen =
                  _expandAllConcepts || _expandedConcepts.contains(key);
              final shown = isLong && !isOpen
                  ? '${body.substring(0, 118).trim()}...'
                  : body;

              return Card(
                margin: const EdgeInsets.only(bottom: 10),
                color: done ? AppTheme.tealPale : null,
                child: Padding(
                  padding: const EdgeInsets.all(14),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        children: [
                          Container(
                            padding: const EdgeInsets.symmetric(
                                horizontal: 7, vertical: 2),
                            decoration: BoxDecoration(
                              color: AppTheme.tealSoft,
                              borderRadius: BorderRadius.circular(6),
                            ),
                            child: Text(
                              '${pi + 1}'.padLeft(2, '0'),
                              style: const TextStyle(
                                color: AppTheme.tealPrimary,
                                fontSize: 11,
                                fontWeight: FontWeight.w700,
                              ),
                            ),
                          ),
                          const SizedBox(width: 8),
                          if (head != null)
                            Expanded(
                              child: Text(
                                head,
                                style: const TextStyle(
                                  fontWeight: FontWeight.w700,
                                  color: AppTheme.tealPrimary,
                                ),
                              ),
                            )
                          else
                            const Spacer(),
                          IconButton(
                            visualDensity: VisualDensity.compact,
                            icon: Icon(
                              done
                                  ? Icons.check_circle
                                  : Icons.check_circle_outline,
                              color: done ? Colors.green : Colors.grey,
                              size: 20,
                            ),
                            onPressed: () => _toggleMastered(key),
                          ),
                        ],
                      ),
                      const SizedBox(height: 6),
                      Text(shown, style: const TextStyle(height: 1.6)),
                      if (isLong)
                        TextButton(
                          style: TextButton.styleFrom(
                            padding: EdgeInsets.zero,
                            minimumSize: const Size(0, 28),
                          ),
                          onPressed: () => setState(() {
                            if (isOpen) {
                              _expandedConcepts.remove(key);
                            } else {
                              _expandedConcepts.add(key);
                            }
                          }),
                          child: Text(
                              isOpen ? 'সংক্ষিপ্ত করো ↑' : 'আরও পড়ো ↓'),
                        ),
                    ],
                  ),
                ),
              );
            }),
          ];
        }),
        if (ch.comparisons.isNotEmpty) ...[
          const SizedBox(height: 16),
          ...ch.comparisons.map((tbl) => Card(
                margin: const EdgeInsets.only(bottom: 12),
                child: Padding(
                  padding: const EdgeInsets.all(14),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        tbl.titleBn,
                        style: const TextStyle(
                          fontWeight: FontWeight.w700,
                          fontSize: 15,
                        ),
                      ),
                      const SizedBox(height: 8),
                      SingleChildScrollView(
                        scrollDirection: Axis.horizontal,
                        child: DataTable(
                          headingRowColor:
                              WidgetStateProperty.all(AppTheme.tealSoft),
                          columns: tbl.headers
                              .map((h) => DataColumn(
                                    label: Text(
                                      h,
                                      style: const TextStyle(
                                          fontWeight: FontWeight.w700),
                                    ),
                                  ))
                              .toList(),
                          rows: tbl.rows
                              .map((row) => DataRow(
                                    cells: row
                                        .map((c) => DataCell(Text(c)))
                                        .toList(),
                                  ))
                              .toList(),
                        ),
                      ),
                    ],
                  ),
                ),
              )),
        ],
      ],
    );
  }

  Widget _buildMcqTab(ChapterBundle ch) {
    final answered = _mcqAnswers.length;
    final correct = ch.mcqs
        .where((m) => _mcqAnswers[m.id] == m.answerIndex)
        .length;

    return ListView(
      padding: const EdgeInsets.all(14),
      children: [
        Padding(
          padding: const EdgeInsets.only(bottom: 12),
          child: Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Text(
                'উত্তর: $answered/${ch.mcqs.length} • সঠিক: $correct',
                style: const TextStyle(fontWeight: FontWeight.w700),
              ),
              if (answered > 0)
                TextButton.icon(
                  onPressed: () => setState(_mcqAnswers.clear),
                  icon: const Icon(Icons.refresh, size: 16),
                  label: const Text('রিসেট'),
                ),
            ],
          ),
        ),
        ...ch.mcqs.asMap().entries.map((entry) {
          final idx = entry.key;
          final mcq = entry.value;
          final picked = _mcqAnswers[mcq.id];
          final hasPicked = picked != null;

          return Card(
            margin: const EdgeInsets.only(bottom: 12),
            child: Padding(
              padding: const EdgeInsets.all(14),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'প্রশ্ন ${idx + 1}: ${mcq.question}',
                    style: const TextStyle(
                      fontWeight: FontWeight.w700,
                      fontSize: 15,
                      height: 1.5,
                    ),
                  ),
                  const SizedBox(height: 10),
                  ...mcq.options.asMap().entries.map((oEntry) {
                    final oIdx = oEntry.key;
                    final opt = oEntry.value;
                    final isRight = oIdx == mcq.answerIndex;
                    final isMe = picked == oIdx;

                    Color border = AppTheme.line;
                    Color bg = Colors.transparent;
                    if (hasPicked && isRight) {
                      border = Colors.green;
                      bg = Colors.green.withValues(alpha: 0.12);
                    } else if (hasPicked && isMe && !isRight) {
                      border = Colors.red;
                      bg = Colors.red.withValues(alpha: 0.1);
                    }

                    return Padding(
                      padding: const EdgeInsets.only(bottom: 8),
                      child: InkWell(
                        borderRadius: BorderRadius.circular(12),
                        onTap: () =>
                            setState(() => _mcqAnswers[mcq.id] = oIdx),
                        child: Container(
                          padding: const EdgeInsets.symmetric(
                              horizontal: 12, vertical: 10),
                          decoration: BoxDecoration(
                            color: bg,
                            borderRadius: BorderRadius.circular(12),
                            border: Border.all(color: border, width: 1.4),
                          ),
                          child: Row(
                            children: [
                              CircleAvatar(
                                radius: 13,
                                backgroundColor: hasPicked && isRight
                                    ? Colors.green
                                    : hasPicked && isMe
                                        ? Colors.red
                                        : AppTheme.tealSoft,
                                child: Text(
                                  _bnLabels[oIdx],
                                  style: TextStyle(
                                    fontSize: 12,
                                    fontWeight: FontWeight.w700,
                                    color: (hasPicked && (isRight || isMe))
                                        ? Colors.white
                                        : AppTheme.tealPrimary,
                                  ),
                                ),
                              ),
                              const SizedBox(width: 10),
                              Expanded(child: Text(opt)),
                            ],
                          ),
                        ),
                      ),
                    );
                  }),
                  if (hasPicked)
                    Container(
                      margin: const EdgeInsets.only(top: 4),
                      padding: const EdgeInsets.all(10),
                      decoration: BoxDecoration(
                        color: picked == mcq.answerIndex
                            ? Colors.green.withValues(alpha: 0.1)
                            : Colors.red.withValues(alpha: 0.08),
                        borderRadius: BorderRadius.circular(10),
                      ),
                      child: Text(
                        '${picked == mcq.answerIndex ? "✓ সঠিক! " : "✗ ভুল — সঠিক উত্তর ${_bnLabels[mcq.answerIndex]}। "}${mcq.explanationBn} (বই: পৃ. ${mcq.pdfPage})',
                        style: const TextStyle(fontSize: 13, height: 1.5),
                      ),
                    ),
                ],
              ),
            ),
          );
        }),
      ],
    );
  }

  Widget _buildQaTab(ChapterBundle ch) {
    return ListView(
      padding: const EdgeInsets.all(14),
      children: [
        if (ch.shortQuestions.isNotEmpty) ...[
          const Text(
            '১. সংক্ষিপ্ত-উত্তর প্রশ্ন (২ নম্বর)',
            style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700),
          ),
          const SizedBox(height: 8),
          ...ch.shortQuestions.map((sq) => Card(
                margin: const EdgeInsets.only(bottom: 8),
                child: ExpansionTile(
                  title: Text(
                    sq.promptBn,
                    style: const TextStyle(fontWeight: FontWeight.w600),
                  ),
                  childrenPadding:
                      const EdgeInsets.fromLTRB(16, 0, 16, 16),
                  children: [Text(sq.answerBn, style: const TextStyle(height: 1.6))],
                ),
              )),
          const SizedBox(height: 14),
        ],
        if (ch.broadQuestions.isNotEmpty) ...[
          const Text(
            '২. বর্ণনামূলক বড় প্রশ্নোত্তর (৫ নম্বর)',
            style: TextStyle(
              fontSize: 16,
              fontWeight: FontWeight.w700,
              color: AppTheme.tealPrimary,
            ),
          ),
          const SizedBox(height: 8),
          ...ch.broadQuestions.map((bq) => Card(
                margin: const EdgeInsets.only(bottom: 10),
                child: ExpansionTile(
                  title: Text(
                    bq.promptBn,
                    style: const TextStyle(fontWeight: FontWeight.w600),
                  ),
                  childrenPadding:
                      const EdgeInsets.fromLTRB(16, 0, 16, 16),
                  children: [
                    Align(
                      alignment: Alignment.centerLeft,
                      child: Text(
                        'ভূমিকা: ${bq.introBn}',
                        style: const TextStyle(
                            fontWeight: FontWeight.w600, height: 1.6),
                      ),
                    ),
                    const SizedBox(height: 8),
                    ...bq.pointsBn.asMap().entries.map((e) => Padding(
                          padding: const EdgeInsets.only(bottom: 6),
                          child: Align(
                            alignment: Alignment.centerLeft,
                            child: Text(
                              '${e.key + 1}. ${e.value}',
                              style: const TextStyle(height: 1.55),
                            ),
                          ),
                        )),
                    const SizedBox(height: 8),
                    Align(
                      alignment: Alignment.centerLeft,
                      child: Text(
                        'উপসংহার: ${bq.conclusionBn} (বই: পৃ. ${bq.pdfPage})',
                        style: const TextStyle(
                          fontWeight: FontWeight.w600,
                          color: Colors.green,
                          height: 1.55,
                        ),
                      ),
                    ),
                  ],
                ),
              )),
          const SizedBox(height: 14),
        ],
        if (ch.cqs.isNotEmpty) ...[
          const Text(
            '৩. সৃজনশীল প্রশ্ন (ক–ঘ = ১০ নম্বর)',
            style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700),
          ),
          const SizedBox(height: 8),
          ...ch.cqs.map((cq) => Card(
                margin: const EdgeInsets.only(bottom: 12),
                child: Padding(
                  padding: const EdgeInsets.all(14),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Container(
                        width: double.infinity,
                        padding: const EdgeInsets.all(12),
                        decoration: BoxDecoration(
                          color: AppTheme.tealPale,
                          borderRadius: BorderRadius.circular(10),
                        ),
                        child: Text(
                          'উদ্দীপক: ${cq.stemBn}',
                          style: const TextStyle(
                            fontWeight: FontWeight.w600,
                            height: 1.55,
                          ),
                        ),
                      ),
                      const SizedBox(height: 8),
                      ...cq.subQuestions.map((sq) => ExpansionTile(
                            tilePadding: EdgeInsets.zero,
                            title: Text(
                              '(${sq.label}) [${sq.marks} নম্বর] ${sq.promptBn}',
                              style: const TextStyle(
                                fontWeight: FontWeight.w600,
                                fontSize: 14,
                              ),
                            ),
                            childrenPadding:
                                const EdgeInsets.only(bottom: 12),
                            children: [
                              Align(
                                alignment: Alignment.centerLeft,
                                child: Text(
                                  sq.answerOutlineBn,
                                  style: const TextStyle(height: 1.6),
                                ),
                              ),
                            ],
                          )),
                    ],
                  ),
                ),
              )),
        ],
      ],
    );
  }

  Widget _buildVocabTab(ChapterBundle ch) {
    return ListView.separated(
      padding: const EdgeInsets.all(14),
      itemCount: ch.vocab.length,
      separatorBuilder: (_, __) => const SizedBox(height: 8),
      itemBuilder: (context, idx) {
        final v = ch.vocab[idx];
        return Card(
          child: ListTile(
            title: Text(
              v.wordBn,
              style: const TextStyle(
                color: AppTheme.tealPrimary,
                fontWeight: FontWeight.w700,
              ),
            ),
            subtitle: Text(v.meaningBn, style: const TextStyle(height: 1.5)),
            trailing: Text(
              'পৃ. ${v.pdfPage}',
              style: const TextStyle(fontSize: 11),
            ),
          ),
        );
      },
    );
  }
}

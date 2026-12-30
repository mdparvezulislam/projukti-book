class PackStats {
  final String bookId;
  final int chapterCount;
  final int totalConcepts;
  final int totalMcqs;
  final int totalShortQ;
  final int totalBroadQ;
  final int totalCqs;
  final String packSha256;

  const PackStats({
    required this.bookId,
    required this.chapterCount,
    required this.totalConcepts,
    required this.totalMcqs,
    required this.totalShortQ,
    required this.totalBroadQ,
    required this.totalCqs,
    required this.packSha256,
  });

  factory PackStats.fromJson(Map<String, dynamic> json) => PackStats(
        bookId: json['book_id'] as String? ?? '',
        chapterCount: json['chapter_count'] as int? ?? 0,
        totalConcepts: json['total_concepts'] as int? ?? 0,
        totalMcqs: json['total_mcqs'] as int? ?? 0,
        totalShortQ: json['total_short_q'] as int? ?? 0,
        totalBroadQ: json['total_broad_q'] as int? ?? 0,
        totalCqs: json['total_cqs'] as int? ?? 0,
        packSha256: json['pack_sha256'] as String? ?? '',
      );
}

class BookChapterEntry {
  final String chapterId;
  final int chapterNumber;
  final String titleBn;
  final String file;
  final String contentHash;
  final int conceptCount;
  final int mcqCount;

  const BookChapterEntry({
    required this.chapterId,
    required this.chapterNumber,
    required this.titleBn,
    required this.file,
    required this.contentHash,
    required this.conceptCount,
    required this.mcqCount,
  });

  factory BookChapterEntry.fromJson(Map<String, dynamic> json) =>
      BookChapterEntry(
        chapterId: json['chapter_id'] as String? ?? '',
        chapterNumber: json['chapter_number'] as int? ?? 0,
        titleBn: json['title_bn'] as String? ?? '',
        file: json['file'] as String? ?? '',
        contentHash: json['content_hash'] as String? ?? '',
        conceptCount: json['concept_count'] as int? ?? 0,
        mcqCount: json['mcq_count'] as int? ?? 0,
      );
}

class BookManifest {
  final String schemaVersion;
  final String bookId;
  final String titleBn;
  final String subjectBn;
  final String classLabelBn;
  final int editionYear;
  final int pageCount;
  final PackStats stats;
  final List<BookChapterEntry> chapters;

  const BookManifest({
    required this.schemaVersion,
    required this.bookId,
    required this.titleBn,
    required this.subjectBn,
    required this.classLabelBn,
    required this.editionYear,
    required this.pageCount,
    required this.stats,
    required this.chapters,
  });

  factory BookManifest.fromJson(Map<String, dynamic> json) {
    final book = json['book'] as Map<String, dynamic>? ?? const {};
    final chaptersRaw = json['chapters'] as List<dynamic>? ?? const [];
    return BookManifest(
      schemaVersion: json['schema_version'] as String? ?? '1.0.0',
      bookId: book['id'] as String? ?? '',
      titleBn: book['title_bn'] as String? ?? '',
      subjectBn: book['subject_bn'] as String? ?? '',
      classLabelBn: book['class_label_bn'] as String? ?? '',
      editionYear: book['edition_year'] as int? ?? 2026,
      pageCount: book['pdf_page_count'] as int? ?? 0,
      stats: PackStats.fromJson(
          json['stats'] as Map<String, dynamic>? ?? const {}),
      chapters: chaptersRaw
          .map((e) => BookChapterEntry.fromJson(e as Map<String, dynamic>))
          .toList(),
    );
  }
}

class SummarySection {
  final String headingBn;
  final List<String> pointsBn;
  final int pdfPage;

  const SummarySection({
    required this.headingBn,
    required this.pointsBn,
    required this.pdfPage,
  });

  factory SummarySection.fromJson(Map<String, dynamic> json) => SummarySection(
        headingBn: json['heading_bn'] as String? ?? '',
        pointsBn: (json['points_bn'] as List<dynamic>? ?? const [])
            .map((e) => e.toString())
            .toList(),
        pdfPage: json['pdf_page'] as int? ?? 1,
      );
}

class ComparisonTable {
  final String id;
  final String titleBn;
  final List<String> headers;
  final List<List<String>> rows;
  final int pdfPage;

  const ComparisonTable({
    required this.id,
    required this.titleBn,
    required this.headers,
    required this.rows,
    required this.pdfPage,
  });

  factory ComparisonTable.fromJson(Map<String, dynamic> json) =>
      ComparisonTable(
        id: json['id'] as String? ?? '',
        titleBn: json['title_bn'] as String? ?? '',
        headers: (json['headers'] as List<dynamic>? ?? const [])
            .map((e) => e.toString())
            .toList(),
        rows: (json['rows'] as List<dynamic>? ?? const [])
            .map((r) => (r as List<dynamic>).map((c) => c.toString()).toList())
            .toList(),
        pdfPage: json['pdf_page'] as int? ?? 1,
      );
}

class VocabItem {
  final String id;
  final String wordBn;
  final String meaningBn;
  final int pdfPage;

  const VocabItem({
    required this.id,
    required this.wordBn,
    required this.meaningBn,
    required this.pdfPage,
  });

  factory VocabItem.fromJson(Map<String, dynamic> json) => VocabItem(
        id: json['id'] as String? ?? '',
        wordBn: json['word_bn'] as String? ?? '',
        meaningBn: json['meaning_bn'] as String? ?? '',
        pdfPage: json['pdf_page'] as int? ?? 1,
      );
}

class McqItem {
  final String id;
  final String question;
  final List<String> options;
  final int answerIndex;
  final String explanationBn;
  final int pdfPage;

  const McqItem({
    required this.id,
    required this.question,
    required this.options,
    required this.answerIndex,
    required this.explanationBn,
    required this.pdfPage,
  });

  factory McqItem.fromJson(Map<String, dynamic> json) {
    final cite = json['source_citation'] as Map<String, dynamic>? ?? const {};
    return McqItem(
      id: json['id'] as String? ?? '',
      question: json['question'] as String? ?? '',
      options: (json['options'] as List<dynamic>? ?? const [])
          .map((e) => e.toString())
          .toList(),
      answerIndex: json['answer_index'] as int? ?? 0,
      explanationBn: json['explanation_bn'] as String? ?? '',
      pdfPage: cite['pdf_page'] as int? ?? 1,
    );
  }
}

class ShortQuestion {
  final String id;
  final int marks;
  final String promptBn;
  final String answerBn;
  final int pdfPage;

  const ShortQuestion({
    required this.id,
    required this.marks,
    required this.promptBn,
    required this.answerBn,
    required this.pdfPage,
  });

  factory ShortQuestion.fromJson(Map<String, dynamic> json) => ShortQuestion(
        id: json['id'] as String? ?? '',
        marks: json['marks'] as int? ?? 2,
        promptBn: json['prompt_bn'] as String? ?? '',
        answerBn: json['answer_bn'] as String? ?? '',
        pdfPage: json['pdf_page'] as int? ?? 1,
      );
}

class BroadQuestion {
  final String id;
  final int marks;
  final String promptBn;
  final String introBn;
  final List<String> pointsBn;
  final String conclusionBn;
  final int pdfPage;

  const BroadQuestion({
    required this.id,
    required this.marks,
    required this.promptBn,
    required this.introBn,
    required this.pointsBn,
    required this.conclusionBn,
    required this.pdfPage,
  });

  factory BroadQuestion.fromJson(Map<String, dynamic> json) => BroadQuestion(
        id: json['id'] as String? ?? '',
        marks: json['marks'] as int? ?? 5,
        promptBn: json['prompt_bn'] as String? ?? '',
        introBn: json['intro_bn'] as String? ?? '',
        pointsBn: (json['points_bn'] as List<dynamic>? ?? const [])
            .map((e) => e.toString())
            .toList(),
        conclusionBn: json['conclusion_bn'] as String? ?? '',
        pdfPage: json['pdf_page'] as int? ?? 1,
      );
}

class CqSubQuestion {
  final String label;
  final int marks;
  final String promptBn;
  final String answerOutlineBn;

  const CqSubQuestion({
    required this.label,
    required this.marks,
    required this.promptBn,
    required this.answerOutlineBn,
  });

  factory CqSubQuestion.fromJson(Map<String, dynamic> json) => CqSubQuestion(
        label: json['label'] as String? ?? '',
        marks: json['marks'] as int? ?? 1,
        promptBn: json['prompt_bn'] as String? ?? '',
        answerOutlineBn: json['answer_outline_bn'] as String? ?? '',
      );
}

class CqItem {
  final String id;
  final String stemBn;
  final List<CqSubQuestion> subQuestions;

  const CqItem({
    required this.id,
    required this.stemBn,
    required this.subQuestions,
  });

  factory CqItem.fromJson(Map<String, dynamic> json) => CqItem(
        id: json['id'] as String? ?? '',
        stemBn: json['stem_bn'] as String? ?? '',
        subQuestions: (json['sub_questions'] as List<dynamic>? ?? const [])
            .map((e) => CqSubQuestion.fromJson(e as Map<String, dynamic>))
            .toList(),
      );
}

class ChapterBundle {
  final String chapterId;
  final int chapterNumber;
  final String titleBn;
  final String contentHash;
  final List<SummarySection> summarySections;
  final List<ComparisonTable> comparisons;
  final List<VocabItem> vocab;
  final List<McqItem> mcqs;
  final List<ShortQuestion> shortQuestions;
  final List<BroadQuestion> broadQuestions;
  final List<CqItem> cqs;

  const ChapterBundle({
    required this.chapterId,
    required this.chapterNumber,
    required this.titleBn,
    required this.contentHash,
    required this.summarySections,
    required this.comparisons,
    required this.vocab,
    required this.mcqs,
    required this.shortQuestions,
    required this.broadQuestions,
    required this.cqs,
  });

  factory ChapterBundle.fromJson(Map<String, dynamic> json) => ChapterBundle(
        chapterId: json['chapter_id'] as String? ?? '',
        chapterNumber: json['chapter_number'] as int? ?? 0,
        titleBn: json['title_bn'] as String? ?? '',
        contentHash: json['content_hash'] as String? ?? '',
        summarySections:
            (json['summary_sections'] as List<dynamic>? ?? const [])
                .map((e) => SummarySection.fromJson(e as Map<String, dynamic>))
                .toList(),
        comparisons: (json['comparisons'] as List<dynamic>? ?? const [])
            .map((e) => ComparisonTable.fromJson(e as Map<String, dynamic>))
            .toList(),
        vocab: (json['vocab'] as List<dynamic>? ?? const [])
            .map((e) => VocabItem.fromJson(e as Map<String, dynamic>))
            .toList(),
        mcqs: (json['mcqs'] as List<dynamic>? ?? const [])
            .map((e) => McqItem.fromJson(e as Map<String, dynamic>))
            .toList(),
        shortQuestions: (json['short_questions'] as List<dynamic>? ?? const [])
            .map((e) => ShortQuestion.fromJson(e as Map<String, dynamic>))
            .toList(),
        broadQuestions: (json['broad_questions'] as List<dynamic>? ?? const [])
            .map((e) => BroadQuestion.fromJson(e as Map<String, dynamic>))
            .toList(),
        cqs: (json['cqs'] as List<dynamic>? ?? const [])
            .map((e) => CqItem.fromJson(e as Map<String, dynamic>))
            .toList(),
      );
}

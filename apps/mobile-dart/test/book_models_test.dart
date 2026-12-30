import 'package:flutter_test/flutter_test.dart';
import 'package:projukti_book_mobile/models/book_models.dart';

void main() {
  test('parses Rust pbs exported BookManifest JSON cleanly', () {
    final json = <String, dynamic>{
      'schema_version': '1.0.0',
      'book': {
        'id': 'nctb-science-5-2026',
        'title_bn': 'প্রাথমিক বিজ্ঞান (পঞ্চম শ্রেণি)',
        'subject_bn': 'বিজ্ঞান',
        'class_label_bn': 'পঞ্চম শ্রেণি',
        'edition_year': 2026,
        'pdf_page_count': 166,
      },
      'stats': {
        'book_id': 'nctb-science-5-2026',
        'chapter_count': 13,
        'total_concepts': 190,
        'total_mcqs': 123,
        'total_short_q': 48,
        'total_broad_q': 35,
        'total_cqs': 13,
        'pack_sha256': 'sha256:abc',
      },
      'chapters': [
        {
          'chapter_id': 'sci5-2026-ch01',
          'chapter_number': 1,
          'title_bn': 'জীবের আবাসস্থল',
          'file': 'chapters/sci5-2026-ch01.json',
          'content_hash': 'sha256:123',
          'concept_count': 26,
          'mcq_count': 12,
        }
      ],
    };

    final manifest = BookManifest.fromJson(json);
    expect(manifest.bookId, 'nctb-science-5-2026');
    expect(manifest.stats.totalMcqs, 123);
    expect(manifest.chapters.first.chapterNumber, 1);
  });
}

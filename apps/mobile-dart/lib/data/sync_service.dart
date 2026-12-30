import 'dart:convert';
import 'dart:io';
import 'package:http/http.dart' as http;
import 'package:path_provider/path_provider.dart';
import '../models/book_models.dart';

/// Syncs updated verified chapter packs from Cloudflare D1 Worker to the user's device storage.
/// Falls back cleanly to bundled offline assets when offline or before sync URL is configured.
class SyncService {
  /// Override at build time with `--dart-define=SYNC_BASE_URL=https://...`
  static const String baseUrl = String.fromEnvironment(
    'SYNC_BASE_URL',
    defaultValue: 'https://projukti-book-sync.uniquestorebd23.workers.dev',
  );

  bool get isConfigured => baseUrl.trim().isNotEmpty;

  Future<Directory> _packDir(String bookId) async {
    final docs = await getApplicationDocumentsDirectory();
    final dir = Directory('${docs.path}/packs/$bookId/chapters');
    if (!dir.existsSync()) {
      await dir.create(recursive: true);
    }
    return dir;
  }

  /// Reads a locally downloaded updated chapter if available on device.
  Future<ChapterBundle?> readLocalChapter(String bookId, String chapterId) async {
    final dir = await _packDir(bookId);
    final file = File('${dir.path}/$chapterId.json');
    if (!file.existsSync()) return null;
    final raw = await file.readAsString();
    return ChapterBundle.fromJson(jsonDecode(raw) as Map<String, dynamic>);
  }

  /// Downloads only changed chapters (comparing `content_hash`) from Cloudflare D1 Worker.
  /// Returns the count of updated chapters saved offline.
  Future<int> syncBookFromCloudflare(String bookId) async {
    if (!isConfigured) return 0;
    final cleanBase = baseUrl.endsWith('/')
        ? baseUrl.substring(0, baseUrl.length - 1)
        : baseUrl;
    final manifestResp =
        await http.get(Uri.parse('$cleanBase/v1/books/$bookId/manifest'));
    if (manifestResp.statusCode != 200) return 0;

    final manifestJson = jsonDecode(manifestResp.body) as Map<String, dynamic>;
    final remoteChapters =
        (manifestJson['chapters'] as List<dynamic>? ?? const [])
            .cast<Map<String, dynamic>>();

    final dir = await _packDir(bookId);
    final metaFile = File('${dir.parent.path}/manifest.json');
    final localHashes = <String, String>{};
    if (metaFile.existsSync()) {
      try {
        final prev =
            jsonDecode(await metaFile.readAsString()) as Map<String, dynamic>;
        for (final ch in (prev['chapters'] as List<dynamic>? ?? const [])) {
          final m = ch as Map<String, dynamic>;
          localHashes[m['chapter_id'] as String] =
              m['content_hash'] as String? ?? '';
        }
      } catch (_) {}
    }

    var updated = 0;
    for (final ch in remoteChapters) {
      final cid = ch['chapter_id'] as String;
      final remoteHash = ch['content_hash'] as String? ?? '';
      if (localHashes[cid] == remoteHash &&
          File('${dir.path}/$cid.json').existsSync()) {
        continue;
      }
      final chResp = await http
          .get(Uri.parse('$cleanBase/v1/books/$bookId/chapters/$cid'));
      if (chResp.statusCode == 200) {
        await File('${dir.path}/$cid.json').writeAsString(chResp.body);
        updated++;
      }
    }

    await metaFile.writeAsString(manifestResp.body);
    return updated;
  }
}

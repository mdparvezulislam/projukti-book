/**
 * Cloudflare Worker + D1 Sync API for Projukti Book (Web, Local Rust `pbs`, and Flutter/Dart Android APK).
 *
 * Security:
 * - Public read endpoints expose ONLY open NCTB curriculum packs (zero private user PDFs).
 * - Admin write endpoint (`POST /v1/admin/sync-pack`) requires constant-time verified `X-Admin-Key`.
 * - Zero hardcoded secrets: set `ADMIN_API_KEY` as a Worker secret.
 */

export interface Env {
  DB: D1Database;
  ADMIN_API_KEY?: string;
  APP_ENV?: string;
}

interface SyncPackPayload {
  schema_version?: string;
  book: {
    id: string;
    title_bn: string;
    title_en?: string;
    subject_bn: string;
    class_label_bn: string;
    edition_year: number;
    pdf_page_count?: number;
  };
  stats?: {
    pack_sha256?: string;
    total_concepts?: number;
    total_mcqs?: number;
  };
  chapters: Array<{
    chapter_id: string;
    chapter_number: number;
    title_bn: string;
    content_hash: string;
    summary_sections?: Array<{ points_bn?: string[] }>;
    mcqs?: Array<{ options?: string[]; answer_index?: number }>;
  }>;
}

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, X-Admin-Key",
};

function json(data: unknown, status = 200, extraHeaders?: Record<string, string>): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...CORS_HEADERS,
      ...extraHeaders,
    },
  });
}

async function constantTimeEqual(a: string, b: string): Promise<boolean> {
  const enc = new TextEncoder();
  const ha = new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode(a)));
  const hb = new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode(b)));
  if (ha.byteLength !== hb.byteLength) return false;
  let diff = 0;
  for (let i = 0; i < ha.byteLength; i++) {
    diff |= (ha[i] ?? 0) ^ (hb[i] ?? 0);
  }
  return diff === 0;
}

function logEvent(level: "info" | "warn" | "error", event: string, meta: Record<string, unknown> = {}) {
  console.log(JSON.stringify({ ts: new Date().toISOString(), level, event, ...meta }));
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    const url = new URL(request.url);
    const path = url.pathname;

    try {
      // 1. Health
      if (request.method === "GET" && path === "/health") {
        return json({
          status: "ok",
          service: "projukti-book-sync",
          env: env.APP_ENV ?? "production",
          admin_key_configured: Boolean(env.ADMIN_API_KEY),
        });
      }

      // 2. Public Catalog (Android/Web checks pack_sha256 to decide what to download offline)
      if (request.method === "GET" && path === "/v1/catalog") {
        const { results } = await env.DB.prepare(
          `SELECT book_id, title_bn, title_en, subject_bn, class_label_bn, edition_year,
                  pdf_page_count, pack_sha256, chapter_count, total_concepts, total_mcqs, updated_at
           FROM books ORDER BY edition_year DESC, book_id ASC`
        ).all();
        return json(
          { schema_version: "1.0.0", books: results ?? [] },
          200,
          { "Cache-Control": "public, max-age=60" }
        );
      }

      // 3. Book Manifest (includes per-chapter content_hash for delta offline downloads)
      const manifestMatch = path.match(/^\/v1\/books\/([^/]+)\/manifest$/);
      if (request.method === "GET" && manifestMatch) {
        const bookId = decodeURIComponent(manifestMatch[1]!);
        const bookRow = await env.DB.prepare(
          `SELECT manifest_json, pack_sha256, updated_at FROM books WHERE book_id = ?1`
        )
          .bind(bookId)
          .first<{ manifest_json: string; pack_sha256: string; updated_at: string }>();
        if (!bookRow) return json({ error: "Book not found" }, 404);

        const { results: chapters } = await env.DB.prepare(
          `SELECT chapter_id, chapter_number, title_bn, content_hash, concept_count, mcq_count, updated_at
           FROM chapters WHERE book_id = ?1 ORDER BY chapter_number ASC`
        )
          .bind(bookId)
          .all();

        return json({
          schema_version: "1.0.0",
          book: JSON.parse(bookRow.manifest_json),
          pack_sha256: bookRow.pack_sha256,
          updated_at: bookRow.updated_at,
          chapters: chapters ?? [],
        });
      }

      // 4. Individual Chapter Pack (cached aggressively by content_hash ETag)
      const chMatch = path.match(/^\/v1\/books\/([^/]+)\/chapters\/([^/]+)$/);
      if (request.method === "GET" && chMatch) {
        const bookId = decodeURIComponent(chMatch[1]!);
        const chapterId = decodeURIComponent(chMatch[2]!);
        const row = await env.DB.prepare(
          `SELECT bundle_json, content_hash FROM chapters WHERE book_id = ?1 AND chapter_id = ?2`
        )
          .bind(bookId, chapterId)
          .first<{ bundle_json: string; content_hash: string }>();
        if (!row) return json({ error: "Chapter not found" }, 404);

        const ifNoneMatch = request.headers.get("If-None-Match");
        if (ifNoneMatch && ifNoneMatch === `"${row.content_hash}"`) {
          return new Response(null, { status: 304, headers: CORS_HEADERS });
        }

        return new Response(row.bundle_json, {
          status: 200,
          headers: {
            "Content-Type": "application/json; charset=utf-8",
            ETag: `"${row.content_hash}"`,
            "Cache-Control": "public, max-age=300",
            ...CORS_HEADERS,
          },
        });
      }

      // 5. Admin Sync Upload (called by Local Rust `pbs` / `scripts/pbs.sh push-d1`)
      if (request.method === "POST" && path === "/v1/admin/sync-pack") {
        if (!env.ADMIN_API_KEY) {
          return json({ error: "ADMIN_API_KEY secret is not configured" }, 503);
        }
        const providedKey = request.headers.get("X-Admin-Key") ?? "";
        const valid = await constantTimeEqual(providedKey, env.ADMIN_API_KEY);
        if (!valid) {
          logEvent("warn", "admin_auth_rejected", { path });
          return json({ error: "Unauthorized" }, 401);
        }

        const payload = (await request.json()) as SyncPackPayload;
        if (!payload?.book?.id || !Array.isArray(payload.chapters)) {
          return json({ error: "Invalid pack payload: missing book.id or chapters[]" }, 400);
        }

        const now = new Date().toISOString();
        const bookId = payload.book.id;
        let totalConcepts = 0;
        let totalMcqs = 0;

        const statements: D1PreparedStatement[] = [];
        for (const ch of payload.chapters) {
          const conceptCount = (ch.summary_sections ?? []).reduce(
            (sum, s) => sum + (s.points_bn?.length ?? 0),
            0
          );
          const mcqCount = ch.mcqs?.length ?? 0;
          totalConcepts += conceptCount;
          totalMcqs += mcqCount;

          statements.push(
            env.DB.prepare(
              `INSERT INTO chapters (chapter_id, book_id, chapter_number, title_bn, content_hash, concept_count, mcq_count, bundle_json, updated_at)
               VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9)
               ON CONFLICT(chapter_id) DO UPDATE SET
                 chapter_number = excluded.chapter_number,
                 title_bn = excluded.title_bn,
                 content_hash = excluded.content_hash,
                 concept_count = excluded.concept_count,
                 mcq_count = excluded.mcq_count,
                 bundle_json = excluded.bundle_json,
                 updated_at = excluded.updated_at`
            ).bind(
              ch.chapter_id,
              bookId,
              ch.chapter_number,
              ch.title_bn,
              ch.content_hash,
              conceptCount,
              mcqCount,
              JSON.stringify(ch),
              now
            )
          );
        }

        const packHash = payload.stats?.pack_sha256 ?? `sha256:${crypto.randomUUID().replace(/-/g, "")}`;
        statements.unshift(
          env.DB.prepare(
            `INSERT INTO books (book_id, title_bn, title_en, subject_bn, class_label_bn, edition_year,
                                pdf_page_count, pack_sha256, chapter_count, total_concepts, total_mcqs, manifest_json, updated_at)
             VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13)
             ON CONFLICT(book_id) DO UPDATE SET
               title_bn = excluded.title_bn,
               title_en = excluded.title_en,
               subject_bn = excluded.subject_bn,
               class_label_bn = excluded.class_label_bn,
               edition_year = excluded.edition_year,
               pdf_page_count = excluded.pdf_page_count,
               pack_sha256 = excluded.pack_sha256,
               chapter_count = excluded.chapter_count,
               total_concepts = excluded.total_concepts,
               total_mcqs = excluded.total_mcqs,
               manifest_json = excluded.manifest_json,
               updated_at = excluded.updated_at`
          ).bind(
            bookId,
            payload.book.title_bn,
            payload.book.title_en ?? payload.book.title_bn,
            payload.book.subject_bn,
            payload.book.class_label_bn,
            payload.book.edition_year,
            payload.book.pdf_page_count ?? 0,
            packHash,
            payload.chapters.length,
            totalConcepts,
            totalMcqs,
            JSON.stringify(payload.book),
            now
          )
        );
        statements.push(
          env.DB.prepare(
            `INSERT INTO sync_log (book_id, pack_sha256, chapter_count, synced_at) VALUES (?1, ?2, ?3, ?4)`
          ).bind(bookId, packHash, payload.chapters.length, now)
        );

        await env.DB.batch(statements);
        logEvent("info", "pack_synced", { bookId, chapters: payload.chapters.length, totalMcqs });

        return json({
          status: "synced",
          book_id: bookId,
          chapter_count: payload.chapters.length,
          total_concepts: totalConcepts,
          total_mcqs: totalMcqs,
          pack_sha256: packHash,
          updated_at: now,
        });
      }

      return json({ error: "Not found" }, 404);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Internal error";
      logEvent("error", "request_failed", { path, error: msg });
      return json({ error: "Internal server error" }, 500);
    }
  },
} satisfies ExportedHandler<Env>;

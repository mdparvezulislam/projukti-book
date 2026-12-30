import type { ChapterBundle } from "@bd-pdf/schema";
import { db } from "./storage/adapter";

/**
 * Cloudflare D1 + Worker Sync client for Web/PWA.
 * Mirrors apps/mobile-dart/lib/data/sync_service.dart and compares `content_hash`
 * so only changed chapters are downloaded to offline storage (Dexie).
 */
export const CF_SYNC_BASE_URL: string = (
  import.meta.env.VITE_CF_SYNC_URL as string | undefined
)?.trim() || "https://projukti-book-sync.uniquestorebd23.workers.dev";

interface RemoteManifestChapter {
  chapter_id: string;
  chapter_number: number;
  title_bn: string;
  content_hash: string;
}

interface RemoteManifestResponse {
  book?: { id?: string };
  pack_sha256?: string;
  chapters?: RemoteManifestChapter[];
}

export interface CfSyncResult {
  checked: boolean;
  updatedChapters: ChapterBundle[];
}

export async function syncBookFromCloudflareD1(
  bookId: string,
  signal?: AbortSignal
): Promise<CfSyncResult> {
  if (!navigator.onLine) {
    return { checked: false, updatedChapters: [] };
  }
  const cleanBase = CF_SYNC_BASE_URL.replace(/\/+$/, "");
  try {
    const manifestResp = await fetch(
      `${cleanBase}/v1/books/${encodeURIComponent(bookId)}/manifest`,
      { signal, headers: { Accept: "application/json" } }
    );
    if (!manifestResp.ok) {
      // 404 simply means this book hasn't been pushed to D1 yet; stay offline-first.
      return { checked: true, updatedChapters: [] };
    }
    const manifest = (await manifestResp.json()) as RemoteManifestResponse;
    const remoteChapters = manifest.chapters ?? [];
    const updatedChapters: ChapterBundle[] = [];

    for (const remote of remoteChapters) {
      const existing = await db.chapters.get(remote.chapter_id);
      if (existing && existing.content_hash === remote.content_hash) {
        continue;
      }
      const chResp = await fetch(
        `${cleanBase}/v1/books/${encodeURIComponent(bookId)}/chapters/${encodeURIComponent(remote.chapter_id)}`,
        { signal, headers: { Accept: "application/json" } }
      );
      if (!chResp.ok) continue;
      const bundle = (await chResp.json()) as ChapterBundle;
      if (bundle?.chapter_id && bundle?.content_hash) {
        await db.chapters.put(bundle);
        updatedChapters.push(bundle);
      }
    }
    return { checked: true, updatedChapters };
  } catch {
    return { checked: false, updatedChapters: [] };
  }
}

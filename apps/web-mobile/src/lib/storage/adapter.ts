import { Capacitor } from "@capacitor/core";
import { Directory, Filesystem } from "@capacitor/filesystem";
import Dexie, { type Table } from "dexie";
import type { BookRecord, ChapterBundle } from "@bd-pdf/schema";

export interface ReadingState {
  book_id: string;
  last_page: number;
  bookmarks: number[];
  updated_at: number;
}

export interface QuizProgress {
  id: string; // `${chapter_id}:${mcq_id}`
  chapter_id: string;
  mcq_id: string;
  selected_index: number;
  is_correct: boolean;
  answered_at: number;
}

export interface LocalPdfRecord {
  book_id: string;
  filename: string;
  size_bytes: number;
  source: "opfs" | "capacitor-fs" | "dexie-blob";
  updated_at: number;
  blob?: Blob;
}

class ProjuktiBookDb extends Dexie {
  books!: Table<BookRecord, string>;
  chapters!: Table<ChapterBundle, string>;
  reading!: Table<ReadingState, string>;
  quiz!: Table<QuizProgress, string>;
  pdfs!: Table<LocalPdfRecord, string>;

  constructor() {
    super("projukti-book-offline-v1");
    this.version(1).stores({
      books: "id, edition_year, visibility",
      chapters: "chapter_id, book_id, chapter_number",
      reading: "book_id, updated_at",
      quiz: "id, chapter_id, answered_at",
      pdfs: "book_id, updated_at",
    });
  }
}

export const db = new ProjuktiBookDb();

export const isNativeShell = (): boolean => {
  try {
    return Capacitor.isNativePlatform();
  } catch {
    return false;
  }
};

export function storageBackendLabel(): string {
  if (isNativeShell()) return "Capacitor Filesystem + SQLite (OS-level স্থায়ী)";
  if (typeof navigator !== "undefined" && "storage" in navigator && "getDirectory" in navigator.storage) {
    return "Web OPFS + Dexie IndexedDB";
  }
  return "Dexie IndexedDB (Browser Fallback)";
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

function base64ToUint8Array(base64: string): Uint8Array {
  const binary = atob(base64);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    out[i] = binary.charCodeAt(i);
  }
  return out;
}

export async function savePdfOffline(bookId: string, filename: string, bytes: Uint8Array): Promise<void> {
  if (isNativeShell()) {
    await Filesystem.writeFile({
      path: `books/${bookId}.pdf`,
      data: bytesToBase64(bytes),
      directory: Directory.Data,
      recursive: true,
    });
    await db.pdfs.put({
      book_id: bookId,
      filename,
      size_bytes: bytes.byteLength,
      source: "capacitor-fs",
      updated_at: Date.now(),
    });
    return;
  }

  // Try OPFS first for large binary storage on Web/PWA.
  if (typeof navigator !== "undefined" && navigator.storage?.getDirectory) {
    try {
      const root = await navigator.storage.getDirectory();
      const booksDir = await root.getDirectoryHandle("books", { create: true });
      const fileHandle = await booksDir.getFileHandle(`${bookId}.pdf`, { create: true });
      const writable = await fileHandle.createWritable();
      await writable.write(bytes as unknown as BufferSource);
      await writable.close();
      await db.pdfs.put({
        book_id: bookId,
        filename,
        size_bytes: bytes.byteLength,
        source: "opfs",
        updated_at: Date.now(),
      });
      return;
    } catch {
      // Fall back to Dexie Blob below.
    }
  }

  const copied = new Uint8Array(bytes.byteLength);
  copied.set(bytes);
  await db.pdfs.put({
    book_id: bookId,
    filename,
    size_bytes: bytes.byteLength,
    source: "dexie-blob",
    updated_at: Date.now(),
    blob: new Blob([copied], { type: "application/pdf" }),
  });
}

export async function loadPdfOffline(bookId: string): Promise<Uint8Array | null> {
  const meta = await db.pdfs.get(bookId);
  if (!meta) return null;

  if (meta.source === "capacitor-fs" && isNativeShell()) {
    try {
      const res = await Filesystem.readFile({
        path: `books/${bookId}.pdf`,
        directory: Directory.Data,
      });
      if (typeof res.data === "string") return base64ToUint8Array(res.data);
      return null;
    } catch {
      return null;
    }
  }

  if (meta.source === "opfs" && navigator.storage?.getDirectory) {
    try {
      const root = await navigator.storage.getDirectory();
      const booksDir = await root.getDirectoryHandle("books");
      const fileHandle = await booksDir.getFileHandle(`${bookId}.pdf`);
      const file = await fileHandle.getFile();
      return new Uint8Array(await file.arrayBuffer());
    } catch {
      return null;
    }
  }

  if (meta.blob) {
    return new Uint8Array(await meta.blob.arrayBuffer());
  }
  return null;
}

export async function deletePdfOffline(bookId: string): Promise<void> {
  const meta = await db.pdfs.get(bookId);
  if (meta?.source === "capacitor-fs" && isNativeShell()) {
    await Filesystem.deleteFile({
      path: `books/${bookId}.pdf`,
      directory: Directory.Data,
    }).catch(() => {});
  } else if (meta?.source === "opfs" && navigator.storage?.getDirectory) {
    try {
      const root = await navigator.storage.getDirectory();
      const booksDir = await root.getDirectoryHandle("books");
      await booksDir.removeEntry(`${bookId}.pdf`);
    } catch {
      // Ignore if already removed.
    }
  }
  await db.pdfs.delete(bookId);
  await db.books.delete(bookId);
  await db.reading.delete(bookId);
}

export async function getStorageStats(): Promise<{
  persisted: boolean;
  usageBytes: number;
  quotaBytes: number;
  cachedCount: number;
}> {
  let persisted = false;
  let usageBytes = 0;
  let quotaBytes = 0;
  if (typeof navigator !== "undefined" && navigator.storage) {
    if (navigator.storage.persisted) {
      persisted = await navigator.storage.persisted().catch(() => false);
    }
    if (navigator.storage.estimate) {
      const est = await navigator.storage.estimate().catch(() => ({ usage: 0, quota: 0 }));
      usageBytes = est.usage ?? 0;
      quotaBytes = est.quota ?? 0;
    }
  }
  const cachedCount = await db.pdfs.count();
  return { persisted, usageBytes, quotaBytes, cachedCount };
}

export async function requestPersistentStorage(): Promise<boolean> {
  if (isNativeShell()) return true;
  if (typeof navigator !== "undefined" && navigator.storage?.persist) {
    return navigator.storage.persist().catch(() => false);
  }
  return false;
}

/**
 * Safely clear heavy cached PDF blobs/files to free local disk space after finishing a book,
 * while preserving reading progress, bookmarks, notes, and quiz history.
 */
export async function clearAllCachedPdfs(): Promise<number> {
  const metas = await db.pdfs.toArray();
  for (const m of metas) {
    if (m.source === "capacitor-fs" && isNativeShell()) {
      await Filesystem.deleteFile({
        path: `books/${m.book_id}.pdf`,
        directory: Directory.Data,
      }).catch(() => {});
    } else if (m.source === "opfs" && typeof navigator !== "undefined" && navigator.storage?.getDirectory) {
      try {
        const root = await navigator.storage.getDirectory();
        const booksDir = await root.getDirectoryHandle("books");
        await booksDir.removeEntry(`${m.book_id}.pdf`);
      } catch {
        // Ignore if already removed.
      }
    }
    await db.pdfs.delete(m.book_id);
  }
  return metas.length;
}

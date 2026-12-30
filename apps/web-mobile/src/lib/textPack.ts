export interface RawTextChunk {
  id: number;
  page_start: number;
  page_end: number;
  text: string;
}

export interface BookTextPack {
  book_id: string;
  title_bn: string;
  edition_year: number;
  page_count: number;
  source_url: string;
  source_note: string;
  chunks: RawTextChunk[];
}

const packCache = new Map<string, Promise<BookTextPack | null>>();

export function loadBookTextPack(url?: string): Promise<BookTextPack | null> {
  if (!url) return Promise.resolve(null);
  const existing = packCache.get(url);
  if (existing) return existing;

  const p = fetch(url)
    .then((r) => (r.ok ? (r.json() as Promise<BookTextPack>) : null))
    .catch(() => null);
  packCache.set(url, p);
  return p;
}

/**
 * Gently cleans common scanned-PDF OCR artifacts for comfortable Bangla reading
 * without inventing or altering real Bengali words.
 */
export function cleanBanglaOcr(raw: string): string {
  return raw
    // Collapse dotted/comma fill-in-the-blank OCR runs
    .replace(/[\s,.।০১]{12,}/g, " …… ")
    // Remove slash chains & weird separator noise
    .replace(/\/{2,}|_{2,}|\|{1,}/g, " ")
    // Remove obvious standalone 2-4 letter random uppercase OCR tokens between Bangla words
    .replace(/(?<=[\u0980-\u09FF\s])(?:ACY|FCA|PRP|GAH|PATA|CW|BT|ALBA|AE|EW|SUSY|BAP)(?=[\u0980-\u09FF\s.,!?।])/g, "")
    // Fix stray space before Bangla dari or punctuation
    .replace(/\s+([।,;:!?])/g, "$1")
    // Normalize repeated spaces
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}

/**
 * Extracts crisp Bangla sentences for a chapter overview card.
 */
export function extractChapterHighlights(
  chunks: RawTextChunk[],
  pageStart: number,
  pageEnd: number,
  maxItems = 6
): { text: string; page: number }[] {
  const relevant = chunks.filter((c) => c.page_end >= pageStart && c.page_start <= pageEnd);
  const out: { text: string; page: number }[] = [];
  const seen = new Set<string>();

  for (const chunk of relevant) {
    const cleaned = cleanBanglaOcr(chunk.text);
    const sentences = cleaned
      .split(/(?<=[।!?])\s+/)
      .map((s) => s.trim())
      .filter((s) => {
        if (s.length < 24 || s.length > 260) return false;
        // Require mostly Bengali script characters for clean readability
        const bnCount = (s.match(/[\u0980-\u09FF]/g) || []).length;
        return bnCount / s.length >= 0.55;
      });

    for (const s of sentences) {
      if (seen.has(s)) continue;
      seen.add(s);
      out.push({ text: s, page: chunk.page_start });
      if (out.length >= maxItems) return out;
    }
  }
  return out;
}

export function buildDrivePreviewUrl(sourceDriveUrl?: string, page = 1): string | null {
  if (!sourceDriveUrl) return null;
  const match = sourceDriveUrl.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (!match?.[1]) return null;
  // Standard Google Drive embedded PDF preview URL (works even when uc?export=download hits quota).
  return `https://drive.google.com/file/d/${match[1]}/preview#page=${Math.max(1, page)}`;
}

export function formatReadingParagraphs(text: string): string[] {
  const cleaned = cleanBanglaOcr(text);
  const parts = cleaned
    .split(/(?<=[।!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  if (parts.length <= 3) return [cleaned];

  // Group every 3 sentences into a relaxed, easy-to-scan reading paragraph.
  const paragraphs: string[] = [];
  for (let i = 0; i < parts.length; i += 3) {
    paragraphs.push(parts.slice(i, i + 3).join(" "));
  }
  return paragraphs;
}

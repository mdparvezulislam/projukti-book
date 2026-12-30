export interface ExamHistoryEntry {
  id: string;
  book_id: string;
  label_bn: string;
  total: number;
  correct: number;
  pct: number;
  seconds: number;
  created_at: number;
}

export interface StudyNote {
  id: string;
  book_id: string;
  chapter_id: string;
  title_bn: string;
  text: string;
  updated_at: number;
}

export interface StudyBackupState {
  version: "1.0.0";
  exported_at: string;
  completed_chapters: string[];
  wrong_mcq_ids: string[];
  starred_mcq_ids: string[];
  exam_history: ExamHistoryEntry[];
  notes: StudyNote[];
}

const KEYS = {
  completed: "bd-pdf-completed-chapters",
  wrong: "bd-pdf-wrong-mcqs",
  starred: "bd-pdf-starred-mcqs",
  history: "bd-pdf-exam-history",
  notes: "bd-pdf-study-notes",
} as const;

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully.
  }
}

export function getWrongMcqIds(): string[] {
  return readJson<string[]>(KEYS.wrong, []);
}

export function recordMcqOutcome(mcqId: string, isCorrect: boolean): string[] {
  const prev = getWrongMcqIds();
  const next = isCorrect
    ? prev.filter((id) => id !== mcqId)
    : prev.includes(mcqId)
    ? prev
    : [...prev, mcqId];
  writeJson(KEYS.wrong, next);
  return next;
}

export function getStarredMcqIds(): string[] {
  return readJson<string[]>(KEYS.starred, []);
}

export function toggleStarredMcq(mcqId: string): string[] {
  const prev = getStarredMcqIds();
  const next = prev.includes(mcqId) ? prev.filter((id) => id !== mcqId) : [...prev, mcqId];
  writeJson(KEYS.starred, next);
  return next;
}

export function getExamHistory(): ExamHistoryEntry[] {
  return readJson<ExamHistoryEntry[]>(KEYS.history, []);
}

export function pushExamHistory(entry: Omit<ExamHistoryEntry, "id" | "created_at">): ExamHistoryEntry[] {
  const prev = getExamHistory();
  const full: ExamHistoryEntry = {
    ...entry,
    id: `ex-${Date.now().toString(36)}`,
    created_at: Date.now(),
  };
  const next = [full, ...prev].slice(0, 30);
  writeJson(KEYS.history, next);
  return next;
}

export function getStudyNotes(): StudyNote[] {
  return readJson<StudyNote[]>(KEYS.notes, []);
}

export function saveStudyNote(book_id: string, chapter_id: string, title_bn: string, text: string): StudyNote[] {
  const prev = getStudyNotes();
  const clean = text.trim();
  const filtered = prev.filter((n) => n.chapter_id !== chapter_id);
  const next = clean
    ? [{ id: `note-${chapter_id}`, book_id, chapter_id, title_bn, text: clean, updated_at: Date.now() }, ...filtered]
    : filtered;
  writeJson(KEYS.notes, next);
  return next;
}

export function exportStudyBackup(): StudyBackupState {
  return {
    version: "1.0.0",
    exported_at: new Date().toISOString(),
    completed_chapters: readJson<string[]>(KEYS.completed, []),
    wrong_mcq_ids: getWrongMcqIds(),
    starred_mcq_ids: getStarredMcqIds(),
    exam_history: getExamHistory(),
    notes: getStudyNotes(),
  };
}

export function importStudyBackup(data: Partial<StudyBackupState>): void {
  if (Array.isArray(data.completed_chapters)) writeJson(KEYS.completed, data.completed_chapters);
  if (Array.isArray(data.wrong_mcq_ids)) writeJson(KEYS.wrong, data.wrong_mcq_ids);
  if (Array.isArray(data.starred_mcq_ids)) writeJson(KEYS.starred, data.starred_mcq_ids);
  if (Array.isArray(data.exam_history)) writeJson(KEYS.history, data.exam_history);
  if (Array.isArray(data.notes)) writeJson(KEYS.notes, data.notes);
}

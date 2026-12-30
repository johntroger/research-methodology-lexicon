import type { SupportedLanguage } from "@/lib/i18n";
import {
  ACADEMY_BOOKS,
  getBookDisplayAuthors,
  getBookDisplayTitle,
  type AcademyBook,
} from "./academy-books-data.ts";
import type { TriText } from "./academy-types-roadmap.ts";

const KEY_SHELF = "rv_academy_bookshelf_v1";
const KEY_NOTES = "rv_academy_book_notes_v1";
const KEY_QUESTS = "rv_academy_reading_quests_v1";
const KEY_CART = "rv_academy_citation_cart_v1";

export type BookReadingStatus = "want_to_read" | "reading" | "completed";
export type BookNoteTag = "quote" | "insight" | "thesis_apply" | "question";

export interface BookshelfEntry {
  id: string;
  bookSlug?: string;
  customTitle?: string;
  customAuthor?: string;
  status: BookReadingStatus;
  progressPct: number;
  readingExp: number;
  personalGoal?: string;
  addedAt: string;
  lastReadAt?: string;
}

export interface BookReadingNote {
  id: string;
  bookId: string;
  bookSlug?: string;
  bookTitle: string;
  tag: BookNoteTag;
  rating: number;
  pageOrChapter?: string;
  note: string;
  createdAt: string;
}

export interface DailyReadingQuests {
  date: string;
  checkinDone: boolean;
  readSessions: number;
  notesWritten: number;
  bonusClaimed: boolean;
  bonusExpTotal: number;
}

export const BOOK_STATUS_LABELS: Record<BookReadingStatus, TriText> = {
  want_to_read: {
    vi: "Muốn đọc",
    en: "Want to Read",
    zh: "计划阅读",
  },
  reading: {
    vi: "Đang đọc",
    en: "Currently Reading",
    zh: "正在精读",
  },
  completed: {
    vi: "Đã đọc xong",
    en: "Completed",
    zh: "已读完",
  },
};

export const BOOK_NOTE_TAG_LABELS: Record<BookNoteTag, TriText> = {
  quote: {
    vi: "Trích dẫn tâm đắc",
    en: "Key Verbatim Quote",
    zh: "核心原句摘录",
  },
  insight: {
    vi: "Đúc kết phương pháp",
    en: "Methodological Takeaway",
    zh: "方法学核心提炼",
  },
  thesis_apply: {
    vi: "Ứng dụng vào Luận án / Bài Q1",
    en: "Thesis / Q1 Application",
    zh: "学位论文 / Q1 投稿应用",
  },
  question: {
    vi: "Câu hỏi phản biện mở",
    en: "Critical Open Question",
    zh: "批判性思考与疑问",
  },
};

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function getTodayKey(): string {
  try {
    return new Date().toLocaleDateString("en-CA");
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

function safeRead<T>(key: string, fallback: T): T {
  if (!isBrowser()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function safeWrite(key: string, val: unknown): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(val));
  } catch {
    // ignore storage quota errors
  }
}

export function calculateScholarReaderRank(totalExp: number): {
  level: 1 | 2 | 3 | 4;
  title: TriText;
  nextThreshold: number;
} {
  if (totalExp >= 450) {
    return {
      level: 4,
      title: {
        vi: "Học giả Phương pháp luận Q1",
        en: "Grand Q1 Methodology Scholar",
        zh: "Q1 顶刊方法论学者",
      },
      nextThreshold: 800,
    };
  }
  if (totalExp >= 200) {
    return {
      level: 3,
      title: {
        vi: "Độc giả Nghiên cứu Chuyên sâu",
        en: "Deep Research Monograph Reader",
        zh: "深度学术专著研读者",
      },
      nextThreshold: 450,
    };
  }
  if (totalExp >= 75) {
    return {
      level: 2,
      title: {
        vi: "Người Sưu tầm Tri thức Học thuật",
        en: "Dedicated Literature Collector",
        zh: "学术文献藏书家",
      },
      nextThreshold: 200,
    };
  }
  return {
    level: 1,
    title: {
      vi: "Độc giả Nghiên cứu Khởi đầu",
      en: "Starter Research Reader",
      zh: "科研阅读入门学者",
    },
    nextThreshold: 75,
  };
}

export function loadBookshelfEntries(): BookshelfEntry[] {
  return safeRead<BookshelfEntry[]>(KEY_SHELF, []);
}

export function getBookshelfEntryBySlug(
  bookSlug: string,
): BookshelfEntry | undefined {
  return loadBookshelfEntries().find((e) => e.bookSlug === bookSlug);
}

export function saveCatalogBookToShelf(
  book: AcademyBook,
  status: BookReadingStatus = "reading",
  personalGoal?: string,
): BookshelfEntry[] {
  const current = loadBookshelfEntries();
  const now = new Date().toISOString();
  const existingIdx = current.findIndex((e) => e.bookSlug === book.id);

  if (existingIdx >= 0) {
    const prev = current[existingIdx];
    const updated: BookshelfEntry = {
      ...prev,
      status,
      progressPct:
        status === "completed"
          ? 100
          : status === "want_to_read"
            ? 0
            : Math.max(15, prev.progressPct),
      personalGoal: personalGoal?.trim() || prev.personalGoal,
      lastReadAt: now,
    };
    const next = [...current];
    next[existingIdx] = updated;
    safeWrite(KEY_SHELF, next);
    return next;
  }

  const entry: BookshelfEntry = {
    id: `shelf_${book.id}`,
    bookSlug: book.id,
    status,
    progressPct: status === "completed" ? 100 : status === "reading" ? 15 : 0,
    readingExp: status === "completed" ? 35 : 15,
    personalGoal: personalGoal?.trim() || undefined,
    addedAt: now,
    lastReadAt: now,
  };
  const next = [entry, ...current];
  safeWrite(KEY_SHELF, next);
  return next;
}

export function addCustomBookToShelf(params: {
  title: string;
  author: string;
  status: BookReadingStatus;
  personalGoal?: string;
}): BookshelfEntry[] {
  const current = loadBookshelfEntries();
  const now = new Date().toISOString();
  const entry: BookshelfEntry = {
    id: `custom_${Date.now()}`,
    customTitle: params.title.trim(),
    customAuthor: params.author.trim() || "Scholar Reference",
    status: params.status,
    progressPct:
      params.status === "completed"
        ? 100
        : params.status === "reading"
          ? 15
          : 0,
    readingExp: 15,
    personalGoal: params.personalGoal?.trim() || undefined,
    addedAt: now,
    lastReadAt: now,
  };
  const next = [entry, ...current];
  safeWrite(KEY_SHELF, next);
  return next;
}

export function removeShelfEntry(entryId: string): BookshelfEntry[] {
  const next = loadBookshelfEntries().filter((e) => e.id !== entryId);
  safeWrite(KEY_SHELF, next);
  return next;
}

export function logBookReadingProgress(
  entryId: string,
  deltaPct = 15,
): { entries: BookshelfEntry[]; quests: DailyReadingQuests; gainedExp: number } {
  let gainedExp = 15;
  const now = new Date().toISOString();
  const entries = loadBookshelfEntries().map((e) => {
    if (e.id !== entryId) return e;
    const nextPct = Math.min(100, e.progressPct + deltaPct);
    if (nextPct === 100 && e.progressPct < 100) gainedExp = 35;
    return {
      ...e,
      progressPct: nextPct,
      status:
        nextPct >= 100 ? ("completed" as const) : ("reading" as const),
      readingExp: (e.readingExp || 0) + gainedExp,
      lastReadAt: now,
    };
  });
  safeWrite(KEY_SHELF, entries);

  const q = loadDailyReadingQuests();
  const nextQuests: DailyReadingQuests = {
    ...q,
    readSessions: q.readSessions + 1,
  };
  safeWrite(KEY_QUESTS, nextQuests);
  return { entries, quests: nextQuests, gainedExp };
}

export function resolveShelfEntryDisplay(
  entry: BookshelfEntry,
  lang: SupportedLanguage,
): { title: string; author: string; catalogBook?: AcademyBook } {
  if (entry.bookSlug) {
    const found = ACADEMY_BOOKS.find((b) => b.id === entry.bookSlug);
    if (found) {
      return {
        title: getBookDisplayTitle(found, lang),
        author: getBookDisplayAuthors(found, lang),
        catalogBook: found,
      };
    }
  }
  return {
    title: entry.customTitle || "Reference Monograph",
    author: entry.customAuthor || "Academic Author",
  };
}

export function loadBookNotes(): BookReadingNote[] {
  return safeRead<BookReadingNote[]>(KEY_NOTES, []);
}

export function addBookReadingNote(params: {
  bookId: string;
  bookSlug?: string;
  bookTitle: string;
  tag: BookNoteTag;
  rating?: number;
  pageOrChapter?: string;
  note: string;
}): { notes: BookReadingNote[]; quests: DailyReadingQuests } {
  const entry: BookReadingNote = {
    id: `bnote_${Date.now()}_${Math.floor(Math.random() * 999)}`,
    bookId: params.bookId,
    bookSlug: params.bookSlug,
    bookTitle: params.bookTitle,
    tag: params.tag,
    rating: Math.min(5, Math.max(1, Math.round(params.rating ?? 5))),
    pageOrChapter: params.pageOrChapter?.trim() || undefined,
    note: params.note.trim(),
    createdAt: new Date().toISOString(),
  };
  const notes = [entry, ...loadBookNotes()];
  safeWrite(KEY_NOTES, notes);

  // Boost EXP on the matching shelf entry if present
  const shelf = loadBookshelfEntries().map((e) =>
    e.id === params.bookId || (params.bookSlug && e.bookSlug === params.bookSlug)
      ? {
          ...e,
          readingExp: (e.readingExp || 0) + 20,
          lastReadAt: new Date().toISOString(),
        }
      : e,
  );
  safeWrite(KEY_SHELF, shelf);

  const q = loadDailyReadingQuests();
  const quests: DailyReadingQuests = {
    ...q,
    notesWritten: q.notesWritten + 1,
  };
  safeWrite(KEY_QUESTS, quests);
  return { notes, quests };
}

export function deleteBookReadingNote(noteId: string): BookReadingNote[] {
  const next = loadBookNotes().filter((n) => n.id !== noteId);
  safeWrite(KEY_NOTES, next);
  return next;
}

export function loadDailyReadingQuests(): DailyReadingQuests {
  const today = getTodayKey();
  const saved = safeRead<DailyReadingQuests | null>(KEY_QUESTS, null);
  const prevBonusTotal = saved?.bonusExpTotal || 0;
  if (!saved || saved.date !== today) {
    const fresh: DailyReadingQuests = {
      date: today,
      checkinDone: false,
      readSessions: 0,
      notesWritten: 0,
      bonusClaimed: false,
      bonusExpTotal: prevBonusTotal,
    };
    safeWrite(KEY_QUESTS, fresh);
    return fresh;
  }
  return saved;
}

export function completeDailyReadingCheckin(): DailyReadingQuests {
  const q = loadDailyReadingQuests();
  if (q.checkinDone) return q;
  const next: DailyReadingQuests = {
    ...q,
    checkinDone: true,
    bonusExpTotal: (q.bonusExpTotal || 0) + 10,
  };
  safeWrite(KEY_QUESTS, next);
  return next;
}

export function claimDailyReadingQuestBonus(): DailyReadingQuests {
  const q = loadDailyReadingQuests();
  const allDone =
    q.checkinDone && q.readSessions >= 1 && q.notesWritten >= 1;
  if (!allDone || q.bonusClaimed) return q;
  const next: DailyReadingQuests = {
    ...q,
    bonusClaimed: true,
    bonusExpTotal: (q.bonusExpTotal || 0) + 25,
  };
  safeWrite(KEY_QUESTS, next);
  return next;
}

// ============================================================================
// CITATION & BIBLIOGRAPHY CART (Modeled after VNEconomics Unlock Cart Drawer)
// ============================================================================
export function loadCitationCartSlugs(): string[] {
  return safeRead<string[]>(KEY_CART, []);
}

export function toggleBookInCitationCart(bookSlug: string): string[] {
  const cur = loadCitationCartSlugs();
  const next = cur.includes(bookSlug)
    ? cur.filter((s) => s !== bookSlug)
    : [...cur, bookSlug];
  safeWrite(KEY_CART, next);
  return next;
}

export function clearCitationCart(): string[] {
  safeWrite(KEY_CART, []);
  return [];
}

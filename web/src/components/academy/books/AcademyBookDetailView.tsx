"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  FlaskConical,
  GraduationCap,
  NotebookPen,
  Plus,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
  Trash2,
  Unlock,
} from "lucide-react";
import GlossaryLink from "@/components/GlossaryLink";
import { useLanguage } from "@/lib/i18n";
import {
  ACADEMY_BOOKS,
  BOOK_NOTE_TAG_LABELS,
  BOOK_STATUS_LABELS,
  LEVEL_LABELS,
  PARADIGM_LABELS,
  getBookDisplayAuthors,
  getBookDisplayPublisher,
  getBookDisplayTitle,
  getBookRelatedCourseCode,
  getBookRelatedLabHref,
  pickAcademyTri,
  type AcademyBook,
  type BookNoteTag,
  type BookReadingNote,
  type BookReadingStatus,
  type BookshelfEntry,
} from "@/lib/academy";
import AcademicBookCover from "./AcademicBookCover";

type DetailTab = "overview" | "bridges" | "notes";

interface AcademyBookDetailViewProps {
  book: AcademyBook;
  shelfEntries: BookshelfEntry[];
  bookNotes: BookReadingNote[];
  citationCart: string[];
  onBackToLibrary?: () => void;
  onOpenCartDrawer: () => void;
  onSaveToShelf: (book: AcademyBook, status: BookReadingStatus) => void;
  onLogProgress: (entryId: string) => void;
  onToggleCart: (bookSlug: string) => void;
  onAddNote: (params: {
    bookId: string;
    bookSlug: string;
    bookTitle: string;
    tag: BookNoteTag;
    rating: number;
    pageOrChapter: string;
    note: string;
  }) => void;
  onDeleteNote: (noteId: string) => void;
}

export default function AcademyBookDetailView({
  book,
  shelfEntries,
  bookNotes,
  citationCart,
  onBackToLibrary,
  onOpenCartDrawer,
  onSaveToShelf,
  onLogProgress,
  onToggleCart,
  onAddNote,
  onDeleteNote,
}: AcademyBookDetailViewProps) {
  const { lang, tx, localizePath } = useLanguage();
  const [activeTab, setActiveTab] = useState<DetailTab>("overview");
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // Note draft state
  const [noteTag, setNoteTag] = useState<BookNoteTag>("insight");
  const [noteRating, setNoteRating] = useState<number>(5);
  const [noteChapter, setNoteChapter] = useState<string>("");
  const [noteBody, setNoteBody] = useState<string>("");

  const displayTitle = getBookDisplayTitle(book, lang);
  const displayAuthors = getBookDisplayAuthors(book, lang);
  const displayPublisher = getBookDisplayPublisher(book, lang);
  const courseCode = getBookRelatedCourseCode(book);
  const labHref = getBookRelatedLabHref(book);

  const shelfEntry = useMemo(
    () => shelfEntries.find((e) => e.bookSlug === book.id),
    [shelfEntries, book.id],
  );
  const inCart = citationCart.includes(book.id);

  const thisBookNotes = useMemo(
    () =>
      bookNotes.filter(
        (n) => n.bookSlug === book.id || n.bookId === `shelf_${book.id}`,
      ),
    [bookNotes, book.id],
  );

  const relatedBooks = useMemo(
    () =>
      ACADEMY_BOOKS.filter(
        (b) => b.paradigm === book.paradigm && b.id !== book.id,
      ).slice(0, 5),
    [book],
  );

  const handleCopy = (key: string, val: string) => {
    navigator.clipboard.writeText(val);
    setCopiedField(key);
    window.setTimeout(() => setCopiedField(null), 2000);
  };

  const handleDownloadBibtex = () => {
    const blob = new Blob([book.bibtex + "\n"], {
      type: "application/x-bibtex;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${book.id}.bib`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleNoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteBody.trim()) return;
    if (!shelfEntry) {
      onSaveToShelf(book, "reading");
    }
    onAddNote({
      bookId: shelfEntry?.id || `shelf_${book.id}`,
      bookSlug: book.id,
      bookTitle: displayTitle,
      tag: noteTag,
      rating: noteRating,
      pageOrChapter: noteChapter,
      note: noteBody,
    });
    setNoteBody("");
    setNoteChapter("");
  };

  return (
    <div className="space-y-8">
      {/* Top Breadcrumb & Quick Actions Bar (VNEconomics PDP style) */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <nav className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          {onBackToLibrary ? (
            <button
              type="button"
              onClick={onBackToLibrary}
              className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>
                {tx({
                  vi: "Sàn Sách & Giáo trình",
                  en: "Book Library",
                  zh: "返回方法书库",
                })}
              </span>
            </button>
          ) : (
            <Link
              href={localizePath("/hoc-vien/sach")}
              className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>
                {tx({
                  vi: "Sàn Sách & Giáo trình",
                  en: "Book Library",
                  zh: "返回方法书库",
                })}
              </span>
            </Link>
          )}
          <span>/</span>
          <span className="text-slate-900 dark:text-white font-semibold line-clamp-1 max-w-md">
            {displayTitle}
          </span>
        </nav>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() =>
              onSaveToShelf(book, shelfEntry?.status || "reading")
            }
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-bold transition cursor-pointer ${
              shelfEntry
                ? "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300"
                : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-emerald-500"
            }`}
          >
            <BookMarked className="w-3.5 h-3.5 text-emerald-600" />
            <span>
              {shelfEntry
                ? tx({
                    vi: "Đã có trong Tủ sách ✓",
                    en: "Saved in My Shelf ✓",
                    zh: "已存入个人书架 ✓",
                  })
                : tx({
                    vi: "Lưu vào Tủ sách của tôi",
                    en: "Save to My Bookshelf",
                    zh: "存入我的个人书架",
                  })}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenCartDrawer}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-emerald-500 text-xs font-bold text-slate-800 dark:text-slate-200 cursor-pointer transition"
          >
            <Quote className="w-3.5 h-3.5 text-emerald-600" />
            <span>
              {tx({
                vi: `Giỏ Trích dẫn (${citationCart.length})`,
                en: `Citation Cart (${citationCart.length})`,
                zh: `引文清单 (${citationCart.length})`,
              })}
            </span>
          </button>
        </div>
      </div>

      {/* Main 12-Col Monograph Detail Box */}
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 shadow-xs">
        {/* Left 4 Cols: Hardcover Visual & Quick Citation Export */}
        <div className="lg:col-span-4 space-y-4">
          <div className="max-w-[290px] mx-auto lg:max-w-none">
            <AcademicBookCover
              book={book}
              savedInShelf={Boolean(shelfEntry)}
              size="lg"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-300">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="truncate">
                {book.isOpenAccess
                  ? tx({
                      vi: "Toàn văn 0đ hợp pháp",
                      en: "100% Legal Free Full-Text",
                      zh: "官方合法免费全文",
                    })
                  : tx({
                      vi: "Sách chuẩn bình duyệt",
                      en: "Peer-Reviewed Classic",
                      zh: "权威学术出版物",
                    })}
              </span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center gap-1.5 font-mono text-slate-700 dark:text-slate-300">
              <BookOpen className="w-4 h-4 text-indigo-600 shrink-0" />
              <span className="truncate">
                {book.pages
                  ? `${book.pages} ${tx({ vi: "trang", en: "pages", zh: "页" })}`
                  : book.edition}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleCopy("apa", book.apaCitation)}
              className="px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-emerald-500 text-xs font-bold text-slate-800 dark:text-slate-200 inline-flex items-center justify-center gap-1.5 cursor-pointer transition"
            >
              {copiedField === "apa" ? (
                <Check className="w-3.5 h-3.5 text-emerald-600" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>{copiedField === "apa" ? "APA Copied!" : "Copy APA 7th"}</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadBibtex}
              className="px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-emerald-500 text-xs font-mono font-bold text-slate-800 dark:text-slate-200 inline-flex items-center justify-center gap-1.5 cursor-pointer transition"
            >
              <Download className="w-3.5 h-3.5" />
              <span>.bib BibTeX</span>
            </button>
          </div>
        </div>

        {/* Right 8 Cols: Monograph Decision & Study Panel */}
        <div className="lg:col-span-8 space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-xs font-extrabold">
              {pickAcademyTri(lang, PARADIGM_LABELS[book.paradigm])}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/70 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-800 text-xs font-bold">
              {pickAcademyTri(lang, LEVEL_LABELS[book.level])}
            </span>
            {book.isOpenAccess && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-xs font-extrabold">
                <Unlock className="w-3.5 h-3.5" />
                <span>
                  {book.licenseLabel ||
                    tx({
                      vi: "Open-Access Miễn phí",
                      en: "Free Open-Access",
                      zh: "免费开放获取",
                    })}
                </span>
              </span>
            )}
          </div>

          <div className="space-y-1.5">
            <h1 className="font-serif text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-snug">
              {displayTitle}
            </h1>
            <p className="text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-400">
              {pickAcademyTri(lang, book.subtitleOrZhNote)}
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400 font-mono pt-1">
              <span>👤 {displayAuthors}</span>
              <span>•</span>
              <span>
                {book.year} ({book.edition})
              </span>
              <span>•</span>
              <span>🏛 {displayPublisher}</span>
            </div>
          </div>

          {/* Primary Access & Personal Bookshelf Progress Box */}
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={book.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`px-5 py-3 rounded-xl text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 shadow-xs transition ${
                  book.isOpenAccess
                    ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                    : "bg-slate-900 dark:bg-emerald-600 hover:bg-slate-800 dark:hover:bg-emerald-700 text-white"
                }`}
              >
                {book.isOpenAccess ? (
                  <Unlock className="w-4 h-4" />
                ) : (
                  <ExternalLink className="w-4 h-4" />
                )}
                <span>
                  {book.isOpenAccess
                    ? tx({
                        vi: "Đọc Toàn văn Hợp pháp Miễn phí (0đ)",
                        en: "Read Full Book Free Online ($0)",
                        zh: "合法免费在线阅读全文 (¥0)",
                      })
                    : tx({
                        vi: "Xem Sách tại NXB / Mục lục Thư viện",
                        en: "Open Official Publisher / Library Record",
                        zh: "查看出版社 / 图书馆官方馆藏页",
                      })}
                </span>
              </a>

              <button
                type="button"
                onClick={() => onToggleCart(book.id)}
                className={`px-4 py-3 rounded-xl border-2 text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5 transition cursor-pointer ${
                  inCart
                    ? "border-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300"
                    : "border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-emerald-500"
                }`}
              >
                {inCart ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                ) : (
                  <Plus className="w-4 h-4" />
                )}
                <span>
                  {inCart
                    ? tx({
                        vi: "Đã trong Giỏ Trích dẫn",
                        en: "In Citation Cart",
                        zh: "已在引文清单中",
                      })
                    : tx({
                        vi: "+ Giỏ Trích dẫn APA/BibTeX",
                        en: "+ Add to Citation Cart",
                        zh: "+ 加入批量引文清单",
                      })}
                </span>
              </button>
            </div>

            {/* Personal Reading Status & EXP Progress Bar */}
            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-bold text-slate-600 dark:text-slate-300 mr-1">
                  {tx({
                    vi: "Trạng thái đọc:",
                    en: "Shelf Status:",
                    zh: "阅读状态：",
                  })}
                </span>
                {(
                  ["want_to_read", "reading", "completed"] as BookReadingStatus[]
                ).map((st) => {
                  const active = shelfEntry?.status === st;
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() => onSaveToShelf(book, st)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition cursor-pointer ${
                        active
                          ? "bg-emerald-600 text-white border-emerald-600"
                          : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-emerald-400"
                      }`}
                    >
                      {pickAcademyTri(lang, BOOK_STATUS_LABELS[st])}
                    </button>
                  );
                })}
              </div>

              {shelfEntry && (
                <div className="flex items-center gap-2.5">
                  <div className="w-28 h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 transition-all duration-300"
                      style={{ width: `${shelfEntry.progressPct}%` }}
                    />
                  </div>
                  <span className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400">
                    {shelfEntry.progressPct}%
                  </span>
                  {shelfEntry.progressPct < 100 && (
                    <button
                      type="button"
                      onClick={() => onLogProgress(shelfEntry.id)}
                      className="px-2.5 py-1 rounded-lg bg-amber-100 dark:bg-amber-950/70 hover:bg-amber-200 text-amber-900 dark:text-amber-300 text-[11px] font-extrabold cursor-pointer transition"
                    >
                      +15% (+15 EXP)
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* 3 Interactive Detail Tabs */}
          <div className="space-y-4 pt-1">
            <div className="flex gap-2 overflow-x-auto border-b border-slate-200 dark:border-slate-800">
              {(
                [
                  {
                    id: "overview" as const,
                    label: tx({
                      vi: "01. Tổng quan & Chương Tinh hoa",
                      en: "01. Overview & Key Chapters",
                      zh: "01. 专著导读与必读章节",
                    }),
                  },
                  {
                    id: "bridges" as const,
                    label: tx({
                      vi: "02. Từ điển, Khóa học LMS & Lab",
                      en: "02. Lexicon, LMS Course & Lab",
                      zh: "02. 关联词典、公开课与实验室",
                    }),
                  },
                  {
                    id: "notes" as const,
                    label: `${tx({
                      vi: "03. Ghi chú & Trích dẫn Của Tôi",
                      en: "03. My Reading Notes",
                      zh: "03. 我的精读笔记",
                    })} (${thisBookNotes.length})`,
                  },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-2.5 text-xs font-extrabold border-b-2 whitespace-nowrap transition cursor-pointer ${
                    activeTab === tab.id
                      ? "border-emerald-600 text-emerald-700 dark:text-emerald-400"
                      : "border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {activeTab === "overview" && (
              <div className="space-y-4">
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {pickAcademyTri(lang, book.summary)}
                </p>

                <div className="rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 p-4 space-y-2">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-emerald-600" />
                    <span>
                      {tx({
                        vi: "Các Chương Tinh hoa Cần Đọc Trước:",
                        en: "Essential Must-Read Chapters:",
                        zh: "核心必读精华章节：",
                      })}
                    </span>
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    {book.coreChapters.map((ch, idx) => (
                      <li key={idx} className="flex items-start gap-2 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-2 shrink-0" />
                        <span>{pickAcademyTri(lang, ch)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/70 text-xs sm:text-sm text-emerald-950 dark:text-emerald-100 leading-relaxed">
                  <strong className="inline-flex items-center gap-1.5 mr-1.5">
                    <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
                    {tx({
                      vi: "Khi nào trích dẫn trong Luận án / Bài báo Q1:",
                      en: "When to cite in Dissertations & Q1 Manuscripts:",
                      zh: "学位论文与 Q1 顶刊写作引用场景：",
                    })}
                  </strong>
                  {pickAcademyTri(lang, book.whenToCite)}
                </div>

                <div className="p-3.5 rounded-xl bg-slate-100/80 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1">
                  <div className="text-[10px] font-mono uppercase font-bold text-slate-500">
                    APA 7th Standard Reference
                  </div>
                  <p className="text-xs font-mono text-slate-800 dark:text-slate-200 break-words">
                    {book.apaCitation}
                  </p>
                </div>
              </div>
            )}

            {activeTab === "bridges" && (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-2.5">
                  <div className="text-xs font-extrabold text-slate-800 dark:text-slate-200">
                    {tx({
                      vi: "Khái niệm Từ điển Phương pháp luận Được Bảo chứng bởi Sách Này:",
                      en: "Methodology Lexicon Entries Anchored by This Monograph:",
                      zh: "本专著支撑的核心方法学词典词条：",
                    })}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {book.dictionarySlugs.map((slug) => (
                      <GlossaryLink key={slug} slug={slug} />
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Link
                    href={localizePath(`/hoc-vien/khoa-hoc/${courseCode}`)}
                    className="p-4 rounded-2xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50/60 dark:bg-emerald-950/30 hover:border-emerald-500 flex items-center justify-between gap-3 transition"
                  >
                    <div className="space-y-0.5 min-w-0">
                      <span className="text-[10px] font-mono font-extrabold uppercase text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
                        <GraduationCap className="w-3.5 h-3.5" />
                        <span>LMS v2.2 #{courseCode}</span>
                      </span>
                      <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                        {tx({
                          vi: "Học Khóa LMS Thực hành Tương ứng",
                          en: "Study Companion LMS Course",
                          zh: "进入配套 LMS 交互公开课",
                        })}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                  </Link>

                  <Link
                    href={localizePath(labHref)}
                    className="p-4 rounded-2xl border border-indigo-200 dark:border-indigo-900 bg-indigo-50/60 dark:bg-indigo-950/30 hover:border-indigo-500 flex items-center justify-between gap-3 transition"
                  >
                    <div className="space-y-0.5 min-w-0">
                      <span className="text-[10px] font-mono font-extrabold uppercase text-indigo-700 dark:text-indigo-400 flex items-center gap-1">
                        <FlaskConical className="w-3.5 h-3.5" />
                        <span>Interactive Lab</span>
                      </span>
                      <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                        {tx({
                          vi: "Mở Phòng Lab Mô phỏng & Kiểm định",
                          en: "Launch Companion Simulation Lab",
                          zh: "打开配套方法学实训实验室",
                        })}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-indigo-700 dark:text-indigo-400 shrink-0" />
                  </Link>
                </div>
              </div>
            )}

            {activeTab === "notes" && (
              <div className="space-y-4">
                <form
                  onSubmit={handleNoteSubmit}
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-slate-900 dark:text-white flex items-center gap-1.5">
                      <NotebookPen className="w-4 h-4 text-emerald-600" />
                      <span>
                        {tx({
                          vi: "Lưu Ghi chú / Trích dẫn từ Cuốn sách Này (+20 Reading EXP)",
                          en: "Add Reading Note / Quote for This Book (+20 Reading EXP)",
                          zh: "记录本书精读笔记或核心引语 (+20 阅读经验)",
                        })}
                      </span>
                    </span>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => setNoteRating(st)}
                          className="cursor-pointer"
                        >
                          <Star
                            className={`w-4 h-4 ${
                              st <= noteRating
                                ? "fill-amber-400 text-amber-400"
                                : "text-slate-300 dark:text-slate-700"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <select
                      value={noteTag}
                      onChange={(e) => setNoteTag(e.target.value as BookNoteTag)}
                      className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-slate-800 dark:text-slate-200"
                    >
                      {(Object.keys(BOOK_NOTE_TAG_LABELS) as BookNoteTag[]).map(
                        (tg) => (
                          <option key={tg} value={tg}>
                            {pickAcademyTri(lang, BOOK_NOTE_TAG_LABELS[tg])}
                          </option>
                        ),
                      )}
                    </select>
                    <input
                      type="text"
                      value={noteChapter}
                      onChange={(e) => setNoteChapter(e.target.value)}
                      placeholder={tx({
                        vi: "Chương / Trang (VD: Ch. 4, tr. 118)",
                        en: "Chapter / Page (e.g., Ch. 4, p. 118)",
                        zh: "章节或页码（如：第 4 章 p.118）",
                      })}
                      className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-white"
                    />
                  </div>

                  <textarea
                    rows={3}
                    required
                    value={noteBody}
                    onChange={(e) => setNoteBody(e.target.value)}
                    placeholder={tx({
                      vi: "Ghi lại định nghĩa gốc, ngưỡng kiểm định hoặc ý tưởng vận dụng vào luận văn / bài báo của bạn...",
                      en: "Record a key methodological rule, quote, or how you will apply it in your manuscript...",
                      zh: "摘录本书关键方法论准则、原句引文或对您论文设计的启发...",
                    })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-white"
                  />

                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer transition"
                  >
                    {tx({
                      vi: "Lưu Ghi chú Đọc sách",
                      en: "Save Reading Note",
                      zh: "保存读书笔记",
                    })}
                  </button>
                </form>

                {thisBookNotes.length === 0 ? (
                  <p className="text-xs text-slate-500 text-center py-4">
                    {tx({
                      vi: "Chưa có ghi chú nào cho đầu sách này.",
                      en: "No saved reading notes for this book yet.",
                      zh: "本书暂无保存的阅读笔记。",
                    })}
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {thisBookNotes.map((n) => (
                      <div
                        key={n.id}
                        className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[10px] font-bold">
                              {pickAcademyTri(lang, BOOK_NOTE_TAG_LABELS[n.tag])}
                            </span>
                            {n.pageOrChapter && (
                              <span className="font-mono text-[11px] text-slate-500">
                                {n.pageOrChapter}
                              </span>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => onDeleteNote(n.id)}
                            className="text-rose-500 hover:text-rose-700 p-1 cursor-pointer"
                            title={tx({ vi: "Xóa", en: "Delete", zh: "删除" })}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 whitespace-pre-line leading-relaxed">
                          {n.note}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Related Books Shelf (VNEconomics 5-Col PDP Carousel Grid) */}
      {relatedBooks.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-serif text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
            {tx({
              vi: "Sách Chuyên khảo Cùng Trường phái Phương pháp",
              en: "Related Monographs in This Methodological Paradigm",
              zh: "同方法学流派推荐专著",
            })}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {relatedBooks.map((rb) => (
              <Link
                key={rb.id}
                href={localizePath(`/hoc-vien/sach/${rb.id}`)}
                className="group rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden hover:border-[#146EBE] hover:shadow-md transition flex flex-col justify-between"
              >
                <div className="bg-slate-100/90 dark:bg-slate-950 p-2.5">
                  <AcademicBookCover
                    book={rb}
                    savedInShelf={shelfEntries.some((e) => e.bookSlug === rb.id)}
                  />
                </div>
                <div className="p-3 space-y-1.5">
                  <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-[#146EBE] line-clamp-2">
                    {getBookDisplayTitle(rb, lang)}
                  </div>
                  <div className="text-[11px] font-bold text-[#146EBE] dark:text-emerald-400 truncate">
                    {rb.isOpenAccess
                      ? tx({ vi: "Miễn phí 0đ", en: "Free $0", zh: "免费 ¥0" })
                      : `${rb.year}`}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

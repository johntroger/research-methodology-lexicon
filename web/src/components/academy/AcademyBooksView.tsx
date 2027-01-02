"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Award,
  BookMarked,
  BookOpen,
  Check,
  CheckCircle2,
  Circle,
  Compass,
  Copy,
  Download,
  ExternalLink,
  Filter,
  Globe,
  LayoutGrid,
  List,
  NotebookPen,
  Plus,
  Quote,
  RotateCcw,
  Search,
  Sparkles,
  Star,
  Sunrise,
  Trash2,
  Unlock,
  X,
} from "lucide-react";
import GlossaryLink from "@/components/GlossaryLink";
import { useLanguage } from "@/lib/i18n";
import { removeVietnameseTones } from "@/lib/vietnamese-normalizer";
import {
  ACADEMY_BOOKS,
  BOOK_NOTE_TAG_LABELS,
  BOOK_STATUS_LABELS,
  LEVEL_LABELS,
  OPEN_BOOK_REPOSITORIES,
  PARADIGM_LABELS,
  addBookReadingNote,
  addCustomBookToShelf,
  calculateScholarReaderRank,
  claimDailyReadingQuestBonus,
  clearCitationCart,
  completeDailyReadingCheckin,
  deleteBookReadingNote,
  getAcademyBookBySlug,
  getBookDisplayAuthors,
  getBookDisplayPublisher,
  getBookDisplayTitle,
  getBookRelatedCourseCode,
  loadBookNotes,
  loadBookshelfEntries,
  loadCitationCartSlugs,
  loadDailyReadingQuests,
  logBookReadingProgress,
  pickAcademyTri,
  removeShelfEntry,
  resolveShelfEntryDisplay,
  saveCatalogBookToShelf,
  toggleBookInCitationCart,
  type AcademyBook,
  type AcademyLevel,
  type AcademyParadigm,
  type BookNoteTag,
  type BookReadingNote,
  type BookReadingStatus,
  type BookshelfEntry,
  type DailyReadingQuests,
  type OpenBookRepository,
} from "@/lib/academy";
import AcademicBookCover from "./books/AcademicBookCover";
import AcademyBookDetailView from "./books/AcademyBookDetailView";

type LibraryMainTab = "catalog" | "bookshelf" | "oer";
type AccessFilter = "all" | "open_access" | "vietnam" | "saved";
type BookSortOption = "recommended" | "open_first" | "newest" | "title_az";
type CatalogViewMode = "shelf" | "scholarly";

interface AcademyBooksViewProps {
  initialBookSlug?: string;
}

export default function AcademyBooksView({
  initialBookSlug,
}: AcademyBooksViewProps) {
  const { lang, tx, localizePath } = useLanguage();
  const router = useRouter();

  const [mainTab, setMainTab] = useState<LibraryMainTab>("catalog");
  const [query, setQuery] = useState("");
  const [accessFilter, setAccessFilter] = useState<AccessFilter>("all");
  const [paradigm, setParadigm] = useState<AcademyParadigm | "all">("all");
  const [level, setLevel] = useState<AcademyLevel | "all">("all");
  const [sortBy, setSortBy] = useState<BookSortOption>("recommended");
  const [viewMode, setViewMode] = useState<CatalogViewMode>("shelf");

  // OER Directory filter
  const [oerCategory, setOerCategory] = useState<
    "all" | OpenBookRepository["category"]
  >("all");
  const [oerQuery, setOerQuery] = useState("");

  // Personal Bookshelf state
  const [shelfEntries, setShelfEntries] = useState<BookshelfEntry[]>([]);
  const [bookNotes, setBookNotes] = useState<BookReadingNote[]>([]);
  const [quests, setQuests] = useState<DailyReadingQuests>(() =>
    loadDailyReadingQuests(),
  );
  const [citationCart, setCitationCart] = useState<string[]>([]);
  const [shelfFilter, setShelfFilter] = useState<"all" | BookReadingStatus>(
    "all",
  );

  // Modals & Drawers
  const [cartOpen, setCartOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toast, setToast] = useState<string>("");

  // Add Custom Book Modal
  const [customModalOpen, setCustomModalOpen] = useState(false);
  const [customTitle, setCustomTitle] = useState("");
  const [customAuthor, setCustomAuthor] = useState("");
  const [customStatus, setCustomStatus] =
    useState<BookReadingStatus>("reading");
  const [customGoal, setCustomGoal] = useState("");

  // Add Reading Note Modal (from Bookshelf tab)
  const [noteModalOpen, setNoteModalOpen] = useState(false);
  const [noteBookId, setNoteBookId] = useState("");
  const [noteTag, setNoteTag] = useState<BookNoteTag>("insight");
  const [noteRating, setNoteRating] = useState<number>(5);
  const [noteChapter, setNoteChapter] = useState("");
  const [noteBody, setNoteBody] = useState("");

  useEffect(() => {
    setShelfEntries(loadBookshelfEntries());
    setBookNotes(loadBookNotes());
    setQuests(loadDailyReadingQuests());
    setCitationCart(loadCitationCartSlugs());
  }, []);

  const showToastMsg = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((cur) => (cur === msg ? "" : cur)), 2800);
  };

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(key);
    window.setTimeout(() => setCopiedId(null), 2000);
  };

  // Reader Rank & EXP calculation
  const totalReadingExp = useMemo(() => {
    const bookExp = shelfEntries.reduce(
      (sum, b) => sum + (b.readingExp || 0),
      0,
    );
    return bookExp + (quests.bonusExpTotal || 0);
  }, [shelfEntries, quests.bonusExpTotal]);

  const readerRank = useMemo(
    () => calculateScholarReaderRank(totalReadingExp),
    [totalReadingExp],
  );

  const savedSlugSet = useMemo(
    () =>
      new Set(
        shelfEntries.map((e) => e.bookSlug).filter((s): s is string => Boolean(s)),
      ),
    [shelfEntries],
  );

  // Handlers shared with Detail View & Catalog
  const handleSaveCatalogBook = (
    book: AcademyBook,
    status: BookReadingStatus = "reading",
  ) => {
    const next = saveCatalogBookToShelf(book, status);
    setShelfEntries(next);
    showToastMsg(
      tx({
        vi: `Đã cập nhật "${getBookDisplayTitle(book, lang)}" trong Tủ sách của tôi ✓`,
        en: `Saved "${getBookDisplayTitle(book, lang)}" in My Bookshelf ✓`,
        zh: `已将《${getBookDisplayTitle(book, lang)}》更新至个人书架 ✓`,
      }),
    );
  };

  const handleLogReadingSession = (entryId: string) => {
    const res = logBookReadingProgress(entryId, 15);
    setShelfEntries(res.entries);
    setQuests(res.quests);
    showToastMsg(
      tx({
        vi: `+15% tiến độ đọc & +${res.gainedExp} Reading EXP!`,
        en: `Logged +15% reading progress (+${res.gainedExp} Reading EXP)!`,
        zh: `记录 +15% 阅读进度，获得 +${res.gainedExp} 阅读经验！`,
      }),
    );
  };

  const handleToggleCitationCart = (slug: string) => {
    const next = toggleBookInCitationCart(slug);
    setCitationCart(next);
  };

  const handleAddReadingNote = (params: {
    bookId: string;
    bookSlug?: string;
    bookTitle: string;
    tag: BookNoteTag;
    rating: number;
    pageOrChapter: string;
    note: string;
  }) => {
    const res = addBookReadingNote(params);
    setBookNotes(res.notes);
    setQuests(res.quests);
    setShelfEntries(loadBookshelfEntries());
    showToastMsg(
      tx({
        vi: "Đã lưu ghi chú đọc sách (+20 Reading EXP) ✓",
        en: "Saved reading reflection (+20 Reading EXP) ✓",
        zh: "已保存精读笔记 (+20 阅读经验) ✓",
      }),
    );
  };

  const handleDeleteNote = (noteId: string) => {
    setBookNotes(deleteBookReadingNote(noteId));
  };

  // Cart items resolved
  const cartBooks = useMemo(
    () =>
      citationCart
        .map((s) => ACADEMY_BOOKS.find((b) => b.id === s))
        .filter((b): b is AcademyBook => Boolean(b)),
    [citationCart],
  );

  const handleDownloadCartBibtex = () => {
    if (cartBooks.length === 0) return;
    const content = cartBooks.map((b) => b.bibtex).join("\n\n") + "\n";
    const blob = new Blob([content], {
      type: "application/x-bibtex;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "research-methodology-books.bib";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleDownloadCartMarkdown = () => {
    if (cartBooks.length === 0) return;
    const lines = [
      `# ${tx({ vi: "Danh mục Sách Phương pháp Nghiên cứu Khoa học", en: "Research Methodology Reading List", zh: "科学研究方法核心书单" })}`,
      "",
      ...cartBooks.map(
        (b, idx) =>
          `## ${idx + 1}. ${getBookDisplayTitle(b, lang)} (${b.year})\n- **Authors:** ${getBookDisplayAuthors(b, lang)}\n- **Publisher:** ${getBookDisplayPublisher(b, lang)} (${b.edition})\n- **APA 7th:** ${b.apaCitation}\n- **URL:** ${b.officialUrl}\n`,
      ),
    ];
    const blob = new Blob([lines.join("\n")], {
      type: "text/markdown;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "methodology-reading-list.md";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  // Slide-over Citation Cart Drawer JSX
  const cartDrawerJsx = cartOpen ? (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-xs">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 h-full shadow-2xl border-l border-slate-200 dark:border-slate-800 flex flex-col">
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="font-serif text-base sm:text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Quote className="w-5 h-5 text-emerald-600" />
            <span>
              {tx({
                vi: `Giỏ Trích dẫn APA & BibTeX (${cartBooks.length})`,
                en: `APA & BibTeX Citation Cart (${cartBooks.length})`,
                zh: `APA 与 BibTeX 批量引文清单 (${cartBooks.length})`,
              })}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {cartBooks.length === 0 ? (
            <div className="text-center py-12 text-xs text-slate-500 space-y-2">
              <BookMarked className="w-10 h-10 mx-auto text-slate-300 dark:text-slate-700" />
              <p>
                {tx({
                  vi: "Giỏ trích dẫn đang trống. Hãy chọn các đầu sách bạn dùng trong luận văn / bài báo để xuất danh mục APA 7th hoặc file .bib cho Zotero / Overleaf!",
                  en: "Your citation cart is empty. Add methodology books to batch-export APA 7th references or a Zotero/Overleaf .bib file!",
                  zh: "引文清单为空。请勾选论文所需的方法学专著，一键批量导出 APA 7th 参考文献或 Zotero / Overleaf 适用的 .bib 文件！",
                })}
              </p>
            </div>
          ) : (
            cartBooks.map((cb) => (
              <div
                key={cb.id}
                className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex items-start justify-between gap-3"
              >
                <div className="min-w-0 space-y-1">
                  <Link
                    href={localizePath(`/hoc-vien/sach/${cb.id}`)}
                    onClick={() => setCartOpen(false)}
                    className="text-xs font-serif font-bold text-slate-900 dark:text-white hover:text-emerald-700 line-clamp-2"
                  >
                    {getBookDisplayTitle(cb, lang)}
                  </Link>
                  <div className="text-[11px] text-slate-500 font-mono">
                    {getBookDisplayAuthors(cb, lang)} ({cb.year})
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleToggleCitationCart(cb.id)}
                  className="p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950 rounded-lg shrink-0 cursor-pointer"
                  title={tx({
                    vi: "Xóa khỏi giỏ",
                    en: "Remove",
                    zh: "移除",
                  })}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {cartBooks.length > 0 && (
          <div className="p-5 border-t border-slate-200 dark:border-slate-800 space-y-2.5 bg-slate-50 dark:bg-slate-950">
            <button
              type="button"
              onClick={() =>
                handleCopy(
                  "cart-apa",
                  cartBooks
                    .map((b) => b.apaCitation)
                    .sort((a, b) => a.localeCompare(b))
                    .join("\n\n"),
                )
              }
              className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer transition"
            >
              {copiedId === "cart-apa" ? (
                <Check className="w-4 h-4" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
              <span>
                {copiedId === "cart-apa"
                  ? tx({
                      vi: "Đã chép toàn bộ Danh mục APA 7th!",
                      en: "Copied All APA 7th Citations!",
                      zh: "已复制全部 APA 7th 参考文献！",
                    })
                  : tx({
                      vi: "Chép Toàn bộ Danh mục APA 7th (A–Z)",
                      en: "Copy Combined APA 7th Bibliography (A-Z)",
                      zh: "一键复制全部 APA 7th 参考文献 (A–Z)",
                    })}
              </span>
            </button>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleDownloadCartBibtex}
                className="py-2 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-emerald-500 text-xs font-mono font-bold text-slate-800 dark:text-slate-200 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>.bib (Zotero)</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadCartMarkdown}
                className="py-2 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-emerald-500 text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Reading .md</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setCitationCart(clearCitationCart())}
              className="w-full text-center text-[11px] font-semibold text-slate-400 hover:text-rose-500 pt-1 cursor-pointer"
            >
              {tx({
                vi: "Xóa toàn bộ giỏ trích dẫn",
                en: "Clear citation cart",
                zh: "清空引文清单",
              })}
            </button>
          </div>
        )}
      </div>
    </div>
  ) : null;

  // =========================================================================
  // CATALOG FILTERING & SORTING
  // =========================================================================
  const paradigmCounts = useMemo(() => {
    const counts: Record<string, number> = { all: ACADEMY_BOOKS.length };
    for (const b of ACADEMY_BOOKS) {
      counts[b.paradigm] = (counts[b.paradigm] || 0) + 1;
    }
    return counts;
  }, []);

  const openAccessCount = useMemo(
    () => ACADEMY_BOOKS.filter((b) => b.isOpenAccess).length,
    [],
  );
  const vietnamBooksCount = useMemo(
    () => ACADEMY_BOOKS.filter((b) => b.origin === "vietnam").length,
    [],
  );

  const filteredBooks = useMemo(() => {
    const q = removeVietnameseTones(query.trim().toLowerCase());
    const list = ACADEMY_BOOKS.filter((b) => {
      if (paradigm !== "all" && b.paradigm !== paradigm) return false;
      if (level !== "all" && b.level !== level) return false;
      if (accessFilter === "open_access" && !b.isOpenAccess) return false;
      if (accessFilter === "vietnam" && b.origin !== "vietnam") return false;
      if (accessFilter === "saved" && !savedSlugSet.has(b.id)) return false;
      if (q) {
        const hay = removeVietnameseTones(
          [
            getBookDisplayTitle(b, lang),
            b.title,
            getBookDisplayAuthors(b, lang),
            b.authors,
            getBookDisplayPublisher(b, lang),
            pickAcademyTri(lang, b.subtitleOrZhNote),
            pickAcademyTri(lang, b.summary),
            ...b.dictionarySlugs,
          ]
            .join(" ")
            .toLowerCase(),
        );
        return q
          .split(/\s+/)
          .filter(Boolean)
          .every((tok) => hay.includes(tok));
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === "open_first") {
      sorted.sort(
        (a, b) =>
          Number(b.isOpenAccess) - Number(a.isOpenAccess) || b.year - a.year,
      );
    } else if (sortBy === "newest") {
      sorted.sort((a, b) => b.year - a.year);
    } else if (sortBy === "title_az") {
      sorted.sort((a, b) =>
        getBookDisplayTitle(a, lang).localeCompare(
          getBookDisplayTitle(b, lang),
        ),
      );
    }
    return sorted;
  }, [
    query,
    paradigm,
    level,
    accessFilter,
    sortBy,
    savedSlugSet,
    lang,
  ]);

  const filteredOer = useMemo(() => {
    const q = removeVietnameseTones(oerQuery.trim().toLowerCase());
    return OPEN_BOOK_REPOSITORIES.filter((item) => {
      if (oerCategory !== "all" && item.category !== oerCategory) return false;
      if (!q) return true;
      const hay = removeVietnameseTones(
        `${item.name} ${item.license} ${pickAcademyTri(lang, item.categoryLabel)} ${pickAcademyTri(lang, item.description)}`.toLowerCase(),
      );
      return hay.includes(q);
    });
  }, [oerCategory, oerQuery, lang]);

  const filteredShelfEntries = useMemo(
    () =>
      shelfEntries.filter(
        (e) => shelfFilter === "all" || e.status === shelfFilter,
      ),
    [shelfEntries, shelfFilter],
  );

  const questsDoneCount =
    (quests.checkinDone ? 1 : 0) +
    (quests.readSessions >= 1 ? 1 : 0) +
    (quests.notesWritten >= 1 ? 1 : 0);

  // =========================================================================
  // DEDICATED BOOK DETAIL ROUTE (/hoc-vien/sach/[slug])
  // =========================================================================
  if (initialBookSlug) {
    const activeBook = getAcademyBookBySlug(initialBookSlug);
    if (!activeBook) {
      return (
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-10 text-center space-y-3">
          <div className="text-sm font-bold text-slate-800 dark:text-slate-200">
            {tx({
              vi: "Không tìm thấy đầu sách yêu cầu.",
              en: "Requested book not found.",
              zh: "未找到所请求的学术专著。",
            })}
          </div>
          <Link
            href={localizePath("/hoc-vien/sach")}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-extrabold"
          >
            {tx({
              vi: "Quay lại Thư viện Sách",
              en: "Back to Book Library",
              zh: "返回方法学书库",
            })}
          </Link>
        </div>
      );
    }

    return (
      <>
        {toast && (
          <div className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold shadow-xl border border-slate-700">
            {toast}
          </div>
        )}
        <AcademyBookDetailView
          book={activeBook}
          shelfEntries={shelfEntries}
          bookNotes={bookNotes}
          citationCart={citationCart}
          onOpenCartDrawer={() => setCartOpen(true)}
          onSaveToShelf={handleSaveCatalogBook}
          onLogProgress={handleLogReadingSession}
          onToggleCart={handleToggleCitationCart}
          onAddNote={handleAddReadingNote}
          onDeleteNote={handleDeleteNote}
        />
        {cartDrawerJsx}
      </>
    );
  }

  return (
    <div className="space-y-6">
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold shadow-xl border border-slate-700">
          {toast}
        </div>
      )}

      {/* 1. VNECONOMICS KNOWLEDGE MALL HERO BANNER + SEARCH + BOOKSHELF & CITATION CART */}
      <section className="rounded-2xl bg-gradient-to-r from-[#146EBE] to-[#0F766E] text-white p-6 sm:p-8 flex flex-col xl:flex-row xl:items-center justify-between gap-5 shadow-sm">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider bg-white/15 px-3 py-1 rounded-full">
            <BookOpen className="w-3.5 h-3.5 text-amber-300" />
            <span>
              {tx({
                vi: "VNE Research Knowledge Mall • 0đ Tiền Thật",
                en: "VNE Research Knowledge Mall • $0 Real Money",
                zh: "VNE 科研知识商城 • 零成本开放学术书库",
              })}
            </span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold leading-snug">
            {tx({
              vi: `Sàn Sách Phương pháp Nghiên cứu, Giáo trình & Học liệu Mở (${ACADEMY_BOOKS.length} đầu sách)`,
              en: `Research Methodology Books, Textbooks & Open Monographs (${ACADEMY_BOOKS.length} items)`,
              zh: `科学研究方法专著、权威教材与开放学术书库（${ACADEMY_BOOKS.length} 部）`,
            })}
          </h2>
          <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
            {tx({
              vi: `Chọn ${openAccessCount} sách mở 0đ đọc toàn văn hợp pháp, tra cứu chương tinh hoa 24 đầu sách kinh điển, lưu vào Tủ sách của tôi và gom Giỏ Trích dẫn APA 7th / BibTeX.`,
              en: `Read ${openAccessCount} legal free ($0) Open-Access editions, explore must-read chapters across 24 classics, track notes in My Bookshelf, and batch-export APA 7th / BibTeX.`,
              zh: `免费在线阅读 ${openAccessCount} 部合法开放获取全文，查阅 24 部经典必读章节，在个人书架记录进度并一键导出 APA 7th / BibTeX。`,
            })}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full xl:w-auto">
          <div className="relative flex-1 sm:w-64 xl:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                if (mainTab !== "catalog") setMainTab("catalog");
              }}
              placeholder={tx({
                vi: "Tìm sách, giáo trình, tác giả...",
                en: "Search books, textbooks, authors...",
                zh: "搜索图书、教材、作者...",
              })}
              className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-white text-slate-900 text-xs sm:text-sm focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() =>
              setMainTab((cur) =>
                cur === "bookshelf" ? "catalog" : "bookshelf",
              )
            }
            className={`px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-bold inline-flex items-center gap-2 shrink-0 cursor-pointer transition ${
              mainTab === "bookshelf"
                ? "bg-white text-[#146EBE] border-white shadow-sm"
                : "bg-white/15 hover:bg-white/25 border-white/25 text-white"
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>
              {tx({
                vi: `Tủ sách của tôi${shelfEntries.length > 0 ? ` (${shelfEntries.length})` : ""}`,
                en: `My Bookshelf${shelfEntries.length > 0 ? ` (${shelfEntries.length})` : ""}`,
                zh: `个人书架${shelfEntries.length > 0 ? ` (${shelfEntries.length})` : ""}`,
              })}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs sm:text-sm inline-flex items-center gap-2 shrink-0 shadow-sm cursor-pointer transition"
          >
            <Quote className="w-4 h-4" />
            <span>
              {tx({
                vi: `Giỏ Trích dẫn (${citationCart.length})`,
                en: `Citation Cart (${citationCart.length})`,
                zh: `引文清单 (${citationCart.length})`,
              })}
            </span>
          </button>
        </div>
      </section>

      {/* 2. SUB-SPACE SWITCHER TABS */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        {(
          [
            {
              id: "catalog" as const,
              Icon: BookOpen,
              label: tx({
                vi: `Sàn Sách & Giáo trình Phương pháp (${ACADEMY_BOOKS.length})`,
                en: `Methodology Book Mall (${ACADEMY_BOOKS.length})`,
                zh: `方法学专著与教材库 (${ACADEMY_BOOKS.length})`,
              }),
            },
            {
              id: "bookshelf" as const,
              Icon: BookMarked,
              label: tx({
                vi: `Tủ sách Cá nhân & Nhiệm vụ Đọc (${shelfEntries.length} sách • ${bookNotes.length} ghi chú)`,
                en: `My Bookshelf & Reading Quests (${shelfEntries.length} books • ${bookNotes.length} notes)`,
                zh: `个人书架与每日阅读任务 (${shelfEntries.length} 本 • ${bookNotes.length} 条笔记)`,
              }),
            },
            {
              id: "oer" as const,
              Icon: Globe,
              label: tx({
                vi: `Danh bạ Kho Học liệu Mở Toàn cầu (${OPEN_BOOK_REPOSITORIES.length} OER)`,
                en: `Global Open Textbook Repositories (${OPEN_BOOK_REPOSITORIES.length} OER)`,
                zh: `全球开放教材与专著资源库 (${OPEN_BOOK_REPOSITORIES.length} OER)`,
              }),
            },
          ] as const
        ).map(({ id, Icon, label }) => {
          const active = mainTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setMainTab(id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition cursor-pointer ${
                active
                  ? "bg-[#146EBE] text-white border-[#146EBE] shadow-2xs"
                  : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-[#146EBE]"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {/* =================================================================== */}
      {/* VIEW 1: 12-COL VNECONOMICS BOOK MARKETPLACE & SCHOLARLY CATALOG     */}
      {/* =================================================================== */}
      {mainTab === "catalog" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Filter Sidebar (3 cols) */}
          <aside className="lg:col-span-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-6 lg:sticky lg:top-20 shadow-2xs">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <span className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <Filter className="w-4 h-4 text-[#146EBE]" />
                <span>
                  {tx({
                    vi: "Bộ lọc Sàn Tri thức",
                    en: "Knowledge Mall Filters",
                    zh: "知识书库筛选",
                  })}
                </span>
              </span>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono tabular-nums text-amber-600 dark:text-amber-400 font-bold">
                  {totalReadingExp} EXP
                </span>
                {(accessFilter !== "all" ||
                  paradigm !== "all" ||
                  level !== "all" ||
                  query !== "") && (
                  <button
                    type="button"
                    onClick={() => {
                      setAccessFilter("all");
                      setParadigm("all");
                      setLevel("all");
                      setQuery("");
                    }}
                    className="text-[11px] font-bold text-[#146EBE] hover:underline inline-flex items-center gap-0.5 cursor-pointer"
                    title={tx({ vi: "Đặt lại", en: "Reset", zh: "重置" })}
                  >
                    <RotateCcw className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>

            {/* Access / Origin Filter */}
            <div className="space-y-1.5">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                {tx({
                  vi: "Hình thức Truy cập",
                  en: "Access & Collection",
                  zh: "获取方式与馆藏",
                })}
              </div>
              <div className="space-y-1">
                {(
                  [
                    {
                      id: "all" as const,
                      label: tx({
                        vi: "Tất cả đầu sách",
                        en: "All Monographs",
                        zh: "全部学术藏书",
                      }),
                      count: ACADEMY_BOOKS.length,
                    },
                    {
                      id: "open_access" as const,
                      label: tx({
                        vi: "Sách Mở 0đ (Open-Access)",
                        en: "Free Open-Access ($0)",
                        zh: "免费开放全文 (¥0)",
                      }),
                      count: openAccessCount,
                    },
                    {
                      id: "vietnam" as const,
                      label: tx({
                        vi: "Giáo trình & Cẩm nang VN",
                        en: "Vietnamese Classics",
                        zh: "越南本土经典方法教材",
                      }),
                      count: vietnamBooksCount,
                    },
                    {
                      id: "saved" as const,
                      label: tx({
                        vi: "Đã lưu trong Tủ sách",
                        en: "Saved in My Shelf",
                        zh: "已存入我的书架",
                      }),
                      count: savedSlugSet.size,
                    },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setAccessFilter(opt.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs transition cursor-pointer ${
                      accessFilter === opt.id
                        ? "bg-[#146EBE]/10 text-[#146EBE] dark:bg-sky-500/15 dark:text-sky-300 font-bold"
                        : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium"
                    }`}
                  >
                    <span>{opt.label}</span>
                    <span className="font-mono text-[11px] opacity-75">
                      {opt.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* 6 Methodological Paradigms */}
            <div className="space-y-1.5 pt-3 border-t border-slate-100 dark:border-slate-800">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                {tx({
                  vi: "6 Trường phái Phương pháp",
                  en: "Methodological Paradigms",
                  zh: "六大方法学流派",
                })}
              </div>
              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => setParadigm("all")}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs transition cursor-pointer ${
                    paradigm === "all"
                      ? "bg-[#146EBE] text-white font-bold"
                      : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium"
                  }`}
                >
                  <span>
                    {tx({
                      vi: "Tất cả danh mục",
                      en: "All Categories",
                      zh: "全部分类",
                    })}
                  </span>
                  <span className="tabular-nums opacity-75">
                    {paradigmCounts.all}
                  </span>
                </button>
                {(Object.keys(PARADIGM_LABELS) as AcademyParadigm[]).map(
                  (p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setParadigm(p)}
                      className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs text-left transition cursor-pointer ${
                        paradigm === p
                          ? "bg-[#146EBE] text-white font-bold"
                          : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium"
                      }`}
                    >
                      <span className="truncate">
                        {pickAcademyTri(lang, PARADIGM_LABELS[p])}
                      </span>
                      <span className="tabular-nums opacity-75 shrink-0">
                        {paradigmCounts[p] || 0}
                      </span>
                    </button>
                  ),
                )}
              </div>
            </div>

            {/* Academic Level */}
            <div className="space-y-1.5 pt-3 border-t border-slate-100 dark:border-slate-800">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                {tx({
                  vi: "Cấp độ Nghiên cứu",
                  en: "Academic Stage",
                  zh: "适用学术阶段",
                })}
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setLevel("all")}
                  className={`px-2.5 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                    level === "all"
                      ? "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-800 dark:text-emerald-300"
                      : "bg-slate-50 dark:bg-slate-950 border-transparent text-slate-700 dark:text-slate-300"
                  }`}
                >
                  {tx({ vi: "Tất cả", en: "All", zh: "全部" })}
                </button>
                {(Object.keys(LEVEL_LABELS) as AcademyLevel[]).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setLevel(lvl)}
                    className={`px-2.5 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                      level === lvl
                        ? "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-800 dark:text-emerald-300"
                        : "bg-slate-50 dark:bg-slate-950 border-transparent text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {pickAcademyTri(lang, LEVEL_LABELS[lvl])}
                  </button>
                ))}
              </div>
            </div>

            {/* Scholar Reader Rank Promo Box */}
            <div className="p-3.5 rounded-2xl bg-amber-50/80 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-900/70 text-xs space-y-2">
              <div className="font-extrabold text-amber-900 dark:text-amber-300 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-amber-600" />
                  <span>Lv.{readerRank.level}</span>
                </span>
                <span className="font-mono">{totalReadingExp} EXP</span>
              </div>
              <div className="font-bold text-slate-900 dark:text-white">
                {pickAcademyTri(lang, readerRank.title)}
              </div>
              <button
                type="button"
                onClick={() => setMainTab("bookshelf")}
                className="text-emerald-700 dark:text-emerald-400 font-extrabold hover:underline cursor-pointer"
              >
                {tx({
                  vi: "Mở Nhiệm vụ Đọc sách hằng ngày →",
                  en: "Open Daily Reading Quests →",
                  zh: "前往每日阅读打卡任务 →",
                })}
              </button>
            </div>
          </aside>

          {/* Right Book Shelf (9 cols) */}
          <div className="lg:col-span-9 space-y-4">
            {/* Sort & View Mode Toolbar */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
                {tx({
                  vi: `Hiển thị ${filteredBooks.length} sản phẩm`,
                  en: `Showing ${filteredBooks.length} books`,
                  zh: `共显示 ${filteredBooks.length} 部专著`,
                })}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-slate-500 mr-0.5">
                    {tx({ vi: "Sắp xếp:", en: "Sort:", zh: "排序：" })}
                  </span>
                  {(
                    [
                      {
                        id: "recommended" as const,
                        label: tx({
                          vi: "Phổ biến nhất",
                          en: "Most Popular",
                          zh: "最受欢迎",
                        }),
                      },
                      {
                        id: "open_first" as const,
                        label: tx({
                          vi: "Miễn phí 0đ trước",
                          en: "Free ($0) First",
                          zh: "免费（¥0）优先",
                        }),
                      },
                      {
                        id: "newest" as const,
                        label: tx({
                          vi: "Mới nhất",
                          en: "Newest",
                          zh: "最新出版",
                        }),
                      },
                      {
                        id: "title_az" as const,
                        label: tx({
                          vi: "Tên A–Z",
                          en: "Title A–Z",
                          zh: "标题 A–Z",
                        }),
                      },
                    ] as const
                  ).map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSortBy(s.id)}
                      className={`px-3 py-1.5 rounded-lg font-semibold transition cursor-pointer ${
                        sortBy === s.id
                          ? "bg-[#146EBE] text-white"
                          : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setViewMode("shelf")}
                    className={`p-1.5 cursor-pointer ${
                      viewMode === "shelf"
                        ? "bg-[#146EBE] text-white"
                        : "bg-white dark:bg-slate-900 text-slate-500"
                    }`}
                    title={tx({
                      vi: "Kệ bìa sách 3:4",
                      en: "3:4 Cover Shelf",
                      zh: "封面书架视图",
                    })}
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("scholarly")}
                    className={`p-1.5 cursor-pointer ${
                      viewMode === "scholarly"
                        ? "bg-[#146EBE] text-white"
                        : "bg-white dark:bg-slate-900 text-slate-500"
                    }`}
                    title={tx({
                      vi: "Chi tiết chương & trích dẫn",
                      en: "Detailed Chapter & Citation Cards",
                      zh: "章节导读详情视图",
                    })}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {filteredBooks.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-10 text-center space-y-2">
                <BookOpen className="w-8 h-8 text-emerald-400 mx-auto" />
                <div className="text-sm font-bold text-slate-800 dark:text-slate-200">
                  {tx({
                    vi: "Không có đầu sách nào khớp bộ lọc hiện tại.",
                    en: "No books match your current filters.",
                    zh: "当前筛选条件下未找到匹配书籍。",
                  })}
                </div>
              </div>
            ) : viewMode === "shelf" ? (
              /* MODE A: VNECONOMICS 3:4 VISUAL COVER MARKETPLACE GRID */
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4">
                {filteredBooks.map((book) => {
                  const saved = savedSlugSet.has(book.id);
                  const inCart = citationCart.includes(book.id);
                  const title = getBookDisplayTitle(book, lang);
                  const authors = getBookDisplayAuthors(book, lang);
                  const courseCode = getBookRelatedCourseCode(book);
                  const ratingVal = book.isOpenAccess ? "4.9" : "4.8";

                  return (
                    <article
                      key={book.id}
                      className="group rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden hover:shadow-lg hover:border-[#146EBE] transition-all flex flex-col justify-between"
                    >
                      <Link
                        href={localizePath(`/hoc-vien/sach/${book.id}`)}
                        className="block"
                      >
                        {/* Book Cover Aspect 3:4 + Top Overlay Badges (VNEconomics style) */}
                        <div className="relative bg-slate-100/90 dark:bg-slate-950 p-3 overflow-hidden">
                          <div className="group-hover:scale-105 transition-transform duration-300">
                            <AcademicBookCover
                              book={book}
                              savedInShelf={saved}
                              showTopBadges={false}
                            />
                          </div>

                          <div className="absolute top-2 inset-x-2 flex items-center justify-between gap-1.5 pointer-events-none">
                            <span
                              className={`shrink-0 px-2 py-0.5 rounded text-[10px] font-bold uppercase shadow-sm ${
                                book.isOpenAccess
                                  ? "bg-emerald-600 text-white"
                                  : "bg-amber-400 text-slate-950"
                              }`}
                            >
                              {book.isOpenAccess
                                ? tx({ vi: "Miễn phí 0đ", en: "Free $0", zh: "免费 ¥0" })
                                : `${book.year}`}
                            </span>

                            <span
                              className={`min-w-0 max-w-[105px] truncate px-1.5 py-0.5 rounded text-[9px] font-bold shadow-sm ${
                                saved
                                  ? "bg-slate-900/90 text-amber-300 border border-amber-400/40"
                                  : "bg-white/95 text-[#146EBE] border border-[#146EBE]/30"
                              }`}
                            >
                              {saved
                                ? tx({ vi: "Đã lưu ✓", en: "Saved ✓", zh: "已收藏 ✓" })
                                : `#${courseCode}`}
                            </span>
                          </div>
                        </div>

                        <div className="p-3.5 space-y-1.5">
                          <div className="text-[10px] font-semibold uppercase tracking-wide text-teal-700 dark:text-teal-400 truncate">
                            {pickAcademyTri(
                              lang,
                              PARADIGM_LABELS[book.paradigm],
                            )}
                          </div>
                          <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white group-hover:text-[#146EBE] line-clamp-2 min-h-[2.5rem]">
                            {title}
                          </h3>
                          <div className="flex items-center justify-between gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums pt-0.5">
                            <span className="inline-flex items-center gap-0.5 text-amber-500 font-semibold shrink-0">
                              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />{" "}
                              {ratingVal}
                            </span>
                            <span className="truncate">{authors}</span>
                          </div>
                        </div>
                      </Link>

                      <div className="px-3.5 pb-3.5 pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                        <span className="text-xs sm:text-sm font-extrabold tabular-nums text-[#146EBE] dark:text-emerald-400 truncate">
                          {book.isOpenAccess
                            ? tx({ vi: "0đ Mở", en: "$0 Open", zh: "¥0 开放" })
                            : tx({ vi: "Kinh điển", en: "Classic", zh: "权威经典" })}
                        </span>

                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() =>
                              handleSaveCatalogBook(book, "reading")
                            }
                            title={
                              saved
                                ? tx({
                                    vi: "Đã lưu trong Tủ sách",
                                    en: "Saved in My Bookshelf",
                                    zh: "已存入个人书架",
                                  })
                                : tx({
                                    vi: "Lưu vào Tủ sách của tôi",
                                    en: "Save to My Bookshelf",
                                    zh: "存入个人书架",
                                  })
                            }
                            className={`p-1.5 rounded-lg transition cursor-pointer ${
                              saved
                                ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                                : "bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-600 dark:text-slate-300"
                            }`}
                          >
                            <BookMarked className="w-3.5 h-3.5" />
                          </button>

                          <button
                            type="button"
                            onClick={() => handleToggleCitationCart(book.id)}
                            className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 transition cursor-pointer ${
                              inCart
                                ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                                : "bg-[#146EBE] hover:bg-[#0f5ba0] text-white"
                            }`}
                          >
                            {inCart ? (
                              <CheckCircle2 className="w-3 h-3" />
                            ) : (
                              <Quote className="w-3 h-3" />
                            )}
                            <span>
                              {inCart
                                ? tx({ vi: "Trong giỏ", en: "In Cart", zh: "已加入" })
                                : tx({ vi: "+ Giỏ", en: "+ Cite", zh: "+ 引文" })}
                            </span>
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              /* MODE B: DETAILED SCHOLARLY CHAPTER & CITATION CARDS */
              <div className="space-y-4">
                {filteredBooks.map((book) => {
                  const apaKey = `${book.id}-apa`;
                  const bibKey = `${book.id}-bib`;
                  const saved = savedSlugSet.has(book.id);
                  const title = getBookDisplayTitle(book, lang);
                  const authors = getBookDisplayAuthors(book, lang);
                  const publisher = getBookDisplayPublisher(book, lang);

                  return (
                    <article
                      key={book.id}
                      className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 grid grid-cols-1 sm:grid-cols-12 gap-5 shadow-2xs hover:border-emerald-400 transition"
                    >
                      <Link
                        href={localizePath(`/hoc-vien/sach/${book.id}`)}
                        className="sm:col-span-3 max-w-[180px]"
                      >
                        <AcademicBookCover book={book} savedInShelf={saved} />
                      </Link>

                      <div className="sm:col-span-9 flex flex-col justify-between gap-3">
                        <div className="space-y-2.5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] font-semibold">
                                {pickAcademyTri(
                                  lang,
                                  PARADIGM_LABELS[book.paradigm],
                                )}
                              </span>
                              <span className="px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-[11px] font-semibold">
                                {pickAcademyTri(lang, LEVEL_LABELS[book.level])}
                              </span>
                            </div>
                            {book.isOpenAccess && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[11px] font-bold">
                                <Unlock size={11} />
                                <span>
                                  {tx({
                                    vi: "Đọc Toàn văn Miễn phí",
                                    en: "Free Open-Access",
                                    zh: "合法免费在线全文",
                                  })}
                                </span>
                              </span>
                            )}
                          </div>

                          <div>
                            <Link
                              href={localizePath(`/hoc-vien/sach/${book.id}`)}
                              className="font-serif text-base sm:text-lg font-bold text-slate-900 dark:text-white hover:text-emerald-700 dark:hover:text-emerald-400"
                            >
                              {title}
                            </Link>
                            <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 mt-0.5">
                              {pickAcademyTri(lang, book.subtitleOrZhNote)}
                            </p>
                            <p className="text-xs text-slate-500 font-mono mt-0.5">
                              {authors} · {book.year} ({book.edition}) ·{" "}
                              {publisher}
                            </p>
                          </div>

                          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                            {pickAcademyTri(lang, book.summary)}
                          </p>

                          <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-950/70 p-3 rounded-xl border border-slate-200/80 dark:border-slate-800">
                            {book.coreChapters.map((ch, idx) => (
                              <li key={idx}>• {pickAcademyTri(lang, ch)}</li>
                            ))}
                          </ul>

                          <div className="flex flex-wrap gap-1.5">
                            {book.dictionarySlugs.map((slug) => (
                              <GlossaryLink key={slug} slug={slug} compact />
                            ))}
                          </div>
                        </div>

                        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() =>
                                handleCopy(apaKey, book.apaCitation)
                              }
                              className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1 cursor-pointer"
                            >
                              {copiedId === apaKey ? (
                                <Check size={12} className="text-emerald-600" />
                              ) : (
                                <Quote size={12} />
                              )}
                              <span>
                                {copiedId === apaKey ? "Copied!" : "APA 7th"}
                              </span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleCopy(bibKey, book.bibtex)}
                              className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-mono font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1 cursor-pointer"
                            >
                              {copiedId === bibKey ? (
                                <Check size={12} className="text-emerald-600" />
                              ) : (
                                <Copy size={12} />
                              )}
                              <span>BibTeX</span>
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handleSaveCatalogBook(book, "reading")
                              }
                              className="px-2.5 py-1.5 rounded-lg border border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/40 text-xs font-bold text-emerald-800 dark:text-emerald-300 cursor-pointer"
                            >
                              {saved
                                ? tx({
                                    vi: "✓ Trong Tủ sách",
                                    en: "✓ In Shelf",
                                    zh: "✓ 已在书架",
                                  })
                                : tx({
                                    vi: "+ Lưu Tủ sách",
                                    en: "+ Save Shelf",
                                    zh: "+ 存入书架",
                                  })}
                            </button>
                          </div>

                          <div className="flex items-center gap-2">
                            <Link
                              href={localizePath(`/hoc-vien/sach/${book.id}`)}
                              className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-slate-200 hover:border-emerald-500"
                            >
                              {tx({
                                vi: "Trang chi tiết →",
                                en: "Details & Notes →",
                                zh: "详情与笔记 →",
                              })}
                            </Link>
                            <a
                              href={book.officialUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1 text-white ${
                                book.isOpenAccess
                                  ? "bg-emerald-600 hover:bg-emerald-700"
                                  : "bg-slate-900 dark:bg-slate-700"
                              }`}
                            >
                              <span>
                                {book.isOpenAccess
                                  ? tx({
                                      vi: "Đọc Sách Mở",
                                      en: "Read Free",
                                      zh: "免费阅读",
                                    })
                                  : tx({
                                      vi: "Trang NXB",
                                      en: "Publisher",
                                      zh: "官方页面",
                                    })}
                              </span>
                              <ExternalLink size={12} />
                            </a>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* VIEW 2: PERSONAL BOOKSHELF, DAILY READING QUESTS & REFLECTIONS WALL */}
      {/* =================================================================== */}
      {mainTab === "bookshelf" && (
        <div className="space-y-6">
          {/* Daily Reading Quests HUD (Modeled after VNEconomics DailyReadingQuestsHud.tsx) */}
          <section className="p-4 sm:p-5 rounded-3xl bg-gradient-to-r from-amber-500/10 via-emerald-500/10 to-teal-500/10 dark:from-amber-950/30 dark:via-emerald-950/30 dark:to-slate-900 border border-amber-300/70 dark:border-slate-800 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                  <Sunrise className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-serif font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">
                      {tx({
                        vi: "Nhiệm Vụ Đọc Sách Phương Pháp Mỗi Ngày",
                        en: "Daily Scholarly Reading Quests",
                        zh: "每日方法学精读打卡任务",
                      })}
                    </h3>
                    <span className="px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 text-[10px] font-extrabold">
                      {questsDoneCount}/3{" "}
                      {tx({
                        vi: "Hoàn thành",
                        en: "Completed",
                        zh: "已完成",
                      })}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-mono font-extrabold">
                      Lv.{readerRank.level} •{" "}
                      {pickAcademyTri(lang, readerRank.title)} ({totalReadingExp}
                      /{readerRank.nextThreshold} EXP)
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                    {tx({
                      vi: "Duy trì 3 thói quen đọc sách chuyên khảo mỗi ngày để tích lũy Reading EXP và xây dựng kho trích dẫn cho luận án.",
                      en: "Complete 3 daily reading habits to grow your Scholar Reading EXP and build a permanent dissertation quote bank.",
                      zh: "坚持每日 3 项学术精读习惯，积累阅读经验值（Reading EXP）并沉淀论文专属引文笔记库。",
                    })}
                  </p>
                </div>
              </div>

              {questsDoneCount === 3 && !quests.bonusClaimed && (
                <button
                  type="button"
                  onClick={() => {
                    setQuests(claimDailyReadingQuestBonus());
                    showToastMsg(
                      tx({
                        vi: "+25 Reading EXP thưởng hoàn thành 3/3 nhiệm vụ hôm nay! 🎉",
                        en: "+25 Bonus Reading EXP claimed for completing 3/3 daily quests! 🎉",
                        zh: "已完成今日 3/3 项阅读任务，成功领取 +25 额外阅读经验！🎉",
                      }),
                    );
                  }}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-emerald-600 text-white text-xs font-extrabold flex items-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>
                    {tx({
                      vi: "Nhận Thưởng +25 EXP",
                      en: "Claim +25 Bonus EXP",
                      zh: "领取 +25 经验奖励",
                    })}
                  </span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  if (quests.checkinDone) return;
                  setQuests(completeDailyReadingCheckin());
                  showToastMsg(
                    tx({
                      vi: "Đã điểm danh đọc sách hôm nay (+10 Reading EXP) ✓",
                      en: "Daily reading check-in completed (+10 Reading EXP) ✓",
                      zh: "今日阅读签到成功 (+10 阅读经验) ✓",
                    }),
                  );
                }}
                className={`text-left p-3 rounded-2xl border flex items-center justify-between gap-2 transition ${
                  quests.checkinDone
                    ? "bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200"
                    : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-amber-400 cursor-pointer"
                }`}
              >
                <div>
                  <div className="text-xs font-extrabold">
                    {tx({
                      vi: "1. Điểm danh đọc sách (+10 EXP)",
                      en: "1. Daily Reading Check-in (+10 EXP)",
                      zh: "1. 每日精读签到 (+10 EXP)",
                    })}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {quests.checkinDone
                      ? tx({
                          vi: "Đã hoàn tất hôm nay",
                          en: "Done today",
                          zh: "今日已完成",
                        })
                      : tx({
                          vi: "Bấm để điểm danh",
                          en: "Click to check in",
                          zh: "点击立即签到",
                        })}
                  </div>
                </div>
                {quests.checkinDone ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                ) : (
                  <Circle className="w-4 h-4 text-slate-400 shrink-0" />
                )}
              </button>

              <div
                className={`p-3 rounded-2xl border flex items-center justify-between gap-2 ${
                  quests.readSessions >= 1
                    ? "bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200"
                    : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800"
                }`}
              >
                <div>
                  <div className="text-xs font-extrabold">
                    {tx({
                      vi: "2. Ghi nhận tiến độ đọc (+15%)",
                      en: "2. Log Reading Session (+15%)",
                      zh: "2. 记录阅读进度 (+15%)",
                    })}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {Math.min(1, quests.readSessions)}/1{" "}
                    {tx({
                      vi: "phiên đọc (+15 EXP)",
                      en: "session (+15 EXP)",
                      zh: "次进度 (+15 EXP)",
                    })}
                  </div>
                </div>
                {quests.readSessions >= 1 ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                ) : (
                  <Circle className="w-4 h-4 text-slate-400 shrink-0" />
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  if (shelfEntries.length > 0 && !noteBookId) {
                    setNoteBookId(shelfEntries[0].id);
                  }
                  setNoteModalOpen(true);
                }}
                className={`text-left p-3 rounded-2xl border flex items-center justify-between gap-2 transition cursor-pointer ${
                  quests.notesWritten >= 1
                    ? "bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200"
                    : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-amber-400"
                }`}
              >
                <div>
                  <div className="text-xs font-extrabold">
                    {tx({
                      vi: "3. Viết 1 ghi chú / trích dẫn (+20 EXP)",
                      en: "3. Save 1 Reading Note / Quote (+20 EXP)",
                      zh: "3. 撰写 1 条读书笔记/引语 (+20 EXP)",
                    })}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {Math.min(1, quests.notesWritten)}/1{" "}
                    {tx({
                      vi: "ghi chú hôm nay",
                      en: "note today",
                      zh: "今日笔记",
                    })}
                  </div>
                </div>
                {quests.notesWritten >= 1 ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                ) : (
                  <Circle className="w-4 h-4 text-slate-400 shrink-0" />
                )}
              </button>
            </div>
          </section>

          {/* Bookshelf Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                ["all", "want_to_read", "reading", "completed"] as const
              ).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setShelfFilter(st)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                    shelfFilter === st
                      ? "bg-emerald-600 text-white border-emerald-600"
                      : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800"
                  }`}
                >
                  {st === "all"
                    ? `${tx({ vi: "Tất cả", en: "All Saved", zh: "全部藏书" })} (${shelfEntries.length})`
                    : pickAcademyTri(lang, BOOK_STATUS_LABELS[st])}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setCustomModalOpen(true)}
                className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-emerald-500 text-xs font-bold text-slate-800 dark:text-slate-200 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 text-emerald-600" />
                <span>
                  {tx({
                    vi: "Thêm Sách / Tài liệu Riêng",
                    en: "Add Custom Monograph",
                    zh: "添加自定义参考书",
                  })}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (shelfEntries.length > 0 && !noteBookId) {
                    setNoteBookId(shelfEntries[0].id);
                  }
                  setNoteModalOpen(true);
                }}
                className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <NotebookPen className="w-3.5 h-3.5" />
                <span>
                  {tx({
                    vi: "Viết Ghi chú Đọc sách",
                    en: "Write Reading Note",
                    zh: "撰写读书笔记",
                  })}
                </span>
              </button>
            </div>
          </div>

          {/* 2-Column Bookshelf Grid + Reading Reflections Wall */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-3">
              <h3 className="font-serif font-extrabold text-base text-slate-900 dark:text-white">
                {tx({
                  vi: "Kệ Sách Đang Theo Dõi Tiến Độ",
                  en: "Tracked Monographs & Textbooks",
                  zh: "我的在读与收藏书单",
                })}
              </h3>

              {filteredShelfEntries.length === 0 ? (
                <div className="p-8 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-center space-y-3">
                  <p className="text-xs text-slate-500">
                    {tx({
                      vi: "Tủ sách cá nhân đang trống. Hãy chọn lưu các cuốn sách kinh điển từ Sàn Sách hoặc thêm tài liệu riêng của luận án!",
                      en: "Your personal bookshelf is empty. Save canonical textbooks from the Catalog or add custom thesis references!",
                      zh: "您的个人书架目前为空。请从专著库中收藏经典教材，或手动添加您的学位论文参考专著！",
                    })}
                  </p>
                  <button
                    type="button"
                    onClick={() => setMainTab("catalog")}
                    className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-extrabold cursor-pointer"
                  >
                    {tx({
                      vi: "Khám phá 24 Sách Kinh điển →",
                      en: "Browse 24 Methodology Books →",
                      zh: "浏览 24 部方法学名著 →",
                    })}
                  </button>
                </div>
              ) : (
                filteredShelfEntries.map((entry) => {
                  const info = resolveShelfEntryDisplay(entry, lang);
                  return (
                    <div
                      key={entry.id}
                      className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3 shadow-2xs"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-0.5 min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[10px] font-extrabold">
                              {pickAcademyTri(
                                lang,
                                BOOK_STATUS_LABELS[entry.status],
                              )}
                            </span>
                            <span className="text-[10px] font-mono text-amber-600 dark:text-amber-400 font-bold">
                              {entry.readingExp || 0} EXP
                            </span>
                          </div>
                          {info.catalogBook ? (
                            <Link
                              href={localizePath(
                                `/hoc-vien/sach/${info.catalogBook.id}`,
                              )}
                              className="block font-serif font-bold text-sm sm:text-base text-slate-900 dark:text-white hover:text-emerald-700"
                            >
                              {info.title}
                            </Link>
                          ) : (
                            <div className="font-serif font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                              {info.title}
                            </div>
                          )}
                          <div className="text-xs text-slate-500">
                            {info.author}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            setShelfEntries(removeShelfEntry(entry.id))
                          }
                          className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg cursor-pointer"
                          title={tx({
                            vi: "Xóa khỏi tủ sách",
                            en: "Remove from shelf",
                            zh: "从书架移除",
                          })}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {entry.personalGoal && (
                        <p className="text-xs text-slate-600 dark:text-slate-300 italic bg-slate-50 dark:bg-slate-950 px-3 py-2 rounded-xl">
                          🎯 {entry.personalGoal}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <div className="flex items-center gap-2 flex-1 min-w-[160px]">
                          <div className="flex-1 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                            <div
                              className="h-full bg-emerald-500 transition-all duration-300"
                              style={{ width: `${entry.progressPct}%` }}
                            />
                          </div>
                          <span className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400">
                            {entry.progressPct}%
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5">
                          {entry.progressPct < 100 && (
                            <button
                              type="button"
                              onClick={() =>
                                handleLogReadingSession(entry.id)
                              }
                              className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer"
                            >
                              {tx({
                                vi: "+15% Đọc tiếp",
                                en: "+15% Progress",
                                zh: "+15% 记录进度",
                              })}
                            </button>
                          )}
                          {info.catalogBook && (
                            <button
                              type="button"
                              onClick={() =>
                                router.push(
                                  localizePath(
                                    `/hoc-vien/sach/${info.catalogBook!.id}`,
                                  ),
                                )
                              }
                              className="px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
                            >
                              {tx({
                                vi: "Chi tiết",
                                en: "Details",
                                zh: "详情",
                              })}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Right 5 Cols: Reading Notes & Verbatim Quotes Wall */}
            <div className="lg:col-span-5 space-y-3">
              <h3 className="font-serif font-extrabold text-base text-slate-900 dark:text-white">
                {tx({
                  vi: `Sổ Tay Ghi Chú & Trích Dẫn (${bookNotes.length})`,
                  en: `Reading Reflections & Quote Bank (${bookNotes.length})`,
                  zh: `精读感悟与原句摘录墙 (${bookNotes.length})`,
                })}
              </h3>

              {bookNotes.length === 0 ? (
                <div className="p-6 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-center text-xs text-slate-500">
                  {tx({
                    vi: "Chưa có ghi chú đọc sách nào. Ghi lại số trang & trích dẫn nguyên văn khi đọc giúp bạn viết Tổng quan Tài liệu nhanh gấp 3 lần!",
                    en: "No reading notes yet. Saving chapter/page quotes while reading accelerates Literature Review drafting 3x!",
                    zh: "暂无读书笔记。阅读专著时随手记录章节页码与核心论断，可让文献综述写作效率提升 3 倍！",
                  })}
                </div>
              ) : (
                <div className="space-y-3">
                  {bookNotes.map((n) => (
                    <div
                      key={n.id}
                      className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2 shadow-2xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[10px] font-extrabold">
                          {pickAcademyTri(lang, BOOK_NOTE_TAG_LABELS[n.tag])}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[11px] text-amber-500 font-bold">
                            {"★".repeat(n.rating || 5)}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleDeleteNote(n.id)}
                            className="p-1 text-slate-400 hover:text-rose-500 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      <div className="text-xs font-serif font-bold text-emerald-800 dark:text-emerald-300">
                        📖 {n.bookTitle}
                        {n.pageOrChapter ? ` (${n.pageOrChapter})` : ""}
                      </div>
                      <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 whitespace-pre-line leading-relaxed">
                        {n.note}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* VIEW 3: GLOBAL OPEN TEXTBOOK & MONOGRAPH REPOSITORIES (OER)         */}
      {/* =================================================================== */}
      {mainTab === "oer" && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  {
                    id: "all" as const,
                    label: tx({
                      vi: "Tất cả Kho OER (12)",
                      en: "All Repositories (12)",
                      zh: "全部开放书库 (12)",
                    }),
                  },
                  {
                    id: "textbooks" as const,
                    label: tx({
                      vi: "Giáo trình Đại học Mở",
                      en: "Open Textbooks",
                      zh: "高校开放教材",
                    }),
                  },
                  {
                    id: "monographs" as const,
                    label: tx({
                      vi: "Sách Chuyên khảo Bình duyệt",
                      en: "Open Monographs",
                      zh: "同行评审开放专著",
                    }),
                  },
                  {
                    id: "courseware" as const,
                    label: tx({
                      vi: "Học liệu & Bài giảng Mở",
                      en: "Open Courseware",
                      zh: "名校开放讲义",
                    }),
                  },
                  {
                    id: "library" as const,
                    label: tx({
                      vi: "Thư viện & Khoa học Mở",
                      en: "Library & Preprints",
                      zh: "图书馆与预印本",
                    }),
                  },
                ] as const
              ).map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setOerCategory(c.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                    oerCategory === c.id
                      ? "bg-emerald-600 text-white border-emerald-600"
                      : "bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={oerQuery}
                onChange={(e) => setOerQuery(e.target.value)}
                placeholder={tx({
                  vi: "Tìm kho OER, giấy phép CC...",
                  en: "Filter OER repository...",
                  zh: "检索开放书库名称...",
                })}
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredOer.map((repo) => (
              <a
                key={repo.id}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between gap-4 hover:border-emerald-500 hover:shadow-md transition"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[10px] font-extrabold">
                      {pickAcademyTri(lang, repo.categoryLabel)}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-mono text-[10px] font-bold text-slate-600 dark:text-slate-300">
                      {repo.license}
                    </span>
                  </div>
                  <h3 className="font-serif font-extrabold text-base text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 flex items-center justify-between gap-2">
                    <span>{repo.name}</span>
                    <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 shrink-0" />
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {pickAcademyTri(lang, repo.description)}
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] font-mono text-emerald-700 dark:text-emerald-400">
                  <span className="inline-flex items-center gap-1">
                    <Compass className="w-3.5 h-3.5" />
                    <span>{repo.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</span>
                  </span>
                  <span className="font-sans font-bold">
                    {tx({ vi: "Truy cập →", en: "Visit →", zh: "访问 →" })}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Modal: Add Custom Book to Shelf */}
      {customModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!customTitle.trim()) return;
              const next = addCustomBookToShelf({
                title: customTitle,
                author: customAuthor,
                status: customStatus,
                personalGoal: customGoal,
              });
              setShelfEntries(next);
              setCustomTitle("");
              setCustomAuthor("");
              setCustomGoal("");
              setCustomModalOpen(false);
              showToastMsg(
                tx({
                  vi: "Đã thêm tài liệu riêng vào Tủ sách ✓",
                  en: "Added custom monograph to My Bookshelf ✓",
                  zh: "已将自定义参考书添加至个人书架 ✓",
                }),
              );
            }}
            className="w-full max-w-md rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-2xl space-y-4 text-xs"
          >
            <h3 className="text-base font-serif font-extrabold text-slate-900 dark:text-white">
              {tx({
                vi: "Thêm Sách / Chuyên khảo Riêng vào Tủ sách",
                en: "Add Custom Monograph to My Bookshelf",
                zh: "添加自定义学术专著至个人书架",
              })}
            </h3>
            <div className="space-y-3">
              <div>
                <label className="font-bold block mb-1">
                  {tx({ vi: "Tên sách / chuyên khảo", en: "Book Title", zh: "书名 / 专著名称" })}
                </label>
                <input
                  type="text"
                  required
                  value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                />
              </div>
              <div>
                <label className="font-bold block mb-1">
                  {tx({ vi: "Tác giả & Năm XB", en: "Author(s) & Year", zh: "作者与出版年份" })}
                </label>
                <input
                  type="text"
                  value={customAuthor}
                  onChange={(e) => setCustomAuthor(e.target.value)}
                  placeholder="e.g., Pearl, J. (2009)"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                />
              </div>
              <div>
                <label className="font-bold block mb-1">
                  {tx({ vi: "Trạng thái", en: "Status", zh: "阅读状态" })}
                </label>
                <select
                  value={customStatus}
                  onChange={(e) =>
                    setCustomStatus(e.target.value as BookReadingStatus)
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                >
                  {(
                    ["want_to_read", "reading", "completed"] as BookReadingStatus[]
                  ).map((st) => (
                    <option key={st} value={st}>
                      {pickAcademyTri(lang, BOOK_STATUS_LABELS[st])}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="font-bold block mb-1">
                  {tx({
                    vi: "Mục tiêu đọc cho luận án (tùy chọn)",
                    en: "Reading Goal for Thesis (optional)",
                    zh: "针对论文的阅读目标（选填）",
                  })}
                </label>
                <input
                  type="text"
                  value={customGoal}
                  onChange={(e) => setCustomGoal(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setCustomModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 font-bold cursor-pointer"
              >
                {tx({ vi: "Hủy", en: "Cancel", zh: "取消" })}
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-emerald-600 text-white font-extrabold cursor-pointer"
              >
                {tx({ vi: "Lưu vào Tủ sách", en: "Save Book", zh: "存入书架" })}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Modal: Write Reading Note */}
      {noteModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!noteBody.trim()) return;
              let targetTitle = "Research Methodology Monograph";
              let targetId = noteBookId;
              let targetSlug: string | undefined;

              const shelfHit = shelfEntries.find((s) => s.id === noteBookId);
              if (shelfHit) {
                const resolved = resolveShelfEntryDisplay(shelfHit, lang);
                targetTitle = resolved.title;
                targetSlug = shelfHit.bookSlug;
              } else {
                const catHit =
                  ACADEMY_BOOKS.find((b) => b.id === noteBookId) ||
                  ACADEMY_BOOKS[0];
                targetId = `shelf_${catHit.id}`;
                targetSlug = catHit.id;
                targetTitle = getBookDisplayTitle(catHit, lang);
              }

              handleAddReadingNote({
                bookId: targetId,
                bookSlug: targetSlug,
                bookTitle: targetTitle,
                tag: noteTag,
                rating: noteRating,
                pageOrChapter: noteChapter,
                note: noteBody,
              });
              setNoteBody("");
              setNoteChapter("");
              setNoteModalOpen(false);
            }}
            className="w-full max-w-md rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-2xl space-y-4 text-xs"
          >
            <h3 className="text-base font-serif font-extrabold text-slate-900 dark:text-white">
              {tx({
                vi: "Lưu Ghi chú / Trích dẫn Đọc sách (+20 EXP)",
                en: "Save Reading Note / Quote (+20 EXP)",
                zh: "记录读书感悟或原句引文 (+20 EXP)",
              })}
            </h3>
            <div className="space-y-3">
              <div>
                <label className="font-bold block mb-1">
                  {tx({ vi: "Chọn đầu sách", en: "Select Book", zh: "选择书籍" })}
                </label>
                <select
                  value={noteBookId}
                  onChange={(e) => setNoteBookId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-semibold"
                >
                  {shelfEntries.map((se) => (
                    <option key={se.id} value={se.id}>
                      ★ {resolveShelfEntryDisplay(se, lang).title}
                    </option>
                  ))}
                  {ACADEMY_BOOKS.map((ab) => (
                    <option key={ab.id} value={ab.id}>
                      {getBookDisplayTitle(ab, lang)} ({ab.year})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold block mb-1">
                    {tx({ vi: "Phân loại", en: "Note Type", zh: "笔记类型" })}
                  </label>
                  <select
                    value={noteTag}
                    onChange={(e) => setNoteTag(e.target.value as BookNoteTag)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                  >
                    {(Object.keys(BOOK_NOTE_TAG_LABELS) as BookNoteTag[]).map(
                      (tg) => (
                        <option key={tg} value={tg}>
                          {pickAcademyTri(lang, BOOK_NOTE_TAG_LABELS[tg])}
                        </option>
                      ),
                    )}
                  </select>
                </div>
                <div>
                  <label className="font-bold block mb-1">
                    {tx({ vi: "Chương / Trang", en: "Chapter / Page", zh: "章节 / 页码" })}
                  </label>
                  <input
                    type="text"
                    value={noteChapter}
                    onChange={(e) => setNoteChapter(e.target.value)}
                    placeholder="Ch. 4, p. 112"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold block mb-1">
                  {tx({ vi: "Nội dung ghi chú / trích dẫn", en: "Reflection / Verbatim Quote", zh: "笔记或原句内容" })}
                </label>
                <textarea
                  rows={4}
                  required
                  value={noteBody}
                  onChange={(e) => setNoteBody(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setNoteModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 font-bold cursor-pointer"
              >
                {tx({ vi: "Hủy", en: "Cancel", zh: "取消" })}
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-emerald-600 text-white font-extrabold cursor-pointer"
              >
                {tx({ vi: "Lưu Ghi chú", en: "Save Note", zh: "保存笔记" })}
              </button>
            </div>
          </form>
        </div>
      )}

      {cartDrawerJsx}
    </div>
  );
}

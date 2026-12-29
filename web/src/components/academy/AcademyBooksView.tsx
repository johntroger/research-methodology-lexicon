"use client";

import React, { useState, useMemo } from "react";
import {
  BookOpen,
  Search,
  Copy,
  Check,
  ExternalLink,
  Sparkles,
  Quote,
  Unlock,
} from "lucide-react";
import GlossaryLink from "@/components/GlossaryLink";
import { useLanguage } from "@/lib/i18n";
import {
  ACADEMY_BOOKS,
  LEVEL_LABELS,
  PARADIGM_LABELS,
  pickAcademyTri,
  type AcademyParadigm,
  type AcademyLevel,
} from "@/lib/academy";

export default function AcademyBooksView() {
  const { lang, tx } = useLanguage();
  const [query, setQuery] = useState("");
  const [paradigm, setParadigm] = useState<AcademyParadigm | "all">("all");
  const [level, setLevel] = useState<AcademyLevel | "all">("all");
  const [onlyOpenAccess, setOnlyOpenAccess] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ACADEMY_BOOKS.filter((b) => {
      if (paradigm !== "all" && b.paradigm !== paradigm) return false;
      if (level !== "all" && b.level !== level) return false;
      if (onlyOpenAccess && !b.isOpenAccess) return false;
      if (q) {
        const hay = [
          b.title,
          b.authors,
          b.publisher,
          pickAcademyTri(lang, b.subtitleOrZhNote),
          pickAcademyTri(lang, b.summary),
          ...b.dictionarySlugs,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [query, paradigm, level, onlyOpenAccess, lang]);

  const handleCopy = (key: string, content: string) => {
    navigator.clipboard.writeText(content);
    setCopiedId(key);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Filter Toolbar */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3 shadow-2xs">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          <div className="md:col-span-5 relative">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={tx({
                vi: "Tìm tên sách, tác giả (Hair, Creswell, Angrist, Yin, Kline)...",
                en: "Search title, author (Hair, Creswell, Angrist, Yin, Kline)...",
                zh: "搜索书名、作者（Hair, Creswell, Angrist, Yin, Kline）...",
              })}
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="md:col-span-3">
            <select
              value={paradigm}
              onChange={(e) =>
                setParadigm(e.target.value as AcademyParadigm | "all")
              }
              aria-label={tx({
                vi: "Lọc theo trường phái phương pháp",
                en: "Filter by paradigm",
                zh: "按方法流派筛选",
              })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm"
            >
              <option value="all">
                {tx({
                  vi: "Tất cả 6 Trường phái",
                  en: "All 6 Paradigms",
                  zh: "全部 6 大方法流派",
                })}
              </option>
              {(Object.keys(PARADIGM_LABELS) as AcademyParadigm[]).map((p) => (
                <option key={p} value={p}>
                  {pickAcademyTri(lang, PARADIGM_LABELS[p])}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value as AcademyLevel | "all")}
              aria-label={tx({
                vi: "Lọc theo cấp độ học thuật",
                en: "Filter by academic level",
                zh: "按学术阶段筛选",
              })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm"
            >
              <option value="all">
                {tx({ vi: "Mọi cấp độ", en: "All Levels", zh: "全部阶段" })}
              </option>
              {(Object.keys(LEVEL_LABELS) as AcademyLevel[]).map((lvl) => (
                <option key={lvl} value={lvl}>
                  {pickAcademyTri(lang, LEVEL_LABELS[lvl])}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <button
              type="button"
              onClick={() => setOnlyOpenAccess((v) => !v)}
              className={`w-full px-3 py-2 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                onlyOpenAccess
                  ? "bg-emerald-600 text-white border-emerald-600"
                  : "bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-emerald-400"
              }`}
            >
              <Unlock size={13} />
              <span>
                {tx({
                  vi: "Sách Mở (Free)",
                  en: "Open-Access",
                  zh: "免费开放获取",
                })}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Book Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {filteredBooks.map((book) => {
          const apaKey = `${book.id}-apa`;
          const bibKey = `${book.id}-bib`;
          return (
            <article
              key={book.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-xs hover:border-emerald-300 dark:hover:border-emerald-800 transition"
            >
              <div className="space-y-3">
                {/* Top Badges */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] font-semibold">
                      {pickAcademyTri(lang, PARADIGM_LABELS[book.paradigm])}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-[11px] font-semibold">
                      {pickAcademyTri(lang, LEVEL_LABELS[book.level])}
                    </span>
                  </div>
                  {book.isOpenAccess && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 text-[11px] font-bold">
                      <Unlock size={11} />
                      <span>
                        {tx({
                          vi: "Đọc Toàn văn Hợp pháp Miễn phí",
                          en: "Legal Free Open-Access Edition",
                          zh: "官方合法免费在线全文",
                        })}
                      </span>
                    </span>
                  )}
                </div>

                {/* Title & Authors */}
                <div>
                  <h3 className="font-serif text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
                    {book.title}
                  </h3>
                  <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 mt-0.5">
                    {pickAcademyTri(lang, book.subtitleOrZhNote)}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-mono">
                    {book.authors} · {book.year} ({book.edition}) · {book.publisher}
                  </p>
                </div>

                {/* Summary */}
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {pickAcademyTri(lang, book.summary)}
                </p>

                {/* Core Chapters */}
                <div className="rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 p-3.5 space-y-1.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                    <BookOpen size={12} className="text-emerald-600" />
                    <span>
                      {tx({
                        vi: "Các Chương Tinh hoa Cần Đọc Trước:",
                        en: "Essential Must-Read Chapters:",
                        zh: "核心必读精华章节：",
                      })}
                    </span>
                  </div>
                  <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                    {book.coreChapters.map((ch, idx) => (
                      <li key={idx} className="leading-snug">
                        • {pickAcademyTri(lang, ch)}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* When to Cite in Thesis / Q1 Paper */}
                <div className="p-3 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/70 dark:border-emerald-900/50 text-xs text-emerald-950 dark:text-emerald-100 leading-relaxed">
                  <span className="font-bold inline-flex items-center gap-1 mr-1">
                    <Sparkles size={12} className="text-emerald-600" />
                    {tx({
                      vi: "Khi nào trích dẫn trong bài:",
                      en: "When to cite in manuscripts:",
                      zh: "论文写作引用场景：",
                    })}
                  </span>
                  {pickAcademyTri(lang, book.whenToCite)}
                </div>

                {/* Dictionary Links */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {book.dictionarySlugs.map((slug) => (
                    <GlossaryLink key={slug} slug={slug} label={slug} />
                  ))}
                </div>
              </div>

              {/* Action Footer: Copy APA 7th, Copy BibTeX, Open Official URL */}
              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleCopy(apaKey, book.apaCitation)}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-emerald-400 text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 transition cursor-pointer"
                  >
                    {copiedId === apaKey ? (
                      <Check size={13} className="text-emerald-600" />
                    ) : (
                      <Quote size={13} />
                    )}
                    <span>{copiedId === apaKey ? "APA Copied!" : "Copy APA 7th"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopy(bibKey, book.bibtex)}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-emerald-400 text-xs font-mono font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 transition cursor-pointer"
                  >
                    {copiedId === bibKey ? (
                      <Check size={13} className="text-emerald-600" />
                    ) : (
                      <Copy size={13} />
                    )}
                    <span>{copiedId === bibKey ? "BibTeX Copied!" : "BibTeX"}</span>
                  </button>
                </div>

                <a
                  href={book.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition ${
                    book.isOpenAccess
                      ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                      : "bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white"
                  }`}
                >
                  <span>
                    {book.isOpenAccess
                      ? tx({
                          vi: "Đọc Sách Mở",
                          en: "Read Free Online",
                          zh: "免费在线阅读",
                        })
                      : tx({
                          vi: "Trang NXB",
                          en: "Publisher Page",
                          zh: "出版社主页",
                        })}
                  </span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

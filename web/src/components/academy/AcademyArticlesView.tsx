"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  FileText,
  Clock,
  CheckCircle2,
  Search,
  FlaskConical,
  ArrowRight,
  Sparkles,
  BookOpen,
  Quote,
} from "lucide-react";
import GlossaryLink from "@/components/GlossaryLink";
import { useLanguage } from "@/lib/i18n";
import {
  ACADEMY_ARTICLES,
  LEVEL_LABELS,
  PARADIGM_LABELS,
  pickAcademyTri,
  type AcademyParadigm,
} from "@/lib/academy";

interface AcademyArticlesViewProps {
  readArticleIds: string[];
  onToggleReadArticle: (id: string) => void;
}

export default function AcademyArticlesView({
  readArticleIds,
  onToggleReadArticle,
}: AcademyArticlesViewProps) {
  const { lang, tx, localizePath } = useLanguage();
  const [query, setQuery] = useState("");
  const [paradigm, setParadigm] = useState<AcademyParadigm | "all">("all");
  const [selectedId, setSelectedId] = useState<string>(ACADEMY_ARTICLES[0].id);

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ACADEMY_ARTICLES.filter((art) => {
      if (paradigm !== "all" && art.paradigm !== paradigm) return false;
      if (q) {
        const hay = [
          pickAcademyTri(lang, art.title),
          pickAcademyTri(lang, art.abstractSummary),
          ...art.dictionarySlugs,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [query, paradigm, lang]);

  const activeArticle = useMemo(
    () =>
      filteredArticles.find((a) => a.id === selectedId) ||
      filteredArticles[0] ||
      ACADEMY_ARTICLES[0],
    [filteredArticles, selectedId],
  );

  const isRead = readArticleIds.includes(activeArticle.id);

  return (
    <div className="space-y-6">
      {/* Filter Bar */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[240px]">
          <Search
            size={15}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={tx({
              vi: "Tìm chuyên khảo (Research Gap, Mediator, PLS-SEM, Nội sinh, CMB, R&R)...",
              en: "Search articles (Research Gap, Mediation, PLS-SEM, Endogeneity, CMB, R&R)...",
              zh: "搜索方法专栏（研究空白、中介调节、PLS-SEM、内生性、CMB、审稿回复）...",
            })}
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <select
          value={paradigm}
          onChange={(e) =>
            setParadigm(e.target.value as AcademyParadigm | "all")
          }
          aria-label={tx({
            vi: "Lọc chuyên mục bài viết",
            en: "Filter article category",
            zh: "按文章专栏筛选",
          })}
          className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm font-semibold"
        >
          <option value="all">
            {tx({
              vi: `Tất cả Chuyên khảo (${ACADEMY_ARTICLES.length})`,
              en: `All Essays (${ACADEMY_ARTICLES.length})`,
              zh: `全部深度专栏 (${ACADEMY_ARTICLES.length})`,
            })}
          </option>
          {(Object.keys(PARADIGM_LABELS) as AcademyParadigm[]).map((p) => (
            <option key={p} value={p}>
              {pickAcademyTri(lang, PARADIGM_LABELS[p])}
            </option>
          ))}
        </select>
      </div>

      {/* Split Master-Reader View */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left Article Index */}
        <div className="xl:col-span-4 space-y-2.5">
          {filteredArticles.map((art, idx) => {
            const active = art.id === activeArticle.id;
            const done = readArticleIds.includes(art.id);
            return (
              <button
                key={art.id}
                type="button"
                onClick={() => setSelectedId(art.id)}
                className={`w-full text-left rounded-2xl p-4 border transition cursor-pointer space-y-2 ${
                  active
                    ? "border-emerald-500 bg-white dark:bg-slate-900 ring-2 ring-emerald-500/20 shadow-md"
                    : "border-slate-200 dark:border-slate-800 bg-white/85 dark:bg-slate-900/60 hover:border-emerald-300"
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">
                    #{String(idx + 1).padStart(2, "0")} ·{" "}
                    {pickAcademyTri(lang, PARADIGM_LABELS[art.paradigm])}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                    <Clock size={11} />
                    <span>
                      {art.readingTimeMin}{" "}
                      {tx({ vi: "phút", en: "min", zh: "分钟" })}
                    </span>
                    {done && (
                      <CheckCircle2
                        size={13}
                        className="text-emerald-600 ml-1"
                      />
                    )}
                  </span>
                </div>
                <h3 className="font-serif font-bold text-sm text-slate-900 dark:text-white leading-snug">
                  {pickAcademyTri(lang, art.title)}
                </h3>
              </button>
            );
          })}
        </div>

        {/* Right Full-Text Scholarly Reader */}
        <article className="xl:col-span-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6 shadow-xs">
          {/* Header */}
          <header className="space-y-3 pb-5 border-b border-slate-200 dark:border-slate-800">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-bold">
                  {pickAcademyTri(
                    lang,
                    PARADIGM_LABELS[activeArticle.paradigm],
                  )}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-semibold">
                  {pickAcademyTri(lang, LEVEL_LABELS[activeArticle.level])}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                  <Clock size={12} />
                  <span>
                    {activeArticle.readingTimeMin}{" "}
                    {tx({
                      vi: "phút đọc chuyên sâu",
                      en: "min scholarly read",
                      zh: "分钟深度阅读",
                    })}
                  </span>
                </span>
              </div>

              <button
                type="button"
                onClick={() => onToggleReadArticle(activeArticle.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer ${
                  isRead
                    ? "bg-emerald-600 text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-emerald-100"
                }`}
              >
                <CheckCircle2 size={13} />
                <span>
                  {isRead
                    ? tx({ vi: "Đã đọc xong", en: "Completed Read", zh: "已读完" })
                    : tx({
                        vi: "Đánh dấu Đã đọc",
                        en: "Mark as Read",
                        zh: "标记为已读",
                      })}
                </span>
              </button>
            </div>

            <h2 className="font-serif text-xl sm:text-2xl lg:text-[26px] font-bold text-slate-900 dark:text-white leading-snug">
              {pickAcademyTri(lang, activeArticle.title)}
            </h2>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 italic leading-relaxed">
              {pickAcademyTri(lang, activeArticle.abstractSummary)}
            </p>
          </header>

          {/* Executive Takeaways Box */}
          <div className="rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 p-4 sm:p-5 space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
              <Sparkles size={14} />
              <span>
                {tx({
                  vi: "Đúc kết Thực chiến Cốt lõi (Executive Takeaways)",
                  en: "Executive Methodological Takeaways",
                  zh: "核心方法论提要（Executive Takeaways）",
                })}
              </span>
            </div>
            <ul className="space-y-2">
              {activeArticle.executiveTakeaways.map((tk, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-xs sm:text-sm text-emerald-950 dark:text-emerald-100 leading-relaxed"
                >
                  <CheckCircle2
                    size={15}
                    className="text-emerald-600 shrink-0 mt-0.5"
                  />
                  <span>{pickAcademyTri(lang, tk)}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Full-Text Article Sections */}
          <div className="space-y-6">
            {activeArticle.sections.map((sec, sIdx) => (
              <section key={sIdx} className="space-y-3">
                <h3 className="font-serif font-bold text-base sm:text-lg text-slate-900 dark:text-white">
                  {pickAcademyTri(lang, sec.heading)}
                </h3>
                {sec.paragraphs.map((p, pIdx) => (
                  <p
                    key={pIdx}
                    className="font-serif text-sm sm:text-[15px] text-slate-700 dark:text-slate-200 leading-relaxed"
                  >
                    {pickAcademyTri(lang, p)}
                  </p>
                ))}
                {sec.calloutRule && (
                  <div className="p-4 rounded-xl bg-slate-900 text-emerald-300 border border-slate-800 text-xs sm:text-sm leading-relaxed">
                    <strong className="text-white block mb-1 font-sans">
                      {tx({
                        vi: "Quy tắc Chuẩn Q1:",
                        en: "Q1 Editorial Rule:",
                        zh: "顶刊写作铁律：",
                      })}
                    </strong>
                    {pickAcademyTri(lang, sec.calloutRule)}
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Seminal References */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
              <Quote size={13} />
              <span>
                {tx({
                  vi: "Tài liệu Học thuật Gốc Khuyên Trích dẫn (APA 7th)",
                  en: "Anchor Methodological Citations (APA 7th)",
                  zh: "推荐引用的方法学奠基文献（APA 7th）",
                })}
              </span>
            </h4>
            <ul className="space-y-1.5 text-xs font-serif text-slate-600 dark:text-slate-300">
              {activeArticle.keyReferences.map((ref, idx) => (
                <li key={idx} className="pl-4 -indent-4 leading-relaxed">
                  {ref}
                </li>
              ))}
            </ul>
          </div>

          {/* Linked Dictionary Concepts & Lab CTA */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold text-slate-500 flex items-center gap-1">
                <BookOpen size={12} />
                {tx({
                  vi: "Khái niệm Từ điển trong bài viết:",
                  en: "Linked Dictionary Entries:",
                  zh: "本文关联词典术语：",
                })}
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {activeArticle.dictionarySlugs.map((slug) => (
                  <GlossaryLink key={slug} slug={slug} label={slug} />
                ))}
              </div>
            </div>

            <Link
              href={localizePath(activeArticle.actionLabHref)}
              className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-2 shadow-xs transition"
            >
              <FlaskConical size={14} />
              <span>{pickAcademyTri(lang, activeArticle.actionLabLabel)}</span>
              <ArrowRight size={13} />
            </Link>
          </div>

          <div className="text-[11px] text-slate-400 flex items-center gap-1.5 pt-1">
            <FileText size={12} />
            <span>
              {tx({
                vi: "Biên soạn & Thẩm định Phương pháp luận bởi Ban Biên tập Học viện VNEconomics.",
                en: "Authored and peer-checked by the VNEconomics Research Methodology Editorial Board.",
                zh: "由 VNEconomics 科学研究方法编辑委员会审校编撰。",
              })}
            </span>
          </div>
        </article>
      </div>
    </div>
  );
}

"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Cpu,
  FolderKanban,
  Search,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { removeVietnameseTones } from "@/lib/vietnamese-normalizer";
import {
  AI_ARTICLE_CATEGORIES,
  AI_RESEARCH_ARTICLES,
  LEVEL_LABELS,
  getAiArticleBySlug,
  getAiCategoryMeta,
  pickAcademyTri,
  type AcademyLevel,
  type AiArticleCategoryId,
} from "@/lib/academy";
import AiArticleReaderView from "./articles/AiArticleReaderView";

interface AcademyArticlesViewProps {
  initialArticleSlug?: string;
  readArticleIds: string[];
  onToggleReadArticle: (id: string) => void;
}

export default function AcademyArticlesView({
  initialArticleSlug,
  readArticleIds,
  onToggleReadArticle,
}: AcademyArticlesViewProps) {
  const { lang, tx, localizePath } = useLanguage();
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<
    "all" | AiArticleCategoryId
  >("all");
  const [levelFilter, setLevelFilter] = useState<"all" | AcademyLevel>("all");

  // If rendering an individual monograph route (/hoc-vien/bai-viet/[slug])
  if (initialArticleSlug) {
    const activeArticle = getAiArticleBySlug(initialArticleSlug);
    if (!activeArticle) {
      return (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center space-y-3">
          <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
            {tx({
              vi: "Không tìm thấy bài viết chuyên khảo yêu cầu.",
              en: "Requested monograph not found.",
              zh: "未找到所请求的学术专刊文章。",
            })}
          </p>
          <Link
            href={localizePath("/hoc-vien/bai-viet")}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#146EBE] text-white text-xs font-bold"
          >
            {tx({
              vi: "Quay lại Chuyên san AI Nghiên cứu",
              en: "Back to AI Research Journal",
              zh: "返回 AI 科研方法专刊",
            })}
          </Link>
        </div>
      );
    }

    return (
      <AiArticleReaderView
        article={activeArticle}
        isRead={readArticleIds.includes(activeArticle.id)}
        onToggleRead={onToggleReadArticle}
      />
    );
  }

  const countsByCategory = useMemo(() => {
    const map: Record<string, number> = { all: AI_RESEARCH_ARTICLES.length };
    for (const a of AI_RESEARCH_ARTICLES) {
      map[a.category] = (map[a.category] || 0) + 1;
    }
    return map;
  }, []);

  const filteredArticles = useMemo(() => {
    const q = removeVietnameseTones(query.trim().toLowerCase());
    return AI_RESEARCH_ARTICLES.filter((art) => {
      if (activeCategory !== "all" && art.category !== activeCategory) {
        return false;
      }
      if (levelFilter !== "all" && art.level !== levelFilter) return false;
      if (q) {
        const hay = removeVietnameseTones(
          [
            pickAcademyTri(lang, art.title),
            pickAcademyTri(lang, art.abstractSummary),
            pickAcademyTri(lang, art.directAnswer),
            ...art.dictionarySlugs,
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
  }, [query, activeCategory, levelFilter, lang]);

  return (
    <div className="space-y-6">
      {/* 1. AI IN SCIENTIFIC RESEARCH EDITORIAL HERO BANNER */}
      <section className="rounded-2xl bg-gradient-to-r from-[#0B1F3F] via-[#146EBE] to-[#0F766E] text-white p-6 sm:p-8 flex flex-col xl:flex-row xl:items-center justify-between gap-5 shadow-sm">
        <div className="space-y-2 max-w-3xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider bg-white/15 px-3 py-1 rounded-full">
            <Cpu className="w-3.5 h-3.5 text-amber-300" />
            <span>
              {tx({
                vi: "Chuyên san Học thuật 100% AI trong Nghiên cứu Khoa học · Chuẩn Q1 / COPE / SEO-AEO-GEO",
                en: "100% AI in Scientific Research Journal · Q1 / COPE / SEO-AEO-GEO Standard",
                zh: "100% 人工智能与科学研究方法深度专刊 · Q1 / COPE 标准",
              })}
            </span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold leading-snug">
            {tx({
              vi: `Chuyên san AI trong Nghiên cứu Khoa học (${AI_RESEARCH_ARTICLES.length} Chuyên khảo · ${AI_ARTICLE_CATEGORIES.length} Chuyên mục)`,
              en: `AI in Scientific Research Monographs (${AI_RESEARCH_ARTICLES.length} Essays · ${AI_ARTICLE_CATEGORIES.length} Categories)`,
              zh: `AI 赋能科学研究深度专刊（${AI_RESEARCH_ARTICLES.length} 篇专著 · ${AI_ARTICLE_CATEGORIES.length} 大专栏）`,
            })}
          </h2>
          <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
            {tx({
              vi: "Hệ thống bài viết chuyên sâu chuẩn bình duyệt về ứng dụng AI có trách nhiệm và tái lập: chính sách 6 NXB lớn, chống ảo giác trích dẫn 5 lớp, RAG/PRISMA 2020, LLM-as-a-Coder, Silicon Sampling, lập trình R/Python/Stata và bảo vệ tác giả ESL trước AI Detectors.",
              en: "Peer-checked monographs on responsible, reproducible AI across the research lifecycle: publisher policies, 5-layer citation audits, PRISMA 2020 RAG, LLM-as-a-Coder, Silicon Sampling, reproducible code, and ESL detector defense.",
              zh: "覆盖科研全生命周期的负责任 AI 深度指南：六大出版商政策、五层引文防幻觉、PRISMA 2020 RAG、LLM 质性编码、硅基样本效度、可复现代码与 ESL 误报自证。",
            })}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full xl:w-auto">
          <div className="relative flex-1 sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={tx({
                vi: "Tìm chuyên khảo (COPE, RAG, Hallucination, Coder)...",
                en: "Search monographs (COPE, RAG, Silicon, Coder)...",
                zh: "搜索专刊（COPE、RAG、幻觉、质性编码）...",
              })}
              className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-white text-slate-900 text-xs sm:text-sm focus:outline-none"
            />
          </div>
          <Link
            href={localizePath("/ai-nghien-cuu")}
            className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0B1F3F] font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 shrink-0 shadow-sm transition"
          >
            <Sparkles className="w-4 h-4" />
            <span>
              {tx({
                vi: "Mở Lab AI Nghiên cứu",
                en: "Open AI Research Lab",
                zh: "进入 AI 科研实验室",
              })}
            </span>
          </Link>
        </div>
      </section>

      {/* 2. SCALABLE 6-CATEGORY PILLAR SELECTOR */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
            <FolderKanban className="w-4 h-4 text-[#146EBE]" />
            <span>
              {tx({
                vi: "Chọn Chuyên mục Chuyên sâu (6 Nhóm Trụ cột)",
                en: "Browse by Specialized Category (6 Pillars)",
                zh: "按六大专业专栏筛选",
              })}
            </span>
          </h3>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setLevelFilter("all")}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                levelFilter === "all"
                  ? "bg-[#146EBE] text-white"
                  : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300"
              }`}
            >
              {tx({ vi: "Mọi cấp độ", en: "All levels", zh: "全部阶段" })}
            </button>
            {(Object.keys(LEVEL_LABELS) as AcademyLevel[]).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevelFilter(lvl)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                  levelFilter === lvl
                    ? "bg-[#146EBE] text-white"
                    : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300"
                }`}
              >
                {pickAcademyTri(lang, LEVEL_LABELS[lvl])}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-7 gap-2.5">
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            className={`text-left rounded-xl border p-3.5 transition cursor-pointer flex flex-col justify-between gap-2 ${
              activeCategory === "all"
                ? "bg-[#146EBE] text-white border-[#146EBE] shadow-sm"
                : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-[#146EBE]"
            }`}
          >
            <div className="flex items-center justify-between text-[11px] font-mono font-bold">
              <span>ALL</span>
              <span>{countsByCategory.all}</span>
            </div>
            <div className="text-xs font-bold leading-snug">
              {tx({
                vi: "Tất cả Chuyên mục",
                en: "All Categories",
                zh: "全部专业专栏",
              })}
            </div>
          </button>

          {AI_ARTICLE_CATEGORIES.map((cat) => {
            const on = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`text-left rounded-xl border p-3.5 transition cursor-pointer flex flex-col justify-between gap-2 ${
                  on
                    ? "bg-[#146EBE] text-white border-[#146EBE] shadow-sm"
                    : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-[#146EBE]"
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono font-bold opacity-80">
                  <span>#{cat.code}</span>
                  <span>{countsByCategory[cat.id] || 0}</span>
                </div>
                <div className="text-xs font-bold leading-snug">
                  {pickAcademyTri(lang, cat.shortLabel)}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. FULL-SCREEN 3-COLUMN MONOGRAPH GRID (Links to /hoc-vien/bai-viet/[slug]) */}
      {filteredArticles.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-10 text-center text-sm text-slate-500">
          {tx({
            vi: "Không có chuyên khảo nào khớp từ khóa hoặc bộ lọc hiện tại.",
            en: "No monographs match your current search or filters.",
            zh: "当前筛选条件下未找到匹配文章。",
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredArticles.map((art) => {
            const cat = getAiCategoryMeta(art.category);
            const done = readArticleIds.includes(art.id);
            return (
              <article
                key={art.id}
                className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between gap-4 hover:border-[#146EBE] hover:shadow-md transition"
              >
                <div className="space-y-3">
                  <Link
                    href={localizePath(`/hoc-vien/bai-viet/${art.slug}`)}
                    className="block -mx-5 -mt-5 mb-4 rounded-t-2xl overflow-hidden"
                  >
                    <Image
                      src={`/article-banners/${art.slug}-small.webp`}
                      alt={pickAcademyTri(lang, art.title)}
                      width={600}
                      height={315}
                      unoptimized
                      className="w-full h-auto"
                    />
                  </Link>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <span
                      className={`px-2.5 py-0.5 rounded-lg border font-bold ${cat.accentClass}`}
                    >
                      #{cat.code} · {pickAcademyTri(lang, cat.shortLabel)}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500 font-mono">
                      <Clock className="w-3 h-3" />
                      <span>
                        {art.readingTimeMin}{" "}
                        {tx({ vi: "phút", en: "min", zh: "分" })}
                      </span>
                      {done && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 ml-1" />
                      )}
                    </span>
                  </div>

                  <Link
                    href={localizePath(`/hoc-vien/bai-viet/${art.slug}`)}
                    className="block space-y-2"
                  >
                    <h3 className="font-serif text-base sm:text-lg font-bold text-slate-900 dark:text-white group-hover:text-[#146EBE] dark:group-hover:text-sky-300 leading-snug line-clamp-3">
                      {pickAcademyTri(lang, art.title)}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                      {pickAcademyTri(lang, art.directAnswer)}
                    </p>
                  </Link>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1 text-slate-500">
                    <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
                    <span>
                      {art.dictionarySlugs.length}{" "}
                      {tx({ vi: "mục từ · FAQ · Prompt", en: "terms · FAQ · Prompt", zh: "术语 · FAQ · 模板" })}
                    </span>
                  </span>

                  <Link
                    href={localizePath(`/hoc-vien/bai-viet/${art.slug}`)}
                    className="font-bold text-[#146EBE] dark:text-sky-300 inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                  >
                    <span>
                      {tx({
                        vi: "Đọc toàn văn",
                        en: "Read full essay",
                        zh: "阅读全文",
                      })}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

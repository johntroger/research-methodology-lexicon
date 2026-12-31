"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  FlaskConical,
  HelpCircle,
  ListTree,
  Quote,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";
import GlossaryLink from "@/components/GlossaryLink";
import { planArticleLinks } from "@/lib/academy/article-links";
import type { TriText } from "@/lib/academy/academy-types-roadmap";
import { useLanguage } from "@/lib/i18n";
import { ReadingForestPlot } from "./ReadingForestPlot";
import {
  AI_RESEARCH_ARTICLES,
  LEVEL_LABELS,
  getAiCategoryMeta,
  pickAcademyTri,
  type AiResearchArticle,
} from "@/lib/academy";

interface AiArticleReaderViewProps {
  article: AiResearchArticle;
  isRead: boolean;
  onToggleRead: (id: string) => void;
}

export default function AiArticleReaderView({
  article,
  isRead,
  onToggleRead,
}: AiArticleReaderViewProps) {
  const { lang, tx, localizePath } = useLanguage();
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [checkedItems, setCheckedItems] = useState<number[]>([]);

  // Link only the exact author–year strings declared by this article.
  const withCitations = (value: string) => {
    const links = new Map(article.keyReferences.map((ref, i) => [ref.cite, i + 1]));
    const pattern = article.keyReferences.map(({ cite }) =>
      cite.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    ).join("|");
    if (!pattern) return value;
    return value.split(new RegExp(`(${pattern})`, "g")).map((part, i) =>
      links.has(part) ? (
        <a key={i} className="underline underline-offset-4 decoration-sky-500" href={`#ref-${links.get(part)}`}>{part}</a>
      ) : part
    );
  };
  const catMeta = getAiCategoryMeta(article.category);

  const plan = useMemo(() => planArticleLinks(article, lang), [article, lang]);
  const renderParagraph = (paragraph: TriText) => {
    const value = pickAcademyTri(lang, paragraph);
    const pieces: React.ReactNode[] = [];
    let from = 0;
    for (const { slug, start, end } of plan.get(paragraph) ?? []) {
      pieces.push(withCitations(value.slice(from, start)));
      pieces.push(
        <GlossaryLink key={slug} slug={slug} inline compact label={value.slice(start, end)} />,
      );
      from = end;
    }
    pieces.push(withCitations(value.slice(from)));
    return pieces;
  };
  const relatedArticles = article.relatedArticleIds.flatMap(id =>
    AI_RESEARCH_ARTICLES.filter(a => a.id === id));

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(pickAcademyTri(lang, article.samplePrompt.promptText));
    setCopiedPrompt(true);
    window.setTimeout(() => setCopiedPrompt(false), 2000);
  };

  const toggleChecklist = (idx: number) => {
    setCheckedItems((prev) =>
      prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx],
    );
  };

  return (
    <div className="space-y-6">
      {/* Top Breadcrumb Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400"
        >
          <Link
            href={localizePath("/hoc-vien/bai-viet")}
            className="inline-flex items-center gap-1.5 font-bold text-[#146EBE] dark:text-sky-300 hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>
              {tx({
                vi: "Chuyên san AI trong Nghiên cứu Khoa học",
                en: "AI in Scientific Research Journal",
                zh: "AI 科研方法专刊首页",
              })}
            </span>
          </Link>
          <span>/</span>
          <span className="font-semibold text-slate-700 dark:text-slate-300">
            {pickAcademyTri(lang, catMeta.shortLabel)}
          </span>
          <span>/</span>
          <span className="text-slate-900 dark:text-white font-semibold line-clamp-1 max-w-md">
            {pickAcademyTri(lang, article.title)}
          </span>
        </nav>

        <button
          type="button"
          onClick={() => onToggleRead(article.id)}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer ${
            isRead
              ? "bg-emerald-600 text-white"
              : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-emerald-500"
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>
            {isRead
              ? tx({ vi: "Đã hoàn thành đọc ✓", en: "Completed Read ✓", zh: "已读完 ✓" })
              : tx({ vi: "Đánh dấu Đã đọc", en: "Mark as Read", zh: "标记为已读" })}
          </span>
        </button>
      </div>

      {/* Full-Screen 12-Col Editorial Grid (9-col Reader + 3-col Sticky TOC & Metadata) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <article className="lg:col-span-9 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-9 space-y-7 shadow-xs">
          {/* Academic Header */}
          <header className="space-y-4 pb-6 border-b border-slate-200 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span
                className={`px-2.5 py-1 rounded-lg border font-bold ${catMeta.accentClass}`}
              >
                {pickAcademyTri(lang, catMeta.label)}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold">
                {pickAcademyTri(lang, LEVEL_LABELS[article.level])}
              </span>
              <span className="inline-flex items-center gap-1 text-slate-500">
                <Clock className="w-3.5 h-3.5" />
                {article.readingTimeMin}{" "}
                {tx({ vi: "phút đọc", en: "min read", zh: "分钟阅读" })}
              </span>
              <span className="inline-flex items-center gap-1 text-slate-500">
                <Calendar className="w-3.5 h-3.5" />
                {tx({ vi: "Cập nhật:", en: "Updated:", zh: "更新于：" })}{" "}
                {article.updatedAt}
              </span>
            </div>

            <h1 className="font-serif text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-slate-900 dark:text-white leading-tight tracking-tight">
              {pickAcademyTri(lang, article.title)}
            </h1>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {pickAcademyTri(lang, article.abstractSummary)}
            </p>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              <strong>{tx({ vi: "Từ khóa", en: "Keywords", zh: "关键词" })}</strong> · {pickAcademyTri(lang, article.keywords)}
            </p>
            <Image
              src={`/article-banners/${article.slug}.webp`}
              alt=""
              width={1200}
              height={630}
              unoptimized
              loading="eager"
              fetchPriority="high"
              className="w-full h-auto rounded-xl"
            />
          </header>

          {article.abstract && (
            <section id="abstract" className="space-y-2 leading-relaxed text-slate-700 dark:text-slate-200">
              <h2 className="font-serif text-xl font-bold">{tx({ vi: "Tóm tắt", en: "Abstract", zh: "摘要" })}</h2>
              <p>{pickAcademyTri(lang, article.abstract)}</p>
            </section>
          )}
          {/* AEO DIRECT ANSWER / TL;DR BOX (40-65 words Answer-First) */}
          <section
            id="direct-answer"
            className="rounded-2xl border-l-4 border-[#146EBE] bg-sky-50/75 dark:bg-sky-950/30 border-y border-r border-sky-200/80 dark:border-sky-900/60 p-5 space-y-2"
          >
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#146EBE] dark:text-sky-300 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              <span>
                {tx({
                  vi: "Trả lời ngắn",
                  en: "Short answer",
                  zh: "简答",
                })}
              </span>
            </div>
            <p className="text-sm sm:text-[15px] font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
              {pickAcademyTri(lang, article.directAnswer)}
            </p>
          </section>

          {/* GEO EXECUTIVE TAKEAWAYS */}
          <section className="rounded-2xl bg-emerald-50/75 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-900/60 p-5 space-y-2.5">
            <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              <span>
                {tx({
                  vi: "Điểm Cốt lõi Cần Ghi nhớ (Executive Takeaways)",
                  en: "Executive Methodological Takeaways",
                  zh: "核心方法论要点（Executive Takeaways）",
                })}
              </span>
            </div>
            <ul className="space-y-2">
              {article.executiveTakeaways.map((tk, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-emerald-950 dark:text-emerald-100 leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{pickAcademyTri(lang, tk)}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* STRUCTURED HTML COMPARISON TABLE (AEO / GEO Extractable) */}
          <section id="comparison-matrix" className="space-y-2.5">
            <h2 className="font-serif text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              {pickAcademyTri(lang, article.comparisonTable.caption)}
            </h2>
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead className="bg-slate-100 dark:bg-slate-800/80 text-slate-900 dark:text-white">
                  <tr>
                    {article.comparisonTable.headers.map((h, i) => (
                      <th
                        key={i}
                        className="px-4 py-3 font-bold border-b border-slate-200 dark:border-slate-700"
                      >
                        {pickAcademyTri(lang, h)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {article.comparisonTable.rows.map((row, rIdx) => (
                    <tr
                      key={rIdx}
                      className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                    >
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-4 py-3 align-top leading-relaxed ${
                            cIdx === 0
                              ? "font-semibold text-slate-900 dark:text-white"
                              : "text-slate-700 dark:text-slate-300"
                          }`}
                        >
                          {pickAcademyTri(lang, cell)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* MAIN SCHOLARLY SECTIONS */}
          <div className="space-y-7">
            {article.sections.map((sec) => (
              <section key={sec.id} id={sec.id} className="space-y-3 scroll-mt-24">
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                  {pickAcademyTri(lang, sec.heading)}
                </h2>
                <p className="font-serif text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 leading-relaxed bg-slate-50 dark:bg-slate-950/60 p-4 rounded-xl border border-slate-200/80 dark:border-slate-800">
                  {renderParagraph(sec.leadAnswer)}
                </p>
                {sec.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className="font-serif text-sm sm:text-[16px] text-slate-700 dark:text-slate-200 leading-relaxed"
                  >
                      {renderParagraph(p)}
                  </p>
                ))}
                {sec.id === "study-22-5" && <ReadingForestPlot />}
                {sec.calloutRule && (
                  <div className="p-4 rounded-xl bg-[#0B1F3F] text-sky-100 border border-slate-800 text-xs sm:text-sm leading-relaxed">
                    <strong className="text-amber-300 block mb-1 font-sans uppercase tracking-wider text-[11px]">
                      {tx({
                        vi: "Gợi ý thực hành",
                        en: "Practice note",
                        zh: "实践建议",
                      })}
                    </strong>
                    {pickAcademyTri(lang, sec.calloutRule)}
                  </div>
                )}
              </section>
            ))}
          </div>

          <aside className="border-l-2 border-sky-500 pl-4 text-sm text-slate-600 dark:text-slate-300 space-y-2">
            <strong>{tx({ vi: "Ghi chú biên tập", en: "Editorial note", zh: "编辑说明" })} · {article.updatedAt}</strong>
            <p>{pickAcademyTri(lang, article.revisionNote)}</p>
            <p>{tx({
              vi: "Ban biên tập VNEconomics · Đăng ngày",
              en: "VNEconomics editorial board · Published",
              zh: "VNEconomics 编辑部 · 发布于"
            })} {article.publishedAt}</p>
            <p>{tx({
              vi: "Codex hỗ trợ biên tập, dịch và đối chiếu nguồn. Các ví dụ thực hành dùng dữ liệu mô phỏng. Chưa xác nhận phản biện độc lập.",
              en: "Codex assisted editing, translation and source checks. Worked examples use simulated data. Independent peer review has not been verified.",
              zh: "Codex 协助编辑、翻译和核对来源。练习使用模拟资料，尚未确认独立同行评审。"
            })}</p>
          </aside>
          {/* REPRODUCIBLE SAMPLE PROMPT BOX */}
          <section
            id="reproducible-prompt"
            className="rounded-2xl border border-indigo-200 dark:border-indigo-900/70 bg-indigo-50/50 dark:bg-indigo-950/20 p-5 space-y-3 scroll-mt-24"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="space-y-0.5">
                <div className="text-xs font-extrabold uppercase tracking-wider text-indigo-800 dark:text-indigo-300 flex items-center gap-1.5">
                  <Terminal className="w-4 h-4" />
                  <span>{pickAcademyTri(lang, article.samplePrompt.title)}</span>
                </div>
                <p className="text-[11px] font-mono text-slate-500">
                  {pickAcademyTri(lang, article.samplePrompt.modelParams)}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyPrompt}
                className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition"
              >
                {copiedPrompt ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>
                  {copiedPrompt
                    ? tx({ vi: "Đã sao chép!", en: "Copied!", zh: "已复制！" })
                    : tx({ vi: "Sao chép mẫu", en: "Copy template", zh: "一键复制" })}
                </span>
              </button>
            </div>
            <pre className="whitespace-pre-wrap font-mono text-xs sm:text-[13px] bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200 p-4 rounded-xl border border-indigo-200/80 dark:border-indigo-900/60 leading-relaxed">
              {pickAcademyTri(lang, article.samplePrompt.promptText)}
            </pre>
            <p className="text-xs text-indigo-950 dark:text-indigo-200">
              <strong>
                {tx({
                  vi: "Chốt kiểm chứng Con người (HITL): ",
                  en: "Human-in-the-Loop (HITL) Check: ",
                  zh: "人工核验把关（HITL）：",
                })}
              </strong>
              {pickAcademyTri(lang, article.samplePrompt.hitlCheck)}
            </p>
          </section>

          {/* INTERACTIVE PRE-SUBMISSION CHECKLIST */}
          <section id="self-audit-checklist" className="space-y-3 scroll-mt-24">
            <h2 className="font-serif text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              {tx({
                vi: "Bảng Kiểm Tự Kiểm toán Trước Khi Nộp Bài",
                en: "Pre-Submission Self-Audit Checklist",
                zh: "投稿前 AI 合规自查清单",
              })}
            </h2>
            <ul className="space-y-2">
              {article.checklist.map((item, idx) => {
                const checked = checkedItems.includes(idx);
                return (
                  <li key={idx}>
                    <button
                      type="button"
                      onClick={() => toggleChecklist(idx)}
                      className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm flex items-start gap-2.5 transition cursor-pointer ${
                        checked
                          ? "bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800 text-emerald-950 dark:text-emerald-100 line-through opacity-80"
                          : "bg-slate-50/70 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-emerald-400"
                      }`}
                    >
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          checked ? "text-emerald-600" : "text-slate-400"
                        }`}
                      />
                      <span>{pickAcademyTri(lang, item)}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* FAQ SECTION (Mapped 1-to-1 to FAQPage JSON-LD) */}
          <section id="faq" className="space-y-3 scroll-mt-24">
            <h2 className="font-serif text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-[#146EBE]" />
              <span>
                {tx({
                  vi: "Câu hỏi Thường gặp (FAQ)",
                  en: "Frequently Asked Questions (FAQ)",
                  zh: "常见问题解答（FAQ）",
                })}
              </span>
            </h2>
            <div className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
              {article.faq.map((f, idx) => (
                <details key={idx} open={idx === 0} className="group py-3.5">
                  <summary className="cursor-pointer font-bold text-sm text-slate-900 dark:text-white flex items-center justify-between gap-3 list-none">
                    <span>{pickAcademyTri(lang, f.q)}</span>
                    <ArrowRight className="w-4 h-4 shrink-0 text-slate-400 transition-transform group-open:rotate-90" />
                  </summary>
                  <p className="pt-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {pickAcademyTri(lang, f.a)}
                  </p>
                </details>
              ))}
            </div>
          </section>

          {/* APA 7th SEMINAL REFERENCES WITH LIVE DOI/URL */}
          <section
            id="references"
            className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2.5 scroll-mt-24"
          >
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
              <Quote className="w-3.5 h-3.5" />
              <span>
                {tx({
                  vi: "Tài liệu Học thuật & Chính sách Gốc (APA 7th)",
                  en: "Primary Scholarly & Policy References (APA 7th)",
                  zh: "核心参考文献与权威政策出处（APA 7th）",
                })}
              </span>
            </h2>
            <ul className="space-y-2 text-xs font-serif text-slate-700 dark:text-slate-300">
              {article.keyReferences.map((ref, idx) => (
                <li key={idx} id={`ref-${idx + 1}`} className="scroll-mt-24 pl-5 -indent-5 leading-relaxed target:bg-amber-100 dark:target:bg-amber-950">
                  <span>{ref.apa}</span>{" "}
                  {ref.url && (
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex max-w-full indent-0 items-center gap-1 text-[#146EBE] dark:text-sky-300 hover:underline font-sans font-semibold"
                    >
                      <span className="break-all">{ref.url}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </section>

          {/* LEXICON LINKS & LAB CTA */}
          <div className="pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold text-slate-500 flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5" />
                {tx({
                  vi: "Thuật ngữ Từ điển liên kết trực tiếp:",
                  en: "Linked Lexicon Concepts:",
                  zh: "本文关联词典核心术语：",
                })}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {article.dictionarySlugs.map((s) => (
                  <GlossaryLink key={s} slug={s} label={article.dictionaryLabels?.[s]?.[lang]} />
                ))}
              </div>
            </div>

            <Link
              href={localizePath(article.actionLabHref)}
              className="px-4 py-2.5 rounded-xl bg-[#146EBE] hover:bg-[#0f5ba0] text-white text-xs font-bold inline-flex items-center gap-2 shadow-xs transition"
            >
              <FlaskConical className="w-4 h-4" />
              <span>{pickAcademyTri(lang, article.actionLabLabel)}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </article>

        {/* Right 3-Col Sticky TOC & Related Articles */}
        <aside className="lg:col-span-3 space-y-5 lg:sticky lg:top-20">
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <ListTree className="w-3.5 h-3.5 text-[#146EBE]" />
              <span>
                {tx({ vi: "Mục lục chuyên khảo", en: "On this page", zh: "本文目录" })}
              </span>
            </h3>
            <ul className="space-y-1.5 text-xs">
              <li>
                <a
                  href="#direct-answer"
                  className="block py-1 text-slate-600 dark:text-slate-300 hover:text-[#146EBE] font-medium"
                >
                  {tx({ vi: "Tóm tắt trực diện (TL;DR)", en: "Direct Answer", zh: "核心直接解答" })}
                </a>
              </li>
              <li>
                <a
                  href="#comparison-matrix"
                  className="block py-1 text-slate-600 dark:text-slate-300 hover:text-[#146EBE] font-medium"
                >
                  {tx({ vi: "Bảng đối chiếu", en: "Comparison Matrix", zh: "核心标准对照表" })}
                </a>
              </li>
              {article.sections.map((sec) => (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    className="block py-1 text-slate-600 dark:text-slate-300 hover:text-[#146EBE] font-medium line-clamp-2"
                  >
                    {pickAcademyTri(lang, sec.heading)}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#reproducible-prompt"
                  className="block py-1 text-slate-600 dark:text-slate-300 hover:text-[#146EBE] font-medium"
                >
                  {tx({ vi: "Mẫu Prompt tái lập", en: "Reproducible Prompt", zh: "可复现提示词模板" })}
                </a>
              </li>
              <li>
                <a
                  href="#self-audit-checklist"
                  className="block py-1 text-slate-600 dark:text-slate-300 hover:text-[#146EBE] font-medium"
                >
                  {tx({ vi: "Checklist tự kiểm toán", en: "Self-Audit Checklist", zh: "投稿前自查清单" })}
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="block py-1 text-slate-600 dark:text-slate-300 hover:text-[#146EBE] font-medium"
                >
                  {tx({ vi: "Câu hỏi thường gặp (FAQ)", en: "FAQ", zh: "常见问题" })}
                </a>
              </li>
              <li>
                <a
                  href="#references"
                  className="block py-1 text-slate-600 dark:text-slate-300 hover:text-[#146EBE] font-medium"
                >
                  {tx({ vi: "Tài liệu tham khảo APA 7th", en: "APA 7th References", zh: "参考文献 (APA 7th)" })}
                </a>
              </li>
            </ul>
          </section>

          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
              {tx({
                vi: "Chuyên khảo liên quan",
                en: "Related Monographs",
                zh: "相关延伸专刊",
              })}
            </h3>
            <div className="space-y-2.5">
              {relatedArticles.map((ra) => (
                <Link
                  key={ra.id}
                  href={localizePath(`/hoc-vien/bai-viet/${ra.slug}`)}
                  className="block p-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 hover:border-[#146EBE] transition space-y-1"
                >
                  <span className="text-[10px] font-bold uppercase text-[#146EBE] dark:text-sky-300">
                    {pickAcademyTri(lang, getAiCategoryMeta(ra.category).shortLabel)}
                  </span>
                  <div className="text-xs font-serif font-bold text-slate-900 dark:text-white line-clamp-2">
                    {pickAcademyTri(lang, ra.title)}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}

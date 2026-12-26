"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Copy,
  Check,
  Printer,
  Sparkles,
  AlertTriangle,
  BookOpen,
  Wrench,
  CheckCircle2,
  Compass,
} from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import { initDocumentTheme, applyDocumentTheme } from "@/lib/theme-helper";
import {
  ResearchMethodItem,
  METHOD_GROUPS,
  AI_SHIFT_LABELS,
} from "@/lib/research-methods-data";

interface ResearchMethodDetailViewProps {
  method: ResearchMethodItem;
  prevMethod: ResearchMethodItem | null;
  nextMethod: ResearchMethodItem | null;
  relatedMethods: ResearchMethodItem[];
}

export default function ResearchMethodDetailView({
  method,
  prevMethod,
  nextMethod,
  relatedMethods,
}: ResearchMethodDetailViewProps) {
  const [languageMode, setLanguageMode] = useState<"vi" | "en">("vi");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);

  useEffect(() => {
    const dark = initDocumentTheme();
    setIsDarkMode(dark);
    const savedLang = localStorage.getItem("rv_lang");
    if (savedLang === "en" || savedLang === "vi") {
      setLanguageMode(savedLang);
    }
  }, []);

  const handleToggleLanguage = (mode: "vi" | "en") => {
    setLanguageMode(mode);
    localStorage.setItem("rv_lang", mode);
  };

  const handleToggleTheme = () => {
    const next = !isDarkMode;
    setIsDarkMode(next);
    applyDocumentTheme(next);
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      // ignore
    }
  };

  const isEn = languageMode === "en";
  const groupMeta = METHOD_GROUPS.find((g) => g.id === method.group);
  const shiftInfo = AI_SHIFT_LABELS[method.aiShiftLevel];

  const shiftBadgeCls =
    method.aiShiftLevel === "transform"
      ? "bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800"
      : method.aiShiftLevel === "augment"
        ? "bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800"
        : "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800";

  return (
    <div className={isDarkMode ? "dark w-full min-h-screen" : "w-full min-h-screen"}>
      <div className="min-h-screen flex flex-col bg-[#faf8f4] dark:bg-[#070B14] text-slate-900 dark:text-slate-100 transition-colors duration-200">
        <SiteHeader
          languageMode={languageMode}
          onToggleLanguage={handleToggleLanguage}
          isDarkMode={isDarkMode}
          onToggleTheme={handleToggleTheme}
        />

        <main className="flex-1 max-w-[1160px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
          {/* Breadcrumb & Actions */}
          <div className="no-print flex flex-wrap items-center justify-between gap-3">
            <nav className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <Link href="/" className="hover:text-amber-700 dark:hover:text-amber-400">
                {isEn ? "Home" : "Trang chủ"}
              </Link>
              <span>/</span>
              <Link
                href="/phuong-phap-nghien-cuu"
                className="hover:text-amber-700 dark:hover:text-amber-400"
              >
                {isEn ? "Research Methods" : "Phương pháp nghiên cứu"}
              </Link>
              <span>/</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {method.shortName}
              </span>
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyUrl}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold cursor-pointer"
              >
                {copiedUrl ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
                <span>{copiedUrl ? (isEn ? "Copied" : "Đã chép link") : (isEn ? "Copy URL" : "Chép link")}</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 cursor-pointer"
                title={isEn ? "Print / Save PDF" : "In / Lưu PDF"}
              >
                <Printer size={14} />
              </button>
            </div>
          </div>

          {/* Hero Profile Card */}
          <article className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="p-6 sm:p-8 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-br from-amber-50/90 via-white to-orange-50/50 dark:from-amber-950/30 dark:via-slate-900 dark:to-slate-950 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md bg-slate-900 dark:bg-slate-800 text-white">
                  {method.code} / 26
                </span>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                  {isEn ? groupMeta?.nameEn : groupMeta?.nameVi}
                </span>
                <span
                  className={`text-xs font-bold px-2.5 py-1 rounded-full border ${shiftBadgeCls}`}
                >
                  {isEn ? shiftInfo.en : shiftInfo.vi}
                </span>
              </div>

              <div>
                <h1 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white leading-tight">
                  {isEn ? method.nameEn : method.nameVi}
                </h1>
                {!isEn && (
                  <p className="font-mono text-sm text-amber-700 dark:text-amber-400 mt-1">
                    {method.nameEn}
                  </p>
                )}
              </div>

              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed max-w-4xl">
                {isEn ? method.summaryEn : method.summaryVi}
              </p>

              <div className="p-4 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-amber-200/80 dark:border-amber-900/50 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                <strong className="text-amber-800 dark:text-amber-300">
                  {isEn ? "When to choose this method: " : "Khi nào nên chọn phương pháp này: "}
                </strong>
                {isEn ? method.whenToUseEn : method.whenToUseVi}
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-8">
              {/* AI Breakthrough Highlight */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-cyan-50/90 to-amber-50/70 dark:from-cyan-950/30 dark:to-amber-950/20 border border-cyan-200/80 dark:border-cyan-900/50 space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest font-bold text-cyan-800 dark:text-cyan-300">
                  <Sparkles size={15} />
                  <span>
                    {isEn
                      ? "Key Shift When Augmented with AI"
                      : "Điểm thay đổi đột phá khi ứng dụng AI"}
                  </span>
                </div>
                <p className="text-sm text-slate-800 dark:text-slate-100 leading-relaxed font-medium">
                  {isEn ? method.aiBreakthroughEn : method.aiBreakthroughVi}
                </p>
              </div>

              {/* Traditional vs AI-Augmented Workflow Comparison */}
              <section className="space-y-4">
                <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Compass size={20} className="text-amber-600" />
                  <span>
                    {isEn
                      ? "Traditional Workflow vs. AI-Augmented Workflow"
                      : "So sánh Quy trình Truyền thống ↔ Khi tích hợp AI"}
                  </span>
                </h2>

                <div className="space-y-3">
                  {method.workflowComparison.map((step, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden"
                    >
                      <div className="px-4 py-2 bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-800 dark:text-slate-200">
                        {idx + 1}. {isEn ? step.phaseEn : step.phaseVi}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200 dark:divide-slate-800">
                        <div className="p-4 bg-white dark:bg-slate-900 space-y-1">
                          <div className="text-[10px] font-mono uppercase tracking-wider font-bold text-slate-500">
                            {isEn ? "Traditional" : "Truyền thống"}
                          </div>
                          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                            {isEn ? step.traditionalEn : step.traditionalVi}
                          </p>
                        </div>
                        <div className="p-4 bg-cyan-50/40 dark:bg-cyan-950/15 space-y-1">
                          <div className="text-[10px] font-mono uppercase tracking-wider font-bold text-cyan-700 dark:text-cyan-400">
                            {isEn ? "AI-Augmented" : "Khi ứng dụng AI"}
                          </div>
                          <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
                            {isEn ? step.aiAugmentedEn : step.aiAugmentedVi}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Tools & Q1 Pitfalls */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
                  <div className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Wrench size={16} className="text-amber-600" />
                    <span>{isEn ? "Software & AI Tooling" : "Phần mềm & Công cụ AI"}</span>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div>
                      <span className="text-slate-500 font-semibold block mb-1">
                        {isEn ? "Standard Tools:" : "Công cụ chuẩn truyền thống:"}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {method.traditionalTools.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-medium"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span className="text-cyan-700 dark:text-cyan-400 font-semibold block mb-1">
                        {isEn ? "AI-Augmented Tools:" : "Công cụ AI bổ trợ:"}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {method.aiTools.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-1 rounded-lg bg-cyan-50 dark:bg-cyan-950/60 border border-cyan-200 dark:border-cyan-800 text-cyan-900 dark:text-cyan-200 font-medium"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-5 rounded-xl bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200/80 dark:border-rose-900/50 space-y-3">
                  <div className="text-sm font-bold text-rose-800 dark:text-rose-300 flex items-center gap-2">
                    <AlertTriangle size={16} />
                    <span>
                      {isEn
                        ? "Q1 Pitfalls & Ethical Boundaries with AI"
                        : "Ranh giới đạo đức & Bẫy phản biện Q1"}
                    </span>
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm text-rose-950 dark:text-rose-100 leading-relaxed">
                    {(isEn ? method.q1PitfallsEn : method.q1PitfallsVi).map(
                      (pit, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 size={14} className="text-rose-500 shrink-0 mt-1" />
                          <span>{pit}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>
              </div>

              {/* Seminal References */}
              <div className="pt-6 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
                <h3 className="text-xs font-mono uppercase tracking-wider font-bold text-slate-500 flex items-center gap-1.5">
                  <BookOpen size={13} />
                  <span>{isEn ? "Seminal References" : "Tài liệu nền tảng (Seminal References)"}</span>
                </h3>
                <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400 font-serif">
                  {method.seminalCitations.map((ref, i) => (
                    <li key={i} className="pl-4 -indent-4 leading-relaxed">
                      {ref}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Ecosystem Cross-Links */}
              <div className="pt-5 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-2">
                {method.relatedDictTerms.map((term) => (
                  <Link
                    key={term.id}
                    href={`/tra-cuu-tu-dien?term=${term.id}&lang=${languageMode}`}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800"
                  >
                    <span>{term.label}</span>
                    <ArrowRight size={12} />
                  </Link>
                ))}
                <Link
                  href={method.relatedAiRoute.href}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-cyan-50 dark:bg-cyan-950/60 text-cyan-800 dark:text-cyan-200 border border-cyan-200 dark:border-cyan-800"
                >
                  <Sparkles size={12} />
                  <span>
                    {isEn
                      ? method.relatedAiRoute.labelEn
                      : method.relatedAiRoute.labelVi}
                  </span>
                  <ArrowRight size={12} />
                </Link>
              </div>
            </div>
          </article>

          {/* Prev / Next Navigation */}
          <div className="no-print grid grid-cols-1 sm:grid-cols-2 gap-4">
            {prevMethod ? (
              <Link
                href={`/phuong-phap-nghien-cuu/${prevMethod.slug}`}
                className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-400 transition flex items-center gap-3"
              >
                <ArrowLeft size={16} className="text-amber-600 shrink-0" />
                <div className="min-w-0">
                  <div className="text-[10px] font-mono text-slate-400 uppercase">
                    {isEn ? "Previous" : "Phương pháp trước"}
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white truncate">
                    {prevMethod.code}. {isEn ? prevMethod.nameEn : prevMethod.nameVi}
                  </div>
                </div>
              </Link>
            ) : (
              <div />
            )}

            {nextMethod && (
              <Link
                href={`/phuong-phap-nghien-cuu/${nextMethod.slug}`}
                className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-400 transition flex items-center justify-end gap-3 text-right"
              >
                <div className="min-w-0">
                  <div className="text-[10px] font-mono text-slate-400 uppercase">
                    {isEn ? "Next" : "Phương pháp tiếp theo"}
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white truncate">
                    {nextMethod.code}. {isEn ? nextMethod.nameEn : nextMethod.nameVi}
                  </div>
                </div>
                <ArrowRight size={16} className="text-amber-600 shrink-0" />
              </Link>
            )}
          </div>

          {/* Related Methods in Same Group */}
          {relatedMethods.length > 0 && (
            <section className="no-print space-y-3">
              <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
                {isEn
                  ? `More in ${groupMeta?.nameEn}`
                  : `Các phương pháp khác trong nhóm ${groupMeta?.nameVi}`}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {relatedMethods.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/phuong-phap-nghien-cuu/${rel.slug}`}
                    className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-400 transition"
                  >
                    <div className="text-[10px] font-mono text-amber-700 dark:text-amber-400 font-bold mb-1">
                      {rel.code}
                    </div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white">
                      {isEn ? rel.nameEn : rel.nameVi}
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

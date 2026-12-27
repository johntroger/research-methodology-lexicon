"use client";

import React, { useState, useEffect, useMemo } from "react";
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
  Loader2,
  Terminal,
  Database,
  ShieldCheck,
  Lightbulb,
  Bookmark,
} from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import { useLanguage, type SupportedLanguage } from "@/lib/i18n";
import { METHOD_GROUP_ZH, METHOD_ZH } from "@/lib/i18n/zh-overlays/research-methods-zh";
import { initDocumentTheme, applyDocumentTheme } from "@/lib/theme-helper";
import {
  ResearchMethodItem,
  METHOD_GROUPS,
  AI_SHIFT_LABELS,
} from "@/lib/research-methods-data";
import { getMethodEnrichment } from "@/lib/research-methods-enrichment";

interface ResearchMethodDetailViewProps {
  method: ResearchMethodItem;
  prevMethod: ResearchMethodItem | null;
  nextMethod: ResearchMethodItem | null;
  relatedMethods: ResearchMethodItem[];
}

interface ApplyMethodResult {
  fitScore: number;
  fitVerdict: string;
  tailoredDesignSteps: string[];
  aiIntegrationSteps: string[];
  starterCodeOrPrompt: string;
  likelyReviewerQuestions: string[];
  engine: "gemini" | "rule-engine";
  modelUsed?: string;
}

export default function ResearchMethodDetailView({
  method,
  prevMethod,
  nextMethod,
  relatedMethods,
}: ResearchMethodDetailViewProps) {
  const { lang: siteLang, setLanguage: setSiteLanguage, tx, localizePath } = useLanguage();
  const [languageMode, setLanguageMode] = useState<"vi" | "en">(siteLang === "vi" ? "vi" : "en");

  useEffect(() => {
    setLanguageMode(siteLang === "vi" ? "vi" : "en");
  }, [siteLang]);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [copiedPlan, setCopiedPlan] = useState(false);

  // Interactive Workbench state
  const [userTopic, setUserTopic] = useState("");
  const [userDataNote, setUserDataNote] = useState("");
  const [loadingApply, setLoadingApply] = useState(false);
  const [applyResult, setApplyResult] = useState<ApplyMethodResult | null>(null);

  // Interactive Reporting Checklist state (persisted in localStorage)
  const [checkedItems, setCheckedItems] = useState<number[]>([]);
  const [isShortlisted, setIsShortlisted] = useState(false);

  useEffect(() => {
    const dark = initDocumentTheme();
    setIsDarkMode(dark);
    const savedLang = localStorage.getItem("rv_lang");
    if (savedLang === "en" || savedLang === "vi") {
      setLanguageMode(savedLang);
    }
    try {
      const rawChecks = localStorage.getItem("rv_method_checklists_v1");
      if (rawChecks) {
        const parsed = JSON.parse(rawChecks);
        if (Array.isArray(parsed?.[method.slug])) {
          setCheckedItems(parsed[method.slug]);
        }
      }
      const rawWs = localStorage.getItem("rv_methodology_workspace_v1");
      if (rawWs) {
        const ws = JSON.parse(rawWs);
        if (Array.isArray(ws?.shortlistSlugs)) {
          setIsShortlisted(ws.shortlistSlugs.includes(method.slug));
        }
      }
    } catch {
      // ignore
    }
  }, [method.slug]);

  const toggleShortlist = () => {
    try {
      const rawWs = localStorage.getItem("rv_methodology_workspace_v1");
      const ws = rawWs
        ? JSON.parse(rawWs)
        : { shortlistSlugs: [], lastSampleSummary: "", lastDagFormula: "", lastCsvSummary: "" };
      const list: string[] = Array.isArray(ws.shortlistSlugs) ? ws.shortlistSlugs : [];
      const next = list.includes(method.slug)
        ? list.filter((s) => s !== method.slug)
        : [...list, method.slug];
      ws.shortlistSlugs = next;
      localStorage.setItem("rv_methodology_workspace_v1", JSON.stringify(ws));
      setIsShortlisted(next.includes(method.slug));
    } catch {
      // ignore
    }
  };

  const handleToggleLanguage = (mode: SupportedLanguage) => {
    setSiteLanguage(mode);
    const effective: "vi" | "en" = mode === "vi" ? "vi" : "en";
    setLanguageMode(effective);
    localStorage.setItem("rv_lang", effective);
  };

  const handleToggleTheme = () => {
    const next = !isDarkMode;
    setIsDarkMode(next);
    applyDocumentTheme(next);
  };

  const isZh = siteLang === "zh";
  const isEn = siteLang !== "vi";
  const groupMeta = METHOD_GROUPS.find((g) => g.id === method.group);
  const shiftInfo = AI_SHIFT_LABELS[method.aiShiftLevel];
  const enr = useMemo(() => getMethodEnrichment(method.slug), [method.slug]);

  const checklist = isEn ? enr.reportingChecklistEn : enr.reportingChecklistVi;
  const readinessPct =
    checklist.length === 0
      ? 0
      : Math.round((checkedItems.length / checklist.length) * 100);

  const livePrompt = (
    isEn ? enr.aiPromptTemplateEn : enr.aiPromptTemplateVi
  ).replace(
    "[ĐỀ TÀI]",
    userTopic.trim() || (isEn ? enr.sampleTopicEn : enr.sampleTopicVi)
  );

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(livePrompt);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleApplyMethod = async () => {
    const topicToSend = userTopic.trim();
    if (!topicToSend) return;
    setLoadingApply(true);
    try {
      const res = await fetch("/api/research-methods/advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "apply_method",
          methodSlug: method.slug,
          userTopic: topicToSend,
          userDataNote: userDataNote.trim(),
          language: languageMode,
        }),
      });
      const data = await res.json();
      if (data?.success && data?.result) {
        setApplyResult(data.result);
      }
    } catch {
      // ignore
    } finally {
      setLoadingApply(false);
    }
  };

  const handleCopyPlan = async () => {
    if (!applyResult) return;
    const text = [
      `# ${isEn ? method.nameEn : method.nameVi} — ${userTopic}`,
      `Fit Score: ${applyResult.fitScore}/100`,
      applyResult.fitVerdict,
      "",
      `## ${isEn ? "Design Steps" : "Các bước thiết kế"}`,
      ...applyResult.tailoredDesignSteps.map((s, i) => `${i + 1}. ${s}`),
      "",
      `## ${isEn ? "AI Integration" : "Tích hợp AI an toàn"}`,
      ...applyResult.aiIntegrationSteps.map((s) => `- ${s}`),
      "",
      `## ${isEn ? "Likely Q1 Reviewer Questions" : "Câu hỏi phản biện Q1 dự kiến"}`,
      ...applyResult.likelyReviewerQuestions.map((s) => `- ${s}`),
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopiedPlan(true);
      setTimeout(() => setCopiedPlan(false), 2000);
    } catch {
      // ignore
    }
  };

  const toggleCheck = (idx: number) => {
    setCheckedItems((prev) => {
      const next = prev.includes(idx)
        ? prev.filter((x) => x !== idx)
        : [...prev, idx];
      try {
        const raw = localStorage.getItem("rv_method_checklists_v1");
        const map = raw ? JSON.parse(raw) : {};
        map[method.slug] = next;
        localStorage.setItem("rv_method_checklists_v1", JSON.stringify(map));
      } catch {
        // ignore
      }
      return next;
    });
  };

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
          languageMode={siteLang}
          onToggleLanguage={handleToggleLanguage}
          isDarkMode={isDarkMode}
          onToggleTheme={handleToggleTheme}
        />

        <main className="flex-1 w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-8 space-y-8">
          {/* Breadcrumb & Actions */}
          <div className="no-print flex flex-wrap items-center justify-between gap-3">
            <nav className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <Link href={localizePath("/")} className="hover:text-amber-700 dark:hover:text-amber-400">
                {tx({ vi: "Trang chủ", en: "Home", zh: "首页" })}
              </Link>
              <span>/</span>
              <Link
                href={localizePath("/phuong-phap-nghien-cuu")}
                className="hover:text-amber-700 dark:hover:text-amber-400"
              >
                {tx({ vi: "Phương pháp nghiên cứu", en: "Research Methods", zh: "研究方法" })}
              </Link>
              <span>/</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {siteLang === "zh" ? METHOD_ZH[method.slug]?.name || method.shortName : method.shortName}
              </span>
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleShortlist}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer transition ${
                  isShortlisted
                    ? "border-amber-400 bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300"
                    : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200"
                }`}
              >
                <Bookmark size={13} className={isShortlisted ? "fill-current" : ""} />
                <span>
                  {isShortlisted
                    ? tx({ vi: "Đã lưu", en: "Shortlisted", zh: "已收藏" })
                    : tx({ vi: "Lưu phương pháp", en: "Shortlist", zh: "收藏方法" })}
                </span>
              </button>
              <button
                type="button"
                onClick={handleCopyUrl}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold cursor-pointer"
              >
                {copiedUrl ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
                <span>
                  {copiedUrl
                    ? tx({ vi: "Đã chép link", en: "Copied", zh: "已复制链接" })
                    : tx({ vi: "Chép link", en: "Copy URL", zh: "复制链接" })}
                </span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 cursor-pointer"
                title={tx({ vi: "In / Lưu PDF", en: "Print / Save PDF", zh: "打印 / 保存 PDF" })}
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
                  {isZh && groupMeta ? METHOD_GROUP_ZH[groupMeta.id].name : isEn ? groupMeta?.nameEn : groupMeta?.nameVi}
                </span>
                <span
                  className={`text-xs font-bold px-2.5 py-1 rounded-full border ${shiftBadgeCls}`}
                >
                  {isEn ? shiftInfo.en : shiftInfo.vi}
                </span>
              </div>

              <div>
                <h1 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white leading-tight">
                  {isZh && METHOD_ZH[method.slug] ? METHOD_ZH[method.slug].name : isEn ? method.nameEn : method.nameVi}
                </h1>
                {(siteLang === "vi" || siteLang === "zh") && (
                  <p className="font-mono text-sm text-amber-700 dark:text-amber-400 mt-1">
                    {method.nameEn}
                  </p>
                )}
              </div>

              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed max-w-4xl">
                {isZh && METHOD_ZH[method.slug] ? METHOD_ZH[method.slug].summary : isEn ? method.summaryEn : method.summaryVi}
              </p>

              <div className="p-4 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-amber-200/80 dark:border-amber-900/50 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                <strong className="text-amber-800 dark:text-amber-300">
                  {tx({
                    vi: "Khi nào nên chọn phương pháp này: ",
                    en: "When to choose this method: ",
                    zh: "适用场景与选择建议：",
                  })}
                </strong>
                {isEn ? method.whenToUseEn : method.whenToUseVi}
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-8">
              {/* INTERACTIVE WORKBENCH: APPLY THIS METHOD TO YOUR TOPIC */}
              <section className="no-print rounded-2xl bg-gradient-to-br from-cyan-50/80 via-white to-amber-50/60 dark:from-cyan-950/25 dark:via-slate-950 dark:to-amber-950/20 border border-cyan-200 dark:border-cyan-900/60 p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-cyan-700 dark:text-cyan-400">
                      <Sparkles size={13} />
                      <span>
                        {isEn
                          ? "Interactive Method Workbench"
                          : "Thực hành Áp dụng vào Đề tài của bạn"}
                      </span>
                    </div>
                    <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                      {isEn
                        ? `Apply ${method.shortName} to your own study`
                        : `Nhập đề tài để nhận thiết kế ${method.shortName}, prompt & câu hỏi phản biện Q1`}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setUserTopic(isEn ? enr.sampleTopicEn : enr.sampleTopicVi);
                      setApplyResult(null);
                    }}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-900 border border-cyan-200 dark:border-cyan-800 text-cyan-800 dark:text-cyan-300 cursor-pointer"
                  >
                    {isEn ? "Use sample topic" : "Dùng đề tài mẫu"}
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                  <input
                    type="text"
                    value={userTopic}
                    onChange={(e) => setUserTopic(e.target.value)}
                    placeholder={
                      isEn
                        ? `Enter your topic (e.g., ${enr.sampleTopicEn})`
                        : `Nhập tên đề tài của bạn (VD: ${enr.sampleTopicVi})`
                    }
                    className="md:col-span-6 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                  />
                  <input
                    type="text"
                    value={userDataNote}
                    onChange={(e) => setUserDataNote(e.target.value)}
                    placeholder={
                      isEn
                        ? "Planned data / sample size (optional)"
                        : "Dữ liệu / cỡ mẫu dự kiến (tùy chọn)"
                    }
                    className="md:col-span-3 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm"
                  />
                  <button
                    type="button"
                    disabled={loadingApply || !userTopic.trim()}
                    onClick={handleApplyMethod}
                    className="md:col-span-3 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-700 hover:to-teal-700 text-white text-xs sm:text-sm font-bold transition flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    {loadingApply ? (
                      <Loader2 size={15} className="animate-spin" />
                    ) : (
                      <Sparkles size={15} />
                    )}
                    <span>
                      {loadingApply
                        ? isEn
                          ? "Generating..."
                          : "Đang tư vấn..."
                        : isEn
                          ? "Generate Plan"
                          : "Tư vấn Thiết kế AI"}
                    </span>
                  </button>
                </div>

                {/* Live Starter Prompt */}
                <div className="p-4 rounded-xl bg-slate-900 dark:bg-slate-950 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-cyan-300">
                      <Terminal size={13} />
                      <span>
                        {isEn
                          ? `Live Prompt Template for ${method.shortName}`
                          : `Prompt AI chuyên biệt cho ${method.shortName} (tự điền đề tài)`}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyPrompt}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-[11px] font-bold cursor-pointer"
                    >
                      {copiedPrompt ? <Check size={12} /> : <Copy size={12} />}
                      <span>{copiedPrompt ? (isEn ? "Copied" : "Đã chép") : (isEn ? "Copy" : "Chép Prompt")}</span>
                    </button>
                  </div>
                  <pre className="text-xs font-mono text-slate-100 whitespace-pre-wrap leading-relaxed">
                    {livePrompt}
                  </pre>
                </div>

                {/* Tailored Advisor Output */}
                {applyResult && (
                  <div className="rounded-xl bg-white dark:bg-slate-900 border border-cyan-300 dark:border-cyan-800 p-5 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                          Fit Score: {applyResult.fitScore}/100
                        </span>
                        <span className="text-[10px] font-mono uppercase text-slate-500">
                          {applyResult.engine === "gemini"
                            ? `Gemini AI · ${applyResult.modelUsed || "live"}`
                            : isEn
                              ? "Rule Engine"
                              : "Bộ máy Học thuật"}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyPlan}
                        className="inline-flex items-center gap-1 px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold cursor-pointer"
                      >
                        {copiedPlan ? <Check size={12} /> : <Copy size={12} />}
                        <span>{copiedPlan ? (isEn ? "Copied" : "Đã chép") : (isEn ? "Copy Plan" : "Chép kế hoạch")}</span>
                      </button>
                    </div>

                    <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                      {applyResult.fitVerdict}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                      <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1.5">
                        <strong className="text-amber-700 dark:text-amber-400 block">
                          {isEn ? "4 Design Steps:" : "4 Bước thiết kế đề xuất:"}
                        </strong>
                        {applyResult.tailoredDesignSteps.map((s, i) => (
                          <div key={i} className="leading-relaxed">
                            {i + 1}. {s}
                          </div>
                        ))}
                      </div>
                      <div className="p-3.5 rounded-xl bg-cyan-50/50 dark:bg-cyan-950/20 border border-cyan-200 dark:border-cyan-900 space-y-1.5">
                        <strong className="text-cyan-800 dark:text-cyan-300 block">
                          {isEn ? "Safe AI Integration:" : "Tích hợp AI an toàn:"}
                        </strong>
                        {applyResult.aiIntegrationSteps.map((s, i) => (
                          <div key={i} className="leading-relaxed">
                            • {s}
                          </div>
                        ))}
                      </div>
                      <div className="p-3.5 rounded-xl bg-rose-50/60 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900 space-y-1.5">
                        <strong className="text-rose-700 dark:text-rose-300 block">
                          {isEn ? "Likely Reviewer 2 Questions:" : "Câu hỏi Phản biện Q1 dự kiến:"}
                        </strong>
                        {applyResult.likelyReviewerQuestions.map((s, i) => (
                          <div key={i} className="leading-relaxed">
                            • {s}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </section>

              {/* DEEP Q1 DETAILS: Sample/Data + Empirical Benchmarks */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2.5">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Database size={16} className="text-amber-600" />
                    <span>{isEn ? "Sample Size & Data Requirements" : "Yêu cầu Cỡ mẫu & Cấu trúc Dữ liệu"}</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {isEn ? enr.sampleAndDataEn : enr.sampleAndDataVi}
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200/80 dark:border-emerald-900/50 space-y-2.5">
                  <h3 className="text-sm font-bold text-emerald-900 dark:text-emerald-300 flex items-center gap-2">
                    <ShieldCheck size={16} />
                    <span>{isEn ? "Q1 Empirical & Reporting Benchmarks" : "Ngưỡng Thẩm định & Tiêu chuẩn Q1"}</span>
                  </h3>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-emerald-950 dark:text-emerald-100 leading-relaxed">
                    {(isEn ? enr.benchmarksEn : enr.benchmarksVi).map((b, i) => (
                      <li key={i}>• {b}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Example Study */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-50/90 to-cyan-50/70 dark:from-amber-950/25 dark:to-cyan-950/25 border border-amber-200/80 dark:border-amber-900/50 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest font-bold text-amber-800 dark:text-amber-300">
                  <Lightbulb size={15} />
                  <span>
                    {isEn ? "Illustrative AI-Augmented Study" : "Ví dụ minh họa nghiên cứu kết hợp AI"}
                  </span>
                </div>
                <p className="text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
                  {isEn ? enr.exampleStudyEn : enr.exampleStudyVi}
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

              {/* INTERACTIVE Q1 REPORTING CHECKLIST */}
              <section className="no-print p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
                    {isEn
                      ? "Interactive Q1 Reporting Readiness Checklist"
                      : "Checklist Tự kiểm tra Sẵn sàng Nộp bài Q1"}
                  </h3>
                  <span className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400">
                    {checkedItems.length}/{checklist.length} ({readinessPct}%)
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 transition-all duration-300"
                    style={{ width: `${readinessPct}%` }}
                  />
                </div>
                <div className="space-y-2">
                  {checklist.map((item, idx) => {
                    const checked = checkedItems.includes(idx);
                    return (
                      <label
                        key={idx}
                        className={`flex items-start gap-2.5 p-3 rounded-xl border text-xs sm:text-sm cursor-pointer transition ${
                          checked
                            ? "bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800 text-emerald-950 dark:text-emerald-100"
                            : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleCheck(idx)}
                          className="mt-0.5 accent-emerald-600"
                        />
                        <span className={checked ? "line-through opacity-80" : ""}>
                          {item}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </section>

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

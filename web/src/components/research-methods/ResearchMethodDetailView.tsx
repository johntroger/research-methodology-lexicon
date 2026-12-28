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
  Download,
  Code2,
  Table2,
  Calculator,
  GitBranch,
  FlaskConical,
  FileText,
} from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import DictionaryConceptStrip from "@/components/DictionaryConceptStrip";
import { METHOD_DICTIONARY_LINKS } from "@/lib/dictionary-links";
import { useLanguage, type SupportedLanguage } from "@/lib/i18n";
import { useAiConfig } from "@/lib/ai-config";
import { getProviderDisplayName } from "@/lib/ai-provider-client";
import AiEngineSwitcher from "@/components/AiEngineSwitcher";
import {
  buildLocalExportFooter,
  downloadTextFile,
  makeReportFilename,
} from "@/lib/export-report";
import {
  METHOD_GROUP_ZH,
  METHOD_ZH,
  METHOD_DETAIL_ZH,
  AI_SHIFT_ZH,
} from "@/lib/i18n/zh-overlays/research-methods-zh";
import { initDocumentTheme, applyDocumentTheme } from "@/lib/theme-helper";
import {
  ResearchMethodItem,
  METHOD_GROUPS,
  RESEARCH_METHODS,
  AI_SHIFT_LABELS,
} from "@/lib/research-methods-data";
import { getMethodEnrichment } from "@/lib/research-methods-enrichment";
import { getMethodCodePack } from "@/lib/research-methods-code-templates";
import SurveyAiStudio from "@/components/research-methods/SurveyAiStudio";
import SemAiStudio from "@/components/research-methods/SemAiStudio";
import RegressionHlmAiStudio from "@/components/research-methods/RegressionHlmAiStudio";
import ScalePsychometricsAiStudio from "@/components/research-methods/ScalePsychometricsAiStudio";
import PanelTimeSeriesAiStudio from "@/components/research-methods/PanelTimeSeriesAiStudio";
import RctAiStudio from "@/components/research-methods/RctAiStudio";
import DidAiStudio from "@/components/research-methods/DidAiStudio";
import MethodAiStudioShell from "@/components/research-methods/MethodAiStudioShell";
import { getMethodAiStudio } from "@/lib/ai-studios";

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
  engine: "byok" | "rule-engine";
  providerUsed?: string;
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
  const [starterCodeLang, setStarterCodeLang] = useState<"r" | "python" | "stata">("r");
  const [copiedStarterCode, setCopiedStarterCode] = useState(false);
  const [copiedTableTemplate, setCopiedTableTemplate] = useState(false);

  // Interactive Workbench state
  const aiConfig = useAiConfig();
  const [userTopic, setUserTopic] = useState("");
  const [userDataNote, setUserDataNote] = useState("");
  const [loadingApply, setLoadingApply] = useState(false);
  const [applyResult, setApplyResult] = useState<ApplyMethodResult | null>(null);
  const [applyError, setApplyError] = useState<string | null>(null);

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

  const groupMeta = METHOD_GROUPS.find((g) => g.id === method.group);
  const shiftInfo = AI_SHIFT_LABELS[method.aiShiftLevel];
  const enr = useMemo(() => getMethodEnrichment(method.slug), [method.slug]);
  const codePack = useMemo(() => getMethodCodePack(method.slug), [method.slug]);
  const zhDetail = METHOD_DETAIL_ZH[method.slug];
  const methodName = tx({
    vi: method.nameVi,
    en: method.nameEn,
    zh: METHOD_ZH[method.slug]?.name ?? method.nameEn,
  });
  const sampleTopicDefault = tx({
    vi: enr.sampleTopicVi,
    en: enr.sampleTopicEn,
    zh: `基于${METHOD_ZH[method.slug]?.name ?? method.shortName}的实证研究设计`,
  });

  const checklist = tx({
    vi: enr.reportingChecklistVi,
    en: enr.reportingChecklistEn,
    zh: zhDetail?.reportingChecklist ?? enr.reportingChecklistEn,
  });
  const readinessPct =
    checklist.length === 0
      ? 0
      : Math.round((checkedItems.length / checklist.length) * 100);

  const livePromptZh = `请以国际 Q1 期刊方法论评审专家的身份，针对以下研究课题制定完整的「${METHOD_ZH[method.slug]?.name ?? method.shortName}」研究方案：
- 研究课题：${userTopic.trim() || sampleTopicDefault}
- 请输出：1) 研究设计与识别策略；2) 样本量与核心检验阈值；3) 合规 AI 辅助环节与人工复核边界；4) 审稿人最可能提出的 3 个质疑及回应模板。`;

  const livePrompt = tx({
    vi: enr.aiPromptTemplateVi.replace("[ĐỀ TÀI]", userTopic.trim() || enr.sampleTopicVi),
    en: enr.aiPromptTemplateEn.replace("[ĐỀ TÀI]", userTopic.trim() || enr.sampleTopicEn),
    zh: livePromptZh,
  });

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
    if (aiConfig.config.mode === "byok" && !aiConfig.isByokReady) {
      aiConfig.openSettings();
      setApplyError(
        tx({
          vi: "Vui lòng nhập API Key AI của bạn hoặc chuyển sang Thuật toán Website.",
          en: "Please enter your AI API key or switch to Website Algorithm.",
          zh: "请先输入您的 AI API Key 或切换为网站内置算法。",
        })
      );
      return;
    }
    setLoadingApply(true);
    setApplyError(null);
    try {
      const res = await fetch("/api/research-methods/advisor", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...aiConfig.buildAiHeaders(),
        },
        body: JSON.stringify({
          mode: "apply_method",
          methodSlug: method.slug,
          userTopic: topicToSend,
          userDataNote: userDataNote.trim(),
          language: siteLang,
        }),
      });
      const data = await res.json();
      if (data?.success && data?.result) {
        setApplyResult(data.result);
      } else {
        if (data?.code === "MISSING_KEY" || data?.code === "AUTH_ERROR") {
          aiConfig.openSettings();
        }
        setApplyError(
          data?.error ||
            tx({
              vi: "Không thể tạo kế hoạch thiết kế. Vui lòng kiểm tra lại cấu hình AI.",
              en: "Could not generate plan. Please check your AI settings.",
              zh: "无法生成研究方案，请检查您的 AI 配置。",
            })
        );
      }
    } catch {
      setApplyError(
        tx({
          vi: "Lỗi kết nối máy chủ.",
          en: "Network error.",
          zh: "网络连接错误。",
        })
      );
    } finally {
      setLoadingApply(false);
    }
  };

  const handleCopyPlan = async () => {
    if (!applyResult) return;
    const text = [
      `# ${methodName} — ${userTopic}`,
      `${tx({ vi: "Điểm phù hợp", en: "Fit Score", zh: "匹配度评分" })}: ${applyResult.fitScore}/100`,
      applyResult.fitVerdict,
      "",
      `## ${tx({ vi: "Các bước thiết kế", en: "Design Steps", zh: "研究设计步骤" })}`,
      ...applyResult.tailoredDesignSteps.map((s, i) => `${i + 1}. ${s}`),
      "",
      `## ${tx({ vi: "Tích hợp AI an toàn", en: "AI Integration", zh: "合规 AI 融合建议" })}`,
      ...applyResult.aiIntegrationSteps.map((s) => `- ${s}`),
      "",
      `## ${tx({ vi: "Câu hỏi phản biện Q1 dự kiến", en: "Likely Q1 Reviewer Questions", zh: "Q1 审稿人高频质疑" })}`,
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
                  {method.code} / {RESEARCH_METHODS.length}
                </span>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                  {groupMeta
                    ? tx({
                        vi: groupMeta.nameVi,
                        en: groupMeta.nameEn,
                        zh: METHOD_GROUP_ZH[groupMeta.id].name,
                      })
                    : ""}
                </span>
                <span
                  className={`text-xs font-bold px-2.5 py-1 rounded-full border ${shiftBadgeCls}`}
                >
                  {tx({
                    vi: shiftInfo.vi,
                    en: shiftInfo.en,
                    zh: AI_SHIFT_ZH[method.aiShiftLevel],
                  })}
                </span>
              </div>

              <div>
                <h1 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white leading-tight">
                  {methodName}
                </h1>
                {(siteLang === "vi" || siteLang === "zh") && (
                  <p className="font-mono text-sm text-amber-700 dark:text-amber-400 mt-1">
                    {method.nameEn}
                  </p>
                )}
              </div>

              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed max-w-4xl">
                {tx({
                  vi: method.summaryVi,
                  en: method.summaryEn,
                  zh: METHOD_ZH[method.slug]?.summary ?? method.summaryEn,
                })}
              </p>

              <DictionaryConceptStrip
                items={METHOD_DICTIONARY_LINKS[method.slug] ?? []}
                languageMode={siteLang}
                accent="amber"
                compact
              />

              <div className="p-4 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-amber-200/80 dark:border-amber-900/50 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                <strong className="text-amber-800 dark:text-amber-300">
                  {tx({
                    vi: "Khi nào nên chọn phương pháp này: ",
                    en: "When to choose this method: ",
                    zh: "适用场景与选择建议：",
                  })}
                </strong>
                {tx({
                  vi: method.whenToUseVi,
                  en: method.whenToUseEn,
                  zh: METHOD_ZH[method.slug]?.summary ?? method.whenToUseEn,
                })}
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-8">
              {/* INTERACTIVE WORKBENCH: APPLY THIS METHOD TO YOUR TOPIC */}
              <section className="no-print rounded-2xl bg-gradient-to-br from-cyan-50/80 via-white to-amber-50/60 dark:from-cyan-950/25 dark:via-slate-950 dark:to-amber-950/20 border border-cyan-200 dark:border-cyan-900/60 p-5 sm:p-6 space-y-4">
                <AiEngineSwitcher languageMode={siteLang} />
                {applyError && (
                  <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300 flex items-center justify-between gap-2">
                    <span>{applyError}</span>
                    <button
                      type="button"
                      onClick={aiConfig.openSettings}
                      className="font-bold underline shrink-0 cursor-pointer"
                    >
                      {tx({ vi: "Mở cài đặt Key", en: "Open Key Settings", zh: "打开密钥设置" })}
                    </button>
                  </div>
                )}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-cyan-700 dark:text-cyan-400">
                      <Sparkles size={13} />
                      <span>
                        {tx({
                          vi: "Thực hành Áp dụng vào Đề tài của bạn",
                          en: "Interactive Method Workbench",
                          zh: "交互式课题应用工作台",
                        })}
                      </span>
                    </div>
                    <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                      {tx({
                        vi: `Nhập đề tài để nhận thiết kế ${method.shortName}, prompt & câu hỏi phản biện Q1`,
                        en: `Apply ${method.shortName} to your own study`,
                        zh: `输入研究课题，生成 ${method.shortName} 研究方案、专属 Prompt 与 Q1 审稿预警`,
                      })}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setUserTopic(sampleTopicDefault);
                      setApplyResult(null);
                    }}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-900 border border-cyan-200 dark:border-cyan-800 text-cyan-800 dark:text-cyan-300 cursor-pointer"
                  >
                    {tx({
                      vi: "Dùng đề tài mẫu",
                      en: "Use sample topic",
                      zh: "填入示例课题",
                    })}
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                  <input
                    type="text"
                    value={userTopic}
                    onChange={(e) => setUserTopic(e.target.value)}
                    placeholder={tx({
                      vi: `Nhập tên đề tài của bạn (VD: ${enr.sampleTopicVi})`,
                      en: `Enter your topic (e.g., ${enr.sampleTopicEn})`,
                      zh: `输入您的研究课题（例如：${sampleTopicDefault}）`,
                    })}
                    className="md:col-span-6 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                  />
                  <input
                    type="text"
                    value={userDataNote}
                    onChange={(e) => setUserDataNote(e.target.value)}
                    placeholder={tx({
                      vi: "Dữ liệu / cỡ mẫu dự kiến (tùy chọn)",
                      en: "Planned data / sample size (optional)",
                      zh: "预期数据来源 / 样本量（选填）",
                    })}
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
                        ? tx({ vi: "Đang tư vấn...", en: "Generating...", zh: "正在生成..." })
                        : tx({ vi: "Tư vấn Thiết kế AI", en: "Generate Plan", zh: "生成 AI 设计方案" })}
                    </span>
                  </button>
                </div>

                {/* Live Starter Prompt */}
                <div className="p-4 rounded-xl bg-slate-900 dark:bg-slate-950 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-cyan-300">
                      <Terminal size={13} />
                      <span>
                        {tx({
                          vi: `Prompt AI chuyên biệt cho ${method.shortName} (tự điền đề tài)`,
                          en: `Live Prompt Template for ${method.shortName}`,
                          zh: `${method.shortName} 专属 AI Prompt 模板（自动填入课题）`,
                        })}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyPrompt}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-[11px] font-bold cursor-pointer"
                    >
                      {copiedPrompt ? <Check size={12} /> : <Copy size={12} />}
                      <span>
                        {copiedPrompt
                          ? tx({ vi: "Đã chép", en: "Copied", zh: "已复制" })
                          : tx({ vi: "Chép Prompt", en: "Copy", zh: "复制 Prompt" })}
                      </span>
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
                          {tx({ vi: "Độ phù hợp", en: "Fit Score", zh: "匹配度评分" })}: {applyResult.fitScore}/100
                        </span>
                        <span className="text-[10px] font-mono uppercase text-slate-500">
                          {applyResult.engine === "byok"
                            ? `${getProviderDisplayName(applyResult.providerUsed)} · ${applyResult.modelUsed || "live"}`
                            : tx({ vi: "Thuật toán Website", en: "Website Algorithm", zh: "网站内置算法" })}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            if (!applyResult) return;
                            const md = [
                              `# ${methodName} — ${userTopic}`,
                              "",
                              `${tx({ vi: "Điểm phù hợp", en: "Fit Score", zh: "匹配度评分" })}: **${applyResult.fitScore}/100**`,
                              "",
                              applyResult.fitVerdict,
                              "",
                              `## ${tx({ vi: "Các bước thiết kế", en: "Design Steps", zh: "研究设计步骤" })}`,
                              ...applyResult.tailoredDesignSteps.map((s, i) => `${i + 1}. ${s}`),
                              "",
                              `## ${tx({ vi: "Tích hợp AI an toàn", en: "Safe AI Integration", zh: "合规 AI 融合建议" })}`,
                              ...applyResult.aiIntegrationSteps.map((s) => `- ${s}`),
                              "",
                              `## ${tx({ vi: "Câu hỏi phản biện Q1 dự kiến", en: "Likely Q1 Reviewer Questions", zh: "潜在 Q1 审稿人提问" })}`,
                              ...applyResult.likelyReviewerQuestions.map((s) => `- ${s}`),
                              "",
                              `## Prompt`,
                              "```",
                              applyResult.starterCodeOrPrompt,
                              "```",
                              buildLocalExportFooter(siteLang),
                            ].join("\n");
                            downloadTextFile(
                              md,
                              makeReportFilename(`method-${method.slug}`, userTopic, "md")
                            );
                          }}
                          className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-semibold cursor-pointer"
                        >
                          <Download size={12} />
                          <span>
                            {tx({ vi: "Tải kế hoạch (.md)", en: "Download (.md)", zh: "下载方案 (.md)" })}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={handleCopyPlan}
                          className="inline-flex items-center gap-1 px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold cursor-pointer"
                        >
                          {copiedPlan ? <Check size={12} /> : <Copy size={12} />}
                          <span>
                            {copiedPlan
                              ? tx({ vi: "Đã chép", en: "Copied", zh: "已复制" })
                              : tx({ vi: "Chép kế hoạch", en: "Copy Plan", zh: "复制方案" })}
                          </span>
                        </button>
                      </div>
                    </div>

                    <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                      {applyResult.fitVerdict}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                      <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1.5">
                        <strong className="text-amber-700 dark:text-amber-400 block">
                          {tx({
                            vi: "4 Bước thiết kế đề xuất:",
                            en: "4 Design Steps:",
                            zh: "4 步研究设计方案：",
                          })}
                        </strong>
                        {applyResult.tailoredDesignSteps.map((s, i) => (
                          <div key={i} className="leading-relaxed">
                            {i + 1}. {s}
                          </div>
                        ))}
                      </div>
                      <div className="p-3.5 rounded-xl bg-cyan-50/50 dark:bg-cyan-950/20 border border-cyan-200 dark:border-cyan-900 space-y-1.5">
                        <strong className="text-cyan-800 dark:text-cyan-300 block">
                          {tx({
                            vi: "Tích hợp AI an toàn:",
                            en: "Safe AI Integration:",
                            zh: "合规 AI 融合建议：",
                          })}
                        </strong>
                        {applyResult.aiIntegrationSteps.map((s, i) => (
                          <div key={i} className="leading-relaxed">
                            • {s}
                          </div>
                        ))}
                      </div>
                      <div className="p-3.5 rounded-xl bg-rose-50/60 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900 space-y-1.5">
                        <strong className="text-rose-700 dark:text-rose-300 block">
                          {tx({
                            vi: "Câu hỏi Phản biện Q1 dự kiến:",
                            en: "Likely Reviewer 2 Questions:",
                            zh: "Q1 审稿人高频质疑：",
                          })}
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

              {/* Flagship Method × AI Deep Studios */}
              {method.slug === "survey-research" && (
                <SurveyAiStudio languageMode={siteLang} topic={userTopic} />
              )}
              {method.slug === "cb-sem-pls-sem" && (
                <SemAiStudio languageMode={siteLang} topic={userTopic} />
              )}
              {method.slug === "multivariate-multilevel-regression" && (
                <RegressionHlmAiStudio languageMode={siteLang} topic={userTopic} />
              )}
              {method.slug === "scale-development-psychometrics" && (
                <ScalePsychometricsAiStudio languageMode={siteLang} topic={userTopic} />
              )}
              {method.slug === "panel-time-series" && (
                <PanelTimeSeriesAiStudio languageMode={siteLang} topic={userTopic} />
              )}
              {method.slug === "randomized-controlled-trials" && (
                <RctAiStudio languageMode={siteLang} topic={userTopic} />
              )}
              {method.slug === "difference-in-differences" && (
                <DidAiStudio languageMode={siteLang} topic={userTopic} />
              )}
              {(() => {
                const studioCfg = getMethodAiStudio(method.slug);
                return studioCfg ? (
                  <MethodAiStudioShell
                    config={studioCfg}
                    languageMode={siteLang}
                    topic={userTopic}
                  />
                ) : null;
              })()}

              {/* DEEP Q1 DETAILS: Sample/Data + Empirical Benchmarks */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2.5">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Database size={16} className="text-amber-600" />
                    <span>
                      {tx({
                        vi: "Yêu cầu Cỡ mẫu & Cấu trúc Dữ liệu",
                        en: "Sample Size & Data Requirements",
                        zh: "样本量与数据结构要求",
                      })}
                    </span>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {tx({
                      vi: enr.sampleAndDataVi,
                      en: enr.sampleAndDataEn,
                      zh: zhDetail?.sampleAndData ?? enr.sampleAndDataEn,
                    })}
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200/80 dark:border-emerald-900/50 space-y-2.5">
                  <h3 className="text-sm font-bold text-emerald-900 dark:text-emerald-300 flex items-center gap-2">
                    <ShieldCheck size={16} />
                    <span>
                      {tx({
                        vi: "Ngưỡng Thẩm định & Tiêu chuẩn Q1",
                        en: "Q1 Empirical & Reporting Benchmarks",
                        zh: "Q1 实证检验与报告基准",
                      })}
                    </span>
                  </h3>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-emerald-950 dark:text-emerald-100 leading-relaxed">
                    {tx({
                      vi: enr.benchmarksVi,
                      en: enr.benchmarksEn,
                      zh: zhDetail ? [zhDetail.benchmark] : enr.benchmarksEn,
                    }).map((b, i) => (
                      <li key={i}>• {b}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Quick-Launch Interactive Labs Strip */}
              <div className="no-print p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900/50 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs font-bold text-amber-900 dark:text-amber-300">
                  {tx({
                    vi: "Mở nhanh công cụ thực hành tương ứng cho phương pháp này:",
                    en: "Launch matching interactive labs for this method:",
                    zh: "一键跳转本方法配套交互实验室：",
                  })}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {codePack.sampleDesignId && (
                    <Link
                      href={localizePath(`/phuong-phap-nghien-cuu/tinh-co-mau?design=${codePack.sampleDesignId}`)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-amber-300 dark:border-amber-700 text-xs font-semibold text-amber-800 dark:text-amber-300 hover:border-amber-500"
                    >
                      <Calculator size={13} />
                      <span>{tx({ vi: "Tính Cỡ mẫu", en: "Sample Size", zh: "样本量计算" })}</span>
                    </Link>
                  )}
                  {codePack.dagPresetId && (
                    <Link
                      href={localizePath(`/phuong-phap-nghien-cuu/so-do-dag?preset=${codePack.dagPresetId}`)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-cyan-300 dark:border-cyan-700 text-xs font-semibold text-cyan-800 dark:text-cyan-300 hover:border-cyan-500"
                    >
                      <GitBranch size={13} />
                      <span>{tx({ vi: "Kiểm tra Causal DAG", en: "Causal DAG Lab", zh: "Causal DAG 检验" })}</span>
                    </Link>
                  )}
                  <Link
                    href={localizePath(`/phuong-phap-nghien-cuu/soan-phuong-phap?method=${method.slug}`)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-amber-600 text-white text-xs font-semibold hover:opacity-90"
                  >
                    <FileText size={13} />
                    <span>{tx({ vi: "Soạn Mục 3 & Phản biện R2", en: "Draft Methods & R2 Defense", zh: "方法章节与审稿回复" })}</span>
                  </Link>
                  {codePack.simulationStageSlug && (
                    <Link
                      href={localizePath("/mo-phong")}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-emerald-300 dark:border-emerald-700 text-xs font-semibold text-emerald-800 dark:text-emerald-300 hover:border-emerald-500"
                    >
                      <FlaskConical size={13} />
                      <span>{tx({ vi: "Phòng Mô phỏng", en: "Simulation Lab", zh: "科研仿真实验室" })}</span>
                    </Link>
                  )}
                </div>
              </div>

              {/* Starter Code (R / Python / Stata) + Publication-Ready Table + Robustness Suite */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-7 rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden flex flex-col">
                  <div className="px-4 py-2.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
                      <Code2 size={14} />
                      <span>
                        {tx({
                          vi: `Mã nguồn tái lập chuẩn Q1 (${method.shortName})`,
                          en: `Reproducible Starter Code (${method.shortName})`,
                          zh: `可复现启动代码模板（${method.shortName}）`,
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {(["r", "python", "stata"] as const).map((langKey) => (
                        <button
                          key={langKey}
                          type="button"
                          onClick={() => setStarterCodeLang(langKey)}
                          className={`px-2 py-0.5 rounded text-[11px] font-mono uppercase font-bold cursor-pointer ${
                            starterCodeLang === langKey
                              ? "bg-amber-600 text-white"
                              : "bg-slate-800 text-slate-300 hover:text-white"
                          }`}
                        >
                          {langKey}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={async () => {
                          const code =
                            starterCodeLang === "r"
                              ? codePack.codeR
                              : starterCodeLang === "python"
                                ? codePack.codePython
                                : codePack.codeStata;
                          try {
                            await navigator.clipboard.writeText(code);
                            setCopiedStarterCode(true);
                            setTimeout(() => setCopiedStarterCode(false), 1800);
                          } catch {
                            // ignore
                          }
                        }}
                        className="px-2.5 py-0.5 rounded bg-slate-700 hover:bg-slate-600 text-white text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer ml-1"
                      >
                        {copiedStarterCode ? <Check size={11} /> : <Copy size={11} />}
                        <span>
                          {copiedStarterCode
                            ? tx({ vi: "Đã chép", en: "Copied", zh: "已复制" })
                            : tx({ vi: "Chép", en: "Copy", zh: "复制" })}
                        </span>
                      </button>
                    </div>
                  </div>
                  <pre className="p-4 text-xs font-mono text-slate-100 overflow-x-auto leading-relaxed flex-1">
                    {starterCodeLang === "r"
                      ? codePack.codeR
                      : starterCodeLang === "python"
                        ? codePack.codePython
                        : codePack.codeStata}
                  </pre>
                </div>

                <div className="lg:col-span-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <ShieldCheck size={16} className="text-indigo-600 dark:text-indigo-400" />
                      <span>
                        {tx({
                          vi: "Lộ trình Kiểm định Độ bền vượt R&R",
                          en: "R&R Robustness & Sensitivity Suite",
                          zh: "R&R 审稿稳健性与敏感性检验套件",
                        })}
                      </span>
                    </h3>
                    <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                      {tx({
                        vi: codePack.robustnessSuiteVi,
                        en: codePack.robustnessSuiteEn,
                        zh: codePack.robustnessSuiteZh,
                      }).map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 shrink-0 mt-0.5">
                            R{idx + 1}
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200 inline-flex items-center gap-1.5">
                        <Table2 size={14} className="text-amber-600" />
                        <span>
                          {tx({
                            vi: codePack.tableTemplateTitleVi,
                            en: codePack.tableTemplateTitleEn,
                            zh: codePack.tableTemplateTitleZh,
                          })}
                        </span>
                      </span>
                      <button
                        type="button"
                        onClick={async () => {
                          try {
                            await navigator.clipboard.writeText(codePack.tableTemplateMarkdown);
                            setCopiedTableTemplate(true);
                            setTimeout(() => setCopiedTableTemplate(false), 1800);
                          } catch {
                            // ignore
                          }
                        }}
                        className="text-[11px] font-semibold text-amber-700 dark:text-amber-400 hover:underline inline-flex items-center gap-1 cursor-pointer shrink-0"
                      >
                        {copiedTableTemplate ? <Check size={11} /> : <Copy size={11} />}
                        <span>{copiedTableTemplate ? tx({ vi: "Đã chép", en: "Copied", zh: "已复制" }) : "Markdown"}</span>
                      </button>
                    </div>
                    <pre className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[10px] font-mono text-slate-700 dark:text-slate-300 overflow-x-auto leading-relaxed">
                      {codePack.tableTemplateMarkdown}
                    </pre>
                  </div>
                </div>
              </div>

              {/* Example Study */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-50/90 to-cyan-50/70 dark:from-amber-950/25 dark:to-cyan-950/25 border border-amber-200/80 dark:border-amber-900/50 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest font-bold text-amber-800 dark:text-amber-300">
                  <Lightbulb size={15} />
                  <span>
                    {tx({
                      vi: "Ví dụ minh họa nghiên cứu kết hợp AI",
                      en: "Illustrative AI-Augmented Study",
                      zh: "AI 赋能研究示范案例",
                    })}
                  </span>
                </div>
                <p className="text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
                  {tx({
                    vi: enr.exampleStudyVi,
                    en: enr.exampleStudyEn,
                    zh: zhDetail?.aiBreakthrough ?? enr.exampleStudyEn,
                  })}
                </p>
              </div>

              {/* Traditional vs AI-Augmented Workflow Comparison */}
              <section className="space-y-4">
                <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Compass size={20} className="text-amber-600" />
                  <span>
                    {tx({
                      vi: "So sánh Quy trình Truyền thống ↔ Khi tích hợp AI",
                      en: "Traditional Workflow vs. AI-Augmented Workflow",
                      zh: "传统研究流程 ↔ AI 赋能流程对比",
                    })}
                  </span>
                </h2>

                <div className="space-y-3">
                  {method.workflowComparison.map((step, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden"
                    >
                      <div className="px-4 py-2 bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-800 dark:text-slate-200">
                        {idx + 1}. {tx({ vi: step.phaseVi, en: step.phaseEn, zh: step.phaseEn })}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200 dark:divide-slate-800">
                        <div className="p-4 bg-white dark:bg-slate-900 space-y-1">
                          <div className="text-[10px] font-mono uppercase tracking-wider font-bold text-slate-500">
                            {tx({ vi: "Truyền thống", en: "Traditional", zh: "传统流程" })}
                          </div>
                          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                            {tx({ vi: step.traditionalVi, en: step.traditionalEn, zh: step.traditionalEn })}
                          </p>
                        </div>
                        <div className="p-4 bg-cyan-50/40 dark:bg-cyan-950/15 space-y-1">
                          <div className="text-[10px] font-mono uppercase tracking-wider font-bold text-cyan-700 dark:text-cyan-400">
                            {tx({ vi: "Khi ứng dụng AI", en: "AI-Augmented", zh: "AI 赋能流程" })}
                          </div>
                          <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
                            {tx({ vi: step.aiAugmentedVi, en: step.aiAugmentedEn, zh: step.aiAugmentedEn })}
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
                    <span>
                      {tx({
                        vi: "Phần mềm & Công cụ AI",
                        en: "Software & AI Tooling",
                        zh: "软件生态与 AI 工具链",
                      })}
                    </span>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div>
                      <span className="text-slate-500 font-semibold block mb-1">
                        {tx({
                          vi: "Công cụ chuẩn truyền thống:",
                          en: "Standard Tools:",
                          zh: "传统标准工具：",
                        })}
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
                        {tx({
                          vi: "Công cụ AI bổ trợ:",
                          en: "AI-Augmented Tools:",
                          zh: "AI 辅助增强工具：",
                        })}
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
                      {tx({
                        vi: "Ranh giới đạo đức & Bẫy phản biện Q1",
                        en: "Q1 Pitfalls & Ethical Boundaries with AI",
                        zh: "Q1 审稿陷阱与 AI 学术伦理边界",
                      })}
                    </span>
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm text-rose-950 dark:text-rose-100 leading-relaxed">
                    {tx({
                      vi: method.q1PitfallsVi,
                      en: method.q1PitfallsEn,
                      zh: zhDetail?.q1Pitfalls ?? method.q1PitfallsEn,
                    }).map((pit, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 size={14} className="text-rose-500 shrink-0 mt-1" />
                        <span>{pit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* INTERACTIVE Q1 REPORTING CHECKLIST */}
              <section className="no-print p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
                    {tx({
                      vi: "Checklist Tự kiểm tra Sẵn sàng Nộp bài Q1",
                      en: "Interactive Q1 Reporting Readiness Checklist",
                      zh: "Q1 投稿前交互式自查清单",
                    })}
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
                  <span>
                    {tx({
                      vi: "Tài liệu nền tảng (Seminal References)",
                      en: "Seminal References",
                      zh: "奠基性核心文献 (Seminal References)",
                    })}
                  </span>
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
                {(METHOD_DICTIONARY_LINKS[method.slug] ?? []).map((term) => (
                  <Link
                    key={term.slug}
                    href={localizePath(`/tra-cuu-tu-dien/${term.slug}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800"
                  >
                    <span>{tx({ vi: term.labelVi, en: term.labelEn, zh: term.labelZh })}</span>
                    <ArrowRight size={12} />
                  </Link>
                ))}
                <Link
                  href={localizePath(method.relatedAiRoute.href)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-cyan-50 dark:bg-cyan-950/60 text-cyan-800 dark:text-cyan-200 border border-cyan-200 dark:border-cyan-800"
                >
                  <Sparkles size={12} />
                  <span>
                    {tx({
                      vi: method.relatedAiRoute.labelVi,
                      en: method.relatedAiRoute.labelEn,
                      zh: `前往配套 AI 科研工具`,
                    })}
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
                href={localizePath(`/phuong-phap-nghien-cuu/${prevMethod.slug}`)}
                className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-400 transition flex items-center gap-3"
              >
                <ArrowLeft size={16} className="text-amber-600 shrink-0" />
                <div className="min-w-0">
                  <div className="text-[10px] font-mono text-slate-400 uppercase">
                    {tx({ vi: "Phương pháp trước", en: "Previous", zh: "上一方法" })}
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white truncate">
                    {prevMethod.code}.{" "}
                    {tx({
                      vi: prevMethod.nameVi,
                      en: prevMethod.nameEn,
                      zh: METHOD_ZH[prevMethod.slug]?.name ?? prevMethod.nameEn,
                    })}
                  </div>
                </div>
              </Link>
            ) : (
              <div />
            )}

            {nextMethod && (
              <Link
                href={localizePath(`/phuong-phap-nghien-cuu/${nextMethod.slug}`)}
                className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-400 transition flex items-center justify-end gap-3 text-right"
              >
                <div className="min-w-0">
                  <div className="text-[10px] font-mono text-slate-400 uppercase">
                    {tx({ vi: "Phương pháp tiếp theo", en: "Next", zh: "下一方法" })}
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white truncate">
                    {nextMethod.code}.{" "}
                    {tx({
                      vi: nextMethod.nameVi,
                      en: nextMethod.nameEn,
                      zh: METHOD_ZH[nextMethod.slug]?.name ?? nextMethod.nameEn,
                    })}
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
                {tx({
                  vi: `Các phương pháp khác trong nhóm ${groupMeta?.nameVi ?? ""}`,
                  en: `More in ${groupMeta?.nameEn ?? ""}`,
                  zh: `同类别其他方法：${groupMeta ? METHOD_GROUP_ZH[groupMeta.id].name : ""}`,
                })}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {relatedMethods.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={localizePath(`/phuong-phap-nghien-cuu/${rel.slug}`)}
                    className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-400 transition"
                  >
                    <div className="text-[10px] font-mono text-amber-700 dark:text-amber-400 font-bold mb-1">
                      {rel.code}
                    </div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white">
                      {tx({
                        vi: rel.nameVi,
                        en: rel.nameEn,
                        zh: METHOD_ZH[rel.slug]?.name ?? rel.nameEn,
                      })}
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

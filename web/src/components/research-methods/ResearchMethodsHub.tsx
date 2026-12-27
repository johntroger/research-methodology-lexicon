"use client";

import React, { useMemo, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Search,
  Sparkles,
  ArrowRight,
  Compass,
  Columns2,
  LayoutGrid,
  RotateCcw,
  X,
  AlertTriangle,
  Wrench,
  Loader2,
  Copy,
  Check,
  Calculator,
  GitBranch,
  FileSpreadsheet,
  Bookmark,
  Download,
} from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import { useLanguage, type SupportedLanguage } from "@/lib/i18n";
import { METHOD_GROUP_ZH, METHOD_ZH } from "@/lib/i18n/zh-overlays/research-methods-zh";
import SampleSizeCalculatorView from "@/components/research-methods/SampleSizeCalculatorView";
import CausalDagLabView from "@/components/research-methods/CausalDagLabView";
import CsvDataProfilerView from "@/components/research-methods/CsvDataProfilerView";
import { initDocumentTheme, applyDocumentTheme } from "@/lib/theme-helper";
import {
  METHOD_GROUPS,
  RESEARCH_METHODS,
  AI_SHIFT_LABELS,
  MethodGroupId,
  AiShiftLevel,
  AiPreference,
} from "@/lib/research-methods-data";
import { getMethodEnrichment } from "@/lib/research-methods-enrichment";
import {
  TimeStructure,
  SampleBracket,
  SavedMethodologyWorkspace,
  runMcdaMethodDiagnostic,
  buildMethodologyBlueprintMarkdown,
} from "@/lib/research-methods-algorithms";

const WORKSPACE_STORAGE_KEY = "rv_methodology_workspace_v1";

const DEFAULT_WORKSPACE: SavedMethodologyWorkspace = {
  shortlistSlugs: [],
  lastSampleSummary: "",
  lastDagFormula: "",
  lastCsvSummary: "",
};

const QUICK_COMPARE_PAIRS = [
  { label: "PLS-SEM vs. fsQCA", a: "cb-sem-pls-sem", b: "fsqca-configurational" },
  { label: "DID vs. Synthetic Control", a: "difference-in-differences", b: "synthetic-control-matching" },
  { label: "Gioia vs. Thematic Analysis", a: "gioia-grounded-theory", b: "thematic-content-analysis" },
  { label: "SLR vs. Bibliometrics", a: "systematic-literature-review", b: "bibliometric-analysis" },
];

const SAMPLE_TOPICS = [
  {
    labelVi: "Khảo sát Greenwashing (PLS-SEM)",
    labelEn: "Greenwashing Survey (PLS-SEM)",
    textVi: "Khảo sát 400 Gen Z bằng bảng hỏi Likert kiểm định mô hình trung gian Greenwashing đến niềm tin thương hiệu xanh",
    timeStructure: "cross-sectional" as TimeStructure,
    canIntervene: false,
    hasLatentConstructs: true,
    sampleBracket: "large" as SampleBracket,
  },
  {
    labelVi: "Đánh giá chính sách ESG (DID)",
    labelEn: "ESG Policy Evaluation (DID)",
    textVi: "Đánh giá tác động nhân quả của chính sách bắt buộc công bố ESG lên chi phí vốn trên dữ liệu bảng doanh nghiệp ASEAN",
    timeStructure: "pre-post-shock" as TimeStructure,
    canIntervene: false,
    hasLatentConstructs: false,
    sampleBracket: "large" as SampleBracket,
  },
  {
    labelVi: "Phỏng vấn nhân viên dùng AI (Gioia)",
    labelEn: "Employee AI Adoption (Gioia)",
    textVi: "Phỏng vấn sâu 25 nhân viên ngân hàng để khám phá trải nghiệm thích ứng nghề nghiệp khi triển khai AI tạo sinh",
    timeStructure: "cross-sectional" as TimeStructure,
    canIntervene: false,
    hasLatentConstructs: false,
    sampleBracket: "small" as SampleBracket,
  },
  {
    labelVi: "Tổng quan 3.000 bài báo (SLR)",
    labelEn: "Review 3,000 Papers (SLR)",
    textVi: "Tổng quan hệ thống PRISMA và bản đồ tri thức cho 3.000 bài báo Scopus về Live-stream Commerce",
    timeStructure: "corpus-papers" as TimeStructure,
    canIntervene: false,
    hasLatentConstructs: false,
    sampleBracket: "large" as SampleBracket,
  },
];

type HubViewMode = "directory" | "power" | "dag" | "csv" | "compare";

interface RecommendApiResult {
  summary: string;
  recommended: {
    slug: string;
    name: string;
    matchScore: number;
    whyFit: string;
    aiRoleForTopic: string;
    keyRisk: string;
  }[];
  designSuggestions: string[];
  engine: "gemini" | "rule-engine";
  modelUsed?: string;
}

export default function ResearchMethodsHub() {
  const { lang: siteLang, setLanguage: setSiteLanguage, tx, localizePath } = useLanguage();
  const [languageMode, setLanguageMode] = useState<"vi" | "en">(siteLang === "vi" ? "vi" : "en");

  useEffect(() => {
    setLanguageMode(siteLang === "vi" ? "vi" : "en");
  }, [siteLang]);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [viewMode, setViewMode] = useState<HubViewMode>("directory");

  // Persistent Workspace
  const [workspace, setWorkspace] =
    useState<SavedMethodologyWorkspace>(DEFAULT_WORKSPACE);

  // MCDA Diagnostic inputs
  const [topicText, setTopicText] = useState("");
  const [timeStructure, setTimeStructure] =
    useState<TimeStructure>("cross-sectional");
  const [canIntervene, setCanIntervene] = useState(false);
  const [hasLatentConstructs, setHasLatentConstructs] = useState(true);
  const [sampleBracket, setSampleBracket] = useState<SampleBracket>("medium");
  const [aiPref, setAiPref] = useState<AiPreference>("balanced");

  // Live Advisor API
  const [loadingAdvice, setLoadingAdvice] = useState(false);
  const [adviceResult, setAdviceResult] = useState<RecommendApiResult | null>(null);
  const [copiedAdvice, setCopiedAdvice] = useState(false);

  // Directory Filters
  const [query, setQuery] = useState("");
  const [groupFilter, setGroupFilter] = useState<MethodGroupId | "all">("all");
  const [shiftFilter, setShiftFilter] = useState<AiShiftLevel | "all">("all");

  // Comparator
  const [compareA, setCompareA] = useState<string>("cb-sem-pls-sem");
  const [compareB, setCompareB] = useState<string>("fsqca-configurational");

  useEffect(() => {
    const dark = initDocumentTheme();
    setIsDarkMode(dark);
    const savedLang = localStorage.getItem("rv_lang");
    if (savedLang === "en" || savedLang === "vi") {
      setLanguageMode(savedLang);
    }
    try {
      const raw = localStorage.getItem(WORKSPACE_STORAGE_KEY);
      if (raw) {
        setWorkspace({ ...DEFAULT_WORKSPACE, ...JSON.parse(raw) });
      }
    } catch {
      // ignore
    }
  }, []);

  const updateWorkspace = useCallback(
    (patch: Partial<SavedMethodologyWorkspace>) => {
      setWorkspace((prev) => {
        const next = { ...prev, ...patch };
        try {
          localStorage.setItem(WORKSPACE_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    },
    []
  );

  const toggleShortlist = (slug: string) => {
    const exists = workspace.shortlistSlugs.includes(slug);
    const next = exists
      ? workspace.shortlistSlugs.filter((s) => s !== slug)
      : [...workspace.shortlistSlugs, slug];
    updateWorkspace({ shortlistSlugs: next });
  };

  const handleExportBlueprint = () => {
    const md = buildMethodologyBlueprintMarkdown(workspace, languageMode);
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Research-Methodology-Blueprint.md";
    a.click();
    URL.revokeObjectURL(url);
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

  const mcda = useMemo(
    () =>
      runMcdaMethodDiagnostic({
        topicText,
        timeStructure,
        canIntervene,
        hasLatentConstructs,
        sampleBracket,
        aiPref,
      }),
    [topicText, timeStructure, canIntervene, hasLatentConstructs, sampleBracket, aiPref]
  );

  const filteredMethods = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RESEARCH_METHODS.filter((m) => {
      if (groupFilter !== "all" && m.group !== groupFilter) return false;
      if (shiftFilter !== "all" && m.aiShiftLevel !== shiftFilter) return false;
      if (!q) return true;
      const hay = [
        m.nameVi,
        m.nameEn,
        m.shortName,
        m.summaryVi,
        m.summaryEn,
        m.aiBreakthroughVi,
        m.aiBreakthroughEn,
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [query, groupFilter, shiftFilter]);

  const handleAnalyzeTopic = async () => {
    const trimmed = topicText.trim();
    if (!trimmed) return;
    setLoadingAdvice(true);
    try {
      const res = await fetch("/api/research-methods/advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "recommend",
          topicText: trimmed,
          goal: canIntervene || timeStructure === "pre-post-shock" ? "causal" : timeStructure === "corpus-papers" ? "synthesize" : hasLatentConstructs ? "test-model" : "explore",
          dataType: timeStructure === "corpus-papers" ? "papers" : timeStructure === "panel-longitudinal" || timeStructure === "pre-post-shock" ? "panel-secondary" : hasLatentConstructs ? "survey" : "text-interview",
          aiPref,
          language: languageMode,
        }),
      });
      const data = await res.json();
      if (data?.success && data?.result) {
        setAdviceResult(data.result);
      }
    } catch {
      // ignore
    } finally {
      setLoadingAdvice(false);
    }
  };

  const handleCopyAdvice = async () => {
    if (!adviceResult) return;
    const text = [
      adviceResult.summary,
      "",
      ...adviceResult.recommended.map(
        (r, i) =>
          `${i + 1}. ${r.name} (${r.matchScore}%)\n- ${r.whyFit}\n- AI: ${r.aiRoleForTopic}\n- Q1: ${r.keyRisk}`
      ),
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopiedAdvice(true);
      setTimeout(() => setCopiedAdvice(false), 1800);
    } catch {
      // ignore
    }
  };

  const methodA =
    RESEARCH_METHODS.find((m) => m.slug === compareA) ?? RESEARCH_METHODS[0];
  const methodB =
    RESEARCH_METHODS.find((m) => m.slug === compareB) ?? RESEARCH_METHODS[1];

  const getShiftBadgeCls = (lvl: AiShiftLevel) => {
    if (lvl === "transform") {
      return "bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800";
    }
    if (lvl === "augment") {
      return "bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800";
    }
    return "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800";
  };

  const hasFilters =
    query.trim() !== "" || groupFilter !== "all" || shiftFilter !== "all";

  return (
    <div className={isDarkMode ? "dark w-full min-h-screen" : "w-full min-h-screen"}>
      <div className="min-h-screen flex flex-col bg-[#faf8f4] dark:bg-[#070B14] text-slate-900 dark:text-slate-100 transition-colors duration-200">
        <SiteHeader
          languageMode={siteLang}
          onToggleLanguage={handleToggleLanguage}
          isDarkMode={isDarkMode}
          onToggleTheme={handleToggleTheme}
        />

        {/* Sub-Header: 5 Interactive Labs + Persistent Workspace Bar */}
        <div className="no-print border-b border-slate-200 dark:border-slate-800/80 bg-white/95 dark:bg-slate-950/90 backdrop-blur-sm sticky top-16 z-40">
          <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white shadow-sm shrink-0">
                <Compass size={18} />
              </div>
              <div className="min-w-0">
                <div className="text-[10px] font-mono uppercase tracking-widest text-amber-700 dark:text-amber-400 font-bold leading-none mb-0.5">
                  {tx({
                    vi: "Phòng Lab Phương pháp Nghiên cứu Tương tác Cao",
                    en: "Algorithm-Powered Methodology Lab",
                    zh: "交互式科研方法实验室",
                  })}
                </div>
                <h1 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white truncate">
                  {tx({
                    vi: "26 Phương pháp NC · Cỡ mẫu, Causal DAG & Kiểm toán CSV",
                    en: "26 Research Methods · Power, Causal DAG & CSV Profiler",
                    zh: "26 种研究方法 · 样本量计算、Causal DAG 与 CSV 审计",
                  })}
                </h1>
              </div>
            </div>

            <div className="flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold overflow-x-auto max-w-full">
              {(
                [
                  { id: "directory", vi: "01. Chẩn đoán & 26 PP", en: "01. 26 Methods", zh: "01. 26 种方法", icon: LayoutGrid },
                  { id: "power", vi: "02. Tính Cỡ mẫu", en: "02. Sample Size", zh: "02. 样本量计算", icon: Calculator },
                  { id: "dag", vi: "03. Sơ đồ DAG", en: "03. Causal DAG", zh: "03. 因果 DAG", icon: GitBranch },
                  { id: "csv", vi: "04. Kiểm toán CSV", en: "04. CSV Profiler", zh: "04. CSV 审计", icon: FileSpreadsheet },
                  { id: "compare", vi: "05. So sánh", en: "05. Compare", zh: "05. 方法对比", icon: Columns2 },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setViewMode(tab.id)}
                    className={`px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer transition whitespace-nowrap ${
                      viewMode === tab.id
                        ? "bg-white dark:bg-amber-600 text-amber-700 dark:text-white shadow-xs"
                        : "text-slate-600 dark:text-slate-400"
                    }`}
                  >
                    <Icon size={13} />
                    <span>{tx({ vi: tab.vi, en: tab.en, zh: tab.zh })}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Saved Methodology Workspace Strip */}
          <div className="border-t border-slate-100 dark:border-slate-800/70 bg-slate-50/80 dark:bg-slate-900/60">
            <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600 dark:text-slate-300">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1 font-bold text-amber-700 dark:text-amber-400">
                  <Bookmark size={12} />
                  <span>
                    {isEn ? "Shortlist:" : "Đã đánh dấu:"}{" "}
                    {workspace.shortlistSlugs.length}
                  </span>
                </span>
                <span>
                  {isEn ? "Power:" : "Cỡ mẫu:"}{" "}
                  <strong>{workspace.lastSampleSummary ? "✓" : "—"}</strong>
                </span>
                <span>
                  DAG: <strong>{workspace.lastDagFormula ? "✓" : "—"}</strong>
                </span>
                <span>
                  CSV: <strong>{workspace.lastCsvSummary ? "✓" : "—"}</strong>
                </span>
              </div>
              <button
                type="button"
                onClick={handleExportBlueprint}
                className="px-2.5 py-1 rounded-lg bg-slate-900 dark:bg-amber-600 text-white font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <Download size={11} />
                <span>
                  {isEn ? "Export Blueprint (.md)" : "Xuất Bản thiết kế (.md)"}
                </span>
              </button>
            </div>
          </div>
        </div>

        <main className="flex-1 w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-8 space-y-8">
          {viewMode === "power" && (
            <SampleSizeCalculatorView
              languageMode={languageMode}
              onSaveSummary={(s) => updateWorkspace({ lastSampleSummary: s })}
            />
          )}

          {viewMode === "dag" && (
            <CausalDagLabView
              languageMode={languageMode}
              onSaveFormula={(f) => updateWorkspace({ lastDagFormula: f })}
            />
          )}

          {viewMode === "csv" && (
            <CsvDataProfilerView
              languageMode={languageMode}
              onSaveCsvSummary={(s) => updateWorkspace({ lastCsvSummary: s })}
            />
          )}

          {viewMode === "directory" && (
            <>
              {/* MCDA DIAGNOSTIC + DESK-REJECT RISK ENGINE */}
              <section className="rounded-2xl bg-white dark:bg-slate-900 border border-amber-200/90 dark:border-amber-900/60 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-br from-amber-50/90 via-white to-orange-50/60 dark:from-amber-950/30 dark:via-slate-900 dark:to-orange-950/20 space-y-2.5">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-amber-700 dark:text-amber-400">
                    <Sparkles size={13} />
                    <span>
                      {isEn
                        ? "MCDA Diagnostic Engine · Desk-Reject Risk Detector"
                        : "Thuật toán Chẩn đoán Đa tiêu chí (MCDA) & Cảnh báo Desk-Reject"}
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                    {isEn
                      ? "Diagnose your study design across 4 dimensions"
                      : "Chẩn đoán thiết kế nghiên cứu & nhận ngay Top 3 phương pháp tối ưu"}
                  </h2>
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    <span className="text-[11px] font-semibold text-slate-500 mr-1">
                      {isEn ? "Try:" : "Thử nhanh:"}
                    </span>
                    {SAMPLE_TOPICS.map((s) => (
                      <button
                        key={s.labelVi}
                        type="button"
                        onClick={() => {
                          setTopicText(s.textVi);
                          setTimeStructure(s.timeStructure);
                          setCanIntervene(s.canIntervene);
                          setHasLatentConstructs(s.hasLatentConstructs);
                          setSampleBracket(s.sampleBracket);
                          setAdviceResult(null);
                        }}
                        className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-amber-500 cursor-pointer"
                      >
                        {isEn ? s.labelEn : s.labelVi}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-6 space-y-5">
                  <div className="flex flex-col md:flex-row gap-3">
                    <textarea
                      rows={2}
                      value={topicText}
                      onChange={(e) => setTopicText(e.target.value)}
                      placeholder={
                        isEn
                          ? "Describe your research topic, variables, or available data..."
                          : "Mô tả đề tài, biến đo hoặc dữ liệu bạn đang có..."
                      }
                      className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                    />
                    <button
                      type="button"
                      disabled={loadingAdvice || !topicText.trim()}
                      onClick={handleAnalyzeTopic}
                      className="px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white text-sm font-bold shadow-sm transition inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer disabled:opacity-50"
                    >
                      {loadingAdvice ? (
                        <Loader2 size={16} className="animate-spin" />
                      ) : (
                        <Sparkles size={16} />
                      )}
                      <span>
                        {loadingAdvice
                          ? isEn
                            ? "Analyzing..."
                            : "Đang phân tích..."
                          : isEn
                            ? "Deep AI Advice"
                            : "Phân tích sâu AI"}
                      </span>
                    </button>
                  </div>

                  {/* 5 Quick Diagnostic Controls */}
                  <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
                    <div>
                      <label className="block font-bold mb-1">
                        {isEn ? "Time / Data Structure" : "Cấu trúc dữ liệu"}
                      </label>
                      <select
                        value={timeStructure}
                        onChange={(e) =>
                          setTimeStructure(e.target.value as TimeStructure)
                        }
                        className="w-full px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
                      >
                        <option value="cross-sectional">
                          {isEn ? "Cross-sectional (1 wave)" : "Cắt ngang (1 đợt)"}
                        </option>
                        <option value="panel-longitudinal">
                          {isEn ? "Panel / Longitudinal" : "Dữ liệu bảng / Nhiều năm"}
                        </option>
                        <option value="pre-post-shock">
                          {isEn ? "Policy / Pre–Post Shock" : "Chính sách / Trước–Sau"}
                        </option>
                        <option value="corpus-papers">
                          {isEn ? "Published Papers" : "Tập bài báo (Scopus/WoS)"}
                        </option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-bold mb-1">
                        {isEn ? "Can randomize / intervene?" : "Có can thiệp thử nghiệm?"}
                      </label>
                      <select
                        value={canIntervene ? "yes" : "no"}
                        onChange={(e) => setCanIntervene(e.target.value === "yes")}
                        className="w-full px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
                      >
                        <option value="no">{isEn ? "No (Observational)" : "Không (Quan sát)"}</option>
                        <option value="yes">{isEn ? "Yes (Experiment)" : "Có (Thử nghiệm RCT)"}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-bold mb-1">
                        {isEn ? "Latent constructs?" : "Biến tiềm ẩn (Likert)?"}
                      </label>
                      <select
                        value={hasLatentConstructs ? "yes" : "no"}
                        onChange={(e) =>
                          setHasLatentConstructs(e.target.value === "yes")
                        }
                        className="w-full px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
                      >
                        <option value="yes">{isEn ? "Yes (Survey/Scales)" : "Có (Thang đo khảo sát)"}</option>
                        <option value="no">{isEn ? "No (Observed/Text)" : "Không (Số liệu/Văn bản)"}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-bold mb-1">
                        {isEn ? "Expected sample size" : "Quy mô mẫu dự kiến"}
                      </label>
                      <select
                        value={sampleBracket}
                        onChange={(e) =>
                          setSampleBracket(e.target.value as SampleBracket)
                        }
                        className="w-full px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
                      >
                        <option value="small">{isEn ? "Small (< 100)" : "Nhỏ (< 100)"}</option>
                        <option value="medium">{isEn ? "Medium (100–300)" : "Vừa (100–300)"}</option>
                        <option value="large">{isEn ? "Large (> 300)" : "Lớn (> 300)"}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-bold mb-1">
                        {isEn ? "AI Integration" : "Mức ứng dụng AI"}
                      </label>
                      <select
                        value={aiPref}
                        onChange={(e) => setAiPref(e.target.value as AiPreference)}
                        className="w-full px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
                      >
                        <option value="low">{isEn ? "Light" : "Ít AI"}</option>
                        <option value="balanced">{isEn ? "Balanced" : "Cân bằng"}</option>
                        <option value="high">{isEn ? "AI-First" : "Đột phá với AI"}</option>
                      </select>
                    </div>
                  </div>

                  {/* Automatic Desk-Reject Alerts */}
                  {(isEn ? mcda.deskRejectAlertsEn : mcda.deskRejectAlertsVi).length >
                    0 && (
                    <div className="p-3.5 rounded-xl bg-rose-50/80 dark:bg-rose-950/25 border border-rose-200 dark:border-rose-800 text-xs text-rose-950 dark:text-rose-100 space-y-1">
                      {(isEn
                        ? mcda.deskRejectAlertsEn
                        : mcda.deskRejectAlertsVi
                      ).map((alert, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <AlertTriangle
                            size={14}
                            className="text-rose-600 shrink-0 mt-0.5"
                          />
                          <span>{alert}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* MCDA Top 3 Cards with 4-Dimension Bars */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {mcda.topMethods.map((m, idx) => (
                      <Link
                        key={m.slug}
                        href={`/phuong-phap-nghien-cuu/${m.slug}`}
                        className="group p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-amber-500 transition flex flex-col justify-between gap-3"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300">
                              #{idx + 1} · MCDA {m.overallScore}%
                            </span>
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getShiftBadgeCls(m.aiShiftLevel)}`}
                            >
                              {isEn
                                ? AI_SHIFT_LABELS[m.aiShiftLevel].en
                                : AI_SHIFT_LABELS[m.aiShiftLevel].vi}
                            </span>
                          </div>
                          <h3 className="font-serif font-bold text-base text-slate-900 dark:text-white group-hover:text-amber-700 dark:group-hover:text-amber-400">
                            {isEn ? m.nameEn : m.nameVi}
                          </h3>
                          {/* 4 mini dimension bars */}
                          <div className="grid grid-cols-2 gap-1.5 text-[10px] text-slate-500 pt-1">
                            {[
                              { label: isEn ? "Fit" : "Khớp", val: m.dims.fit },
                              { label: isEn ? "Causal" : "Nhân quả", val: m.dims.causal },
                              { label: isEn ? "Feasible" : "Khả thi", val: m.dims.feasibility },
                              { label: "AI", val: m.dims.aiLeverage },
                            ].map((d) => (
                              <div key={d.label}>
                                <div className="flex justify-between">
                                  <span>{d.label}</span>
                                  <span className="font-mono">{d.val}</span>
                                </div>
                                <div className="h-1 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                                  <div
                                    className="h-full bg-amber-500"
                                    style={{ width: `${d.val}%` }}
                                  />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                        <span className="text-xs font-semibold text-amber-700 dark:text-amber-400 inline-flex items-center gap-1">
                          <span>{isEn ? "Open profile" : "Mở trang chi tiết"}</span>
                          <ArrowRight size={13} />
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Deep AI Advisor Result */}
                {adviceResult && (
                  <div className="border-t border-amber-200 dark:border-amber-900/60 bg-amber-50/50 dark:bg-amber-950/20 p-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-600 text-white uppercase">
                        {adviceResult.engine === "gemini"
                          ? `Gemini AI · ${adviceResult.modelUsed || "live"}`
                          : isEn
                            ? "Smart Rule Engine"
                            : "Bộ máy Quy tắc Học thuật"}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyAdvice}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold cursor-pointer"
                      >
                        {copiedAdvice ? <Check size={12} /> : <Copy size={12} />}
                        <span>{copiedAdvice ? (isEn ? "Copied" : "Đã chép") : (isEn ? "Copy Report" : "Chép báo cáo")}</span>
                      </button>
                    </div>
                    <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                      {adviceResult.summary}
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-xs">
                      {adviceResult.recommended.map((item) => (
                        <div
                          key={item.slug}
                          className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5"
                        >
                          <div className="font-serif font-bold text-sm">
                            {item.name}
                          </div>
                          <p className="text-slate-600 dark:text-slate-300">{item.whyFit}</p>
                          <p className="text-cyan-800 dark:text-cyan-300">
                            <strong>AI: </strong>
                            {item.aiRoleForTopic}
                          </p>
                          <Link
                            href={`/phuong-phap-nghien-cuu/${item.slug}`}
                            className="inline-block font-bold text-amber-700 dark:text-amber-400 hover:underline pt-1"
                          >
                            {isEn ? "Apply to my topic →" : "Áp dụng vào đề tài →"}
                          </Link>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </section>

              {/* Filter Bar + 26 Methods Grid */}
              <div className="space-y-6">
                <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-2xs space-y-4">
                  <div className="flex flex-col md:flex-row gap-3">
                    <div className="relative flex-1">
                      <Search
                        size={15}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder={
                          isEn
                            ? "Search 26 methods (DID, Gioia, PLS-SEM, fsQCA, ABM...)"
                            : "Tìm trong 26 phương pháp (DID, Gioia, PLS-SEM, fsQCA, ABM...)"
                        }
                        className="w-full pl-9 pr-8 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                      />
                      {query && (
                        <button
                          type="button"
                          onClick={() => setQuery("")}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 cursor-pointer"
                        >
                          <X size={14} />
                        </button>
                      )}
                    </div>

                    <select
                      value={shiftFilter}
                      onChange={(e) =>
                        setShiftFilter(e.target.value as AiShiftLevel | "all")
                      }
                      className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm"
                    >
                      <option value="all">
                        {isEn ? "AI Shift: All levels" : "Mức biến đổi AI: Tất cả"}
                      </option>
                      <option value="accelerate">
                        {isEn ? "Accelerates Workflow" : "Tăng tốc quy trình"}
                      </option>
                      <option value="augment">
                        {isEn ? "Augments Capability" : "Mở rộng năng lực"}
                      </option>
                      <option value="transform">
                        {isEn ? "Transforms Paradigm" : "Tái định hình phương pháp"}
                      </option>
                    </select>

                    {hasFilters && (
                      <button
                        type="button"
                        onClick={() => {
                          setQuery("");
                          setGroupFilter("all");
                          setShiftFilter("all");
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer"
                      >
                        <RotateCcw size={13} />
                        <span>{isEn ? "Reset" : "Đặt lại"}</span>
                      </button>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => setGroupFilter("all")}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition ${
                        groupFilter === "all"
                          ? "bg-amber-600 text-white border-amber-600"
                          : "bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                      }`}
                    >
                      {isEn ? "All (26)" : "Tất cả (26)"}
                    </button>
                    {METHOD_GROUPS.map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => setGroupFilter(g.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition ${
                          groupFilter === g.id
                            ? "bg-amber-600 text-white border-amber-600"
                            : "bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-400"
                        }`}
                      >
                        {g.number}. {isZh ? METHOD_GROUP_ZH[g.id].name : isEn ? g.nameEn : g.nameVi}
                      </button>
                    ))}
                  </div>
                </section>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredMethods.map((m) => {
                    const gMeta = METHOD_GROUPS.find((g) => g.id === m.group);
                    const enr = getMethodEnrichment(m.slug);
                    const isSaved = workspace.shortlistSlugs.includes(m.slug);
                    return (
                      <article
                        key={m.slug}
                        className="group rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-400 dark:hover:border-amber-600 p-5 shadow-2xs transition flex flex-col justify-between gap-4"
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] font-mono font-bold text-slate-500">
                              {m.code} · {isEn ? gMeta?.nameEn : gMeta?.nameVi}
                            </span>
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 ${getShiftBadgeCls(m.aiShiftLevel)}`}
                            >
                              {isEn
                                ? AI_SHIFT_LABELS[m.aiShiftLevel].en
                                : AI_SHIFT_LABELS[m.aiShiftLevel].vi}
                            </span>
                          </div>

                          <Link href={localizePath(`/phuong-phap-nghien-cuu/${m.slug}`)}>
                            <h3 className="font-serif font-bold text-lg text-slate-900 dark:text-white group-hover:text-amber-700 dark:group-hover:text-amber-400 leading-snug">
                              {isZh && METHOD_ZH[m.slug] ? METHOD_ZH[m.slug].name : isEn ? m.nameEn : m.nameVi}
                            </h3>
                          </Link>
                          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
                            {isZh && METHOD_ZH[m.slug] ? METHOD_ZH[m.slug].summary : isEn ? m.summaryEn : m.summaryVi}
                          </p>
                          <div className="text-[11px] text-slate-500 line-clamp-2">
                            <strong className="text-slate-700 dark:text-slate-200">
                              {isEn ? "Benchmark: " : "Ngưỡng Q1: "}
                            </strong>
                            {isEn ? enr.benchmarksEn[0] : enr.benchmarksVi[0]}
                          </div>
                        </div>

                        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <button
                              type="button"
                              onClick={() => toggleShortlist(m.slug)}
                              className={`text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer ${
                                isSaved
                                  ? "text-amber-600 dark:text-amber-400"
                                  : "text-slate-500 hover:text-amber-600"
                              }`}
                            >
                              <Bookmark
                                size={12}
                                className={isSaved ? "fill-current" : ""}
                              />
                              <span>{isSaved ? (isEn ? "Saved" : "Đã lưu") : (isEn ? "Save" : "Lưu")}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setCompareA(m.slug);
                                setViewMode("compare");
                                window.scrollTo({ top: 0, behavior: "smooth" });
                              }}
                              className="text-[11px] font-semibold text-slate-500 hover:text-amber-700 cursor-pointer"
                            >
                              {isEn ? "Compare" : "So sánh"}
                            </button>
                          </div>
                          <Link
                            href={localizePath(`/phuong-phap-nghien-cuu/${m.slug}`)}
                            className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 dark:text-amber-400 hover:underline"
                          >
                            <span>{isEn ? "Open" : "Mở hồ sơ"}</span>
                            <ArrowRight size={13} />
                          </Link>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          {viewMode === "compare" && (
            <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-slate-500">
                    {isEn ? "Quick pairs:" : "Cặp so sánh phổ biến:"}
                  </span>
                  {QUICK_COMPARE_PAIRS.map((pair) => (
                    <button
                      key={pair.label}
                      type="button"
                      onClick={() => {
                        setCompareA(pair.a);
                        setCompareB(pair.b);
                      }}
                      className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800 cursor-pointer"
                    >
                      {pair.label}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <select
                    value={compareA}
                    onChange={(e) => setCompareA(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-bold"
                  >
                    {RESEARCH_METHODS.map((m) => (
                      <option key={m.slug} value={m.slug}>
                        {m.code}. {isEn ? m.nameEn : m.nameVi}
                      </option>
                    ))}
                  </select>
                  <select
                    value={compareB}
                    onChange={(e) => setCompareB(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-bold"
                  >
                    {RESEARCH_METHODS.map((m) => (
                      <option key={m.slug} value={m.slug}>
                        {m.code}. {isEn ? m.nameEn : m.nameVi}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {[methodA, methodB].map((m) => {
                  const enr = getMethodEnrichment(m.slug);
                  return (
                    <div
                      key={m.slug}
                      className="rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-5 space-y-4"
                    >
                      <h3 className="font-serif font-bold text-xl text-slate-900 dark:text-white">
                        {isEn ? m.nameEn : m.nameVi}
                      </h3>
                      <div className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                        <strong className="block mb-0.5">{isEn ? "Sample & Data:" : "Cỡ mẫu & Dữ liệu:"}</strong>
                        {isEn ? enr.sampleAndDataEn : enr.sampleAndDataVi}
                      </div>
                      <div className="p-3 rounded-xl bg-amber-50/80 dark:bg-amber-950/25 border border-amber-200 text-xs">
                        <strong className="text-amber-800 dark:text-amber-300 block mb-0.5">
                          {isEn ? "AI Breakthrough:" : "Đột phá khi có AI:"}
                        </strong>
                        {isEn ? m.aiBreakthroughEn : m.aiBreakthroughVi}
                      </div>
                      <div className="text-xs space-y-1">
                        <strong className="flex items-center gap-1">
                          <Wrench size={12} /> {isEn ? "Tools:" : "Công cụ:"}
                        </strong>
                        <div className="flex flex-wrap gap-1">
                          {[...m.traditionalTools, ...m.aiTools].map((t) => (
                            <span
                              key={t}
                              className="px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[11px]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                      <Link
                        href={`/phuong-phap-nghien-cuu/${m.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 dark:text-amber-400 hover:underline"
                      >
                        <span>{isEn ? "Open dedicated URL" : "Mở trang chi tiết"}</span>
                        <ArrowRight size={13} />
                      </Link>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

"use client";

import React, { useMemo, useState, useEffect } from "react";
import {
  Search,
  ExternalLink,
  RotateCcw,
  ShieldCheck,
  AlertCircle,
  Lock,
  CheckCircle2,
  X,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import {
  AI_TOOLS,
  TOOL_CATEGORY_LABELS,
  WORKFLOW_STAGES,
  StageId,
  ToolCategory,
  ToolPricing,
  CitationReliability,
  PrivacyLevel,
  StackBudget,
  recommendToolStack,
} from "@/lib/ai-research-data";
import { tx, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import AiToolStackWorkbenchPanel from "@/components/ai-research/AiToolStackWorkbenchPanel";
import {
  AI_TOOL_CAT_ZH,
  AI_TOOL_ZH,
  AI_STAGE_ZH,
  STACK_WORKFLOW_STEPS_ZH,
} from "@/lib/i18n/zh-overlays/ai-research-zh";

interface AiToolsDirectoryViewProps {
  languageMode: SupportedLanguage;
  initialStageFilter?: StageId | "all";
  onHandoffToDisclosure: (toolIds: string[]) => void;
}

export default function AiToolsDirectoryView({
  languageMode,
  initialStageFilter = "all",
  onHandoffToDisclosure,
}: AiToolsDirectoryViewProps) {
  const isZh = languageMode === "zh";
  const t = (vi: string, en: string, zh: string) => tx(languageMode, { vi, en, zh });

  // Stack Recommender state
  const [stackGoal, setStackGoal] = useState<ToolCategory>("literature");
  const [stackBudget, setStackBudget] = useState<StackBudget>("free");
  const [stackPrivacy, setStackPrivacy] = useState<PrivacyLevel>("public");

  const stackRec = useMemo(
    () => recommendToolStack(stackGoal, stackBudget, stackPrivacy),
    [stackGoal, stackBudget, stackPrivacy]
  );

  // Tool Comparator state (2-3 tools side-by-side)
  const [compareIds, setCompareIds] = useState<string[]>([
    AI_TOOLS[0]?.id || "",
    AI_TOOLS[1]?.id || "",
    AI_TOOLS[2]?.id || "",
  ]);

  const comparedTools = useMemo(
    () =>
      compareIds
        .map((id) => AI_TOOLS.find((tool) => tool.id === id))
        .filter((tool): tool is (typeof AI_TOOLS)[number] => Boolean(tool)),
    [compareIds]
  );

  // Directory filters
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<ToolCategory | "all">(
    "all"
  );
  const [stageFilter, setStageFilter] = useState<StageId | "all">(
    initialStageFilter
  );
  const [pricingFilter, setPricingFilter] = useState<ToolPricing | "all">("all");
  const [reliabilityFilter, setReliabilityFilter] = useState<
    CitationReliability | "all"
  >("all");

  useEffect(() => {
    setStageFilter(initialStageFilter);
  }, [initialStageFilter]);

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return AI_TOOLS.filter((tool) => {
      if (categoryFilter !== "all" && tool.category !== categoryFilter) {
        return false;
      }
      if (stageFilter !== "all" && !tool.stageIds.includes(stageFilter)) {
        return false;
      }
      if (pricingFilter !== "all" && tool.pricing !== pricingFilter) {
        return false;
      }
      if (
        reliabilityFilter !== "all" &&
        tool.citationReliability !== reliabilityFilter
      ) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        tool.name,
        tool.summaryVi,
        tool.summaryEn,
        tool.bestForVi,
        tool.bestForEn,
        TOOL_CATEGORY_LABELS[tool.category].vi,
        TOOL_CATEGORY_LABELS[tool.category].en,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, categoryFilter, stageFilter, pricingFilter, reliabilityFilter]);

  const hasFilters =
    query.trim() !== "" ||
    categoryFilter !== "all" ||
    stageFilter !== "all" ||
    pricingFilter !== "all" ||
    reliabilityFilter !== "all";

  const resetFilters = () => {
    setQuery("");
    setCategoryFilter("all");
    setStageFilter("all");
    setPricingFilter("all");
    setReliabilityFilter("all");
  };

  const getReliabilityBadge = (r: CitationReliability) => {
    if (r === "verified-doi") {
      return {
        label: t("Gắn DOI thật", "DOI-Grounded", "真实 DOI 溯源"),
        cls: "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800",
        icon: <CheckCircle2 size={12} />,
      };
    }
    if (r === "grounded-source") {
      return {
        label: t("Bám nguồn cung cấp", "Source-Grounded", "严格基于原文"),
        cls: "bg-cyan-50 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300 border-cyan-200 dark:border-cyan-800",
        icon: <ShieldCheck size={12} />,
      };
    }
    return {
      label: t("Cần kiểm chứng nguồn", "Verify Citations", "须人工核验引文"),
      cls: "bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800",
      icon: <AlertCircle size={12} />,
    };
  };

  const getPricingLabel = (p: ToolPricing) => {
    if (p === "free") return t("Miễn phí", "Free / Open", "免费 / 开源");
    if (p === "edu") return t("Trả phí / Edu", "Paid / Edu", "付费 / 教育版");
    return "Freemium";
  };

  return (
    <div className="space-y-8">
      {/* MCDA WEIGHTED TOOL RANKER & PERSONAL AI STACK ARCHITECT */}
      <AiToolStackWorkbenchPanel
        languageMode={languageMode}
        onHandoffToDisclosure={onHandoffToDisclosure}
      />

      {/* INTERACTIVE STACK RECOMMENDER */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-cyan-200/90 dark:border-cyan-900/60 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-br from-cyan-50/90 via-white to-teal-50/60 dark:from-cyan-950/35 dark:via-slate-900 dark:to-teal-950/20">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-cyan-700 dark:text-cyan-400 mb-1">
            <Sparkles size={13} />
            <span>
              {t(
                "Bộ Gợi ý Combo Công cụ AI Tự động",
                "Interactive AI Tool Stack Recommender",
                "AI 科研工具组合智能推荐",
              )}
            </span>
          </div>
          <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white flex flex-wrap items-center gap-2">
            <span>
              {t(
                "Chọn nhu cầu, ngân sách & bảo mật — nhận ngay bộ 3 công cụ tối ưu",
                "Pick your goal, budget, and privacy tier — get a matched 3-tool stack",
                "选择研究需求、预算与隐私等级，立即匹配最佳 3 工具组合",
              )}
            </span>
            <GlossaryLink slug="retrieval-augmented-generation-rag" label="RAG ↗" compact />
            <GlossaryLink slug="active-learning-screening-tfidf" label="Active Learning ↗" compact />
          </h2>
        </div>

        <div className="p-6 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                {t("1. Nhu cầu chính", "1. Primary research need", "1. 核心研究需求")}
              </label>
              <select
                value={stackGoal}
                onChange={(e) => setStackGoal(e.target.value as ToolCategory)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm font-medium text-slate-900 dark:text-slate-100"
              >
                {(Object.keys(TOOL_CATEGORY_LABELS) as ToolCategory[]).map(
                  (cat) => (
                    <option key={cat} value={cat}>
                      {t(
                        TOOL_CATEGORY_LABELS[cat].vi,
                        TOOL_CATEGORY_LABELS[cat].en,
                        AI_TOOL_CAT_ZH[cat],
                      )}
                    </option>
                  )
                )}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                {t("2. Ngân sách", "2. Budget preference", "2. 预算偏好")}
              </label>
              <div className="grid grid-cols-3 gap-1.5 bg-slate-100 dark:bg-slate-950 p-1 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold">
                {(
                  [
                    { id: "free", vi: "Miễn phí", en: "Free", zh: "免费" },
                    { id: "freemium", vi: "Freemium", en: "Freemium", zh: "免费增值" },
                    { id: "any", vi: "Tất cả", en: "Any", zh: "不限" },
                  ] as const
                ).map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setStackBudget(b.id)}
                    className={`py-1.5 rounded-lg transition cursor-pointer ${
                      stackBudget === b.id
                        ? "bg-white dark:bg-cyan-600 text-cyan-700 dark:text-white shadow-2xs"
                        : "text-slate-600 dark:text-slate-400"
                    }`}
                  >
                    {t(b.vi, b.en, b.zh)}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                {t("3. Độ nhạy cảm dữ liệu", "3. Data sensitivity", "3. 数据敏感度")}
              </label>
              <div className="grid grid-cols-3 gap-1.5 bg-slate-100 dark:bg-slate-950 p-1 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold">
                {(
                  [
                    { id: "public", vi: "Công khai", en: "Public", zh: "公开" },
                    { id: "deidentified", vi: "Ẩn danh", en: "Anon.", zh: "已脱敏" },
                    { id: "sensitive", vi: "Mật/IRB", en: "Strict", zh: "涉密/IRB" },
                  ] as const
                ).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setStackPrivacy(s.id)}
                    className={`py-1.5 rounded-lg transition cursor-pointer ${
                      stackPrivacy === s.id
                        ? "bg-white dark:bg-cyan-600 text-cyan-700 dark:text-white shadow-2xs"
                        : "text-slate-600 dark:text-slate-400"
                    }`}
                  >
                    {t(s.vi, s.en, s.zh)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Top 3 Stack Result */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {stackRec.topTools.map((tool, idx) => (
              <div
                key={tool.id}
                className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2 flex flex-col justify-between"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-cyan-100 dark:bg-cyan-950 text-cyan-800 dark:text-cyan-300">
                      #{idx + 1} · {tool.matchScore}% {t("Khớp", "Match", "匹配")}
                    </span>
                    <span className="text-[10px] font-semibold text-slate-500">
                      {getPricingLabel(tool.pricing)}
                    </span>
                  </div>
                  <div className="font-serif font-bold text-base text-slate-900 dark:text-white">
                    {tool.name}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {t(
                      tool.bestForVi,
                      tool.bestForEn,
                      AI_TOOL_ZH[tool.id]?.bestFor ?? tool.bestForEn,
                    )}
                  </p>
                </div>
                <a
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-700 dark:text-cyan-400 hover:underline pt-1"
                >
                  <span>{t("Mở công cụ", "Open tool", "打开工具")}</span>
                  <ExternalLink size={11} />
                </a>
              </div>
            ))}
          </div>

          {/* Suggested Combo Flow + Handoff */}
          <div className="p-4 rounded-xl bg-cyan-50/70 dark:bg-cyan-950/25 border border-cyan-200/80 dark:border-cyan-900/50 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1 text-xs text-slate-700 dark:text-slate-200">
              <div className="font-bold text-cyan-900 dark:text-cyan-300">
                {t("Gợi ý thứ tự phối hợp:", "Suggested combo workflow:", "推荐协同流程：")}
              </div>
              {(isZh
                ? STACK_WORKFLOW_STEPS_ZH
                : languageMode === "en"
                  ? stackRec.workflowStepsEn
                  : stackRec.workflowStepsVi
              ).map(
                (st, i) => (
                  <div key={i}>
                    {i + 1}. {st}
                  </div>
                )
              )}
            </div>
            <button
              type="button"
              onClick={() => onHandoffToDisclosure(stackRec.handoffToolIds)}
              className="px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-bold transition inline-flex items-center gap-1.5 shrink-0 cursor-pointer self-start lg:self-center"
            >
              <span>
                {t(
                  "Tạo khai báo AI với bộ này",
                  "Send stack to Disclosure Builder",
                  "将此组合发送至 AI 披露生成器",
                )}
              </span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* Filter Controls for Full Directory */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
              {t(
                "Danh mục đầy đủ (16 Công cụ AI Học thuật)",
                "Full Directory (16 Audited AI Tools)",
                "完整工具库（16 款核验 AI 学术工具）",
              )}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {t(
                `Đang hiển thị ${filteredTools.length} / ${AI_TOOLS.length} công cụ.`,
                `Showing ${filteredTools.length} of ${AI_TOOLS.length} tools.`,
                `当前显示 ${filteredTools.length} / ${AI_TOOLS.length} 款工具。`,
              )}
            </p>
          </div>
          {hasFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition cursor-pointer"
            >
              <RotateCcw size={13} />
              <span>{t("Xóa bộ lọc", "Reset Filters", "重置筛选")}</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="relative lg:col-span-2">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t(
                "Tìm công cụ (Elicit, Zotero, ASReview...)",
                "Search tools (Elicit, Zotero, ASReview...)",
                "搜索工具（Elicit、Zotero、ASReview...）",
              )}
              className="w-full pl-9 pr-8 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X size={14} />
              </button>
            )}
          </div>

          <select
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value as StageId | "all")}
            aria-label={t("Lọc theo giai đoạn", "Filter by stage", "按研究阶段筛选")}
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm text-slate-800 dark:text-slate-200"
          >
            <option value="all">
              {t("Tất cả giai đoạn", "All stages", "全部阶段")}
            </option>
            {WORKFLOW_STAGES.map((st) => (
              <option key={st.id} value={st.id}>
                {st.number}. {t(st.shortTitleVi, st.shortTitleEn, AI_STAGE_ZH[st.id].shortTitle)}
              </option>
            ))}
          </select>

          <select
            value={categoryFilter}
            onChange={(e) =>
              setCategoryFilter(e.target.value as ToolCategory | "all")
            }
            aria-label={t("Lọc theo nhóm công cụ", "Filter by category", "按工具类别筛选")}
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm text-slate-800 dark:text-slate-200"
          >
            <option value="all">
              {t("Tất cả nhóm", "All categories", "全部类别")}
            </option>
            {(Object.keys(TOOL_CATEGORY_LABELS) as ToolCategory[]).map(
              (cat) => (
                <option key={cat} value={cat}>
                  {t(
                    TOOL_CATEGORY_LABELS[cat].vi,
                    TOOL_CATEGORY_LABELS[cat].en,
                    AI_TOOL_CAT_ZH[cat],
                  )}
                </option>
              )
            )}
          </select>

          <select
            value={
              reliabilityFilter !== "all"
                ? `rel:${reliabilityFilter}`
                : pricingFilter !== "all"
                  ? `price:${pricingFilter}`
                  : "all"
            }
            onChange={(e) => {
              const v = e.target.value;
              if (v === "all") {
                setReliabilityFilter("all");
                setPricingFilter("all");
              } else if (v.startsWith("rel:")) {
                setReliabilityFilter(
                  v.replace("rel:", "") as CitationReliability
                );
                setPricingFilter("all");
              } else {
                setPricingFilter(v.replace("price:", "") as ToolPricing);
                setReliabilityFilter("all");
              }
            }}
            aria-label={t("Độ tin cậy / Giá", "Trust or pricing", "可信度 / 价格")}
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm text-slate-800 dark:text-slate-200"
          >
            <option value="all">
              {t("Độ tin cậy / Giá: Tất cả", "Trust / Pricing: All", "可信度 / 价格：全部")}
            </option>
            <optgroup label={t("Độ tin cậy nguồn", "Citation Reliability", "引文可信度")}>
              <option value="rel:verified-doi">
                {t("Gắn DOI thật", "DOI-Grounded", "真实 DOI 溯源")}
              </option>
              <option value="rel:grounded-source">
                {t("Bám nguồn cung cấp", "Source-Grounded", "严格基于原文")}
              </option>
              <option value="rel:verify-required">
                {t("Cần kiểm chứng nguồn", "Verify Required", "须人工核验")}
              </option>
            </optgroup>
            <optgroup label={t("Mô hình giá", "Pricing", "定价模式")}>
              <option value="price:free">
                {t("Miễn phí", "Free / Open Source", "免费 / 开源")}
              </option>
              <option value="price:freemium">Freemium</option>
              <option value="price:edu">
                {t("Trả phí / Edu", "Paid / Edu", "付费 / 教育版")}
              </option>
            </optgroup>
          </select>
        </div>
      </section>

      {/* Tool Cards */}
      {filteredTools.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-10 text-center space-y-3">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {t(
              "Không tìm thấy công cụ nào khớp với bộ lọc hiện tại.",
              "No tools match your current filters.",
              "未找到符合当前筛选条件的工具。",
            )}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-semibold cursor-pointer"
          >
            {t("Hiển thị toàn bộ công cụ", "Show all tools", "显示全部工具")}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredTools.map((tool) => {
            const rel = getReliabilityBadge(tool.citationReliability);
            const zhTool = AI_TOOL_ZH[tool.id];
            return (
              <article
                key={tool.id}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-cyan-400/80 dark:hover:border-cyan-700/80 p-5 shadow-2xs transition flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h4 className="font-serif font-bold text-lg text-slate-900 dark:text-white">
                          {tool.name}
                        </h4>
                        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                          {getPricingLabel(tool.pricing)}
                        </span>
                      </div>
                      <span className="text-[11px] font-semibold text-cyan-700 dark:text-cyan-400">
                        {t(
                          TOOL_CATEGORY_LABELS[tool.category].vi,
                          TOOL_CATEGORY_LABELS[tool.category].en,
                          AI_TOOL_CAT_ZH[tool.category],
                        )}
                      </span>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full border shrink-0 ${rel.cls}`}
                    >
                      {rel.icon}
                      <span>{rel.label}</span>
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {t(tool.summaryVi, tool.summaryEn, zhTool?.summary ?? tool.summaryEn)}
                  </p>

                  <div className="grid grid-cols-1 gap-2 text-xs">
                    <div className="p-2.5 rounded-lg bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200/60 dark:border-emerald-900/40 text-emerald-950 dark:text-emerald-100">
                      <span className="font-bold text-emerald-700 dark:text-emerald-400">
                        {t("Điểm mạnh: ", "Strengths: ", "核心优势：")}
                      </span>
                      {(isZh && zhTool ? zhTool.strengths : languageMode === "en" ? tool.strengthsEn : tool.strengthsVi).join(" ")}
                    </div>
                    <div className="p-2.5 rounded-lg bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-900/40 text-amber-950 dark:text-amber-100">
                      <span className="font-bold text-amber-700 dark:text-amber-400">
                        {t("Lưu ý học thuật: ", "Watch out: ", "学术注意：")}
                      </span>
                      {(isZh && zhTool ? zhTool.caveats : languageMode === "en" ? tool.caveatsEn : tool.caveatsVi).join(" ")}
                    </div>
                  </div>

                  <div className="flex items-start gap-2 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                    <Lock size={13} className="shrink-0 mt-0.5 text-slate-400" />
                    <span>{t(tool.dataPrivacyVi, tool.dataPrivacyEn, zhTool?.dataPrivacy ?? tool.dataPrivacyEn)}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                  <div className="text-[11px] text-slate-600 dark:text-slate-400 min-w-0 flex-1">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {t("Phù hợp nhất: ", "Best for: ", "适用场景：")}
                    </span>
                    {t(tool.bestForVi, tool.bestForEn, zhTool?.bestFor ?? tool.bestForEn)}
                  </div>
                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-cyan-600 hover:bg-cyan-700 text-white transition shrink-0"
                  >
                    <span>{t("Mở trang", "Open", "访问工具")}</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Side-by-Side AI Tool Comparator */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest font-bold text-cyan-700 dark:text-cyan-400">
              {t("SO SÁNH TRỰC TIẾP 3 CÔNG CỤ AI", "SIDE-BY-SIDE AI TOOL COMPARATOR", "AI 科研工具横向对比")}
            </div>
            <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white flex flex-wrap items-center gap-2">
              <span>{t("Đặt cạnh nhau để chọn công cụ an toàn IRB & chính xác trích dẫn nhất", "Compare citation reliability, pricing & IRB data privacy side by side", "并排对比引文准确度、价格与 IRB 数据隐私政策")}</span>
              <GlossaryLink slug="zero-data-retention-zdr" label="ZDR ↗" compact />
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {[0, 1, 2].map((slot) => (
              <select
                key={slot}
                value={compareIds[slot] || ""}
                onChange={(e) =>
                  setCompareIds((prev) => {
                    const next = [...prev];
                    next[slot] = e.target.value;
                    return next;
                  })
                }
                className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold"
              >
                {AI_TOOLS.map((tool) => (
                  <option key={tool.id} value={tool.id}>
                    {tool.name}
                  </option>
                ))}
              </select>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold">
              <tr>
                <th className="p-3 w-36 text-slate-500">{t("Tiêu chí", "Criterion", "对比维度")}</th>
                {comparedTools.map((tool, i) => (
                  <th key={`${tool.id}-${i}`} className="p-3 text-slate-900 dark:text-white">
                    {tool.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              <tr>
                <td className="p-3 font-bold text-slate-600 dark:text-slate-400">{t("Chi phí", "Pricing", "定价模式")}</td>
                {comparedTools.map((tool, i) => (
                  <td key={`p-${tool.id}-${i}`} className="p-3 font-mono uppercase text-[11px]">
                    {tool.pricing}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-600 dark:text-slate-400">{t("Độ tin cậy trích dẫn", "Citation Reliability", "引文可靠性")}</td>
                {comparedTools.map((tool, i) => (
                  <td key={`r-${tool.id}-${i}`} className="p-3 font-mono uppercase text-[11px] font-bold text-cyan-700 dark:text-cyan-300">
                    {tool.citationReliability}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-600 dark:text-slate-400">{t("Bảo mật / IRB", "Privacy / IRB", "隐私与 IRB")}</td>
                {comparedTools.map((tool, i) => {
                  const zhTool = AI_TOOL_ZH[tool.id];
                  return (
                    <td key={`d-${tool.id}-${i}`} className="p-3 text-slate-600 dark:text-slate-300">
                      {t(tool.dataPrivacyVi, tool.dataPrivacyEn, zhTool?.dataPrivacy ?? tool.dataPrivacyEn)}
                    </td>
                  );
                })}
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-600 dark:text-slate-400">{t("Phù hợp nhất", "Best For", "最佳场景")}</td>
                {comparedTools.map((tool, i) => {
                  const zhTool = AI_TOOL_ZH[tool.id];
                  return (
                    <td key={`b-${tool.id}-${i}`} className="p-3 text-slate-700 dark:text-slate-200">
                      {t(tool.bestForVi, tool.bestForEn, zhTool?.bestFor ?? tool.bestForEn)}
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

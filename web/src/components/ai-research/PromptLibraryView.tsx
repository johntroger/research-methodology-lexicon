"use client";

import React, { useMemo, useState, useEffect } from "react";
import {
  Copy,
  Check,
  Search,
  ShieldAlert,
  CheckCircle2,
  X,
  Sparkles,
  Play,
  Loader2,
  Sliders,
  Download,
} from "lucide-react";
import {
  ACADEMIC_PROMPTS,
  PROMPT_CATEGORY_LABELS,
  PromptCategory,
  ResearchProjectContext,
} from "@/lib/ai-research-data";
import { tx, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import { AI_PROMPT_ZH, PROMPT_CATEGORY_ZH } from "@/lib/i18n/zh-overlays/ai-research-zh";
import { useAiConfig } from "@/lib/ai-config";
import { getProviderDisplayName } from "@/lib/ai-provider-client";
import AiEngineSwitcher from "@/components/AiEngineSwitcher";
import {
  buildLocalExportFooter,
  downloadTextFile,
  makeReportFilename,
} from "@/lib/export-report";

interface PromptLibraryViewProps {
  languageMode: SupportedLanguage;
  projectContext: ResearchProjectContext;
  onChangeContext: (ctx: ResearchProjectContext) => void;
  focusedPromptId: string | null;
  onClearFocus: () => void;
  onToast: (msg: string) => void;
}

interface PromptRunResult {
  output: string;
  verificationReminders: string[];
  engine: "byok" | "rule-engine";
  providerUsed?: string;
  modelUsed?: string;
}

const PROMPT_NOTES_ZH: Record<
  string,
  { antiHallucinationNote: string; verificationSteps: string[] }
> = {
  "pcc-framing": {
    antiHallucinationNote: "明确禁止生成引文，确保模型聚焦于研究问题结构与核心术语。",
    verificationSteps: [
      "对照所属领域 Q1 期刊标题与摘要中的常用表达，核查每个 Concept 关键词是否规范。",
      "将精炼后的关键词带入科研实验室（/zh/research-lab/frameworks）构建 Boolean 检索式。",
    ],
  },
  "boolean-scopus-wos": {
    antiHallucinationNote: "禁止 AI 估算或虚构 Scopus / WoS 数据库的文献命中数量（hit count）。",
    verificationSteps: [
      "在 Scopus / WoS 试运行检索式，确认 5 篇已知种子论文均出现在结果中（查全率核验）。",
      "将准确的检索日期、筛选条件与记录总数记入 PRISMA-S 检索日志。",
    ],
  },
  "synthesis-matrix": {
    antiHallucinationNote: "通过强制“未在摘录中报告”兜底规则，最大限度防止 AI 自行编造数据。",
    verificationSteps: [
      "逐项核对 PDF 原文表格中的样本量 n、统计方法以及效应方向（+/-）。",
    ],
  },
  "gap-stress-test": {
    antiHallucinationNote: "设定严苛的 Q1 主编角色，避免 AI 给出敷衍的赞美或空泛肯定。",
    verificationSteps: [
      "提炼最尖锐的质疑点，并用已精读核验的一手文献证据直接回应。",
    ],
  },
  "stats-code-debug": {
    antiHallucinationNote: "仅提供变量名与数据结构（schema），全程确保原始研究数据隐私安全。",
    verificationSteps: [
      "在本地运行代码并对照软件包官方文档（如 fixest、lavaan、statsmodels）核验默认参数。",
      "确认未将任何可识别受访者身份的原始数据行粘贴至 Prompt 中。",
    ],
  },
  "qualitative-coding": {
    antiHallucinationNote: "仅使用已完全去除姓名、机构、地址与身份标识的脱敏访谈文本。",
    verificationSteps: [
      "逐字核对输出中的每条原话引用是否与原始访谈逐字稿完全一致。",
      "由研究者亲自完成二阶主题（2nd-order themes）与聚合维度提炼，并在 Methods 中披露 AI 辅助。",
    ],
  },
  "academic-editing": {
    antiHallucinationNote: "拦截高频 LLM 套话（cliches），严格保护学术表达的审慎措辞（hedging）。",
    verificationSteps: [
      "对比修改前后的动词强度，确保未将审慎表述拔高为绝对断言（如 suggests 被改为 proves）。",
    ],
  },
  "reviewer-2-sim": {
    antiHallucinationNote: "防止 AI 在模拟审稿意见中虚构并推荐不存在的参考文献。",
    verificationSteps: [
      "结合自身学科专业判断筛选真正有价值的批评意见，切勿机械照单全收。",
    ],
  },
  "response-to-reviewers": {
    antiHallucinationNote: "禁止模型擅自承诺或虚构尚未运行的稳健性检验或附录表格。",
    verificationSteps: [
      "补全所有 [Section X, p. Y] 占位符，并核对引用的修改段落与修订模式（tracked changes）一致。",
    ],
  },
  "alignment-check": {
    antiHallucinationNote: "及早发现学位论文与期刊稿件中“前后脱节、所测非所言”的结构隐患。",
    verificationSteps: [
      "统一概念模型图、回归结果表与讨论正文中的构念名称，确保 100% 一致。",
    ],
  },
};

export default function PromptLibraryView({
  languageMode,
  projectContext,
  onChangeContext,
  focusedPromptId,
  onClearFocus,
  onToast,
}: PromptLibraryViewProps) {
  const isZh = languageMode === "zh";
  const t = (vi: string, en: string, zh: string) => tx(languageMode, { vi, en, zh });
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<PromptCategory | "all">("all");
  const [promptLang, setPromptLang] = useState<"vi" | "en">(
    languageMode === "vi" ? "vi" : "en",
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [varValues, setVarValues] = useState<
    Record<string, Record<string, string>>
  >({});

  // Real-time prompt modifiers
  const [strictness, setStrictness] = useState<"standard" | "reviewer2">(
    "reviewer2"
  );
  const [outputFormat, setOutputFormat] = useState<
    "default" | "table" | "bullets" | "prose"
  >("default");
  const [groundingLock, setGroundingLock] = useState<"no-cite" | "text-only">(
    "no-cite"
  );

  // Live Run state
  const aiConfig = useAiConfig();
  const [runningId, setRunningId] = useState<string | null>(null);
  const [runResults, setRunResults] = useState<Record<string, PromptRunResult>>(
    {}
  );

  useEffect(() => {
    if (focusedPromptId) {
      setCategory("all");
      setQuery("");
      setTimeout(() => {
        const el = document.getElementById(`prompt-card-${focusedPromptId}`);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 150);
    }
  }, [focusedPromptId]);

  const filteredPrompts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ACADEMIC_PROMPTS.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (!q) return true;
      const hay = [
        p.titleVi,
        p.titleEn,
        p.goalVi,
        p.goalEn,
        p.promptVi,
        p.promptEn,
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [query, category]);

  const modifierSuffix = useMemo(() => {
    const lines: string[] = [];
    if (strictness === "reviewer2") {
      lines.push(
        promptLang === "en"
          ? "- Tone & Rigor: Apply strict Q1 Reviewer 2 standards; point out weak assumptions directly without flattery."
          : "- Mức độ khắt khe: Áp dụng tiêu chuẩn Reviewer 2 tạp chí Q1; chỉ thẳng lỗ hổng lập luận, không khen ngợi xã giao."
      );
    }
    if (groundingLock === "text-only") {
      lines.push(
        promptLang === "en"
          ? "- Grounding Rule: Use ONLY facts explicitly present in the provided text. Mark missing items as [Not reported]."
          : "- Ràng buộc bám nguồn: CHỈ dùng thông tin có trong văn bản tôi cung cấp. Mục nào thiếu ghi đúng [Không báo cáo]."
      );
    } else {
      lines.push(
        promptLang === "en"
          ? "- Anti-Hallucination Rule: Do NOT fabricate authors, publication years, sample sizes, or DOIs."
          : "- Chống bịa nguồn: TUYỆT ĐỐI KHÔNG bịa tên tác giả, năm xuất bản, cỡ mẫu hay mã DOI."
      );
    }
    if (outputFormat === "table") {
      lines.push(
        promptLang === "en"
          ? "- Format: Present key findings as a concise Markdown comparison table."
          : "- Định dạng đầu ra: Trình bày trọng tâm dưới dạng bảng Markdown dễ đối chiếu."
      );
    } else if (outputFormat === "bullets") {
      lines.push(
        promptLang === "en"
          ? "- Format: Use crisp numbered bullet points prioritized by importance."
          : "- Định dạng đầu ra: Trình bày bằng gạch đầu dòng đánh số theo mức độ ưu tiên."
      );
    } else if (outputFormat === "prose") {
      lines.push(
        promptLang === "en"
          ? "- Format: Write in cohesive, publication-ready academic prose with careful hedging."
          : "- Định dạng đầu ra: Viết thành đoạn văn học thuật mạch lạc, thận trọng trong khẳng định."
      );
    }
    return lines.length > 0
      ? `\n\n${promptLang === "en" ? "[Additional Constraints]" : "[Ràng buộc bổ sung]"}\n${lines.join("\n")}`
      : "";
  }, [strictness, outputFormat, groundingLock, promptLang]);

  const buildRenderedPrompt = (promptId: string, raw: string) => {
    const filled = varValues[promptId] ?? {};
    let text = raw;

    // Auto-fill from Global Project Context where applicable
    if (projectContext.topic.trim()) {
      text = text.split("[Chủ đề]").join(projectContext.topic.trim());
      text = text
        .split("[Mô tả ngắn gọn Research Gap hiện tại]")
        .join(projectContext.topic.trim());
    }
    if (projectContext.discipline.trim()) {
      text = text
        .split("[Ngành/Lĩnh vực]")
        .join(projectContext.discipline.trim());
      text = text
        .split("[Loại tạp chí mục tiêu, vd: Q1 Marketing]")
        .join(`Q1 ${projectContext.discipline.trim()}`);
    }

    // Per-card manual overrides
    Object.entries(filled).forEach(([placeholder, val]) => {
      if (val.trim()) {
        text = text.split(placeholder).join(val.trim());
      }
    });

    return text + modifierSuffix;
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      onToast(
        t(
          "Đã sao chép mẫu prompt",
          "Prompt copied to clipboard",
          "Prompt 模板已复制",
        ),
      );
      setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2000);
    } catch {
      onToast(
        t("Không thể sao chép tự động", "Copy failed", "自动复制失败"),
      );
    }
  };

  const handleRunPrompt = async (
    promptId: string,
    title: string,
    text: string
  ) => {
    if (aiConfig.config.mode === "byok" && !aiConfig.isByokReady) {
      aiConfig.openSettings();
      onToast(
        t(
          "Vui lòng nhập API Key AI của bạn hoặc chuyển sang Thuật toán Website",
          "Please enter your AI API key or switch to Website Algorithm",
          "请先输入您的 AI API Key 或切换为网站内置算法",
        ),
      );
      return;
    }

    setRunningId(promptId);
    try {
      const res = await fetch("/api/ai-research/advisor", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...aiConfig.buildAiHeaders(),
        },
        body: JSON.stringify({
          mode: "run_prompt",
          promptText: text,
          promptTitle: title,
          language: languageMode,
        }),
      });
      const data = await res.json();
      if (data?.success && data?.result) {
        setRunResults((prev) => ({ ...prev, [promptId]: data.result }));
        onToast(
          t(
            "Đã chạy thử prompt thành công",
            "Prompt executed successfully",
            "Prompt 试运行成功",
          ),
        );
      } else {
        if (data?.code === "MISSING_KEY" || data?.code === "AUTH_ERROR") {
          aiConfig.openSettings();
        }
        onToast(
          data?.error ||
            t("Không thể chạy prompt", "Failed to run prompt", "无法运行 Prompt"),
        );
      }
    } catch {
      onToast(t("Lỗi kết nối máy chủ", "Network error", "网络连接错误"));
    } finally {
      setRunningId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* GLOBAL CONTEXT BAR + REAL-TIME MODIFIERS */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-cyan-200/90 dark:border-cyan-900/60 p-5 shadow-sm space-y-4">
        <AiEngineSwitcher languageMode={languageMode} />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-cyan-700 dark:text-cyan-400 mb-0.5">
              <Sliders size={13} />
              <span>
                {t(
                  "Xưởng Prompt · Tự động điền & Chạy thử",
                  "Prompt Studio · Live Context & Modifiers",
                  "Prompt 工坊 · 自动填充与实时测试",
                )}
              </span>
            </div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex flex-wrap items-center gap-2">
              <span>
                {t(
                  "Nhập bối cảnh 1 lần — tự động điền vào cả 10 mẫu prompt",
                  "Fill your study context once — all 10 prompts update live",
                  "填写一次研究背景，10 套 Q1 模板实时同步更新",
                )}
              </span>
              <GlossaryLink slug="prompt-engineering-research" label="Prompt Engineering ↗" compact />
              <GlossaryLink slug="few-shot-zero-shot-prompting" label="Few-Shot ↗" compact />
              <GlossaryLink slug="ai-hallucination" label="AI Hallucination ↗" compact />
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs text-slate-500 font-medium">
              {t("Ngôn ngữ:", "Prompt lang:", "Prompt 语言：")}
            </span>
            <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-950 p-0.5 text-xs font-bold">
              <button
                type="button"
                onClick={() => setPromptLang("vi")}
                className={`px-2.5 py-1 rounded-md cursor-pointer ${
                  promptLang === "vi"
                    ? "bg-white dark:bg-cyan-600 text-cyan-700 dark:text-white shadow-2xs"
                    : "text-slate-500"
                }`}
              >
                VI
              </button>
              <button
                type="button"
                onClick={() => setPromptLang("en")}
                className={`px-2.5 py-1 rounded-md cursor-pointer ${
                  promptLang === "en"
                    ? "bg-white dark:bg-cyan-600 text-cyan-700 dark:text-white shadow-2xs"
                    : "text-slate-500"
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>

        {/* Global Study Context Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 p-3.5 rounded-xl bg-cyan-50/60 dark:bg-cyan-950/20 border border-cyan-200/70 dark:border-cyan-900/50">
          <div className="md:col-span-2">
            <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-200 mb-1">
              {t("Đề tài nghiên cứu (tự điền vào [Chủ đề])", "Your research topic (auto-fills [Topic])", "您的研究主题（自动填充至模板）")}
            </label>
            <input
              type="text"
              value={projectContext.topic}
              onChange={(e) =>
                onChangeContext({ ...projectContext, topic: e.target.value })
              }
              placeholder={t(
                "VD: Tác động của Greenwashing đến niềm tin thương hiệu Gen Z...",
                "e.g., Greenwashing and Gen Z brand trust...",
                "例如：漂绿行为（Greenwashing）与 Z 世代品牌信任...",
              )}
              className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-200 mb-1">
              {t("Ngành / Lĩnh vực", "Discipline", "学科 / 领域")}
            </label>
            <input
              type="text"
              value={projectContext.discipline}
              onChange={(e) =>
                onChangeContext({
                  ...projectContext,
                  discipline: e.target.value,
                })
              }
              placeholder="Marketing / Finance / HRM..."
              className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100"
            />
          </div>
        </div>

        {/* Real-time Modifiers */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div>
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">
              {t("Mức độ khắt khe", "Rigor level", "严谨程度")}
            </label>
            <select
              value={strictness}
              onChange={(e) =>
                setStrictness(e.target.value as "standard" | "reviewer2")
              }
              className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
            >
              <option value="standard">
                {t("Trợ lý tiêu chuẩn", "Standard assistant", "标准助手")}
              </option>
              <option value="reviewer2">
                {t("Khắt khe chuẩn Reviewer 2 Q1", "Strict Q1 Reviewer 2", "严苛 Q1 Reviewer 2 标准")}
              </option>
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">
              {t("Khóa chống bịa nguồn", "Grounding lock", "防幻觉约束")}
            </label>
            <select
              value={groundingLock}
              onChange={(e) =>
                setGroundingLock(e.target.value as "no-cite" | "text-only")
              }
              className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
            >
              <option value="no-cite">
                {t("Cấm bịa tác giả / năm / DOI", "Forbid inventing DOIs", "严禁虚构作者 / 年份 / DOI")}
              </option>
              <option value="text-only">
                {t("Chỉ bám văn bản cung cấp", "Provided text only", "仅依据提供文本作答")}
              </option>
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">
              {t("Định dạng đầu ra", "Output format", "输出格式")}
            </label>
            <select
              value={outputFormat}
              onChange={(e) =>
                setOutputFormat(
                  e.target.value as "default" | "table" | "bullets" | "prose"
                )
              }
              className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
            >
              <option value="default">
                {t("Theo mặc định mẫu", "Template default", "模板默认格式")}
              </option>
              <option value="table">
                {t("Bảng Markdown", "Markdown Table", "Markdown 表格")}
              </option>
              <option value="bullets">
                {t("Gạch đầu dòng ưu tiên", "Prioritized Bullets", "优先级要点列表")}
              </option>
              <option value="prose">
                {t("Đoạn văn học thuật", "Academic Prose", "学术段落")}
              </option>
            </select>
          </div>
        </div>

        {/* Search & Category Filters */}
        <div className="flex flex-col md:flex-row gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="relative flex-1">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t(
                "Tìm mẫu prompt (Boolean, Gioia, Reviewer 2...)",
                "Search prompts (Boolean, Gioia, Reviewer 2...)",
                "搜索 Prompt 模板（Boolean、Gioia、Reviewer 2...）",
              )}
              className="w-full pl-9 pr-8 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm"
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

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => {
                setCategory("all");
                onClearFocus();
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                category === "all"
                  ? "bg-cyan-600 text-white border-cyan-600"
                  : "bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700"
              }`}
            >
              {t("Tất cả", "All", "全部")}
            </button>
            {(Object.keys(PROMPT_CATEGORY_LABELS) as PromptCategory[]).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    onClearFocus();
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                    category === cat
                      ? "bg-cyan-600 text-white border-cyan-600"
                      : "bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                  }`}
                >
                  {t(
                    PROMPT_CATEGORY_LABELS[cat].vi,
                    PROMPT_CATEGORY_LABELS[cat].en,
                    PROMPT_CATEGORY_ZH[cat],
                  )}
                </button>
              )
            )}
          </div>
        </div>
      </section>

      {/* Prompt Cards */}
      <div className="space-y-4">
        {filteredPrompts.map((p) => {
          const rawPrompt = promptLang === "en" ? p.promptEn : p.promptVi;
          const rendered = buildRenderedPrompt(p.id, rawPrompt);
          const isCopied = copiedId === p.id;
          const isRunning = runningId === p.id;
          const runOut = runResults[p.id];
          const isFocused = focusedPromptId === p.id;

          return (
            <article
              key={p.id}
              id={`prompt-card-${p.id}`}
              className={`rounded-2xl bg-white dark:bg-slate-900 border overflow-hidden shadow-2xs transition ${
                isFocused
                  ? "border-cyan-500 ring-2 ring-cyan-500/30"
                  : "border-slate-200 dark:border-slate-800"
              }`}
            >
              <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/70 dark:bg-slate-950/60">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-cyan-700 dark:text-cyan-400">
                      {t(
                        PROMPT_CATEGORY_LABELS[p.category].vi,
                        PROMPT_CATEGORY_LABELS[p.category].en,
                        PROMPT_CATEGORY_ZH[p.category],
                      )}
                    </span>
                    {isFocused && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-cyan-600 text-white">
                        {t("Đề xuất cho đề tài của bạn", "Suggested for your study", "为您的研究主题推荐")}
                      </span>
                    )}
                  </div>
                  <h3 className="font-serif font-bold text-lg text-slate-900 dark:text-white">
                    {t(p.titleVi, p.titleEn, AI_PROMPT_ZH[p.id]?.title ?? p.titleEn)}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                    {t(p.goalVi, p.goalEn, AI_PROMPT_ZH[p.id]?.goal ?? p.goalEn)}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    disabled={isRunning}
                    onClick={() =>
                      handleRunPrompt(
                        p.id,
                        t(p.titleVi, p.titleEn, AI_PROMPT_ZH[p.id]?.title ?? p.titleEn),
                        rendered
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-teal-600 hover:bg-teal-700 text-white transition cursor-pointer disabled:opacity-60"
                  >
                    {isRunning ? (
                      <Loader2 size={14} className="animate-spin" />
                    ) : (
                      <Play size={13} />
                    )}
                    <span>
                      {isRunning
                        ? t("Đang chạy...", "Running...", "正在运行...")
                        : t("Chạy thử AI", "Try with AI", "AI 试运行")}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopy(p.id, rendered)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                      isCopied
                        ? "bg-emerald-600 text-white"
                        : "bg-cyan-600 hover:bg-cyan-700 text-white"
                    }`}
                  >
                    {isCopied ? <Check size={14} /> : <Copy size={14} />}
                    <span>
                      {isCopied
                        ? t("Đã chép", "Copied", "已复制")
                        : t("Chép", "Copy", "复制")}
                    </span>
                  </button>
                </div>
              </div>

              <div className="p-5 space-y-4">
                {p.variables.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {p.variables.map((v) => (
                      <div key={v}>
                        <label className="block text-[11px] font-mono text-slate-500 dark:text-slate-400 mb-1 truncate">
                          {v}
                        </label>
                        <input
                          type="text"
                          value={varValues[p.id]?.[v] ?? ""}
                          onChange={(e) =>
                            setVarValues((prev) => ({
                              ...prev,
                              [p.id]: {
                                ...(prev[p.id] ?? {}),
                                [v]: e.target.value,
                              },
                            }))
                          }
                          placeholder={t(
                            "Ghi đè biến (tùy chọn)...",
                            "Override placeholder...",
                            "自定义替换变量（可选）...",
                          )}
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100"
                        />
                      </div>
                    ))}
                  </div>
                )}

                <pre className="p-4 rounded-xl bg-slate-900 dark:bg-slate-950 border border-slate-800 text-slate-100 font-mono text-xs leading-relaxed whitespace-pre-wrap overflow-x-auto">
                  {rendered}
                </pre>

                {/* Live Run Output */}
                {runOut && (
                  <div className="p-4 rounded-xl bg-teal-50/70 dark:bg-teal-950/25 border border-teal-200 dark:border-teal-800 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-bold text-teal-900 dark:text-teal-200">
                        <Sparkles size={14} className="text-teal-600" />
                        <span>
                          {runOut.engine === "byok"
                            ? `${getProviderDisplayName(runOut.providerUsed)} · ${runOut.modelUsed || "live"}`
                            : t(
                                "Kiểm định Tương tác (Thuật toán Website)",
                                "Interactive Audit (Website Algorithm)",
                                "交互式预检（网站内置算法）",
                              )}
                        </span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => {
                            const md = [
                              `# ${t(p.titleVi, p.titleEn, AI_PROMPT_ZH[p.id]?.title ?? p.titleEn)}`,
                              "",
                              `## ${t("Kết quả phân tích", "Analysis Output", "分析输出")}`,
                              "",
                              runOut.output,
                              ...(runOut.verificationReminders?.length
                                ? [
                                    "",
                                    `## ${t("Lưu ý kiểm chứng", "Verification Reminders", "核验提醒")}`,
                                    ...runOut.verificationReminders.map((r) => `- ${r}`),
                                  ]
                                : []),
                              buildLocalExportFooter(languageMode),
                            ].join("\n");
                            if (
                              downloadTextFile(
                                md,
                                makeReportFilename("prompt-analysis", p.id, "md")
                              )
                            ) {
                              onToast(
                                t(
                                  "Đã tải file kết quả (.md) về máy",
                                  "Downloaded output (.md)",
                                  "已下载结果文件 (.md)"
                                )
                              );
                            }
                          }}
                          className="inline-flex items-center gap-1 text-xs font-bold text-teal-700 dark:text-teal-300 hover:underline cursor-pointer"
                        >
                          <Download size={12} />
                          <span>{t("Tải (.md)", "Download (.md)", "下载 (.md)")}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCopy(`${p.id}-out`, runOut.output)}
                          className="text-xs font-semibold text-teal-700 dark:text-teal-300 hover:underline cursor-pointer"
                        >
                          {t("Chép kết quả", "Copy output", "复制结果")}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setRunResults((prev) => {
                              const copy = { ...prev };
                              delete copy[p.id];
                              return copy;
                            })
                          }
                          aria-label="Close output"
                          className="text-slate-400 hover:text-slate-600 cursor-pointer"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    </div>
                    <pre className="text-xs text-slate-800 dark:text-slate-100 whitespace-pre-wrap font-sans leading-relaxed">
                      {runOut.output}
                    </pre>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-cyan-50/70 dark:bg-cyan-950/25 border border-cyan-200/70 dark:border-cyan-900/50 flex items-start gap-2">
                    <ShieldAlert
                      size={15}
                      className="text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5"
                    />
                    <div>
                      <span className="font-bold text-cyan-900 dark:text-cyan-200 block mb-0.5">
                        {t(
                          "Cơ chế chống bịa nguồn",
                          "Anti-hallucination Design",
                          "防幻觉约束机制",
                        )}
                      </span>
                      <span className="text-cyan-900/80 dark:text-cyan-100/80">
                        {t(
                          p.antiHallucinationNoteVi,
                          p.antiHallucinationNoteEn,
                          PROMPT_NOTES_ZH[p.id]?.antiHallucinationNote ??
                            p.antiHallucinationNoteEn,
                        )}
                      </span>
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200/70 dark:border-emerald-900/50 flex items-start gap-2">
                    <CheckCircle2
                      size={15}
                      className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                    />
                    <div>
                      <span className="font-bold text-emerald-900 dark:text-emerald-200 block mb-0.5">
                        {t(
                          "Lưu ý kiểm chứng sau khi chạy",
                          "Post-run Verification",
                          "运行后人工核验要点",
                        )}
                      </span>
                      <ul className="space-y-0.5 text-emerald-900/80 dark:text-emerald-100/80">
                        {(isZh && PROMPT_NOTES_ZH[p.id]
                          ? PROMPT_NOTES_ZH[p.id].verificationSteps
                          : languageMode === "en"
                            ? p.verificationStepsEn
                            : p.verificationStepsVi
                        ).map((step, i) => (
                          <li key={i}>• {step}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

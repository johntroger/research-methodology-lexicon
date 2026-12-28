"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  AlertTriangle,
  Ban,
  ArrowRight,
  Wrench,
  Compass,
  ShieldCheck,
  Sparkles,
  Loader2,
  Terminal,
  Copy,
  Check,
  Zap,
  Download,
} from "lucide-react";
import {
  WORKFLOW_STAGES,
  AI_TOOLS,
  ACADEMIC_PROMPTS,
  SAMPLE_RESEARCH_PROJECTS,
  ResearchProjectContext,
  ResearchType,
  PrivacyLevel,
  OutputGoal,
  StageId,
  computeWorkflowRecommendation,
} from "@/lib/ai-research-data";
import { tx, useLanguage, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import AiGovernancePlannerPanel from "@/components/ai-research/AiGovernancePlannerPanel";
import { useAiConfig } from "@/lib/ai-config";
import { getProviderDisplayName } from "@/lib/ai-provider-client";
import AiEngineSwitcher from "@/components/AiEngineSwitcher";
import {
  buildLocalExportFooter,
  downloadTextFile,
  makeReportFilename,
} from "@/lib/export-report";
import {
  AI_STAGE_ZH,
  AI_PROMPT_ZH,
  SAMPLE_PROJECT_ZH,
  getPrivacyAlertZh,
  getActionChecklistZh,
} from "@/lib/i18n/zh-overlays/ai-research-zh";

interface WorkflowMapViewProps {
  languageMode: SupportedLanguage;
  projectContext: ResearchProjectContext;
  onChangeContext: (ctx: ResearchProjectContext) => void;
  onJumpToToolsForStage: (stageId: StageId) => void;
  onJumpToPrompt: (promptId: string) => void;
  onToast: (msg: string) => void;
}

interface AdvisorPlanResult {
  executiveSummary: string;
  actionSteps: string[];
  gapAngles: string[];
  riskWarnings: string[];
  recommendedPromptTips: string[];
  engine: "byok" | "rule-engine";
  providerUsed?: string;
  modelUsed?: string;
}

export default function WorkflowMapView({
  languageMode,
  projectContext,
  onChangeContext,
  onJumpToToolsForStage,
  onJumpToPrompt,
  onToast,
}: WorkflowMapViewProps) {
  const { localizePath } = useLanguage();
  const { config, isByokReady, openSettings, buildAiHeaders } = useAiConfig();
  const isZh = languageMode === "zh";
  const t = (vi: string, en: string, zh: string) => tx(languageMode, { vi, en, zh });
  const [selectedStageId, setSelectedStageId] = useState<StageId>(
    projectContext.stageId
  );
  const [loadingPlan, setLoadingPlan] = useState(false);
  const [planResult, setPlanResult] = useState<AdvisorPlanResult | null>(null);
  const [copiedPlan, setCopiedPlan] = useState(false);

  const instantRec = useMemo(
    () => computeWorkflowRecommendation(projectContext),
    [projectContext]
  );

  const instantTools = useMemo(
    () =>
      instantRec.recommendedToolIds
        .map((id) => AI_TOOLS.find((t) => t.id === id))
        .filter(Boolean),
    [instantRec.recommendedToolIds]
  );

  const instantPrompts = useMemo(
    () =>
      instantRec.recommendedPromptIds
        .map((id) => ACADEMIC_PROMPTS.find((p) => p.id === id))
        .filter(Boolean),
    [instantRec.recommendedPromptIds]
  );

  const activeStage =
    WORKFLOW_STAGES.find((s) => s.id === selectedStageId) ?? WORKFLOW_STAGES[0];
  const stageTools = AI_TOOLS.filter((t) =>
    activeStage.recommendedToolIds.includes(t.id)
  );

  const applySample = (ctx: ResearchProjectContext) => {
    onChangeContext(ctx);
    setSelectedStageId(ctx.stageId);
    setPlanResult(null);
    onToast(
      t(
        "Đã nạp đề tài mẫu — gợi ý cập nhật tức thì",
        "Sample project loaded — recommendations updated instantly",
        "已加载示例研究主题——建议已实时更新",
      ),
    );
  };

  const handleRunDeepAdvisor = async () => {
    const topicToSend = projectContext.topic.trim();
    if (!topicToSend) {
      onToast(
        t(
          "Vui lòng nhập tên đề tài hoặc chọn 1 đề tài mẫu trước",
          "Please enter a research topic or pick a sample project first",
          "请先输入研究主题或选择一个示例研究主题",
        ),
      );
      return;
    }

    if (config.mode === "byok" && !isByokReady) {
      openSettings();
      onToast(
        t(
          "Vui lòng nhập API Key AI của bạn hoặc chuyển sang Thuật toán Website",
          "Please enter your AI API key or switch to Website Algorithm",
          "请先输入您的 AI API Key 或切换为网站内置算法",
        ),
      );
      return;
    }

    setLoadingPlan(true);
    try {
      const res = await fetch("/api/ai-research/advisor", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...buildAiHeaders(),
        },
        body: JSON.stringify({
          mode: "plan",
          topic: topicToSend,
          discipline: projectContext.discipline,
          researchType: projectContext.researchType,
          stageId: projectContext.stageId,
          privacyLevel: projectContext.privacyLevel,
          outputGoal: projectContext.outputGoal,
          language: languageMode,
        }),
      });
      const data = await res.json();
      if (data?.success && data?.result) {
        setPlanResult(data.result);
        onToast(
          t(
            "Đã tạo lộ trình AI cá nhân hóa",
            "Personalized AI research plan ready",
            "个性化 AI 科研规划已生成",
          ),
        );
      } else {
        if (data?.code === "MISSING_KEY" || data?.code === "AUTH_ERROR") {
          openSettings();
        }
        onToast(data?.error || t("Có lỗi xảy ra", "Request failed", "请求失败"));
      }
    } catch {
      onToast(t("Lỗi kết nối máy chủ", "Network error", "网络连接错误"));
    } finally {
      setLoadingPlan(false);
    }
  };

  const buildPlanMarkdown = () => {
    if (!planResult) return "";
    return [
      `# ${t("Lộ trình AI trong Nghiên cứu", "AI Research Plan", "AI 科研规划")}: ${projectContext.topic}`,
      "",
      planResult.executiveSummary,
      "",
      `## ${t("Các bước hành động", "Action Steps", "具体行动步骤")}`,
      ...planResult.actionSteps.map((s, i) => `${i + 1}. ${s}`),
      "",
      `## ${t("Hướng khoảng trống tiềm năng", "Potential Gap Angles", "潜在研究缺口方向")}`,
      ...planResult.gapAngles.map((s) => `- ${s}`),
      "",
      `## ${t("Cảnh báo rủi ro & đạo đức", "Risk & Ethics Warnings", "风险与伦理预警")}`,
      ...planResult.riskWarnings.map((s) => `- ${s}`),
      ...(planResult.recommendedPromptTips.length > 0
        ? [
            "",
            `## ${t("Mẹo tối ưu Prompt", "Recommended Prompt Tips", "Prompt 优化建议")}`,
            ...planResult.recommendedPromptTips.map((s) => `- ${s}`),
          ]
        : []),
      buildLocalExportFooter(languageMode),
    ].join("\n");
  };

  const handleCopyPlan = async () => {
    if (!planResult) return;
    const text = buildPlanMarkdown();
    try {
      await navigator.clipboard.writeText(text);
      setCopiedPlan(true);
      onToast(t("Đã chép lộ trình", "Plan copied to clipboard", "研究规划已复制"));
      setTimeout(() => setCopiedPlan(false), 2000);
    } catch {
      onToast(t("Không thể sao chép", "Copy failed", "复制失败"));
    }
  };

  const handleDownloadPlan = () => {
    if (!planResult) return;
    const ok = downloadTextFile(
      buildPlanMarkdown(),
      makeReportFilename("ai-research-plan", projectContext.topic, "md")
    );
    if (ok) {
      onToast(
        t(
          "Đã tải file báo cáo (.md) về máy — không lưu trên hosting",
          "Report (.md) downloaded locally — not stored on hosting",
          "已下载本地报告 (.md)——不保存在托管服务器"
        )
      );
    }
  };

  const privacyBannerCls =
    instantRec.privacyTone === "rose"
      ? "bg-rose-50/80 dark:bg-rose-950/25 border-rose-200 dark:border-rose-900/50 text-rose-950 dark:text-rose-100"
      : instantRec.privacyTone === "amber"
        ? "bg-amber-50/80 dark:bg-amber-950/25 border-amber-200 dark:border-amber-900/50 text-amber-950 dark:text-amber-100"
        : "bg-emerald-50/80 dark:bg-emerald-950/25 border-emerald-200 dark:border-emerald-900/50 text-emerald-950 dark:text-emerald-100";

  return (
    <div className="space-y-8">
      {/* INTERACTIVE RESEARCH PLANNER */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-cyan-200/90 dark:border-cyan-900/60 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-br from-cyan-50/90 via-white to-teal-50/70 dark:from-cyan-950/35 dark:via-slate-900 dark:to-teal-950/25 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-cyan-700 dark:text-cyan-400">
              <Zap size={13} />
              <span>
                {t(
                  "Trợ lý Hoạch định AI theo Đề tài của bạn",
                  "Interactive AI Research Planner",
                  "交互式 AI 科研规划助手",
                )}
              </span>
            </div>
            <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-cyan-100/80 dark:bg-cyan-950 text-cyan-800 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-800">
              {t("Gợi ý tức thì + Phân tích AI", "Instant Suggestions + AI Advisor", "即时建议 + AI 深度顾问")}
            </span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white flex flex-wrap items-center gap-2">
            <span>
              {t(
                "Nhập đề tài để nhận ngay lộ trình, công cụ & prompt phù hợp",
                "Tell us about your study to get tailored AI guidance",
                "输入您的研究主题，立即获取定制 AI 路线、工具与 Prompt",
              )}
            </span>
            <GlossaryLink slug="large-language-models-in-research" label="LLMs ↗" compact />
            <GlossaryLink slug="reproducible-research-workflow" label="Reproducibility ↗" compact />
          </h2>

          {/* Quick sample pills */}
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mr-1">
              {t("Thử đề tài mẫu:", "Try a sample:", "试试示例主题：")}
            </span>
            {SAMPLE_RESEARCH_PROJECTS.map((sample) => (
              <button
                key={sample.id}
                type="button"
                onClick={() =>
                  applySample(
                    isZh && SAMPLE_PROJECT_ZH[sample.id]
                      ? { ...sample.context, topic: SAMPLE_PROJECT_ZH[sample.id].topic }
                      : sample.context,
                  )
                }
                className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-cyan-500 hover:text-cyan-700 dark:hover:text-cyan-300 transition cursor-pointer"
              >
                {t(
                  sample.labelVi,
                  sample.labelEn,
                  SAMPLE_PROJECT_ZH[sample.id]?.label ?? sample.labelEn,
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Input Form */}
          <div className="lg:col-span-5 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                {t("Tên đề tài / chủ đề nghiên cứu", "Research topic / working title", "研究主题 / 暂定题目")}
              </label>
              <textarea
                rows={2}
                value={projectContext.topic}
                onChange={(e) =>
                  onChangeContext({ ...projectContext, topic: e.target.value })
                }
                placeholder={t(
                  "Ví dụ: Tác động của Greenwashing đến niềm tin thương hiệu của Gen Z...",
                  "e.g., Impact of greenwashing on Gen Z brand trust...",
                  "例如：漂绿行为（Greenwashing）对 Z 世代品牌信任的影响...",
                )}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-200 mb-1">
                  {t("Loại hình nghiên cứu", "Research type", "研究类型")}
                </label>
                <select
                  value={projectContext.researchType}
                  onChange={(e) =>
                    onChangeContext({
                      ...projectContext,
                      researchType: e.target.value as ResearchType,
                    })
                  }
                  className="w-full px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100"
                >
                  <option value="quantitative">
                    {t("Định lượng (SEM/KTL)", "Quantitative (SEM/Econ)", "定量研究（SEM/计量）")}
                  </option>
                  <option value="qualitative">
                    {t("Định tính (Gioia/Case)", "Qualitative (Gioia/Case)", "质性研究（Gioia/案例）")}
                  </option>
                  <option value="mixed">
                    {t("Phương pháp hỗn hợp", "Mixed-Methods", "混合研究方法")}
                  </option>
                  <option value="slr">
                    {t("Tổng quan SLR / PRISMA", "SLR / Scoping (PRISMA)", "系统综述 SLR / PRISMA")}
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-200 mb-1">
                  {t("Giai đoạn hiện tại", "Current stage", "当前研究阶段")}
                </label>
                <select
                  value={projectContext.stageId}
                  onChange={(e) => {
                    const nextStage = e.target.value as StageId;
                    onChangeContext({ ...projectContext, stageId: nextStage });
                    setSelectedStageId(nextStage);
                  }}
                  className="w-full px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100"
                >
                  {WORKFLOW_STAGES.map((st) => (
                    <option key={st.id} value={st.id}>
                      {st.number}. {t(st.shortTitleVi, st.shortTitleEn, AI_STAGE_ZH[st.id].shortTitle)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-200 mb-1">
                  {t("Mức bảo mật dữ liệu", "Data privacy", "数据保密级别")}
                </label>
                <select
                  value={projectContext.privacyLevel}
                  onChange={(e) =>
                    onChangeContext({
                      ...projectContext,
                      privacyLevel: e.target.value as PrivacyLevel,
                    })
                  }
                  className="w-full px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100"
                >
                  <option value="public">
                    {t("Công khai (bài báo/mở)", "Public literature/data", "公开文献/开放数据")}
                  </option>
                  <option value="deidentified">
                    {t("Đã ẩn danh", "De-identified data", "已脱敏数据")}
                  </option>
                  <option value="sensitive">
                    {t("Mật / Chưa ẩn danh", "Confidential / IRB", "涉密 / IRB 隐私数据")}
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-200 mb-1">
                  {t("Mục tiêu công bố", "Target output", "目标发表类型")}
                </label>
                <select
                  value={projectContext.outputGoal}
                  onChange={(e) =>
                    onChangeContext({
                      ...projectContext,
                      outputGoal: e.target.value as OutputGoal,
                    })
                  }
                  className="w-full px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100"
                >
                  <option value="q1">Q1 / Q2 Scopus / WoS</option>
                  <option value="thesis">
                    {t("Luận văn / Luận án", "Master / PhD Thesis", "硕士/博士学位论文")}
                  </option>
                  <option value="conference">
                    {t("Hội thảo khoa học", "Conference Paper", "国际学术会议论文")}
                  </option>
                  <option value="domestic">
                    {t("Tạp chí trong nước", "Domestic (HDGSNN)", "国内期刊 (HDGSNN)")}
                  </option>
                </select>
              </div>
            </div>

            <AiEngineSwitcher languageMode={languageMode} compact />

            <button
              type="button"
              onClick={handleRunDeepAdvisor}
              disabled={loadingPlan}
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-700 hover:to-teal-700 text-white text-sm font-bold shadow-sm transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {loadingPlan ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <Sparkles size={16} />
              )}
              <span>
                {loadingPlan
                  ? t("Đang phân tích đề tài...", "Analyzing topic...", "正在分析研究主题...")
                  : t("Phân tích sâu đề tài này bằng AI", "Analyze Topic with AI Advisor", "使用 AI 顾问深度分析主题")}
              </span>
            </button>
          </div>

          {/* Instant Live Recommendations */}
          <div className="lg:col-span-7 space-y-4">
            <div className={`p-3.5 rounded-xl border text-xs leading-relaxed flex items-start gap-2.5 ${privacyBannerCls}`}>
              <ShieldCheck size={16} className="shrink-0 mt-0.5" />
              <span>
                {t(
                  instantRec.privacyAlertVi,
                  instantRec.privacyAlertEn,
                  getPrivacyAlertZh(projectContext.privacyLevel),
                )}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {/* Recommended Tools */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2.5">
                <div className="text-[11px] font-mono uppercase tracking-wider font-bold text-cyan-700 dark:text-cyan-400 flex items-center gap-1.5">
                  <Wrench size={13} />
                  <span>{t("Công cụ gợi ý tức thì", "Top Matched Tools", "即时匹配推荐工具")}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {instantTools.map(
                    (tool) =>
                      tool && (
                        <button
                          key={tool.id}
                          type="button"
                          onClick={() => onJumpToToolsForStage(projectContext.stageId)}
                          className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-cyan-500 transition cursor-pointer"
                        >
                          {tool.name}
                        </button>
                      )
                  )}
                </div>
              </div>

              {/* Recommended Prompts */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2.5">
                <div className="text-[11px] font-mono uppercase tracking-wider font-bold text-teal-700 dark:text-teal-400 flex items-center gap-1.5">
                  <Terminal size={13} />
                  <span>{t("Prompt nên dùng ngay", "Next Best Prompts", "推荐立即使用的 Prompt")}</span>
                </div>
                <div className="space-y-1.5">
                  {instantPrompts.map(
                    (p) =>
                      p && (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => onJumpToPrompt(p.id)}
                          className="w-full text-left px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-teal-500 flex items-center justify-between gap-2 transition cursor-pointer"
                        >
                          <span className="truncate">
                            {t(
                              p.titleVi,
                              p.titleEn,
                              AI_PROMPT_ZH[p.id]?.title ?? p.titleEn,
                            )}
                          </span>
                          <ArrowRight size={12} className="shrink-0 text-teal-600" />
                        </button>
                      )
                  )}
                </div>
              </div>
            </div>

            {/* Instant 4-Step Checklist */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="text-[11px] font-mono uppercase tracking-wider font-bold text-slate-600 dark:text-slate-400">
                {t(
                  "Lộ trình 4 bước đề xuất ngay",
                  "Recommended 4-Step Action Checklist",
                  "推荐 4 步行动清单",
                )}
              </div>
              <ol className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                {(isZh
                  ? getActionChecklistZh(
                      projectContext.researchType,
                      projectContext.outputGoal,
                    )
                  : languageMode === "en"
                    ? instantRec.actionChecklistEn
                    : instantRec.actionChecklistVi
                ).map((step, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="w-4 h-4 rounded-full bg-cyan-100 dark:bg-cyan-950 text-cyan-700 dark:text-cyan-300 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        {/* Deep Advisor Result Panel */}
        {planResult && (
          <div className="border-t border-cyan-200 dark:border-cyan-900/60 bg-cyan-50/50 dark:bg-cyan-950/20 p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-600 text-white uppercase">
                  {planResult.engine === "byok"
                    ? `${getProviderDisplayName(planResult.providerUsed)} · ${planResult.modelUsed || "live"}`
                    : t("Thuật toán Website", "Website Algorithm", "网站内置算法")}
                </span>
                <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                  {t("Phân tích Cá nhân hóa cho Đề tài", "Tailored Research Analysis", "定制化研究主题分析")}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownloadPlan}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-semibold cursor-pointer shadow-2xs"
                >
                  <Download size={13} />
                  <span>
                    {t("Tải file (.md)", "Download (.md)", "下载报告 (.md)")}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyPlan}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-cyan-500 cursor-pointer"
                >
                  {copiedPlan ? <Check size={13} /> : <Copy size={13} />}
                  <span>
                    {copiedPlan
                      ? t("Đã chép", "Copied", "已复制")
                      : t("Chép lộ trình", "Copy Plan", "复制研究规划")}
                  </span>
                </button>
              </div>
            </div>

            <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              {planResult.executiveSummary}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="font-bold text-cyan-700 dark:text-cyan-400">
                  {t("Các bước hành động cụ thể", "Suggested Action Steps", "具体行动步骤")}
                </div>
                <ul className="space-y-1.5 text-slate-700 dark:text-slate-300 leading-relaxed">
                  {planResult.actionSteps.map((s, i) => (
                    <li key={i}>• {s}</li>
                  ))}
                </ul>
              </div>
              <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="font-bold text-emerald-700 dark:text-emerald-400">
                  {t("Hướng khoảng trống khả thi", "Credible Gap Angles", "可行研究缺口切入点")}
                </div>
                <ul className="space-y-1.5 text-slate-700 dark:text-slate-300 leading-relaxed">
                  {planResult.gapAngles.map((s, i) => (
                    <li key={i}>• {s}</li>
                  ))}
                </ul>
              </div>
              <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="font-bold text-rose-700 dark:text-rose-400">
                  {t("Cảnh báo rủi ro & đạo đức", "Risk & Ethics Warnings", "风险与伦理预警")}
                </div>
                <ul className="space-y-1.5 text-slate-700 dark:text-slate-300 leading-relaxed">
                  {planResult.riskWarnings.map((s, i) => (
                    <li key={i}>• {s}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* INTERACTIVE AI GOVERNANCE, DELEGATION MATRIX & SPRINT GANTT */}
      <AiGovernancePlannerPanel
        languageMode={languageMode}
        projectContext={projectContext}
        onSelectStage={(stageId) => setSelectedStageId(stageId)}
        onToast={onToast}
      />

      {/* Stage Selector Grid */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            {t(
              "Tra cứu Đèn giao thông theo 6 Giai đoạn Nghiên cứu",
              "6-Stage Academic Traffic-Light Reference",
              "6 阶段学术研究红黄绿灯指南",
            )}
          </h3>
          <div className="flex flex-wrap gap-2 text-[11px] font-semibold">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              {t("Nên dùng", "Recommended", "推荐使用")}
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              {t("Cần kiểm chứng", "Verify (HITL)", "须人工核验 (HITL)")}
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
              {t("Cấm", "Prohibited", "禁止使用")}
            </span>
          </div>
        </div>

        <div
          role="tablist"
          aria-label={t("Các giai đoạn nghiên cứu", "Research stages", "研究阶段")}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5"
        >
          {WORKFLOW_STAGES.map((stage) => {
            const isActive = stage.id === selectedStageId;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedStageId(stage.id)}
                className={`text-left p-3.5 rounded-xl border transition cursor-pointer ${
                  isActive
                    ? "bg-cyan-600 text-white border-cyan-600 shadow-md shadow-cyan-900/15"
                    : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-cyan-400"
                }`}
              >
                <div
                  className={`text-[10px] font-mono font-bold tracking-wider mb-1 ${
                    isActive ? "text-cyan-100" : "text-cyan-600 dark:text-cyan-400"
                  }`}
                >
                  {t(`BƯỚC ${stage.number}`, `STAGE ${stage.number}`, `阶段 ${stage.number}`)}
                </div>
                <div className="text-xs font-bold leading-snug">
                  {t(stage.shortTitleVi, stage.shortTitleEn, AI_STAGE_ZH[stage.id].shortTitle)}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Stage Detail Card */}
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60">
            <h4 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-1">
              {activeStage.number}.{" "}
              {t(activeStage.titleVi, activeStage.titleEn, AI_STAGE_ZH[activeStage.id].title)}
            </h4>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-4xl">
              {t(activeStage.summaryVi, activeStage.summaryEn, AI_STAGE_ZH[activeStage.id].summary)}
            </p>
          </div>

          <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="rounded-xl p-5 bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200/80 dark:border-emerald-900/50 space-y-3">
              <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-bold text-sm">
                <CheckCircle2 size={18} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>{t("Xanh · Nên sử dụng", "Green · Recommended Uses", "绿灯 · 推荐使用")}</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-emerald-950 dark:text-emerald-100 leading-relaxed">
                {(isZh ? AI_STAGE_ZH[activeStage.id].greenTasks : languageMode === "en" ? activeStage.greenTasksEn : activeStage.greenTasksVi).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl p-5 bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900/50 space-y-3">
              <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300 font-bold text-sm">
                <AlertTriangle size={18} className="text-amber-600 dark:text-amber-400 shrink-0" />
                <span>{t("Vàng · Cần kiểm chứng chặt", "Amber · Verify (HITL)", "黄灯 · 须人工核验 (HITL)")}</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-amber-950 dark:text-amber-100 leading-relaxed">
                {(isZh ? AI_STAGE_ZH[activeStage.id].amberTasks : languageMode === "en" ? activeStage.amberTasksEn : activeStage.amberTasksVi).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl p-5 bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200/80 dark:border-rose-900/50 space-y-3">
              <div className="flex items-center gap-2 text-rose-800 dark:text-rose-300 font-bold text-sm">
                <Ban size={18} className="text-rose-600 dark:text-rose-400 shrink-0" />
                <span>{t("Đỏ · Cấm / Rủi ro rút bài", "Red · Prohibited", "红灯 · 严禁使用")}</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-rose-950 dark:text-rose-100 leading-relaxed">
                {(isZh ? AI_STAGE_ZH[activeStage.id].redTasks : languageMode === "en" ? activeStage.redTasksEn : activeStage.redTasksVi).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-mono uppercase font-bold text-slate-500 flex items-center gap-1 mr-1">
                <Wrench size={12} className="text-cyan-600" />
                {t("Công cụ:", "Tools:", "推荐工具：")}
              </span>
              {stageTools.map((tool) => (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => onJumpToToolsForStage(activeStage.id)}
                  className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-cyan-500 transition cursor-pointer"
                >
                  {tool.name}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-mono uppercase font-bold text-slate-500 flex items-center gap-1 mr-1">
                <Compass size={12} className="text-teal-600" />
                {t("Liên kết:", "Links:", "关联模块：")}
              </span>
              {activeStage.ecosystemLinks.map((link, idx) => (
                <Link
                  key={link.href}
                  href={localizePath(link.href)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-cyan-50 dark:bg-cyan-950/60 text-cyan-800 dark:text-cyan-200 border border-cyan-200 dark:border-cyan-800 hover:bg-cyan-100 transition"
                >
                  <span>
                    {t(
                      link.labelVi,
                      link.labelEn,
                      AI_STAGE_ZH[activeStage.id].ecosystemLinks[idx] ?? link.labelEn,
                    )}
                  </span>
                  <ArrowRight size={11} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

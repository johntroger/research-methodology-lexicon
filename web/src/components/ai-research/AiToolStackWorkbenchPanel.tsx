"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Sliders,
  Plus,
  Check,
  Trash2,
  ArrowRight,
  Download,
  ShieldAlert,
  CheckCircle2,
  DollarSign,
} from "lucide-react";
import { tx, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import { WORKFLOW_STAGES } from "@/lib/ai-research-data";
import { AI_STAGE_ZH } from "@/lib/i18n/zh-overlays/ai-research-zh";
import {
  DEFAULT_TOOL_MCDA_WEIGHTS,
  scoreAllToolsMcda,
  analyzePersonalStack,
  buildToolStackProtocolMarkdown,
  type ToolMcdaWeights,
} from "@/lib/ai-tools-mcda-engine";
import { downloadTextFile, makeReportFilename } from "@/lib/export-report";

interface AiToolStackWorkbenchPanelProps {
  languageMode: SupportedLanguage;
  onHandoffToDisclosure: (toolIds: string[]) => void;
}

const STORAGE_STACK_KEY = "rv_ai_personal_tool_stack_v1";

export default function AiToolStackWorkbenchPanel({
  languageMode,
  onHandoffToDisclosure,
}: AiToolStackWorkbenchPanelProps) {
  const [weights, setWeights] = useState<ToolMcdaWeights>(DEFAULT_TOOL_MCDA_WEIGHTS);
  const [selectedIds, setSelectedIds] = useState<string[]>([
    "elicit",
    "notebooklm",
    "zotero",
  ]);

  const t = (vi: string, en: string, zh: string) =>
    tx(languageMode, { vi, en, zh });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_STACK_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) setSelectedIds(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  const persistStack = (next: string[]) => {
    setSelectedIds(next);
    try {
      localStorage.setItem(STORAGE_STACK_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const toggleTool = (id: string) => {
    const next = selectedIds.includes(id)
      ? selectedIds.filter((x) => x !== id)
      : [...selectedIds, id];
    persistStack(next);
  };

  const patchWeights = (next: Partial<ToolMcdaWeights>) =>
    setWeights((prev) => ({ ...prev, ...next }));

  const scoredAll = useMemo(() => scoreAllToolsMcda(weights), [weights]);
  const stackReport = useMemo(
    () => analyzePersonalStack(selectedIds, scoredAll),
    [selectedIds, scoredAll]
  );

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 border border-indigo-200/90 dark:border-indigo-900/60 shadow-sm overflow-hidden">
      <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-indigo-50/90 via-white to-cyan-50/70 dark:from-indigo-950/30 dark:via-slate-900 dark:to-cyan-950/20 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-indigo-700 dark:text-indigo-400">
            <Sliders size={13} />
            <span>
              {t(
                "THUẬT TOÁN XẾP HẠNG ĐA TIÊU CHÍ (MCDA) & XƯỞNG LẮP RÁP BỘ CÔNG CỤ CÁ NHÂN",
                "MCDA WEIGHTED TOOL RANKER & PERSONAL AI STACK ARCHITECT",
                "多准则加权排序引擎 (MCDA) 与个人 AI 工具栈构建台"
              )}
            </span>
          </div>
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5 flex flex-wrap items-center gap-2">
            <span>
              {t(
                "Kéo 4 trọng số ưu tiên để chấm điểm 16 công cụ AI & kiểm tra độ phủ 6 giai đoạn",
                "Adjust 4 preference weights to rank all 16 tools & audit your 6-stage stack coverage",
                "拖动 4 项优先级权重为 16 款 AI 工具动态评分，并审计 6 阶段覆盖缺口"
              )}
            </span>
            <GlossaryLink slug="multi-criteria-decision-analysis-mcda" label="MCDA ↗" compact />
            <GlossaryLink slug="zero-data-retention-zdr" label="ZDR ↗" compact />
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            disabled={stackReport.selectedTools.length === 0}
            onClick={() =>
              downloadTextFile(
                buildToolStackProtocolMarkdown(stackReport, weights, languageMode),
                makeReportFilename("ai-tool-stack-mcda", "protocol", "md")
              )
            }
            className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 disabled:opacity-50 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
          >
            <Download size={12} />
            <span>{t("Xuất Stack (.md)", "Export Stack (.md)", "导出方案 (.md)")}</span>
          </button>
          <button
            type="button"
            disabled={selectedIds.length === 0}
            onClick={() => onHandoffToDisclosure(selectedIds)}
            className="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>{t("Đưa sang Khai báo AI", "Send to AI Disclosure", "导入至 AI 披露")}</span>
            <ArrowRight size={12} />
          </button>
        </div>
      </div>

      <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start text-xs">
        {/* LEFT (5 cols): 4 MCDA Sliders + Hard Constraints */}
        <div className="lg:col-span-5 space-y-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
          <div className="font-mono uppercase text-[11px] font-bold text-slate-500">
            {t("1. Trọng số MCDA của bạn (1–10)", "1. Your MCDA Priority Weights (1–10)", "1. 设置 MCDA 准则权重 (1–10)")}
          </div>

          {[
            {
              key: "citation" as const,
              label: t("Độ chính xác trích dẫn (DOI/RAG)", "Citation Grounding (DOI/RAG)", "引文真实性与 RAG 溯源"),
              val: weights.citation,
            },
            {
              key: "privacy" as const,
              label: t("Bảo mật dữ liệu & An toàn IRB", "IRB / Zero-Data-Retention Privacy", "数据隐私与 IRB 安全性"),
              val: weights.privacy,
            },
            {
              key: "cost" as const,
              label: t("Tối ưu Chi phí / Miễn phí", "Cost Efficiency / Free Tier", "成本效益 / 免费额度"),
              val: weights.cost,
            },
            {
              key: "coverage" as const,
              label: t("Độ phủ nhiều giai đoạn nghiên cứu", "Multi-Stage Workflow Coverage", "多阶段科研流程覆盖度"),
              val: weights.coverage,
            },
          ].map((w) => (
            <div key={w.key}>
              <div className="flex justify-between font-bold mb-1">
                <span>{w.label}</span>
                <span className="font-mono text-indigo-700 dark:text-indigo-400">{w.val}/10</span>
              </div>
              <input
                type="range"
                min={1}
                max={10}
                value={w.val}
                onChange={(e) => patchWeights({ [w.key]: Number(e.target.value) })}
                className="w-full accent-indigo-600"
              />
            </div>
          ))}

          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <label className="flex items-center gap-2 cursor-pointer font-semibold text-slate-700 dark:text-slate-200">
              <input
                type="checkbox"
                checked={weights.requireDoiGrounded}
                onChange={(e) => patchWeights({ requireDoiGrounded: e.target.checked })}
                className="accent-indigo-600"
              />
              <span>
                {t("Ràng buộc cứng: Chỉ hiện công cụ gắn DOI thật", "Hard Constraint: DOI-grounded tools only", "硬性约束：仅显示真实 DOI 溯源工具")}
              </span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer font-semibold text-slate-700 dark:text-slate-200">
              <input
                type="checkbox"
                checked={weights.requireIrbSafe}
                onChange={(e) => patchWeights({ requireIrbSafe: e.target.checked })}
                className="accent-indigo-600"
              />
              <span>
                {t("Ràng buộc cứng: Chỉ hiện công cụ an toàn IRB / không huấn luyện lại", "Hard Constraint: IRB-safer / non-training tools only", "硬性约束：仅显示 IRB 友好 / 不用于训练的工具")}
              </span>
            </label>
          </div>
        </div>

        {/* RIGHT (7 cols): Top 5 Ranked Tools + Personal Stack Coverage Audit */}
        <div className="lg:col-span-7 space-y-4">
          {/* Top 5 Ranked by MCDA */}
          <div className="space-y-2">
            <div className="font-mono uppercase text-[11px] font-bold text-slate-500">
              {t(
                `2. Top công cụ đạt điểm MCDA cao nhất (${scoredAll.length} công cụ đạt chuẩn)`,
                `2. Top MCDA-Ranked Tools (${scoredAll.length} matching constraints)`,
                `2. MCDA 综合得分最高工具（共 ${scoredAll.length} 款符合约束）`
              )}
            </div>
            <div className="space-y-2">
              {scoredAll.slice(0, 5).map((item, idx) => {
                const picked = selectedIds.includes(item.tool.id);
                return (
                  <div
                    key={item.tool.id}
                    className={`p-3 rounded-xl border flex flex-wrap items-center justify-between gap-2 ${
                      picked
                        ? "bg-indigo-50/70 dark:bg-indigo-950/30 border-indigo-300 dark:border-indigo-700"
                        : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800"
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-900 text-white">
                          #{idx + 1}
                        </span>
                        <span className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm">
                          {item.tool.name}
                        </span>
                        <span className="font-mono text-xs font-bold text-indigo-700 dark:text-indigo-300">
                          {item.totalScore}/100
                        </span>
                      </div>
                      <div className="text-[10px] font-mono text-slate-500 mt-1 flex flex-wrap gap-2">
                        <span>DOI/RAG: {item.citationScore}</span>
                        <span>IRB: {item.privacyScore}</span>
                        <span>Cost: {item.costScore}</span>
                        <span>Stages: {item.tool.stageIds.length}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleTool(item.tool.id)}
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer transition ${
                        picked
                          ? "bg-indigo-600 text-white"
                          : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-indigo-500"
                      }`}
                    >
                      {picked ? <Check size={12} /> : <Plus size={12} />}
                      <span>{picked ? t("Trong Stack", "In Stack", "已加入") : t("Thêm vào Stack", "Add to Stack", "加入工具栈")}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Personal Stack 6-Stage Coverage & Budget Audit */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span>
                  {t(
                    `3. Bộ công cụ của tôi (${stackReport.selectedTools.length} công cụ · Phủ ${stackReport.coveragePct}% quy trình)`,
                    `3. My AI Stack (${stackReport.selectedTools.length} tools · ${stackReport.coveragePct}% stage coverage)`,
                    `3. 我的 AI 工具栈（${stackReport.selectedTools.length} 款 · 覆盖 ${stackReport.coveragePct}% 阶段）`
                  )}
                </span>
              </div>
              <div className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-emerald-700 dark:text-emerald-400">
                <DollarSign size={12} />
                <span>~${stackReport.estimatedMonthlyProUsd}/mo (Pro)</span>
              </div>
            </div>

            {stackReport.selectedTools.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {stackReport.selectedTools.map((s) => (
                  <span
                    key={s.tool.id}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-800 text-[11px] font-semibold"
                  >
                    <span>{s.tool.name}</span>
                    <button
                      type="button"
                      onClick={() => toggleTool(s.tool.id)}
                      aria-label={`Remove ${s.tool.name}`}
                      className="text-slate-400 hover:text-rose-600 cursor-pointer"
                    >
                      <Trash2 size={11} />
                    </button>
                  </span>
                ))}
              </div>
            )}

            {/* 6-Stage Coverage Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {WORKFLOW_STAGES.map((st) => {
                const covered = stackReport.coveredStages.includes(st.id);
                return (
                  <div
                    key={st.id}
                    className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-semibold flex items-center gap-1.5 ${
                      covered
                        ? "bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200"
                        : "bg-white dark:bg-slate-900 border-dashed border-slate-300 dark:border-slate-700 text-slate-400"
                    }`}
                  >
                    <CheckCircle2 size={12} className={covered ? "text-emerald-600 shrink-0" : "opacity-30 shrink-0"} />
                    <span className="truncate">
                      {st.number}. {t(st.shortTitleVi, st.shortTitleEn, AI_STAGE_ZH[st.id].shortTitle)}
                    </span>
                  </div>
                );
              })}
            </div>

            {stackReport.unverifiedCitationTools.length > 0 && (
              <div className="p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-[11px] text-amber-900 dark:text-amber-200 flex items-start gap-2">
                <ShieldAlert size={14} className="text-amber-600 shrink-0 mt-0.5" />
                <span>
                  {t(
                    `Lưu ý kiểm chứng DOI: ${stackReport.unverifiedCitationTools.join(", ")} không gắn DOI tự động — hãy luôn chạy đối chiếu qua Crossref/OpenAlex tại mục Kiểm tra & Cẩm nang.`,
                    `Citation Gate: ${stackReport.unverifiedCitationTools.join(", ")} require manual DOI verification via Crossref/OpenAlex in the Auditor tab.`,
                    `引文核验提醒：${stackReport.unverifiedCitationTools.join("、")} 不自动核验 DOI，请务必在“核查与指南”中通过 Crossref/OpenAlex 复核。`
                  )}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

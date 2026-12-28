"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Sliders,
  ShieldCheck,
  AlertTriangle,
  Clock,
  Download,
  Copy,
  Check,
  ArrowRight,
  CheckSquare,
  Square,
  Sparkles,
} from "lucide-react";
import { tx, useLanguage, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import {
  WORKFLOW_STAGES,
  type ResearchProjectContext,
  type StageId,
} from "@/lib/ai-research-data";
import { AI_STAGE_ZH } from "@/lib/i18n/zh-overlays/ai-research-zh";
import {
  DEFAULT_DELEGATION_MAP,
  analyzeTopicSignals,
  simulateGovernancePlan,
  buildGovernanceBlueprintMarkdown,
  type DelegationLevel,
  type DelegationMap,
} from "@/lib/ai-planner-engine";
import { downloadTextFile, makeReportFilename } from "@/lib/export-report";

interface AiGovernancePlannerPanelProps {
  languageMode: SupportedLanguage;
  projectContext: ResearchProjectContext;
  onSelectStage?: (stageId: StageId) => void;
  onToast?: (msg: string) => void;
}

const STORAGE_PLANNER_KEY = "rv_ai_governance_planner_v1";

export default function AiGovernancePlannerPanel({
  languageMode,
  projectContext,
  onSelectStage,
  onToast,
}: AiGovernancePlannerPanelProps) {
  const { localizePath } = useLanguage();
  const [totalWeeks, setTotalWeeks] = useState<number>(16);
  const [delegationMap, setDelegationMap] = useState<DelegationMap>(
    DEFAULT_DELEGATION_MAP
  );
  const [checkedStages, setCheckedStages] = useState<StageId[]>([]);
  const [copied, setCopied] = useState(false);

  const t = (vi: string, en: string, zh: string) =>
    tx(languageMode, { vi, en, zh });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_PLANNER_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (typeof parsed.totalWeeks === "number") setTotalWeeks(parsed.totalWeeks);
        if (parsed.delegationMap) {
          setDelegationMap({ ...DEFAULT_DELEGATION_MAP, ...parsed.delegationMap });
        }
        if (Array.isArray(parsed.checkedStages)) setCheckedStages(parsed.checkedStages);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const persist = (
    nextWeeks: number,
    nextMap: DelegationMap,
    nextChecked: StageId[]
  ) => {
    try {
      localStorage.setItem(
        STORAGE_PLANNER_KEY,
        JSON.stringify({
          totalWeeks: nextWeeks,
          delegationMap: nextMap,
          checkedStages: nextChecked,
        })
      );
    } catch {
      // ignore
    }
  };

  const signals = useMemo(
    () => analyzeTopicSignals(projectContext),
    [projectContext]
  );

  const sim = useMemo(
    () => simulateGovernancePlan(projectContext, totalWeeks, delegationMap),
    [projectContext, totalWeeks, delegationMap]
  );

  const handleSetDelegation = (stageId: StageId, level: DelegationLevel) => {
    const nextMap = { ...delegationMap, [stageId]: level };
    setDelegationMap(nextMap);
    persist(totalWeeks, nextMap, checkedStages);
  };

  const handleToggleChecked = (stageId: StageId) => {
    const next = checkedStages.includes(stageId)
      ? checkedStages.filter((id) => id !== stageId)
      : [...checkedStages, stageId];
    setCheckedStages(next);
    persist(totalWeeks, delegationMap, next);
  };

  const handleExportMd = () => {
    const md = buildGovernanceBlueprintMarkdown(
      projectContext,
      sim,
      signals,
      checkedStages,
      languageMode
    );
    downloadTextFile(
      md,
      makeReportFilename("ai-governance-blueprint", projectContext.topic || "study", "md")
    );
    onToast?.(
      t(
        "Đã xuất Hồ sơ Quản trị & Tiến độ AI (.md)!",
        "Exported AI Governance & Sprint Blueprint (.md)!",
        "已导出 AI 治理与科研排期蓝图 (.md)！"
      )
    );
  };

  const handleCopyMd = async () => {
    const md = buildGovernanceBlueprintMarkdown(
      projectContext,
      sim,
      signals,
      checkedStages,
      languageMode
    );
    try {
      await navigator.clipboard.writeText(md);
      setCopied(true);
      onToast?.(t("Đã chép bản thiết kế Quản trị AI", "Copied AI Governance Blueprint", "已复制 AI 治理蓝图"));
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  const completionPct = Math.round((checkedStages.length / WORKFLOW_STAGES.length) * 100);

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 border border-teal-200/90 dark:border-teal-900/60 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-teal-50/90 via-white to-cyan-50/70 dark:from-teal-950/30 dark:via-slate-900 dark:to-cyan-950/20 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-teal-700 dark:text-teal-400">
            <Sliders size={13} />
            <span>
              {t(
                "MÔ PHỎNG PHÂN QUYỀN AI ↔ CON NGƯỜI · GANTT TIMELINE & ĐIỂM LIÊM CHÍNH Q1",
                "INTERACTIVE AI DELEGATION MATRIX · SPRINT GANTT & Q1 INTEGRITY SIMULATOR",
                "人机分工矩阵 · 科研甘特排期与 Q1 学术诚信评分模拟器"
              )}
            </span>
          </div>
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5 flex flex-wrap items-center gap-2">
            <span>
              {t(
                "Thiết kế Phân quyền AI cho 6 Giai đoạn, Ước lượng Giờ Tiết kiệm & Theo dõi Cổng Kiểm chứng",
                "Configure AI Delegation Across 6 Stages, Estimate Time Saved & Track Verification Gates",
                "配置 6 阶段 AI 协作分工，测算节省工时并追踪强制核验关口"
              )}
            </span>
            <GlossaryLink slug="ai-governance-research" label="AI Governance ↗" compact />
            <GlossaryLink slug="human-in-the-loop-ai" label="HITL ↗" compact />
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleCopyMd}
            className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
          >
            {copied ? <Check size={12} /> : <Copy size={12} />}
            <span>{copied ? t("Đã chép", "Copied", "已复制") : t("Chép (.md)", "Copy (.md)", "复制 (.md)")}</span>
          </button>
          <button
            type="button"
            onClick={handleExportMd}
            className="px-3.5 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Download size={12} />
            <span>{t("Xuất Hồ sơ Quản trị AI (.md)", "Export Governance Blueprint (.md)", "导出 AI 治理蓝图 (.md)")}</span>
          </button>
        </div>
      </div>

      <div className="p-5 sm:p-6 space-y-6">
        {/* 1. Live Topic Signal Bar + 4-Axis AI Readiness */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* 4-Axis Readiness Gauges */}
          <div className="lg:col-span-7 p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="text-[11px] font-mono uppercase font-bold text-slate-500 flex items-center justify-between">
              <span>{t("1. Chẩn đoán Sẵn sàng & Rủi ro 4 trục (Theo đề tài của bạn)", "1. 4-Axis AI Readiness & Risk Profile", "1. 课题 4 维 AI 适配度与风险画像")}</span>
              <span className="text-teal-700 dark:text-teal-400">Live NLP</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
              {[
                {
                  label: t("Tiềm năng AI", "Automation", "AI 提效潜力"),
                  val: signals.automationPotential,
                  bar: "bg-cyan-600",
                },
                {
                  label: t("Rủi ro Ảo giác", "Hallucination", "幻觉风险"),
                  val: signals.hallucinationRisk,
                  bar: signals.hallucinationRisk >= 75 ? "bg-rose-500" : "bg-amber-500",
                },
                {
                  label: t("Nhạy cảm IRB", "IRB Privacy", "IRB 隐私敏感度"),
                  val: signals.privacySensitivity,
                  bar: signals.privacySensitivity >= 70 ? "bg-rose-500" : "bg-emerald-500",
                },
                {
                  label: t("Tải Kiểm chứng", "Audit Load", "人工核验负荷"),
                  val: signals.verificationLoad,
                  bar: "bg-indigo-600",
                },
              ].map((m) => (
                <div
                  key={m.label}
                  className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                >
                  <div className="text-[10px] font-semibold text-slate-500 truncate">
                    {m.label}
                  </div>
                  <div className="font-mono text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                    {m.val}%
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 mt-1 overflow-hidden">
                    <div className={`h-full ${m.bar}`} style={{ width: `${m.val}%` }} />
                  </div>
                </div>
              ))}
            </div>

            {signals.irbAutoAlert && (
              <div className="p-2.5 rounded-lg bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 text-[11px] text-rose-900 dark:text-rose-200 flex items-start gap-2">
                <AlertTriangle size={14} className="text-rose-600 shrink-0 mt-0.5" />
                <span>
                  {t(
                    `Phát hiện tín hiệu dữ liệu nhạy cảm IRB (${signals.irbTriggerKeywords.join(", ") || "Chế độ Mật"}). Bắt buộc chạy Ẩn danh PII cục bộ trước khi đưa dữ liệu vào bất kỳ LLM nào!`,
                    `IRB sensitivity signal detected (${signals.irbTriggerKeywords.join(", ") || "Confidential Mode"}). Run local PII redaction before prompting any cloud LLM!`,
                    `检测到 IRB 隐私敏感信号（${signals.irbTriggerKeywords.join("、") || "涉密级别"}）。在调用任何云端 LLM 前必须先完成本地 PII 脱敏！`
                  )}
                </span>
              </div>
            )}
          </div>

          {/* Smart Cross-Ecosystem Links + KPI Summary */}
          <div className="lg:col-span-5 p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-[10px] font-mono uppercase text-slate-500">
                  {t("Liêm chính Q1", "Q1 Integrity", "Q1 诚信分")}
                </div>
                <div
                  className={`font-serif text-xl font-bold ${
                    sim.integrityScore >= 85
                      ? "text-emerald-700 dark:text-emerald-400"
                      : sim.integrityScore >= 65
                        ? "text-amber-700 dark:text-amber-400"
                        : "text-rose-700 dark:text-rose-400"
                  }`}
                >
                  {sim.integrityScore} ({sim.integrityGrade})
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-[10px] font-mono uppercase text-slate-500">
                  {t("Tiết kiệm", "Time Saved", "节省工时")}
                </div>
                <div className="font-serif text-xl font-bold text-teal-700 dark:text-teal-400">
                  −{sim.timeSavedPct}%
                </div>
                <div className="text-[9px] font-mono text-slate-400">
                  {sim.totalSavedHours}h
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-[10px] font-mono uppercase text-slate-500">
                  {t("Tiến độ cổng", "Gates Done", "核验进度")}
                </div>
                <div className="font-serif text-xl font-bold text-slate-900 dark:text-white">
                  {completionPct}%
                </div>
                <div className="text-[9px] font-mono text-slate-400">
                  {checkedStages.length}/6
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="text-[10px] font-mono uppercase font-bold text-slate-500 flex items-center gap-1">
                <Sparkles size={11} className="text-teal-600" />
                <span>{t("Phòng Lab đề xuất khớp đề tài:", "Auto-Matched Labs for This Topic:", "匹配本课题的实训模块：")}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[...signals.detectedMethodCues, ...signals.smartNextLinks]
                  .slice(0, 4)
                  .map((lnk) => (
                    <Link
                      key={lnk.href}
                      href={localizePath(lnk.href)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white dark:bg-slate-900 border border-teal-200 dark:border-teal-800 text-teal-800 dark:text-teal-200 hover:bg-teal-600 hover:text-white transition"
                    >
                      <span>{t(lnk.labelVi, lnk.labelEn, lnk.labelZh)}</span>
                      <ArrowRight size={10} />
                    </Link>
                  ))}
              </div>
            </div>
          </div>
        </div>

        {/* 2. Project Horizon Slider & Stacked Gantt Bar */}
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-bold text-slate-800 dark:text-slate-100 inline-flex items-center gap-1.5">
              <Clock size={14} className="text-teal-600" />
              <span>
                {t(
                  "2. Quỹ thời gian dự án & Lộ trình Gantt 6 giai đoạn:",
                  "2. Project Horizon & 6-Stage Sprint Timeline:",
                  "2. 项目周期与 6 阶段甘特排期："
                )}
              </span>
            </span>
            <span className="font-mono font-bold text-teal-700 dark:text-teal-400">
              {totalWeeks} {t("tuần", "weeks", "周")} ({sim.totalTraditionalHours}h → {sim.totalAiHours}h)
            </span>
          </div>
          <input
            type="range"
            min={4}
            max={52}
            step={2}
            value={totalWeeks}
            onChange={(e) => {
              const w = Number(e.target.value);
              setTotalWeeks(w);
              persist(w, delegationMap, checkedStages);
            }}
            className="w-full accent-teal-600"
          />

          {/* Visual Stacked Gantt Bar */}
          <div className="flex w-full h-8 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700">
            {sim.sprints.map((s) => {
              const widthPct = Math.max(8, (s.durationWeeks / sim.totalWeeks) * 100);
              const bg =
                s.riskFlag === "high-risk"
                  ? "bg-rose-500 text-white"
                  : s.riskFlag === "caution"
                    ? "bg-amber-500 text-white"
                    : s.delegation === "human-only"
                      ? "bg-slate-700 text-white"
                      : "bg-teal-600 text-white";
              return (
                <button
                  key={s.stageId}
                  type="button"
                  onClick={() => onSelectStage?.(s.stageId)}
                  style={{ width: `${widthPct}%` }}
                  title={`Stage ${s.number}: W${s.startWeek}–W${s.endWeek} (${s.aiAssistedHours}h)`}
                  className={`${bg} border-r border-white/25 text-[10px] font-mono font-bold flex items-center justify-center truncate px-1 hover:brightness-110 transition cursor-pointer`}
                >
                  {s.number} · W{s.startWeek}–{s.endWeek}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Interactive 6-Stage AI Delegation Matrix & Verification Gates */}
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-[10px] font-mono uppercase text-slate-500">
              <tr>
                <th className="p-3">{t("Giai đoạn & Tuần", "Stage & Weeks", "阶段与周次")}</th>
                <th className="p-3">{t("Phân quyền AI ↔ Người", "AI Delegation Mode", "AI 协作分工模式")}</th>
                <th className="p-3">{t("Giờ công", "Effort", "工时")}</th>
                <th className="p-3">{t("Cổng kiểm chứng Q1 bắt buộc (Tick khi xong)", "Mandatory Q1 Verification Gate (Check when done)", "强制 Q1 核验关口（完成后勾选）")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {sim.sprints.map((s) => {
                const stageMeta = WORKFLOW_STAGES.find((st) => st.id === s.stageId)!;
                const isDone = checkedStages.includes(s.stageId);
                return (
                  <tr
                    key={s.stageId}
                    className={
                      s.riskFlag === "high-risk"
                        ? "bg-rose-50/50 dark:bg-rose-950/20"
                        : isDone
                          ? "bg-emerald-50/40 dark:bg-emerald-950/15"
                          : "bg-white dark:bg-slate-900"
                    }
                  >
                    <td className="p-3 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onSelectStage?.(s.stageId)}
                        className="text-left hover:underline cursor-pointer"
                      >
                        <div className="font-bold text-slate-900 dark:text-white">
                          {s.number}. {t(stageMeta.shortTitleVi, stageMeta.shortTitleEn, AI_STAGE_ZH[s.stageId].shortTitle)}
                        </div>
                        <div className="text-[10px] font-mono text-slate-500">
                          W{s.startWeek}–W{s.endWeek} ({s.durationWeeks}w)
                        </div>
                      </button>
                    </td>
                    <td className="p-3">
                      <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-950 p-0.5 text-[10px] font-bold">
                        {(
                          [
                            { id: "human-only" as DelegationLevel, vi: "100% Người", en: "Human", zh: "纯人工" },
                            { id: "hitl-assist" as DelegationLevel, vi: "AI + HITL", en: "AI + HITL", zh: "AI + HITL" },
                            { id: "heavy-ai" as DelegationLevel, vi: "AI sâu", en: "Heavy AI", zh: "深度 AI" },
                          ]
                        ).map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => handleSetDelegation(s.stageId, opt.id)}
                            className={`px-2 py-1 rounded-md transition cursor-pointer whitespace-nowrap ${
                              s.delegation === opt.id
                                ? opt.id === "heavy-ai" && s.riskFlag === "high-risk"
                                  ? "bg-rose-600 text-white"
                                  : opt.id === "hitl-assist"
                                    ? "bg-teal-600 text-white"
                                    : "bg-slate-800 text-white"
                                : "text-slate-600 dark:text-slate-400"
                            }`}
                          >
                            {t(opt.vi, opt.en, opt.zh)}
                          </button>
                        ))}
                      </div>
                    </td>
                    <td className="p-3 whitespace-nowrap font-mono text-[11px]">
                      <span className="text-slate-400 line-through mr-1">{s.traditionalHours}h</span>
                      <strong className="text-slate-900 dark:text-white">{s.aiAssistedHours}h</strong>
                    </td>
                    <td className="p-3">
                      <button
                        type="button"
                        onClick={() => handleToggleChecked(s.stageId)}
                        className="text-left flex items-start gap-2 cursor-pointer group"
                      >
                        {isDone ? (
                          <CheckSquare size={15} className="text-emerald-600 shrink-0 mt-0.5" />
                        ) : (
                          <Square size={15} className="text-slate-400 group-hover:text-teal-600 shrink-0 mt-0.5" />
                        )}
                        <span
                          className={`text-[11px] leading-snug ${
                            isDone
                              ? "line-through text-slate-400"
                              : "text-slate-700 dark:text-slate-200"
                          }`}
                        >
                          {t(s.gateVi, s.gateEn, s.gateZh)}
                        </span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {sim.highRiskStages.length > 0 && (
          <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 text-xs text-rose-900 dark:text-rose-200 flex items-start gap-2">
            <ShieldCheck size={15} className="text-rose-600 shrink-0 mt-0.5" />
            <span>
              {t(
                "Cảnh báo Quản trị Q1: Bạn đang đặt mức 'AI sâu' ở giai đoạn có rủi ro đạo đức/bảo mật cao (Phản biện, Đạo đức hoặc Dữ liệu mật). Khuyến nghị hạ về '100% Người' hoặc 'AI + HITL' để đạt điểm liêm chính ≥ 88 (Hạng A).",
                "Q1 Governance Alert: 'Heavy AI' is enabled on high-risk stages (Peer Review, Ethics, or Sensitive Data). Switch to 'Human' or 'AI + HITL' to reach Integrity Grade A (≥ 88).",
                "Q1 治理预警：您在高风险阶段（同行评审、伦理披露或涉密数据）选择了“深度 AI”。建议调回“纯人工”或“AI + HITL”以达到 A 级诚信评分（≥ 88）。"
              )}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}

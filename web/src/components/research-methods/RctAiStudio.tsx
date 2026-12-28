"use client";

import React, { useMemo, useState } from "react";
import {
  Sparkles,
  FlaskConical,
  ClipboardCheck,
  ShieldCheck,
  Terminal,
  Copy,
  Check,
  Download,
  CheckCircle2,
  AlertTriangle,
  Ban,
} from "lucide-react";
import { tx, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import {
  buildLocalExportFooter,
  downloadTextFile,
  makeReportFilename,
} from "@/lib/export-report";
import {
  auditStimuliParity,
  computeCupedSavings,
  DEFAULT_RCT_AUDIT,
  auditRctDiagnostics,
  RCT_AI_GOVERNANCE,
  RCT_AI_PROMPT_KIT,
  type RctAuditInput,
} from "@/lib/rct-ai-studio-data";

interface RctAiStudioProps {
  languageMode: SupportedLanguage;
  topic?: string;
}

type RctStudioTab = "stimuli-cuped" | "auditor" | "governance" | "prompts";

export default function RctAiStudio({
  languageMode,
  topic = "",
}: RctAiStudioProps) {
  const [activeTab, setActiveTab] = useState<RctStudioTab>("stimuli-cuped");

  // Tab 1: Stimuli Parity + CUPED Savings
  const [treatStimulus, setTreatStimulus] = useState(
    "You are browsing an online store for a wireless headphone. Below the product description, a clear badge states: 'This product summary was generated with AI assistance.' The headphone costs $79 and has a 4.6-star rating."
  );
  const [ctrlStimulus, setCtrlStimulus] = useState(
    "You are browsing an online store for a wireless headphone. Below the product description, a clear badge states: 'This product summary was written by our editorial team.' The headphone costs $79 and has a 4.6-star rating."
  );
  const [rawSampleN, setRawSampleN] = useState(400);
  const [prePostR, setPrePostR] = useState(0.55);

  // Tab 2: Live RCT Diagnostics Auditor
  const [rct, setRct] = useState<RctAuditInput>(DEFAULT_RCT_AUDIT);

  // Tab 4: 6-Stage Prompts
  const [selectedPromptId, setSelectedPromptId] = useState(RCT_AI_PROMPT_KIT[0].id);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const t = (vi: string, en: string, zh: string) => tx(languageMode, { vi, en, zh });

  const parity = useMemo(
    () => auditStimuliParity(treatStimulus, ctrlStimulus),
    [treatStimulus, ctrlStimulus]
  );
  const cuped = useMemo(
    () => computeCupedSavings(rawSampleN, prePostR),
    [rawSampleN, prePostR]
  );
  const auditRows = useMemo(() => auditRctDiagnostics(rct), [rct]);
  const passCount = auditRows.filter((r) => r.status === "pass").length;

  const topicDisplay =
    topic.trim() ||
    t(
      "Hiệu ứng của nhãn minh bạch 'Có sử dụng AI' trong quảng cáo đến ý định nhấp chuột",
      "Effect of 'AI-generated' disclosure labels in digital ads on click-through intention",
      "广告中“AI 生成”透明标签对消费者点击意愿的因果效应"
    );

  const activePrompt =
    RCT_AI_PROMPT_KIT.find((p) => p.id === selectedPromptId) ?? RCT_AI_PROMPT_KIT[0];
  const activePromptText = t(
    activePrompt.promptVi,
    activePrompt.promptEn,
    activePrompt.promptZh
  ).replace(/\[TOPIC\]/g, topicDisplay);

  const copyItem = async (key: string, val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1800);
    } catch {
      // ignore
    }
  };

  const handleDownloadAudit = () => {
    const md = [
      `# ${t("Báo cáo Kiểm toán Thử nghiệm RCT Chuẩn Q1", "Q1 RCT Quality & Diagnostics Audit Report", "Q1 随机对照实验质量审计报告")}`,
      `- **Passed Checks:** ${passCount}/${auditRows.length}`,
      "",
      "| Check | Value | Status | Benchmark | Assessment |",
      "|---|---|---|---|---|",
      ...auditRows.map(
        (r) =>
          `| ${r.metric} | ${r.value} | **${r.status.toUpperCase()}** | ${r.benchmark} | ${t(r.noteVi, r.noteEn, r.noteZh)} |`
      ),
      buildLocalExportFooter(languageMode),
    ].join("\n");
    downloadTextFile(md, makeReportFilename("rct-q1-audit", topicDisplay, "md"));
  };

  return (
    <section className="no-print rounded-2xl bg-white dark:bg-slate-900 border-2 border-emerald-300/90 dark:border-emerald-800/80 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-emerald-50 via-white to-cyan-50/70 dark:from-emerald-950/35 dark:via-slate-900 dark:to-cyan-950/20 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-emerald-800 dark:text-emerald-300">
            <Sparkles size={13} />
            <span>
              {t(
                "Trạm Nâng cấp Chuyên sâu: Thử nghiệm Ngẫu nhiên RCT trong Kỷ nguyên AI",
                "Flagship Upgrade: Randomized Controlled Trials (RCT) in the AI Era",
                "旗舰专项升级：AI 时代的随机对照实验（RCT）实验室"
              )}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <GlossaryLink slug="cuped-variance-reduction-lin-estimator" label="CUPED / Lin ↗" compact />
            <GlossaryLink slug="experimenter-demand-effects" label="Demand Effects ↗" compact />
            <GlossaryLink slug="causal-forest" label="Causal Forest ↗" compact />
            <GlossaryLink slug="preregistration" label="OSF PAP ↗" compact />
          </div>
        </div>

        <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
          {t(
            "4 Công cụ Thực chiến: Cân bằng Kịch bản & CUPED · Kiểm toán SRM/Attrition/grf · Ranh giới AI · Bộ Prompt 6 Bước",
            "4 Applied Modules: Stimuli Parity & CUPED · SRM/Attrition/grf Auditor · AI Rules · 6-Stage Prompts",
            "4 大实战模块：刺激均衡与 CUPED 降噪 · SRM/流失/grf 审计 · AI 合规边界 · 6 步 Prompt"
          )}
        </h2>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {(
            [
              {
                id: "stimuli-cuped" as RctStudioTab,
                icon: FlaskConical,
                vi: "1. Cân bằng Kịch bản & CUPED",
                en: "1. Stimuli Parity & CUPED",
                zh: "1. 刺激均衡与 CUPED",
              },
              {
                id: "auditor" as RctStudioTab,
                icon: ClipboardCheck,
                vi: "2. Kiểm toán SRM / Balance / grf",
                en: "2. SRM / Balance / grf Auditor",
                zh: "2. SRM 与实验质量审计",
              },
              {
                id: "governance" as RctStudioTab,
                icon: ShieldCheck,
                vi: "3. Ranh giới AI (Đỏ–Vàng–Xanh)",
                en: "3. AI Governance Matrix",
                zh: "3. AI 合规红黄绿边界",
              },
              {
                id: "prompts" as RctStudioTab,
                icon: Terminal,
                vi: "4. Bộ Prompt 6 Bước & Khai báo OSF",
                en: "4. 6-Stage Prompts & OSF",
                zh: "4. 6 步 Prompt 与预注册",
              },
            ]
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 border transition cursor-pointer ${
                  active
                    ? "bg-emerald-600 text-white border-emerald-600 shadow-2xs"
                    : "bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-emerald-400"
                }`}
              >
                <Icon size={13} />
                <span>{t(tab.vi, tab.en, tab.zh)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: STIMULI PARITY AUDITOR + CUPED SAVINGS */}
      {activeTab === "stimuli-cuped" && (
        <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 text-xs">
          <div className="lg:col-span-7 space-y-3">
            <div className="font-bold text-slate-900 dark:text-white">
              {t(
                "Kiểm toán Cân bằng Kịch bản (Treatment vs. Control Stimuli Parity):",
                "Treatment vs. Control Stimuli Parity Auditor:",
                "处理组 vs 对照组实验刺激材料均衡审计："
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-emerald-700 dark:text-emerald-400 mb-1">
                  Treatment Vignette ({parity.treatWords} {t("từ", "words", "字")})
                </label>
                <textarea
                  rows={5}
                  value={treatStimulus}
                  onChange={(e) => setTreatStimulus(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 leading-relaxed"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Control Vignette ({parity.ctrlWords} {t("từ", "words", "字")})
                </label>
                <textarea
                  rows={5}
                  value={ctrlStimulus}
                  onChange={(e) => setCtrlStimulus(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 leading-relaxed"
                />
              </div>
            </div>
            <div
              className={`p-3 rounded-xl border font-semibold ${
                parity.status === "pass"
                  ? "bg-emerald-50/70 dark:bg-emerald-950/25 border-emerald-200 dark:border-emerald-900 text-emerald-900 dark:text-emerald-200"
                  : parity.status === "borderline"
                    ? "bg-amber-50/70 dark:bg-amber-950/25 border-amber-200 dark:border-amber-900 text-amber-900 dark:text-amber-200"
                    : "bg-rose-50/70 dark:bg-rose-950/25 border-rose-200 dark:border-rose-900 text-rose-900 dark:text-rose-200"
              }`}
            >
              {t(parity.verdictVi, parity.verdictEn, parity.verdictZh)}
            </div>
          </div>

          <div className="lg:col-span-5 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="font-bold text-slate-900 dark:text-white flex items-center justify-between gap-2">
              <span>
                {t(
                  "Bộ tính Giảm Cỡ mẫu CUPED / Lin (2013):",
                  "CUPED / Lin (2013) Sample-Size Savings:",
                  "CUPED / Lin (2013) 方差缩减与样本节省："
                )}
              </span>
              <GlossaryLink slug="cuped-variance-reduction-lin-estimator" compact />
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[10px] font-mono text-slate-500">
                  {t("Cỡ mẫu gốc (Raw N)", "Unadjusted N", "原始所需样本量")}
                </label>
                <input
                  type="number"
                  min={40}
                  max={50000}
                  value={rawSampleN}
                  onChange={(e) => setRawSampleN(Math.max(40, Number(e.target.value) || 40))}
                  className="w-full px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono font-bold"
                />
              </div>
              <div>
                <label className="block text-[10px] font-mono text-slate-500">
                  {t("Tương quan Tiền–Hậu (r)", "Pre–Post Corr (r)", "前后测相关系数 (r)")}
                </label>
                <input
                  type="number"
                  step="0.05"
                  min={0}
                  max={0.9}
                  value={prePostR}
                  onChange={(e) => setPrePostR(Number(e.target.value) || 0)}
                  className="w-full px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono font-bold"
                />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center pt-1">
              <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-[10px] font-mono text-slate-500">Var Drop</div>
                <div className="text-base font-mono font-bold text-emerald-700 dark:text-emerald-400">
                  -{cuped.varReductionPct}%
                </div>
              </div>
              <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-[10px] font-mono text-slate-500">CUPED N</div>
                <div className="text-base font-mono font-bold text-slate-900 dark:text-white">
                  {cuped.cupedN}
                </div>
              </div>
              <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
                <div className="text-[10px] font-mono text-emerald-700 dark:text-emerald-300">Saved</div>
                <div className="text-base font-mono font-bold text-emerald-700 dark:text-emerald-300">
                  -{cuped.savedN}
                </div>
              </div>
            </div>
            <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
              {t(
                "Hiệu chỉnh bằng biến tiền thí nghiệm (pre-treatment Y_pre) qua `estimatr::lm_lin` giữ ước lượng ATE hoàn toàn không chệch đồng thời cắt giảm chi phí tuyển mẫu.",
                "Adjusting with strictly pre-treatment baseline outcomes via `estimatr::lm_lin` preserves unbiased ATE while cutting recruitment costs.",
                "使用严格事前基线变量运行 `estimatr::lm_lin` 既保证 ATE 无偏，又大幅节省实验招募成本。"
              )}
            </p>
          </div>
        </div>
      )}

      {/* TAB 2: LIVE RCT QUALITY AUDITOR */}
      {activeTab === "auditor" && (
        <div className="p-5 sm:p-6 space-y-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 text-xs">
            {(
              [
                { k: "nTreat", label: "n (Treat)", step: 1 },
                { k: "nControl", label: "n (Control)", step: 1 },
                { k: "attritionTreatPct", label: "Attr T (%)", step: 0.5 },
                { k: "attritionControlPct", label: "Attr C (%)", step: 0.5 },
                { k: "balanceJointP", label: "Balance p", step: 0.02 },
                { k: "manipulationPassPct", label: "Manip (%)", step: 1 },
                { k: "grfCalibrationP", label: "grf Calib p", step: 0.005 },
              ] as { k: keyof RctAuditInput; label: string; step: number }[]
            ).map((f) => (
              <div key={f.k} className="p-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <label className="block text-[10px] font-mono uppercase text-slate-500 font-bold mb-1">
                  {f.label}
                </label>
                <input
                  type="number"
                  step={f.step}
                  value={rct[f.k]}
                  onChange={(e) => setRct((p) => ({ ...p, [f.k]: Number(e.target.value) }))}
                  className="w-full px-1.5 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-xs font-bold"
                />
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-900 text-xs">
            <strong>
              {t("Tổng kết Kiểm toán Thực nghiệm RCT:", "RCT Audit Score:", "RCT 实验质量通过率：")}{" "}
              <span className="font-mono text-emerald-700 dark:text-emerald-300">
                {passCount}/{auditRows.length} PASS
              </span>
            </strong>
            <button
              type="button"
              onClick={handleDownloadAudit}
              className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <Download size={12} />
              <span>{t("Tải Báo cáo (.md)", "Download (.md)", "下载报告 (.md)")}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
            {auditRows.map((r) => (
              <div
                key={r.id}
                className={`p-3.5 rounded-xl border space-y-1.5 ${
                  r.status === "pass"
                    ? "bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900"
                    : r.status === "borderline"
                      ? "bg-amber-50/70 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900"
                      : "bg-rose-50/70 dark:bg-rose-950/20 border-rose-200 dark:border-rose-900"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="font-bold text-slate-900 dark:text-white">
                    {r.metric}: <span className="font-mono">{r.value}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <GlossaryLink slug={r.dictSlug} compact />
                    <span
                      className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-bold uppercase ${
                        r.status === "pass"
                          ? "bg-emerald-600 text-white"
                          : r.status === "borderline"
                            ? "bg-amber-600 text-white"
                            : "bg-rose-600 text-white"
                      }`}
                    >
                      {r.status}
                    </span>
                  </div>
                </div>
                <div className="text-[10px] font-mono text-slate-500">{r.benchmark}</div>
                <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                  {t(r.noteVi, r.noteEn, r.noteZh)}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: AI GOVERNANCE MATRIX */}
      {activeTab === "governance" && (
        <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          {RCT_AI_GOVERNANCE.map((g) => (
            <div
              key={g.zone}
              className={`p-4 rounded-xl border space-y-1.5 ${
                g.zone === "green"
                  ? "bg-emerald-50/70 dark:bg-emerald-950/25 border-emerald-200 dark:border-emerald-900 text-emerald-950 dark:text-emerald-100"
                  : g.zone === "yellow"
                    ? "bg-amber-50/70 dark:bg-amber-950/25 border-amber-200 dark:border-amber-900 text-amber-950 dark:text-amber-100"
                    : "bg-rose-50/70 dark:bg-rose-950/25 border-rose-200 dark:border-rose-900 text-rose-950 dark:text-rose-100"
              }`}
            >
              <div className="font-bold flex items-center gap-1.5 uppercase font-mono text-[11px]">
                {g.zone === "green" ? (
                  <CheckCircle2 size={14} />
                ) : g.zone === "yellow" ? (
                  <AlertTriangle size={14} />
                ) : (
                  <Ban size={14} />
                )}
                <span>{g.zone} ZONE</span>
              </div>
              <div className="font-bold">{t(g.taskVi, g.taskEn, g.taskZh)}</div>
              <p className="opacity-90 leading-relaxed">{t(g.ruleVi, g.ruleEn, g.ruleZh)}</p>
            </div>
          ))}
        </div>
      )}

      {/* TAB 4: 6-STAGE AI PROMPT KIT */}
      {activeTab === "prompts" && (
        <div className="p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {RCT_AI_PROMPT_KIT.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedPromptId(p.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition ${
                  selectedPromptId === p.id
                    ? "bg-slate-900 dark:bg-emerald-600 text-white border-slate-900 dark:border-emerald-600"
                    : "bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-emerald-400"
                }`}
              >
                {t(p.stepVi, p.stepEn, p.stepZh)}
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-slate-900 border border-slate-800 overflow-hidden">
            <div className="px-4 py-2.5 border-b border-slate-800 flex items-center justify-between gap-2">
              <span className="text-xs font-mono font-bold text-emerald-300">
                {t(activePrompt.stepVi, activePrompt.stepEn, activePrompt.stepZh)}
              </span>
              <button
                type="button"
                onClick={() => copyItem("rct-prompt", activePromptText)}
                className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                {copiedKey === "rct-prompt" ? <Check size={12} /> : <Copy size={12} />}
                <span>
                  {copiedKey === "rct-prompt"
                    ? t("Đã chép", "Copied", "已复制")
                    : t("Chép Prompt", "Copy Prompt", "复制 Prompt")}
                </span>
              </button>
            </div>
            <pre className="p-4 text-xs font-mono text-slate-100 whitespace-pre-wrap leading-relaxed">
              {activePromptText}
            </pre>
          </div>
        </div>
      )}
    </section>
  );
}

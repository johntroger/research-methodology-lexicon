"use client";

import React, { useMemo, useState } from "react";
import {
  Sparkles,
  Layers,
  ClipboardCheck,
  ShieldAlert,
  Terminal,
  Copy,
  Check,
  Download,
  Code2,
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
  evaluateRegHlmDesign,
  buildRegHlmSyntax,
  DEFAULT_REG_DIAG,
  auditRegDiagnostics,
  BAD_CONTROLS_MATRIX,
  REG_AI_GOVERNANCE,
  REG_AI_PROMPT_KIT,
  type HlmNestingInput,
  type RegDiagInput,
} from "@/lib/regression-hlm-studio-data";

interface RegressionHlmAiStudioProps {
  languageMode: SupportedLanguage;
  topic?: string;
}

type RegStudioTab = "nesting" | "diagnostics" | "bad-controls" | "prompts";

export default function RegressionHlmAiStudio({
  languageMode,
  topic = "",
}: RegressionHlmAiStudioProps) {
  const [activeTab, setActiveTab] = useState<RegStudioTab>("nesting");

  // Tab 1: Nesting / ICC / DEFF & Syntax Scaffolder
  const [nest, setNest] = useState<HlmNestingInput>({
    dvKind: "continuous",
    isClustered: true,
    icc: 0.14,
    clustersJ: 40,
    clusterSizeM: 25,
    hasCrossLevelInteraction: true,
  });
  const [dvName, setDvName] = useState("innovation");
  const [xName, setXName] = useState("ai_usage");
  const [wName, setWName] = useState("team_climate");
  const [clusterId, setClusterId] = useState("firm_id");
  const [codeLang, setCodeLang] = useState<"r" | "stata" | "python">("r");

  // Tab 2: Live Diagnostics Auditor
  const [diag, setDiag] = useState<RegDiagInput>(DEFAULT_REG_DIAG);

  // Tab 4: 6-Stage Prompts
  const [selectedPromptId, setSelectedPromptId] = useState(REG_AI_PROMPT_KIT[0].id);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const t = (vi: string, en: string, zh: string) => tx(languageMode, { vi, en, zh });

  const hlmEval = useMemo(() => evaluateRegHlmDesign(nest), [nest]);
  const generatedCode = useMemo(
    () =>
      buildRegHlmSyntax({
        dv: dvName,
        x1: xName,
        wLevel2: wName,
        clusterId,
        dvKind: nest.dvKind,
        isClustered: nest.isClustered,
        lang: codeLang,
      }),
    [dvName, xName, wName, clusterId, nest.dvKind, nest.isClustered, codeLang]
  );

  const diagRows = useMemo(() => auditRegDiagnostics(diag), [diag]);
  const passCount = diagRows.filter((r) => r.status === "pass").length;

  const topicDisplay =
    topic.trim() ||
    t(
      "Ảnh hưởng của lãnh đạo chuyển đổi cấp phòng ban đến hành vi sáng tạo của nhân viên",
      "Effect of team-level transformational leadership on employee innovative behavior",
      "部门变革型领导对员工创新行为的跨层影响机制"
    );

  const activePrompt =
    REG_AI_PROMPT_KIT.find((p) => p.id === selectedPromptId) ?? REG_AI_PROMPT_KIT[0];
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

  const handleDownloadDiag = () => {
    const md = [
      `# ${t("Báo cáo Kiểm toán Hồi quy & HLM Chuẩn Q1", "Q1 Regression & HLM Diagnostics Report", "Q1 回归与多层次模型诊断审计报告")}`,
      `- **Passed Checks:** ${passCount}/${diagRows.length}`,
      "",
      "| Diagnostic | Value | Status | Benchmark | Assessment |",
      "|---|---|---|---|---|",
      ...diagRows.map(
        (r) =>
          `| ${r.metric} | ${r.value} | **${r.status.toUpperCase()}** | ${r.benchmark} | ${t(r.noteVi, r.noteEn, r.noteZh)} |`
      ),
      buildLocalExportFooter(languageMode),
    ].join("\n");
    downloadTextFile(md, makeReportFilename("regression-hlm-audit", topicDisplay, "md"));
  };

  return (
    <section className="no-print rounded-2xl bg-white dark:bg-slate-900 border-2 border-teal-300/90 dark:border-teal-800/80 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-teal-50 via-white to-sky-50/70 dark:from-teal-950/35 dark:via-slate-900 dark:to-sky-950/20 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-teal-800 dark:text-teal-300">
            <Sparkles size={13} />
            <span>
              {t(
                "Trạm Nâng cấp Chuyên sâu: Hồi quy Đa biến & HLM trong Kỷ nguyên AI",
                "Flagship Upgrade: Multivariate & Multilevel Regression in the AI Era",
                "旗舰专项升级：AI 时代的多元回归与多层次 HLM 实验室"
              )}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <GlossaryLink slug="hierarchical-linear-modeling-hlm" label="HLM ↗" compact />
            <GlossaryLink slug="average-marginal-effects-ame" label="AME ↗" compact />
            <GlossaryLink slug="bad-controls-causal-inference" label="Bad Controls ↗" compact />
            <GlossaryLink slug="grand-mean-centering-vs-group-mean-centering" label="Centering ↗" compact />
          </div>
        </div>

        <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
          {t(
            "4 Công cụ Thực chiến: Chẩn đoán ICC/DEFF & Sinh Code · Kiểm toán Giả định · Bad Controls · Bộ Prompt 6 Bước",
            "4 Applied Modules: ICC/DEFF & Syntax · Diagnostics Auditor · Bad Controls & AI Rules · 6-Stage Prompts",
            "4 大实战模块：ICC/DEFF 与代码生成 · 回归假定审计 · 坏控制变量与 AI 边界 · 6 步 Prompt"
          )}
        </h2>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {(
            [
              {
                id: "nesting" as RegStudioTab,
                icon: Layers,
                vi: "1. Chẩn đoán ICC/DEFF & Sinh Code",
                en: "1. ICC/DEFF & Syntax",
                zh: "1. ICC/DEFF 与代码生成",
              },
              {
                id: "diagnostics" as RegStudioTab,
                icon: ClipboardCheck,
                vi: "2. Kiểm toán Giả định (Live)",
                en: "2. Live Diagnostics",
                zh: "2. 假定实时审计",
              },
              {
                id: "bad-controls" as RegStudioTab,
                icon: ShieldAlert,
                vi: "3. Bad Controls & Ranh giới AI",
                en: "3. Bad Controls & AI Rules",
                zh: "3. 坏控制变量与 AI 边界",
              },
              {
                id: "prompts" as RegStudioTab,
                icon: Terminal,
                vi: "4. Bộ Prompt 6 Bước & Khai báo AI",
                en: "4. 6-Stage Prompts & COPE",
                zh: "4. 6 步 Prompt 与披露",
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
                    ? "bg-teal-600 text-white border-teal-600 shadow-2xs"
                    : "bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-teal-400"
                }`}
              >
                <Icon size={13} />
                <span>{t(tab.vi, tab.en, tab.zh)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: ICC / DEFF / CENTERING & SYNTAX SCAFFOLDER */}
      {activeTab === "nesting" && (
        <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 space-y-4 text-xs">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="font-bold text-slate-900 dark:text-white">
                {t("Thiết kế Mô hình & Chẩn đoán Phân cụm (ICC / DEFF):", "Model & Nesting Diagnostics (ICC / DEFF):", "模型设定与嵌套聚类诊断（ICC / DEFF）：")}
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-semibold mb-1">{t("Biến phụ thuộc (DV):", "DV Type:", "因变量类型：")}</label>
                  <select
                    value={nest.dvKind}
                    onChange={(e) =>
                      setNest((p) => ({ ...p, dvKind: e.target.value as HlmNestingInput["dvKind"] }))
                    }
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                  >
                    <option value="continuous">{t("Liên tục (OLS/HLM)", "Continuous (OLS/HLM)", "连续变量（OLS/HLM）")}</option>
                    <option value="binary">{t("Nhị phân 0/1 (Logit)", "Binary 0/1 (Logit)", "二元 0/1（Logit）")}</option>
                    <option value="count">{t("Số đếm (Poisson/NB)", "Count (Poisson/NB)", "计数变量（Poisson/NB）")}</option>
                  </select>
                </div>
                <div className="flex flex-col justify-end gap-1.5">
                  <label className="flex items-center gap-1.5 cursor-pointer font-semibold">
                    <input
                      type="checkbox"
                      checked={nest.isClustered}
                      onChange={(e) => setNest((p) => ({ ...p, isClustered: e.target.checked }))}
                    />
                    <span>{t("Dữ liệu phân cụm (Nested)", "Clustered / Nested", "分层嵌套数据")}</span>
                  </label>
                  {nest.isClustered && (
                    <label className="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={nest.hasCrossLevelInteraction}
                        onChange={(e) =>
                          setNest((p) => ({ ...p, hasCrossLevelInteraction: e.target.checked }))
                        }
                      />
                      <span>{t("Tương tác xuyên tầng", "Cross-level interaction", "含跨层交互项")}</span>
                    </label>
                  )}
                </div>
              </div>

              {nest.isClustered && (
                <div className="grid grid-cols-3 gap-2 pt-1">
                  <div>
                    <label className="block text-[10px] font-mono text-slate-500">ICC(1)</label>
                    <input
                      type="number"
                      step="0.02"
                      min="0"
                      max="0.7"
                      value={nest.icc}
                      onChange={(e) => setNest((p) => ({ ...p, icc: Number(e.target.value) || 0 }))}
                      className="w-full px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-slate-500">{t("Số cụm J", "Clusters J", "群组数 J")}</label>
                    <input
                      type="number"
                      min="5"
                      max="1000"
                      value={nest.clustersJ}
                      onChange={(e) => setNest((p) => ({ ...p, clustersJ: Number(e.target.value) || 10 }))}
                      className="w-full px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-slate-500">{t("Cỡ cụm m", "Mean size m", "每组均量 m")}</label>
                    <input
                      type="number"
                      min="2"
                      max="500"
                      value={nest.clusterSizeM}
                      onChange={(e) => setNest((p) => ({ ...p, clusterSizeM: Number(e.target.value) || 10 }))}
                      className="w-full px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono font-bold"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Live Decision Card */}
            <div className="p-4 rounded-xl bg-teal-50/80 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-800 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-teal-600 text-white font-mono text-[10px] font-bold">
                  {t(hlmEval.recommendedModelVi, hlmEval.recommendedModelEn, hlmEval.recommendedModelZh)}
                </span>
                {nest.isClustered && (
                  <span className="font-mono text-[11px] font-bold text-teal-800 dark:text-teal-300">
                    DEFF = {hlmEval.deff} · N_eff = {hlmEval.effectiveN}
                  </span>
                )}
              </div>
              <p className="text-slate-800 dark:text-slate-100 leading-relaxed">
                <strong>Centering: </strong>
                {t(hlmEval.centeringRuleVi, hlmEval.centeringRuleEn, hlmEval.centeringRuleZh)}
              </p>
              <p className="text-[11px] text-teal-900 dark:text-teal-200 leading-relaxed">
                <strong>SE / Inference: </strong>
                {t(hlmEval.seRuleVi, hlmEval.seRuleEn, hlmEval.seRuleZh)}
              </p>
            </div>

            {/* Variable Names */}
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="font-bold text-slate-800 dark:text-slate-200">
                {t("Tên biến để tự sinh mã lệnh:", "Variable Names for Syntax:", "自定义变量名实时生成代码：")}
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input value={dvName} onChange={(e) => setDvName(e.target.value)} placeholder="Y (DV)" className="px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-xs" />
                <input value={xName} onChange={(e) => setXName(e.target.value)} placeholder="X (Level-1)" className="px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-xs" />
                <input value={wName} onChange={(e) => setWName(e.target.value)} placeholder="W (Moderator)" className="px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-xs" />
                <input value={clusterId} onChange={(e) => setClusterId(e.target.value)} placeholder="Cluster ID" className="px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-xs" />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden flex flex-col">
            <div className="px-4 py-2.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-teal-300 inline-flex items-center gap-1.5">
                <Code2 size={14} />
                <span>{t("Mã lệnh Hồi quy / HLM khớp đúng cấu trúc dữ liệu", "Tailored Regression / HLM Starter Code", "匹配数据结构的回归 / HLM 启动脚本")}</span>
              </span>
              <div className="flex items-center gap-1.5">
                {(["r", "stata", "python"] as const).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setCodeLang(k)}
                    className={`px-2.5 py-1 rounded text-[11px] font-mono uppercase font-bold cursor-pointer ${
                      codeLang === k ? "bg-teal-600 text-white" : "bg-slate-800 text-slate-300"
                    }`}
                  >
                    {k}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => copyItem("reg-code", generatedCode)}
                  className="px-2.5 py-1 rounded bg-slate-700 hover:bg-slate-600 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer ml-1"
                >
                  {copiedKey === "reg-code" ? <Check size={11} /> : <Copy size={11} />}
                  <span>Copy</span>
                </button>
              </div>
            </div>
            <pre className="p-4 text-xs font-mono text-slate-100 overflow-x-auto leading-relaxed flex-1">
              {generatedCode}
            </pre>
          </div>
        </div>
      )}

      {/* TAB 2: LIVE DIAGNOSTICS AUDITOR */}
      {activeTab === "diagnostics" && (
        <div className="p-5 sm:p-6 space-y-5">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs">
            {(
              [
                { k: "maxVif", label: "Max VIF", step: 0.1 },
                { k: "bpPvalue", label: "Breusch-Pagan p", step: 0.01 },
                { k: "icc", label: "ICC(1)", step: 0.01 },
                { k: "clustersJ", label: "Clusters (J)", step: 1 },
                { k: "osterDelta", label: "Oster δ", step: 0.1 },
                { k: "logitEpv", label: "Logit EPV", step: 1 },
              ] as { k: keyof RegDiagInput; label: string; step: number }[]
            ).map((f) => (
              <div key={f.k} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <label className="block text-[10px] font-mono uppercase text-slate-500 font-bold mb-1">
                  {f.label}
                </label>
                <input
                  type="number"
                  step={f.step}
                  value={diag[f.k]}
                  onChange={(e) => setDiag((p) => ({ ...p, [f.k]: Number(e.target.value) }))}
                  className="w-full px-2 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-xs font-bold"
                />
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 p-3.5 rounded-xl bg-teal-50/70 dark:bg-teal-950/25 border border-teal-200 dark:border-teal-900 text-xs">
            <strong>
              {t("Tổng kết Kiểm toán Giả định:", "Diagnostics Score:", "假设诊断通过率：")}{" "}
              <span className="font-mono text-teal-700 dark:text-teal-300">
                {passCount}/{diagRows.length} PASS
              </span>
            </strong>
            <button
              type="button"
              onClick={handleDownloadDiag}
              className="px-3 py-1 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <Download size={12} />
              <span>{t("Tải Báo cáo (.md)", "Download (.md)", "下载报告 (.md)")}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            {diagRows.map((r) => (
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
                  <div className="flex items-center gap-1.5">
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

      {/* TAB 3: BAD CONTROLS (CINELLI-FORNEY-PEARL 2024) + AI GOVERNANCE */}
      {activeTab === "bad-controls" && (
        <div className="p-5 sm:p-6 space-y-5">
          <div className="space-y-2.5 text-xs">
            <div className="font-bold text-slate-900 dark:text-white">
              {t(
                "Quy tắc Vàng Sàng lọc Biến Kiểm soát (Cinelli, Forney & Pearl, 2024):",
                "Good vs. Bad Controls Audit (Cinelli, Forney & Pearl, 2024):",
                "控制变量遴选黄金法则（Cinelli, Forney & Pearl, 2024）："
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {BAD_CONTROLS_MATRIX.map((b) => (
                <div
                  key={b.id}
                  className={`p-3.5 rounded-xl border space-y-1 ${
                    b.action === "include"
                      ? "bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900"
                      : "bg-rose-50/60 dark:bg-rose-950/20 border-rose-200 dark:border-rose-900"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-slate-900 dark:text-white">
                      {t(b.nameVi, b.nameEn, b.nameZh)}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-bold uppercase shrink-0 ${
                        b.action === "include" ? "bg-emerald-600 text-white" : "bg-rose-600 text-white"
                      }`}
                    >
                      {b.action === "include" ? "INCLUDE" : "EXCLUDE"}
                    </span>
                  </div>
                  <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                    {t(b.reasonVi, b.reasonEn, b.reasonZh)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            {REG_AI_GOVERNANCE.map((g) => (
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
        </div>
      )}

      {/* TAB 4: 6-STAGE AI PROMPT KIT */}
      {activeTab === "prompts" && (
        <div className="p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {REG_AI_PROMPT_KIT.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedPromptId(p.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition ${
                  selectedPromptId === p.id
                    ? "bg-slate-900 dark:bg-teal-600 text-white border-slate-900 dark:border-teal-600"
                    : "bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-teal-400"
                }`}
              >
                {t(p.stepVi, p.stepEn, p.stepZh)}
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-slate-900 border border-slate-800 overflow-hidden">
            <div className="px-4 py-2.5 border-b border-slate-800 flex items-center justify-between gap-2">
              <span className="text-xs font-mono font-bold text-teal-300">
                {t(activePrompt.stepVi, activePrompt.stepEn, activePrompt.stepZh)}
              </span>
              <button
                type="button"
                onClick={() => copyItem("reg-prompt", activePromptText)}
                className="px-3 py-1 rounded-lg bg-teal-600 hover:bg-teal-500 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                {copiedKey === "reg-prompt" ? <Check size={12} /> : <Copy size={12} />}
                <span>
                  {copiedKey === "reg-prompt"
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

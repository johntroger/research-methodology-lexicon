"use client";

import React, { useMemo, useState } from "react";
import {
  Sparkles,
  LineChart,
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
  routePanelEstimator,
  buildPanelTsSyntax,
  DEFAULT_GMM_DIAG,
  auditPanelGmm,
  PANEL_AI_GOVERNANCE,
  PANEL_AI_PROMPT_KIT,
  type PanelGeometryInput,
  type GmmPanelDiagInput,
} from "@/lib/panel-ts-studio-data";

interface PanelTimeSeriesAiStudioProps {
  languageMode: SupportedLanguage;
  topic?: string;
}

type PanelStudioTab = "router" | "gmm-audit" | "leakage" | "prompts";

export default function PanelTimeSeriesAiStudio({
  languageMode,
  topic = "",
}: PanelTimeSeriesAiStudioProps) {
  const [activeTab, setActiveTab] = useState<PanelStudioTab>("router");

  // Tab 1: N/T Router & Code Scaffolder
  const [geom, setGeom] = useState<PanelGeometryInput>({
    entitiesN: 180,
    periodsT: 10,
    isDynamic: true,
    hasCrossSectionalDep: true,
    mixedStationarity: false,
  });
  const [dv, setDv] = useState("roa");
  const [x1, setX1] = useState("esg_score");
  const [idCol, setIdCol] = useState("firm_id");
  const [timeCol, setTimeCol] = useState("year");
  const [codeLang, setCodeLang] = useState<"stata" | "r" | "python">("stata");

  // Tab 2: GMM & Panel Diagnostics Auditor
  const [gmm, setGmm] = useState<GmmPanelDiagInput>(DEFAULT_GMM_DIAG);

  // Tab 4: 6-Stage Prompts
  const [selectedPromptId, setSelectedPromptId] = useState(PANEL_AI_PROMPT_KIT[0].id);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const t = (vi: string, en: string, zh: string) => tx(languageMode, { vi, en, zh });

  const route = useMemo(() => routePanelEstimator(geom), [geom]);
  const generatedCode = useMemo(
    () =>
      buildPanelTsSyntax({
        dv,
        x1,
        idCol,
        timeCol,
        isDynamic: geom.isDynamic,
        hasCd: geom.hasCrossSectionalDep,
        lang: codeLang,
      }),
    [dv, x1, idCol, timeCol, geom.isDynamic, geom.hasCrossSectionalDep, codeLang]
  );

  const auditRows = useMemo(() => auditPanelGmm(gmm), [gmm]);
  const passCount = auditRows.filter((r) => r.status === "pass").length;

  const topicDisplay =
    topic.trim() ||
    t(
      "Tác động của chuyển đổi số đến khả năng sinh lời của các ngân hàng thương mại Việt Nam (2014–2025)",
      "Digital transformation and profitability of Vietnamese commercial banks (2014–2025)",
      "数字化转型对商业银行盈利能力的动态面板影响研究（2014–2025）"
    );

  const activePrompt =
    PANEL_AI_PROMPT_KIT.find((p) => p.id === selectedPromptId) ?? PANEL_AI_PROMPT_KIT[0];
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
      `# ${t("Báo cáo Kiểm toán Dữ liệu Bảng & System GMM Chuẩn Q1", "Q1 Panel & System GMM Diagnostics Report", "Q1 面板与 System GMM 诊断审计报告")}`,
      `- **Passed Checks:** ${passCount}/${auditRows.length}`,
      "",
      "| Diagnostic | Value | Status | Benchmark | Assessment |",
      "|---|---|---|---|---|",
      ...auditRows.map(
        (r) =>
          `| ${r.metric} | ${r.value} | **${r.status.toUpperCase()}** | ${r.benchmark} | ${t(r.noteVi, r.noteEn, r.noteZh)} |`
      ),
      buildLocalExportFooter(languageMode),
    ].join("\n");
    downloadTextFile(md, makeReportFilename("panel-gmm-audit", topicDisplay, "md"));
  };

  return (
    <section className="no-print rounded-2xl bg-white dark:bg-slate-900 border-2 border-sky-300/90 dark:border-sky-800/80 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-sky-50 via-white to-indigo-50/70 dark:from-sky-950/35 dark:via-slate-900 dark:to-indigo-950/20 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-sky-800 dark:text-sky-300">
            <Sparkles size={13} />
            <span>
              {t(
                "Trạm Nâng cấp Chuyên sâu: Dữ liệu Bảng & Chuỗi thời gian trong Kỷ nguyên AI",
                "Flagship Upgrade: Panel Data & Time-Series Analysis in the AI Era",
                "旗舰专项升级：AI 时代的面板数据与时间序列实验室"
              )}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <GlossaryLink slug="nickell-bias-dynamic-panel" label="Nickell Bias ↗" compact />
            <GlossaryLink slug="blundell-bond-system-gmm" label="System GMM ↗" compact />
            <GlossaryLink slug="driscoll-kraay-standard-errors" label="Driscoll-Kraay ↗" compact />
            <GlossaryLink slug="rolling-expanding-window-validation" label="Expanding Window ↗" compact />
          </div>
        </div>

        <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
          {t(
            "4 Công cụ Thực chiến: Định tuyến N×T & Sinh Code · Kiểm toán System GMM · Chống Look-Ahead Bias · Bộ Prompt 6 Bước",
            "4 Applied Modules: N×T Estimator Router · System GMM Auditor · Anti-Leakage & AI Rules · 6-Stage Prompts",
            "4 大实战模块：N×T 估计量路由与代码 · System GMM 审计 · 防未来泄漏与 AI 边界 · 6 步 Prompt"
          )}
        </h2>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {(
            [
              {
                id: "router" as PanelStudioTab,
                icon: LineChart,
                vi: "1. Định tuyến N×T & Sinh Code",
                en: "1. N×T Router & Code",
                zh: "1. N×T 选型与代码",
              },
              {
                id: "gmm-audit" as PanelStudioTab,
                icon: ClipboardCheck,
                vi: "2. Kiểm toán System GMM / CD (Live)",
                en: "2. System GMM & CD Auditor",
                zh: "2. System GMM 实时审计",
              },
              {
                id: "leakage" as PanelStudioTab,
                icon: ShieldAlert,
                vi: "3. Chống Look-Ahead & Ranh giới AI",
                en: "3. Anti-Leakage & AI Rules",
                zh: "3. 防未来泄漏与 AI 边界",
              },
              {
                id: "prompts" as PanelStudioTab,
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
                    ? "bg-sky-600 text-white border-sky-600 shadow-2xs"
                    : "bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-sky-400"
                }`}
              >
                <Icon size={13} />
                <span>{t(tab.vi, tab.en, tab.zh)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: PANEL GEOMETRY ROUTER & CODE */}
      {activeTab === "router" && (
        <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 text-xs">
          <div className="lg:col-span-5 space-y-4">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="font-bold text-slate-900 dark:text-white">
                {t("Nhập cấu trúc bảng (N cá thể × T kỳ):", "Panel Dimensions (N entities × T periods):", "输入面板维度（N 个体 × T 期数）：")}
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[10px] font-mono text-slate-500">N ({t("Cá thể", "Entities", "个体数")})</label>
                  <input
                    type="number"
                    min={1}
                    max={50000}
                    value={geom.entitiesN}
                    onChange={(e) => setGeom((p) => ({ ...p, entitiesN: Number(e.target.value) || 1 }))}
                    className="w-full px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-slate-500">T ({t("Số kỳ", "Periods", "期数")})</label>
                  <input
                    type="number"
                    min={2}
                    max={500}
                    value={geom.periodsT}
                    onChange={(e) => setGeom((p) => ({ ...p, periodsT: Number(e.target.value) || 5 }))}
                    className="w-full px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono font-bold"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="flex items-center gap-1.5 cursor-pointer font-semibold">
                  <input
                    type="checkbox"
                    checked={geom.isDynamic}
                    onChange={(e) => setGeom((p) => ({ ...p, isDynamic: e.target.checked }))}
                  />
                  <span>{t("Có biến trễ Y_{t-1} (Dynamic Panel)", "Includes lagged DV Y_{t-1} (Dynamic)", "包含滞后因变量 Y_{t-1}（动态面板）")}</span>
                </label>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={geom.hasCrossSectionalDep}
                    onChange={(e) => setGeom((p) => ({ ...p, hasCrossSectionalDep: e.target.checked }))}
                  />
                  <span>{t("Có phụ thuộc chéo (Pesaran CD p < 0.05)", "Cross-sectional dependence (CD p < 0.05)", "存在截面相关性（CD p < 0.05）")}</span>
                </label>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={geom.mixedStationarity}
                    onChange={(e) => setGeom((p) => ({ ...p, mixedStationarity: e.target.checked }))}
                  />
                  <span>{t("Hỗn hợp chuỗi dừng I(0) và I(1)", "Mixed I(0) and I(1) stationarity", "混合 I(0) 与 I(1) 平稳性")}</span>
                </label>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-sky-50/80 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-sky-600 text-white font-mono text-[10px] font-bold">
                  {route.estimator}
                </span>
                {route.nickellWarning && (
                  <span className="px-2 py-0.5 rounded-full bg-rose-600 text-white font-mono text-[10px] font-bold">
                    NICKELL BIAS ALERT
                  </span>
                )}
              </div>
              <p className="text-slate-800 dark:text-slate-100 leading-relaxed">
                {t(route.rationaleVi, route.rationaleEn, route.rationaleZh)}
              </p>
              <div className="text-[11px] text-sky-900 dark:text-sky-200">
                <strong>SE: </strong>
                {t(route.seSpecVi, route.seSpecEn, route.seSpecZh)}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="font-bold text-slate-800 dark:text-slate-200">
                {t("Tên biến bảng để tự sinh mã lệnh:", "Panel Columns for Code:", "自定义面板列名即时生成代码：")}
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input value={dv} onChange={(e) => setDv(e.target.value)} placeholder="Y (DV)" className="px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-xs" />
                <input value={x1} onChange={(e) => setX1(e.target.value)} placeholder="X (Key IV)" className="px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-xs" />
                <input value={idCol} onChange={(e) => setIdCol(e.target.value)} placeholder="Entity ID" className="px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-xs" />
                <input value={timeCol} onChange={(e) => setTimeCol(e.target.value)} placeholder="Time Col" className="px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-xs" />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden flex flex-col">
            <div className="px-4 py-2.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-sky-300 inline-flex items-center gap-1.5">
                <Code2 size={14} />
                <span>{t("Mã lệnh Bảng & Expanding-Window ML", "Tailored Panel & Expanding-Window Code", "定制化面板与扩展窗口脚本")}</span>
              </span>
              <div className="flex items-center gap-1.5">
                {(["stata", "r", "python"] as const).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setCodeLang(k)}
                    className={`px-2.5 py-1 rounded text-[11px] font-mono uppercase font-bold cursor-pointer ${
                      codeLang === k ? "bg-sky-600 text-white" : "bg-slate-800 text-slate-300"
                    }`}
                  >
                    {k}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => copyItem("panel-code", generatedCode)}
                  className="px-2.5 py-1 rounded bg-slate-700 hover:bg-slate-600 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer ml-1"
                >
                  {copiedKey === "panel-code" ? <Check size={11} /> : <Copy size={11} />}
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

      {/* TAB 2: LIVE SYSTEM GMM & PANEL AUDITOR */}
      {activeTab === "gmm-audit" && (
        <div className="p-5 sm:p-6 space-y-5">
          <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2 text-xs">
            {(
              [
                { k: "ar1P", label: "AR(1) p", step: 0.005 },
                { k: "ar2P", label: "AR(2) p", step: 0.02 },
                { k: "hansenP", label: "Hansen p", step: 0.02 },
                { k: "instrumentsJ", label: "Instr (j)", step: 1 },
                { k: "groupsN", label: "Groups (N)", step: 5 },
                { k: "feLagBeta", label: "FE β_lag", step: 0.02 },
                { k: "gmmLagBeta", label: "GMM β_lag", step: 0.02 },
                { k: "olsLagBeta", label: "OLS β_lag", step: 0.02 },
                { k: "pesaranCdP", label: "CD p", step: 0.01 },
              ] as { k: keyof GmmPanelDiagInput; label: string; step: number }[]
            ).map((f) => (
              <div key={f.k} className="p-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <label className="block text-[10px] font-mono uppercase text-slate-500 font-bold mb-1">
                  {f.label}
                </label>
                <input
                  type="number"
                  step={f.step}
                  value={gmm[f.k]}
                  onChange={(e) => setGmm((p) => ({ ...p, [f.k]: Number(e.target.value) }))}
                  className="w-full px-1.5 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-xs font-bold"
                />
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 p-3.5 rounded-xl bg-sky-50/70 dark:bg-sky-950/25 border border-sky-200 dark:border-sky-900 text-xs">
            <strong>
              {t("Tổng kết Kiểm toán Panel / GMM:", "Panel / GMM Score:", "面板与 GMM 诊断通过率：")}{" "}
              <span className="font-mono text-sky-700 dark:text-sky-300">
                {passCount}/{auditRows.length} PASS
              </span>
            </strong>
            <button
              type="button"
              onClick={handleDownloadAudit}
              className="px-3 py-1 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-bold inline-flex items-center gap-1 cursor-pointer"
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

      {/* TAB 3: ANTI-LEAKAGE & AI GOVERNANCE */}
      {activeTab === "leakage" && (
        <div className="p-5 sm:p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="p-4 rounded-xl bg-rose-50/70 dark:bg-rose-950/25 border border-rose-200 dark:border-rose-900 space-y-1.5">
              <div className="font-bold text-rose-800 dark:text-rose-300 flex items-center gap-1.5">
                <Ban size={14} />
                {t("SAI: Random Train/Test Split (Look-Ahead Leakage)", "WRONG: Random Split (Look-Ahead Leakage)", "错误：随机拆分（未来信息泄漏）")}
              </div>
              <div className="font-mono text-[11px] bg-white/80 dark:bg-slate-900 p-2 rounded border border-rose-200 dark:border-rose-800">
                [2015 Train] [2016 Test] [2017 Train] [2018 Train] [2019 Test] [2024 Train]
              </div>
              <p className="text-rose-950 dark:text-rose-100">
                {t("Mô hình ML học cú sốc 2024 để 'dự báo' ngược lại năm 2016 → R² ảo, bị desk-reject ngay lập tức.", "ML learns 2024 shocks to predict 2016 -> inflated R² and instant desk-rejection.", "模型偷看 2024 年数据反向预测 2016 年，产生虚假高精度，必遭桌面拒稿。")}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-900 space-y-1.5">
              <div className="font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                <CheckCircle2 size={14} />
                {t("ĐÚNG: Expanding / Rolling Window (Chuẩn Q1)", "CORRECT: Expanding / Rolling Window (Q1 Standard)", "正确：扩展 / 滚动窗口验证（Q1 标准）")}
              </div>
              <div className="font-mono text-[11px] bg-white/80 dark:bg-slate-900 p-2 rounded border border-emerald-200 dark:border-emerald-800">
                Fold 1: [2015–2019 Train] → [2020 Test] · Fold 2: [2015–2020 Train] → [2021 Test]
              </div>
              <p className="text-emerald-950 dark:text-emerald-100">
                {t("Tập huấn luyện luôn đi trước tập kiểm thử; winsorize và scaler chỉ fit trên tập train từng fold.", "Training strictly precedes test horizons; scalers and winsorizers fit inside each train fold only.", "训练集严格早于测试集，缩尾与标准化参数仅在各折训练集内部拟合。")}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            {PANEL_AI_GOVERNANCE.map((g) => (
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
            {PANEL_AI_PROMPT_KIT.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedPromptId(p.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition ${
                  selectedPromptId === p.id
                    ? "bg-slate-900 dark:bg-sky-600 text-white border-slate-900 dark:border-sky-600"
                    : "bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-sky-400"
                }`}
              >
                {t(p.stepVi, p.stepEn, p.stepZh)}
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-slate-900 border border-slate-800 overflow-hidden">
            <div className="px-4 py-2.5 border-b border-slate-800 flex items-center justify-between gap-2">
              <span className="text-xs font-mono font-bold text-sky-300">
                {t(activePrompt.stepVi, activePrompt.stepEn, activePrompt.stepZh)}
              </span>
              <button
                type="button"
                onClick={() => copyItem("panel-prompt", activePromptText)}
                className="px-3 py-1 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                {copiedKey === "panel-prompt" ? <Check size={12} /> : <Copy size={12} />}
                <span>
                  {copiedKey === "panel-prompt"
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

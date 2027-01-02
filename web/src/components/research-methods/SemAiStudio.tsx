"use client";

import React, { useMemo, useState } from "react";
import {
  Sparkles,
  Compass,
  ClipboardCheck,
  ShieldCheck,
  Terminal,
  Copy,
  Check,
  Download,
  CheckCircle2,
  AlertTriangle,
  Ban,
  Code2,
} from "lucide-react";
import { tx, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import {
  buildLocalExportFooter,
  downloadTextFile,
  makeReportFilename,
} from "@/lib/export-report";
import {
  recommendSemEngine,
  buildSemSyntax,
  DEFAULT_SEM_METRICS,
  auditSemOutputs,
  SEM_ROBUSTNESS_ITEMS,
  SEM_AI_GOVERNANCE,
  SEM_AI_PROMPT_KIT,
  type SemDecisionInput,
  type SemMetricInput,
} from "@/lib/sem-ai-studio-data";

interface SemAiStudioProps {
  languageMode: SupportedLanguage;
  topic?: string;
}

type SemStudioTab = "selector" | "auditor" | "robustness" | "prompts";

export default function SemAiStudio({
  languageMode,
  topic = "",
}: SemAiStudioProps) {
  const [activeTab, setActiveTab] = useState<SemStudioTab>("selector");

  // Tab 1: Engine Selector + Syntax Scaffolder
  const [dec, setDec] = useState<SemDecisionInput>({
    goal: "predict-explore",
    hasFormative: true,
    nonNormal: true,
    sampleSize: 280,
    complexModel: true,
  });
  const [xName, setXName] = useState("AITrust");
  const [mName, setMName] = useState("PerceivedValue");
  const [yName, setYName] = useState("Continuance");
  const [itemsPerConstruct, setItemsPerConstruct] = useState(4);
  const [syntaxTarget, setSyntaxTarget] = useState<"seminr" | "lavaan" | "mplus">("seminr");

  // Tab 2: Live SEM Output Auditor
  const [metrics, setMetrics] = useState<SemMetricInput>(DEFAULT_SEM_METRICS);

  // Tab 3: Robustness Checklist
  const [checkedRob, setCheckedRob] = useState<string[]>(["rob-copula", "rob-cvpat"]);

  // Tab 4: 6-Stage Prompt Kit
  const [selectedPromptId, setSelectedPromptId] = useState(SEM_AI_PROMPT_KIT[0].id);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const t = (vi: string, en: string, zh: string) => tx(languageMode, { vi, en, zh });

  const recommendation = useMemo(() => recommendSemEngine(dec), [dec]);
  const generatedSyntax = useMemo(
    () =>
      buildSemSyntax({
        xName,
        mName,
        yName,
        itemsPerConstruct,
        target: syntaxTarget,
      }),
    [xName, mName, yName, itemsPerConstruct, syntaxTarget]
  );

  const auditList = useMemo(() => auditSemOutputs(metrics), [metrics]);
  const passCount = auditList.filter((a) => a.status === "pass").length;

  const topicDisplay =
    topic.trim() ||
    t(
      "Vai trò của cá nhân hóa AI đến sự hài lòng và gắn bó ứng dụng thương mại điện tử",
      "Role of AI personalization in e-commerce app satisfaction and retention",
      "AI 个性化推荐对电商应用满意度与持续使用意愿的影响"
    );

  const activePrompt =
    SEM_AI_PROMPT_KIT.find((p) => p.id === selectedPromptId) ?? SEM_AI_PROMPT_KIT[0];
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

  const handleDownloadSemAudit = () => {
    const md = [
      `# ${t("Báo cáo Kiểm toán Chỉ số SEM Chuẩn Q1", "Q1 SEM Output Benchmark Audit Report", "Q1 SEM 输出指标审计报告")}`,
      `- **Passed Benchmarks:** ${passCount}/${auditList.length}`,
      "",
      "| Metric | Value | Status | Q1 Benchmark | Assessment |",
      "|---|---|---|---|---|",
      ...auditList.map(
        (a) =>
          `| ${a.metric} | ${a.value} | **${a.status.toUpperCase()}** | ${a.benchmark} | ${t(a.noteVi, a.noteEn, a.noteZh)} |`
      ),
      buildLocalExportFooter(languageMode),
    ].join("\n");
    downloadTextFile(md, makeReportFilename("sem-q1-audit", topicDisplay, "md"));
  };

  return (
    <section className="no-print rounded-2xl bg-white dark:bg-slate-900 border-2 border-indigo-300/90 dark:border-indigo-800/80 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-indigo-50 via-white to-amber-50/70 dark:from-indigo-950/35 dark:via-slate-900 dark:to-amber-950/20 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-indigo-800 dark:text-indigo-300">
            <Sparkles size={13} />
            <span>
              {t(
                "Trạm Nâng cấp Chuyên sâu: CB-SEM & PLS-SEM trong Kỷ nguyên AI",
                "Flagship Upgrade: CB-SEM & PLS-SEM in the AI Era",
                "旗舰专项升级：AI 时代的 CB-SEM 与 PLS-SEM 实验室"
              )}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <GlossaryLink slug="heterotrait-monotrait-ratio-of-correlations-htmt" label="HTMT ↗" compact />
            <GlossaryLink slug="cvpat" label="CVPAT ↗" compact />
            <GlossaryLink slug="gaussian-copula" label="Copula ↗" compact />
            <GlossaryLink slug="micom-measurement-invariance-composite-models" label="MICOM ↗" compact />
          </div>
        </div>

        <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
          {t(
            "4 Công cụ Thực chiến: Chọn CB vs. PLS & Sinh Code · Kiểm toán Output Q1 · Độ bền R&R · Bộ Prompt 6 Bước",
            "4 Applied Modules: CB vs. PLS & Syntax · Output Auditor · R&R Robustness & AI Rules · 6-Stage Prompts",
            "4 大实战模块：CB/PLS 决策与代码生成 · 指标自动审计 · R&R 稳健性与 AI 边界 · 6 步 Prompt"
          )}
        </h2>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {(
            [
              {
                id: "selector" as SemStudioTab,
                icon: Compass,
                vi: "1. Chọn CB vs. PLS & Sinh Code",
                en: "1. CB vs. PLS & Code",
                zh: "1. CB/PLS 选型与代码",
              },
              {
                id: "auditor" as SemStudioTab,
                icon: ClipboardCheck,
                vi: "2. Kiểm toán Chỉ số Output (Live)",
                en: "2. Live Output Auditor",
                zh: "2. 指标实时审计",
              },
              {
                id: "robustness" as SemStudioTab,
                icon: ShieldCheck,
                vi: "3. Độ bền R&R & Ranh giới AI",
                en: "3. R&R Suite & AI Rules",
                zh: "3. R&R 稳健性与 AI 边界",
              },
              {
                id: "prompts" as SemStudioTab,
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
                    ? "bg-indigo-600 text-white border-indigo-600 shadow-2xs"
                    : "bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400"
                }`}
              >
                <Icon size={13} />
                <span>{t(tab.vi, tab.en, tab.zh)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: CB-SEM vs PLS-SEM DECISION + SYNTAX SCAFFOLDER */}
      {activeTab === "selector" && (
        <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 space-y-4 text-xs">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="font-bold text-slate-900 dark:text-white">
                {t("Chẩn đoán nhanh CB-SEM vs. PLS-SEM:", "CB-SEM vs. PLS-SEM Selector:", "CB-SEM 与 PLS-SEM 快速诊断：")}
              </div>
              <div>
                <label className="block font-semibold mb-1">{t("Mục tiêu chính:", "Primary Objective:", "核心研究目标：")}</label>
                <select
                  value={dec.goal}
                  onChange={(e) =>
                    setDec((p) => ({ ...p, goal: e.target.value as SemDecisionInput["goal"] }))
                  }
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                >
                  <option value="confirm-theory">{t("Khẳng định lý thuyết nền chín muồi", "Confirmatory theory testing", "成熟理论验证性检验")}</option>
                  <option value="predict-explore">{t("Dự báo ngoài mẫu / Khám phá lý thuyết", "Out-of-sample prediction / Exploration", "样本外预测 / 探索性建模")}</option>
                  <option value="both">{t("Kết hợp cả giải thích & dự báo", "Both explanation & prediction", "兼顾解释与预测")}</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={dec.hasFormative}
                    onChange={(e) => setDec((p) => ({ ...p, hasFormative: e.target.checked }))}
                  />
                  <span>{t("Có biến Formative", "Formative constructs", "含形成型构念")}</span>
                </label>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={dec.nonNormal}
                    onChange={(e) => setDec((p) => ({ ...p, nonNormal: e.target.checked }))}
                  />
                  <span>{t("Dữ liệu lệch chuẩn", "Non-normal data", "数据偏离正态")}</span>
                </label>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={dec.complexModel}
                    onChange={(e) => setDec((p) => ({ ...p, complexModel: e.target.checked }))}
                  />
                  <span>{t("Mô hình ≥ 6 biến / bậc cao", "Complex (≥ 6 constructs)", "复杂/高阶模型")}</span>
                </label>
                <div className="flex items-center gap-1.5">
                  <span>N =</span>
                  <input
                    type="number"
                    min={50}
                    max={5000}
                    value={dec.sampleSize}
                    onChange={(e) => setDec((p) => ({ ...p, sampleSize: Number(e.target.value) || 200 }))}
                    className="w-20 px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono font-bold"
                  />
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-indigo-50/80 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800 space-y-2">
              <div className="inline-block px-2.5 py-0.5 rounded-full bg-indigo-600 text-white font-mono text-[11px] font-bold">
                {t("Khuyến nghị:", "Recommended:", "推荐方案：")} {recommendation.engine}
              </div>
              <p className="text-slate-800 dark:text-slate-100 leading-relaxed">
                {t(recommendation.rationaleVi, recommendation.rationaleEn, recommendation.rationaleZh)}
              </p>
              <div className="text-[11px] text-indigo-800 dark:text-indigo-300 font-semibold">
                {t("Phần mềm tối ưu: ", "Recommended stack: ", "推荐软件栈：")}
                {t(recommendation.softwareVi, recommendation.softwareEn, recommendation.softwareZh)}
              </div>
            </div>

            {/* Custom Construct Names for Live Syntax */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2.5">
              <div className="font-bold text-slate-800 dark:text-slate-200">
                {t("Tùy biến tên biến tiềm ẩn (X → M → Y) để sinh mã lệnh:", "Customize Construct Names (X → M → Y):", "自定义潜变量名称（X → M → Y）即时生成代码：")}
              </div>
              <div className="grid grid-cols-3 gap-2">
                <input
                  value={xName}
                  onChange={(e) => setXName(e.target.value)}
                  placeholder="X"
                  className="px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-xs"
                />
                <input
                  value={mName}
                  onChange={(e) => setMName(e.target.value)}
                  placeholder="M"
                  className="px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-xs"
                />
                <input
                  value={yName}
                  onChange={(e) => setYName(e.target.value)}
                  placeholder="Y"
                  className="px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-xs"
                />
              </div>
              <div className="flex items-center gap-2">
                <span>{t("Số items / biến:", "Items / construct:", "每构念题项数：")}</span>
                <input
                  type="number"
                  min={3}
                  max={8}
                  value={itemsPerConstruct}
                  onChange={(e) => setItemsPerConstruct(Number(e.target.value) || 4)}
                  className="w-16 px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono font-bold"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden flex flex-col">
            <div className="px-4 py-2.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-indigo-300 inline-flex items-center gap-1.5">
                <Code2 size={14} />
                <span>{t("Mã lệnh SEM khớp đúng tên biến của bạn", "Custom SEM Syntax Matched to Your Constructs", "匹配您潜变量名称的 SEM 启动代码")}</span>
              </span>
              <div className="flex items-center gap-1.5">
                {(["seminr", "lavaan", "mplus"] as const).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setSyntaxTarget(k)}
                    className={`px-2.5 py-1 rounded text-[11px] font-mono uppercase font-bold cursor-pointer ${
                      syntaxTarget === k ? "bg-indigo-600 text-white" : "bg-slate-800 text-slate-300"
                    }`}
                  >
                    {k}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => copyItem("sem-syntax", generatedSyntax)}
                  className="px-2.5 py-1 rounded bg-slate-700 hover:bg-slate-600 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer ml-1"
                >
                  {copiedKey === "sem-syntax" ? <Check size={11} /> : <Copy size={11} />}
                  <span>Copy</span>
                </button>
              </div>
            </div>
            <pre className="p-4 text-xs font-mono text-slate-100 overflow-x-auto leading-relaxed flex-1">
              {generatedSyntax}
            </pre>
          </div>
        </div>
      )}

      {/* TAB 2: LIVE SEM OUTPUT BENCHMARK AUDITOR */}
      {activeTab === "auditor" && (
        <div className="p-5 sm:p-6 space-y-5">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
            {(
              [
                { k: "minLoading", label: "Min Loading", step: 0.01 },
                { k: "minCr", label: "Min CR", step: 0.01 },
                { k: "maxCr", label: "Max CR", step: 0.01 },
                { k: "minAve", label: "Min AVE", step: 0.01 },
                { k: "maxHtmt", label: "Max HTMT", step: 0.01 },
                { k: "maxVif", label: "Max Inner VIF", step: 0.1 },
                { k: "srmr", label: "SRMR", step: 0.005 },
                { k: "cfi", label: "CFI (CB-SEM)", step: 0.005 },
                { k: "rmsea", label: "RMSEA", step: 0.005 },
                { k: "q2Predict", label: "Q²_predict", step: 0.02 },
              ] as { k: keyof SemMetricInput; label: string; step: number }[]
            ).map((f) => (
              <div
                key={f.k}
                className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
              >
                <label className="block text-[10px] font-mono uppercase text-slate-500 font-bold mb-1">
                  {f.label}
                </label>
                <input
                  type="number"
                  step={f.step}
                  value={metrics[f.k]}
                  onChange={(e) =>
                    setMetrics((prev) => ({ ...prev, [f.k]: Number(e.target.value) }))
                  }
                  className="w-full px-2 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-xs font-bold"
                />
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 p-3.5 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/25 border border-indigo-200 dark:border-indigo-900 text-xs">
            <div>
              <strong>
                {t("Tổng kết Kiểm toán Q1:", "Q1 Benchmark Score:", "Q1 指标通过率：")}{" "}
                <span className="font-mono text-indigo-700 dark:text-indigo-300">
                  {passCount}/{auditList.length} PASS
                </span>
              </strong>
            </div>
            <button
              type="button"
              onClick={handleDownloadSemAudit}
              className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <Download size={12} />
              <span>{t("Tải Bảng Kiểm toán (.md)", "Download Audit (.md)", "下载审计表 (.md)")}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            {auditList.map((a) => (
              <div
                key={a.id}
                className={`p-3.5 rounded-xl border space-y-1.5 ${
                  a.status === "pass"
                    ? "bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900"
                    : a.status === "borderline"
                      ? "bg-amber-50/70 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900"
                      : "bg-rose-50/70 dark:bg-rose-950/20 border-rose-200 dark:border-rose-900"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="font-bold text-slate-900 dark:text-white inline-flex items-center gap-1.5">
                    <span>{a.metric}:</span>
                    <span className="font-mono">{a.value}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <GlossaryLink slug={a.dictSlug} compact />
                    <span
                      className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-bold uppercase ${
                        a.status === "pass"
                          ? "bg-emerald-600 text-white"
                          : a.status === "borderline"
                            ? "bg-amber-600 text-white"
                            : "bg-rose-600 text-white"
                      }`}
                    >
                      {a.status}
                    </span>
                  </div>
                </div>
                <div className="text-[10px] font-mono text-slate-500">{a.benchmark}</div>
                <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                  {t(a.noteVi, a.noteEn, a.noteZh)}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: R&R ROBUSTNESS SUITE & AI GOVERNANCE */}
      {activeTab === "robustness" && (
        <div className="p-5 sm:p-6 space-y-5">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <strong className="text-slate-900 dark:text-white">
                {t(
                  "6 Kiểm định Độ bền Bắt buộc để vượt vòng R&R Tạp chí Q1:",
                  "6 Mandatory R&R Robustness Checks for Q1 SEM Papers:",
                  "通过 Q1 审稿的 6 项必备 SEM 稳健性检验："
                )}
              </strong>
              <span className="font-mono font-bold text-indigo-700 dark:text-indigo-400">
                {checkedRob.length}/6
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              {SEM_ROBUSTNESS_ITEMS.map((item) => {
                const on = checkedRob.includes(item.id);
                return (
                  <label
                    key={item.id}
                    className={`p-3.5 rounded-xl border flex items-start gap-2.5 cursor-pointer transition ${
                      on
                        ? "bg-indigo-50/70 dark:bg-indigo-950/25 border-indigo-300 dark:border-indigo-800"
                        : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={on}
                      onChange={() =>
                        setCheckedRob((prev) =>
                          prev.includes(item.id)
                            ? prev.filter((x) => x !== item.id)
                            : [...prev, item.id]
                        )
                      }
                      className="mt-0.5 accent-indigo-600"
                    />
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5 font-bold text-slate-900 dark:text-white">
                        <span>{t(item.nameVi, item.nameEn, item.nameZh)}</span>
                        <GlossaryLink slug={item.dictSlug} compact />
                      </div>
                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                        {t(item.whyVi, item.whyEn, item.whyZh)}
                      </p>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          {/* AI Red-Yellow-Green Boundaries */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            {SEM_AI_GOVERNANCE.map((g) => (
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
            {SEM_AI_PROMPT_KIT.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedPromptId(p.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition ${
                  selectedPromptId === p.id
                    ? "bg-slate-900 dark:bg-indigo-600 text-white border-slate-900 dark:border-indigo-600"
                    : "bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400"
                }`}
              >
                {t(p.stepVi, p.stepEn, p.stepZh)}
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-slate-900 border border-slate-800 overflow-hidden">
            <div className="px-4 py-2.5 border-b border-slate-800 flex items-center justify-between gap-2">
              <span className="text-xs font-mono font-bold text-indigo-300">
                {t(activePrompt.stepVi, activePrompt.stepEn, activePrompt.stepZh)}
              </span>
              <button
                type="button"
                onClick={() => copyItem("sem-prompt", activePromptText)}
                className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                {copiedKey === "sem-prompt" ? <Check size={12} /> : <Copy size={12} />}
                <span>
                  {copiedKey === "sem-prompt"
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

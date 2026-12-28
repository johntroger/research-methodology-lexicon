"use client";

import React, { useMemo, useState } from "react";
import {
  Sparkles,
  GitCompareArrows,
  ClipboardCheck,
  ShieldCheck,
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
  routeDidEstimator,
  buildDidSyntax,
  DEFAULT_DID_AUDIT,
  auditDidCredibility,
  DID_AI_GOVERNANCE,
  DID_AI_PROMPT_KIT,
  type DidDesignInput,
  type DidAuditInput,
} from "@/lib/did-ai-studio-data";

interface DidAiStudioProps {
  languageMode: SupportedLanguage;
  topic?: string;
}

type DidStudioTab = "router" | "auditor" | "governance" | "prompts";

export default function DidAiStudio({
  languageMode,
  topic = "",
}: DidAiStudioProps) {
  const [activeTab, setActiveTab] = useState<DidStudioTab>("router");

  // Tab 1: Staggered Estimator Router + Syntax
  const [design, setDesign] = useState<DidDesignInput>({
    timing: "staggered",
    hasNeverTreated: true,
    fewTreatedUnits: false,
    highDimCovariates: true,
    prePeriods: 4,
  });
  const [dv, setDv] = useState("cost_of_capital");
  const [idCol, setIdCol] = useState("firm_id");
  const [timeCol, setTimeCol] = useState("year");
  const [firstTreatCol, setFirstTreatCol] = useState("first_treat_year");
  const [codeLang, setCodeLang] = useState<"r" | "stata" | "python">("r");

  // Tab 2: Live Credibility & HonestDiD Auditor
  const [didAudit, setDidAudit] = useState<DidAuditInput>(DEFAULT_DID_AUDIT);

  // Tab 4: 6-Stage Prompts
  const [selectedPromptId, setSelectedPromptId] = useState(DID_AI_PROMPT_KIT[0].id);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const t = (vi: string, en: string, zh: string) => tx(languageMode, { vi, en, zh });

  const routed = useMemo(() => routeDidEstimator(design), [design]);
  const generatedCode = useMemo(
    () =>
      buildDidSyntax({
        dv,
        idCol,
        timeCol,
        firstTreatCol,
        hasNeverTreated: design.hasNeverTreated,
        lang: codeLang,
      }),
    [dv, idCol, timeCol, firstTreatCol, design.hasNeverTreated, codeLang]
  );

  const auditRows = useMemo(() => auditDidCredibility(didAudit), [didAudit]);
  const passCount = auditRows.filter((r) => r.status === "pass").length;

  const topicDisplay =
    topic.trim() ||
    t(
      "Đánh giá tác động nhân quả của chính sách bắt buộc công bố ESG lên chi phí vốn doanh nghiệp ASEAN",
      "Causal impact of mandatory ESG disclosure regulation on ASEAN corporate cost of capital",
      "强制 ESG 信息披露政策对企业资本成本的因果效应（多期交错 DID）"
    );

  const activePrompt =
    DID_AI_PROMPT_KIT.find((p) => p.id === selectedPromptId) ?? DID_AI_PROMPT_KIT[0];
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
      `# ${t("Báo cáo Kiểm toán Staggered DID & HonestDiD Chuẩn Q1", "Q1 Staggered DID & HonestDiD Credibility Audit", "Q1 交错 DID 与 HonestDiD 可信度审计报告")}`,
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
    downloadTextFile(md, makeReportFilename("did-honestdid-audit", topicDisplay, "md"));
  };

  return (
    <section className="no-print rounded-2xl bg-white dark:bg-slate-900 border-2 border-orange-300/90 dark:border-orange-800/80 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-orange-50 via-white to-amber-50/70 dark:from-orange-950/35 dark:via-slate-900 dark:to-amber-950/20 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-orange-800 dark:text-orange-300">
            <Sparkles size={13} />
            <span>
              {t(
                "Trạm Nâng cấp Chuyên sâu: Sai phân kép (Staggered DID) trong Kỷ nguyên AI",
                "Flagship Upgrade: Modern Staggered DID & HonestDiD in the AI Era",
                "旗舰专项升级：AI 时代的交错双重差分（DID）实验室"
              )}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <GlossaryLink slug="callaway-santanna-staggered-did" label="CS-DID ↗" compact />
            <GlossaryLink slug="honestdid-parallel-trends-sensitivity" label="HonestDiD ↗" compact />
            <GlossaryLink slug="synthetic-difference-in-differences-sdid" label="SDID ↗" compact />
            <GlossaryLink slug="goodman-bacon-decomposition" label="Bacon ↗" compact />
          </div>
        </div>

        <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
          {t(
            "4 Công cụ Thực chiến: Định tuyến Ước lượng DID & Sinh Code · Kiểm toán HonestDiD/Bacon · Ranh giới AI · Bộ Prompt 6 Bước",
            "4 Applied Modules: Staggered Estimator Router · HonestDiD/Bacon Auditor · AI Rules · 6-Stage Prompts",
            "4 大实战模块：交错估计量选型与代码 · HonestDiD/Bacon 审计 · AI 合规边界 · 6 步 Prompt"
          )}
        </h2>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {(
            [
              {
                id: "router" as DidStudioTab,
                icon: GitCompareArrows,
                vi: "1. Chọn Ước lượng DID & Sinh Code",
                en: "1. DID Router & Code",
                zh: "1. DID 选型与代码",
              },
              {
                id: "auditor" as DidStudioTab,
                icon: ClipboardCheck,
                vi: "2. Kiểm toán HonestDiD / Bacon",
                en: "2. HonestDiD & Bacon Auditor",
                zh: "2. HonestDiD 与 Bacon 审计",
              },
              {
                id: "governance" as DidStudioTab,
                icon: ShieldCheck,
                vi: "3. Ranh giới AI (Đỏ–Vàng–Xanh)",
                en: "3. AI Governance Matrix",
                zh: "3. AI 合规红黄绿边界",
              },
              {
                id: "prompts" as DidStudioTab,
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
                    ? "bg-orange-600 text-white border-orange-600 shadow-2xs"
                    : "bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-orange-400"
                }`}
              >
                <Icon size={13} />
                <span>{t(tab.vi, tab.en, tab.zh)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: STAGGERED DID ROUTER & SYNTAX */}
      {activeTab === "router" && (
        <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 text-xs">
          <div className="lg:col-span-5 space-y-4">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="font-bold text-slate-900 dark:text-white">
                {t("Cấu trúc Chính sách & Thiết kế DID:", "Policy Rollout & DID Structure:", "政策实施结构与 DID 选型：")}
              </div>
              <div>
                <label className="block font-semibold mb-1">{t("Lịch trình can thiệp:", "Treatment Timing:", "政策冲击时序：")}</label>
                <select
                  value={design.timing}
                  onChange={(e) =>
                    setDesign((p) => ({ ...p, timing: e.target.value as DidDesignInput["timing"] }))
                  }
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                >
                  <option value="canonical-2x2">{t("Đồng loạt 1 thời điểm (Canonical DID)", "Simultaneous single date", "单一时点同步冲击")}</option>
                  <option value="staggered">{t("Lệch pha nhiều năm (Staggered Adoption)", "Staggered multi-wave rollout", "多期交错实施（Staggered）")}</option>
                  <option value="continuous-dose">{t("Cường độ liên tục (Continuous Dose)", "Continuous treatment intensity", "连续强度冲击（Continuous Dose）")}</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" checked={design.hasNeverTreated} onChange={(e) => setDesign((p) => ({ ...p, hasNeverTreated: e.target.checked }))} />
                  <span>{t("Có nhóm chưa bao giờ bị tác động (Never-treated)", "Has never-treated control group", "存在永未处理对照组")}</span>
                </label>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" checked={design.fewTreatedUnits} onChange={(e) => setDesign((p) => ({ ...p, fewTreatedUnits: e.target.checked }))} />
                  <span>{t("Ít đơn vị xử lý (≤ 10 tỉnh/DN — cân nhắc SDID)", "Few treated units (≤ 10 — consider SDID)", "处理单元较少（≤ 10 — 考虑 SDID）")}</span>
                </label>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" checked={design.highDimCovariates} onChange={(e) => setDesign((p) => ({ ...p, highDimCovariates: e.target.checked }))} />
                  <span>{t("Nhiều biến tiền xử lý (DoubleML / DR-DID)", "High-dimensional pre-treatment controls", "含高维事前控制变量（DoubleML）")}</span>
                </label>
              </div>
              <div className="flex items-center gap-2">
                <span>{t("Số kỳ trước can thiệp (Pre-periods):", "Pre-treatment periods:", "政策前观测期数：")}</span>
                <input
                  type="number"
                  min={1}
                  max={50}
                  value={design.prePeriods}
                  onChange={(e) => setDesign((p) => ({ ...p, prePeriods: Number(e.target.value) || 3 }))}
                  className="w-16 px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono font-bold"
                />
              </div>
            </div>

            <div className="p-4 rounded-xl bg-orange-50/80 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-800 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-orange-600 text-white font-mono text-[10px] font-bold">
                  {routed.estimator}
                </span>
                {routed.twfeDanger && (
                  <span className="px-2 py-0.5 rounded-full bg-rose-600 text-white font-mono text-[10px] font-bold">
                    AVOID NAIVE TWFE
                  </span>
                )}
              </div>
              <p className="text-slate-800 dark:text-slate-100 leading-relaxed">
                {t(routed.rationaleVi, routed.rationaleEn, routed.rationaleZh)}
              </p>
              <div className="text-[11px] text-orange-900 dark:text-orange-200">
                <strong>Control Group: </strong>
                {t(routed.controlGroupVi, routed.controlGroupEn, routed.controlGroupZh)}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="font-bold text-slate-800 dark:text-slate-200">
                {t("Tên cột dữ liệu DID để sinh mã lệnh:", "DID Column Names for Code:", "自定义 DID 列名实时生成代码：")}
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input value={dv} onChange={(e) => setDv(e.target.value)} placeholder="Outcome Y" className="px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-xs" />
                <input value={idCol} onChange={(e) => setIdCol(e.target.value)} placeholder="Unit ID" className="px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-xs" />
                <input value={timeCol} onChange={(e) => setTimeCol(e.target.value)} placeholder="Time Col" className="px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-xs" />
                <input value={firstTreatCol} onChange={(e) => setFirstTreatCol(e.target.value)} placeholder="First Treat Year" className="px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-xs" />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden flex flex-col">
            <div className="px-4 py-2.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-orange-300 inline-flex items-center gap-1.5">
                <Code2 size={14} />
                <span>{t("Mã lệnh Staggered DID + HonestDiD tái lập", "Reproducible Staggered DID & HonestDiD Code", "可复现交错 DID 与 HonestDiD 启动代码")}</span>
              </span>
              <div className="flex items-center gap-1.5">
                {(["r", "stata", "python"] as const).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setCodeLang(k)}
                    className={`px-2.5 py-1 rounded text-[11px] font-mono uppercase font-bold cursor-pointer ${
                      codeLang === k ? "bg-orange-600 text-white" : "bg-slate-800 text-slate-300"
                    }`}
                  >
                    {k}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => copyItem("did-code", generatedCode)}
                  className="px-2.5 py-1 rounded bg-slate-700 hover:bg-slate-600 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer ml-1"
                >
                  {copiedKey === "did-code" ? <Check size={11} /> : <Copy size={11} />}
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

      {/* TAB 2: LIVE HONESTDID & BACON AUDITOR */}
      {activeTab === "auditor" && (
        <div className="p-5 sm:p-6 space-y-5">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 text-xs">
            {(
              [
                { k: "preTrendJointP", label: "Pre-Trend p", step: 0.02 },
                { k: "honestMbarBreakdown", label: "HonestDiD M̄*", step: 0.1 },
                { k: "baconForbiddenWeightPct", label: "Bacon Wt (%)", step: 2 },
                { k: "placeboInTimeP", label: "Placebo p", step: 0.02 },
                { k: "clustersCount", label: "Clusters (G)", step: 1 },
                { k: "anticipationLead1P", label: "Lead t−1 p", step: 0.02 },
              ] as { k: keyof DidAuditInput; label: string; step: number }[]
            ).map((f) => (
              <div key={f.k} className="p-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <label className="block text-[10px] font-mono uppercase text-slate-500 font-bold mb-1">
                  {f.label}
                </label>
                <input
                  type="number"
                  step={f.step}
                  value={didAudit[f.k]}
                  onChange={(e) => setDidAudit((p) => ({ ...p, [f.k]: Number(e.target.value) }))}
                  className="w-full px-1.5 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-xs font-bold"
                />
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 p-3.5 rounded-xl bg-orange-50/70 dark:bg-orange-950/25 border border-orange-200 dark:border-orange-900 text-xs">
            <strong>
              {t("Tổng kết Kiểm toán Định danh DID:", "DID Identification Score:", "DID 因果识别通过率：")}{" "}
              <span className="font-mono text-orange-700 dark:text-orange-300">
                {passCount}/{auditRows.length} PASS
              </span>
            </strong>
            <button
              type="button"
              onClick={handleDownloadAudit}
              className="px-3 py-1 rounded-lg bg-orange-600 hover:bg-orange-700 text-white font-bold inline-flex items-center gap-1 cursor-pointer"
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
          {DID_AI_GOVERNANCE.map((g) => (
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
            {DID_AI_PROMPT_KIT.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedPromptId(p.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition ${
                  selectedPromptId === p.id
                    ? "bg-slate-900 dark:bg-orange-600 text-white border-slate-900 dark:border-orange-600"
                    : "bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-orange-400"
                }`}
              >
                {t(p.stepVi, p.stepEn, p.stepZh)}
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-slate-900 border border-slate-800 overflow-hidden">
            <div className="px-4 py-2.5 border-b border-slate-800 flex items-center justify-between gap-2">
              <span className="text-xs font-mono font-bold text-orange-300">
                {t(activePrompt.stepVi, activePrompt.stepEn, activePrompt.stepZh)}
              </span>
              <button
                type="button"
                onClick={() => copyItem("did-prompt", activePromptText)}
                className="px-3 py-1 rounded-lg bg-orange-600 hover:bg-orange-500 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                {copiedKey === "did-prompt" ? <Check size={12} /> : <Copy size={12} />}
                <span>
                  {copiedKey === "did-prompt"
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

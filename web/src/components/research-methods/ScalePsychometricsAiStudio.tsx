"use client";

import React, { useMemo, useState } from "react";
import {
  Sparkles,
  Scale,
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
  computeContentValidity,
  computeLexicalJangleOverlap,
  PYTHON_EMBEDDING_JANGLE_CODE,
  DEFAULT_PSYCHOMETRIC_INPUT,
  auditPsychometrics,
  SCALE_AI_GOVERNANCE,
  SCALE_AI_PROMPT_KIT,
  type ContentValInput,
  type PsychometricInput,
} from "@/lib/scale-psychometrics-studio-data";

interface ScalePsychometricsAiStudioProps {
  languageMode: SupportedLanguage;
  topic?: string;
}

type ScaleStudioTab = "content-jangle" | "auditor" | "governance" | "prompts";

export default function ScalePsychometricsAiStudio({
  languageMode,
  topic = "",
}: ScalePsychometricsAiStudioProps) {
  const [activeTab, setActiveTab] = useState<ScaleStudioTab>("content-jangle");

  // Tab 1: Content Validity (I-CVI / Colquitt p_sa & c_sv) + Jangle Check
  const [cv, setCv] = useState<ContentValInput>({
    expertsN: 8,
    relevantCount: 7,
    judgesN: 30,
    correctAssignNc: 26,
    highestWrongNo: 3,
  });
  const [newScaleDraft, setNewScaleDraft] = useState(
    "I question the truthfulness of AI-generated product claims.\nI double-check information created by generative AI before purchasing."
  );
  const [orbitingDraft, setOrbitingDraft] = useState(
    "I am generally skeptical of online advertising claims.\nI rarely trust promotional messages on social media."
  );

  // Tab 2: Live Psychometric Auditor
  const [psy, setPsy] = useState<PsychometricInput>(DEFAULT_PSYCHOMETRIC_INPUT);

  // Tab 4: 6-Stage Prompts
  const [selectedPromptId, setSelectedPromptId] = useState(SCALE_AI_PROMPT_KIT[0].id);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const t = (vi: string, en: string, zh: string) => tx(languageMode, { vi, en, zh });

  const cvOut = useMemo(() => computeContentValidity(cv), [cv]);
  const janglePct = useMemo(
    () => computeLexicalJangleOverlap(newScaleDraft, orbitingDraft),
    [newScaleDraft, orbitingDraft]
  );

  const psyRows = useMemo(() => auditPsychometrics(psy), [psy]);
  const passCount = psyRows.filter((r) => r.status === "pass").length;

  const topicDisplay =
    topic.trim() ||
    t(
      "Xây dựng và thẩm định thang đo Mức độ hoài nghi nội dung do AI tạo ra (AI Content Skepticism)",
      "Development and validation of an AI Content Skepticism scale",
      "AI 生成内容怀疑度（AI Content Skepticism）量表的开发与验证"
    );

  const activePrompt =
    SCALE_AI_PROMPT_KIT.find((p) => p.id === selectedPromptId) ?? SCALE_AI_PROMPT_KIT[0];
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

  const handleDownloadPsyAudit = () => {
    const md = [
      `# ${t("Báo cáo Kiểm toán Thang đo (EFA / CFA / IRT / Invariance)", "Q1 Scale Development & Psychometric Audit Report", "Q1 量表开发与心理测量审计报告")}`,
      `- **Passed Checks:** ${passCount}/${psyRows.length}`,
      "",
      "| Metric | Value | Status | Benchmark | Assessment |",
      "|---|---|---|---|---|",
      ...psyRows.map(
        (r) =>
          `| ${r.metric} | ${r.value} | **${r.status.toUpperCase()}** | ${r.benchmark} | ${t(r.noteVi, r.noteEn, r.noteZh)} |`
      ),
      buildLocalExportFooter(languageMode),
    ].join("\n");
    downloadTextFile(md, makeReportFilename("scale-psychometric-audit", topicDisplay, "md"));
  };

  return (
    <section className="no-print rounded-2xl bg-white dark:bg-slate-900 border-2 border-violet-300/90 dark:border-violet-800/80 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-violet-50 via-white to-fuchsia-50/70 dark:from-violet-950/35 dark:via-slate-900 dark:to-fuchsia-950/20 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-violet-800 dark:text-violet-300">
            <Sparkles size={13} />
            <span>
              {t(
                "Trạm Nâng cấp Chuyên sâu: Phát triển Thang đo & IRT trong Kỷ nguyên AI",
                "Flagship Upgrade: Scale Development & Psychometrics in the AI Era",
                "旗舰专项升级：AI 时代的量表开发与心理测量实验室"
              )}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <GlossaryLink slug="jingle-jangle-fallacies" label="Jangle Fallacy ↗" compact />
            <GlossaryLink slug="q-sorting-content-validity" label="p_sa / c_sv ↗" compact />
            <GlossaryLink slug="mcdonalds-omega-omega-total-hierarchical" label="McDonald's ω ↗" compact />
            <GlossaryLink slug="graded-response-model-grm" label="IRT GRM ↗" compact />
          </div>
        </div>

        <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
          {t(
            "4 Công cụ Thực chiến: Tính CVI & Colquitt p_sa/c_sv · Kiểm toán EFA/CFA/IRT · Ranh giới AI · Bộ Prompt 6 Bước",
            "4 Applied Modules: CVI & Colquitt/Jangle · EFA/CFA/IRT Auditor · AI Rules · 6-Stage Prompts",
            "4 大实战模块：CVI 与 Colquitt/Jangle 计算 · EFA/CFA/IRT 审计 · AI 合规边界 · 6 步 Prompt"
          )}
        </h2>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {(
            [
              {
                id: "content-jangle" as ScaleStudioTab,
                icon: Scale,
                vi: "1. Tính CVI, p_sa/c_sv & Jangle",
                en: "1. CVI, p_sa/c_sv & Jangle",
                zh: "1. CVI、p_sa/c_sv 与 Jangle",
              },
              {
                id: "auditor" as ScaleStudioTab,
                icon: ClipboardCheck,
                vi: "2. Kiểm toán EFA/CFA/IRT (Live)",
                en: "2. EFA/CFA/IRT Auditor",
                zh: "2. EFA/CFA/IRT 审计",
              },
              {
                id: "governance" as ScaleStudioTab,
                icon: ShieldCheck,
                vi: "3. Ranh giới AI (Đỏ–Vàng–Xanh)",
                en: "3. AI Governance Matrix",
                zh: "3. AI 合规红黄绿边界",
              },
              {
                id: "prompts" as ScaleStudioTab,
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
                    ? "bg-violet-600 text-white border-violet-600 shadow-2xs"
                    : "bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-violet-400"
                }`}
              >
                <Icon size={13} />
                <span>{t(tab.vi, tab.en, tab.zh)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: CVI / COLQUITT p_sa & c_sv + JANGLE OVERLAP */}
      {activeTab === "content-jangle" && (
        <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 text-xs">
          <div className="lg:col-span-6 space-y-4">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="font-bold text-slate-900 dark:text-white">
                {t(
                  "Bộ tính Thẩm định Nội dung Định lượng (I-CVI, Lawshe CVR & Colquitt p_sa / c_sv):",
                  "Quantitative Content Validity Calculator (I-CVI, CVR & Colquitt p_sa / c_sv):",
                  "定量内容效度计算器（I-CVI、Lawshe CVR 与 Colquitt p_sa / c_sv）："
                )}
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[10px] font-mono text-slate-500">
                    {t("Tổng chuyên gia (N)", "Total SMEs (N)", "专家总数 (N)")}
                  </label>
                  <input
                    type="number"
                    min={3}
                    max={50}
                    value={cv.expertsN}
                    onChange={(e) => setCv((p) => ({ ...p, expertsN: Number(e.target.value) || 5 }))}
                    className="w-full px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-slate-500">
                    {t("Số chuyên gia chấm 3–4 (n_e)", "Relevant ratings (n_e)", "评为相关人数 (n_e)")}
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={cv.expertsN}
                    value={cv.relevantCount}
                    onChange={(e) => setCv((p) => ({ ...p, relevantCount: Number(e.target.value) || 0 }))}
                    className="w-full px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-slate-500">
                    {t("Mẫu Q-Sort (J)", "Q-Sort Judges (J)", "Q-Sort 评委数 (J)")}
                  </label>
                  <input
                    type="number"
                    min={5}
                    max={200}
                    value={cv.judgesN}
                    onChange={(e) => setCv((p) => ({ ...p, judgesN: Number(e.target.value) || 20 }))}
                    className="w-full px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-slate-500">
                    {t("Gán đúng (n_c) / Nhầm cao nhất (n_o)", "Correct (n_c) / Max wrong (n_o)", "正确归类 (n_c) / 最高误归 (n_o)")}
                  </label>
                  <div className="flex gap-1.5">
                    <input
                      type="number"
                      min={0}
                      max={cv.judgesN}
                      value={cv.correctAssignNc}
                      onChange={(e) => setCv((p) => ({ ...p, correctAssignNc: Number(e.target.value) || 0 }))}
                      className="w-1/2 px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono font-bold"
                    />
                    <input
                      type="number"
                      min={0}
                      max={cv.judgesN}
                      value={cv.highestWrongNo}
                      onChange={(e) => setCv((p) => ({ ...p, highestWrongNo: Number(e.target.value) || 0 }))}
                      className="w-1/2 px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono font-bold"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2 pt-1 text-center">
                {[
                  { k: "I-CVI", v: cvOut.icvi.toFixed(2), ok: cvOut.icviPass },
                  { k: "CVR", v: cvOut.cvr.toFixed(2), ok: cvOut.cvr >= 0.62 },
                  { k: "p_sa", v: cvOut.psa.toFixed(2), ok: cvOut.psa >= 0.82 },
                  { k: "c_sv", v: cvOut.csv.toFixed(2), ok: cvOut.csv >= 0.61 },
                ].map((m) => (
                  <div
                    key={m.k}
                    className={`p-2 rounded-lg border ${
                      m.ok
                        ? "bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800"
                        : "bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800"
                    }`}
                  >
                    <div className="text-[10px] font-mono text-slate-500">{m.k}</div>
                    <div className="text-sm font-mono font-bold text-slate-900 dark:text-white">{m.v}</div>
                  </div>
                ))}
              </div>
              <div className="p-2.5 rounded-lg bg-violet-50 dark:bg-violet-950/30 border border-violet-200 dark:border-violet-800 font-semibold text-violet-900 dark:text-violet-200">
                {t(cvOut.colquittGradeVi, cvOut.colquittGradeEn, cvOut.colquittGradeZh)}
              </div>
            </div>

            {/* Lexical Jangle Overlap Preview */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="flex items-center justify-between gap-2 font-bold text-slate-900 dark:text-white">
                <span>
                  {t("Kiểm tra nhanh trùng lặp từ vựng (Jangle Pre-Check):", "Quick Lexical Jangle Pre-Check:", "快速词面构念重叠预检（Jangle）：")}
                </span>
                <span className="font-mono text-violet-700 dark:text-violet-300">
                  Overlap: {janglePct}%
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <textarea
                  rows={3}
                  value={newScaleDraft}
                  onChange={(e) => setNewScaleDraft(e.target.value)}
                  className="p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px]"
                  placeholder="New scale items..."
                />
                <textarea
                  rows={3}
                  value={orbitingDraft}
                  onChange={(e) => setOrbitingDraft(e.target.value)}
                  className="p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px]"
                  placeholder="Orbiting scale items..."
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden flex flex-col">
            <div className="px-4 py-2.5 border-b border-slate-800 flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-violet-300 inline-flex items-center gap-1.5">
                <Code2 size={14} />
                <span>{t("Python Sentence-Transformers: Sàng lọc Jangle Fallacy", "Python Sentence-Transformers: Embedding Jangle Audit", "Python 语义嵌入：Jangle 谬误预筛脚本")}</span>
              </span>
              <button
                type="button"
                onClick={() => copyItem("jangle-py", PYTHON_EMBEDDING_JANGLE_CODE)}
                className="px-2.5 py-1 rounded bg-violet-600 hover:bg-violet-500 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                {copiedKey === "jangle-py" ? <Check size={11} /> : <Copy size={11} />}
                <span>Copy</span>
              </button>
            </div>
            <pre className="p-4 text-xs font-mono text-slate-100 overflow-x-auto leading-relaxed flex-1">
              {PYTHON_EMBEDDING_JANGLE_CODE}
            </pre>
          </div>
        </div>
      )}

      {/* TAB 2: LIVE PSYCHOMETRIC AUDITOR */}
      {activeTab === "auditor" && (
        <div className="p-5 sm:p-6 space-y-5">
          <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2.5 text-xs">
            {(
              [
                { k: "kmo", label: "KMO", step: 0.01 },
                { k: "minEfaLoading", label: "EFA Load", step: 0.02 },
                { k: "cfaCfi", label: "CFA CFI", step: 0.005 },
                { k: "cfaRmsea", label: "RMSEA", step: 0.005 },
                { k: "omega", label: "Omega ω", step: 0.01 },
                { k: "ave", label: "AVE", step: 0.01 },
                { k: "htmt", label: "HTMT", step: 0.01 },
                { k: "deltaCfiInvariance", label: "ΔCFI Inv", step: 0.002 },
                { k: "irtDiscrimA", label: "IRT a", step: 0.05 },
              ] as { k: keyof PsychometricInput; label: string; step: number }[]
            ).map((f) => (
              <div key={f.k} className="p-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <label className="block text-[10px] font-mono uppercase text-slate-500 font-bold mb-1">
                  {f.label}
                </label>
                <input
                  type="number"
                  step={f.step}
                  value={psy[f.k]}
                  onChange={(e) => setPsy((p) => ({ ...p, [f.k]: Number(e.target.value) }))}
                  className="w-full px-1.5 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-xs font-bold"
                />
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 p-3.5 rounded-xl bg-violet-50/70 dark:bg-violet-950/25 border border-violet-200 dark:border-violet-900 text-xs">
            <strong>
              {t("Tổng kết Kiểm toán Trắc lượng Q1:", "Psychometric Q1 Score:", "心理测量 Q1 达标率：")}{" "}
              <span className="font-mono text-violet-700 dark:text-violet-300">
                {passCount}/{psyRows.length} PASS
              </span>
            </strong>
            <button
              type="button"
              onClick={handleDownloadPsyAudit}
              className="px-3 py-1 rounded-lg bg-violet-600 hover:bg-violet-700 text-white font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <Download size={12} />
              <span>{t("Tải Báo cáo (.md)", "Download (.md)", "下载报告 (.md)")}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
            {psyRows.map((r) => (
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
          {SCALE_AI_GOVERNANCE.map((g) => (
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
            {SCALE_AI_PROMPT_KIT.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedPromptId(p.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition ${
                  selectedPromptId === p.id
                    ? "bg-slate-900 dark:bg-violet-600 text-white border-slate-900 dark:border-violet-600"
                    : "bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-violet-400"
                }`}
              >
                {t(p.stepVi, p.stepEn, p.stepZh)}
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-slate-900 border border-slate-800 overflow-hidden">
            <div className="px-4 py-2.5 border-b border-slate-800 flex items-center justify-between gap-2">
              <span className="text-xs font-mono font-bold text-violet-300">
                {t(activePrompt.stepVi, activePrompt.stepEn, activePrompt.stepZh)}
              </span>
              <button
                type="button"
                onClick={() => copyItem("scale-prompt", activePromptText)}
                className="px-3 py-1 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                {copiedKey === "scale-prompt" ? <Check size={12} /> : <Copy size={12} />}
                <span>
                  {copiedKey === "scale-prompt"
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

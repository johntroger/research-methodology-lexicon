"use client";

import React, { useMemo, useState } from "react";
import {
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Ban,
  ShieldCheck,
  Bot,
  Terminal,
  Copy,
  Check,
  Download,
  ClipboardCheck,
} from "lucide-react";
import { tx, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import {
  buildLocalExportFooter,
  downloadTextFile,
  makeReportFilename,
} from "@/lib/export-report";
import {
  SAMPLE_FLAWED_ITEMS,
  auditSurveyItems,
  SURVEY_AI_GOVERNANCE,
  ANTIBOT_LAYERS,
  ATTENTION_CHECK_TEMPLATES,
  SURVEY_AI_PROMPT_KIT,
} from "@/lib/survey-ai-studio-data";

interface SurveyAiStudioProps {
  languageMode: SupportedLanguage;
  topic?: string;
}

type StudioTab = "auditor" | "governance" | "antibot" | "prompts";

export default function SurveyAiStudio({
  languageMode,
  topic = "",
}: SurveyAiStudioProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>("auditor");
  const [draftItems, setDraftItems] = useState<string>(
    SAMPLE_FLAWED_ITEMS[languageMode]
  );
  const [checkedLayers, setCheckedLayers] = useState<string[]>([
    "ab-honeypot",
    "ab-paste",
    "ab-iri",
    "ab-speeding",
    "ab-longstring",
  ]);
  const [targetFinalN, setTargetFinalN] = useState<number>(350);
  const [expectedScreenoutPct, setExpectedScreenoutPct] = useState<number>(18);
  const [selectedPromptId, setSelectedPromptId] = useState<string>(
    SURVEY_AI_PROMPT_KIT[0].id
  );
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const t = (vi: string, en: string, zh: string) => tx(languageMode, { vi, en, zh });

  const auditResults = useMemo(() => auditSurveyItems(draftItems), [draftItems]);
  const avgClarity = useMemo(() => {
    if (auditResults.length === 0) return 0;
    return Math.round(
      auditResults.reduce((s, r) => s + r.clarityScore, 0) / auditResults.length
    );
  }, [auditResults]);

  const grossFieldN = useMemo(() => {
    const keepRate = Math.max(0.4, 1 - expectedScreenoutPct / 100);
    return Math.ceil(targetFinalN / keepRate);
  }, [targetFinalN, expectedScreenoutPct]);

  const topicDisplay =
    topic.trim() ||
    t(
      "Tác động của Greenwashing đến niềm tin thương hiệu xanh và ý định mua lại của Gen Z",
      "Impact of greenwashing on Gen Z green brand trust and repurchase intention",
      "漂绿行为对 Z 世代绿色品牌信任与复购意愿的影响"
    );

  const activePromptObj =
    SURVEY_AI_PROMPT_KIT.find((p) => p.id === selectedPromptId) ??
    SURVEY_AI_PROMPT_KIT[0];
  const activePromptText = t(
    activePromptObj.promptVi,
    activePromptObj.promptEn,
    activePromptObj.promptZh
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

  const toggleLayer = (id: string) => {
    setCheckedLayers((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleDownloadAuditReport = () => {
    const md = [
      `# ${t("Báo cáo Kiểm toán Bảng hỏi Khảo sát × AI", "AI-Era Survey Questionnaire Audit Report", "AI 时代问卷题项审计报告")}`,
      `- **Items Audited:** ${auditResults.length} | **Average Clarity Score:** ${avgClarity}/100`,
      "",
      ...auditResults.map(
        (r) =>
          `### ${r.index}. "${r.text}" (${r.clarityScore}/100)\n` +
          (r.flaws.length === 0
            ? `- ✅ ${t("Không phát hiện lỗi câu chữ nghiêm trọng.", "No major wording flaws detected.", "未检测到明显措辞缺陷。")}`
            : r.flaws
                .map(
                  (f) =>
                    `- **${t(f.labelVi, f.labelEn, f.labelZh)}**: ${t(f.fixVi, f.fixEn, f.fixZh)}`
                )
                .join("\n"))
      ),
      buildLocalExportFooter(languageMode),
    ].join("\n");
    downloadTextFile(md, makeReportFilename("survey-item-audit", topicDisplay, "md"));
  };

  return (
    <section className="no-print rounded-2xl bg-white dark:bg-slate-900 border-2 border-amber-300/90 dark:border-amber-800/80 shadow-sm overflow-hidden">
      {/* Studio Header */}
      <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-amber-50 via-white to-cyan-50/70 dark:from-amber-950/35 dark:via-slate-900 dark:to-cyan-950/25 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-amber-800 dark:text-amber-300">
            <Sparkles size={13} />
            <span>
              {t(
                "Trạm Nâng cấp Chuyên sâu: Khảo sát Định lượng trong Kỷ nguyên AI",
                "Flagship Upgrade: Quantitative Survey Research in the AI Era",
                "旗舰专项升级：AI 时代的定量问卷调查实验室"
              )}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <GlossaryLink slug="total-survey-error-tse" label="TSE ↗" compact />
            <GlossaryLink slug="silicon-sampling-synthetic-respondents" label="Silicon Sampling ↗" compact />
            <GlossaryLink slug="attention-check-instructed-response-item" label="IRI ↗" compact />
          </div>
        </div>

        <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
          {t(
            "4 Công cụ Thực chiến: Kiểm toán Bảng hỏi · Ma trận Ranh giới AI · Phòng vệ Bot LLM · Bộ Prompt 6 Bước",
            "4 Applied Modules: Item Auditor · AI Governance Matrix · Anti-Bot Protocol · 6-Stage Prompt Kit",
            "4 大实战模块：题项自动审计 · AI 红黄绿合规矩阵 · LLM 机器人防御 · 6 步 Prompt 与披露声明"
          )}
        </h2>

        {/* 4 Studio Tabs */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {(
            [
              {
                id: "auditor" as StudioTab,
                icon: ClipboardCheck,
                vi: "1. Kiểm toán Câu hỏi (Live)",
                en: "1. Live Item Auditor",
                zh: "1. 题项实时审计",
              },
              {
                id: "governance" as StudioTab,
                icon: ShieldCheck,
                vi: "2. Ma trận Ranh giới AI (Đỏ–Vàng–Xanh)",
                en: "2. AI Traffic-Light Matrix",
                zh: "2. AI 合规红黄绿矩阵",
              },
              {
                id: "antibot" as StudioTab,
                icon: Bot,
                vi: "3. Phòng vệ Bot & LLM-Respondents",
                en: "3. Anti-Bot & Hygiene",
                zh: "3. 防机器人与清洗协议",
              },
              {
                id: "prompts" as StudioTab,
                icon: Terminal,
                vi: "4. Bộ Prompt 6 Bước & Khai báo AAPOR",
                en: "4. 6-Stage Prompts & AAPOR",
                zh: "4. 6 步 Prompt 与披露模板",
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
                    ? "bg-amber-600 text-white border-amber-600 shadow-2xs"
                    : "bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-400"
                }`}
              >
                <Icon size={13} />
                <span>{t(tab.vi, tab.en, tab.zh)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: LIVE QUESTIONNAIRE ITEM AUDITOR */}
      {activeTab === "auditor" && (
        <div className="p-5 sm:p-6 space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-5 space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  {t(
                    "Dán các câu hỏi khảo sát dự thảo (mỗi dòng 1 câu):",
                    "Paste draft questionnaire items (1 item per line):",
                    "粘贴问卷初稿题项（每行 1 题）："
                  )}
                </span>
                <button
                  type="button"
                  onClick={() => setDraftItems(SAMPLE_FLAWED_ITEMS[languageMode])}
                  className="text-amber-700 dark:text-amber-400 font-semibold hover:underline cursor-pointer"
                >
                  {t("Nạp 5 câu mẫu lỗi", "Load 5 flawed samples", "载入 5 道缺陷示例题")}
                </button>
              </div>
              <textarea
                rows={9}
                value={draftItems}
                onChange={(e) => setDraftItems(e.target.value)}
                className="w-full p-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-amber-500/40"
              />
              <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs">
                <div>
                  <span className="text-slate-500">
                    {t("Điểm độ rõ trung bình:", "Mean Clarity Score:", "平均清晰度评分：")}
                  </span>{" "}
                  <strong
                    className={`font-mono text-sm ${
                      avgClarity >= 80
                        ? "text-emerald-600"
                        : avgClarity >= 60
                          ? "text-amber-600"
                          : "text-rose-600"
                    }`}
                  >
                    {avgClarity}/100
                  </strong>
                </div>
                <button
                  type="button"
                  onClick={handleDownloadAuditReport}
                  className="px-2.5 py-1 rounded-lg bg-slate-900 dark:bg-amber-600 text-white font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Download size={12} />
                  <span>{t("Tải báo cáo (.md)", "Download (.md)", "下载报告 (.md)")}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3 max-h-[420px] overflow-y-auto pr-1">
              {auditResults.map((item) => (
                <div
                  key={item.index}
                  className={`p-3.5 rounded-xl border text-xs space-y-2 ${
                    item.flaws.length === 0
                      ? "bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900"
                      : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="font-semibold text-slate-900 dark:text-white leading-relaxed">
                      <span className="font-mono text-amber-700 dark:text-amber-400 mr-1.5">
                        Q{item.index}.
                      </span>
                      {item.text}
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-bold shrink-0 ${
                        item.clarityScore >= 85
                          ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                          : item.clarityScore >= 65
                            ? "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                            : "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                      }`}
                    >
                      {item.clarityScore}/100
                    </span>
                  </div>

                  {item.flaws.length === 0 ? (
                    <div className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300 font-medium">
                      <CheckCircle2 size={13} />
                      <span>
                        {t(
                          "Câu hỏi rõ ràng, đơn ý, không phát hiện lỗi cú pháp kinh điển.",
                          "Clear single-focus item; no classic wording flaws detected.",
                          "题项表述清晰、单一聚焦，未检测到常见措辞缺陷。"
                        )}
                      </span>
                    </div>
                  ) : (
                    <div className="space-y-1.5">
                      {item.flaws.map((f) => (
                        <div
                          key={f.code}
                          className={`p-2 rounded-lg border ${
                            f.severity === "high"
                              ? "bg-rose-50/80 dark:bg-rose-950/25 border-rose-200 dark:border-rose-900 text-rose-950 dark:text-rose-100"
                              : "bg-amber-50/80 dark:bg-amber-950/25 border-amber-200 dark:border-amber-900 text-amber-950 dark:text-amber-100"
                          }`}
                        >
                          <div className="font-bold flex items-center gap-1">
                            <AlertTriangle size={12} className="shrink-0" />
                            <span>{t(f.labelVi, f.labelEn, f.labelZh)}</span>
                          </div>
                          <div className="text-[11px] opacity-90 mt-0.5">
                            → {t(f.fixVi, f.fixEn, f.fixZh)}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: AI TRAFFIC-LIGHT GOVERNANCE MATRIX */}
      {activeTab === "governance" && (
        <div className="p-5 sm:p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 text-emerald-900 dark:text-emerald-200">
              <strong className="flex items-center gap-1.5">
                <CheckCircle2 size={14} /> {t("VÙNG XANH — Khuyến khích", "GREEN ZONE — Encouraged", "绿区 — 推荐应用")}
              </strong>
              <p className="mt-1 opacity-90">
                {t("Tăng chất lượng thiết kế & tái lập mã nguồn mà không làm lệch dữ liệu người thật.", "Improves instrument clarity and code reproducibility without distorting human data.", "提升问卷质量与脚本可复现性，不影响真实受访者数据。")}
              </p>
            </div>
            <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 text-amber-900 dark:text-amber-200">
              <strong className="flex items-center gap-1.5">
                <AlertTriangle size={14} /> {t("VÙNG VÀNG — Cần Kiểm duyệt & Khai báo", "YELLOW ZONE — Validate & Disclose", "黄区 — 须人工复核并披露")}
              </strong>
              <p className="mt-1 opacity-90">
                {t("Bắt buộc có Human-in-the-Loop, thẩm định tập vàng (κ/F1) hoặc tách riêng khỏi mẫu thực nghiệm.", "Requires Human-in-the-Loop validation (κ/F1) or strict separation from main empirical sample.", "必须执行人在回路审核、人工黄金集校验（κ/F1）或与正式样本严格隔离。")}
              </p>
            </div>
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 text-rose-900 dark:text-rose-200">
              <strong className="flex items-center gap-1.5">
                <Ban size={14} /> {t("VÙNG ĐỎ — Cấm tuyệt đối (Desk-Reject)", "RED ZONE — Prohibited (Retraction Risk)", "红区 — 绝对禁止（撤稿风险）")}
              </strong>
              <p className="mt-1 opacity-90">
                {t("Thay thế người thật bằng dữ liệu giả lập LLM hoặc bịa thang đo/trích dẫn gốc.", "Substituting human responses with LLM data or fabricating original scales/citations.", "用合成样本替代真实受访者，或虚构原始量表与文献出处。")}
              </p>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-300 font-mono text-[11px]">
                <tr>
                  <th className="p-3 w-24">{t("Mức độ", "Zone", "分级")}</th>
                  <th className="p-3">{t("Tác vụ ứng dụng AI trong Khảo sát", "AI Survey Task", "问卷调查中的 AI 应用场景")}</th>
                  <th className="p-3">{t("Nguyên tắc cốt lõi", "Governance Rule", "核心治理原则")}</th>
                  <th className="p-3">{t("Điều kiện qua vòng phản biện Q1", "Q1 Compliance Requirement", "Q1 审稿合规要求")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {SURVEY_AI_GOVERNANCE.map((row) => (
                  <tr key={row.id} className="bg-white dark:bg-slate-900">
                    <td className="p-3 align-top">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase ${
                          row.zone === "green"
                            ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                            : row.zone === "yellow"
                              ? "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                              : "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                        }`}
                      >
                        {row.zone}
                      </span>
                    </td>
                    <td className="p-3 align-top font-semibold text-slate-900 dark:text-white space-y-1">
                      <div>{t(row.taskVi, row.taskEn, row.taskZh)}</div>
                      <GlossaryLink slug={row.dictSlug} compact />
                    </td>
                    <td className="p-3 align-top text-slate-600 dark:text-slate-300 leading-relaxed">
                      {t(row.ruleVi, row.ruleEn, row.ruleZh)}
                    </td>
                    <td className="p-3 align-top text-slate-700 dark:text-slate-200 leading-relaxed">
                      {t(row.q1RequirementVi, row.q1RequirementEn, row.q1RequirementZh)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: ANTI-BOT & DATA HYGIENE PROTOCOL */}
      {activeTab === "antibot" && (
        <div className="p-5 sm:p-6 space-y-5">
          {/* Gross Sample Buffer Calculator + Readiness */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs">
            <div className="lg:col-span-7 flex flex-wrap items-center gap-4">
              <div>
                <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">
                  {t("Cỡ mẫu sạch mục tiêu (Final N):", "Target Clean Sample (Final N):", "目标有效样本量 (Final N)：")}
                </label>
                <input
                  type="number"
                  min={50}
                  max={5000}
                  value={targetFinalN}
                  onChange={(e) => setTargetFinalN(Math.max(50, Number(e.target.value) || 50))}
                  className="w-28 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono font-bold"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">
                  {t("Tỷ lệ lọc bot / IRI dự kiến (%):", "Expected Bot/IRI Screen-out (%):", "预计机器人/质检剔除率 (%)：")}
                </label>
                <input
                  type="number"
                  min={5}
                  max={55}
                  value={expectedScreenoutPct}
                  onChange={(e) =>
                    setExpectedScreenoutPct(Math.max(5, Math.min(55, Number(e.target.value) || 15)))
                  }
                  className="w-24 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono font-bold"
                />
              </div>
            </div>
            <div className="lg:col-span-5 p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 flex items-center justify-between gap-3">
              <div>
                <div className="text-[10px] font-mono uppercase font-bold text-amber-800 dark:text-amber-300">
                  {t("Cần thu thô tối thiểu (Gross N)", "Required Gross Recruits", "需实际招募总样本量")}
                </div>
                <div className="text-2xl font-mono font-bold text-slate-900 dark:text-white">
                  n = {grossFieldN}
                </div>
              </div>
              <div className="text-right">
                <div className="text-[10px] font-mono text-slate-500">
                  {t("Lớp phòng vệ", "Defense Layers", "已启用防线")}
                </div>
                <div className="text-lg font-mono font-bold text-emerald-700 dark:text-emerald-400">
                  {checkedLayers.length}/8
                </div>
              </div>
            </div>
          </div>

          {/* 8 Interactive Defense Layers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            {ANTIBOT_LAYERS.map((layer) => {
              const on = checkedLayers.includes(layer.id);
              return (
                <label
                  key={layer.id}
                  className={`p-3.5 rounded-xl border flex items-start gap-2.5 cursor-pointer transition ${
                    on
                      ? "bg-emerald-50/70 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800"
                      : "bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={on}
                    onChange={() => toggleLayer(layer.id)}
                    className="mt-0.5 accent-emerald-600"
                  />
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5">
                      <span className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 font-mono text-[10px] font-bold text-slate-700 dark:text-slate-300">
                        {t(layer.stageVi, layer.stageEn, layer.stageZh)}
                      </span>
                      <span className="font-bold text-slate-900 dark:text-white">
                        {t(layer.titleVi, layer.titleEn, layer.titleZh)}
                      </span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      {t(layer.detailVi, layer.detailEn, layer.detailZh)}
                    </p>
                  </div>
                </label>
              );
            })}
          </div>

          {/* Copyable Attention-Check & Anti-Bot Items */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2.5 text-xs">
            <div className="font-bold text-slate-800 dark:text-slate-100">
              {t(
                "3 Mẫu Câu hỏi Kiểm tra Chú ý (IRI) & Chống Bot LLM sẵn sàng chèn vào bảng hỏi:",
                "3 Copy-Ready Attention Check (IRI) & Anti-Bot Open Items:",
                "3 道即插即用的注意力检验题（IRI）与防机器人开放题模板："
              )}
            </div>
            {ATTENTION_CHECK_TEMPLATES.map((tpl) => {
              const txt = t(tpl.vi, tpl.en, tpl.zh);
              return (
                <div
                  key={tpl.id}
                  className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3"
                >
                  <span className="text-slate-700 dark:text-slate-200">{txt}</span>
                  <button
                    type="button"
                    onClick={() => copyItem(tpl.id, txt)}
                    className="px-2 py-1 rounded bg-amber-600 hover:bg-amber-700 text-white text-[11px] font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer"
                  >
                    {copiedKey === tpl.id ? <Check size={11} /> : <Copy size={11} />}
                    <span>{copiedKey === tpl.id ? t("Đã chép", "Copied", "已复制") : "Copy"}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 4: 6-STAGE AI PROMPT KIT & AAPOR DISCLOSURE */}
      {activeTab === "prompts" && (
        <div className="p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {SURVEY_AI_PROMPT_KIT.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedPromptId(p.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition ${
                  selectedPromptId === p.id
                    ? "bg-slate-900 dark:bg-amber-600 text-white border-slate-900 dark:border-amber-600"
                    : "bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-400"
                }`}
              >
                {t(p.stepLabelVi, p.stepLabelEn, p.stepLabelZh)}
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-slate-900 border border-slate-800 overflow-hidden">
            <div className="px-4 py-2.5 border-b border-slate-800 flex items-center justify-between gap-2">
              <span className="text-xs font-mono font-bold text-amber-300">
                {t(
                  activePromptObj.stepLabelVi,
                  activePromptObj.stepLabelEn,
                  activePromptObj.stepLabelZh
                )}
              </span>
              <button
                type="button"
                onClick={() => copyItem("stage-prompt", activePromptText)}
                className="px-3 py-1 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                {copiedKey === "stage-prompt" ? <Check size={12} /> : <Copy size={12} />}
                <span>
                  {copiedKey === "stage-prompt"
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

"use client";

import React, { useMemo, useState, useEffect } from "react";
import {
  FileText,
  ShieldAlert,
  Copy,
  Check,
  Download,
  Printer,
  Sparkles,
  Mail,
  Plus,
  Trash2,
  Search,
  ClipboardCheck,
  CheckSquare,
  Square,
} from "lucide-react";
import { tx, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import {
  buildLocalExportFooter,
  downloadTextFile,
  makeReportFilename,
} from "@/lib/export-report";
import { RESEARCH_METHODS } from "@/lib/research-methods-data";
import { getMethodEnrichment } from "@/lib/research-methods-enrichment";
import { METHOD_ZH, METHOD_DETAIL_ZH } from "@/lib/i18n/zh-overlays/research-methods-zh";
import type { SavedMethodologyWorkspace } from "@/lib/research-methods-algorithms";
import {
  REVIEWER_DEFENSE_PLAYBOOK,
  buildSection3Draft,
  type ReviewerAttackCategory,
  type ReviewerDefenseCard,
} from "@/lib/methodology-studio-data";
import {
  JOURNAL_STYLE_OPTIONS,
  EXTRA_REVIEWER_DEFENSE_CARDS,
  enhanceSection3Draft,
  buildResponseLetterMarkdown,
  type JournalStyleId,
  type ResponseLetterEntry,
} from "@/lib/methodology-studio-extra";

interface MethodologyStudioViewProps {
  languageMode: SupportedLanguage;
  workspace: SavedMethodologyWorkspace;
}

type StudioTab = "assembler" | "playbook" | "letter";

const ALL_DEFENSE_CARDS: ReviewerDefenseCard[] = [
  ...REVIEWER_DEFENSE_PLAYBOOK,
  ...EXTRA_REVIEWER_DEFENSE_CARDS,
];

export default function MethodologyStudioView({
  languageMode,
  workspace,
}: MethodologyStudioViewProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>("assembler");

  // Tab 1: Section 3 Assembler State
  const [topic, setTopic] = useState("");
  const [sampleContext, setSampleContext] = useState("");
  const [softwareStack, setSoftwareStack] = useState("");
  const [journalStyle, setJournalStyle] = useState<JournalStyleId>("management-apa");
  const [primarySlug, setPrimarySlug] = useState<string>(
    workspace.shortlistSlugs[0] || "cb-sem-pls-sem"
  );
  const [secondarySlug, setSecondarySlug] = useState<string>(
    workspace.shortlistSlugs[1] || ""
  );
  const [includeAiDisclosure, setIncludeAiDisclosure] = useState(true);
  const [includeEthics, setIncludeEthics] = useState(true);
  const [includeReplication, setIncludeReplication] = useState(true);
  const [outputFormat, setOutputFormat] = useState<"markdown" | "latex">("markdown");
  const [checkedChecklist, setCheckedChecklist] = useState<number[]>([]);

  // Tab 2: Reviewer-2 Playbook State
  const [defenseFilter, setDefenseFilter] = useState<ReviewerAttackCategory | "all">("all");
  const [defenseSearch, setDefenseSearch] = useState("");

  // Tab 3: R&R Response Letter Builder State
  const [letterEntries, setLetterEntries] = useState<ResponseLetterEntry[]>([
    {
      id: "init-1",
      comment:
        languageMode === "en"
          ? "Reviewer 2: Please clarify how you address potential endogeneity and justify your control variables."
          : languageMode === "zh"
            ? "审稿人 2 号：请说明如何缓解潜在内生性并论证控制变量选择的合理性。"
            : "Phản biện 2: Đề nghị làm rõ cách xử lý nguy cơ nội sinh và cơ sở lựa chọn các biến kiểm soát.",
      response:
        languageMode === "en"
          ? "We added an explicit Causal DAG (Figure 1), restricted controls to strictly pre-treatment confounders, and added Oster delta / robustness checks in Table 4."
          : languageMode === "zh"
            ? "我们在图 1 补充了因果图 (DAG)，严格限定仅控制事前混杂变量，并在表 4 增补了 Oster delta 等稳健性检验。"
            : "Chúng tôi đã bổ sung Sơ đồ Causal DAG (Hình 1), giới hạn biến kiểm soát chặt ở biến tiền can thiệp và bổ sung kiểm định Oster delta tại Bảng 4.",
      location: "Section 3.2 & Table 4",
    },
  ]);
  const [customComment, setCustomComment] = useState("");
  const [customResponse, setCustomResponse] = useState("");
  const [customLocation, setCustomLocation] = useState("Section 3.3, p. 12");

  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const t = (vi: string, en: string, zh: string) => tx(languageMode, { vi, en, zh });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const m = new URLSearchParams(window.location.search).get("method");
    if (m && RESEARCH_METHODS.some((x) => x.slug === m)) {
      setPrimarySlug(m);
    }
  }, []);

  // Reset checklist when switching primary method
  useEffect(() => {
    setCheckedChecklist([]);
    const m = RESEARCH_METHODS.find((x) => x.slug === primarySlug);
    if (m && !softwareStack.trim()) {
      setSoftwareStack(m.traditionalTools.slice(0, 3).join(", "));
    }
  }, [primarySlug]);

  const baseDraft = useMemo(
    () =>
      buildSection3Draft({
        lang: languageMode,
        topic,
        primarySlug,
        secondarySlug,
        workspace,
        includeAiDisclosure,
      }),
    [languageMode, topic, primarySlug, secondarySlug, workspace, includeAiDisclosure]
  );

  const enhanced = useMemo(
    () =>
      enhanceSection3Draft({
        baseMarkdown: baseDraft,
        lang: languageMode,
        primarySlug,
        journalStyle,
        sampleContext,
        softwareStack,
        includeReplication,
        includeEthics,
        includeAiDisclosure,
      }),
    [
      baseDraft,
      languageMode,
      primarySlug,
      journalStyle,
      sampleContext,
      softwareStack,
      includeReplication,
      includeEthics,
      includeAiDisclosure,
    ]
  );

  const checklistItems = useMemo(() => {
    const enr = getMethodEnrichment(primarySlug);
    if (languageMode === "zh") {
      return METHOD_DETAIL_ZH[primarySlug]?.reportingChecklist ?? enr.reportingChecklistEn;
    }
    return languageMode === "en" ? enr.reportingChecklistEn : enr.reportingChecklistVi;
  }, [primarySlug, languageMode]);

  const filteredCards = useMemo(() => {
    const q = defenseSearch.trim().toLowerCase();
    return ALL_DEFENSE_CARDS.filter((c) => {
      if (defenseFilter !== "all" && c.category !== defenseFilter) return false;
      if (!q) return true;
      const hay = `${c.critiqueVi} ${c.critiqueEn} ${c.critiqueZh} ${c.technicalFixVi} ${c.technicalFixEn}`.toLowerCase();
      return hay.includes(q);
    });
  }, [defenseFilter, defenseSearch]);

  const responseLetterMd = useMemo(
    () => buildResponseLetterMarkdown(languageMode, topic, letterEntries),
    [languageMode, topic, letterEntries]
  );

  const copyText = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1800);
    } catch {
      // ignore
    }
  };

  const addCardToLetter = (card: ReviewerDefenseCard) => {
    const entry: ResponseLetterEntry = {
      id: `${card.id}-${Date.now()}`,
      comment: t(card.critiqueVi, card.critiqueEn, card.critiqueZh),
      response: t(card.rebuttalTemplateVi, card.rebuttalTemplateEn, card.rebuttalTemplateZh),
      location: "Section 3 & Appendix",
    };
    setLetterEntries((prev) => [...prev, entry]);
    setCopiedKey(`added-${card.id}`);
    setTimeout(() => setCopiedKey((prev) => (prev === `added-${card.id}` ? null : prev)), 1500);
  };

  const handleAddCustomEntry = () => {
    if (!customComment.trim() || !customResponse.trim()) return;
    setLetterEntries((prev) => [
      ...prev,
      {
        id: `custom-${Date.now()}`,
        comment: customComment.trim(),
        response: customResponse.trim(),
        location: customLocation.trim() || "Section 3",
      },
    ]);
    setCustomComment("");
    setCustomResponse("");
  };

  const activeDraftText =
    outputFormat === "markdown" ? enhanced.markdown : enhanced.latex;

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 border border-rose-200/80 dark:border-rose-900/60 shadow-sm overflow-hidden">
      {/* HEADER + 3-TAB NAVIGATION */}
      <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-rose-50/90 via-white to-amber-50/70 dark:from-rose-950/35 dark:via-slate-900 dark:to-amber-950/20 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-rose-700 dark:text-rose-400">
            <FileText size={13} />
            <span>
              {t(
                "Studio Soạn Mục 3. Methodology & Trung tâm Phản biện Reviewer-2 (Chuẩn Q1 & Kỷ nguyên AI)",
                "Flagship Section 3 Methodology & Reviewer-2 R&R Command Center",
                "Q1 第 3 节研究方法撰稿台与审稿人 2 号 R&R 答辩指挥中心"
              )}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <GlossaryLink slug="preregistration" label="Preregistration ↗" compact />
            <GlossaryLink slug="endogeneity" label="Endogeneity ↗" compact />
            <GlossaryLink slug="common-method-bias" label="CMB ↗" compact />
          </div>
        </div>

        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          {t(
            "Lắp ráp Mục 3 (Markdown/LaTeX) · 12 Kịch bản Đối đáp Reviewer-2 · Trình soạn Thư R&R Point-by-Point",
            "Section 3 Assembler (MD/LaTeX) · 12 Reviewer-2 Scenarios · Point-by-Point R&R Letter Builder",
            "第 3 节撰稿（Markdown/LaTeX）· 12 项审稿人 2 号答辩 · 逐条回复信生成器"
          )}
        </h2>

        {/* 3 Tabs */}
        <div className="flex flex-wrap gap-2 pt-1">
          {(
            [
              {
                id: "assembler" as StudioTab,
                icon: FileText,
                vi: "1. Soạn Mục 3 (MD / LaTeX) & Checklist Q1",
                en: "1. Section 3 Assembler (MD/LaTeX)",
                zh: "1. 第 3 节撰稿与 Q1 自查",
              },
              {
                id: "playbook" as StudioTab,
                icon: ShieldAlert,
                vi: `2. Kho Đối đáp Reviewer-2 (${ALL_DEFENSE_CARDS.length} kịch bản)`,
                en: `2. Reviewer-2 Playbook (${ALL_DEFENSE_CARDS.length} cards)`,
                zh: `2. 审稿人 2 号答辩库 (${ALL_DEFENSE_CARDS.length} 项)`,
              },
              {
                id: "letter" as StudioTab,
                icon: Mail,
                vi: `3. Trình soạn Thư R&R (${letterEntries.length} mục)`,
                en: `3. R&R Response Letter (${letterEntries.length})`,
                zh: `3. R&R 逐条回复信 (${letterEntries.length})`,
              },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  isActive
                    ? "bg-rose-600 text-white border-rose-600 shadow-sm"
                    : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-rose-400"
                }`}
              >
                <Icon size={14} />
                <span>{t(tab.vi, tab.en, tab.zh)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: SECTION 3 ASSEMBLER + Q1 CHECKLIST */}
      {activeTab === "assembler" && (
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Controls */}
            <div className="lg:col-span-5 space-y-3.5 text-xs">
              <div>
                <label className="block font-bold mb-1 text-slate-700 dark:text-slate-200">
                  {t("Phong cách Tạp chí Mục tiêu:", "Target Journal Style:", "目标期刊风格：")}
                </label>
                <select
                  value={journalStyle}
                  onChange={(e) => setJournalStyle(e.target.value as JournalStyleId)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-semibold"
                >
                  {JOURNAL_STYLE_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {t(opt.labelVi, opt.labelEn, opt.labelZh)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold mb-1 text-slate-700 dark:text-slate-200">
                  {t("Tên đề tài nghiên cứu:", "Research Topic / Title:", "研究课题名称：")}
                </label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder={t(
                    "VD: Tác động của minh bạch AI đến niềm tin khách hàng...",
                    "e.g., Impact of AI transparency on consumer trust...",
                    "例如：AI 透明度对消费者信任的影响机制..."
                  )}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-bold mb-1 text-slate-700 dark:text-slate-200">
                    {t("Mẫu & Bối cảnh:", "Sample & Context:", "样本与情境：")}
                  </label>
                  <input
                    type="text"
                    value={sampleContext}
                    onChange={(e) => setSampleContext(e.target.value)}
                    placeholder="N = 420 SMEs (2019–2024)"
                    className="w-full px-2.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1 text-slate-700 dark:text-slate-200">
                    {t("Phần mềm & Gói:", "Software Stack:", "分析软件：")}
                  </label>
                  <input
                    type="text"
                    value={softwareStack}
                    onChange={(e) => setSoftwareStack(e.target.value)}
                    placeholder="R 4.4 (fixest, did)"
                    className="w-full px-2.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold mb-1 text-slate-700 dark:text-slate-200">
                  {t("Phương pháp chính (32 phương pháp Q1):", "Primary Method (32 Q1 Methods):", "主研究方法（32 种）：")}
                </label>
                <select
                  value={primarySlug}
                  onChange={(e) => setPrimarySlug(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-semibold"
                >
                  {RESEARCH_METHODS.map((m) => (
                    <option key={m.slug} value={m.slug}>
                      {m.code}. {t(m.nameVi, m.nameEn, METHOD_ZH[m.slug]?.name ?? m.nameEn)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold mb-1 text-slate-700 dark:text-slate-200">
                  {t("Phương pháp bổ trợ (Hybrid — tùy chọn):", "Complementary Hybrid Method (Optional):", "辅助复合方法（选填）：")}
                </label>
                <select
                  value={secondarySlug}
                  onChange={(e) => setSecondarySlug(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
                >
                  <option value="">{t("— Không dùng phương pháp phụ —", "— None (Single method) —", "— 不使用辅助方法 —")}</option>
                  {RESEARCH_METHODS.filter((m) => m.slug !== primarySlug).map((m) => (
                    <option key={m.slug} value={m.slug}>
                      {m.code}. {t(m.nameVi, m.nameEn, METHOD_ZH[m.slug]?.name ?? m.nameEn)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Modular Q1 Compliance Toggles */}
              <div className="space-y-1.5 pt-1">
                {(
                  [
                    {
                      checked: includeAiDisclosure,
                      set: setIncludeAiDisclosure,
                      vi: "Kèm Khai báo Minh bạch AI (Đặc thù phương pháp + COPE)",
                      en: "Include Method-Specific AI Transparency Disclosure (COPE)",
                      zh: "附带专项 AI 透明披露声明 (COPE/Elsevier)",
                    },
                    {
                      checked: includeEthics,
                      set: setIncludeEthics,
                      vi: "Kèm Mục Đạo đức (IRB) & Tiền đăng ký (OSF)",
                      en: "Include Ethics (IRB) & Preregistration Block",
                      zh: "附带伦理审查 (IRB) 与预注册声明",
                    },
                    {
                      checked: includeReplication,
                      set: setIncludeReplication,
                      vi: "Kèm Mục Dữ liệu & Gói Tái lập (Open Science DOI)",
                      en: "Include Data Availability & Replication Package Statement",
                      zh: "附带数据可得性与复现包声明 (Open Science)",
                    },
                  ] as const
                ).map((item, i) => (
                  <label
                    key={i}
                    className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={item.checked}
                      onChange={(e) => item.set(e.target.checked)}
                      className="accent-rose-600"
                    />
                    <span className="font-semibold text-slate-700 dark:text-slate-200">
                      {t(item.vi, item.en, item.zh)}
                    </span>
                  </label>
                ))}
              </div>

              {/* Workspace Sync Status */}
              <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900 space-y-1 text-[11px] text-amber-950 dark:text-amber-100">
                <div className="font-bold inline-flex items-center gap-1">
                  <Sparkles size={12} className="text-amber-600" />
                  {t("Đồng bộ tự động từ Workspace:", "Synced from Lab Workspace:", "自动同步自实验工作区：")}
                </div>
                <div className="flex flex-wrap gap-3">
                  <span>Power: <strong>{workspace.lastSampleSummary ? "✓" : "—"}</strong></span>
                  <span>DAG: <strong>{workspace.lastDagFormula ? "✓" : "—"}</strong></span>
                  <span>CSV: <strong>{workspace.lastCsvSummary ? "✓" : "—"}</strong></span>
                </div>
              </div>
            </div>

            {/* Right Output (Markdown / LaTeX) */}
            <div className="lg:col-span-7 rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden flex flex-col">
              <div className="px-4 py-2.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-rose-300">
                    {outputFormat === "markdown" ? "Section-3.md" : "Section-3.tex"}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono text-[10px]">
                    ~{enhanced.wordCount} {t("từ", "words", "词")}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setOutputFormat("markdown")}
                    className={`px-2 py-1 rounded text-[11px] font-mono font-bold cursor-pointer ${
                      outputFormat === "markdown"
                        ? "bg-rose-600 text-white"
                        : "bg-slate-800 text-slate-300"
                    }`}
                  >
                    Markdown
                  </button>
                  <button
                    type="button"
                    onClick={() => setOutputFormat("latex")}
                    className={`px-2 py-1 rounded text-[11px] font-mono font-bold cursor-pointer ${
                      outputFormat === "latex"
                        ? "bg-rose-600 text-white"
                        : "bg-slate-800 text-slate-300"
                    }`}
                  >
                    LaTeX
                  </button>
                  <button
                    type="button"
                    onClick={() => copyText("draft", activeDraftText)}
                    className="px-2.5 py-1 rounded-lg bg-slate-700 hover:bg-slate-600 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    {copiedKey === "draft" ? <Check size={11} /> : <Copy size={11} />}
                    <span>{copiedKey === "draft" ? t("Đã chép", "Copied", "已复制") : "Copy"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      downloadTextFile(
                        outputFormat === "markdown"
                          ? enhanced.markdown + buildLocalExportFooter(languageMode)
                          : enhanced.latex,
                        outputFormat === "markdown"
                          ? makeReportFilename("section3-methodology", primarySlug, "md")
                          : makeReportFilename("section3-methodology", primarySlug, "txt").replace(/\.txt$/, ".tex")
                      )
                    }
                    className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Download size={11} />
                    <span>{outputFormat === "markdown" ? ".md" : ".tex"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Printer size={11} />
                    <span>PDF</span>
                  </button>
                </div>
              </div>
              <pre className="p-4 text-xs font-mono text-slate-100 whitespace-pre-wrap overflow-y-auto max-h-[500px] leading-relaxed flex-1">
                {activeDraftText}
              </pre>
            </div>
          </div>

          {/* LIVE PRE-SUBMISSION Q1 CHECKLIST FOR CHOSEN METHOD */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-100">
                <ClipboardCheck size={15} className="text-emerald-600" />
                <span>
                  {t(
                    "Checklist Tiền-Nộp bài Chuẩn Q1 cho Phương pháp Đang chọn:",
                    "Interactive Pre-Submission Q1 Reporting Checklist:",
                    "当前主方法投稿前 Q1 核查清单："
                  )}
                </span>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-mono text-[11px] font-bold">
                {checkedChecklist.length} / {checklistItems.length}{" "}
                {t("hoàn tất", "completed", "已完成")}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {checklistItems.map((item, idx) => {
                const done = checkedChecklist.includes(idx);
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() =>
                      setCheckedChecklist((prev) =>
                        prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]
                      )
                    }
                    className={`text-left p-2.5 rounded-xl border text-xs flex items-start gap-2 cursor-pointer transition ${
                      done
                        ? "bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800 text-emerald-950 dark:text-emerald-100"
                        : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-emerald-400"
                    }`}
                  >
                    {done ? (
                      <CheckSquare size={14} className="text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <Square size={14} className="text-slate-400 shrink-0 mt-0.5" />
                    )}
                    <span className={done ? "line-through opacity-80" : ""}>{item}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: 12-CARD REVIEWER-2 DEFENSE PLAYBOOK */}
      {activeTab === "playbook" && (
        <div className="p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative flex-1 min-w-[220px]">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={defenseSearch}
                onChange={(e) => setDefenseSearch(e.target.value)}
                placeholder={t(
                  "Tìm kịch bản phản biện (VD: Weak IV, Bad Control, LLM, CMB, fsQCA, External Validity)...",
                  "Search Reviewer-2 scenarios (e.g., Weak IV, Bad Control, LLM, CMB, fsQCA, External Validity)...",
                  "搜索审稿人质疑（如 Weak IV、Bad Control、LLM、CMB、fsQCA、外部效度）..."
                )}
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
              />
            </div>

            <div className="flex flex-wrap gap-1.5 text-xs">
              {(
                [
                  { id: "all" as const, vi: "Tất cả (12)", en: "All (12)", zh: "全部 (12)" },
                  { id: "endogeneity" as const, vi: "Nội sinh, IV & DAG", en: "Endogeneity, IV & DAG", zh: "内生性/IV/DAG" },
                  { id: "cmb" as const, vi: "CMB", en: "CMB", zh: "CMB" },
                  { id: "sample" as const, vi: "Cỡ mẫu, QCA & Ngoại suy", en: "Sample, QCA & Scope", zh: "样本/QCA/外推" },
                  { id: "qualitative" as const, vi: "Định tính", en: "Qualitative", zh: "质性严谨度" },
                  { id: "ai-ethics" as const, vi: "AI & LLM/DSL", en: "AI & LLM/DSL", zh: "AI 与 LLM/DSL" },
                ]
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setDefenseFilter(f.id)}
                  className={`px-3 py-1.5 rounded-lg font-semibold border cursor-pointer transition ${
                    defenseFilter === f.id
                      ? "bg-amber-600 text-white border-amber-600"
                      : "bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                  }`}
                >
                  {t(f.vi, f.en, f.zh)}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredCards.map((card) => {
              const rebuttal = t(
                card.rebuttalTemplateVi,
                card.rebuttalTemplateEn,
                card.rebuttalTemplateZh
              );
              return (
                <article
                  key={card.id}
                  className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2.5 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono uppercase font-bold bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300">
                        Reviewer 2 · {card.category}
                      </span>
                      <GlossaryLink slug={card.dictSlug} compact />
                    </div>
                    <p className="font-serif italic text-sm font-bold text-rose-900 dark:text-rose-200 leading-relaxed">
                      {t(card.critiqueVi, card.critiqueEn, card.critiqueZh)}
                    </p>
                    <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                      <strong className="text-indigo-700 dark:text-indigo-400 block">
                        {t("Chiến lược xử lý kỹ thuật:", "Technical Remediation:", "技术补救步骤：")}
                      </strong>
                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                        {t(card.technicalFixVi, card.technicalFixEn, card.technicalFixZh)}
                      </p>
                    </div>
                    <div className="p-3 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <strong className="text-emerald-800 dark:text-emerald-300">
                          {t("Mẫu câu trả lời R&R:", "R&R Rebuttal Template:", "R&R 回复模板：")}
                        </strong>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => addCardToLetter(card)}
                            className="px-2 py-0.5 rounded bg-rose-600 hover:bg-rose-700 text-white text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer"
                          >
                            {copiedKey === `added-${card.id}` ? <Check size={10} /> : <Plus size={10} />}
                            <span>
                              {copiedKey === `added-${card.id}`
                                ? t("Đã thêm!", "Added!", "已加入！")
                                : t("Thêm vào Thư R&R", "Add to R&R Letter", "加入回复信")}
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={() => copyText(card.id, rebuttal)}
                            className="text-emerald-700 dark:text-emerald-400 font-bold inline-flex items-center gap-1 cursor-pointer"
                          >
                            {copiedKey === card.id ? <Check size={11} /> : <Copy size={11} />}
                            <span>{copiedKey === card.id ? t("Đã chép", "Copied", "已复制") : "Copy"}</span>
                          </button>
                        </div>
                      </div>
                      <p className="text-emerald-950 dark:text-emerald-100 leading-relaxed">
                        {rebuttal}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: INTERACTIVE POINT-BY-POINT R&R RESPONSE LETTER BUILDER */}
      {activeTab === "letter" && (
        <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-4 text-xs">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2.5">
              <div className="font-bold text-slate-800 dark:text-slate-100">
                {t("Thêm ý kiến Phản biện tùy chỉnh:", "Add Custom Reviewer Comment:", "添加自定义审稿意见：")}
              </div>
              <textarea
                rows={2}
                value={customComment}
                onChange={(e) => setCustomComment(e.target.value)}
                placeholder={t("Dán nhận xét của Reviewer 2...", "Paste Reviewer 2's comment...", "粘贴审稿人意见...")}
                className="w-full p-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
              />
              <textarea
                rows={3}
                value={customResponse}
                onChange={(e) => setCustomResponse(e.target.value)}
                placeholder={t("Nhập câu trả lời & kiểm định bạn đã bổ sung...", "Enter your rebuttal & empirical fix...", "输入您的回复与技术补充...")}
                className="w-full p-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
              />
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={customLocation}
                  onChange={(e) => setCustomLocation(e.target.value)}
                  placeholder="Section 4.2, Table 5"
                  className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-xs"
                />
                <button
                  type="button"
                  onClick={handleAddCustomEntry}
                  className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Plus size={12} />
                  <span>{t("Thêm mục", "Add Row", "添加条目")}</span>
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <div className="font-bold text-slate-700 dark:text-slate-200">
                {t(`Danh sách mục trong Thư R&R (${letterEntries.length}):`, `Items in R&R Letter (${letterEntries.length}):`, `回复信条目清单 (${letterEntries.length})：`)}
              </div>
              {letterEntries.map((entry, idx) => (
                <div
                  key={entry.id}
                  className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-start justify-between gap-2"
                >
                  <div className="space-y-0.5">
                    <div className="font-mono text-[10px] font-bold text-rose-600">
                      R2.{idx + 1} · {entry.location}
                    </div>
                    <p className="text-[11px] text-slate-700 dark:text-slate-300 line-clamp-2">
                      {entry.comment}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setLetterEntries((prev) => prev.filter((x) => x.id !== entry.id))
                    }
                    className="text-slate-400 hover:text-rose-600 p-1 cursor-pointer"
                    title="Remove"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden flex flex-col">
            <div className="px-4 py-2.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono font-bold text-emerald-300">
                Point-by-Point-Response-Letter.md
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => copyText("letter", responseLetterMd)}
                  className="px-2.5 py-1 rounded-lg bg-slate-700 hover:bg-slate-600 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  {copiedKey === "letter" ? <Check size={11} /> : <Copy size={11} />}
                  <span>{copiedKey === "letter" ? t("Đã chép", "Copied", "已复制") : "Copy"}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    downloadTextFile(
                      responseLetterMd + buildLocalExportFooter(languageMode),
                      makeReportFilename("response-to-reviewers", primarySlug, "md")
                    )
                  }
                  className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Download size={11} />
                  <span>.md</span>
                </button>
              </div>
            </div>
            <pre className="p-4 text-xs font-mono text-slate-100 whitespace-pre-wrap overflow-y-auto max-h-[500px] leading-relaxed flex-1">
              {responseLetterMd}
            </pre>
          </div>
        </div>
      )}
    </section>
  );
}

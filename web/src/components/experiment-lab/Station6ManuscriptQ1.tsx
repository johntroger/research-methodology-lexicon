"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  Download,
  ExternalLink,
} from "lucide-react";
import GlossaryLink from "@/components/GlossaryLink";
import { useLanguage } from "@/lib/i18n";
import {
  pickExpTri,
  type EthicsTradition,
  type SocialExperimentPreset,
} from "@/lib/social-experiment-presets";
import type { CustomCausalModel } from "@/lib/causal-arc-engine";
import type {
  QuestionFlowOrder,
  Reviewer2Challenge,
} from "@/lib/social-experiment-engine";
import {
  buildRebuttalMatrixMarkdown,
  evaluateJarsQuantChecklist,
} from "@/lib/manuscript-q1-engine";

interface Station6ManuscriptQ1Props {
  preset: SocialExperimentPreset;
  customModel: CustomCausalModel;
  jarsDraftText: string;
  asPredictedText: string;
  statCode: string;
  r2Challenges: Reviewer2Challenge[];
  isPowered: boolean;
  passesCeterisParibus: boolean;
  flowOrder: QuestionFlowOrder;
  dropMcFailures: boolean;
  hasDifferentialAttrition: boolean;
  includesBehavioralDv: boolean;
  includesDebriefing: boolean;
  usesDeception: boolean;
  ethicsTradition: EthicsTradition;
}

export default function Station6ManuscriptQ1({
  preset,
  customModel,
  jarsDraftText,
  asPredictedText,
  statCode,
  r2Challenges,
  isPowered,
  passesCeterisParibus,
  flowOrder,
  dropMcFailures,
  hasDifferentialAttrition,
  includesBehavioralDv,
  includesDebriefing,
  usesDeception,
  ethicsTradition,
}: Station6ManuscriptQ1Props) {
  const { lang, tx, localizePath } = useLanguage();
  const [activeSubTab, setActiveSubTab] = useState<"jars" | "journals-r2">(
    "jars",
  );
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const jarsAudit = useMemo(
    () =>
      evaluateJarsQuantChecklist({
        isPowered,
        passesCeterisParibus,
        flowOrder,
        dropMcFailures,
        hasDifferentialAttrition,
        includesBehavioralDv,
        includesDebriefing,
        usesDeception,
        ethicsTradition,
      }),
    [
      isPowered,
      passesCeterisParibus,
      flowOrder,
      dropMcFailures,
      hasDifferentialAttrition,
      includesBehavioralDv,
      includesDebriefing,
      usesDeception,
      ethicsTradition,
    ],
  );

  const rebuttalMd = useMemo(
    () => buildRebuttalMatrixMarkdown(r2Challenges, lang),
    [r2Challenges, lang],
  );

  const fullSubmissionPack = useMemo(
    () =>
      `# Full Q1 Experimental Submission Pack: ${customModel.title}\n\n${asPredictedText}\n\n---\n\n${jarsDraftText}\n\n---\n\n${rebuttalMd}\n\n---\n\n## Statistical Replication Code\n\n\`\`\`r\n${statCode}\n\`\`\`\n`,
    [customModel.title, asPredictedText, jarsDraftText, rebuttalMd, statCode],
  );

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const handleDownloadPack = () => {
    const blob = new Blob([fullSubmissionPack], {
      type: "text/markdown;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `q1-full-experiment-submission-pack-${preset.id}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      {/* SEGMENTED SUB-VIEW SWITCHER */}
      <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        {(
          [
            {
              id: "jars",
              label: {
                vi: "1. Kiểm toán JARS-Quant 10 Mục & Bản thảo Tự động",
                en: "1. 10-Item JARS-Quant Audit & Auto-Draft",
                zh: "1. JARS-Quant 十项审计与论文初稿",
              },
            },
            {
              id: "journals-r2",
              label: {
                vi: "2. Tạp chí Q1 (/tap-chi) & Đấu trường Reviewer 2",
                en: "2. Target Q1 Journals (/tap-chi) & Reviewer-2 Arena",
                zh: "2. Q1 目标期刊匹配与 2 号审稿人答辩",
              },
            },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveSubTab(tab.id)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              activeSubTab === tab.id
                ? "bg-white dark:bg-slate-800 text-teal-700 dark:text-teal-300 shadow-xs"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            {pickExpTri(lang, tab.label)}
          </button>
        ))}
      </div>

      {/* ROW 1: JARS-QUANT 10-ITEM COMPLIANCE AUDIT (5 COLS) + MANUSCRIPT PROSE & FULL PACK EXPORT (7 COLS) */}
      {activeSubTab === "jars" && (
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Left 5 cols: 10-Item APA JARS-Quant Live Audit */}
        <div className="xl:col-span-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-xs sm:text-sm font-bold flex items-center gap-1.5">
              <ClipboardCheck size={15} className="text-teal-600" />
              <span>
                {tx({
                  vi: "Kiểm toán 10 Mục Chuẩn APA JARS-Quant (Appelbaum et al., 2018)",
                  en: "10-Item APA JARS-Quant Experimental Compliance Audit",
                  zh: "APA JARS-Quant 十项实验报告规范实时审计",
                })}
              </span>
            </h3>
            <span
              className={`px-2 py-0.5 rounded-full text-[11px] font-mono font-bold ${
                jarsAudit.compliancePct >= 80
                  ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                  : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
              }`}
            >
              {jarsAudit.passedCount}/{jarsAudit.items.length} ({jarsAudit.compliancePct}%)
            </span>
          </div>

          <div className="space-y-1.5 max-h-[340px] overflow-y-auto pr-1">
            {jarsAudit.items.map((item) => (
              <div
                key={item.id}
                className={`rounded-xl px-3 py-2 border text-xs flex items-start gap-2 ${
                  item.passed
                    ? "bg-emerald-50/40 dark:bg-emerald-950/15 border-emerald-200 dark:border-emerald-900/50"
                    : "bg-rose-50/50 dark:bg-rose-950/25 border-rose-200 dark:border-rose-900/70"
                }`}
              >
                {item.passed ? (
                  <CheckCircle2 size={14} className="text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle size={14} className="text-rose-600 shrink-0 mt-0.5" />
                )}
                <div className="min-w-0">
                  <span className="text-[10px] font-mono uppercase font-bold text-slate-400 mr-1.5">
                    [{item.section}]
                  </span>
                  <span className="text-slate-800 dark:text-slate-200 leading-snug">
                    {pickExpTri(lang, item.label)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 7 cols: JARS-Quant Manuscript Draft + Full Submission Bundle */}
        <div className="xl:col-span-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xs sm:text-sm font-bold flex items-center gap-1.5">
              <BookOpen size={15} className="text-teal-600" />
              <span>
                {tx({
                  vi: "Bản thảo Methods & Results Tự động (APA JARS-Quant & CONSORT-SPI)",
                  en: "Auto-Drafted Methods & Results Prose (APA JARS-Quant)",
                  zh: "自动生成的实验方法与结果章节（APA JARS-Quant）",
                })}
              </span>
            </h3>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleCopy("jars", jarsDraftText)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-teal-600 text-white text-xs font-bold cursor-pointer"
              >
                {copiedKey === "jars" ? <Check size={12} /> : <Copy size={12} />}
                <span>
                  {copiedKey === "jars"
                    ? tx({ vi: "Đã chép", en: "Copied", zh: "已复制" })
                    : tx({ vi: "Sao chép", en: "Copy Prose", zh: "复制正文" })}
                </span>
              </button>
              <button
                type="button"
                onClick={handleDownloadPack}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer"
              >
                <Download size={12} />
                <span>
                  {tx({
                    vi: "Tải Gói Nộp Bài Q1 Toàn bộ (.MD)",
                    en: "Export Full Q1 Bundle (.MD)",
                    zh: "导出完整 Q1 投稿包 (.MD)",
                  })}
                </span>
              </button>
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap text-slate-800 dark:text-slate-200 max-h-[55vh] overflow-y-auto">
            {jarsDraftText}
          </div>
        </div>
      </div>
      )}

      {/* ROW 2: TARGET Q1 JOURNAL MATCHER (/tap-chi) (5 COLS) + REVIEWER-2 REBUTTAL ARENA (7 COLS) */}
      {activeSubTab === "journals-r2" && (
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Left 5 cols: Target Q1 Journals */}
        <div className="xl:col-span-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs sm:text-sm font-bold flex items-center gap-1.5">
              <Award size={15} className="text-indigo-600" />
              <span>
                {tx({
                  vi: "Tạp chí Q1 Đích & Luật ngầm Ban Biên tập",
                  en: "Target Q1 Journals & Unspoken Editorial Norms",
                  zh: "目标 Q1 顶刊匹配与编辑部潜规则",
                })}
              </span>
            </h3>
            <Link
              href={localizePath("/tap-chi")}
              className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              {tx({ vi: "Cổng /tap-chi ↗", en: "Journal Portal ↗", zh: "期刊库 ↗" })}
            </Link>
          </div>

          <div className="space-y-2.5">
            {preset.targetJournals.map((jr, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-3.5 space-y-1.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    {jr.name}
                  </div>
                  <span className="px-2 py-0.5 rounded-md bg-indigo-100 dark:bg-indigo-950 text-indigo-800 dark:text-indigo-300 text-[10px] font-mono font-bold shrink-0">
                    {jr.tier}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {pickExpTri(lang, jr.editorialRule)}
                </p>
                <a
                  href={localizePath(`/tap-chi?q=${encodeURIComponent(jr.searchQuery)}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-teal-700 dark:text-teal-400 hover:underline"
                >
                  <span>
                    {tx({
                      vi: "Thẩm định Scopus/WoS/ABDC trên /tap-chi",
                      en: "Verify Scopus/WoS/ABDC on /tap-chi",
                      zh: "前往 /tap-chi 核验期刊分区",
                    })}
                  </span>
                  <ExternalLink size={11} />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Right 7 cols: Experimental Reviewer-2 Defense Matrix */}
        <div className="xl:col-span-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                {tx({
                  vi: "Đấu trường Phòng vệ Reviewer 2 (6 Đòn Phản biện Thực nghiệm Kinh điển)",
                  en: "Experimental Reviewer-2 Rebuttal Arena (Live Diagnostics)",
                  zh: "实验方法 2 号审稿人模拟质询与 R&R 回复矩阵",
                })}
              </h3>
              <GlossaryLink slug="rebuttal-letter-response-to-reviewers" compact />
            </div>

            <button
              type="button"
              onClick={() => handleCopy("rebuttal", rebuttalMd)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[11px] font-bold cursor-pointer"
            >
              {copiedKey === "rebuttal" ? <Check size={12} /> : <Copy size={12} />}
              <span>
                {copiedKey === "rebuttal"
                  ? tx({ vi: "Đã chép Ma trận R&R", en: "Rebuttal Copied", zh: "已复制回复表" })
                  : tx({ vi: "Chép Ma trận Phản hồi R&R", en: "Copy R&R Matrix", zh: "复制 R&R 回复矩阵" })}
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {r2Challenges.map((ch) => {
              const ok = ch.status === "guarded";
              return (
                <div
                  key={ch.id}
                  className={`rounded-xl border p-3.5 space-y-1.5 ${
                    ok
                      ? "border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/30 dark:bg-emerald-950/15"
                      : "border-rose-300 dark:border-rose-900/80 bg-rose-50/40 dark:bg-rose-950/25"
                  }`}
                >
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      ok ? "bg-emerald-600 text-white" : "bg-rose-600 text-white"
                    }`}
                  >
                    {ok ? <CheckCircle2 size={11} /> : <AlertTriangle size={11} />}
                    <span>
                      {ok
                        ? tx({ vi: "Đã khóa lỗ hổng", en: "Guarded", zh: "已有效设防" })
                        : tx({ vi: "Hở sườn — Cần chỉnh!", en: "Vulnerable!", zh: "存在漏洞！" })}
                    </span>
                  </span>
                  <p className="text-xs font-bold text-slate-900 dark:text-slate-100 leading-snug">
                    {pickExpTri(lang, ch.critique)}
                  </p>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                    {pickExpTri(lang, ch.rebuttalStrategy)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      )}
    </div>
  );
}

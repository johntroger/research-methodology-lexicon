"use client";

import React, { useMemo, useState } from "react";
import { Gauge, CheckCircle2, XCircle, Wand2, Copy, Check, Download } from "lucide-react";
import { tx, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import { lintAcademicPrompt } from "@/lib/ai-research-algorithms";
import { downloadTextFile, makeReportFilename } from "@/lib/export-report";

interface PromptQualityLinterPanelProps {
  languageMode: SupportedLanguage;
  onScoreLogged?: (score: number) => void;
  onToast?: (msg: string) => void;
}

const SAMPLE_WEAK_PROMPT =
  "Help me write a literature review about AI adoption in Vietnamese banking and suggest 5 hypotheses.";

export default function PromptQualityLinterPanel({
  languageMode,
  onScoreLogged,
  onToast,
}: PromptQualityLinterPanelProps) {
  const [promptInput, setPromptInput] = useState(SAMPLE_WEAK_PROMPT);
  const [modelName, setModelName] = useState("Claude 3.7 Sonnet / Gemini 2.5 Pro");
  const [temperature, setTemperature] = useState("0.2");
  const [copied, setCopied] = useState(false);

  const t = (vi: string, en: string, zh: string) =>
    tx(languageMode, { vi, en, zh });

  const lint = useMemo(() => lintAcademicPrompt(promptInput), [promptInput]);

  const handleApplyHardened = () => {
    setPromptInput(lint.hardenedPrompt);
    onScoreLogged?.(100);
    onToast?.(
      t(
        "Đã tự động bổ sung các ràng buộc chuẩn Q1 vào Prompt!",
        "Auto-hardened prompt with missing Q1 guardrails!",
        "已自动为 Prompt 补齐缺失的 Q1 严谨性约束！"
      )
    );
  };

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(promptInput);
      setCopied(true);
      onScoreLogged?.(lint.score);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  const handleExportOsfLog = () => {
    const md = [
      "# AI Prompt Reproducibility Log (OSF / Online Appendix)",
      `- **Date:** ${new Date().toISOString().slice(0, 10)}`,
      `- **Model / Version:** ${modelName}`,
      `- **Temperature:** ${temperature}`,
      `- **Q1 Prompt Rigor Score:** ${lint.score}/100 (Grade ${lint.grade})`,
      "",
      "## Final Verbatim Prompt",
      "```text",
      promptInput,
      "```",
    ].join("\n");
    downloadTextFile(md, makeReportFilename("ai-prompt-reproducibility-log", "osf", "md"));
    onScoreLogged?.(lint.score);
  };

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 border border-cyan-200/90 dark:border-cyan-900/60 shadow-sm overflow-hidden">
      <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-cyan-50/90 via-white to-sky-50/70 dark:from-cyan-950/30 dark:via-slate-900 dark:to-sky-950/20 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-cyan-700 dark:text-cyan-400">
            <Gauge size={13} />
            <span>
              {t(
                "BỘ CHẤM ĐIỂM PROMPT HỌC THUẬT 6 TRỤC Q1 & XUẤT NHẬT KÝ TÁI LẬP OSF",
                "6-AXIS Q1 PROMPT QUALITY LINTER & OSF REPRODUCIBILITY LOG",
                "6 维度 Q1 学术 PROMPT 评分器与 OSF 可复现日志"
              )}
            </span>
          </div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5 flex flex-wrap items-center gap-2">
            <span>
              {t(
                "Chấm điểm, tự động gia cố chống ảo giác & xuất nhật ký tái lập Prompt",
                "Score any prompt, auto-harden anti-hallucination rules & export OSF log",
                "即时评估 Prompt 严谨度，一键加固防幻觉约束并导出 OSF 复现日志"
              )}
            </span>
            <GlossaryLink slug="prompt-engineering-research" label="Prompt Engineering ↗" compact />
            <GlossaryLink slug="osf" label="OSF ↗" compact />
          </h2>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div
            className={`px-3 py-1.5 rounded-xl font-mono text-sm font-bold border ${
              lint.score >= 85
                ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800"
                : lint.score >= 60
                  ? "bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800"
                  : "bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800"
            }`}
          >
            {lint.score}/100 ({lint.grade})
          </div>
        </div>
      </div>

      <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-6 space-y-3">
          <textarea
            rows={7}
            value={promptInput}
            onChange={(e) => setPromptInput(e.target.value)}
            className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-mono leading-relaxed"
          />
          <div className="grid grid-cols-2 gap-2 text-xs">
            <input
              type="text"
              value={modelName}
              onChange={(e) => setModelName(e.target.value)}
              placeholder="Model version"
              className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
            />
            <input
              type="text"
              value={temperature}
              onChange={(e) => setTemperature(e.target.value)}
              placeholder="Temperature (e.g. 0.2)"
              className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {lint.score < 100 && (
              <button
                type="button"
                onClick={handleApplyHardened}
                className="px-3.5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Wand2 size={13} />
                <span>{t("Tự động gia cố chuẩn Q1", "Auto-Harden to Q1 Standard", "一键加固至 Q1 标准")}</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleCopyPrompt}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              {copied ? <Check size={12} /> : <Copy size={12} />}
              <span>{copied ? t("Đã chép", "Copied", "已复制") : t("Chép Prompt", "Copy Prompt", "复制 Prompt")}</span>
            </button>
            <button
              type="button"
              onClick={handleExportOsfLog}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Download size={12} />
              <span>{t("Xuất OSF Log (.md)", "Export OSF Log (.md)", "导出 OSF 日志 (.md)")}</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-2">
          {lint.axes.map((a) => (
            <div
              key={a.id}
              className={`p-3 rounded-xl border text-xs flex items-start gap-2.5 ${
                a.passed
                  ? "bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200/80 dark:border-emerald-900/50"
                  : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800"
              }`}
            >
              {a.passed ? (
                <CheckCircle2 size={15} className="text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <XCircle size={15} className="text-rose-500 shrink-0 mt-0.5" />
              )}
              <div className="min-w-0">
                <div className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <span>{t(a.labelVi, a.labelEn, a.labelZh)}</span>
                  <span className="text-[10px] font-mono text-slate-500">+{a.weight}pt</span>
                </div>
                {!a.passed && (
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    {t(a.tipVi, a.tipEn, a.tipZh)}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useMemo, useState } from "react";
import { Calculator, CheckCircle2, AlertTriangle, XCircle, Sparkles } from "lucide-react";
import { tx, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import {
  runStatcheckAudit,
  SAMPLE_STATCHECK_TEXT,
} from "@/lib/ai-research-advanced-algorithms";

interface StatcheckAuditorPanelProps {
  languageMode: SupportedLanguage;
}

export default function StatcheckAuditorPanel({
  languageMode,
}: StatcheckAuditorPanelProps) {
  const [text, setText] = useState(SAMPLE_STATCHECK_TEXT);

  const t = (vi: string, en: string, zh: string) =>
    tx(languageMode, { vi, en, zh });

  const report = useMemo(() => runStatcheckAudit(text), [text]);

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 border border-indigo-200/90 dark:border-indigo-900/60 shadow-sm overflow-hidden">
      <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-indigo-50/90 via-white to-violet-50/70 dark:from-indigo-950/30 dark:via-slate-900 dark:to-violet-950/20 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-indigo-700 dark:text-indigo-400">
            <Calculator size={13} />
            <span>
              {t(
                "THUẬT TOÁN STATCHECK · TÍNH LẠI P-VALUE CHÍNH XÁC TỪ PHÂN PHỐI (t, F, χ², r, z)",
                "STATCHECK ENGINE · EXACT DISTRIBUTION P-VALUE RECOMPUTATION (t, F, χ², r, z)",
                "STATCHECK 统计审计引擎 · 精确复算 APA 报告 p 值（t, F, χ², r, z）"
              )}
            </span>
          </div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5 flex flex-wrap items-center gap-2">
            <span>
              {t(
                "Bắt lỗi AI / người viết làm tròn sai hoặc đảo ngược ý nghĩa thống kê APA 7th",
                "Catch APA 7th p-value rounding errors & decision-reversing statistical mistakes",
                "自动捕获 AI 或作者在 Results 段落中的 p 值舍入错误与显著性反转"
              )}
            </span>
            <GlossaryLink slug="statcheck-statistical-consistency" label="Statcheck ↗" compact />
            <GlossaryLink slug="p-value" label="p-value ↗" compact />
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setText(SAMPLE_STATCHECK_TEXT)}
          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-50 cursor-pointer shrink-0 inline-flex items-center gap-1"
        >
          <Sparkles size={12} />
          <span>{t("Nạp đoạn Results mẫu", "Load Sample Results", "载入示例 Results")}</span>
        </button>
      </div>

      <div className="p-5 sm:p-6 space-y-4">
        <textarea
          rows={5}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={t(
            "Dán đoạn Results có biểu thức APA như t(48) = 2.64, p = .011; F(2, 117) = 6.45, p = .002; χ²(3) = 9.82, p = .020...",
            "Paste Results text containing APA statistics like t(48) = 2.64, p = .011; F(2, 117) = 6.45, p = .002...",
            "粘贴包含 APA 统计量的 Results 文本，如 t(48) = 2.64, p = .011; F(2, 117) = 6.45, p = .002..."
          )}
          className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-mono leading-relaxed"
        />

        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
            <div className="text-[10px] font-mono uppercase font-bold text-emerald-700 dark:text-emerald-400">
              {t("Khớp toán học", "Consistent", "数学一致")}
            </div>
            <div className="font-serif text-2xl font-bold text-emerald-800 dark:text-emerald-200">
              {report.consistent}
            </div>
          </div>
          <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
            <div className="text-[10px] font-mono uppercase font-bold text-amber-700 dark:text-amber-400">
              {t("Lệch làm tròn / APA", "APA / Rounding", "格式或舍入偏差")}
            </div>
            <div className="font-serif text-2xl font-bold text-amber-800 dark:text-amber-200">
              {report.warnings}
            </div>
          </div>
          <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800">
            <div className="text-[10px] font-mono uppercase font-bold text-rose-700 dark:text-rose-400">
              {t("Đảo kết luận (α=.05)", "Decision Errors", "显著性反转错误")}
            </div>
            <div className="font-serif text-2xl font-bold text-rose-800 dark:text-rose-200">
              {report.decisionErrors}
            </div>
          </div>
        </div>

        {report.findings.length > 0 ? (
          <div className="space-y-2">
            {report.findings.map((f, idx) => {
              const cls =
                f.status === "consistent"
                  ? "bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/60"
                  : f.status === "apa-or-rounding"
                    ? "bg-amber-50/70 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900/60"
                    : "bg-rose-50/80 dark:bg-rose-950/25 border-rose-200 dark:border-rose-900/60";
              return (
                <div key={idx} className={`p-3 rounded-xl border text-xs flex items-start gap-2.5 ${cls}`}>
                  {f.status === "consistent" ? (
                    <CheckCircle2 size={15} className="text-emerald-600 shrink-0 mt-0.5" />
                  ) : f.status === "apa-or-rounding" ? (
                    <AlertTriangle size={15} className="text-amber-600 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle size={15} className="text-rose-600 shrink-0 mt-0.5" />
                  )}
                  <div className="min-w-0">
                    <div className="font-mono font-bold text-slate-900 dark:text-white">
                      {f.raw}
                    </div>
                    <div className="text-[11px] text-slate-700 dark:text-slate-300 mt-0.5">
                      {t(f.noteVi, f.noteEn, f.noteZh)}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-dashed border-slate-300 dark:border-slate-700 text-xs text-slate-500 text-center">
            {t(
              "Chưa phát hiện biểu thức thống kê chuẩn APA (t, F, χ², r, z kèm p) trong đoạn văn.",
              "No APA-formatted statistics (t, F, χ², r, z with p-value) detected yet.",
              "尚未检测到符合 APA 格式的统计表达式（t、F、χ²、r、z 及 p 值）。"
            )}
          </div>
        )}
      </div>
    </section>
  );
}

"use client";

import React, { useMemo, useState } from "react";
import { Scale, Copy, Check, Sparkles } from "lucide-react";
import { tx, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import {
  parseCodingPairs,
  computeHumanAiAgreement,
  SAMPLE_CODING_PAIRS,
} from "@/lib/ai-research-algorithms";

interface HumanAiCoderLabPanelProps {
  languageMode: SupportedLanguage;
  onKappaComputed?: (kappa: number) => void;
  onToast?: (msg: string) => void;
}

export default function HumanAiCoderLabPanel({
  languageMode,
  onKappaComputed,
  onToast,
}: HumanAiCoderLabPanelProps) {
  const [rawPairs, setRawPairs] = useState(SAMPLE_CODING_PAIRS);
  const [copied, setCopied] = useState(false);

  const t = (vi: string, en: string, zh: string) =>
    tx(languageMode, { vi, en, zh });

  const result = useMemo(() => {
    const pairs = parseCodingPairs(rawPairs);
    return computeHumanAiAgreement(pairs);
  }, [rawPairs]);

  const handleCopyMethods = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.methodsText[languageMode]);
      setCopied(true);
      onKappaComputed?.(result.cohensKappa);
      onToast?.(
        t(
          `Đã chép đoạn giải trình Cohen's κ = ${result.cohensKappa.toFixed(3)}`,
          `Copied Methods justification (Cohen's κ = ${result.cohensKappa.toFixed(3)})`,
          `已复制 Methods 报告段落（Cohen's κ = ${result.cohensKappa.toFixed(3)}）`
        )
      );
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 border border-indigo-200/90 dark:border-indigo-900/60 shadow-sm overflow-hidden">
      <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-indigo-50/90 via-white to-cyan-50/70 dark:from-indigo-950/30 dark:via-slate-900 dark:to-cyan-950/20 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-indigo-700 dark:text-indigo-400">
            <Scale size={13} />
            <span>
              {t(
                "KIỂM ĐỊNH ĐỘ ĐỒNG THUẬN AI–NGƯỜI (LLM-AS-A-CODER · COHEN'S κ & MACRO-F1)",
                "HUMAN–AI INTER-CODER RELIABILITY LAB (COHEN'S κ & MACRO-F1)",
                "人机编码一致性检验实验室（COHEN'S κ 与 MACRO-F1）"
              )}
            </span>
          </div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5 flex flex-wrap items-center gap-2">
            <span>
              {t(
                "Tính Cohen's κ, Ma trận nhầm lẫn & Macro-F1 khi dùng AI mã hóa văn bản",
                "Compute Cohen's κ, Confusion Matrix & Macro-F1 for LLM-assisted coding",
                "计算 LLM 辅助文本编码的 Cohen's κ、混淆矩阵与 Macro-F1"
              )}
            </span>
            <GlossaryLink slug="llm-as-a-judge" label="LLM-as-a-Coder ↗" compact />
            <GlossaryLink slug="cohens-kappa-coefficient" label="Cohen's κ ↗" compact />
            <GlossaryLink slug="krippendorffs-alpha" label="Krippendorff's α ↗" compact />
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setRawPairs(SAMPLE_CODING_PAIRS)}
          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-50 cursor-pointer shrink-0 inline-flex items-center gap-1"
        >
          <Sparkles size={12} />
          <span>{t("Nạp dữ liệu mẫu (n=20)", "Load Sample (n=20)", "载入示例数据 (n=20)")}</span>
        </button>
      </div>

      <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-5 space-y-2">
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-200">
            {t(
              "Dán 2 cột nhãn: Người mã hóa, AI mã hóa (mỗi dòng 1 mẫu, phân tách dấu phẩy/Tab)",
              "Paste 2 columns: Human_Label, AI_Label (one item per line, comma or tab separated)",
              "粘贴两列标签：人工编码, AI编码（每行一条，逗号或制表符分隔）"
            )}
          </label>
          <textarea
            rows={10}
            value={rawPairs}
            onChange={(e) => setRawPairs(e.target.value)}
            className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-mono leading-relaxed"
          />
        </div>

        <div className="lg:col-span-7 space-y-4">
          {result ? (
            <>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-3.5 rounded-xl bg-indigo-50/80 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800">
                  <div className="text-[10px] font-mono uppercase font-bold text-indigo-700 dark:text-indigo-400">
                    Cohen&apos;s κ
                  </div>
                  <div className="font-serif text-2xl font-bold text-indigo-950 dark:text-white">
                    {result.cohensKappa.toFixed(3)}
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
                  <div className="text-[10px] font-mono uppercase font-bold text-emerald-700 dark:text-emerald-400">
                    Macro-F1
                  </div>
                  <div className="font-serif text-2xl font-bold text-emerald-800 dark:text-emerald-200">
                    {result.macroF1.toFixed(3)}
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                  <div className="text-[10px] font-mono uppercase font-bold text-slate-500">
                    {t("Đồng thuận thô", "Raw Agreement", "原始一致率")} (n={result.n})
                  </div>
                  <div className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
                    {result.percentAgreement.toFixed(1)}%
                  </div>
                </div>
              </div>

              {/* Per-Class Precision / Recall / F1 */}
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="text-[10px] font-mono uppercase text-slate-500 border-b border-slate-200 dark:border-slate-800">
                    <tr>
                      <th className="py-1.5">{t("Nhãn", "Class", "类别")}</th>
                      <th className="py-1.5 text-right">Precision</th>
                      <th className="py-1.5 text-right">Recall</th>
                      <th className="py-1.5 text-right">F1</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800">
                    {result.classMetrics.map((m) => (
                      <tr key={m.label}>
                        <td className="py-1.5 font-bold">{m.label}</td>
                        <td className="py-1.5 text-right font-mono">{m.precision.toFixed(3)}</td>
                        <td className="py-1.5 text-right font-mono">{m.recall.toFixed(3)}</td>
                        <td className="py-1.5 text-right font-mono font-bold text-indigo-700 dark:text-indigo-300">
                          {m.f1.toFixed(3)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Publication-Ready Methods Paragraph */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                    {t("Đoạn báo cáo chuẩn mục Methods (Q1):", "Ready-to-Paste Q1 Methods Paragraph:", "可直接粘贴至 Methods 的信度报告：")}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyMethods}
                    className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    {copied ? <Check size={11} /> : <Copy size={11} />}
                    <span>{copied ? t("Đã chép & Lưu", "Copied & Saved", "已复制并保存") : t("Chép & Lưu", "Copy & Save", "复制并保存")}</span>
                  </button>
                </div>
                <p className="text-xs font-serif text-slate-700 dark:text-slate-200 leading-relaxed">
                  {result.methodsText[languageMode]}
                </p>
              </div>
            </>
          ) : (
            <div className="p-6 rounded-xl bg-slate-50 dark:bg-slate-950 border border-dashed border-slate-300 dark:border-slate-700 text-xs text-slate-500 text-center">
              {t("Nhập ít nhất 2 dòng nhãn (Người, AI) để tính Cohen's κ.", "Enter at least 2 Human,AI label pairs to compute Cohen's κ.", "请输入至少 2 行（人工, AI）编码对以计算 Cohen's κ。")}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

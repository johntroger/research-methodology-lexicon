"use client";

import React, { useMemo, useState } from "react";
import { Scale, Copy, Check, Sparkles, AlertTriangle } from "lucide-react";
import { tx, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import {
  parseCodingPairs,
  computeHumanAiAgreement,
  SAMPLE_CODING_PAIRS,
} from "@/lib/ai-research-algorithms";
import {
  computeMultiRaterReliability,
  SAMPLE_MULTI_RATER_CSV,
} from "@/lib/ai-research-advanced-algorithms";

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
  const [mode, setMode] = useState<"two" | "multi">("multi");
  const [rawPairs, setRawPairs] = useState(SAMPLE_CODING_PAIRS);
  const [rawMulti, setRawMulti] = useState(SAMPLE_MULTI_RATER_CSV);
  const [copied, setCopied] = useState(false);

  const t = (vi: string, en: string, zh: string) =>
    tx(languageMode, { vi, en, zh });

  const twoResult = useMemo(() => {
    if (mode !== "two") return null;
    return computeHumanAiAgreement(parseCodingPairs(rawPairs));
  }, [mode, rawPairs]);

  const multiResult = useMemo(() => {
    if (mode !== "multi") return null;
    return computeMultiRaterReliability(rawMulti);
  }, [mode, rawMulti]);

  const activeMethodsText =
    mode === "two"
      ? twoResult?.methodsText[languageMode] ?? ""
      : multiResult?.methodsText[languageMode] ?? "";

  const activeMetric =
    mode === "two"
      ? twoResult?.cohensKappa ?? null
      : multiResult?.krippendorffAlpha ?? null;

  const handleCopyMethods = async () => {
    if (!activeMethodsText) return;
    try {
      await navigator.clipboard.writeText(activeMethodsText);
      setCopied(true);
      if (activeMetric !== null) onKappaComputed?.(activeMetric);
      onToast?.(
        t(
          "Đã chép đoạn báo cáo độ tin cậy mã hóa chuẩn Methods!",
          "Copied publication-ready reliability paragraph!",
          "已复制可直接粘贴至 Methods 的编码信度报告！"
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
                "KIỂM ĐỊNH ĐỘ ĐỒNG THUẬN AI–NGƯỜI (COHEN'S κ · KRIPPENDORFF'S α · FLEISS' κ)",
                "HUMAN–AI INTER-CODER RELIABILITY LAB (COHEN'S κ · KRIPPENDORFF'S α · FLEISS' κ)",
                "人机编码一致性实验室（COHEN'S κ · KRIPPENDORFF'S α · FLEISS' κ）"
              )}
            </span>
          </div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5 flex flex-wrap items-center gap-2">
            <span>
              {t(
                "Đo đồng thuận 2 bên hoặc Đa mô hình (Người + Claude + Gemini) & lọc ca bất đồng cao nhất",
                "Compute 2-rater or multi-LLM agreement & rank highest-entropy disagreements for adjudication",
                "计算双人或多模型编码一致性，并按香农熵排序高分歧样本供人工仲裁"
              )}
            </span>
            <GlossaryLink slug="llm-as-a-judge" label="LLM-as-a-Coder ↗" compact />
            <GlossaryLink slug="cohens-kappa-coefficient" label="Cohen's κ ↗" compact />
            <GlossaryLink slug="krippendorffs-alpha" label="Krippendorff's α ↗" compact />
            <GlossaryLink slug="fleiss-kappa-multi-rater" label="Fleiss' κ ↗" compact />
          </h2>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="flex items-center p-1 rounded-xl bg-white dark:bg-slate-950 border border-indigo-200 dark:border-slate-700 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setMode("multi")}
              className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                mode === "multi"
                  ? "bg-indigo-600 text-white"
                  : "text-slate-600 dark:text-slate-300"
              }`}
            >
              {t("Đa mô hình (3+ cột)", "Multi-Rater (3+)", "多模型 (3+ 列)")}
            </button>
            <button
              type="button"
              onClick={() => setMode("two")}
              className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                mode === "two"
                  ? "bg-indigo-600 text-white"
                  : "text-slate-600 dark:text-slate-300"
              }`}
            >
              {t("2 cột (Người vs AI)", "2-Rater (κ + F1)", "双列 (人 vs AI)")}
            </button>
          </div>
          <button
            type="button"
            onClick={() =>
              mode === "multi"
                ? setRawMulti(SAMPLE_MULTI_RATER_CSV)
                : setRawPairs(SAMPLE_CODING_PAIRS)
            }
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 cursor-pointer inline-flex items-center gap-1"
          >
            <Sparkles size={12} />
            <span>{t("Mẫu", "Sample", "示例")}</span>
          </button>
        </div>
      </div>

      <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-5 space-y-2">
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-200">
            {mode === "multi"
              ? t(
                  "Dán bảng CSV nhiều cột (VD: Human1, Human2, Claude, Gemini — ô khuyết ghi dấu - hoặc NA)",
                  "Paste multi-column CSV (e.g., Human1, Human2, Claude, Gemini — use - or NA for missing cells)",
                  "粘贴多列 CSV（如 Human1, Human2, Claude, Gemini，缺失项填 - 或 NA）"
                )
              : t(
                  "Dán 2 cột nhãn: Người mã hóa, AI mã hóa (mỗi dòng 1 mẫu)",
                  "Paste 2 columns: Human_Label, AI_Label (one item per line)",
                  "粘贴两列标签：人工编码, AI编码（每行一条）"
                )}
          </label>
          <textarea
            rows={11}
            value={mode === "multi" ? rawMulti : rawPairs}
            onChange={(e) =>
              mode === "multi"
                ? setRawMulti(e.target.value)
                : setRawPairs(e.target.value)
            }
            className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-mono leading-relaxed"
          />
        </div>

        <div className="lg:col-span-7 space-y-4">
          {mode === "multi" && multiResult && (
            <>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-3.5 rounded-xl bg-indigo-50/80 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800">
                  <div className="text-[10px] font-mono uppercase font-bold text-indigo-700 dark:text-indigo-400">
                    Krippendorff&apos;s α
                  </div>
                  <div className="font-serif text-2xl font-bold text-indigo-950 dark:text-white">
                    {multiResult.krippendorffAlpha.toFixed(3)}
                  </div>
                  <div className="text-[10px] text-slate-500">
                    {multiResult.nRaters} raters · {multiResult.missingCells} NA
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
                  <div className="text-[10px] font-mono uppercase font-bold text-emerald-700 dark:text-emerald-400">
                    Fleiss&apos; κ
                  </div>
                  <div className="font-serif text-2xl font-bold text-emerald-800 dark:text-emerald-200">
                    {multiResult.fleissKappa !== null ? multiResult.fleissKappa.toFixed(3) : "N/A"}
                  </div>
                  <div className="text-[10px] text-slate-500">
                    n={multiResult.completeRowsForFleiss} complete
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
                  <div className="text-[10px] font-mono uppercase font-bold text-amber-700 dark:text-amber-400">
                    {t("Cỡ mẫu kiểm định (±.05)", "Min Validation N", "建议验证样本量")}
                  </div>
                  <div className="font-serif text-2xl font-bold text-amber-900 dark:text-amber-200">
                    n ≥ {multiResult.recommendedValN}
                  </div>
                  <div className="text-[10px] text-slate-500">95% CI width</div>
                </div>
              </div>

              {/* Shannon Entropy Disagreement Adjudication Queue */}
              {multiResult.topDisagreements.length > 0 && (
                <div className="p-3.5 rounded-xl bg-rose-50/60 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/50 space-y-2 text-xs">
                  <div className="font-bold text-rose-900 dark:text-rose-200 flex items-center gap-1.5">
                    <AlertTriangle size={14} className="text-rose-600" />
                    <span>
                      {t(
                        "Hàng chờ Phân xử (Entropy bất đồng cao nhất — ưu tiên chuyên gia họp chốt):",
                        "Active Adjudication Queue (Highest Shannon-Entropy Disagreements):",
                        "高分歧仲裁队列（按香农熵从高到低排序，优先人工复核）："
                      )}
                    </span>
                  </div>
                  <div className="space-y-1">
                    {multiResult.topDisagreements.map((d) => (
                      <div
                        key={d.rowIndex}
                        className="flex flex-wrap items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-rose-200/70 dark:border-rose-900/50 font-mono text-[11px]"
                      >
                        <span>
                          <strong>Row #{d.rowIndex}</strong>: [{d.labels.join(" | ")}]
                        </span>
                        <span className="text-rose-700 dark:text-rose-300 font-bold">
                          H = {d.entropy.toFixed(2)} bits
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {mode === "two" && twoResult && (
            <>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-3.5 rounded-xl bg-indigo-50/80 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800">
                  <div className="text-[10px] font-mono uppercase font-bold text-indigo-700 dark:text-indigo-400">
                    Cohen&apos;s κ
                  </div>
                  <div className="font-serif text-2xl font-bold text-indigo-950 dark:text-white">
                    {twoResult.cohensKappa.toFixed(3)}
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
                  <div className="text-[10px] font-mono uppercase font-bold text-emerald-700 dark:text-emerald-400">
                    Macro-F1
                  </div>
                  <div className="font-serif text-2xl font-bold text-emerald-800 dark:text-emerald-200">
                    {twoResult.macroF1.toFixed(3)}
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                  <div className="text-[10px] font-mono uppercase font-bold text-slate-500">
                    {t("Đồng thuận thô", "Raw Agreement", "原始一致率")} (n={twoResult.n})
                  </div>
                  <div className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
                    {twoResult.percentAgreement.toFixed(1)}%
                  </div>
                </div>
              </div>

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
                    {twoResult.classMetrics.map((m) => (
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
            </>
          )}

          {activeMethodsText && (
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
                {activeMethodsText}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useMemo, useState } from "react";
import { Cpu, Copy, Check, AlertTriangle } from "lucide-react";
import { tx, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import {
  LLM_PRICING_MODELS,
  simulateLlmBatching,
  type BatchSimParams,
} from "@/lib/ai-research-advanced-algorithms";

interface LlmBatchCostSimulatorPanelProps {
  languageMode: SupportedLanguage;
  onToast?: (msg: string) => void;
}

export default function LlmBatchCostSimulatorPanel({
  languageMode,
  onToast,
}: LlmBatchCostSimulatorPanelProps) {
  const [params, setParams] = useState<BatchSimParams>({
    modelId: "gemini-2.5-flash",
    numItems: 3000,
    avgWordsPerItem: 180,
    systemPromptTokens: 600,
    outputTokensPerItem: 45,
    batchSize: 10,
  });
  const [copied, setCopied] = useState(false);

  const patch = (next: Partial<BatchSimParams>) =>
    setParams((prev) => ({ ...prev, ...next }));

  const t = (vi: string, en: string, zh: string) =>
    tx(languageMode, { vi, en, zh });

  const sim = useMemo(() => simulateLlmBatching(params), [params]);

  const handleCopyScript = async () => {
    try {
      await navigator.clipboard.writeText(sim.pythonScript);
      setCopied(true);
      onToast?.(
        t(
          "Đã chép mã Python chạy lô có checkpoint lưu tiến trình!",
          "Copied resumable Python batch script!",
          "已复制带断点续传功能的 Python 批处理脚本！"
        )
      );
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 border border-sky-200/90 dark:border-sky-900/60 shadow-sm overflow-hidden">
      <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-sky-50/90 via-white to-cyan-50/70 dark:from-sky-950/30 dark:via-slate-900 dark:to-cyan-950/20 space-y-1">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-sky-700 dark:text-sky-400">
          <Cpu size={13} />
          <span>
            {t(
              "MÔ PHỎNG CHI PHÍ TOKEN, BATCHING CHỐNG LOST-IN-THE-MIDDLE & SINH SCRIPT PYTHON",
              "LLM CORPUS BATCHING, TOKEN COST & LOST-IN-THE-MIDDLE SIMULATOR",
              "LLM 语料批处理成本、上下文注意力衰减与 Python 脚本模拟器"
            )}
          </span>
        </div>
        <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex flex-wrap items-center gap-2">
          <span>
            {t(
              "Ước lượng chi phí API khi sàng lọc hàng nghìn tóm tắt / mã hóa bình luận & tối ưu cỡ lô",
              "Estimate API token cost, runtime & optimal batch size for large-scale screening or coding",
              "精准测算大规模文献筛选/文本编码的 Token 费用、耗时与最优批次规模"
            )}
          </span>
          <GlossaryLink slug="lost-in-the-middle-llm-context" label="Lost-in-the-Middle ↗" compact />
        </h2>
      </div>

      <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start text-xs">
        <div className="lg:col-span-5 space-y-3.5 p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
          <div>
            <label className="block font-bold mb-1">{t("Mô hình LLM", "LLM Model", "选择 LLM 模型")}</label>
            <select
              value={params.modelId}
              onChange={(e) => patch({ modelId: e.target.value })}
              className="w-full px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-semibold"
            >
              {LLM_PRICING_MODELS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} (${m.inputPer1M}/1M in · ${m.outputPer1M}/1M out)
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold mb-1">{t("Tổng số bản ghi", "Corpus Items", "总文本条数")}</label>
              <input
                type="number"
                min={10}
                max={200000}
                step={100}
                value={params.numItems}
                onChange={(e) => patch({ numItems: Math.max(10, Number(e.target.value) || 100) })}
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono"
              />
            </div>
            <div>
              <label className="block font-bold mb-1">{t("Số từ TB / mục", "Avg Words / Item", "单条平均词数")}</label>
              <input
                type="number"
                min={15}
                max={2000}
                step={10}
                value={params.avgWordsPerItem}
                onChange={(e) => patch({ avgWordsPerItem: Math.max(15, Number(e.target.value) || 100) })}
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between font-bold mb-1">
              <span>{t("Kích thước lô (Batch Size / request)", "Batch Size (items/request)", "单次批处理条数 (Batch Size)")}</span>
              <span className="font-mono text-sky-700 dark:text-sky-400">
                {params.batchSize} ({t("khuyến nghị", "optimal", "建议")}: {sim.optimalBatchSize})
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={60}
              value={params.batchSize}
              onChange={(e) => patch({ batchSize: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold mb-1">System + Few-Shot (tok)</label>
              <input
                type="number"
                min={100}
                max={8000}
                step={100}
                value={params.systemPromptTokens}
                onChange={(e) => patch({ systemPromptTokens: Math.max(100, Number(e.target.value) || 500) })}
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono"
              />
            </div>
            <div>
              <label className="block font-bold mb-1">Output / item (tok)</label>
              <input
                type="number"
                min={10}
                max={500}
                step={5}
                value={params.outputTokensPerItem}
                onChange={(e) => patch({ outputTokensPerItem: Math.max(10, Number(e.target.value) || 40) })}
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="p-3 rounded-xl bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800">
              <div className="text-[10px] font-mono uppercase font-bold text-sky-700 dark:text-sky-300">
                {t("Ước tính chi phí", "Est. API Cost", "预计费用")}
              </div>
              <div className="font-serif text-2xl font-bold text-sky-950 dark:text-white">
                ${sim.estimatedCostUsd.toFixed(2)}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div className="text-[10px] font-mono uppercase font-bold text-slate-500">
                {t("Giữ chú ý ngữ cảnh", "Context Retention", "上下文保持率")}
              </div>
              <div
                className={`font-serif text-2xl font-bold ${
                  sim.attentionRetentionPct >= 88
                    ? "text-emerald-700 dark:text-emerald-400"
                    : sim.attentionRetentionPct >= 75
                      ? "text-amber-700 dark:text-amber-400"
                      : "text-rose-700 dark:text-rose-400"
                }`}
              >
                {sim.attentionRetentionPct}%
              </div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div className="text-[10px] font-mono uppercase font-bold text-slate-500">
                {t("Số lượt gọi / Phút", "Requests / Min", "请求数 / 分钟")}
              </div>
              <div className="font-serif text-lg font-bold text-slate-900 dark:text-white mt-1">
                {sim.totalRequests.toLocaleString()} / {sim.estimatedMinutes.toFixed(1)}m
              </div>
            </div>
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
              <div className="text-[10px] font-mono uppercase font-bold text-emerald-700 dark:text-emerald-400">
                {t("Mẫu kiểm tay Q1", "Gold Validation", "人工黄金样本")}
              </div>
              <div className="font-serif text-2xl font-bold text-emerald-800 dark:text-emerald-200">
                n = {sim.validationSampleN}
              </div>
            </div>
          </div>

          {sim.attentionRetentionPct < 82 && (
            <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200 flex items-start gap-2">
              <AlertTriangle size={15} className="text-amber-600 shrink-0 mt-0.5" />
              <span>
                {t(
                  `Cảnh báo Lost-in-the-Middle: Batch size = ${params.batchSize} quá lớn khiến độ chính xác phân loại các mục ở giữa dễ suy giảm. Nên giảm về khoảng ${sim.optimalBatchSize} mục/lượt.`,
                  `Lost-in-the-Middle Alert: Batch size = ${params.batchSize} risks mid-context accuracy drops. Consider reducing to ~${sim.optimalBatchSize} items/request.`,
                  `“中间遗忘”预警：当前批次 ${params.batchSize} 过大，可能导致中间条目分类精度下降，建议降至约 ${sim.optimalBatchSize} 条/次。`
                )}
              </span>
            </div>
          )}

          <div className="rounded-xl bg-slate-900 border border-slate-800 overflow-hidden">
            <div className="px-4 py-2 border-b border-slate-800 flex items-center justify-between">
              <span className="font-mono text-[11px] font-bold text-sky-300">
                Python Resumable Batch Script (JSONL Checkpoint)
              </span>
              <button
                type="button"
                onClick={handleCopyScript}
                className="px-2.5 py-1 rounded bg-slate-700 hover:bg-slate-600 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                {copied ? <Check size={11} /> : <Copy size={11} />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>
            <pre className="p-3.5 text-[11px] font-mono text-slate-100 whitespace-pre-wrap overflow-x-auto leading-relaxed">
              {sim.pythonScript}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}

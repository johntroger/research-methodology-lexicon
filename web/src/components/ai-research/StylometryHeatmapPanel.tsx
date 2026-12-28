"use client";

import React, { useMemo, useState } from "react";
import { Activity, Sparkles } from "lucide-react";
import { tx, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import {
  analyzeStylometry,
  SAMPLE_AI_STYLE_TEXT,
} from "@/lib/ai-research-advanced-algorithms";

interface StylometryHeatmapPanelProps {
  languageMode: SupportedLanguage;
}

export default function StylometryHeatmapPanel({
  languageMode,
}: StylometryHeatmapPanelProps) {
  const [text, setText] = useState(SAMPLE_AI_STYLE_TEXT);

  const t = (vi: string, en: string, zh: string) =>
    tx(languageMode, { vi, en, zh });

  const result = useMemo(() => analyzeStylometry(text), [text]);

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 border border-purple-200/90 dark:border-purple-900/60 shadow-sm overflow-hidden">
      <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-purple-50/90 via-white to-fuchsia-50/60 dark:from-purple-950/30 dark:via-slate-900 dark:to-fuchsia-950/20 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-purple-700 dark:text-purple-400">
            <Activity size={13} />
            <span>
              {t(
                "PHÂN TÍCH VĂN PHONG ĐỊNH LƯỢNG · BURSTINESS, MATTR & BẢN ĐỒ NHIỆT TỪNG CÂU",
                "COMPUTATIONAL STYLOMETRY · BURSTINESS, MATTR & SENTENCE HEATMAP",
                "计算文体学分析 · 突发度 (BURSTINESS)、MATTR 与逐句热力图"
              )}
            </span>
          </div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5 flex flex-wrap items-center gap-2">
            <span>
              {t(
                "Đo nhịp điệu câu, độ đa dạng từ vựng & soi câu đều nhịp kiểu AI để biên tập tự nhiên chuẩn Q1",
                "Measure sentence-length burstiness, lexical richness & highlight overly uniform or overclaimed sentences",
                "量化句长节奏与词汇多样性，高亮过度均匀或夸大断言的句子辅助 Q1 润色"
              )}
            </span>
            <GlossaryLink slug="stylometric-burstiness-ai-prose" label="Burstiness & MATTR ↗" compact />
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setText(SAMPLE_AI_STYLE_TEXT)}
          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 border border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300 cursor-pointer shrink-0 inline-flex items-center gap-1"
        >
          <Sparkles size={12} />
          <span>{t("Nạp đoạn văn mẫu", "Load Sample Prose", "载入示例段落")}</span>
        </button>
      </div>

      <div className="p-5 sm:p-6 space-y-4">
        <textarea
          rows={4}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={t(
            "Dán đoạn Abstract, Introduction hoặc Discussion để phân tích nhịp điệu Burstiness & MATTR...",
            "Paste an Abstract, Introduction, or Discussion paragraph to analyze Burstiness & MATTR...",
            "粘贴摘要、引言或讨论段落以分析句长突发度与 MATTR..."
          )}
          className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs leading-relaxed"
        />

        {result && (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="p-3 rounded-xl bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800">
                <div className="text-[10px] font-mono uppercase font-bold text-purple-700 dark:text-purple-300">
                  {t("Điểm Tự nhiên Q1", "Q1 Naturalness", "学术自然度")}
                </div>
                <div className="font-serif text-2xl font-bold text-purple-950 dark:text-white">
                  {result.naturalnessScore}/100
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <div className="text-[10px] font-mono uppercase font-bold text-slate-500">
                  Burstiness (CV)
                </div>
                <div className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
                  {result.cv.toFixed(2)}
                </div>
                <div className="text-[10px] text-slate-400">target ≥ 0.35</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <div className="text-[10px] font-mono uppercase font-bold text-slate-500">
                  MATTR (Lexical)
                </div>
                <div className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
                  {result.mattr.toFixed(2)}
                </div>
                <div className="text-[10px] text-slate-400">target ≥ 0.65</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <div className="text-[10px] font-mono uppercase font-bold text-slate-500">
                  Hedging / Overclaim
                </div>
                <div className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
                  {result.hedgingCount} / {result.overclaimingCount}
                </div>
                <div className="text-[10px] text-slate-400">
                  {t("Neo bằng chứng:", "Evidence:", "实证锚点：")} {result.evidenceAnchors}
                </div>
              </div>
            </div>

            {/* Sentence-by-Sentence Heatmap */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="text-[11px] font-bold text-slate-700 dark:text-slate-200">
                {t("Bản đồ nhiệt từng câu (Sentence Heatmap):", "Sentence-by-Sentence Heatmap:", "逐句文体热力图：")}
              </div>
              <div className="space-y-1.5 text-xs leading-relaxed">
                {result.sentences.map((s, idx) => {
                  const hasWarn = s.flags.includes("cliche") || s.flags.includes("overclaim");
                  const isUniform = s.flags.includes("uniform");
                  const isGrounded = s.flags.includes("grounded");
                  const cls = hasWarn
                    ? "bg-rose-100/80 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 text-rose-950 dark:text-rose-100"
                    : isUniform
                      ? "bg-amber-100/70 dark:bg-amber-950/35 border-amber-300 dark:border-amber-800 text-amber-950 dark:text-amber-100"
                      : isGrounded
                        ? "bg-emerald-100/60 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800 text-emerald-950 dark:text-emerald-100"
                        : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200";
                  return (
                    <div key={idx} className={`p-2.5 rounded-lg border ${cls}`}>
                      <span>{s.text}</span>
                      <span className="ml-2 inline-flex flex-wrap gap-1 align-middle">
                        <span className="px-1.5 py-0.5 rounded bg-black/10 dark:bg-white/10 font-mono text-[9px]">
                          {s.wordCount}w
                        </span>
                        {s.flags.map((fl) => (
                          <span
                            key={fl}
                            className="px-1.5 py-0.5 rounded bg-slate-900 text-white font-mono text-[9px] uppercase"
                          >
                            {fl}
                          </span>
                        ))}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

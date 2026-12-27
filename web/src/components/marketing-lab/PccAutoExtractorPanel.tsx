"use client";

import React, { useMemo } from "react";
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Wand2,
} from "lucide-react";
import { tx, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import {
  extractPccFromText,
} from "@/lib/marketing-lab-algorithms";
import { TermEntry } from "@/lib/marketing-lab-data";

interface PccAutoExtractorPanelProps {
  languageMode: SupportedLanguage;
  topicText: string;
  onChangeTopicText: (text: string) => void;
  onApplyExtracted: (payload: {
    population: TermEntry | null;
    concept: TermEntry | null;
    context: TermEntry | null;
  }) => void;
}

const SAMPLE_PROMPTS = [
  {
    labelVi: "Livestream & Mua sắm bốc đồng Gen Z",
    labelEn: "Gen Z Impulse Buying in Live Commerce",
    labelZh: "直播电商与 Z 世代冲动购买",
    textVi: "Tác động của tương tác người xem livestream đến hành vi mua sắm bốc đồng của Gen Z trên TikTok Shop",
    textEn: "Impact of livestream viewer interaction on Gen Z impulse buying behavior on TikTok Shop",
  },
  {
    labelVi: "Greenwashing & Niềm tin thương hiệu",
    labelEn: "Greenwashing & Brand Trust",
    labelZh: "漂绿行为与品牌信任",
    textVi: "Hoài nghi greenwashing ảnh hưởng thế nào đến niềm tin thương hiệu và ý định mua xanh trên mạng xã hội",
    textEn: "How greenwashing skepticism affects brand trust and green purchase intention on social media",
  },
  {
    labelVi: "Cá nhân hóa AI trong ứng dụng di động",
    labelEn: "AI Personalization in Mobile Apps",
    labelZh: "移动应用中的 AI 个性化推荐",
    textVi: "Vai trò của cá nhân hóa bằng AI đến sự hài lòng và trung thành khách hàng trong thương mại điện tử",
    textEn: "Role of AI personalization in customer satisfaction and loyalty in e-commerce",
  },
];

export default function PccAutoExtractorPanel({
  languageMode,
  topicText,
  onChangeTopicText,
  onApplyExtracted,
}: PccAutoExtractorPanelProps) {
  const t = (vi: string, en: string, zh: string) =>
    tx(languageMode, { vi, en, zh });
  const useEnData = languageMode !== "vi";

  const extraction = useMemo(
    () => (topicText.trim() ? extractPccFromText(topicText) : null),
    [topicText]
  );

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 border border-purple-200/90 dark:border-purple-900/60 shadow-sm overflow-hidden mb-6">
      <div className="p-5 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-purple-50/90 via-white to-blue-50/70 dark:from-purple-950/35 dark:via-slate-900 dark:to-blue-950/25 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-purple-700 dark:text-purple-400">
            <Wand2 size={13} />
            <span>
              {t(
                "Thuật toán · Tự động Bóc tách PCC & Chấm điểm Câu hỏi",
                "Algorithm · Bilingual PCC Auto-Extractor & Clarity Scorer",
                "算法 · PCC 自动提取与研究问题清晰度评分"
              )}
            </span>
          </div>
          {extraction && (
            <span
              className={`px-2.5 py-0.5 rounded-full text-xs font-mono font-bold ${
                extraction.clarityScore >= 80
                  ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                  : extraction.clarityScore >= 55
                    ? "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                    : "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
              }`}
            >
              {t("Độ rõ PCC", "PCC Clarity", "PCC 清晰度")}: {extraction.clarityScore}/100
            </span>
          )}
        </div>
        <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white flex flex-wrap items-center gap-2">
          <span>
            {t(
              "Dán tên đề tài bất kỳ — thuật toán tự tách P–C–C & chấm độ sắc nét",
              "Paste any research topic to auto-extract P–C–C & sharper questions",
              "粘贴任意研究主题 — 自动提取 P–C–C 并优化研究问题"
            )}
          </span>
          <GlossaryLink slug="jbi-pcc-framework" label="JBI PCC ↗" compact />
          <GlossaryLink slug="spar-4-slr-protocol" label="SPAR-4-SLR ↗" compact />
        </h2>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] text-slate-500 font-semibold mr-1">
            {t("Thử nhanh:", "Try:", "快速体验：")}
          </span>
          {SAMPLE_PROMPTS.map((s) => (
            <button
              key={s.labelEn}
              type="button"
              onClick={() => onChangeTopicText(useEnData ? s.textEn : s.textVi)}
              className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-purple-500 cursor-pointer transition"
            >
              {t(s.labelVi, s.labelEn, s.labelZh)}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5 space-y-4">
        <textarea
          rows={2}
          value={topicText}
          onChange={(e) => onChangeTopicText(e.target.value)}
          placeholder={t(
            "Nhập tên đề tài hoặc câu hỏi nghiên cứu (tiếng Việt hoặc tiếng Anh)...",
            "Paste your Vietnamese or English research topic/question here...",
            "请输入您的英文研究主题或研究问题..."
          )}
          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/40"
        />

        {extraction && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-blue-50/70 dark:bg-blue-950/25 border border-blue-200 dark:border-blue-900">
                <div className="text-[10px] font-mono uppercase font-bold text-blue-700 dark:text-blue-400 mb-1">
                  {t("P · Đối tượng (Population)", "P · Population", "P · 研究对象（Population）")}
                </div>
                <div className="font-bold text-slate-900 dark:text-white">
                  {extraction.matchedPopulation
                    ? useEnData
                      ? extraction.matchedPopulation.en
                      : extraction.matchedPopulation.vi
                    : t("Chưa nhận diện rõ", "Not detected yet", "暂未识别")}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-purple-50/70 dark:bg-purple-950/25 border border-purple-200 dark:border-purple-900">
                <div className="text-[10px] font-mono uppercase font-bold text-purple-700 dark:text-purple-400 mb-1">
                  {t("C · Khái niệm (Concept)", "C · Concept", "C · 核心概念（Concept）")}
                </div>
                <div className="font-bold text-slate-900 dark:text-white">
                  {extraction.matchedConcept
                    ? useEnData
                      ? extraction.matchedConcept.en
                      : extraction.matchedConcept.vi
                    : t("Chưa nhận diện rõ", "Not detected yet", "暂未识别")}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-teal-50/70 dark:bg-teal-950/25 border border-teal-200 dark:border-teal-900">
                <div className="text-[10px] font-mono uppercase font-bold text-teal-700 dark:text-teal-400 mb-1">
                  {t("C · Bối cảnh (Context)", "C · Context", "C · 研究情境（Context）")}
                </div>
                <div className="font-bold text-slate-900 dark:text-white">
                  {extraction.matchedContext
                    ? useEnData
                      ? extraction.matchedContext.en
                      : extraction.matchedContext.vi
                    : t("Chưa nhận diện rõ", "Not detected yet", "暂未识别")}
                </div>
              </div>
            </div>

            {(useEnData ? extraction.diagnosticsEn : extraction.diagnosticsVi).length > 0 && (
              <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900 text-xs text-amber-950 dark:text-amber-100 space-y-1">
                {(useEnData ? extraction.diagnosticsEn : extraction.diagnosticsVi).map((d, i) => (
                  <div key={i} className="flex items-start gap-1.5">
                    <AlertTriangle size={13} className="text-amber-600 shrink-0 mt-0.5" />
                    <span>{d}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1.5 text-xs">
              <div className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                <Sparkles size={13} className="text-purple-600" />
                <span>
                  {t(
                    "3 Gợi ý câu hỏi nghiên cứu sắc nét hơn:",
                    "Suggested sharpened research questions:",
                    "3 条更精准的研究问题建议："
                  )}
                </span>
              </div>
              {(useEnData
                ? extraction.suggestedQuestionsEn
                : extraction.suggestedQuestionsVi
              ).map((q, i) => (
                <div key={i} className="text-slate-700 dark:text-slate-300 flex items-start gap-1.5">
                  <CheckCircle2 size={12} className="text-emerald-600 shrink-0 mt-1" />
                  <span>{q}</span>
                </div>
              ))}
            </div>

            {(extraction.matchedPopulation ||
              extraction.matchedConcept ||
              extraction.matchedContext) && (
              <button
                type="button"
                onClick={() =>
                  onApplyExtracted({
                    population: extraction.matchedPopulation,
                    concept: extraction.matchedConcept,
                    context: extraction.matchedContext,
                  })
                }
                className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition"
              >
                <span>
                  {t(
                    "Tự động điền vào PCC Builder bên dưới",
                    "Auto-fill into PCC Builder below",
                    "自动填充到下方 PCC 构建器"
                  )}
                </span>
                <ArrowRight size={13} />
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

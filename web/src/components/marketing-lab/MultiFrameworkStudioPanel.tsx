"use client";

import React, { useMemo, useState } from "react";
import {
  Layers,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Plus,
  BookOpen,
} from "lucide-react";
import { tx, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import {
  QUESTION_FRAMEWORKS,
  QuestionFrameworkId,
  ResearchDomainId,
  getQuestionFramework,
  getResearchDomain,
  auditQuestionFiner,
} from "@/lib/research-lab-domains";
import { HandoffPayload } from "@/lib/marketing-lab-data";

interface MultiFrameworkStudioPanelProps {
  languageMode: SupportedLanguage;
  domainId: ResearchDomainId;
  onHandoffToBoolean: (payload: HandoffPayload) => void;
  onToast: (msg: string) => void;
}

export default function MultiFrameworkStudioPanel({
  languageMode,
  domainId,
  onHandoffToBoolean,
  onToast,
}: MultiFrameworkStudioPanelProps) {
  const t = (vi: string, en: string, zh: string) =>
    tx(languageMode, { vi, en, zh });
  const domain = getResearchDomain(domainId);

  const [frameworkId, setFrameworkId] = useState<QuestionFrameworkId>("pcc");
  const [slots, setSlots] = useState<Record<string, string>>({});

  const framework = getQuestionFramework(frameworkId);

  const generatedQuestion = useMemo(() => {
    if (languageMode === "vi") return framework.buildQuestionVi(slots);
    if (languageMode === "zh") return framework.buildQuestionZh(slots);
    return framework.buildQuestionEn(slots);
  }, [framework, slots, languageMode]);

  const filledCount = framework.slots.filter(
    (s) => (slots[s.key] || "").trim().length > 0
  ).length;

  const finer = useMemo(
    () => auditQuestionFiner(generatedQuestion, filledCount, framework.slots.length),
    [generatedQuestion, filledCount, framework.slots.length]
  );

  const applySamplePrompt = (defaultSlots: Record<string, string>) => {
    setSlots((prev) => ({ ...prev, ...defaultSlots }));
    onToast(
      t(
        "Đã nạp ví dụ mẫu theo lĩnh vực!",
        "Loaded domain sample into framework slots!",
        "已加载当前学科示例！"
      )
    );
  };

  const handleHandoff = () => {
    const filled = framework.slots
      .map((s) => ({
        label: t(s.labelVi, s.labelEn, s.labelZh),
        val: (slots[s.key] || "").trim(),
      }))
      .filter((x) => x.val.length > 0);

    if (filled.length === 0) {
      onToast(
        t(
          "Nhập ít nhất 1 trụ cột của khung trước khi chuyển sang Boolean Lab",
          "Fill at least one framework pillar before transferring to Boolean Lab",
          "请至少填写一个框架要素后再转入 Boolean 实验室"
        )
      );
      return;
    }

    const toTerms = (raw: string) =>
      raw
        .split(/[,;]+/)
        .map((s) => s.trim())
        .filter(Boolean)
        .map((s) => (s.includes(" ") && !s.startsWith('"') ? `"${s}"` : s));

    const payload: HandoffPayload = {
      populationLabel: filled[0]?.label || "Group A",
      populationTerms: filled[0] ? toTerms(filled[0].val) : [],
      conceptLabel: filled[1]?.label || "Group B",
      conceptTerms: filled[1] ? toTerms(filled[1].val) : [],
      contextLabel: filled[2]?.label || "Group C",
      contextTerms: filled[2] ? toTerms(filled[2].val) : [],
      subLabel: filled[3]?.label || "",
      subTerms: filled[3] ? toTerms(filled[3].val) : [],
      question: generatedQuestion,
    };

    onHandoffToBoolean(payload);
  };

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 border border-indigo-200/90 dark:border-indigo-900/60 shadow-sm overflow-hidden mb-6">
      <div className="p-5 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-indigo-50/90 via-white to-purple-50/70 dark:from-indigo-950/35 dark:via-slate-900 dark:to-purple-950/25 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-indigo-700 dark:text-indigo-400">
            <Layers size={13} />
            <span>
              {t(
                "Studio Đa Khung Nghiên cứu (5 Chuẩn Quốc tế) + Thẩm định FINER",
                "Multi-Framework Research Studio (5 Q1 Frameworks) + FINER Auditor",
                "多框架研究问题工作室（5 大国际标准）+ FINER 审计"
              )}
            </span>
          </div>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-indigo-100 dark:bg-indigo-950 text-indigo-800 dark:text-indigo-300">
            FINER: {finer.overall}/100
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white flex flex-wrap items-center gap-2">
            <span>
              {t(
                "Chọn khung câu hỏi chuẩn theo thiết kế nghiên cứu của bạn",
                "Choose the right question framework for your review design",
                "按研究设计选择国际标准问题框架"
              )}
            </span>
            <GlossaryLink slug={framework.glossarySlug} label={`${framework.code} ↗`} compact />
            <GlossaryLink slug="finer-criteria" label="FINER ↗" compact />
          </h2>

          <div className="flex flex-wrap gap-1.5">
            {QUESTION_FRAMEWORKS.map((fw) => (
              <button
                key={fw.id}
                type="button"
                onClick={() => setFrameworkId(fw.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer border ${
                  frameworkId === fw.id
                    ? "bg-indigo-600 text-white border-indigo-600 shadow-xs"
                    : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400"
                }`}
              >
                {fw.code}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <BookOpen size={13} className="text-indigo-500" />
            <strong>{t("Phù hợp nhất:", "Best for:", "适用场景：")}</strong>{" "}
            {t(framework.bestForVi, framework.bestForEn, framework.bestForZh)} ·{" "}
            <span className="font-mono text-[11px]">{framework.citation}</span>
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold text-slate-500">
              {t(`Mẫu ${domain.shortVi}:`, `${domain.shortEn} samples:`, `${domain.shortZh}示例：`)}
            </span>
            {domain.samplePrompts.map((sp) => (
              <button
                key={sp.id}
                type="button"
                onClick={() => applySamplePrompt(sp.defaultSlots)}
                className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-indigo-500 cursor-pointer"
              >
                {t(sp.labelVi, sp.labelEn, sp.labelZh)}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="p-5 space-y-5">
        {/* Framework Input Slots */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {framework.slots.map((slot) => (
            <div
              key={slot.key}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3.5 space-y-2"
            >
              <label className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200">
                <span className="w-6 h-6 rounded-md bg-indigo-600 text-white font-mono text-[11px] flex items-center justify-center shrink-0">
                  {slot.badge}
                </span>
                <span>
                  {t(slot.labelVi, slot.labelEn, slot.labelZh)}
                  {slot.required && <span className="text-rose-500 ml-0.5">*</span>}
                </span>
              </label>
              <input
                type="text"
                value={slots[slot.key] || ""}
                onChange={(e) =>
                  setSlots((prev) => ({ ...prev, [slot.key]: e.target.value }))
                }
                placeholder={t(
                  slot.placeholderVi,
                  slot.placeholderEn,
                  slot.placeholderZh
                )}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
              />
            </div>
          ))}
        </div>

        {/* Quick Domain Term Chips */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3.5 bg-slate-50/50 dark:bg-slate-950/40 space-y-2">
          <div className="text-[11px] font-mono uppercase tracking-wider font-bold text-slate-500">
            {t(
              `Thuật ngữ gợi ý nhanh ngành ${domain.nameVi} (bấm để thêm vào trụ cột 1/2)`,
              `Quick ${domain.nameEn} terms (click to insert into slots)`,
              `${domain.nameZh}推荐检索词（点击快速填入）`
            )}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {domain.quickConcepts.map((c) => (
              <button
                key={c.labelEn}
                type="button"
                onClick={() => {
                  const targetKey = framework.slots[1]?.key || framework.slots[0].key;
                  setSlots((prev) => ({
                    ...prev,
                    [targetKey]: prev[targetKey]
                      ? `${prev[targetKey]}, ${c.labelEn}`
                      : c.labelEn,
                  }));
                }}
                className="px-2.5 py-1 rounded-lg text-xs font-medium bg-purple-50 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 hover:bg-purple-100 inline-flex items-center gap-1 cursor-pointer"
              >
                <Plus size={11} />
                {t(c.labelVi, c.labelEn, c.labelZh)}
              </button>
            ))}
            {domain.quickPopulations.map((p) => (
              <button
                key={p.labelEn}
                type="button"
                onClick={() => {
                  const targetKey = framework.slots[0].key;
                  setSlots((prev) => ({
                    ...prev,
                    [targetKey]: prev[targetKey]
                      ? `${prev[targetKey]}, ${p.labelEn}`
                      : p.labelEn,
                  }));
                }}
                className="px-2.5 py-1 rounded-lg text-xs font-medium bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 hover:bg-blue-100 inline-flex items-center gap-1 cursor-pointer"
              >
                <Plus size={11} />
                {t(p.labelVi, p.labelEn, p.labelZh)}
              </button>
            ))}
            {domain.quickContexts.map((ctx) => (
              <button
                key={ctx.labelEn}
                type="button"
                onClick={() => {
                  const targetKey = framework.slots[2]?.key || framework.slots[0].key;
                  setSlots((prev) => ({
                    ...prev,
                    [targetKey]: prev[targetKey]
                      ? `${prev[targetKey]}, ${ctx.labelEn}`
                      : ctx.labelEn,
                  }));
                }}
                className="px-2.5 py-1 rounded-lg text-xs font-medium bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 hover:bg-teal-100 inline-flex items-center gap-1 cursor-pointer"
              >
                <Plus size={11} />
                {t(ctx.labelVi, ctx.labelEn, ctx.labelZh)}
              </button>
            ))}
          </div>
        </div>

        {/* Synthesized Question + FINER Scorecard */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          <div className="lg:col-span-7 rounded-xl border border-indigo-200 dark:border-indigo-900 bg-indigo-50/40 dark:bg-indigo-950/25 p-4 flex flex-col justify-between gap-3">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider font-bold text-indigo-700 dark:text-indigo-400 mb-1.5 inline-flex items-center gap-1">
                <Sparkles size={12} />
                <span>
                  {t(
                    `Câu hỏi nghiên cứu chuẩn ${framework.code}`,
                    `Drafted ${framework.code} Research Question`,
                    `生成的 ${framework.code} 研究问题`
                  )}
                </span>
              </div>
              <p className="font-serif text-base font-semibold text-slate-900 dark:text-white leading-relaxed">
                {generatedQuestion}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-indigo-200/70 dark:border-indigo-900/60">
              <span className="text-[11px] text-slate-500">
                {t(
                  `CSDL khuyến nghị: ${domain.recommendedDatabases.join(", ")}`,
                  `Recommended DBs: ${domain.recommendedDatabases.join(", ")}`,
                  `推荐数据库：${domain.recommendedDatabases.join("、")}`
                )}
              </span>
              <button
                type="button"
                onClick={handleHandoff}
                className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <span>
                  {t(
                    "Chuyển sang Bước 02 (Boolean Lab)",
                    "Send to Step 02 (Boolean Lab)",
                    "转至步骤 02（Boolean 检索）"
                  )}
                </span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 inline-flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-emerald-600" />
                {t("Thẩm định FINER", "FINER Audit", "FINER 质量审计")}
              </span>
              <span className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400">
                {finer.overall}/100
              </span>
            </div>
            <div className="space-y-1.5">
              {finer.scores.map((item) => (
                <div key={item.key} className="space-y-0.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      {t(item.labelVi, item.labelEn, item.labelZh)}
                    </span>
                    <span className="font-mono text-slate-500">{item.score}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        item.score >= 75
                          ? "bg-emerald-500"
                          : item.score >= 55
                            ? "bg-amber-500"
                            : "bg-rose-500"
                      }`}
                      style={{ width: `${item.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import { Columns2, ArrowRight, Plus, X, Sparkles, ShieldCheck, Wrench } from "lucide-react";
import { tx, withLocalePrefix, type SupportedLanguage } from "@/lib/i18n";
import {
  RESEARCH_METHODS,
  AI_SHIFT_LABELS,
} from "@/lib/research-methods-data";
import { getMethodEnrichment } from "@/lib/research-methods-enrichment";
import { getMethodCodePack } from "@/lib/research-methods-code-templates";
import {
  METHOD_ZH,
  METHOD_DETAIL_ZH,
  AI_SHIFT_ZH,
} from "@/lib/i18n/zh-overlays/research-methods-zh";

interface MethodCompareViewProps {
  languageMode: SupportedLanguage;
}

const QUICK_COMPARE_PAIRS = [
  { label: "PLS-SEM vs. NCA vs. fsQCA", slugs: ["cb-sem-pls-sem", "necessary-condition-analysis", "fsqca-configurational"] },
  { label: "DID vs. Synthetic Control vs. DoubleML", slugs: ["difference-in-differences", "synthetic-control-matching", "double-causal-ml"] },
  { label: "Gioia vs. Thematic vs. Q-Method", slugs: ["gioia-grounded-theory", "thematic-content-analysis", "q-methodology"] },
  { label: "SLR vs. Meta-Analysis vs. Bibliometrics", slugs: ["systematic-literature-review", "meta-analysis", "bibliometric-analysis"] },
];

const COLORS = [
  { stroke: "#d97706", fill: "rgba(217, 119, 6, 0.22)", badge: "bg-amber-600" },
  { stroke: "#0284c7", fill: "rgba(2, 132, 199, 0.20)", badge: "bg-sky-600" },
  { stroke: "#059669", fill: "rgba(5, 150, 105, 0.20)", badge: "bg-emerald-600" },
];

export default function MethodCompareView({ languageMode }: MethodCompareViewProps) {
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([
    "cb-sem-pls-sem",
    "fsqca-configurational",
  ]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const sp = new URLSearchParams(window.location.search);
    const a = sp.get("a");
    const b = sp.get("b");
    const c = sp.get("c");
    const valid = [a, b, c].filter(
      (s): s is string => Boolean(s && RESEARCH_METHODS.some((m) => m.slug === s))
    );
    if (valid.length >= 2) {
      setSelectedSlugs(valid.slice(0, 3));
    } else if (valid.length === 1) {
      const second = valid[0] === "cb-sem-pls-sem" ? "fsqca-configurational" : "cb-sem-pls-sem";
      setSelectedSlugs([valid[0], second]);
    }
  }, []);

  const methods = useMemo(
    () =>
      selectedSlugs
        .map((s) => RESEARCH_METHODS.find((m) => m.slug === s))
        .filter((m): m is (typeof RESEARCH_METHODS)[number] => Boolean(m)),
    [selectedSlugs]
  );

  const updateSlot = (idx: number, slug: string) => {
    setSelectedSlugs((prev) => prev.map((s, i) => (i === idx ? slug : s)));
  };

  const addThirdSlot = () => {
    if (selectedSlugs.length >= 3) return;
    const candidate =
      RESEARCH_METHODS.find((m) => !selectedSlugs.includes(m.slug))?.slug ??
      "necessary-condition-analysis";
    setSelectedSlugs((prev) => [...prev, candidate]);
  };

  const removeThirdSlot = () => {
    if (selectedSlugs.length <= 2) return;
    setSelectedSlugs((prev) => prev.slice(0, 2));
  };

  // Radar SVG geometry (4 axes: Top=Causal, Right=Predictive, Bottom=Sample Efficiency, Left=AI Leverage)
  const cx = 140;
  const cy = 120;
  const maxR = 82;
  const radarPolygon = (scores: {
    causal: number;
    predictive: number;
    sampleEfficiency: number;
    aiLeverage: number;
  }) => {
    const pts = [
      [cx, cy - (scores.causal / 100) * maxR],
      [cx + (scores.predictive / 100) * maxR, cy],
      [cx, cy + (scores.sampleEfficiency / 100) * maxR],
      [cx - (scores.aiLeverage / 100) * maxR, cy],
    ];
    return pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  };

  const t = (vi: string, en: string, zh: string) => tx(languageMode, { vi, en, zh });

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-amber-50/80 via-white to-sky-50/60 dark:from-amber-950/30 dark:via-slate-900 dark:to-sky-950/20 space-y-3">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-amber-700 dark:text-amber-400">
          <Columns2 size={13} />
          <span>
            {t(
              "So sánh Ma trận 2–3 Phương pháp & Biểu đồ Radar 4 Chiều",
              "2–3 Method Matrix Comparator & 4-Dimension Radar",
              "2–3 种方法矩阵对比与四维能力雷达图"
            )}
          </span>
        </div>
        <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
          {t(
            "Đặt cạnh nhau tối đa 3 phương pháp để chọn thiết kế hoặc kết hợp Hybrid chuẩn Q1",
            "Compare up to 3 methods side by side to choose or combine into a Q1 hybrid design",
            "并排对比最多 3 种研究方法，精准决策主方法或 Q1 复合研究设计"
          )}
        </h2>

        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <span className="text-[11px] font-semibold text-slate-500 mr-1">
            {t("Bộ so sánh chuẩn Q1:", "Popular Q1 sets:", "热门 Q1 对比组合：")}
          </span>
          {QUICK_COMPARE_PAIRS.map((pair) => (
            <button
              key={pair.label}
              type="button"
              onClick={() => setSelectedSlugs(pair.slugs)}
              className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white dark:bg-slate-800 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800 hover:border-amber-500 cursor-pointer"
            >
              {pair.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Selectors */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 flex-1">
            {selectedSlugs.map((slug, idx) => (
              <div key={idx} className="flex items-center gap-1.5">
                <span className={`w-3 h-3 rounded-full shrink-0 ${COLORS[idx].badge}`} />
                <select
                  value={slug}
                  onChange={(e) => updateSlot(idx, e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm font-bold"
                >
                  {RESEARCH_METHODS.map((m) => (
                    <option key={m.slug} value={m.slug}>
                      {m.code}. {t(m.nameVi, m.nameEn, METHOD_ZH[m.slug]?.name ?? m.nameEn)}
                    </option>
                  ))}
                </select>
                {idx === 2 && (
                  <button
                    type="button"
                    onClick={removeThirdSlot}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 cursor-pointer"
                    title="Remove 3rd method"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>
            ))}
          </div>
          {selectedSlugs.length < 3 && (
            <button
              type="button"
              onClick={addThirdSlot}
              className="px-3 py-2 rounded-xl border border-dashed border-amber-400 text-amber-700 dark:text-amber-400 text-xs font-bold inline-flex items-center gap-1 cursor-pointer hover:bg-amber-50 dark:hover:bg-amber-950/30"
            >
              <Plus size={13} />
              <span>{t("Thêm phương pháp thứ 3", "Add 3rd Method", "添加第 3 种方法")}</span>
            </button>
          )}
        </div>

        {/* 4-Dimension Radar Chart + Legend */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
          <div className="lg:col-span-5 flex justify-center">
            <svg viewBox="0 0 280 240" className="w-72 h-60">
              {[0.25, 0.5, 0.75, 1].map((lvl) => (
                <polygon
                  key={lvl}
                  points={`${cx},${cy - maxR * lvl} ${cx + maxR * lvl},${cy} ${cx},${cy + maxR * lvl} ${cx - maxR * lvl},${cy}`}
                  fill="none"
                  stroke="#94a3b8"
                  strokeOpacity="0.35"
                  strokeWidth="1"
                />
              ))}
              <line x1={cx} y1={cy - maxR} x2={cx} y2={cy + maxR} stroke="#94a3b8" strokeOpacity="0.4" />
              <line x1={cx - maxR} y1={cy} x2={cx + maxR} y2={cy} stroke="#94a3b8" strokeOpacity="0.4" />

              {methods.map((m, idx) => {
                const pack = getMethodCodePack(m.slug);
                return (
                  <polygon
                    key={m.slug}
                    points={radarPolygon(pack.radarScores)}
                    fill={COLORS[idx].fill}
                    stroke={COLORS[idx].stroke}
                    strokeWidth="2.2"
                  />
                );
              })}

              <text x={cx} y={24} textAnchor="middle" fontSize="10" fontWeight="bold" fill="currentColor">
                {t("Sức mạnh Nhân quả", "Causal Power", "因果识别力")}
              </text>
              <text x={242} y={cy + 4} textAnchor="middle" fontSize="10" fontWeight="bold" fill="currentColor">
                {t("Dự báo", "Predictive", "预测力")}
              </text>
              <text x={cx} y={224} textAnchor="middle" fontSize="10" fontWeight="bold" fill="currentColor">
                {t("Hiệu quả Cỡ mẫu", "Sample Efficiency", "样本效率")}
              </text>
              <text x={34} y={cy + 4} textAnchor="middle" fontSize="10" fontWeight="bold" fill="currentColor">
                {t("Đòn bẩy AI", "AI Leverage", "AI 赋能")}
              </text>
            </svg>
          </div>

          <div className="lg:col-span-7 space-y-2.5 text-xs">
            <div className="font-bold text-slate-800 dark:text-slate-100">
              {t(
                "Hồ sơ Năng lực & Gợi ý Kết hợp (Hybrid Design)",
                "Capability Profile & Hybrid Pairing Recommendations",
                "能力画像与多方法复合设计建议"
              )}
            </div>
            {methods.map((m, idx) => {
              const pack = getMethodCodePack(m.slug);
              return (
                <div
                  key={m.slug}
                  className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-slate-900 dark:text-white inline-flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 rounded-full ${COLORS[idx].badge}`} />
                      {t(m.nameVi, m.nameEn, METHOD_ZH[m.slug]?.name ?? m.nameEn)}
                    </span>
                    <span className="font-mono text-[10px] text-slate-500">
                      C:{pack.radarScores.causal} · P:{pack.radarScores.predictive} · S:{pack.radarScores.sampleEfficiency} · AI:{pack.radarScores.aiLeverage}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300">
                    <Sparkles size={11} className="inline mr-1 text-amber-600" />
                    {t(pack.hybridPairVi, pack.hybridPairEn, pack.hybridPairZh)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 8-Criteria Structured Comparison Matrix */}
        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-100 dark:bg-slate-950 text-slate-700 dark:text-slate-200">
              <tr>
                <th className="p-3.5 font-mono uppercase text-[11px] w-44">
                  {t("Tiêu chí Đối chiếu", "Comparison Axis", "对比维度")}
                </th>
                {methods.map((m, idx) => (
                  <th key={m.slug} className="p-3.5 min-w-[220px]">
                    <div className="flex items-center gap-1.5">
                      <span className={`w-2.5 h-2.5 rounded-full ${COLORS[idx].badge}`} />
                      <span className="font-serif text-sm font-bold text-slate-900 dark:text-white">
                        {t(m.nameVi, m.nameEn, METHOD_ZH[m.slug]?.name ?? m.nameEn)}
                      </span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              <tr>
                <td className="p-3.5 font-bold text-slate-700 dark:text-slate-200">
                  {t("1. Khi nào nên dùng", "1. Best Use Case", "1. 最佳适用场景")}
                </td>
                {methods.map((m) => (
                  <td key={m.slug} className="p-3.5 text-slate-600 dark:text-slate-300 leading-relaxed">
                    {t(m.whenToUseVi, m.whenToUseEn, METHOD_ZH[m.slug]?.summary ?? m.whenToUseEn)}
                  </td>
                ))}
              </tr>
              <tr className="bg-slate-50/60 dark:bg-slate-950/40">
                <td className="p-3.5 font-bold text-slate-700 dark:text-slate-200">
                  {t("2. Cỡ mẫu & Dữ liệu", "2. Sample & Data", "2. 样本与数据结构")}
                </td>
                {methods.map((m) => {
                  const enr = getMethodEnrichment(m.slug);
                  return (
                    <td key={m.slug} className="p-3.5 text-slate-600 dark:text-slate-300 leading-relaxed">
                      {t(enr.sampleAndDataVi, enr.sampleAndDataEn, METHOD_DETAIL_ZH[m.slug]?.sampleAndData ?? enr.sampleAndDataEn)}
                    </td>
                  );
                })}
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-700 dark:text-slate-200">
                  {t("3. Ngưỡng thẩm định Q1", "3. Q1 Benchmarks", "3. Q1 核心检验标准")}
                </td>
                {methods.map((m) => {
                  const enr = getMethodEnrichment(m.slug);
                  return (
                    <td key={m.slug} className="p-3.5 text-emerald-900 dark:text-emerald-200 leading-relaxed">
                      {t(enr.benchmarksVi[0], enr.benchmarksEn[0], METHOD_DETAIL_ZH[m.slug]?.benchmark ?? enr.benchmarksEn[0])}
                    </td>
                  );
                })}
              </tr>
              <tr className="bg-slate-50/60 dark:bg-slate-950/40">
                <td className="p-3.5 font-bold text-slate-700 dark:text-slate-200">
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck size={13} className="text-indigo-600" />
                    {t("4. Độ bền R&R cốt lõi", "4. Key R&R Robustness", "4. 核心 R&R 稳健性检验")}
                  </span>
                </td>
                {methods.map((m) => {
                  const pack = getMethodCodePack(m.slug);
                  return (
                    <td key={m.slug} className="p-3.5 text-slate-600 dark:text-slate-300 leading-relaxed">
                      {t(pack.robustnessSuiteVi[0], pack.robustnessSuiteEn[0], pack.robustnessSuiteZh[0])}
                    </td>
                  );
                })}
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-700 dark:text-slate-200">
                  {t("5. Bẫy Desk-Reject chính", "5. Main Q1 Pitfall", "5. 高频审稿拒稿陷阱")}
                </td>
                {methods.map((m) => (
                  <td key={m.slug} className="p-3.5 text-rose-800 dark:text-rose-200 leading-relaxed">
                    {t(
                      m.q1PitfallsVi[0],
                      m.q1PitfallsEn[0],
                      METHOD_DETAIL_ZH[m.slug]?.q1Pitfalls?.[0] ?? m.q1PitfallsEn[0]
                    )}
                  </td>
                ))}
              </tr>
              <tr className="bg-slate-50/60 dark:bg-slate-950/40">
                <td className="p-3.5 font-bold text-slate-700 dark:text-slate-200">
                  {t("6. Đột phá khi có AI", "6. AI Breakthrough", "6. AI 赋能突破")}
                </td>
                {methods.map((m) => (
                  <td key={m.slug} className="p-3.5 text-amber-900 dark:text-amber-200 leading-relaxed">
                    <span className="inline-block text-[10px] font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-950 mb-1">
                      {t(AI_SHIFT_LABELS[m.aiShiftLevel].vi, AI_SHIFT_LABELS[m.aiShiftLevel].en, AI_SHIFT_ZH[m.aiShiftLevel])}
                    </span>
                    <div>
                      {t(m.aiBreakthroughVi, m.aiBreakthroughEn, METHOD_DETAIL_ZH[m.slug]?.aiBreakthrough ?? m.aiBreakthroughEn)}
                    </div>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-700 dark:text-slate-200">
                  <span className="inline-flex items-center gap-1">
                    <Wrench size={13} />
                    {t("7. Phần mềm chuẩn", "7. Software Stack", "7. 标准软件工具")}
                  </span>
                </td>
                {methods.map((m) => (
                  <td key={m.slug} className="p-3.5">
                    <div className="flex flex-wrap gap-1">
                      {m.traditionalTools.map((tool) => (
                        <span
                          key={tool}
                          className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>
              <tr className="bg-slate-50/60 dark:bg-slate-950/40">
                <td className="p-3.5 font-bold text-slate-700 dark:text-slate-200">
                  {t("8. Hồ sơ chi tiết", "8. Full Profile", "8. 完整方法档案")}
                </td>
                {methods.map((m) => (
                  <td key={m.slug} className="p-3.5">
                    <Link
                      href={withLocalePrefix(`/phuong-phap-nghien-cuu/${m.slug}`, languageMode)}
                      className="inline-flex items-center gap-1 font-bold text-amber-700 dark:text-amber-400 hover:underline"
                    >
                      <span>{t("Mở hồ sơ & Starter Code", "Open Profile & Code", "查看档案与代码")}</span>
                      <ArrowRight size={13} />
                    </Link>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useMemo, useState } from "react";
import { Calculator, Copy, Check, Sparkles } from "lucide-react";
import { tx, type SupportedLanguage } from "@/lib/i18n";
import {
  calculatePlsSemSampleSize,
  calculateCbSemSampleSize,
  calculateRctSampleSize,
  calculateRegressionHlmSampleSize,
  calculateQualitativeSaturation,
} from "@/lib/research-methods-algorithms";

type CalcMode = "pls-sem" | "cb-sem" | "rct" | "regression-hlm" | "qualitative";

interface SampleSizeCalculatorViewProps {
  languageMode: SupportedLanguage;
  onSaveSummary?: (summary: string) => void;
}

export default function SampleSizeCalculatorView({
  languageMode,
  onSaveSummary,
}: SampleSizeCalculatorViewProps) {
  const isZh = languageMode === "zh";
  const [mode, setMode] = useState<CalcMode>("pls-sem");
  const [copied, setCopied] = useState(false);

  // PLS-SEM params
  const [minBeta, setMinBeta] = useState(0.18);
  const [alpha, setAlpha] = useState<0.05 | 0.01>(0.05);
  const [power, setPower] = useState<0.8 | 0.9>(0.8);

  // CB-SEM params
  const [latentVars, setLatentVars] = useState(5);
  const [indPerLatent, setIndPerLatent] = useState(4);
  const [obsPerParam, setObsPerParam] = useState(5);

  // RCT params
  const [cohensD, setCohensD] = useState(0.4);
  const [arms, setArms] = useState(2);
  const [attritionPct, setAttritionPct] = useState(15);

  // Regression / HLM params
  const [cohensF2, setCohensF2] = useState(0.15);
  const [predictors, setPredictors] = useState(6);
  const [clusterSize, setClusterSize] = useState(15);
  const [icc, setIcc] = useState(0.1);

  // Qualitative params
  const [homogeneity, setHomogeneity] = useState<"high" | "medium" | "low">("medium");
  const [scope, setScope] = useState<"narrow" | "broad">("narrow");
  const [qualDesign, setQualDesign] = useState<"gioia" | "phenomenology" | "case">("gioia");

  const output = useMemo(() => {
    if (mode === "pls-sem") return calculatePlsSemSampleSize(minBeta, alpha, power);
    if (mode === "cb-sem") return calculateCbSemSampleSize(latentVars, indPerLatent, obsPerParam);
    if (mode === "rct") return calculateRctSampleSize(cohensD, arms, alpha, power, attritionPct);
    if (mode === "regression-hlm") {
      return calculateRegressionHlmSampleSize(cohensF2, predictors, alpha, power, clusterSize, icc);
    }
    return calculateQualitativeSaturation(homogeneity, scope, qualDesign);
  }, [
    mode,
    minBeta,
    alpha,
    power,
    latentVars,
    indPerLatent,
    obsPerParam,
    cohensD,
    arms,
    attritionPct,
    cohensF2,
    predictors,
    clusterSize,
    icc,
    homogeneity,
    scope,
    qualDesign,
  ]);

  const secondaryMetricLabelZh = useMemo(() => {
    if (mode === "pls-sem") return "Gamma-Exponential 估计值";
    if (mode === "cb-sem") return "自由参数数 / 自由度 (df)";
    if (mode === "rct") return "每组最低样本量（流失调整前）";
    if (mode === "regression-hlm") {
      return icc > 0 ? "设计效应 (DEFF) / 最低群组数" : "经验基准规则 (104 + k)";
    }
    return "方法论文献依据";
  }, [mode, icc]);

  const justificationZh = useMemo(() => {
    if (mode === "pls-sem") {
      return `依据 Kock & Hadaya (2018) 提出的 PLS-SEM 逆平方根法（Inverse Square Root Method），设定最小预期路径系数 |β_min| = ${minBeta.toFixed(2)}、显著性水平 α = ${alpha} 及统计功效 ${(power * 100).toFixed(0)}%，所需最低样本量为 n = ${output.minimumN}（建议目标样本量 n = ${output.recommendedN}，以应对无效问卷）。`;
    }
    if (mode === "cb-sem") {
      const p = latentVars * indPerLatent;
      const freeParams = p - latentVars + p + (latentVars * (latentVars + 1)) / 2;
      const df = Math.max(1, (p * (p + 1)) / 2 - freeParams);
      return `本 CB-SEM / CFA 模型包含 ${latentVars} 个潜变量（${p} 个观测指标、${freeParams} 个自由参数、df = ${df}）。按观测数与自由参数比 ${obsPerParam}:1（Kline, 2023）及极大似然估计（ML）最低门槛，所需最低样本量为 n = ${output.minimumN}（建议目标样本量 n = ${output.recommendedN}）。`;
    }
    if (mode === "rct") {
      const perArm = Math.ceil(output.minimumN / Math.max(2, arms));
      return `针对 ${arms} 组随机对照试验（RCT），设定预期效应量 Cohen's d = ${cohensD.toFixed(2)}、α = ${alpha} 与 ${(power * 100).toFixed(0)}% 统计功效，每组至少需要 ${perArm} 名被试（总计 n = ${output.minimumN}）。计入 ${attritionPct}% 的样本流失与注意力检验淘汰率后，建议招募总样本量为 n = ${output.recommendedN}。`;
    }
    if (mode === "regression-hlm") {
      if (icc > 0) {
        const deff = 1 + Math.max(0, clusterSize - 1) * Math.max(0, icc);
        const minClusters = Math.max(30, Math.ceil(output.recommendedN / Math.max(5, clusterSize)));
        return `在包含 ${predictors} 个预测变量、Cohen's f² = ${cohensF2.toFixed(2)} 及 ${(power * 100).toFixed(0)}% 统计功效的条件下，单层 OLS 回归需 n = ${output.minimumN}。考虑数据嵌套聚类效应（平均群组规模 m = ${clusterSize}，ICC = ${icc.toFixed(2)}，DEFF = ${deff.toFixed(2)}），多层次 HLM 有效样本量需达到 n = ${output.recommendedN}，且至少覆盖 ${minClusters} 个二层群组。`;
      }
      return `在包含 ${predictors} 个预测变量、效应量 Cohen's f² = ${cohensF2.toFixed(2)}、α = ${alpha} 与 ${(power * 100).toFixed(0)}% 统计功效的条件下，多元回归所需最低样本量为 n = ${output.minimumN}。`;
    }
    return `依据质性研究理论饱和度实证基准（Guest et al., 2006; Hennink & Kaiser, 2022），结合所选样本同质性与研究问题边界，建议规划约 ${output.minimumN}–${output.recommendedN} 场深度访谈（当连续 2–3 场访谈不再出现新的一阶概念或主题时即可停止抽样）。`;
  }, [
    mode,
    minBeta,
    alpha,
    power,
    latentVars,
    indPerLatent,
    obsPerParam,
    cohensD,
    arms,
    attritionPct,
    cohensF2,
    predictors,
    clusterSize,
    icc,
    output.minimumN,
    output.recommendedN,
  ]);

  const justification = tx(languageMode, {
    vi: output.justificationVi,
    en: output.justificationEn,
    zh: justificationZh,
  });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(justification);
      setCopied(true);
      onSaveSummary?.(justification);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 border border-amber-200/90 dark:border-amber-900/60 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-amber-50/90 via-white to-orange-50/60 dark:from-amber-950/30 dark:via-slate-900 dark:to-orange-950/20 space-y-3">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-amber-700 dark:text-amber-400">
          <Calculator size={13} />
          <span>
            {tx(languageMode, {
              vi: "Bộ Tính Cỡ mẫu & Công suất Thống kê Chuẩn Q1",
              en: "Exact Statistical Power & Sample Size Engine",
              zh: "Q1 级统计功效与样本量精确计算引擎",
            })}
          </span>
        </div>
        <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
          {tx(languageMode, {
            vi: "Tính cỡ mẫu chính xác & sao chép đoạn giải trình chuẩn mục Methods",
            en: "Calculate exact sample size & copy Q1 Methods justification",
            zh: "精确计算样本量并一键复制 Q1 期刊 Methods 章节论证段落",
          })}
        </h2>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {(
            [
              { id: "pls-sem", vi: "PLS-SEM (Kock & Hadaya)", en: "PLS-SEM (Kock & Hadaya)", zh: "PLS-SEM (Kock & Hadaya)" },
              { id: "cb-sem", vi: "CB-SEM / CFA", en: "CB-SEM / CFA", zh: "CB-SEM / CFA" },
              { id: "rct", vi: "RCT / Thí nghiệm", en: "RCT / Experiment", zh: "RCT / 随机实验" },
              { id: "regression-hlm", vi: "OLS / Đa tầng HLM", en: "OLS / Multilevel HLM", zh: "OLS / 多层次 HLM" },
              { id: "qualitative", vi: "Định tính (Bão hòa)", en: "Qualitative Saturation", zh: "质性饱和度估算" },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setMode(t.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition ${
                mode === t.id
                  ? "bg-amber-600 text-white border-amber-600"
                  : "bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-400"
              }`}
            >
              {tx(languageMode, { vi: t.vi, en: t.en, zh: t.zh })}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Controls */}
        <div className="lg:col-span-5 space-y-4 text-xs">
          {mode === "pls-sem" && (
            <>
              <div>
                <div className="flex justify-between font-bold mb-1">
                  <span>
                    {tx(languageMode, {
                      vi: "Hệ số đường dẫn nhỏ nhất |β_min|",
                      en: "Min expected path |β_min|",
                      zh: "最小预期路径系数 |β_min|",
                    })}
                  </span>
                  <span className="font-mono text-amber-700 dark:text-amber-400">{minBeta.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={0.08}
                  max={0.45}
                  step={0.01}
                  value={minBeta}
                  onChange={(e) => setMinBeta(Number(e.target.value))}
                  className="w-full accent-amber-600"
                />
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>{tx(languageMode, { vi: "0.08 (rất nhỏ)", en: "0.08 (very small)", zh: "0.08（极小）" })}</span>
                  <span>{tx(languageMode, { vi: "0.20 (trung bình)", en: "0.20 (medium)", zh: "0.20（中等）" })}</span>
                  <span>{tx(languageMode, { vi: "0.45 (lớn)", en: "0.45 (large)", zh: "0.45（较大）" })}</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">
                    {tx(languageMode, { vi: "Mức ý nghĩa α", en: "α (Significance)", zh: "显著性水平 α" })}
                  </label>
                  <select
                    value={alpha}
                    onChange={(e) => setAlpha(Number(e.target.value) as 0.05 | 0.01)}
                    className="w-full px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
                  >
                    <option value={0.05}>
                      {tx(languageMode, { vi: "0.05 (chuẩn)", en: "0.05 (standard)", zh: "0.05（常规）" })}
                    </option>
                    <option value={0.01}>
                      {tx(languageMode, { vi: "0.01 (khắt khe)", en: "0.01 (strict)", zh: "0.01（严格）" })}
                    </option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold mb-1">
                    {tx(languageMode, { vi: "Lực thống kê (1 − β)", en: "Power (1 − β)", zh: "统计功效 (1 − β)" })}
                  </label>
                  <select
                    value={power}
                    onChange={(e) => setPower(Number(e.target.value) as 0.8 | 0.9)}
                    className="w-full px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
                  >
                    <option value={0.8}>80% (0.80)</option>
                    <option value={0.9}>90% (0.90)</option>
                  </select>
                </div>
              </div>
            </>
          )}

          {mode === "cb-sem" && (
            <>
              <div>
                <div className="flex justify-between font-bold mb-1">
                  <span>
                    {tx(languageMode, {
                      vi: "Số biến tiềm ẩn",
                      en: "Latent constructs",
                      zh: "潜变量数量",
                    })}
                  </span>
                  <span className="font-mono text-amber-700">{latentVars}</span>
                </div>
                <input type="range" min={2} max={12} value={latentVars} onChange={(e) => setLatentVars(Number(e.target.value))} className="w-full accent-amber-600" />
              </div>
              <div>
                <div className="flex justify-between font-bold mb-1">
                  <span>
                    {tx(languageMode, {
                      vi: "Số biến quan sát / khái niệm",
                      en: "Indicators per construct",
                      zh: "每个潜变量的观测指标数",
                    })}
                  </span>
                  <span className="font-mono text-amber-700">{indPerLatent}</span>
                </div>
                <input type="range" min={3} max={8} value={indPerLatent} onChange={(e) => setIndPerLatent(Number(e.target.value))} className="w-full accent-amber-600" />
              </div>
              <div>
                <div className="flex justify-between font-bold mb-1">
                  <span>
                    {tx(languageMode, {
                      vi: "Tỷ lệ quan sát / tham số (N:q)",
                      en: "Ratio N : free parameter",
                      zh: "观测数与自由参数比 (N:q)",
                    })}
                  </span>
                  <span className="font-mono text-amber-700">{obsPerParam}:1</span>
                </div>
                <input type="range" min={5} max={15} value={obsPerParam} onChange={(e) => setObsPerParam(Number(e.target.value))} className="w-full accent-amber-600" />
              </div>
            </>
          )}

          {mode === "rct" && (
            <>
              <div>
                <div className="flex justify-between font-bold mb-1">
                  <span>
                    {tx(languageMode, {
                      vi: "Cohen's d (Kích thước tác động)",
                      en: "Cohen's d (Effect Size)",
                      zh: "Cohen's d（效应量）",
                    })}
                  </span>
                  <span className="font-mono text-amber-700">{cohensD.toFixed(2)}</span>
                </div>
                <input type="range" min={0.2} max={0.9} step={0.05} value={cohensD} onChange={(e) => setCohensD(Number(e.target.value))} className="w-full accent-amber-600" />
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>{tx(languageMode, { vi: "0.20 (Nhỏ)", en: "0.20 (Small)", zh: "0.20（小）" })}</span>
                  <span>{tx(languageMode, { vi: "0.50 (Vừa)", en: "0.50 (Medium)", zh: "0.50（中）" })}</span>
                  <span>{tx(languageMode, { vi: "0.80 (Lớn)", en: "0.80 (Large)", zh: "0.80（大）" })}</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">
                    {tx(languageMode, { vi: "Số nhóm (Arms)", en: "Arms / Groups", zh: "实验组数 (Arms)" })}
                  </label>
                  <input type="number" min={2} max={6} value={arms} onChange={(e) => setArms(Number(e.target.value) || 2)} className="w-full px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950" />
                </div>
                <div>
                  <label className="block font-bold mb-1">
                    {tx(languageMode, { vi: "Bù hao hụt (%)", en: "Attrition buffer (%)", zh: "流失率缓冲 (%)" })}
                  </label>
                  <input type="number" min={0} max={40} value={attritionPct} onChange={(e) => setAttritionPct(Number(e.target.value) || 0)} className="w-full px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950" />
                </div>
              </div>
            </>
          )}

          {mode === "regression-hlm" && (
            <>
              <div>
                <div className="flex justify-between font-bold mb-1">
                  <span>Cohen&apos;s f² (0.02 / 0.15 / 0.35)</span>
                  <span className="font-mono text-amber-700">{cohensF2.toFixed(2)}</span>
                </div>
                <input type="range" min={0.02} max={0.35} step={0.01} value={cohensF2} onChange={(e) => setCohensF2(Number(e.target.value))} className="w-full accent-amber-600" />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block font-bold mb-1">
                    {tx(languageMode, { vi: "Số biến X", en: "Predictors", zh: "预测变量数" })}
                  </label>
                  <input type="number" min={1} max={25} value={predictors} onChange={(e) => setPredictors(Number(e.target.value) || 1)} className="w-full px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950" />
                </div>
                <div>
                  <label className="block font-bold mb-1">
                    {tx(languageMode, { vi: "Cỡ cụm m", en: "Cluster m", zh: "群组规模 m" })}
                  </label>
                  <input type="number" min={1} max={60} value={clusterSize} onChange={(e) => setClusterSize(Number(e.target.value) || 1)} className="w-full px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950" />
                </div>
                <div>
                  <label className="block font-bold mb-1">ICC (0–0.4)</label>
                  <input type="number" min={0} max={0.4} step={0.05} value={icc} onChange={(e) => setIcc(Number(e.target.value) || 0)} className="w-full px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950" />
                </div>
              </div>
            </>
          )}

          {mode === "qualitative" && (
            <div className="space-y-3">
              <div>
                <label className="block font-bold mb-1">
                  {tx(languageMode, { vi: "Trường phái định tính", en: "Qualitative tradition", zh: "质性研究传统" })}
                </label>
                <select value={qualDesign} onChange={(e) => setQualDesign(e.target.value as "gioia" | "phenomenology" | "case")} className="w-full px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950">
                  <option value="gioia">{tx(languageMode, { vi: "Gioia / Grounded Theory", en: "Gioia / Grounded Theory", zh: "Gioia / 扎根理论" })}</option>
                  <option value="phenomenology">{tx(languageMode, { vi: "Phenomenology / IPA", en: "Phenomenology / IPA", zh: "现象学 / IPA" })}</option>
                  <option value="case">{tx(languageMode, { vi: "Multiple-Case Study", en: "Multiple-Case Study", zh: "多案例研究" })}</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">
                    {tx(languageMode, { vi: "Độ đồng nhất mẫu", en: "Sample homogeneity", zh: "样本同质性" })}
                  </label>
                  <select value={homogeneity} onChange={(e) => setHomogeneity(e.target.value as "high" | "medium" | "low")} className="w-full px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950">
                    <option value="high">{tx(languageMode, { vi: "Cao (cùng ngành/vị trí)", en: "High (narrow group)", zh: "高（同行业/岗位）" })}</option>
                    <option value="medium">{tx(languageMode, { vi: "Trung bình", en: "Medium", zh: "中等" })}</option>
                    <option value="low">{tx(languageMode, { vi: "Thấp (đa dạng)", en: "Low (diverse)", zh: "低（高度异质）" })}</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold mb-1">
                    {tx(languageMode, { vi: "Phạm vi câu hỏi", en: "Question scope", zh: "研究问题范围" })}
                  </label>
                  <select value={scope} onChange={(e) => setScope(e.target.value as "narrow" | "broad")} className="w-full px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950">
                    <option value="narrow">{tx(languageMode, { vi: "Hẹp & tập trung", en: "Focused / Narrow", zh: "聚焦 / 窄范围" })}</option>
                    <option value="broad">{tx(languageMode, { vi: "Rộng / đa chiều", en: "Broad / Multi-layer", zh: "宽泛 / 多维度" })}</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Live Outputs */}
        <div className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
              <div className="text-[10px] font-mono uppercase font-bold text-amber-700 dark:text-amber-400">
                {tx(languageMode, { vi: "Cỡ mẫu tối thiểu", en: "Minimum Sample", zh: "最低样本量" })}
              </div>
              <div className="font-serif text-3xl font-bold text-slate-900 dark:text-white mt-0.5">
                n = {output.minimumN}
              </div>
            </div>
            <div className="p-4 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
              <div className="text-[10px] font-mono uppercase font-bold text-emerald-700 dark:text-emerald-400">
                {tx(languageMode, { vi: "Mục tiêu khuyến nghị", en: "Recommended Target", zh: "建议目标样本量" })}
              </div>
              <div className="font-serif text-3xl font-bold text-emerald-700 dark:text-emerald-300 mt-0.5">
                n = {output.recommendedN}
              </div>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div className="text-[10px] font-mono uppercase font-bold text-slate-500">
                {tx(languageMode, {
                  vi: output.secondaryMetricLabelVi,
                  en: output.secondaryMetricLabelEn,
                  zh: secondaryMetricLabelZh,
                })}
              </div>
              <div className="text-sm font-bold text-slate-900 dark:text-white mt-1.5">
                {isZh
                  ? output.secondaryMetricValue
                      .replace("params", "个参数")
                      .replace("/ arm", "/ 组")
                      .replace("clusters", "个群组")
                  : output.secondaryMetricValue}
              </div>
            </div>
          </div>

          <div className="px-3.5 py-2 rounded-lg bg-slate-900 text-amber-300 font-mono text-[11px] overflow-x-auto">
            {output.formulaNote}
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                <Sparkles size={13} className="text-amber-600" />
                <span>
                  {tx(languageMode, {
                    vi: "Đoạn văn giải trình cỡ mẫu (dán vào mục Methods)",
                    en: "Ready-to-Paste Methods Justification",
                    zh: "可直接粘贴至论文 Methods 章节的样本量论证",
                  })}
                </span>
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold cursor-pointer"
              >
                {copied ? <Check size={12} /> : <Copy size={12} />}
                <span>
                  {copied
                    ? tx(languageMode, { vi: "Đã chép & Lưu", en: "Copied & Saved", zh: "已复制并保存" })
                    : tx(languageMode, { vi: "Chép & Lưu", en: "Copy & Save", zh: "复制并保存" })}
                </span>
              </button>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-serif">
              {justification}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

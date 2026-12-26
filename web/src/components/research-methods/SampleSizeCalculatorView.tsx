"use client";

import React, { useMemo, useState } from "react";
import { Calculator, Copy, Check, Sparkles } from "lucide-react";
import {
  calculatePlsSemSampleSize,
  calculateCbSemSampleSize,
  calculateRctSampleSize,
  calculateRegressionHlmSampleSize,
  calculateQualitativeSaturation,
} from "@/lib/research-methods-algorithms";

type CalcMode = "pls-sem" | "cb-sem" | "rct" | "regression-hlm" | "qualitative";

interface SampleSizeCalculatorViewProps {
  languageMode: "vi" | "en";
  onSaveSummary?: (summary: string) => void;
}

export default function SampleSizeCalculatorView({
  languageMode,
  onSaveSummary,
}: SampleSizeCalculatorViewProps) {
  const isEn = languageMode === "en";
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

  const justification = isEn ? output.justificationEn : output.justificationVi;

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
            {isEn
              ? "Exact Statistical Power & Sample Size Engine"
              : "Bộ Tính Cỡ mẫu & Công suất Thống kê Chuẩn Q1"}
          </span>
        </div>
        <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
          {isEn
            ? "Calculate exact sample size & copy Q1 Methods justification"
            : "Tính cỡ mẫu chính xác & sao chép đoạn giải trình chuẩn mục Methods"}
        </h2>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {(
            [
              { id: "pls-sem", label: "PLS-SEM (Kock & Hadaya)" },
              { id: "cb-sem", label: "CB-SEM / CFA" },
              { id: "rct", label: "RCT / Experiment" },
              { id: "regression-hlm", label: "OLS / Multilevel HLM" },
              { id: "qualitative", label: isEn ? "Qualitative Saturation" : "Định tính (Bão hòa)" },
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
              {t.label}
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
                  <span>{isEn ? "Min expected path |β_min|" : "Hệ số đường dẫn nhỏ nhất |β_min|"}</span>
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
                  <span>0.08 (rất nhỏ)</span>
                  <span>0.20 (trung bình)</span>
                  <span>0.45 (lớn)</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">α (Significance)</label>
                  <select
                    value={alpha}
                    onChange={(e) => setAlpha(Number(e.target.value) as 0.05 | 0.01)}
                    className="w-full px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
                  >
                    <option value={0.05}>0.05 (chuẩn)</option>
                    <option value={0.01}>0.01 (khắt khe)</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold mb-1">Power (1 − β)</label>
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
                  <span>{isEn ? "Latent constructs" : "Số biến tiềm ẩn"}</span>
                  <span className="font-mono text-amber-700">{latentVars}</span>
                </div>
                <input type="range" min={2} max={12} value={latentVars} onChange={(e) => setLatentVars(Number(e.target.value))} className="w-full accent-amber-600" />
              </div>
              <div>
                <div className="flex justify-between font-bold mb-1">
                  <span>{isEn ? "Indicators per construct" : "Số biến quan sát / khái niệm"}</span>
                  <span className="font-mono text-amber-700">{indPerLatent}</span>
                </div>
                <input type="range" min={3} max={8} value={indPerLatent} onChange={(e) => setIndPerLatent(Number(e.target.value))} className="w-full accent-amber-600" />
              </div>
              <div>
                <div className="flex justify-between font-bold mb-1">
                  <span>{isEn ? "Ratio N : free parameter" : "Tỷ lệ quan sát / tham số (N:q)"}</span>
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
                  <span>Cohen&apos;s d (Effect Size)</span>
                  <span className="font-mono text-amber-700">{cohensD.toFixed(2)}</span>
                </div>
                <input type="range" min={0.2} max={0.9} step={0.05} value={cohensD} onChange={(e) => setCohensD(Number(e.target.value))} className="w-full accent-amber-600" />
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>0.20 (Small)</span>
                  <span>0.50 (Medium)</span>
                  <span>0.80 (Large)</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">{isEn ? "Arms / Groups" : "Số nhóm (Arms)"}</label>
                  <input type="number" min={2} max={6} value={arms} onChange={(e) => setArms(Number(e.target.value) || 2)} className="w-full px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950" />
                </div>
                <div>
                  <label className="block font-bold mb-1">{isEn ? "Attrition buffer (%)" : "Bù hao hụt (%)"}</label>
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
                  <label className="block font-bold mb-1">{isEn ? "Predictors" : "Số biến X"}</label>
                  <input type="number" min={1} max={25} value={predictors} onChange={(e) => setPredictors(Number(e.target.value) || 1)} className="w-full px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950" />
                </div>
                <div>
                  <label className="block font-bold mb-1">{isEn ? "Cluster m" : "Cỡ cụm m"}</label>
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
                <label className="block font-bold mb-1">{isEn ? "Qualitative tradition" : "Trường phái định tính"}</label>
                <select value={qualDesign} onChange={(e) => setQualDesign(e.target.value as "gioia" | "phenomenology" | "case")} className="w-full px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950">
                  <option value="gioia">Gioia / Grounded Theory</option>
                  <option value="phenomenology">Phenomenology / IPA</option>
                  <option value="case">Multiple-Case Study</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">{isEn ? "Sample homogeneity" : "Độ đồng nhất mẫu"}</label>
                  <select value={homogeneity} onChange={(e) => setHomogeneity(e.target.value as "high" | "medium" | "low")} className="w-full px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950">
                    <option value="high">{isEn ? "High (narrow group)" : "Cao (cùng ngành/vị trí)"}</option>
                    <option value="medium">{isEn ? "Medium" : "Trung bình"}</option>
                    <option value="low">{isEn ? "Low (diverse)" : "Thấp (đa dạng)"}</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold mb-1">{isEn ? "Question scope" : "Phạm vi câu hỏi"}</label>
                  <select value={scope} onChange={(e) => setScope(e.target.value as "narrow" | "broad")} className="w-full px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950">
                    <option value="narrow">{isEn ? "Focused / Narrow" : "Hẹp & tập trung"}</option>
                    <option value="broad">{isEn ? "Broad / Multi-layer" : "Rộng / đa chiều"}</option>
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
                {isEn ? "Minimum Sample" : "Cỡ mẫu tối thiểu"}
              </div>
              <div className="font-serif text-3xl font-bold text-slate-900 dark:text-white mt-0.5">
                n = {output.minimumN}
              </div>
            </div>
            <div className="p-4 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
              <div className="text-[10px] font-mono uppercase font-bold text-emerald-700 dark:text-emerald-400">
                {isEn ? "Recommended Target" : "Mục tiêu khuyến nghị"}
              </div>
              <div className="font-serif text-3xl font-bold text-emerald-700 dark:text-emerald-300 mt-0.5">
                n = {output.recommendedN}
              </div>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div className="text-[10px] font-mono uppercase font-bold text-slate-500">
                {isEn ? output.secondaryMetricLabelEn : output.secondaryMetricLabelVi}
              </div>
              <div className="text-sm font-bold text-slate-900 dark:text-white mt-1.5">
                {output.secondaryMetricValue}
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
                  {isEn
                    ? "Ready-to-Paste Methods Justification"
                    : "Đoạn văn giải trình cỡ mẫu (dán vào mục Methods)"}
                </span>
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold cursor-pointer"
              >
                {copied ? <Check size={12} /> : <Copy size={12} />}
                <span>{copied ? (isEn ? "Copied & Saved" : "Đã chép & Lưu") : (isEn ? "Copy & Save" : "Chép & Lưu")}</span>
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

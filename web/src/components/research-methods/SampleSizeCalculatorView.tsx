"use client";

import React, { useMemo, useState, useEffect } from "react";
import {
  Calculator,
  Copy,
  Check,
  Download,
  Sparkles,
  TrendingUp,
  Code2,
  AlertTriangle,
  Users,
  BookOpen,
  ArrowLeftRight,
  Table2,
} from "lucide-react";
import { tx, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import {
  buildLocalExportFooter,
  downloadTextFile,
  makeReportFilename,
} from "@/lib/export-report";
import {
  SAMPLE_DESIGNS,
  DEFAULT_SAMPLE_PARAMS,
  computeSampleSizeSuite,
  type SampleDesignId,
  type PowerCalcDirection,
  type SampleCalcParams,
} from "@/lib/sample-size-engine";

interface SampleSizeCalculatorViewProps {
  languageMode: SupportedLanguage;
  onSaveSummary?: (summary: string) => void;
}

export default function SampleSizeCalculatorView({
  languageMode,
  onSaveSummary,
}: SampleSizeCalculatorViewProps) {
  const [params, setParams] = useState<SampleCalcParams>(DEFAULT_SAMPLE_PARAMS);
  const [codeTab, setCodeTab] = useState<"gpower" | "r" | "python">("gpower");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [esInputKind, setEsInputKind] = useState<"d" | "r" | "f2" | "eta2" | "or">("d");
  const [esInputVal, setEsInputVal] = useState<number>(0.5);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const designParam = new URLSearchParams(window.location.search).get("design");
    if (designParam && SAMPLE_DESIGNS.some((d) => d.id === designParam)) {
      setParams((prev) => ({ ...prev, design: designParam as SampleDesignId }));
    }
  }, []);

  const convertedEs = useMemo(() => {
    const v = Number(esInputVal) || 0;
    let d = 0.5;
    if (esInputKind === "d") d = Math.max(0.01, Math.min(4, Math.abs(v)));
    else if (esInputKind === "r") {
      const r = Math.max(0.01, Math.min(0.95, Math.abs(v)));
      d = (2 * r) / Math.sqrt(1 - r * r);
    } else if (esInputKind === "f2") {
      const f2 = Math.max(0.001, Math.min(4, Math.abs(v)));
      const r2 = f2 / (1 + f2);
      const r = Math.sqrt(r2);
      d = (2 * r) / Math.sqrt(1 - r * r);
    } else if (esInputKind === "eta2") {
      const e2 = Math.max(0.001, Math.min(0.9, Math.abs(v)));
      const f = Math.sqrt(e2 / (1 - e2));
      d = 2 * f;
    } else if (esInputKind === "or") {
      const or = Math.max(1.01, Math.min(50, v));
      d = (Math.log(or) * Math.sqrt(3)) / Math.PI;
    }
    const r = d / Math.sqrt(d * d + 4);
    const r2 = r * r;
    const f2 = r2 / Math.max(0.0001, 1 - r2);
    const eta2 = r2;
    const or = Math.exp((d * Math.PI) / Math.sqrt(3));
    return {
      d: d.toFixed(3),
      r: r.toFixed(3),
      f2: f2.toFixed(3),
      eta2: eta2.toFixed(3),
      or: or.toFixed(2),
    };
  }, [esInputKind, esInputVal]);

  const sensitivityMatrix = useMemo(() => {
    const powers: (0.8 | 0.85 | 0.9 | 0.95)[] = [0.8, 0.85, 0.9, 0.95];
    const mults = [
      { labelVi: "Nhỏ (-25%)", labelEn: "Conservative (-25%)", labelZh: "保守 (-25%)", factor: 0.75 },
      { labelVi: "Kỳ vọng (100%)", labelEn: "Target (100%)", labelZh: "目标 (100%)", factor: 1.0 },
      { labelVi: "Lạc quan (+25%)", labelEn: "Optimistic (+25%)", labelZh: "乐观 (+25%)", factor: 1.25 },
    ];
    return mults.map((m) => ({
      ...m,
      cells: powers.map((pw) => {
        const next: SampleCalcParams = {
          ...params,
          direction: "apriori",
          power: pw,
          minBeta: Math.max(0.06, Math.min(0.6, params.minBeta * m.factor)),
          cohensD: Math.max(0.1, Math.min(1.5, params.cohensD * m.factor)),
          cohensF: Math.max(0.08, Math.min(0.8, params.cohensF * m.factor)),
          cohensF2: Math.max(0.02, Math.min(0.5, params.cohensF2 * m.factor)),
          didMdeSd: Math.max(0.05, Math.min(1.0, params.didMdeSd * m.factor)),
        };
        const out = computeSampleSizeSuite(next);
        return { power: pw, n: out.recommendedN };
      }),
    }));
  }, [params]);

  const patch = (next: Partial<SampleCalcParams>) =>
    setParams((prev) => ({ ...prev, ...next }));

  const activeMeta =
    SAMPLE_DESIGNS.find((d) => d.id === params.design) ?? SAMPLE_DESIGNS[0];

  const result = useMemo(() => computeSampleSizeSuite(params), [params]);

  const justificationText = result.justification[languageMode];

  const copyItem = async (key: string, text: string, saveToWorkspace = false) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      if (saveToWorkspace) onSaveSummary?.(text);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const t = (vi: string, en: string, zh: string) =>
    tx(languageMode, { vi, en, zh });

  // SVG Power Curve geometry
  const curveMaxN = result.curve[result.curve.length - 1]?.n || 300;
  const curveMinN = result.curve[0]?.n || 10;
  const mapX = (n: number) =>
    34 + ((n - curveMinN) / Math.max(1, curveMaxN - curveMinN)) * 296;
  const mapY = (pw: number) => 128 - (Math.max(0, Math.min(100, pw)) / 100) * 110;

  const curvePoints = result.curve
    .map((pt) => `${mapX(pt.n).toFixed(1)},${mapY(pt.powerPct).toFixed(1)}`)
    .join(" ");

  const highlightX = Math.max(
    34,
    Math.min(330, mapX(result.curveHighlightN))
  );
  const highlightPower =
    params.direction === "posthoc" && result.achievedPowerPct !== null
      ? result.achievedPowerPct
      : params.power * 100;
  const highlightY = mapY(highlightPower);

  const activeCode =
    codeTab === "r"
      ? result.codeR
      : codeTab === "python"
        ? result.codePython
        : result.gpowerSpec.copyText;

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 border border-amber-200/90 dark:border-amber-900/60 shadow-sm overflow-hidden">
      {/* Header & 10-Design Picker */}
      <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-amber-50/90 via-white to-orange-50/60 dark:from-amber-950/30 dark:via-slate-900 dark:to-orange-950/20 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-amber-700 dark:text-amber-400">
              <Calculator size={13} />
              <span>
                {t(
                  "BỘ TÍNH CỠ MẪU & CÔNG SUẤT THỐNG KÊ TOÀN DIỆN (10 THIẾT KẾ Q1)",
                  "COMPREHENSIVE STATISTICAL POWER & SAMPLE SIZE SUITE (10 Q1 DESIGNS)",
                  "全能样本量与统计功效计算引擎（10 类 Q1 研究设计）"
                )}
              </span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-0.5">
              {t(
                "Tính Cỡ mẫu chuẩn G*Power 3.1, Độ nhạy MDE, Biểu đồ Power & Code R / Python",
                "G*Power 3.1 Sample Size, MDE Sensitivity, Live Power Curve & R / Python Code",
                "G*Power 3.1 标准样本量、MDE 敏感性、功效曲线与 R / Python 代码"
              )}
            </h2>
          </div>

          {/* 3 Calculation Directions (G*Power style) */}
          {activeMeta.supportsDirections && (
            <div className="flex items-center p-1 rounded-xl bg-white dark:bg-slate-950 border border-amber-200 dark:border-slate-700 text-xs font-semibold shrink-0">
              {(
                [
                  {
                    id: "apriori" as PowerCalcDirection,
                    vi: "A Priori (Tìm N)",
                    en: "A Priori (Find N)",
                    zh: "事前 (求 N)",
                  },
                  {
                    id: "sensitivity" as PowerCalcDirection,
                    vi: "Độ nhạy (Tìm MDE)",
                    en: "Sensitivity (MDE)",
                    zh: "敏感性 (求 MDE)",
                  },
                  {
                    id: "posthoc" as PowerCalcDirection,
                    vi: "Hậu nghiệm (Power)",
                    en: "Post-Hoc Power",
                    zh: "事后功效",
                  },
                ]
              ).map((dir) => (
                <button
                  key={dir.id}
                  type="button"
                  onClick={() => patch({ direction: dir.id })}
                  className={`px-2.5 py-1.5 rounded-lg cursor-pointer transition ${
                    params.direction === dir.id
                      ? "bg-amber-600 text-white shadow-2xs"
                      : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  {tx(languageMode, { vi: dir.vi, en: dir.en, zh: dir.zh })}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 10 Design Tabs */}
        <div className="flex flex-wrap gap-1.5">
          {SAMPLE_DESIGNS.map((d) => {
            const active = params.design === d.id;
            const label =
              languageMode === "en"
                ? d.labelEn
                : languageMode === "zh"
                  ? d.labelZh
                  : d.labelVi;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() =>
                  patch({
                    design: d.id,
                    direction: d.supportsDirections ? params.direction : "apriori",
                  })
                }
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition inline-flex items-center gap-1.5 ${
                  active
                    ? "bg-amber-600 text-white border-amber-600 shadow-xs"
                    : "bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-400"
                }`}
              >
                <span
                  className={`text-[9px] font-mono uppercase px-1.5 py-0.5 rounded ${
                    active
                      ? "bg-amber-700 text-amber-100"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-500"
                  }`}
                >
                  {d.shortTag}
                </span>
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main 2-Column Interactive Workspace */}
      <div className="p-6 grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN (5 cols): Parameters + Recruitment Funnel */}
        <div className="xl:col-span-5 space-y-5 text-xs">
          {/* Sensitivity / Post-hoc available N input */}
          {activeMeta.supportsDirections && params.direction !== "apriori" && (
            <div className="p-4 rounded-xl bg-cyan-50/70 dark:bg-cyan-950/25 border border-cyan-200 dark:border-cyan-800 space-y-2">
              <div className="flex justify-between font-bold text-cyan-900 dark:text-cyan-200">
                <span>
                  {t(
                    "Cỡ mẫu bạn đang có / ngân sách (N)",
                    "Your Available / Fixed Sample Size (N)",
                    "您现有或预算可收集的样本量 (N)"
                  )}
                </span>
                <span className="font-mono text-sm">n = {params.availableN}</span>
              </div>
              <input
                type="range"
                min={20}
                max={2000}
                step={10}
                value={params.availableN}
                onChange={(e) => patch({ availableN: Number(e.target.value) })}
                className="w-full accent-cyan-600"
              />
              <input
                type="number"
                min={10}
                max={50000}
                value={params.availableN}
                onChange={(e) =>
                  patch({ availableN: Math.max(10, Number(e.target.value) || 50) })
                }
                className="w-full px-2.5 py-1.5 rounded-lg border border-cyan-200 dark:border-cyan-800 bg-white dark:bg-slate-900 font-mono"
              />
            </div>
          )}

          {/* Design-Specific Controls */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wider text-[11px] font-mono">
              {t("1. Tham số mô hình", "1. Model Parameters", "1. 模型参数设定")}
            </div>

            {params.design === "pls-sem" && (
              <div>
                <div className="flex justify-between font-bold mb-1">
                  <span className="inline-flex items-center gap-1">
                    {t(
                      "Hệ số đường dẫn nhỏ nhất |β_min|",
                      "Minimum Expected Path |β_min|",
                      "最小预期路径系数 |β_min|"
                    )}
                    <GlossaryLink slug="inverse-square-root-method-pls-sem" compact />
                  </span>
                  <span className="font-mono text-amber-700 dark:text-amber-400">
                    {params.minBeta.toFixed(2)}
                  </span>
                </div>
                <input
                  type="range"
                  min={0.08}
                  max={0.45}
                  step={0.01}
                  value={params.minBeta}
                  onChange={(e) => patch({ minBeta: Number(e.target.value) })}
                  className="w-full accent-amber-600"
                />
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>0.08</span>
                  <span>0.15</span>
                  <span>0.25</span>
                  <span>0.45</span>
                </div>
              </div>
            )}

            {params.design === "cb-sem" && (
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between font-bold mb-1">
                    <span>{t("Số biến tiềm ẩn", "Latent Constructs", "潜变量数量")}</span>
                    <span className="font-mono text-amber-700">{params.latentVars}</span>
                  </div>
                  <input type="range" min={2} max={12} value={params.latentVars} onChange={(e) => patch({ latentVars: Number(e.target.value) })} className="w-full accent-amber-600" />
                </div>
                <div>
                  <div className="flex justify-between font-bold mb-1">
                    <span>{t("Biến quan sát / khái niệm", "Indicators / Construct", "每个潜变量的指标数")}</span>
                    <span className="font-mono text-amber-700">{params.indPerLatent}</span>
                  </div>
                  <input type="range" min={3} max={8} value={params.indPerLatent} onChange={(e) => patch({ indPerLatent: Number(e.target.value) })} className="w-full accent-amber-600" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold mb-1">N:q Ratio</label>
                    <input type="number" min={5} max={20} value={params.obsPerParam} onChange={(e) => patch({ obsPerParam: Number(e.target.value) || 5 })} className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
                  </div>
                  <div>
                    <label className="inline-flex items-center gap-1 font-bold mb-1">
                      <span>H₁ RMSEA</span>
                      <GlossaryLink slug="root-mean-square-error-of-approximation" compact />
                    </label>
                    <select value={params.rmseaAlt} onChange={(e) => patch({ rmseaAlt: Number(e.target.value) })} className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
                      <option value={0.07}>0.07 (Strict)</option>
                      <option value={0.08}>0.08 (Standard)</option>
                      <option value={0.1}>0.10 (Loose)</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {params.design === "rct-means" && (
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between font-bold mb-1">
                    <span className="inline-flex items-center gap-1">
                      <span>Cohen&apos;s d</span>
                      <GlossaryLink slug="cohens-d" compact />
                    </span>
                    <span className="font-mono text-amber-700">{params.cohensD.toFixed(2)}</span>
                  </div>
                  <input type="range" min={0.15} max={1.0} step={0.05} value={params.cohensD} onChange={(e) => patch({ cohensD: Number(e.target.value) })} className="w-full accent-amber-600" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold mb-1">{t("Số nhóm (Arms)", "Arms / Groups", "实验组数")}</label>
                    <input type="number" min={2} max={6} value={params.arms} onChange={(e) => patch({ arms: Number(e.target.value) || 2 })} className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
                  </div>
                  <div>
                    <label className="block font-bold mb-1">{t("Tỷ lệ phân bổ", "Allocation Ratio", "分配比例")}</label>
                    <select value={params.allocRatio} onChange={(e) => patch({ allocRatio: Number(e.target.value) })} className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
                      <option value={1}>1 : 1</option>
                      <option value={2}>2 : 1</option>
                      <option value={3}>3 : 1</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {params.design === "anova-factorial" && (
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between font-bold mb-1">
                    <span className="inline-flex items-center gap-1">
                      <span>Cohen&apos;s f (0.10 / 0.25 / 0.40)</span>
                      <GlossaryLink slug="effect-size" compact />
                    </span>
                    <span className="font-mono text-amber-700">{params.cohensF.toFixed(2)}</span>
                  </div>
                  <input type="range" min={0.1} max={0.5} step={0.01} value={params.cohensF} onChange={(e) => patch({ cohensF: Number(e.target.value) })} className="w-full accent-amber-600" />
                </div>
                <div>
                  <label className="block font-bold mb-1">{t("Tổng số ô thí nghiệm (VD 2×2 = 4)", "Total Cells (e.g., 2×2 = 4)", "实验单元格总数 (如 2×2 = 4)")}</label>
                  <input type="number" min={2} max={12} value={params.anovaCells} onChange={(e) => patch({ anovaCells: Number(e.target.value) || 4 })} className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
                </div>
              </div>
            )}

            {params.design === "did-panel" && (
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between font-bold mb-1">
                    <span className="inline-flex items-center gap-1">
                      <span>MDE (SD units)</span>
                      <GlossaryLink slug="minimum-detectable-effect-mde" compact />
                    </span>
                    <span className="font-mono text-amber-700">{params.didMdeSd.toFixed(2)} SD</span>
                  </div>
                  <input type="range" min={0.1} max={0.6} step={0.02} value={params.didMdeSd} onChange={(e) => patch({ didMdeSd: Number(e.target.value) })} className="w-full accent-amber-600" />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block font-bold mb-1">Pre T</label>
                    <input type="number" min={1} max={20} value={params.didPrePeriods} onChange={(e) => patch({ didPrePeriods: Number(e.target.value) || 2 })} className="w-full px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
                  </div>
                  <div>
                    <label className="block font-bold mb-1">Post T</label>
                    <input type="number" min={1} max={20} value={params.didPostPeriods} onChange={(e) => patch({ didPostPeriods: Number(e.target.value) || 2 })} className="w-full px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
                  </div>
                  <div>
                    <label className="block font-bold mb-1">Serial ρ</label>
                    <input type="number" min={0} max={0.9} step={0.1} value={params.didIcc} onChange={(e) => patch({ didIcc: Number(e.target.value) || 0 })} className="w-full px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
                  </div>
                </div>
              </div>
            )}

            {params.design === "regression-hlm" && (
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between font-bold mb-1">
                    <span className="inline-flex items-center gap-1">
                      <span>Cohen&apos;s f² (0.02 / 0.15 / 0.35)</span>
                      <GlossaryLink slug="effect-size-f2" compact />
                    </span>
                    <span className="font-mono text-amber-700">{params.cohensF2.toFixed(2)}</span>
                  </div>
                  <input type="range" min={0.02} max={0.35} step={0.01} value={params.cohensF2} onChange={(e) => patch({ cohensF2: Number(e.target.value) })} className="w-full accent-amber-600" />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block font-bold mb-1">{t("Biến X (k)", "Predictors", "自变量数")}</label>
                    <input type="number" min={1} max={25} value={params.predictors} onChange={(e) => patch({ predictors: Number(e.target.value) || 1 })} className="w-full px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
                  </div>
                  <div>
                    <label className="block font-bold mb-1">{t("Cỡ cụm m", "Cluster m", "组均规模")}</label>
                    <input type="number" min={1} max={60} value={params.clusterSize} onChange={(e) => patch({ clusterSize: Number(e.target.value) || 1 })} className="w-full px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
                  </div>
                  <div>
                    <label className="inline-flex items-center gap-1 font-bold mb-1">
                      <span>ICC</span>
                      <GlossaryLink slug="intraclass-correlation-coefficient-iccrel" compact />
                    </label>
                    <input type="number" min={0} max={0.45} step={0.05} value={params.hlmIcc} onChange={(e) => patch({ hlmIcc: Number(e.target.value) || 0 })} className="w-full px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
                  </div>
                </div>
              </div>
            )}

            {params.design === "logistic" && (
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between font-bold mb-1">
                    <span className="inline-flex items-center gap-1">
                      <span>Odds Ratio (OR)</span>
                      <GlossaryLink slug="logistic-regression" compact />
                      <GlossaryLink slug="events-per-variable-epv" label="EPV ↗" compact />
                    </span>
                    <span className="font-mono text-amber-700">{params.oddsRatio.toFixed(2)}</span>
                  </div>
                  <input type="range" min={1.2} max={3.5} step={0.05} value={params.oddsRatio} onChange={(e) => patch({ oddsRatio: Number(e.target.value) })} className="w-full accent-amber-600" />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block font-bold mb-1">p₀ (Base)</label>
                    <input type="number" min={0.05} max={0.85} step={0.05} value={params.baseProb} onChange={(e) => patch({ baseProb: Number(e.target.value) || 0.2 })} className="w-full px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
                  </div>
                  <div>
                    <label className="block font-bold mb-1">R² other</label>
                    <input type="number" min={0} max={0.6} step={0.05} value={params.r2Other} onChange={(e) => patch({ r2Other: Number(e.target.value) || 0 })} className="w-full px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
                  </div>
                  <div>
                    <label className="block font-bold mb-1">{t("Số biến X", "Predictors", "自变量数")}</label>
                    <input type="number" min={1} max={20} value={params.predictors} onChange={(e) => patch({ predictors: Number(e.target.value) || 1 })} className="w-full px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
                  </div>
                </div>
              </div>
            )}

            {params.design === "survey-proportion" && (
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between font-bold mb-1">
                    <span className="inline-flex items-center gap-1">
                      <span>{t("Sai số biên (±e%)", "Margin of Error (±e%)", "允许抽样误差 (±e%)")}</span>
                      <GlossaryLink slug="cochran-sample-size-formula" label="Cochran ↗" compact />
                    </span>
                    <span className="font-mono text-amber-700">±{params.marginErrorPct}%</span>
                  </div>
                  <input type="range" min={1} max={10} step={0.5} value={params.marginErrorPct} onChange={(e) => patch({ marginErrorPct: Number(e.target.value) })} className="w-full accent-amber-600" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold mb-1">{t("Tỷ lệ kỳ vọng p", "Expected p", "预期比例 p")}</label>
                    <input type="number" min={0.1} max={0.9} step={0.05} value={params.propP} onChange={(e) => patch({ propP: Number(e.target.value) || 0.5 })} className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
                  </div>
                  <div>
                    <label className="block font-bold mb-1">{t("Tổng thể N (0=vô hạn)", "Population N (0=∞)", "总体规模 N (0=无限)")}</label>
                    <input type="number" min={0} step={500} value={params.populationSize} onChange={(e) => patch({ populationSize: Math.max(0, Number(e.target.value) || 0) })} className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
                  </div>
                </div>
              </div>
            )}

            {params.design === "correlation-mediation" && (
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between font-bold mb-1">
                    <span>{t("Hệ số tương quan |r|", "Correlation |r|", "相关系数 |r|")}</span>
                    <span className="font-mono text-amber-700">{params.corrR.toFixed(2)}</span>
                  </div>
                  <input type="range" min={0.1} max={0.6} step={0.01} value={params.corrR} onChange={(e) => patch({ corrR: Number(e.target.value) })} className="w-full accent-amber-600" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="inline-flex items-center gap-1 font-bold mb-1">
                      <span>Mediation Path a</span>
                      <GlossaryLink slug="mediating-variable" compact />
                    </label>
                    <select value={params.medPathA} onChange={(e) => patch({ medPathA: e.target.value as "small" | "medium" | "large" })} className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
                      <option value="small">Small (0.14)</option>
                      <option value="medium">Medium (0.39)</option>
                      <option value="large">Large (0.59)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-bold mb-1">Mediation Path b</label>
                    <select value={params.medPathB} onChange={(e) => patch({ medPathB: e.target.value as "small" | "medium" | "large" })} className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
                      <option value="small">Small (0.14)</option>
                      <option value="medium">Medium (0.39)</option>
                      <option value="large">Large (0.59)</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {params.design === "qualitative" && (
              <div className="space-y-3">
                <div>
                  <label className="inline-flex items-center gap-1 font-bold mb-1">
                    <span>{t("Trường phái định tính", "Qualitative Tradition", "质性研究传统")}</span>
                    <GlossaryLink slug="information-power-qualitative" label="Info Power ↗" compact />
                    <GlossaryLink slug="data-saturation-vs-theoretical-saturation" label="Saturation ↗" compact />
                  </label>
                  <select value={params.qualDesign} onChange={(e) => patch({ qualDesign: e.target.value as "gioia" | "phenomenology" | "case" | "thematic" })} className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
                    <option value="gioia">Gioia / Grounded Theory</option>
                    <option value="phenomenology">Phenomenology / IPA</option>
                    <option value="case">Multiple-Case Study</option>
                    <option value="thematic">Thematic Analysis</option>
                  </select>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block font-bold mb-1">{t("Đồng nhất", "Homogeneity", "同质性")}</label>
                    <select value={params.homogeneity} onChange={(e) => patch({ homogeneity: e.target.value as "high" | "medium" | "low" })} className="w-full px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
                      <option value="high">{t("Cao", "High", "高")}</option>
                      <option value="medium">{t("Vừa", "Med", "中")}</option>
                      <option value="low">{t("Thấp", "Low", "低")}</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-bold mb-1">{t("Phạm vi", "Scope", "范围")}</label>
                    <select value={params.scope} onChange={(e) => patch({ scope: e.target.value as "narrow" | "broad" })} className="w-full px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
                      <option value="narrow">{t("Hẹp", "Narrow", "聚焦")}</option>
                      <option value="broad">{t("Rộng", "Broad", "宽泛")}</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-bold mb-1">{t("Số tầng", "Strata", "分层数")}</label>
                    <input type="number" min={1} max={4} value={params.strata} onChange={(e) => patch({ strata: Number(e.target.value) || 1 })} className="w-full px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
                  </div>
                </div>
              </div>
            )}

            {/* Common Alpha, Power, Tails */}
            {params.design !== "qualitative" && (
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                <div>
                  <label className="block font-bold mb-1">α</label>
                  <select value={params.alpha} onChange={(e) => patch({ alpha: Number(e.target.value) })} className="w-full px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
                    <option value={0.05}>0.05</option>
                    <option value={0.01}>0.01</option>
                    <option value={0.1}>0.10</option>
                  </select>
                </div>
                <div>
                  <label className="inline-flex items-center gap-1 font-bold mb-1">
                    <span>Power</span>
                    <GlossaryLink slug="sample-size-determination-via-power-analysis" compact />
                  </label>
                  <select value={params.power} onChange={(e) => patch({ power: Number(e.target.value) })} className="w-full px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
                    <option value={0.8}>80%</option>
                    <option value={0.85}>85%</option>
                    <option value={0.9}>90%</option>
                    <option value={0.95}>95%</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold mb-1">{t("Kiểm định", "Tails", "检验方向")}</label>
                  <select value={params.tails} onChange={(e) => patch({ tails: Number(e.target.value) as 1 | 2 })} className="w-full px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
                    <option value={2}>{t("2 phía", "2-tailed", "双侧")}</option>
                    <option value={1}>{t("1 phía", "1-tailed", "单侧")}</option>
                  </select>
                </div>
              </div>
            )}
          </div>

          {/* Recruitment & Attrition Funnel Controls */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wider text-[11px] font-mono flex items-center gap-1.5">
              <Users size={13} className="text-emerald-600" />
              <span>
                {t(
                  "2. Phễu Thu thập & Bù hao hụt Thực tế",
                  "2. Fieldwork Recruitment & Attrition Funnel",
                  "2. 实地抽样与损耗漏斗"
                )}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="flex justify-between font-bold mb-1">
                  <span className="inline-flex items-center gap-1">
                    <span>{t("Phiếu lỗi / Rời bỏ", "Attrition / Invalid", "无效/流失率")}</span>
                    <GlossaryLink slug="attrition-bias" compact />
                  </span>
                  <span className="font-mono text-amber-700">{params.attritionPct}%</span>
                </div>
                <input type="range" min={0} max={40} step={5} value={params.attritionPct} onChange={(e) => patch({ attritionPct: Number(e.target.value) })} className="w-full accent-emerald-600" />
              </div>
              <div>
                <div className="flex justify-between font-bold mb-1">
                  <span className="inline-flex items-center gap-1">
                    <span>{t("Tỷ lệ phản hồi", "Response Rate", "预期回收率")}</span>
                    <GlossaryLink slug="non-response-bias" compact />
                  </span>
                  <span className="font-mono text-emerald-700">{params.responseRatePct}%</span>
                </div>
                <input type="range" min={10} max={100} step={5} value={params.responseRatePct} onChange={(e) => patch({ responseRatePct: Number(e.target.value) })} className="w-full accent-emerald-600" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-200 dark:border-slate-800 text-center">
              <div className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-[10px] text-slate-500">{t("Phân tích", "Final N", "有效样本")}</div>
                <div className="font-mono font-bold text-sm text-slate-900 dark:text-white">{result.minimumN}</div>
              </div>
              <div className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-[10px] text-slate-500">{t("Cần thu", "Collect", "目标回收")}</div>
                <div className="font-mono font-bold text-sm text-emerald-700 dark:text-emerald-400">{result.recommendedN}</div>
              </div>
              <div className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-[10px] text-slate-500">{t("Cần mời", "Invite", "需邀请数")}</div>
                <div className="font-mono font-bold text-sm text-amber-700 dark:text-amber-400">{result.invitationsNeeded}</div>
              </div>
            </div>
          </div>

          {/* Q1 Reviewer Pitfall Callout */}
          <div className="p-3.5 rounded-xl bg-rose-50/75 dark:bg-rose-950/25 border border-rose-200 dark:border-rose-900/50 text-xs text-rose-950 dark:text-rose-100 flex items-start gap-2">
            <AlertTriangle size={15} className="text-rose-600 shrink-0 mt-0.5" />
            <div>
              <strong className="block mb-0.5">
                {t("Lưu ý phản biện Q1:", "Q1 Reviewer Watchout:", "Q1 审稿提醒：")}
              </strong>
              <span>
                {tx(languageMode, { vi: result.pitfallVi, en: result.pitfallEn, zh: result.pitfallZh })}
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (7 cols): KPI Cards, SVG Power Curve, Sensitivity Table, Justification & Code */}
        <div className="xl:col-span-7 space-y-5">
          {/* Top 3 KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 rounded-xl bg-amber-50/85 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
              <div className="text-[10px] font-mono uppercase font-bold text-amber-700 dark:text-amber-400">
                {tx(languageMode, { vi: result.primaryLabelVi, en: result.primaryLabelEn, zh: result.primaryLabelZh })}
              </div>
              <div className="font-serif text-3xl font-bold text-slate-900 dark:text-white mt-0.5">
                {result.primaryValue}
              </div>
            </div>
            <div className="p-4 rounded-xl bg-emerald-50/85 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
              <div className="text-[10px] font-mono uppercase font-bold text-emerald-700 dark:text-emerald-400">
                {t("Mục tiêu thu thập (đã bù hao hụt)", "Target Recruitment (Buffered)", "建议目标样本量（含缓冲）")}
              </div>
              <div className="font-serif text-3xl font-bold text-emerald-700 dark:text-emerald-300 mt-0.5">
                n = {result.recommendedN.toLocaleString()}
              </div>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div className="text-[10px] font-mono uppercase font-bold text-slate-500">
                {tx(languageMode, { vi: result.secondaryLabelVi, en: result.secondaryLabelEn, zh: result.secondaryLabelZh })}
              </div>
              <div className="text-sm font-bold text-slate-900 dark:text-white mt-1.5">
                {result.secondaryValue}
              </div>
            </div>
          </div>

          <div className="px-3.5 py-2 rounded-lg bg-slate-900 text-amber-300 font-mono text-[11px] overflow-x-auto">
            {result.formulaNote}
          </div>

          {/* Interactive SVG Power Curve + Sensitivity Matrix */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Live SVG Power Curve */}
            <div className="lg:col-span-6 p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-100">
                <span className="inline-flex items-center gap-1.5">
                  <TrendingUp size={14} className="text-amber-600" />
                  {t("Đường cong Công suất (Power Curve)", "Live Power Curve", "统计功效曲线 (Power Curve)")}
                </span>
                <span className="font-mono text-[10px] text-emerald-700 dark:text-emerald-400">
                  80% / 90% Q1
                </span>
              </div>

              <svg viewBox="0 0 350 150" className="w-full h-40">
                {/* Axes */}
                <line x1="34" y1="128" x2="334" y2="128" stroke="currentColor" strokeOpacity="0.2" />
                <line x1="34" y1="14" x2="34" y2="128" stroke="currentColor" strokeOpacity="0.2" />
                {/* 80% & 90% dashed guides */}
                <line x1="34" y1={mapY(80)} x2="334" y2={mapY(80)} stroke="#10b981" strokeDasharray="4 3" strokeOpacity="0.6" />
                <text x="6" y={mapY(80) + 3} fontSize="8" fill="#10b981" fontWeight="bold">80%</text>
                <line x1="34" y1={mapY(90)} x2="334" y2={mapY(90)} stroke="#0284c7" strokeDasharray="3 3" strokeOpacity="0.5" />
                <text x="6" y={mapY(90) + 3} fontSize="8" fill="#0284c7">90%</text>
                {/* Curve */}
                <polyline fill="none" stroke="#d97706" strokeWidth="2.5" points={curvePoints} />
                {/* Highlight Point */}
                <line x1={highlightX} y1={highlightY} x2={highlightX} y2="128" stroke="#d97706" strokeDasharray="3 3" strokeOpacity="0.7" />
                <circle cx={highlightX} cy={highlightY} r="4.5" fill="#d97706" stroke="#ffffff" strokeWidth="1.5" />
                <text x={Math.min(285, Math.max(45, highlightX))} y="143" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#d97706">
                  n={result.curveHighlightN}
                </text>
              </svg>
            </div>

            {/* Sensitivity Matrix Table */}
            <div className="lg:col-span-6 p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="text-xs font-bold text-slate-800 dark:text-slate-100">
                {t("Bảng Độ nhạy Cỡ mẫu (Sensitivity Matrix)", "Sample Size Sensitivity Matrix", "样本量敏感性对照表")}
              </div>
              <table className="w-full text-xs text-left">
                <thead className="text-[10px] font-mono uppercase text-slate-500 border-b border-slate-200 dark:border-slate-800">
                  <tr>
                    <th className="py-1.5">{t("Kịch bản", "Scenario", "情景")}</th>
                    <th className="py-1.5">{t("Hiệu ứng", "Effect", "效应量")}</th>
                    <th className="py-1.5 text-right">{params.design === "survey-proportion" ? "95% CI" : "80%"}</th>
                    <th className="py-1.5 text-right">{params.design === "survey-proportion" ? "99% CI" : "90%"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800">
                  {result.sensitivityRows.map((row, idx) => (
                    <tr
                      key={idx}
                      className={
                        row.isCurrent
                          ? "bg-amber-100/70 dark:bg-amber-950/40 font-bold text-amber-950 dark:text-amber-100"
                          : "text-slate-700 dark:text-slate-300"
                      }
                    >
                      <td className="py-2 pr-2">
                        {tx(languageMode, { vi: row.labelVi, en: row.labelEn, zh: row.labelZh })}
                      </td>
                      <td className="py-2 pr-2 font-mono text-[11px]">{row.effectText}</td>
                      <td className="py-2 text-right font-mono">{row.n80.toLocaleString()}</td>
                      <td className="py-2 text-right font-mono">{row.n90.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Publication-Ready Methods Justification + Seminal APA Citation */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                <Sparkles size={13} className="text-amber-600" />
                <span>
                  {t(
                    "Đoạn văn giải trình cỡ mẫu chuẩn Q1 (dán vào mục Methods)",
                    "Ready-to-Paste Q1 Methods Justification",
                    "可直接粘贴至 Methods 部分的样本量论证"
                  )}
                </span>
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const md = [
                      `# ${t("Báo cáo Tính Cỡ mẫu & Power", "Sample Size & Power Analysis Report", "样本量与统计功效分析报告")}`,
                      "",
                      `- **${tx(languageMode, { vi: result.primaryLabelVi, en: result.primaryLabelEn, zh: result.primaryLabelZh })}**: ${result.primaryValue}`,
                      `- **${t("Mục tiêu thu thập (đã bù hao hụt)", "Target Recruitment (Buffered)", "建议目标样本量（含缓冲）")}**: n = ${result.recommendedN.toLocaleString()}`,
                      `- **Formula**: ${result.formulaNote}`,
                      "",
                      `## ${t("Giải trình chuẩn Q1 (Methods)", "Q1 Methods Justification", "Q1 Methods 论证段落")}`,
                      justificationText,
                      "",
                      `## Reference`,
                      result.seminalApa,
                      "",
                      `## G*Power 3.1`,
                      "```",
                      result.gpowerSpec.copyText,
                      "```",
                      "",
                      `## Code (${codeTab.toUpperCase()})`,
                      "```",
                      activeCode,
                      "```",
                      buildLocalExportFooter(languageMode),
                    ].join("\n");
                    downloadTextFile(
                      md,
                      makeReportFilename("sample-size-report", params.design, "md")
                    );
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-slate-900 dark:bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold cursor-pointer"
                >
                  <Download size={12} />
                  <span>{t("Tải báo cáo (.md)", "Download (.md)", "下载报告 (.md)")}</span>
                </button>
                <button
                  type="button"
                  onClick={() => copyItem("just", `${justificationText}\n\nReference:\n${result.seminalApa}`, true)}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold cursor-pointer"
                >
                  {copiedKey === "just" ? <Check size={12} /> : <Copy size={12} />}
                  <span>
                    {copiedKey === "just"
                      ? t("Đã chép & Lưu", "Copied & Saved", "已复制并保存")
                      : t("Chép & Lưu", "Copy & Save", "复制并保存")}
                  </span>
                </button>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-serif">
              {justificationText}
            </p>
            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-start gap-2 text-[11px] text-slate-500 dark:text-slate-400">
              <BookOpen size={13} className="shrink-0 mt-0.5 text-amber-600" />
              <span className="font-serif italic">{result.seminalApa}</span>
            </div>
          </div>

          {/* Dedicated G*Power 3.1 Blueprint Card (Always Visible) */}
          <div className="rounded-xl bg-white dark:bg-slate-950 border border-indigo-200 dark:border-indigo-900/60 overflow-hidden shadow-2xs">
            <div className="px-4 py-2.5 bg-indigo-50/80 dark:bg-indigo-950/40 border-b border-indigo-200/80 dark:border-indigo-900/60 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-indigo-600 text-white font-mono text-[10px] font-bold uppercase tracking-wider">
                  G*Power 3.1
                </span>
                <span className="text-xs font-bold text-indigo-950 dark:text-indigo-100">
                  {t(
                    "Cấu hình đối chiếu trực tiếp trên G*Power 3.1",
                    "Direct G*Power 3.1 Parameter Mapping",
                    "G*Power 3.1 参数对照配置"
                  )}
                </span>
              </div>
              <button
                type="button"
                onClick={() => copyItem("gpower-card", result.gpowerSpec.copyText)}
                className="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                {copiedKey === "gpower-card" ? <Check size={11} /> : <Copy size={11} />}
                <span>
                  {copiedKey === "gpower-card"
                    ? t("Đã chép", "Copied", "已复制")
                    : t("Chép cấu hình G*Power", "Copy G*Power Spec", "复制 G*Power 配置")}
                </span>
              </button>
            </div>

            <div className="p-4 space-y-3 text-xs">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div className="text-[10px] font-mono uppercase text-slate-500">Test family</div>
                  <div className="font-bold text-slate-900 dark:text-white mt-0.5">{result.gpowerSpec.testFamily}</div>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div className="text-[10px] font-mono uppercase text-slate-500">Statistical test</div>
                  <div className="font-bold text-slate-900 dark:text-white mt-0.5">{result.gpowerSpec.statisticalTest}</div>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div className="text-[10px] font-mono uppercase text-slate-500">Type of power analysis</div>
                  <div className="font-bold text-indigo-700 dark:text-indigo-300 mt-0.5">{result.gpowerSpec.powerType}</div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 rounded-lg bg-slate-50/70 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
                  <div className="text-[10px] font-mono uppercase font-bold text-slate-500 mb-2">
                    Input Parameters
                  </div>
                  <div className="space-y-1.5">
                    {result.gpowerSpec.inputs.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between gap-2 text-[11px]">
                        <span className="text-slate-600 dark:text-slate-300">{item.label}</span>
                        <span className="font-mono font-bold text-slate-900 dark:text-white">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-200/70 dark:border-indigo-900/50">
                  <div className="text-[10px] font-mono uppercase font-bold text-indigo-700 dark:text-indigo-300 mb-2">
                    Output Parameters
                  </div>
                  <div className="space-y-1.5">
                    {result.gpowerSpec.outputs.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between gap-2 text-[11px]">
                        <span className="text-slate-600 dark:text-slate-300">{item.label}</span>
                        <span className="font-mono font-bold text-indigo-900 dark:text-indigo-200">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                {tx(languageMode, {
                  vi: result.gpowerSpec.noteVi,
                  en: result.gpowerSpec.noteEn,
                  zh: result.gpowerSpec.noteZh,
                })}
              </p>
            </div>
          </div>

          {/* Reproducible Verification Code (G*Power / R / Python) */}
          <div className="rounded-xl bg-slate-900 border border-slate-800 overflow-hidden">
            <div className="px-4 py-2.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300">
                <Code2 size={14} />
                {t(
                  "Mã lệnh tái lập G*Power / R / Python",
                  "Reproducible G*Power / R / Python Code",
                  "可复现 G*Power / R / Python 代码"
                )}
              </span>
              <div className="flex items-center gap-1.5">
                {(["gpower", "r", "python"] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setCodeTab(tab)}
                    className={`px-2.5 py-1 rounded text-[11px] font-mono uppercase font-bold cursor-pointer ${
                      codeTab === tab
                        ? "bg-amber-600 text-white"
                        : "bg-slate-800 text-slate-300"
                    }`}
                  >
                    {tab === "gpower" ? "G*Power 3.1" : tab}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => copyItem("code", activeCode)}
                  className="px-2.5 py-1 rounded bg-slate-700 hover:bg-slate-600 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer ml-1"
                >
                  {copiedKey === "code" ? <Check size={11} /> : <Copy size={11} />}
                  Copy
                </button>
              </div>
            </div>
            <pre className="p-4 text-xs font-mono text-slate-100 whitespace-pre-wrap overflow-x-auto leading-relaxed">
              {activeCode}
            </pre>
          </div>

          {/* Effect Size Converter + Sensitivity Matrix (Q1 Appendix Ready) */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="text-xs font-bold text-slate-900 dark:text-white inline-flex items-center gap-1.5">
                  <ArrowLeftRight size={14} className="text-amber-600" />
                  <span>
                    {t(
                      "Bộ chuyển đổi Effect Size (d ↔ r ↔ f² ↔ η² ↔ OR)",
                      "Effect Size Converter (d ↔ r ↔ f² ↔ η² ↔ OR)",
                      "效应量实时换算器 (d ↔ r ↔ f² ↔ η² ↔ OR)"
                    )}
                  </span>
                </div>
                <GlossaryLink slug="effect-size" compact />
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={esInputKind}
                  onChange={(e) =>
                    setEsInputKind(e.target.value as "d" | "r" | "f2" | "eta2" | "or")
                  }
                  className="px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono font-bold"
                >
                  <option value="d">Cohen&apos;s d</option>
                  <option value="r">Pearson r</option>
                  <option value="f2">Cohen&apos;s f²</option>
                  <option value="eta2">Eta² (η²)</option>
                  <option value="or">Odds Ratio (OR)</option>
                </select>
                <input
                  type="number"
                  step="0.05"
                  value={esInputVal}
                  onChange={(e) => setEsInputVal(Number(e.target.value))}
                  className="w-24 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono font-bold"
                />
              </div>
              <div className="grid grid-cols-5 gap-1.5 text-center">
                {[
                  { k: "d", v: convertedEs.d },
                  { k: "r", v: convertedEs.r },
                  { k: "f²", v: convertedEs.f2 },
                  { k: "η²", v: convertedEs.eta2 },
                  { k: "OR", v: convertedEs.or },
                ].map((item) => (
                  <div
                    key={item.k}
                    className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                  >
                    <div className="text-[10px] font-mono text-slate-500">{item.k}</div>
                    <div className="text-xs font-mono font-bold text-amber-700 dark:text-amber-400">
                      {item.v}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {activeMeta.supportsDirections && (
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="text-xs font-bold text-slate-900 dark:text-white inline-flex items-center gap-1.5">
                    <Table2 size={14} className="text-indigo-600" />
                    <span>
                      {t(
                        "Ma trận Độ nhạy Cỡ mẫu (Effect × Power)",
                        "Sample Size Sensitivity Matrix (Effect × Power)",
                        "样本量敏感性矩阵（效应量 × 统计功效）"
                      )}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const md = [
                        "| Effect Scenario | Power 80% | Power 85% | Power 90% | Power 95% |",
                        "|---|---:|---:|---:|---:|",
                        ...sensitivityMatrix.map(
                          (row) =>
                            `| ${row.labelEn} | ${row.cells.map((c) => c.n).join(" | ")} |`
                        ),
                      ].join("\n");
                      copyItem("sens-matrix", md);
                    }}
                    className="text-[11px] font-semibold text-indigo-700 dark:text-indigo-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    {copiedKey === "sens-matrix" ? <Check size={11} /> : <Copy size={11} />}
                    <span>Markdown</span>
                  </button>
                </div>
                <table className="w-full text-[11px] text-right">
                  <thead className="text-slate-500 font-mono">
                    <tr>
                      <th className="text-left pb-1">{t("Kịch bản", "Scenario", "情景")}</th>
                      <th className="pb-1">80%</th>
                      <th className="pb-1">85%</th>
                      <th className="pb-1">90%</th>
                      <th className="pb-1">95%</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800 font-mono">
                    {sensitivityMatrix.map((row) => (
                      <tr key={row.labelEn}>
                        <td className="text-left py-1.5 font-sans font-semibold text-slate-700 dark:text-slate-300">
                          {t(row.labelVi, row.labelEn, row.labelZh)}
                        </td>
                        {row.cells.map((c) => (
                          <td
                            key={c.power}
                            className={`py-1.5 ${
                              row.factor === 1 && Math.abs(c.power - params.power) < 0.01
                                ? "font-bold text-amber-700 dark:text-amber-400"
                                : "text-slate-700 dark:text-slate-300"
                            }`}
                          >
                            {c.n}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

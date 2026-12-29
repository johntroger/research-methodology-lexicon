"use client";

import React, { useState, useMemo } from "react";
import {
  Layers,
  Shuffle,
  Download,
  Copy,
  Check,
  Calculator,
  Sparkles,
  FileText,
  Table2,
  Coins,
  RefreshCw,
} from "lucide-react";
import GlossaryLink from "@/components/GlossaryLink";
import { useLanguage } from "@/lib/i18n";
import {
  pickExpTri,
  type AssignmentStructure,
  type InteractionPattern,
  type SocialExperimentPreset,
} from "@/lib/social-experiment-presets";
import type { CustomCausalModel } from "@/lib/causal-arc-engine";
import {
  computeFactorialPower,
  type FactorialPowerResult,
} from "@/lib/social-experiment-engine";
import {
  FACTORIAL_TOPOLOGIES,
  buildPreregistrationProtocol,
  calculateFieldingBudget,
  computePowerCurveSeries,
  generateSeededRandomizationSchedule,
  generateWilliamsLatinSquare,
  type FactorialTopologyId,
  type PreregTemplateId,
} from "@/lib/design-matrix-engine";

interface Station2DesignMatrixProps {
  preset: SocialExperimentPreset;
  customModel: CustomCausalModel;
  structure: AssignmentStructure;
  onChangeStructure: (s: AssignmentStructure) => void;
  interactionPattern: InteractionPattern;
  onChangeInteractionPattern: (p: InteractionPattern) => void;
  effectSizeD: number;
  onChangeEffectSizeD: (d: number) => void;
  cellN: number;
  onChangeCellN: (n: number) => void;
  withinCorr: number;
  onChangeWithinCorr: (r: number) => void;
  cupedR2: number;
  onChangeCupedR2: (r2: number) => void;
  includesBehavioralDv: boolean;
}

export default function Station2DesignMatrix({
  preset,
  customModel,
  structure,
  onChangeStructure,
  interactionPattern,
  onChangeInteractionPattern,
  effectSizeD,
  onChangeEffectSizeD,
  cellN,
  onChangeCellN,
  withinCorr,
  onChangeWithinCorr,
  cupedR2,
  onChangeCupedR2,
  includesBehavioralDv,
}: Station2DesignMatrixProps) {
  const { lang, tx } = useLanguage();

  const [topologyId, setTopologyId] = useState<FactorialTopologyId>("2x2");
  const [activeSubTab, setActiveSubTab] = useState<"power" | "random-prereg">(
    "power",
  );
  const [clusterSize, setClusterSize] = useState<number>(6);
  const [clusterIcc, setClusterIcc] = useState<number>(0.12);
  const [attritionBufferPct, setAttritionBufferPct] = useState<number>(15);
  const [costPerParticipantUsd, setCostPerParticipantUsd] = useState<number>(1.8);
  const [randomSeed, setRandomSeed] = useState<number>(20261229);
  const [stratifiedBlocks, setStratifiedBlocks] = useState<boolean>(true);
  const [preregTemplate, setPreregTemplate] =
    useState<PreregTemplateId>("aspredicted");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const topology = useMemo(
    () =>
      FACTORIAL_TOPOLOGIES.find((t) => t.id === topologyId) ||
      FACTORIAL_TOPOLOGIES[2],
    [topologyId],
  );

  const powerRes: FactorialPowerResult = useMemo(
    () =>
      computeFactorialPower({
        effectSizeD,
        targetPower: 0.8,
        alpha: 0.05,
        cellN,
        structure,
        interactionPattern,
        withinCorrelation: withinCorr,
        cupedR2,
        clusterSize,
        clusterIcc,
      }),
    [
      effectSizeD,
      cellN,
      structure,
      interactionPattern,
      withinCorr,
      cupedR2,
      clusterSize,
      clusterIcc,
    ],
  );

  const analyticTotalN =
    structure === "within" ? cellN : cellN * topology.cells;

  const budgetRes = useMemo(
    () =>
      calculateFieldingBudget({
        analyticTotalN,
        attritionBufferPct,
        costPerParticipantUsd,
      }),
    [analyticTotalN, attritionBufferPct, costPerParticipantUsd],
  );

  const powerCurve = useMemo(
    () =>
      computePowerCurveSeries({
        effectSizeD,
        alpha: 0.05,
        effectiveVarianceFactor: powerRes.effectiveVarianceFactor,
      }),
    [effectSizeD, powerRes.effectiveVarianceFactor],
  );

  const latinSquare = useMemo(
    () => generateWilliamsLatinSquare(topology.cellCodes),
    [topology.cellCodes],
  );

  const scheduleRes = useMemo(
    () =>
      generateSeededRandomizationSchedule({
        seed: randomSeed,
        cellCodes: topology.cellCodes,
        totalParticipants: Math.min(analyticTotalN, 1200),
        stratified: stratifiedBlocks,
        structure,
      }),
    [randomSeed, topology.cellCodes, analyticTotalN, stratifiedBlocks, structure],
  );

  const preregText = useMemo(
    () =>
      buildPreregistrationProtocol({
        template: preregTemplate,
        lang,
        preset,
        customModel,
        topology,
        structure,
        interactionPattern,
        cellN,
        grossRecruitN: budgetRes.grossRecruitN,
        randomSeed,
        cupedR2,
        includesBehavioralDv,
      }),
    [
      preregTemplate,
      lang,
      preset,
      customModel,
      topology,
      structure,
      interactionPattern,
      cellN,
      budgetRes.grossRecruitN,
      randomSeed,
      cupedR2,
      includesBehavioralDv,
    ],
  );

  // SVG Power Curve paths
  const svgCurve = useMemo(() => {
    const mapX = (n: number) => 48 + ((Math.min(Math.max(n, 20), 360) - 20) / 340) * 395;
    const mapY = (p: number) => 195 - Math.min(Math.max(p, 0), 1) * 160;
    const buildPath = (getter: (pt: (typeof powerCurve)[number]) => number) =>
      powerCurve
        .map(
          (pt, idx) =>
            `${idx === 0 ? "M" : "L"} ${mapX(pt.cellN).toFixed(1)} ${mapY(getter(pt)).toFixed(1)}`,
        )
        .join(" ");

    return {
      mapX,
      mapY,
      pathMain: buildPath((p) => p.powerMain),
      pathCross: buildPath((p) => p.powerCrossover),
      pathAtten: buildPath((p) => p.powerAttenuation),
      y80: mapY(0.8),
      xCursor: mapX(cellN),
    };
  }, [powerCurve, cellN]);

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const handleDownloadFile = (filename: string, content: string, mime: string) => {
    const blob = new Blob([content], { type: `${mime};charset=utf-8` });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const applyRecommendedCellN = () => {
    const target =
      interactionPattern === "attenuation"
        ? powerRes.requiredCellNAttenuation
        : interactionPattern === "crossover"
          ? powerRes.requiredCellNCrossover
          : powerRes.requiredCellNMain;
    onChangeCellN(Math.min(360, Math.max(25, target)));
  };

  const describeCell = (code: string) => {
    const map: Record<string, string> = {
      A0: customModel.factorALow,
      A1: customModel.factorAHigh,
      A2: tx({ vi: "Nhánh Đối chứng Tích cực (Active Placebo)", en: "Active Placebo Control", zh: "积极安慰剂对照组" }),
      A0B0: `${customModel.factorALow} × ${customModel.factorBLow}`,
      A1B0: `${customModel.factorAHigh} × ${customModel.factorBLow}`,
      A0B1: `${customModel.factorALow} × ${customModel.factorBHigh}`,
      A1B1: `${customModel.factorAHigh} × ${customModel.factorBHigh}`,
      A0B2: `${customModel.factorALow} × ${tx({ vi: "Mức Trung tính B2", en: "Neutral Baseline B2", zh: "中性基准水平 B2" })}`,
      A1B2: `${customModel.factorAHigh} × ${tx({ vi: "Mức Trung tính B2", en: "Neutral Baseline B2", zh: "中性基准水平 B2" })}`,
    };
    return map[code] || code;
  };

  return (
    <div className="space-y-4">
      {/* SEGMENTED SUB-VIEW SWITCHER */}
      <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        {(
          [
            {
              id: "power",
              label: {
                vi: "1. Ma trận, Đường cong Power 16× & Kinh phí",
                en: "1. Matrix, 16× Power Curve & Budget",
                zh: "1. 因子矩阵、16 倍功效曲线与预算",
              },
            },
            {
              id: "random-prereg",
              label: {
                vi: "2. Phân bổ Seed .CSV & Tiền đăng ký (3 Chuẩn)",
                en: "2. Seeded Randomization .CSV & Preregistration",
                zh: "2. 随机分配表 .CSV 与三标准预注册",
              },
            },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveSubTab(tab.id)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              activeSubTab === tab.id
                ? "bg-white dark:bg-slate-800 text-teal-700 dark:text-teal-300 shadow-xs"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            {pickExpTri(lang, tab.label)}
          </button>
        ))}
      </div>

      {/* ROW 1: TOPOLOGY, POWER CURVE SVG (7 COLS) + VISUAL MATRIX / LATIN SQUARE / BUDGET (5 COLS) */}
      {activeSubTab === "power" && (
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Left 7 cols */}
        <div className="xl:col-span-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xs sm:text-sm font-bold flex items-center gap-2">
              <Calculator size={16} className="text-teal-600" />
              <span>
                {tx({
                  vi: "Kiến trúc Ma trận Thực nghiệm & Đường cong Lực Thống kê (Quy tắc 1× / 4× / 16×)",
                  en: "Factorial Topology Architect & Live Power Curve (1× / 4× / 16× Rule)",
                  zh: "实验因子拓扑架构与动态统计功效曲线（1× / 4× / 16× 法则）",
                })}
              </span>
            </h3>
            <GlossaryLink slug="attenuation-interaction-power-rule" compact />
          </div>

          {/* 1. Topology Selector */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {FACTORIAL_TOPOLOGIES.map((tp) => {
              const active = tp.id === topologyId;
              return (
                <button
                  key={tp.id}
                  type="button"
                  onClick={() => setTopologyId(tp.id)}
                  className={`text-left p-2.5 rounded-xl border transition cursor-pointer ${
                    active
                      ? "bg-teal-600 text-white border-teal-600 shadow-xs"
                      : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 hover:border-teal-400"
                  }`}
                >
                  <div className="text-xs font-bold leading-snug">
                    {pickExpTri(lang, tp.label)}
                  </div>
                  <div
                    className={`text-[10px] font-mono mt-0.5 ${
                      active ? "text-teal-100" : "text-slate-500"
                    }`}
                  >
                    {tp.cells} {tx({ vi: "ô điều kiện", en: "cells", zh: "个实验组" })}
                  </div>
                </button>
              );
            })}
          </div>

          {/* 2. Assignment Structure & Interaction Pattern */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <div className="text-[11px] font-bold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                <span>
                  {tx({ vi: "Cơ chế phân bổ mẫu:", en: "Assignment Structure:", zh: "受试者分配结构：" })}
                </span>
                <GlossaryLink slug="between-subjects-design" compact label="Between ↗" />
                <GlossaryLink slug="within-subjects-design" compact label="Within ↗" />
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {(
                  [
                    { id: "between", label: { vi: "Between-Subjects", en: "Between-Subjects", zh: "被试间 (Between)" } },
                    { id: "within", label: { vi: "Within (Latin Square)", en: "Within (Latin Square)", zh: "被试内 (拉丁方)" } },
                    { id: "mixed", label: { vi: "Mixed Pre-Post", en: "Mixed Pre-Post", zh: "混合前后测设计" } },
                    { id: "cluster-field", label: { vi: "Cluster / Audit RCT", en: "Cluster / Audit RCT", zh: "整群 / 现场审计" } },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChangeStructure(opt.id)}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                      structure === opt.id
                        ? "bg-indigo-600 text-white border-indigo-600"
                        : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800"
                    }`}
                  >
                    {pickExpTri(lang, opt.label)}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
                {tx({
                  vi: "Hình dạng tương tác mục tiêu:",
                  en: "Target Interaction Shape:",
                  zh: "目标交互效应形态：",
                })}
              </div>
              <div className="grid grid-cols-1 gap-1.5">
                {(
                  [
                    {
                      id: "attenuation",
                      label: {
                        vi: "Suy giảm một phần 50% (+d → +0.5d) — Quy tắc 16× (Gelman, 2018)",
                        en: "Partial 50% Attenuation (+d → +0.5d) — 16× Rule (Gelman, 2018)",
                        zh: "50% 部分衰减交互 (+d → +0.5d) —— 16 倍样本法则 (Gelman, 2018)",
                      },
                    },
                    {
                      id: "crossover",
                      label: {
                        vi: "Tắt hoàn toàn ở biên (+d → 0) — Quy tắc 4× Knockout (Simonsohn, 2014)",
                        en: "Complete Knockout (+d → 0) — 4× Rule (Simonsohn, 2014)",
                        zh: "完全归零交互 (+d → 0) —— 4 倍样本法则 (Simonsohn, 2014)",
                      },
                    },
                    {
                      id: "additive",
                      label: {
                        vi: "Hiệu ứng chính gộp / Đảo dấu đối xứng (±d) — Chuẩn 1×",
                        en: "Pooled Main Effect / Symmetric ±d Reversal — 1× Baseline",
                        zh: "合并主效应 / 对称 ±d 反向交叉 —— 1 倍基准",
                      },
                    },
                  ] as const
                ).map((pat) => (
                  <button
                    key={pat.id}
                    type="button"
                    onClick={() => onChangeInteractionPattern(pat.id)}
                    className={`text-left px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                      interactionPattern === pat.id
                        ? "bg-teal-600 text-white border-teal-600"
                        : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800"
                    }`}
                  >
                    {pickExpTri(lang, pat.label)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 3. Interactive Sliders */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs pt-1">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3 space-y-1">
              <div className="flex justify-between font-bold">
                <span>Cohen&apos;s d</span>
                <span className="font-mono text-teal-600">{effectSizeD.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0.2}
                max={0.9}
                step={0.05}
                value={effectSizeD}
                onChange={(e) => onChangeEffectSizeD(Number(e.target.value))}
                className="w-full accent-teal-600"
              />
            </div>

            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3 space-y-1">
              <div className="flex justify-between font-bold">
                <span>{tx({ vi: "Cỡ mẫu/ô (n)", en: "Cell Size (n)", zh: "每组样本 (n)" })}</span>
                <span className="font-mono text-teal-600">{cellN}</span>
              </div>
              <input
                type="range"
                min={20}
                max={360}
                step={5}
                value={cellN}
                onChange={(e) => onChangeCellN(Number(e.target.value))}
                className="w-full accent-teal-600"
              />
            </div>

            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3 space-y-1">
              <div className="flex justify-between font-bold">
                <span className="inline-flex items-center gap-1">
                  CUPED R² <GlossaryLink slug="cuped-variance-reduction-lin-estimator" compact />
                </span>
                <span className="font-mono text-teal-600">{(cupedR2 * 100).toFixed(0)}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={0.6}
                step={0.05}
                value={cupedR2}
                onChange={(e) => onChangeCupedR2(Number(e.target.value))}
                className="w-full accent-teal-600"
              />
            </div>
          </div>

          {/* Conditional Sliders for Within-Subjects or Cluster RCT */}
          {(structure === "within" || structure === "mixed") && (
            <div className="rounded-xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-900/70 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
              <span className="font-semibold text-indigo-800 dark:text-indigo-300">
                {tx({
                  vi: "Tương quan lặp lại trong cùng đối tượng (Within-subject rho):",
                  en: "Within-subject repeated-measures correlation (rho):",
                  zh: "被试内重复测量相关性 (rho)：",
                })}{" "}
                <strong className="font-mono">{withinCorr.toFixed(2)}</strong>
              </span>
              <input
                type="range"
                min={0.1}
                max={0.8}
                step={0.05}
                value={withinCorr}
                onChange={(e) => onChangeWithinCorr(Number(e.target.value))}
                className="w-48 accent-indigo-600"
              />
            </div>
          )}

          {structure === "cluster-field" && (
            <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-900/70 p-3 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs items-center">
              <div>
                <div className="flex justify-between font-semibold">
                  <span>{tx({ vi: "Cỡ cụm (m)", en: "Cluster size (m)", zh: "聚类规模 (m)" })}</span>
                  <span className="font-mono font-bold">{clusterSize}</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={30}
                  value={clusterSize}
                  onChange={(e) => setClusterSize(Number(e.target.value))}
                  className="w-full accent-amber-600"
                />
              </div>
              <div>
                <div className="flex justify-between font-semibold">
                  <span>ICC (ρ)</span>
                  <span className="font-mono font-bold">{clusterIcc.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={0.01}
                  max={0.3}
                  step={0.01}
                  value={clusterIcc}
                  onChange={(e) => setClusterIcc(Number(e.target.value))}
                  className="w-full accent-amber-600"
                />
              </div>
              <div className="text-center rounded-lg bg-white dark:bg-slate-900 border border-amber-300 dark:border-amber-800 px-2.5 py-1.5">
                <div className="text-[10px] font-mono text-amber-700 dark:text-amber-400">
                  Design Effect (DEFF)
                </div>
                <div className="text-sm font-black font-mono text-amber-800 dark:text-amber-300">
                  {powerRes.designEffectDeff.toFixed(2)}×
                </div>
              </div>
            </div>
          )}

          {/* 4. Live Interactive 3-Curve SVG Power Chart */}
          <div className="rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-3 font-bold">
                <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                  ● 1× Main / ±d: {Math.round(powerRes.achievedPowerMainEffect * 100)}%
                </span>
                <span className="inline-flex items-center gap-1 text-indigo-700 dark:text-indigo-400">
                  ● 4× Knockout: {Math.round(powerRes.achievedPowerCrossover * 100)}%
                </span>
                <span className="inline-flex items-center gap-1 text-rose-700 dark:text-rose-400">
                  ● 16× 50%-Atten: {Math.round(powerRes.achievedPowerAttenuation * 100)}%
                </span>
              </div>
              <button
                type="button"
                onClick={applyRecommendedCellN}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-[11px] font-bold cursor-pointer"
              >
                <Sparkles size={12} />
                <span>
                  {tx({
                    vi: "Tự chỉnh n đạt 80% Power",
                    en: "Auto-Set n for 80% Power",
                    zh: "一键匹配 80% 功效样本量",
                  })}
                </span>
              </button>
            </div>

            <svg viewBox="0 0 465 225" className="w-full h-auto">
              {/* Y Grid (0%, 20%, 50%, 80%, 100%) */}
              {[0.2, 0.5, 0.8, 1.0].map((pv) => {
                const y = svgCurve.mapY(pv);
                return (
                  <g key={pv}>
                    <line
                      x1={48}
                      y1={y}
                      x2={445}
                      y2={y}
                      stroke={pv === 0.8 ? "#0d9488" : "#cbd5e1"}
                      strokeWidth={pv === 0.8 ? 1.5 : 1}
                      strokeDasharray={pv === 0.8 ? "5 4" : "2 3"}
                      strokeOpacity={pv === 0.8 ? 0.9 : 0.45}
                    />
                    <text x={40} y={y + 4} fontSize={10} fill={pv === 0.8 ? "#0f766e" : "#64748b"} fontWeight={pv === 0.8 ? 700 : 400} textAnchor="end">
                      {Math.round(pv * 100)}%
                    </text>
                  </g>
                );
              })}

              {/* 3 Power Curves */}
              <path d={svgCurve.pathMain} fill="none" stroke="#10b981" strokeWidth={2.5} />
              <path d={svgCurve.pathCross} fill="none" stroke="#4f46e5" strokeWidth={2.5} />
              <path d={svgCurve.pathAtten} fill="none" stroke="#e11d48" strokeWidth={2.8} />

              {/* Current cellN Vertical Cursor */}
              <line
                x1={svgCurve.xCursor}
                y1={28}
                x2={svgCurve.xCursor}
                y2={198}
                stroke="#0f172a"
                strokeWidth={1.6}
                strokeDasharray="3 3"
              />
              <text
                x={svgCurve.xCursor}
                y={20}
                fontSize={10}
                fontWeight={700}
                fill="#0d9488"
                textAnchor="middle"
              >
                n = {cellN}/cell
              </text>

              {/* X-axis ticks */}
              {[40, 100, 160, 220, 280, 340].map((nv) => (
                <text
                  key={nv}
                  x={svgCurve.mapX(nv)}
                  y={214}
                  fontSize={10}
                  fill="#64748b"
                  textAnchor="middle"
                >
                  n={nv}
                </text>
              ))}
            </svg>
          </div>
        </div>

        {/* Right 5 cols: Visual Cell Matrix, Williams Latin Square & Fielding Budget */}
        <div className="xl:col-span-5 space-y-4">
          {/* Dynamic Cell Allocation Grid */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
                <Layers size={14} className="text-teal-600" />
                <span>
                  {tx({
                    vi: `Ma trận Phân ô ${topology.id} (${topology.cells} điều kiện)`,
                    en: `${topology.id} Cell Allocation Matrix (${topology.cells} Arms)`,
                    zh: `${topology.id} 实验分组矩阵（${topology.cells} 个处理条件）`,
                  })}
                </span>
              </h4>
              <GlossaryLink slug="factorial-design" compact />
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              {topology.cellCodes.map((code) => (
                <div
                  key={code}
                  className="rounded-xl border border-teal-200 dark:border-teal-900/70 bg-teal-50/40 dark:bg-teal-950/20 p-2.5 space-y-0.5"
                >
                  <div className="flex items-center justify-between font-mono text-[11px] font-bold text-teal-700 dark:text-teal-300">
                    <span>[{code}]</span>
                    <span>n = {cellN}</span>
                  </div>
                  <div className="text-[11px] font-semibold text-slate-800 dark:text-slate-100 leading-snug">
                    {describeCell(code)}
                  </div>
                </div>
              ))}
            </div>

            {/* Williams Balanced Latin Square Table when Within-Subjects is selected */}
            {structure === "within" && (
              <div className="rounded-xl bg-indigo-50/60 dark:bg-indigo-950/25 border border-indigo-200 dark:border-indigo-900/70 p-3 space-y-2">
                <div className="flex items-center justify-between text-[11px] font-bold text-indigo-800 dark:text-indigo-300">
                  <span>
                    {tx({
                      vi: "Ma trận Đối trọng Hình vuông Latinh Williams (1949):",
                      en: "Williams (1949) Balanced Latin Square Sequences:",
                      zh: "Williams (1949) 平衡拉丁方呈现顺序矩阵：",
                    })}
                  </span>
                  <GlossaryLink slug="counterbalancing-latin-square" compact />
                </div>
                <div className="space-y-1 font-mono text-[10px] text-slate-700 dark:text-slate-300">
                  {latinSquare.map((seq, i) => (
                    <div key={i} className="flex items-center gap-1.5">
                      <span className="font-bold text-indigo-600 w-10">Seq {i + 1}:</span>
                      <span>{seq.join("  →  ")}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Fielding Recruitment & Grant Budget Estimator */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
              <Coins size={14} className="text-amber-600" />
              <span>
                {tx({
                  vi: "Dự toán Tuyển mộ Gộp & Kinh phí Thực địa (Prolific / Khảo sát VN)",
                  en: "Gross Recruitment Buffer & Fielding Grant Budget Estimator",
                  zh: "毛招募缓冲规模与实验经费预算估算器",
                })}
              </span>
            </h4>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="space-y-1">
                <div className="flex justify-between font-semibold">
                  <span>{tx({ vi: "Dự phòng loại IMC/Bỏ cuộc", en: "IMC/Attrition Buffer", zh: "筛查与流失缓冲" })}</span>
                  <span className="font-mono font-bold text-amber-600">+{attritionBufferPct}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={35}
                  step={5}
                  value={attritionBufferPct}
                  onChange={(e) => setAttritionBufferPct(Number(e.target.value))}
                  className="w-full accent-amber-600"
                />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-semibold">
                  <span>{tx({ vi: "Thù lao / đáp viên (USD)", en: "Pay / Participant ($)", zh: "人均报酬 (USD)" })}</span>
                  <span className="font-mono font-bold text-amber-600">${costPerParticipantUsd.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={0.5}
                  max={8}
                  step={0.1}
                  value={costPerParticipantUsd}
                  onChange={(e) => setCostPerParticipantUsd(Number(e.target.value))}
                  className="w-full accent-amber-600"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-2.5">
                <div className="text-[10px] text-slate-500">
                  {tx({ vi: "Mẫu phân tích", en: "Analytic N", zh: "有效样本 N" })}
                </div>
                <div className="text-sm font-black font-mono text-teal-600">
                  {budgetRes.analyticTotalN}
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-2.5">
                <div className="text-[10px] text-slate-500">
                  {tx({ vi: "Cần tuyển gộp", en: "Gross Recruit", zh: "需毛招募人数" })}
                </div>
                <div className="text-sm font-black font-mono text-indigo-600">
                  {budgetRes.grossRecruitN}
                </div>
              </div>
              <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 p-2.5">
                <div className="text-[10px] text-amber-700 dark:text-amber-400">
                  {tx({ vi: "Kinh phí dự kiến", en: "Est. Budget", zh: "预估经费" })}
                </div>
                <div className="text-sm font-black font-mono text-amber-800 dark:text-amber-300">
                  ${budgetRes.estimatedCostUsd.toFixed(0)}
                </div>
                <div className="text-[9px] font-mono text-slate-500">
                  ~{(budgetRes.estimatedCostVnd / 1_000_000).toFixed(1)}tr VND
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* ROW 2: SEEDED BLOCK RANDOMIZATION GENERATOR (.CSV) (6 COLS) + 3-STANDARD PREREGISTRATION STUDIO (6 COLS) */}
      {activeSubTab === "random-prereg" && (
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Left 6 cols: Seeded Block Randomization */}
        <div className="xl:col-span-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-xs sm:text-sm font-bold flex items-center gap-1.5">
              <Table2 size={15} className="text-teal-600" />
              <span>
                {tx({
                  vi: "Bộ Sinh Danh sách Phân bổ Ngẫu nhiên Theo Khối (Permuted-Block Seeded .CSV)",
                  en: "Reproducible Seeded Block Randomization Schedule Generator (.CSV)",
                  zh: "可复现区组随机分配表生成器（含随机种子与 .CSV 导出）",
                })}
              </span>
            </h4>
            <button
              type="button"
              onClick={() =>
                handleDownloadFile(
                  `randomization-seed-${randomSeed}-${topology.id}.csv`,
                  scheduleRes.csvContent,
                  "text/csv",
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold cursor-pointer"
            >
              <Download size={13} />
              <span>
                {tx({ vi: "Tải bảng .CSV", en: "Export .CSV", zh: "导出分配表 .CSV" })}
              </span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-slate-600 dark:text-slate-300">
                Seed:
              </span>
              <input
                type="number"
                value={randomSeed}
                onChange={(e) => setRandomSeed(Number(e.target.value) || 20261229)}
                className="w-28 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 py-1 font-mono font-bold"
              />
              <button
                type="button"
                onClick={() =>
                  setRandomSeed(Math.floor(10000000 + Math.random() * 89999999))
                }
                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-teal-400 cursor-pointer"
                title={tx({ vi: "Sinh mã seed mới", en: "Generate new seed", zh: "生成新随机种子" })}
              >
                <RefreshCw size={12} />
              </button>
            </div>

            <label className="inline-flex items-center gap-1.5 cursor-pointer font-semibold">
              <input
                type="checkbox"
                checked={stratifiedBlocks}
                onChange={(e) => setStratifiedBlocks(e.target.checked)}
                className="accent-teal-600"
              />
              <span>
                {tx({
                  vi: "Phân tầng theo biến nền (Stratified Block)",
                  en: "Stratified Permuted Blocks",
                  zh: "按基线特征分层区组随机化",
                })}
              </span>
            </label>
          </div>

          {/* Arm balance summary chips */}
          <div className="flex flex-wrap gap-1.5 text-[11px] font-mono">
            {Object.entries(scheduleRes.cellCounts).map(([code, cnt]) => (
              <span
                key={code}
                className="px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 font-bold"
              >
                {code}: {cnt}
              </span>
            ))}
          </div>

          {/* Preview first 8 rows */}
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-[11px] font-mono border-collapse">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-950 text-left text-slate-500">
                  <th className="py-1.5 px-2.5">ID</th>
                  <th className="py-1.5 px-2.5">Stratum</th>
                  <th className="py-1.5 px-2.5">Block</th>
                  <th className="py-1.5 px-2.5">Assigned</th>
                  {structure === "within" && <th className="py-1.5 px-2.5">Order</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                {scheduleRes.rows.slice(0, 8).map((r) => (
                  <tr key={r.participantId}>
                    <td className="py-1.5 px-2.5 font-bold">{r.participantId}</td>
                    <td className="py-1.5 px-2.5 text-slate-500">{r.stratum}</td>
                    <td className="py-1.5 px-2.5">#{r.blockNumber}</td>
                    <td className="py-1.5 px-2.5 font-bold text-teal-700 dark:text-teal-300">
                      {r.assignedCell}
                    </td>
                    {structure === "within" && (
                      <td className="py-1.5 px-2.5 text-slate-600 dark:text-slate-400">
                        {r.sequenceOrder}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-slate-500">
            {tx({
              vi: `Hiển thị 8/${scheduleRes.rows.length} dòng đầu tiên. Lưu mã Seed (${randomSeed}) vào hồ sơ Tiền đăng ký để chứng minh phân bổ hoàn toàn minh bạch và tái lập được 100%.`,
              en: `Showing first 8 of ${scheduleRes.rows.length} participants. Archive Seed (${randomSeed}) in your preregistration so allocation is 100% reproducible.`,
              zh: `当前预览前 8 / ${scheduleRes.rows.length} 名受试者。将随机种子（${randomSeed}）写入预注册文档即可保证分组 100% 可复现。`,
            })}
          </p>
        </div>

        {/* Right 6 cols: 3-Standard Preregistration Protocol Studio */}
        <div className="xl:col-span-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <FileText size={15} className="text-indigo-600" />
              <h4 className="text-xs sm:text-sm font-bold">
                {tx({
                  vi: "Xưởng Hồ sơ Tiền đăng ký Quốc tế (3 Chuẩn Q1)",
                  en: "International Preregistration Protocol Studio (3 Standards)",
                  zh: "国际标准实验预注册工坊（三大顶刊模板一键切换）",
                })}
              </h4>
              <GlossaryLink slug="preregistration" compact />
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleCopy("prereg", preregText)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-teal-600 text-white text-xs font-bold cursor-pointer"
              >
                {copiedKey === "prereg" ? <Check size={12} /> : <Copy size={12} />}
                <span>
                  {copiedKey === "prereg"
                    ? tx({ vi: "Đã chép", en: "Copied", zh: "已复制" })
                    : tx({ vi: "Sao chép", en: "Copy", zh: "复制" })}
                </span>
              </button>
              <button
                type="button"
                onClick={() =>
                  handleDownloadFile(
                    `prereg-${preregTemplate}-${preset.id}.md`,
                    preregText,
                    "text/markdown",
                  )
                }
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-bold cursor-pointer"
              >
                <Download size={12} />
                <span>.MD</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                {
                  id: "aspredicted",
                  label: "AsPredicted.org (8-Item · JCR/JMR/OBHDP)",
                },
                {
                  id: "osf",
                  label: "OSF Comprehensive (Psych/Edu/Comm)",
                },
                {
                  id: "aea-egap",
                  label: "AEA / EGAP PAP (Econ/Public Admin)",
                },
              ] as const
            ).map((tpl) => (
              <button
                key={tpl.id}
                type="button"
                onClick={() => setPreregTemplate(tpl.id)}
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border cursor-pointer transition ${
                  preregTemplate === tpl.id
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800"
                }`}
              >
                {tpl.label}
              </button>
            ))}
          </div>

          <pre className="text-[11px] whitespace-pre-wrap font-mono bg-slate-50 dark:bg-slate-950 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 max-h-72 overflow-y-auto text-slate-700 dark:text-slate-300 leading-relaxed">
            {preregText}
          </pre>
        </div>
      </div>
      )}
    </div>
  );
}

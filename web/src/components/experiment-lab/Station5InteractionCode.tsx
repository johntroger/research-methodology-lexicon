"use client";

import React, { useState, useMemo } from "react";
import {
  BarChart3,
  Copy,
  Check,
  Download,
  FileCode2,
  GitBranch,
  LineChart,
} from "lucide-react";
import GlossaryLink from "@/components/GlossaryLink";
import { useLanguage } from "@/lib/i18n";
import {
  pickExpTri,
  type SocialExperimentPreset,
} from "@/lib/social-experiment-presets";
import type { CustomCausalModel } from "@/lib/causal-arc-engine";
import {
  formatPValue,
  type FactorialAnalysisResult,
} from "@/lib/social-experiment-engine";
import {
  buildApaAnovaMarkdownTable,
  buildInteractionPlotSvg,
  computeMediationSensitivity,
} from "@/lib/interaction-code-engine";

interface Station5InteractionCodeProps {
  preset: SocialExperimentPreset;
  customModel: CustomCausalModel;
  cellMeans: { A0B0: number; A1B0: number; A0B1: number; A1B1: number; sd: number };
  onChangeCellMeans: (next: {
    A0B0: number;
    A1B0: number;
    A0B1: number;
    A1B1: number;
    sd: number;
  }) => void;
  analysisRes: FactorialAnalysisResult;
  codeLang: "r" | "spss" | "stata" | "python";
  onChangeCodeLang: (cl: "r" | "spss" | "stata" | "python") => void;
  statCode: string;
}

export default function Station5InteractionCode({
  preset,
  customModel,
  cellMeans,
  onChangeCellMeans,
  analysisRes,
  codeLang,
  onChangeCodeLang,
  statCode,
}: Station5InteractionCodeProps) {
  const { lang, tx } = useLanguage();
  const [activeSubTab, setActiveSubTab] = useState<"plots" | "table-code">(
    "plots",
  );
  const [plotMode, setPlotMode] = useState<"line" | "bar">("line");
  const [sensitivityRho, setSensitivityRho] = useState<number>(0.25);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const interactionSvg = useMemo(
    () =>
      buildInteractionPlotSvg({
        mode: plotMode,
        mA0B0: cellMeans.A0B0,
        mA1B0: cellMeans.A1B0,
        mA0B1: cellMeans.A0B1,
        mA1B1: cellMeans.A1B1,
        ciHalfWidth: analysisRes.cellCiHalfWidth,
        labelALow: customModel.factorALow,
        labelAHigh: customModel.factorAHigh,
        labelBLow: customModel.factorBLow,
        labelBHigh: customModel.factorBHigh,
      }),
    [plotMode, cellMeans, analysisRes.cellCiHalfWidth, customModel],
  );

  const mediationSens = useMemo(
    () =>
      computeMediationSensitivity({
        simpleEffectB0: analysisRes.simpleA_at_B0.diff,
        sd: cellMeans.sd,
        rho: sensitivityRho,
      }),
    [analysisRes.simpleA_at_B0.diff, cellMeans.sd, sensitivityRho],
  );

  const apaTableMd = useMemo(
    () => buildApaAnovaMarkdownTable(analysisRes, lang),
    [analysisRes, lang],
  );

  const plotJn = useMemo(() => {
    const pts = analysisRes.floodlightPoints;
    const allVals = pts.flatMap((p) => [p.ciLow, p.ciHigh, 0]);
    const minV = Math.min(...allVals, -1.5);
    const maxV = Math.max(...allVals, 2.5);
    const span = Math.max(maxV - minV, 1);
    const mapX = (w: number) => 55 + ((w - 1) / 6) * 320;
    const mapY = (v: number) => 215 - ((v - minV) / span) * 170;

    const linePath = pts
      .map(
        (p, i) =>
          `${i === 0 ? "M" : "L"} ${mapX(p.w).toFixed(1)} ${mapY(p.effect).toFixed(1)}`,
      )
      .join(" ");
    const upper = pts
      .map(
        (p, i) =>
          `${i === 0 ? "M" : "L"} ${mapX(p.w).toFixed(1)} ${mapY(p.ciHigh).toFixed(1)}`,
      )
      .join(" ");
    const lower = [...pts]
      .reverse()
      .map((p) => `L ${mapX(p.w).toFixed(1)} ${mapY(p.ciLow).toFixed(1)}`)
      .join(" ");
    return { mapX, mapY, linePath, bandPath: `${upper} ${lower} Z`, yZero: mapY(0) };
  }, [analysisRes.floodlightPoints]);

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const handleDownload = (filename: string, content: string, mime = "text/plain") => {
    const blob = new Blob([content], { type: `${mime};charset=utf-8` });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const codeExt =
    codeLang === "r" ? "R" : codeLang === "spss" ? "sps" : codeLang === "stata" ? "do" : "py";

  return (
    <div className="space-y-4">
      {/* TOP CONTROLLER: 4-CELL MEANS & 5 ARCHETYPES */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BarChart3 size={16} className="text-teal-600" />
            <h3 className="text-xs sm:text-sm font-bold">
              {tx({
                vi: "Bảng Điều khiển Trung bình 4 Ô Điều kiện (1–7) & Hình học Tương tác",
                en: "Interactive 4-Cell Means Controller (1–7) & Interaction Geometry",
                zh: "四实验组均值调节器（1–7 量表）与交互效应几何形态",
              })}
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => onChangeCellMeans(preset.defaultCellMeans)}
              className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 cursor-pointer"
            >
              {tx({ vi: "Mẫu gốc", en: "Preset", zh: "默认样本" })}
            </button>
            <button
              type="button"
              onClick={() =>
                onChangeCellMeans({ A0B0: 3.6, A1B0: 5.5, A0B1: 5.4, A1B1: 3.5, sd: 1.25 })
              }
              className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-100 dark:bg-slate-800 cursor-pointer"
            >
              {tx({ vi: "Đảo chiều chữ X", en: "Cross-over (X)", zh: "交叉反转 (X)" })}
            </button>
            <button
              type="button"
              onClick={() =>
                onChangeCellMeans({ A0B0: 3.5, A1B0: 5.3, A0B1: 2.8, A1B1: 2.85, sd: 1.25 })
              }
              className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-100 dark:bg-slate-800 cursor-pointer"
            >
              {tx({ vi: "Tắt ở biên (Knockout)", en: "Knockout", zh: "边界归零" })}
            </button>
            <button
              type="button"
              onClick={() =>
                onChangeCellMeans({ A0B0: 2.8, A1B0: 3.6, A0B1: 3.5, A1B1: 5.9, sd: 1.2 })
              }
              className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-100 dark:bg-slate-800 cursor-pointer"
            >
              {tx({ vi: "Khuếch đại Đồng hướng", en: "Synergy", zh: "同向协同放大" })}
            </button>
            <button
              type="button"
              onClick={() =>
                onChangeCellMeans({ A0B0: 3.2, A1B0: 4.8, A0B1: 4.1, A1B1: 5.7, sd: 1.25 })
              }
              className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-100 dark:bg-slate-800 cursor-pointer"
            >
              {tx({ vi: "Song song (Không tương tác)", en: "Parallel", zh: "平行无交互" })}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
          {(["A0B0", "A1B0", "A0B1", "A1B1"] as const).map((k) => (
            <div
              key={k}
              className="rounded-xl border border-slate-200 dark:border-slate-800 p-2.5 space-y-1"
            >
              <div className="flex justify-between font-bold">
                <span>{k}</span>
                <span className="font-mono text-teal-600">{cellMeans[k].toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={1.2}
                max={6.8}
                step={0.05}
                value={cellMeans[k]}
                onChange={(e) =>
                  onChangeCellMeans({ ...cellMeans, [k]: Number(e.target.value) })
                }
                className="w-full accent-teal-600"
              />
            </div>
          ))}

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-2.5 space-y-1">
            <div className="flex justify-between font-bold">
              <span>Pooled SD</span>
              <span className="font-mono text-indigo-600">{cellMeans.sd.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={0.6}
              max={2.2}
              step={0.05}
              value={cellMeans.sd}
              onChange={(e) =>
                onChangeCellMeans({ ...cellMeans, sd: Number(e.target.value) })
              }
              className="w-full accent-indigo-600"
            />
          </div>
        </div>

        <div className="text-xs font-semibold text-teal-800 dark:text-teal-300 bg-teal-50/70 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-900 rounded-xl px-3.5 py-2">
          {tx({ vi: "Chẩn đoán hình học:", en: "Detected Pattern:", zh: "当前交互形态：" })}{" "}
          <strong>{pickExpTri(lang, analysisRes.interactionShape)}</strong>
        </div>
      </div>

      {/* SEGMENTED SUB-VIEW SWITCHER */}
      <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        {(
          [
            {
              id: "plots",
              label: {
                vi: "1. Đồ thị 2×2, Floodlight JN & Độ nhạy Imai ρ",
                en: "1. 2×2 Plot, Floodlight JN & Imai ρ Sensitivity",
                zh: "1. 2×2 交互图、泛光灯与 Imai 敏感性",
              },
            },
            {
              id: "table-code",
              label: {
                vi: "2. Bảng APA 7th & Code R / SPSS / Stata / Python",
                en: "2. APA 7th Table & R / SPSS / Stata / Python Code",
                zh: "2. APA 第 7 版表格与四语言统计代码",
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

      {/* ROW 2: TRIPLE VISUAL ANALYTICS (2x2 LINE/BAR SVG + FLOODLIGHT JN + IMAI MEDIATION RHO) */}
      {activeSubTab === "plots" && (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* 2x2 Line/Bar SVG */}
        <div className="lg:col-span-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <div className="flex items-center gap-1.5">
              <h4 className="text-xs font-bold uppercase tracking-wider">
                {tx({ vi: "1. Đồ thị 2×2 (95% CI)", en: "1. 2×2 Plot (95% CI)", zh: "1. 2×2 交互图" })}
              </h4>
              <GlossaryLink slug="spotlight-analysis" compact />
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setPlotMode("line")}
                className={`p-1.5 rounded-lg border cursor-pointer ${
                  plotMode === "line" ? "bg-teal-600 text-white border-teal-600" : "border-slate-200 dark:border-slate-700"
                }`}
                title="Line Plot"
              >
                <LineChart size={12} />
              </button>
              <button
                type="button"
                onClick={() => setPlotMode("bar")}
                className={`p-1.5 rounded-lg border cursor-pointer ${
                  plotMode === "bar" ? "bg-teal-600 text-white border-teal-600" : "border-slate-200 dark:border-slate-700"
                }`}
                title="Grouped Bar Plot"
              >
                <BarChart3 size={12} />
              </button>
              <button
                type="button"
                onClick={() =>
                  handleDownload(
                    `interaction-2x2-${plotMode}-${preset.id}.svg`,
                    interactionSvg,
                    "image/svg+xml",
                  )
                }
                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-teal-400 cursor-pointer"
                title={tx({ vi: "Tải .SVG", en: "Download .SVG", zh: "下载 .SVG" })}
              >
                <Download size={12} />
              </button>
            </div>
          </div>

          <div
            className="w-full overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800"
            dangerouslySetInnerHTML={{ __html: interactionSvg }}
          />
        </div>

        {/* Floodlight JN SVG */}
        <div className="lg:col-span-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-1.5">
            <h4 className="text-xs font-bold uppercase tracking-wider">
              {tx({ vi: "2. Floodlight (Johnson-Neyman)", en: "2. Floodlight (Johnson-Neyman)", zh: "2. Johnson-Neyman 泛光灯" })}
            </h4>
            <GlossaryLink slug="johnson-neyman-technique" compact />
          </div>

          <svg viewBox="0 0 420 260" className="w-full h-auto bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800">
            <line
              x1={55}
              y1={plotJn.yZero}
              x2={375}
              y2={plotJn.yZero}
              stroke="#ef4444"
              strokeWidth={1.5}
              strokeDasharray="4 4"
            />
            <text x={45} y={plotJn.yZero + 4} fontSize={10} fill="#ef4444" textAnchor="end">
              0.0
            </text>
            <path d={plotJn.bandPath} fill="#14b8a6" fillOpacity={0.22} />
            <path d={plotJn.linePath} fill="none" stroke="#0d9488" strokeWidth={2.8} />
            {analysisRes.johnsonNeymanPoints.map((jnW, idx) => (
              <g key={`${jnW}-${idx}`}>
                <line
                  x1={plotJn.mapX(jnW)}
                  y1={35}
                  x2={plotJn.mapX(jnW)}
                  y2={220}
                  stroke="#d97706"
                  strokeWidth={2}
                  strokeDasharray="5 3"
                />
                <text
                  x={plotJn.mapX(jnW)}
                  y={idx === 0 ? 24 : 36}
                  fontSize={10}
                  fontWeight={700}
                  fill="#b45309"
                  textAnchor="middle"
                >
                  {analysisRes.johnsonNeymanPoints.length > 1
                    ? `JN W${idx + 1}*=${jnW}`
                    : `JN W* = ${jnW}`}
                </text>
              </g>
            ))}
            {[1, 2, 3, 4, 5, 6, 7].map((w) => (
              <text
                key={w}
                x={plotJn.mapX(w)}
                y={240}
                fontSize={10}
                fill="#475569"
                textAnchor="middle"
              >
                W={w}
              </text>
            ))}
          </svg>
          <p className="text-[11px] text-slate-500">
            W = {pickExpTri(lang, preset.continuousModeratorName)}
          </p>
        </div>

        {/* Imai et al. (2010) Causal Mediation Sensitivity rho */}
        <div className="lg:col-span-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 flex flex-col justify-between gap-3">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-1.5">
              <h4 className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                <GitBranch size={13} className="text-indigo-600" />
                <span>
                  {tx({
                    vi: "3. Độ nhạy Trung gian (Imai rho)",
                    en: "3. Mediation Sensitivity (Imai rho)",
                    zh: "3. 中介敏感性检验 (Imai rho)",
                  })}
                </span>
              </h4>
              <GlossaryLink slug="moderation-of-process-causal-chain" compact />
            </div>
            <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
              {tx({
                vi: "Kiểm định Imai, Keele & Tingley (2010): Nếu có biến nhiễu bỏ sót tương quan mức rho giữa sai số M và Y, hiệu ứng trung gian ACME còn trụ vững không?",
                en: "Imai et al. (2010): How strongly must an unobserved confounder correlate (rho) between M and Y residuals before the indirect ACME collapses to zero?",
                zh: "Imai 等（2010）检验：若遗漏混杂因素导致 M 与 Y 残差相关度达到 rho，间接效应 ACME 是否会归零失效？",
              })}
            </p>

            <div className="space-y-1 text-xs">
              <div className="flex justify-between font-bold">
                <span>Unobserved Confounding ρ</span>
                <span className="font-mono text-indigo-600">{sensitivityRho.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0}
                max={0.8}
                step={0.05}
                value={sensitivityRho}
                onChange={(e) => setSensitivityRho(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>

            <div className="grid grid-cols-2 gap-2 text-center text-xs">
              <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-2.5">
                <div className="text-[10px] text-slate-500">ACME(ρ = {sensitivityRho.toFixed(2)})</div>
                <div
                  className={`text-base font-black font-mono ${
                    mediationSens.acmeAtRho > 0 ? "text-teal-600" : "text-rose-600"
                  }`}
                >
                  {mediationSens.acmeAtRho.toFixed(2)}
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-2.5">
                <div className="text-[10px] text-slate-500">Breakdown ρ* (ACME=0)</div>
                <div
                  className={`text-base font-black font-mono ${
                    mediationSens.isRobust ? "text-emerald-600" : "text-amber-600"
                  }`}
                >
                  ρ* = {mediationSens.breakdownRhoStar.toFixed(2)}
                </div>
              </div>
            </div>
          </div>

          <div
            className={`rounded-xl p-2.5 text-[11px] border ${
              mediationSens.isRobust
                ? "bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900 text-emerald-900 dark:text-emerald-200"
                : "bg-amber-50/70 dark:bg-amber-950/30 border-amber-200 dark:border-amber-900 text-amber-900 dark:text-amber-200"
            }`}
          >
            {mediationSens.isRobust
              ? tx({
                  vi: `Vững chắc (ρ* >= 0.35): Biến bỏ sót phải tương quan rất mạnh mới đảo ngược được cơ chế ${customModel.mediatorName}.`,
                  en: `Robust (rho* >= 0.35): An unobserved confounder would need substantial residual correlation to nullify ${customModel.mediatorName}.`,
                  zh: `较为稳健（ρ* >= 0.35）：遗漏混杂因素需具备较强残差相关性才会推翻 ${customModel.mediatorName} 中介效应。`,
                })
              : tx({
                  vi: "Nhạy cảm (ρ* < 0.35): Chỉ dựa vào PROCESS Model 4 dễ bị Reviewer 2 bác bỏ — hãy bổ sung Moderation-of-Process ở Study tiếp theo!",
                  en: "Fragile (rho* < 0.35): Statistical mediation alone is vulnerable; pair it with an experimental Moderation-of-Process study!",
                  zh: "较为敏感（ρ* < 0.35）：仅依赖统计中介易被审稿人质疑，强烈建议在下一研究补充过程调节实验！",
                })}
          </div>
        </div>
      </div>
      )}

      {/* ROW 3: APA 7 ANOVA TABLE (6 COLS) + 4-LANGUAGE CODE STUDIO WITH DOWNLOAD (6 COLS) */}
      {activeSubTab === "table-code" && (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3 overflow-x-auto">
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
              {tx({
                vi: `Bảng Kiểm định Chuẩn APA 7th (N = ${analysisRes.totalN})`,
                en: `APA 7th ANOVA & Simple-Effects Table (N = ${analysisRes.totalN})`,
                zh: `APA 第 7 版方差分析与简单效应表 (N = ${analysisRes.totalN})`,
              })}
            </h4>
            <button
              type="button"
              onClick={() => handleCopy("apatable", apaTableMd)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-teal-600 text-white text-[11px] font-bold cursor-pointer"
            >
              {copiedKey === "apatable" ? <Check size={12} /> : <Copy size={12} />}
              <span>{copiedKey === "apatable" ? "Copied" : "Copy APA .MD"}</span>
            </button>
          </div>

          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-left text-slate-500">
                <th className="py-2 pr-2">{tx({ vi: "Nguồn / Đối chiếu", en: "Source / Contrast", zh: "变异来源 / 对比" })}</th>
                <th className="py-2 px-2 font-mono">Stat</th>
                <th className="py-2 px-2 font-mono">p</th>
                <th className="py-2 pl-2 font-mono">Effect Size</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
              <tr>
                <td className="py-2 pr-2 font-semibold">Main Effect A</td>
                <td className="py-2 px-2 font-mono">F = {analysisRes.fA.toFixed(2)}</td>
                <td className="py-2 px-2 font-mono">{formatPValue(analysisRes.pA)}</td>
                <td className="py-2 pl-2 font-mono">ηp² = {analysisRes.eta2A.toFixed(3)}</td>
              </tr>
              <tr>
                <td className="py-2 pr-2 font-semibold">Main Effect B</td>
                <td className="py-2 px-2 font-mono">F = {analysisRes.fB.toFixed(2)}</td>
                <td className="py-2 px-2 font-mono">{formatPValue(analysisRes.pB)}</td>
                <td className="py-2 pl-2 font-mono">ηp² = {analysisRes.eta2B.toFixed(3)}</td>
              </tr>
              <tr className="bg-teal-50/50 dark:bg-teal-950/25 font-bold">
                <td className="py-2 pr-2 text-teal-800 dark:text-teal-300">Interaction A × B</td>
                <td className="py-2 px-2 font-mono">F = {analysisRes.fInteraction.toFixed(2)}</td>
                <td className="py-2 px-2 font-mono">{formatPValue(analysisRes.pInteraction)}</td>
                <td className="py-2 pl-2 font-mono">ηp² = {analysisRes.eta2Interaction.toFixed(3)}</td>
              </tr>
              <tr>
                <td className="py-2 pr-2">Simple A at B0</td>
                <td className="py-2 px-2 font-mono">t = {analysisRes.simpleA_at_B0.t.toFixed(2)}</td>
                <td className="py-2 px-2 font-mono">{formatPValue(analysisRes.simpleA_at_B0.p)}</td>
                <td className="py-2 pl-2 font-mono">d = {analysisRes.simpleA_at_B0.cohensD.toFixed(2)}</td>
              </tr>
              <tr>
                <td className="py-2 pr-2">Simple A at B1</td>
                <td className="py-2 px-2 font-mono">t = {analysisRes.simpleA_at_B1.t.toFixed(2)}</td>
                <td className="py-2 px-2 font-mono">{formatPValue(analysisRes.simpleA_at_B1.p)}</td>
                <td className="py-2 pl-2 font-mono">d = {analysisRes.simpleA_at_B1.cohensD.toFixed(2)}</td>
              </tr>
              <tr>
                <td className="py-2 pr-2 text-slate-600 dark:text-slate-300">
                  A-Priori Contrast [{analysisRes.plannedContrastWeights.join(",")}]
                </td>
                <td className="py-2 px-2 font-mono">F(1,{analysisRes.dfError}) = {analysisRes.plannedContrastF.toFixed(2)}</td>
                <td className="py-2 px-2 font-mono">{formatPValue(analysisRes.plannedContrastP)}</td>
                <td className="py-2 pl-2 font-mono">Guggenmos (2018)</td>
              </tr>
              <tr>
                <td className="py-2 pr-2 text-slate-500">
                  Contrast Residual (Unexplained)
                </td>
                <td className="py-2 px-2 font-mono">F(2,{analysisRes.dfError}) = {analysisRes.plannedContrastResidualF.toFixed(2)}</td>
                <td className="py-2 px-2 font-mono">{formatPValue(analysisRes.plannedContrastResidualP)}</td>
                <td className="py-2 pl-2 font-mono">q² = {(analysisRes.contrastUnexplainedQ2 * 100).toFixed(1)}%</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="lg:col-span-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <FileCode2 size={15} className="text-teal-600" />
              <div className="flex gap-1">
                {(["r", "spss", "stata", "python"] as const).map((cl) => (
                  <button
                    key={cl}
                    type="button"
                    onClick={() => onChangeCodeLang(cl)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold uppercase cursor-pointer ${
                      codeLang === cl
                        ? "bg-teal-600 text-white"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                    }`}
                  >
                    {cl === "spss" ? "SPSS + PROCESS" : cl}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleCopy("statcode", statCode)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[11px] font-bold cursor-pointer"
              >
                {copiedKey === "statcode" ? <Check size={12} /> : <Copy size={12} />}
                <span>{copiedKey === "statcode" ? "Copied" : "Copy"}</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  handleDownload(`experiment-analysis-${preset.id}.${codeExt}`, statCode)
                }
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 text-[11px] font-bold cursor-pointer"
              >
                <Download size={12} />
                <span>.{codeExt}</span>
              </button>
            </div>
          </div>

          <pre className="text-[11px] font-mono bg-slate-950 text-emerald-300 p-3.5 rounded-xl overflow-x-auto max-h-[55vh]">
            {statCode}
          </pre>
        </div>
      </div>
      )}
    </div>
  );
}

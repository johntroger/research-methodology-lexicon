"use client";

import React, { useMemo, useState } from "react";
import {
  GitBranch,
  CheckCircle2,
  AlertTriangle,
  Ban,
  Copy,
  Check,
} from "lucide-react";
import {
  DAG_PRESETS,
  analyzeCausalDag,
} from "@/lib/research-methods-algorithms";

interface CausalDagLabViewProps {
  languageMode: "vi" | "en";
  onSaveFormula?: (formula: string) => void;
}

export default function CausalDagLabView({
  languageMode,
  onSaveFormula,
}: CausalDagLabViewProps) {
  const isEn = languageMode === "en";
  const [presetId, setPresetId] = useState(DAG_PRESETS[0].id);
  const activePreset =
    DAG_PRESETS.find((p) => p.id === presetId) ?? DAG_PRESETS[0];

  const [controlledIds, setControlledIds] = useState<string[]>(
    activePreset.defaultControlled
  );
  const [copied, setCopied] = useState(false);

  const handleSelectPreset = (id: string) => {
    const found = DAG_PRESETS.find((p) => p.id === id) ?? DAG_PRESETS[0];
    setPresetId(found.id);
    setControlledIds(found.defaultControlled);
  };

  const toggleControl = (nodeId: string) => {
    if (nodeId === "X" || nodeId === "Y") return;
    setControlledIds((prev) =>
      prev.includes(nodeId) ? prev.filter((x) => x !== nodeId) : [...prev, nodeId]
    );
  };

  const analysis = useMemo(
    () => analyzeCausalDag(activePreset.nodes, activePreset.edges, controlledIds),
    [activePreset, controlledIds]
  );

  const handleCopyFormula = async () => {
    try {
      await navigator.clipboard.writeText(analysis.formula);
      setCopied(true);
      onSaveFormula?.(
        `${isEn ? activePreset.nameEn : activePreset.nameVi}: ${analysis.formula}`
      );
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  const nodeMap = useMemo(
    () => new Map(activePreset.nodes.map((n) => [n.id, n])),
    [activePreset]
  );

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 border border-cyan-200/90 dark:border-cyan-900/60 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-cyan-50/90 via-white to-blue-50/70 dark:from-cyan-950/30 dark:via-slate-900 dark:to-blue-950/20 space-y-3">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-cyan-700 dark:text-cyan-400">
          <GitBranch size={13} />
          <span>
            {isEn
              ? "Graph Algorithm · Pearl's Backdoor Criterion & Bad-Control Detector"
              : "Thuật toán Đồ thị · Tiêu chuẩn Backdoor của Pearl & Phát hiện Bad Control"}
          </span>
        </div>
        <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
          {isEn
            ? "Click any covariate node to test controlling vs. leaving uncontrolled"
            : "Bấm trực tiếp vào biến Z / M / C trên sơ đồ để kiểm tra lỗi kiểm soát nhầm"}
        </h2>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {DAG_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => handleSelectPreset(p.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition ${
                p.id === presetId
                  ? "bg-cyan-600 text-white border-cyan-600"
                  : "bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-cyan-400"
              }`}
            >
              {isEn ? p.nameEn : p.nameVi}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Interactive SVG DAG */}
        <div className="lg:col-span-6 space-y-3">
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <svg viewBox="0 0 520 250" className="w-full h-64 select-none">
              <defs>
                <marker
                  id="dag-arrow"
                  viewBox="0 0 10 10"
                  refX="9"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#64748b" />
                </marker>
              </defs>

              {/* Edges */}
              {activePreset.edges.map((e, idx) => {
                const from = nodeMap.get(e.from);
                const to = nodeMap.get(e.to);
                if (!from || !to) return null;
                const dx = to.x - from.x;
                const dy = to.y - from.y;
                const dist = Math.hypot(dx, dy) || 1;
                const r = 34;
                const x1 = from.x + (dx / dist) * r;
                const y1 = from.y + (dy / dist) * r;
                const x2 = to.x - (dx / dist) * (r + 5);
                const y2 = to.y - (dy / dist) * (r + 5);
                return (
                  <line
                    key={idx}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="#64748b"
                    strokeWidth="2.2"
                    markerEnd="url(#dag-arrow)"
                  />
                );
              })}

              {/* Nodes */}
              {activePreset.nodes.map((n) => {
                const isCtrl = controlledIds.includes(n.id);
                const diag = analysis.nodeDiagnoses.find((d) => d.id === n.id);
                let fill = "#0f172a";
                let stroke = "#334155";
                if (n.role === "treatment") {
                  fill = "#0284c7";
                  stroke = "#0369a1";
                } else if (n.role === "outcome") {
                  fill = "#059669";
                  stroke = "#047857";
                } else if (isCtrl) {
                  fill =
                    diag?.classification === "collider" ||
                    diag?.classification === "mediator"
                      ? "#e11d48"
                      : "#d97706";
                  stroke = "#ffffff";
                } else {
                  fill = "#1e293b";
                  stroke = "#94a3b8";
                }

                return (
                  <g
                    key={n.id}
                    onClick={() => toggleControl(n.id)}
                    className={n.role === "covariate" ? "cursor-pointer" : ""}
                  >
                    <circle
                      cx={n.x}
                      cy={n.y}
                      r={28}
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={isCtrl ? 3.5 : 2}
                    />
                    <text
                      x={n.x}
                      y={n.y + 4}
                      textAnchor="middle"
                      fontSize="13"
                      fontWeight="bold"
                      fill="#ffffff"
                    >
                      {n.id}
                    </text>
                    <text
                      x={n.x}
                      y={n.y + 42}
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="600"
                      fill="currentColor"
                    >
                      {n.label}
                    </text>
                    {isCtrl && (
                      <text
                        x={n.x}
                        y={n.y - 34}
                        textAnchor="middle"
                        fontSize="9"
                        fontWeight="bold"
                        fill={
                          diag?.classification === "collider" ||
                          diag?.classification === "mediator"
                            ? "#e11d48"
                            : "#d97706"
                        }
                      >
                        [CONTROLLED]
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            {isEn ? activePreset.descEn : activePreset.descVi}
          </p>
        </div>

        {/* Live Pearl Diagnosis */}
        <div className="lg:col-span-6 space-y-4">
          <div
            className={`p-4 rounded-xl border text-xs sm:text-sm font-medium flex items-start gap-2.5 ${
              analysis.verdict === "identified"
                ? "bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800 text-emerald-950 dark:text-emerald-100"
                : analysis.verdict === "bad-control"
                  ? "bg-rose-50/80 dark:bg-rose-950/30 border-rose-300 dark:border-rose-800 text-rose-950 dark:text-rose-100"
                  : "bg-amber-50/80 dark:bg-amber-950/30 border-amber-300 dark:border-amber-800 text-amber-950 dark:text-amber-100"
            }`}
          >
            {analysis.verdict === "identified" ? (
              <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
            ) : analysis.verdict === "bad-control" ? (
              <Ban size={18} className="text-rose-600 shrink-0 mt-0.5" />
            ) : (
              <AlertTriangle size={18} className="text-amber-600 shrink-0 mt-0.5" />
            )}
            <span>
              {isEn ? analysis.verdictMessageEn : analysis.verdictMessageVi}
            </span>
          </div>

          {/* Adjustment Formula */}
          <div className="p-3.5 rounded-xl bg-slate-900 text-cyan-200 font-mono text-xs flex items-center justify-between gap-2">
            <div>
              <span className="text-slate-400 mr-2">
                {isEn ? "Optimal Formula:" : "Công thức chuẩn:"}
              </span>
              <strong>{analysis.formula}</strong>
            </div>
            <button
              type="button"
              onClick={handleCopyFormula}
              className="px-2.5 py-1 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-[11px] font-sans font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              {copied ? <Check size={12} /> : <Copy size={12} />}
              <span>{copied ? (isEn ? "Saved" : "Đã lưu") : (isEn ? "Copy & Save" : "Chép & Lưu")}</span>
            </button>
          </div>

          {/* Covariate Role Cards */}
          <div className="space-y-2 text-xs">
            <div className="font-bold text-slate-800 dark:text-slate-200">
              {isEn ? "Covariate Classification (Click to toggle control):" : "Phân loại biến phụ (Bấm để bật/tắt kiểm soát):"}
            </div>
            {analysis.nodeDiagnoses.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => toggleControl(d.id)}
                className="w-full text-left p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-cyan-400 flex items-center justify-between gap-3 cursor-pointer"
              >
                <div>
                  <span className="font-bold text-slate-900 dark:text-white mr-2">
                    {d.label}
                  </span>
                  <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    {d.classification}
                  </span>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    {isEn ? d.actionEn : d.actionVi}
                  </div>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                    d.isControlled
                      ? "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                      : "bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                  }`}
                >
                  {d.isControlled ? "Controlled" : "Off"}
                </span>
              </button>
            ))}
          </div>

          {/* Path Trace */}
          <div className="space-y-1.5 text-xs">
            <div className="font-bold text-slate-800 dark:text-slate-200">
              {isEn ? "Detected Paths (X ↔ Y):" : "Các đường dẫn giữa X và Y:"}
            </div>
            {analysis.paths.map((p, i) => (
              <div
                key={i}
                className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
              >
                <div className="font-mono font-bold text-slate-800 dark:text-slate-100">
                  {p.formatted}
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  {isEn ? p.reasonEn : p.reasonVi}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

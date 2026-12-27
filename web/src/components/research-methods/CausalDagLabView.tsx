"use client";

import React, { useMemo, useState } from "react";
import {
  GitBranch,
  CheckCircle2,
  AlertTriangle,
  Ban,
  Copy,
  Check,
  Download,
} from "lucide-react";
import { tx, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import {
  buildLocalExportFooter,
  downloadTextFile,
  makeReportFilename,
} from "@/lib/export-report";
import {
  DAG_PRESETS,
  analyzeCausalDag,
  type DagNodeDiagnosis,
  type DagPathReport,
} from "@/lib/research-methods-algorithms";

interface CausalDagLabViewProps {
  languageMode: SupportedLanguage;
  onSaveFormula?: (formula: string) => void;
}

const DAG_PRESET_LOCALIZED: Record<
  string,
  {
    nameZh: string;
    descZh: string;
    nodeLabels: Record<string, { en: string; zh: string }>;
  }
> = {
  confounder: {
    nameZh: "1. 经典混杂变量 (Confounder)",
    descZh: "Z 同时影响 X 和 Y，形成后门路径 X ← Z → Y。必须控制 Z 才能阻断混杂偏差。",
    nodeLabels: {
      X: { en: "X (AI Ads)", zh: "X (AI 广告)" },
      Y: { en: "Y (Sales)", zh: "Y (销售额)" },
      Z: { en: "Z (Brand Scale)", zh: "Z (品牌规模)" },
    },
  },
  mediator: {
    nameZh: "2. 中介过度控制陷阱 (Overcontrol)",
    descZh: "M 位于因果链 X → M → Y 上。控制 M 会阻断 X 对 Y 的总因果效应！",
    nodeLabels: {
      X: { en: "X (Personalization)", zh: "X (个性化推荐)" },
      M: { en: "M (Trust)", zh: "M (信任度)" },
      Y: { en: "Y (Repurchase)", zh: "Y (复购意愿)" },
    },
  },
  collider: {
    nameZh: "3. 碰撞选择偏误 (Collider Bias)",
    descZh: "C 是 X 和 Y 的共同结果（X → C ← Y）。控制 C 会打开虚假相关路径并引入严重偏误！",
    nodeLabels: {
      X: { en: "X (Innovation)", zh: "X (产品创新)" },
      Y: { en: "Y (Cost of Capital)", zh: "Y (资本成本)" },
      C: { en: "C (Public Listing)", zh: "C (是否上市)" },
    },
  },
  "complex-mkt": {
    nameZh: "4. 综合营销因果 DAG",
    descZh: "同时包含混杂变量 (Z)、中介变量 (M) 与碰撞变量 (C) — Q1 期刊因果识别经典检验。",
    nodeLabels: {
      X: { en: "X (ESG Campaign)", zh: "X (ESG 活动)" },
      Y: { en: "Y (Firm Value)", zh: "Y (企业价值)" },
      Z: { en: "Z (Mgmt Capability)", zh: "Z (管理能力)" },
      M: { en: "M (Reputation)", zh: "M (品牌声誉)" },
      C: { en: "C (Industry Award)", zh: "C (行业奖项)" },
    },
  },
};

function getClassificationLabelZh(c: DagNodeDiagnosis["classification"]): string {
  if (c === "confounder") return "混杂变量 (Confounder)";
  if (c === "mediator") return "中介变量 (Mediator)";
  if (c === "collider") return "碰撞变量 (Collider)";
  return "中性变量";
}

function getActionZh(d: DagNodeDiagnosis): string {
  if (d.classification === "collider") {
    return d.isControlled ? "立即取消控制（存在 Collider 偏误！）" : "保持不控制（正确）";
  }
  if (d.classification === "mediator") {
    return d.isControlled ? "取消控制以估计总因果效应" : "估计总效应时无需控制";
  }
  if (d.classification === "confounder") {
    return d.isControlled ? "已控制（正确 — 已关闭后门路径）" : "必须纳入回归控制以关闭后门路径";
  }
  return "独立/中性变量，不引发偏误";
}

function getPathReasonZh(p: DagPathReport): string {
  if (p.kind === "causal") {
    return p.isOpen
      ? "有效因果路径（畅通）。"
      : "已被阻断：您误控了中介变量（过度控制偏误 Overcontrol Bias）。";
  }
  if (p.isOpen && p.reasonEn.includes("collider")) {
    return "高危：控制碰撞变量 (Collider) 打开了虚假后门路径（选择偏误 Selection Bias）。";
  }
  return p.isOpen
    ? "后门路径仍处于开启状态 — 需控制混杂变量 (Confounder) 加以阻断。"
    : "后门路径已安全阻断。";
}

export default function CausalDagLabView({
  languageMode,
  onSaveFormula,
}: CausalDagLabViewProps) {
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

  const activePresetMeta = DAG_PRESET_LOCALIZED[activePreset.id];
  const getNodeLabel = (nodeId: string, fallbackVi: string) => {
    const entry = activePresetMeta?.nodeLabels[nodeId];
    if (!entry) return fallbackVi;
    return tx(languageMode, { vi: fallbackVi, en: entry.en, zh: entry.zh });
  };

  const verdictMessageZh =
    analysis.verdict === "identified"
      ? `因果效应识别成立！所有后门路径均已关闭且无 Bad Control 偏误。推荐回归公式：${analysis.formula}。`
      : analysis.verdict === "bad-control"
        ? `检测到 Bad Control 偏误！您误控了中介变量 (Mediator) 或碰撞变量 (Collider)。正确回归公式应为：${analysis.formula}。`
        : `存在未关闭的后门路径！当前 OLS 估计存在混杂内生性偏误，请将 [${analysis.minimalAdjustmentSet.join(", ")}] 纳入控制变量。`;

  const handleCopyFormula = async () => {
    try {
      await navigator.clipboard.writeText(analysis.formula);
      setCopied(true);
      const presetTitle = tx(languageMode, {
        vi: activePreset.nameVi,
        en: activePreset.nameEn,
        zh: activePresetMeta?.nameZh ?? activePreset.nameEn,
      });
      onSaveFormula?.(`${presetTitle}: ${analysis.formula}`);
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
        <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-cyan-700 dark:text-cyan-400 flex-wrap">
          <GitBranch size={13} />
          <span>
            {tx(languageMode, {
              vi: "Thuật toán Đồ thị · Tiêu chuẩn Backdoor của Pearl & Phát hiện Bad Control",
              en: "Graph Algorithm · Pearl's Backdoor Criterion & Bad-Control Detector",
              zh: "图算法引擎 · Pearl 后门准则与 Bad Control 偏误检测",
            })}
          </span>
          <GlossaryLink slug="directed-acyclic-graphs-dags" label="DAG ↗" compact />
          <GlossaryLink slug="backdoor-criterion-pearl" label="Backdoor ↗" compact />
          <GlossaryLink slug="overcontrol-bias" label="Overcontrol ↗" compact />
          <GlossaryLink slug="d-separation" label="d-Separation ↗" compact />
        </div>
        <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
          {tx(languageMode, {
            vi: "Bấm trực tiếp vào biến Z / M / C trên sơ đồ để kiểm tra lỗi kiểm soát nhầm",
            en: "Click any covariate node to test controlling vs. leaving uncontrolled",
            zh: "点击 DAG 图中的协变量节点 Z / M / C，实时检验控制与不控制的识别后果",
          })}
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
              {tx(languageMode, {
                vi: p.nameVi,
                en: p.nameEn,
                zh: DAG_PRESET_LOCALIZED[p.id]?.nameZh ?? p.nameEn,
              })}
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
                      {getNodeLabel(n.id, n.label)}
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
                        {tx(languageMode, {
                          vi: "[ĐÃ KIỂM SOÁT]",
                          en: "[CONTROLLED]",
                          zh: "[已控制]",
                        })}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            {tx(languageMode, {
              vi: activePreset.descVi,
              en: activePreset.descEn,
              zh: activePresetMeta?.descZh ?? activePreset.descEn,
            })}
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
              {tx(languageMode, {
                vi: analysis.verdictMessageVi,
                en: analysis.verdictMessageEn,
                zh: verdictMessageZh,
              })}
            </span>
          </div>

          {/* Adjustment Formula */}
          <div className="p-3.5 rounded-xl bg-slate-900 text-cyan-200 font-mono text-xs flex items-center justify-between gap-2">
            <div>
              <span className="text-slate-400 mr-2">
                {tx(languageMode, {
                  vi: "Công thức chuẩn:",
                  en: "Optimal Formula:",
                  zh: "最优识别公式：",
                })}
              </span>
              <strong>{analysis.formula}</strong>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  const md = [
                    `# ${tx(languageMode, { vi: "Báo cáo Phân tích Sơ đồ Nhân quả (Causal DAG)", en: "Causal DAG & Adjustment Set Report", zh: "因果图 (Causal DAG) 与调整集分析报告" })}`,
                    "",
                    `- **Formula**: \`${analysis.formula}\``,
                    `- **Minimal Adjustment Set**: ${analysis.minimalAdjustmentSet.join(", ") || "None"}`,
                    "",
                    `## ${tx(languageMode, { vi: "Phân loại biến phụ", en: "Covariate Classification", zh: "协变量角色诊断" })}`,
                    ...analysis.nodeDiagnoses.map(
                      (d) =>
                        `- **${getNodeLabel(d.id, d.label)}** (${d.classification}): ${tx(languageMode, { vi: d.actionVi, en: d.actionEn, zh: getActionZh(d) })}`
                    ),
                    buildLocalExportFooter(languageMode),
                  ].join("\n");
                  downloadTextFile(
                    md,
                    makeReportFilename("causal-dag-report", presetId, "md")
                  );
                }}
                className="px-2.5 py-1 rounded-lg bg-slate-700 hover:bg-slate-600 text-white text-[11px] font-sans font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <Download size={12} />
                <span>{tx(languageMode, { vi: "Tải (.md)", en: "Download (.md)", zh: "下载 (.md)" })}</span>
              </button>
              <button
                type="button"
                onClick={handleCopyFormula}
                className="px-2.5 py-1 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-[11px] font-sans font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                {copied ? <Check size={12} /> : <Copy size={12} />}
                <span>
                  {copied
                    ? tx(languageMode, { vi: "Đã lưu", en: "Saved", zh: "已保存" })
                    : tx(languageMode, { vi: "Chép & Lưu", en: "Copy & Save", zh: "复制并保存" })}
                </span>
              </button>
            </div>
          </div>

          {/* Covariate Role Cards */}
          <div className="space-y-2 text-xs">
            <div className="font-bold text-slate-800 dark:text-slate-200">
              {tx(languageMode, {
                vi: "Phân loại biến phụ (Bấm để bật/tắt kiểm soát):",
                en: "Covariate Classification (Click to toggle control):",
                zh: "协变量角色诊断（点击切换控制状态）：",
              })}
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
                    {getNodeLabel(d.id, d.label)}
                  </span>
                  <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    {languageMode === "zh" ? getClassificationLabelZh(d.classification) : d.classification}
                  </span>
                  {d.classification === "confounder" && (
                    <GlossaryLink slug="confounder" compact className="ml-1" />
                  )}
                  {d.classification === "collider" && (
                    <GlossaryLink slug="collider-bias" compact className="ml-1" />
                  )}
                  {d.classification === "mediator" && (
                    <GlossaryLink slug="mediating-variable" compact className="ml-1" />
                  )}
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    {tx(languageMode, {
                      vi: d.actionVi,
                      en: d.actionEn,
                      zh: getActionZh(d),
                    })}
                  </div>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                    d.isControlled
                      ? "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                      : "bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                  }`}
                >
                  {d.isControlled
                    ? tx(languageMode, { vi: "Đang kiểm soát", en: "Controlled", zh: "已控制" })
                    : tx(languageMode, { vi: "Chưa bật", en: "Off", zh: "未控制" })}
                </span>
              </button>
            ))}
          </div>

          {/* Path Trace */}
          <div className="space-y-1.5 text-xs">
            <div className="font-bold text-slate-800 dark:text-slate-200">
              {tx(languageMode, {
                vi: "Các đường dẫn giữa X và Y:",
                en: "Detected Paths (X ↔ Y):",
                zh: "已识别路径 (X ↔ Y)：",
              })}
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
                  {tx(languageMode, {
                    vi: p.reasonVi,
                    en: p.reasonEn,
                    zh: getPathReasonZh(p),
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

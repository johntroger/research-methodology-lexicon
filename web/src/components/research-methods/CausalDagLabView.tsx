"use client";

import React, { useMemo, useState, useEffect, useRef } from "react";
import {
  GitBranch,
  CheckCircle2,
  AlertTriangle,
  Ban,
  Copy,
  Check,
  Download,
  Plus,
  Trash2,
  Code2,
  Image as ImageIcon,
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
  type DagNode,
  type DagEdge,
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
  "m-bias": {
    nameZh: "5. M-偏误（事前碰撞陷阱）",
    descZh: "Z 是未观测 U1 与 U2 的共同结果（X ← U1 → Z ← U2 → Y）。即使 Z 发生在 X 之前，控制 Z 也会打开后门偏误！",
    nodeLabels: {
      X: { en: "X (AI Training)", zh: "X (AI 培训)" },
      Y: { en: "Y (Productivity)", zh: "Y (生产率)" },
      U1: { en: "U1 (Hidden Ability)", zh: "U1 (隐性能力)" },
      U2: { en: "U2 (Firm Culture)", zh: "U2 (组织文化)" },
      Z: { en: "Z (Entry Cert)", zh: "Z (准入证书)" },
    },
  },
  "iv-dag": {
    nameZh: "6. 工具变量识别 (IV / 2SLS)",
    descZh: "未观测混杂变量 U 同时影响 X 与 Y；外生工具变量 Z 仅通过 X 影响 Y（Z → X → Y），实现 2SLS 因果识别。",
    nodeLabels: {
      Z: { en: "Z (Instrument)", zh: "Z (工具变量)" },
      X: { en: "X (AI Adoption)", zh: "X (AI 应用)" },
      Y: { en: "Y (Profit Margin)", zh: "Y (利润率)" },
      U: { en: "U (Unobserved Mgmt)", zh: "U (未观测管理能力)" },
    },
  },
  "front-door": {
    nameZh: "7. 前门准则识别 (Front-Door)",
    descZh: "即使 U 混杂 X 与 Y，若 X 对 Y 的全部效应经由不受 U 干扰的中介 M 传导，仍可通过前门准则实现无偏识别。",
    nodeLabels: {
      X: { en: "X (Bonus Policy)", zh: "X (激励政策)" },
      M: { en: "M (Study Hours)", zh: "M (自主学习时长)" },
      Y: { en: "Y (Creativity)", zh: "Y (创新产出)" },
      U: { en: "U (Hidden Drive)", zh: "U (隐性动机)" },
    },
  },
  "post-treatment": {
    nameZh: "8. 干预后控制偏误 (Post-Treatment)",
    descZh: "W 受 X 影响且与 Y 共享隐性原因 U。控制干预后变量 W 会同时引发过度控制与碰撞偏误！",
    nodeLabels: {
      X: { en: "X (Flash Discount)", zh: "X (限时折扣)" },
      W: { en: "W (Return Rate)", zh: "W (退货率)" },
      Y: { en: "Y (LTV)", zh: "Y (客户终身价值)" },
      U: { en: "U (Price Sensitivity)", zh: "U (隐性价格敏感度)" },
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
  const [nodes, setNodes] = useState<DagNode[]>(DAG_PRESETS[0].nodes);
  const [edges, setEdges] = useState<DagEdge[]>(DAG_PRESETS[0].edges);
  const [controlledIds, setControlledIds] = useState<string[]>(
    DAG_PRESETS[0].defaultControlled
  );
  const [isCustomMode, setIsCustomMode] = useState(false);
  const [newNodeId, setNewNodeId] = useState("");
  const [newNodeUnobserved, setNewNodeUnobserved] = useState(false);
  const [edgeFrom, setEdgeFrom] = useState("X");
  const [edgeTo, setEdgeTo] = useState("Y");
  const [dagCodeTab, setDagCodeTab] = useState<"r" | "python">("r");
  const [copiedCode, setCopiedCode] = useState(false);
  const [copied, setCopied] = useState(false);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const activePreset =
    DAG_PRESETS.find((p) => p.id === presetId) ?? DAG_PRESETS[0];

  useEffect(() => {
    if (typeof window === "undefined") return;
    const p = new URLSearchParams(window.location.search).get("preset");
    if (p) {
      const found = DAG_PRESETS.find((item) => item.id === p);
      if (found) {
        setPresetId(found.id);
        setNodes(found.nodes);
        setEdges(found.edges);
        setControlledIds(found.defaultControlled);
        setIsCustomMode(false);
      }
    }
  }, []);

  const handleSelectPreset = (id: string) => {
    const found = DAG_PRESETS.find((p) => p.id === id) ?? DAG_PRESETS[0];
    setPresetId(found.id);
    setNodes(found.nodes);
    setEdges(found.edges);
    setControlledIds(found.defaultControlled);
    setIsCustomMode(false);
  };

  const toggleControl = (nodeId: string) => {
    const target = nodes.find((n) => n.id === nodeId);
    if (!target || target.role !== "covariate" || target.unobserved) return;
    setControlledIds((prev) =>
      prev.includes(nodeId) ? prev.filter((x) => x !== nodeId) : [...prev, nodeId]
    );
  };

  const handleAddNode = () => {
    const clean = newNodeId.trim().replace(/[^A-Za-z0-9_]/g, "").slice(0, 6);
    if (!clean || nodes.some((n) => n.id === clean)) return;
    const covCount = nodes.filter((n) => n.role === "covariate").length;
    const x = 140 + ((covCount * 95) % 260);
    const y = covCount % 2 === 0 ? 52 : 205;
    setNodes((prev) => [
      ...prev,
      {
        id: clean,
        label: newNodeUnobserved ? `${clean} (Unobserved)` : clean,
        x,
        y,
        role: "covariate",
        unobserved: newNodeUnobserved,
      },
    ]);
    setNewNodeId("");
    setIsCustomMode(true);
  };

  const handleRemoveNode = (id: string) => {
    if (id === "X" || id === "Y") return;
    setNodes((prev) => prev.filter((n) => n.id !== id));
    setEdges((prev) => prev.filter((e) => e.from !== id && e.to !== id));
    setControlledIds((prev) => prev.filter((c) => c !== id));
    setIsCustomMode(true);
  };

  const handleAddEdge = () => {
    if (!edgeFrom || !edgeTo || edgeFrom === edgeTo) return;
    if (edges.some((e) => e.from === edgeFrom && e.to === edgeTo)) return;
    setEdges((prev) => [...prev, { from: edgeFrom, to: edgeTo }]);
    setIsCustomMode(true);
  };

  const handleRemoveEdge = (from: string, to: string) => {
    setEdges((prev) => prev.filter((e) => !(e.from === from && e.to === to)));
    setIsCustomMode(true);
  };

  const handleDownloadSvg = () => {
    if (!svgRef.current) return;
    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svgRef.current);
    const blob = new Blob([source], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `causal-dag-${isCustomMode ? "custom" : presetId}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const analysis = useMemo(
    () => analyzeCausalDag(nodes, edges, controlledIds),
    [nodes, edges, controlledIds]
  );

  const activePresetMeta = DAG_PRESET_LOCALIZED[activePreset.id];
  const getNodeLabel = (nodeId: string, fallbackVi: string) => {
    if (isCustomMode) return fallbackVi;
    const entry = activePresetMeta?.nodeLabels[nodeId];
    if (!entry) return fallbackVi;
    return tx(languageMode, { vi: fallbackVi, en: entry.en, zh: entry.zh });
  };

  const verdictMessageZh =
    analysis.verdict === "identified"
      ? `因果效应识别成立！所有后门路径均已关闭且无 Bad Control 偏误。推荐回归公式：${analysis.formula}。`
      : analysis.verdict === "bad-control"
        ? `检测到 Bad Control 偏误！您误控了中介变量 (Mediator) 或碰撞变量 (Collider)。正确回归公式应为：${analysis.formula}。`
        : analysis.hasUnobservedConfounder
          ? "存在经过未观测变量 (Unobserved) 的未关闭后门路径！常规 OLS 无法消除偏误，请采用 IV/2SLS、DID、RDD 或前门准则识别。"
          : `存在未关闭的后门路径！当前 OLS 估计存在混杂内生性偏误，请将 [${analysis.minimalAdjustmentSet.join(", ")}] 纳入控制变量。`;

  const handleCopyFormula = async () => {
    try {
      await navigator.clipboard.writeText(analysis.formula);
      setCopied(true);
      const presetTitle = isCustomMode
        ? "Custom DAG"
        : tx(languageMode, {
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

  const nodeMap = useMemo(() => new Map(nodes.map((n) => [n.id, n])), [nodes]);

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
        {/* Interactive SVG DAG + Custom Builder */}
        <div className="lg:col-span-6 space-y-3">
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between gap-2 text-[11px]">
              <span className="font-mono font-bold text-slate-500">
                {isCustomMode
                  ? tx(languageMode, { vi: "Chế độ Tự thiết kế (Custom DAG)", en: "Custom DAG Mode", zh: "自定义 DAG 模式" })
                  : tx(languageMode, { vi: "Nhấp vào biến quan sát để bật/tắt kiểm soát", en: "Click observed covariates to toggle control", zh: "点击可观测协变量切换控制状态" })}
              </span>
              <button
                type="button"
                onClick={handleDownloadSvg}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-semibold text-slate-700 dark:text-slate-200 hover:border-cyan-500 cursor-pointer"
              >
                <ImageIcon size={12} />
                <span>{tx(languageMode, { vi: "Tải SVG", en: "Download SVG", zh: "下载 SVG" })}</span>
              </button>
            </div>
            <svg ref={svgRef} viewBox="0 0 520 250" className="w-full h-64 select-none">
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
              {edges.map((e, idx) => {
                const from = nodeMap.get(e.from);
                const to = nodeMap.get(e.to);
                if (!from || !to) return null;
                const dx = to.x - from.x;
                const dy = to.y - from.y;
                const dist = Math.hypot(dx, dy) || 1;
                const r = 32;
                const x1 = from.x + (dx / dist) * r;
                const y1 = from.y + (dy / dist) * r;
                const x2 = to.x - (dx / dist) * (r + 5);
                const y2 = to.y - (dy / dist) * (r + 5);
                const dashed = from.unobserved || to.unobserved;
                return (
                  <line
                    key={`${e.from}-${e.to}-${idx}`}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="#64748b"
                    strokeWidth="2.2"
                    strokeDasharray={dashed ? "5,4" : undefined}
                    markerEnd="url(#dag-arrow)"
                  />
                );
              })}

              {/* Nodes */}
              {nodes.map((n) => {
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
                } else if (n.unobserved) {
                  fill = "#475569";
                  stroke = "#cbd5e1";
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
                    className={n.role === "covariate" && !n.unobserved ? "cursor-pointer" : ""}
                  >
                    <circle
                      cx={n.x}
                      cy={n.y}
                      r={27}
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={isCtrl ? 3.5 : 2}
                      strokeDasharray={n.unobserved ? "4,3" : undefined}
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
            {isCustomMode
              ? tx(languageMode, {
                  vi: "Bạn đang chỉnh sửa DAG tùy biến. Nút nét đứt là biến không quan sát được (Unobserved U).",
                  en: "Editing custom DAG. Dashed nodes represent unobserved variables (U).",
                  zh: "正在编辑自定义 DAG。虚线节点表示未观测变量（Unobserved U）。",
                })
              : tx(languageMode, {
                  vi: activePreset.descVi,
                  en: activePreset.descEn,
                  zh: activePresetMeta?.descZh ?? activePreset.descEn,
                })}
          </p>

          {/* Custom DAG Builder Controls */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3 text-xs">
            <div className="font-bold text-slate-800 dark:text-slate-200">
              {tx(languageMode, {
                vi: "Tự dựng / Chỉnh sửa DAG cho đề tài của bạn (Custom Builder)",
                en: "Custom DAG Builder (Add Nodes & Directed Edges)",
                zh: "自定义 DAG 构建器（自由增删变量与有向边）",
              })}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                value={newNodeId}
                onChange={(e) => setNewNodeId(e.target.value)}
                placeholder={tx(languageMode, { vi: "Tên biến (VD: Z2, U)", en: "Node ID (e.g. Z2, U)", zh: "节点名（如 Z2, U）" })}
                className="w-36 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono"
              />
              <label className="inline-flex items-center gap-1.5 text-[11px] text-slate-600 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={newNodeUnobserved}
                  onChange={(e) => setNewNodeUnobserved(e.target.checked)}
                />
                <span>{tx(languageMode, { vi: "Biến ẩn (U)", en: "Unobserved", zh: "未观测 (U)" })}</span>
              </label>
              <button
                type="button"
                onClick={handleAddNode}
                className="px-2.5 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-700 text-white font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <Plus size={12} />
                <span>{tx(languageMode, { vi: "Thêm biến", en: "Add Node", zh: "添加节点" })}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={edgeFrom}
                onChange={(e) => setEdgeFrom(e.target.value)}
                className="px-2 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-xs"
              >
                {nodes.map((n) => (
                  <option key={n.id} value={n.id}>
                    {n.id}
                  </option>
                ))}
              </select>
              <span className="font-mono font-bold text-slate-500">→</span>
              <select
                value={edgeTo}
                onChange={(e) => setEdgeTo(e.target.value)}
                className="px-2 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-xs"
              >
                {nodes.map((n) => (
                  <option key={n.id} value={n.id}>
                    {n.id}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={handleAddEdge}
                className="px-2.5 py-1.5 rounded-lg bg-slate-800 dark:bg-slate-700 text-white font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <Plus size={12} />
                <span>{tx(languageMode, { vi: "Nối mũi tên", en: "Add Edge", zh: "添加箭头" })}</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {edges.map((e) => (
                <span
                  key={`${e.from}-${e.to}`}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-mono text-[11px]"
                >
                  <span>
                    {e.from}→{e.to}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleRemoveEdge(e.from, e.to)}
                    className="text-rose-500 hover:text-rose-700 cursor-pointer"
                    title="Remove edge"
                  >
                    <Trash2 size={10} />
                  </button>
                </span>
              ))}
              {nodes
                .filter((n) => n.role === "covariate")
                .map((n) => (
                  <button
                    key={`del-${n.id}`}
                    type="button"
                    onClick={() => handleRemoveNode(n.id)}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 font-mono text-[10px] cursor-pointer"
                  >
                    <span>× {n.id}</span>
                  </button>
                ))}
            </div>
          </div>

          {/* Exportable dagitty (R) / DoWhy (Python) Code */}
          <div className="rounded-xl bg-slate-900 border border-slate-800 overflow-hidden">
            <div className="px-3.5 py-2 border-b border-slate-800 flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold text-cyan-300 inline-flex items-center gap-1.5">
                <Code2 size={13} />
                <span>{tx(languageMode, { vi: "Xuất mã kiểm định DAG", en: "Export DAG Verification Code", zh: "导出 DAG 识别校验代码" })}</span>
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setDagCodeTab("r")}
                  className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold cursor-pointer ${
                    dagCodeTab === "r" ? "bg-cyan-600 text-white" : "bg-slate-800 text-slate-300"
                  }`}
                >
                  R (dagitty)
                </button>
                <button
                  type="button"
                  onClick={() => setDagCodeTab("python")}
                  className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold cursor-pointer ${
                    dagCodeTab === "python" ? "bg-cyan-600 text-white" : "bg-slate-800 text-slate-300"
                  }`}
                >
                  Python (DoWhy)
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    const code = dagCodeTab === "r" ? analysis.dagittyCodeR : analysis.dowhyCodePython;
                    try {
                      await navigator.clipboard.writeText(code);
                      setCopiedCode(true);
                      setTimeout(() => setCopiedCode(false), 1600);
                    } catch {
                      // ignore
                    }
                  }}
                  className="px-2 py-0.5 rounded bg-slate-700 text-white text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer ml-1"
                >
                  {copiedCode ? <Check size={10} /> : <Copy size={10} />}
                  <span>Copy</span>
                </button>
              </div>
            </div>
            <pre className="p-3 text-[11px] font-mono text-slate-100 overflow-x-auto leading-relaxed">
              {dagCodeTab === "r" ? analysis.dagittyCodeR : analysis.dowhyCodePython}
            </pre>
          </div>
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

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
  Wand2,
  FlaskConical,
  Sparkles,
  FileText,
  Terminal,
  Share2,
  Move,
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
import {
  EXTRA_DAG_PRESETS,
  wouldCreateCycle,
  computeTestableImplications,
  runDagMonteCarloProof,
  buildStataAndTikzCode,
  buildDagJustificationAndPrompt,
} from "@/lib/dag-advanced-helpers";

interface CausalDagLabViewProps {
  languageMode: SupportedLanguage;
  onSaveFormula?: (formula: string) => void;
}

const ALL_DAG_PRESETS = [...DAG_PRESETS, ...EXTRA_DAG_PRESETS];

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
  ...Object.fromEntries(
    EXTRA_DAG_PRESETS.map((p) => [
      p.id,
      { nameZh: p.nameZh, descZh: p.descZh, nodeLabels: p.nodeLabels },
    ])
  ),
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
  const [presetId, setPresetId] = useState(ALL_DAG_PRESETS[0].id);
  const [nodes, setNodes] = useState<DagNode[]>(ALL_DAG_PRESETS[0].nodes);
  const [edges, setEdges] = useState<DagEdge[]>(ALL_DAG_PRESETS[0].edges);
  const [controlledIds, setControlledIds] = useState<string[]>(
    ALL_DAG_PRESETS[0].defaultControlled
  );
  const [isCustomMode, setIsCustomMode] = useState(false);
  const [newNodeId, setNewNodeId] = useState("");
  const [newNodeUnobserved, setNewNodeUnobserved] = useState(false);
  const [edgeFrom, setEdgeFrom] = useState("X");
  const [edgeTo, setEdgeTo] = useState("Y");
  const [cycleWarning, setCycleWarning] = useState<string | null>(null);
  const [hoveredPathIdx, setHoveredPathIdx] = useState<number | null>(null);

  // Drag-and-drop state
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const dragMovedRef = useRef(false);
  const dragStartPosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const [dagCodeTab, setDagCodeTab] = useState<"r" | "python" | "stata" | "tikz">("r");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const t = (vi: string, en: string, zh: string) => tx(languageMode, { vi, en, zh });

  const activePreset =
    ALL_DAG_PRESETS.find((p) => p.id === presetId) ?? ALL_DAG_PRESETS[0];

  useEffect(() => {
    if (typeof window === "undefined") return;
    const p = new URLSearchParams(window.location.search).get("preset");
    if (p) {
      const found = ALL_DAG_PRESETS.find((item) => item.id === p);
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
    const found = ALL_DAG_PRESETS.find((p) => p.id === id) ?? ALL_DAG_PRESETS[0];
    setPresetId(found.id);
    setNodes(found.nodes);
    setEdges(found.edges);
    setControlledIds(found.defaultControlled);
    setIsCustomMode(false);
    setCycleWarning(null);
    setHoveredPathIdx(null);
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
    const x = 135 + ((covCount * 95) % 270);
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
    setCycleWarning(null);
  };

  const handleRemoveNode = (id: string) => {
    if (id === "X" || id === "Y") return;
    setNodes((prev) => prev.filter((n) => n.id !== id));
    setEdges((prev) => prev.filter((e) => e.from !== id && e.to !== id));
    setControlledIds((prev) => prev.filter((c) => c !== id));
    setIsCustomMode(true);
    setCycleWarning(null);
  };

  const handleAddEdge = () => {
    if (!edgeFrom || !edgeTo || edgeFrom === edgeTo) return;
    if (edges.some((e) => e.from === edgeFrom && e.to === edgeTo)) return;
    if (wouldCreateCycle(edges, edgeFrom, edgeTo)) {
      setCycleWarning(
        t(
          `Không thể nối ${edgeFrom} → ${edgeTo}: sẽ tạo vòng lặp nhân quả (Cycle), vi phạm tính không chu trình của DAG!`,
          `Cannot add ${edgeFrom} → ${edgeTo}: it creates a directed cycle, violating DAG acyclicity!`,
          `无法添加 ${edgeFrom} → ${edgeTo}：将形成有向环路，违背 DAG 无环性！`
        )
      );
      return;
    }
    setEdges((prev) => [...prev, { from: edgeFrom, to: edgeTo }]);
    setIsCustomMode(true);
    setCycleWarning(null);
  };

  const handleRemoveEdge = (from: string, to: string) => {
    setEdges((prev) => prev.filter((e) => !(e.from === from && e.to === to)));
    setIsCustomMode(true);
    setCycleWarning(null);
  };

  // Drag-and-drop pointer handlers in SVG viewBox space (520x250)
  const getSvgCoords = (e: React.PointerEvent<SVGSVGElement | SVGGElement>) => {
    if (!svgRef.current) return { x: 0, y: 0 };
    const rect = svgRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 520;
    const y = ((e.clientY - rect.top) / rect.height) * 250;
    return {
      x: Math.max(42, Math.min(478, Math.round(x))),
      y: Math.max(36, Math.min(212, Math.round(y))),
    };
  };

  const handleNodePointerDown = (
    e: React.PointerEvent<SVGGElement>,
    nodeId: string
  ) => {
    e.stopPropagation();
    const pos = getSvgCoords(e);
    dragStartPosRef.current = pos;
    dragMovedRef.current = false;
    setDraggingId(nodeId);
  };

  const handleSvgPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!draggingId) return;
    const pos = getSvgCoords(e);
    if (
      Math.hypot(
        pos.x - dragStartPosRef.current.x,
        pos.y - dragStartPosRef.current.y
      ) > 4
    ) {
      dragMovedRef.current = true;
    }
    setNodes((prev) =>
      prev.map((n) => (n.id === draggingId ? { ...n, x: pos.x, y: pos.y } : n))
    );
  };

  const handleSvgPointerUp = () => {
    if (draggingId && !dragMovedRef.current) {
      toggleControl(draggingId);
    }
    setDraggingId(null);
  };

  const copyItem = async (key: string, val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1800);
    } catch {
      // ignore
    }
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

  const testableImplications = useMemo(
    () => computeTestableImplications(nodes, edges),
    [nodes, edges]
  );

  const monteCarlo = useMemo(
    () =>
      runDagMonteCarloProof(
        nodes,
        edges,
        controlledIds,
        analysis.minimalAdjustmentSet
      ),
    [nodes, edges, controlledIds, analysis.minimalAdjustmentSet]
  );

  const { stataCode, tikzCode } = useMemo(
    () => buildStataAndTikzCode(nodes, edges, analysis),
    [nodes, edges, analysis]
  );

  const { justification, aiCritiquePrompt } = useMemo(
    () =>
      buildDagJustificationAndPrompt(
        languageMode,
        nodes,
        edges,
        analysis,
        testableImplications
      ),
    [languageMode, nodes, edges, analysis, testableImplications]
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

  const handleAutoFixControls = () => {
    setControlledIds(analysis.minimalAdjustmentSet);
  };

  const handleCopyFormula = async () => {
    await copyItem("formula", analysis.formula);
    const presetTitle = isCustomMode
      ? "Custom DAG"
      : t(
          activePreset.nameVi,
          activePreset.nameEn,
          activePresetMeta?.nameZh ?? activePreset.nameEn
        );
    onSaveFormula?.(`${presetTitle}: ${analysis.formula}`);
  };

  const handleSharePreset = () => {
    if (typeof window === "undefined") return;
    const url = `${window.location.origin}${window.location.pathname}?preset=${presetId}`;
    window.history.replaceState({}, "", `?preset=${presetId}`);
    copyItem("share", url);
  };

  const activeCodeString =
    dagCodeTab === "r"
      ? analysis.dagittyCodeR
      : dagCodeTab === "python"
        ? analysis.dowhyCodePython
        : dagCodeTab === "stata"
          ? stataCode
          : tikzCode;

  // Determine edge visual highlight from hovered path or open backdoor paths
  const hoveredEdgeKeys = useMemo(() => {
    const set = new Set<string>();
    if (hoveredPathIdx === null) return set;
    const p = analysis.paths[hoveredPathIdx];
    if (!p) return set;
    const tokens = p.formatted.split(/\s*(?:→|←)\s*/).filter(Boolean);
    for (let i = 0; i < tokens.length - 1; i++) {
      set.add(`${tokens[i]}->${tokens[i + 1]}`);
      set.add(`${tokens[i + 1]}->${tokens[i]}`);
    }
    return set;
  }, [hoveredPathIdx, analysis.paths]);

  const openBackdoorEdgeKeys = useMemo(() => {
    const set = new Set<string>();
    for (const p of analysis.paths) {
      if (p.kind === "backdoor" && p.isOpen) {
        const tokens = p.formatted.split(/\s*(?:→|←)\s*/).filter(Boolean);
        for (let i = 0; i < tokens.length - 1; i++) {
          set.add(`${tokens[i]}->${tokens[i + 1]}`);
          set.add(`${tokens[i + 1]}->${tokens[i]}`);
        }
      }
    }
    return set;
  }, [analysis.paths]);

  const nodeMap = useMemo(() => new Map(nodes.map((n) => [n.id, n])), [nodes]);

  const absCurrentBias = Math.abs(monteCarlo.currentBias);
  const biasSeverity =
    absCurrentBias <= 0.08
      ? "clean"
      : absCurrentBias <= 0.25
        ? "moderate"
        : "severe";

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 border border-cyan-200/90 dark:border-cyan-900/60 shadow-sm overflow-hidden">
      {/* HEADER */}
      <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-cyan-50/90 via-white to-blue-50/70 dark:from-cyan-950/35 dark:via-slate-900 dark:to-blue-950/20 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-cyan-700 dark:text-cyan-400 flex-wrap">
            <GitBranch size={13} />
            <span>
              {t(
                "Phòng Lab Causal DAG · Pearl Backdoor · Mô phỏng Monte Carlo & Bad Controls (2024)",
                "Causal DAG Workbench · Pearl Backdoor · Live Monte Carlo Proof & Bad Controls",
                "因果图 (Causal DAG) 实验室 · Pearl 后门准则 · 蒙特卡洛偏误实证"
              )}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <GlossaryLink slug="directed-acyclic-graphs-dags" label="DAG ↗" compact />
            <GlossaryLink slug="backdoor-criterion-pearl" label="Backdoor ↗" compact />
            <GlossaryLink slug="bad-controls-causal-inference" label="Bad Controls ↗" compact />
            <GlossaryLink slug="m-bias" label="M-Bias ↗" compact />
            <GlossaryLink slug="d-separation" label="d-Separation ↗" compact />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            {t(
              "12 Kịch bản Nhân quả Q1 · Kéo-thả Nút · Kiểm chứng Bias Thực nghiệm & Xuất Mã 4 Ngôn ngữ",
              "12 Q1 Causal Scenarios · Drag-Drop Canvas · Live Bias Proof & 4-Format Code Export",
              "12 大 Q1 因果场景 · 拖拽节点 · 实时偏误仿真验证与四格式代码导出"
            )}
          </h2>
          <button
            type="button"
            onClick={handleSharePreset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-cyan-500 cursor-pointer"
          >
            {copiedKey === "share" ? (
              <Check size={13} className="text-emerald-600" />
            ) : (
              <Share2 size={13} />
            )}
            <span>
              {copiedKey === "share"
                ? t("Đã chép Link!", "Link Copied!", "链接已复制！")
                : t("Chia sẻ Kịch bản", "Share Scenario", "分享场景链接")}
            </span>
          </button>
        </div>

        {/* 12 Presets */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {ALL_DAG_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => handleSelectPreset(p.id)}
              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border cursor-pointer transition ${
                p.id === presetId && !isCustomMode
                  ? "bg-cyan-600 text-white border-cyan-600 shadow-xs"
                  : "bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-cyan-400"
              }`}
            >
              {t(p.nameVi, p.nameEn, DAG_PRESET_LOCALIZED[p.id]?.nameZh ?? p.nameEn)}
            </button>
          ))}
        </div>
      </div>

      {/* MAIN GRID */}
      <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: Interactive Drag-Drop SVG + Monte Carlo Proof + Custom Builder + 4-Tab Code */}
        <div className="lg:col-span-6 space-y-4">
          {/* Interactive SVG Canvas */}
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <span className="font-mono font-bold text-slate-500 inline-flex items-center gap-1.5">
                <Move size={12} className="text-cyan-600" />
                {t(
                  "Bấm nút để bật/tắt kiểm soát · Kéo thả để sắp xếp lại vị trí",
                  "Click node to toggle control · Drag node to rearrange",
                  "点击节点切换控制状态 · 拖拽节点调整布局"
                )}
              </span>
              <button
                type="button"
                onClick={handleDownloadSvg}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-semibold text-slate-700 dark:text-slate-200 hover:border-cyan-500 cursor-pointer"
              >
                <ImageIcon size={12} />
                <span>{t("Tải SVG", "Download SVG", "下载 SVG")}</span>
              </button>
            </div>
            <svg
              ref={svgRef}
              viewBox="0 0 520 250"
              className="w-full h-64 select-none touch-none"
              onPointerMove={handleSvgPointerMove}
              onPointerUp={handleSvgPointerUp}
              onPointerLeave={handleSvgPointerUp}
            >
              <defs>
                <marker
                  id="dag-arrow-default"
                  viewBox="0 0 10 10"
                  refX="9"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#64748b" />
                </marker>
                <marker
                  id="dag-arrow-bias"
                  viewBox="0 0 10 10"
                  refX="9"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#e11d48" />
                </marker>
                <marker
                  id="dag-arrow-hover"
                  viewBox="0 0 10 10"
                  refX="9"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#0284c7" />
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
                const r = 30;
                const x1 = from.x + (dx / dist) * r;
                const y1 = from.y + (dy / dist) * r;
                const x2 = to.x - (dx / dist) * (r + 5);
                const y2 = to.y - (dy / dist) * (r + 5);
                const dashed = from.unobserved || to.unobserved;
                const key = `${e.from}->${e.to}`;
                const isHovered = hoveredEdgeKeys.has(key);
                const isOpenBias = openBackdoorEdgeKeys.has(key);

                const edgeStroke = isHovered
                  ? "#0284c7"
                  : isOpenBias
                    ? "#e11d48"
                    : "#64748b";
                const markerId = isHovered
                  ? "url(#dag-arrow-hover)"
                  : isOpenBias
                    ? "url(#dag-arrow-bias)"
                    : "url(#dag-arrow-default)";

                return (
                  <line
                    key={`${e.from}-${e.to}-${idx}`}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={edgeStroke}
                    strokeWidth={isHovered ? 3.5 : isOpenBias ? 2.8 : 2.1}
                    strokeDasharray={dashed ? "5,4" : undefined}
                    markerEnd={markerId}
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
                    onPointerDown={(e) => handleNodePointerDown(e, n.id)}
                    className="cursor-grab active:cursor-grabbing"
                  >
                    <circle
                      cx={n.x}
                      cy={n.y}
                      r={26}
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
                      y={n.y + 40}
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
                        y={n.y - 32}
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
                        {t("[ĐÃ KIỂM SOÁT]", "[CONTROLLED]", "[已控制]")}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {isCustomMode
              ? t(
                  "Bạn đang chỉnh sửa DAG tùy biến. Nút nét đứt là biến ẩn (U); mũi tên đỏ là đường cửa sau đang hở gây thiên lệch.",
                  "Editing custom DAG. Dashed nodes are unobserved (U); red arrows indicate open biasing backdoor paths.",
                  "正在编辑自定义 DAG。虚线节点为未观测变量 (U)，红色箭头表示尚未关闭的偏误后门路径。"
                )
              : t(
                  activePreset.descVi,
                  activePreset.descEn,
                  activePresetMeta?.descZh ?? activePreset.descEn
                )}
          </p>

          {/* LIVE MONTE CARLO BIAS PROOF */}
          <div className="p-4 rounded-xl bg-gradient-to-br from-slate-50 to-cyan-50/40 dark:from-slate-950 dark:to-cyan-950/20 border border-cyan-200/80 dark:border-cyan-900/60 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white">
                <FlaskConical size={14} className="text-cyan-600" />
                <span>
                  {t(
                    "Chứng minh Thực nghiệm Monte Carlo Trực tiếp (N = 2,000)",
                    "Live Structural Monte Carlo Bias Proof (N = 2,000)",
                    "实时结构方程蒙特卡洛偏误实证 (N = 2,000)"
                  )}
                </span>
              </div>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                  biasSeverity === "clean"
                    ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300"
                    : biasSeverity === "moderate"
                      ? "bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300"
                      : "bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-300"
                }`}
              >
                Bias: {monteCarlo.currentBias >= 0 ? `+${monteCarlo.currentBias}` : monteCarlo.currentBias}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-[10px] font-mono text-slate-500">
                  {t("Tác động thật (True)", "True Causal β", "真实因果效应")}
                </div>
                <div className="font-mono text-base font-bold text-emerald-700 dark:text-emerald-400">
                  {monteCarlo.trueEffect.toFixed(2)}
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-[10px] font-mono text-slate-500">
                  {t("OLS Hiện tại của bạn", "Your Current OLS", "当前控制下 OLS")}
                </div>
                <div
                  className={`font-mono text-base font-bold ${
                    biasSeverity === "clean"
                      ? "text-emerald-700 dark:text-emerald-400"
                      : "text-rose-600 dark:text-rose-400"
                  }`}
                >
                  {monteCarlo.currentEstimate.toFixed(2)}
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-[10px] font-mono text-slate-500">
                  {t("OLS Bộ Tối ưu", "Optimal-Set OLS", "最优调整集 OLS")}
                </div>
                <div className="font-mono text-base font-bold text-cyan-700 dark:text-cyan-400">
                  {monteCarlo.optimalEstimate.toFixed(2)}
                </div>
              </div>
            </div>
            <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
              {t(
                "Thử bấm bật/tắt biến Z, M hoặc C trên sơ đồ để thấy ngay hệ số OLS bị kéo lệch so với Tác động thật như thế nào!",
                "Toggle Z, M, or C on the canvas above to watch in real time how omitting a confounder or controlling a collider/mediator biases OLS!",
                "点击上方节点切换控制状态，实时观察遗漏混杂变量或误控对撞/中介如何拉偏 OLS 系数！"
              )}
            </p>
          </div>

          {/* CUSTOM DAG BUILDER */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3 text-xs">
            <div className="font-bold text-slate-800 dark:text-slate-200">
              {t(
                "Tự dựng / Chỉnh sửa DAG (Có chặn vòng lặp Acyclicity Guard)",
                "Custom DAG Builder (With Automatic Cycle Detection)",
                "自定义 DAG 构建器（含自动无环校验）"
              )}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                value={newNodeId}
                onChange={(e) => setNewNodeId(e.target.value)}
                placeholder={t("Tên biến (VD: Z2, U)", "Node ID (e.g. Z2, U)", "节点名（如 Z2, U）")}
                className="w-36 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono"
              />
              <label className="inline-flex items-center gap-1.5 text-[11px] text-slate-600 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={newNodeUnobserved}
                  onChange={(e) => setNewNodeUnobserved(e.target.checked)}
                />
                <span>{t("Biến ẩn (U)", "Unobserved", "未观测 (U)")}</span>
              </label>
              <button
                type="button"
                onClick={handleAddNode}
                className="px-2.5 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-700 text-white font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <Plus size={12} />
                <span>{t("Thêm biến", "Add Node", "添加节点")}</span>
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
                <span>{t("Nối mũi tên", "Add Edge", "添加箭头")}</span>
              </button>
            </div>

            {cycleWarning && (
              <div className="p-2.5 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-[11px] font-semibold">
                {cycleWarning}
              </div>
            )}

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

          {/* 4-FORMAT CODE EXPORT (R dagitty / Python DoWhy / Stata / LaTeX TikZ) */}
          <div className="rounded-xl bg-slate-900 border border-slate-800 overflow-hidden">
            <div className="px-3.5 py-2 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-bold text-cyan-300 inline-flex items-center gap-1.5">
                <Code2 size={13} />
                <span>{t("Xuất Mã 4 Định dạng", "4-Format Code Export", "四格式代码导出")}</span>
              </span>
              <div className="flex flex-wrap items-center gap-1">
                {(
                  [
                    { id: "r" as const, label: "R (dagitty)" },
                    { id: "python" as const, label: "Python (DoWhy)" },
                    { id: "stata" as const, label: "Stata" },
                    { id: "tikz" as const, label: "LaTeX (TikZ)" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setDagCodeTab(tab.id)}
                    className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold cursor-pointer ${
                      dagCodeTab === tab.id
                        ? "bg-cyan-600 text-white"
                        : "bg-slate-800 text-slate-300 hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => copyItem("code", activeCodeString)}
                  className="px-2 py-0.5 rounded bg-slate-700 text-white text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer ml-1"
                >
                  {copiedKey === "code" ? <Check size={10} /> : <Copy size={10} />}
                  <span>{copiedKey === "code" ? t("Đã chép", "Copied", "已复制") : "Copy"}</span>
                </button>
              </div>
            </div>
            <pre className="p-3 text-[11px] font-mono text-slate-100 overflow-x-auto leading-relaxed whitespace-pre-wrap">
              {activeCodeString}
            </pre>
          </div>
        </div>

        {/* RIGHT COLUMN: Pearl Diagnosis + Auto-Fix + Testable Implications + Covariates + Paths + Justification */}
        <div className="lg:col-span-6 space-y-4">
          {/* Verdict Banner + Auto-Fix Button */}
          <div
            className={`p-4 rounded-xl border text-xs sm:text-sm font-medium space-y-2.5 ${
              analysis.verdict === "identified"
                ? "bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800 text-emerald-950 dark:text-emerald-100"
                : analysis.verdict === "bad-control"
                  ? "bg-rose-50/80 dark:bg-rose-950/30 border-rose-300 dark:border-rose-800 text-rose-950 dark:text-rose-100"
                  : "bg-amber-50/80 dark:bg-amber-950/30 border-amber-300 dark:border-amber-800 text-amber-950 dark:text-amber-100"
            }`}
          >
            <div className="flex items-start gap-2.5">
              {analysis.verdict === "identified" ? (
                <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
              ) : analysis.verdict === "bad-control" ? (
                <Ban size={18} className="text-rose-600 shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle size={18} className="text-amber-600 shrink-0 mt-0.5" />
              )}
              <span>
                {t(analysis.verdictMessageVi, analysis.verdictMessageEn, verdictMessageZh)}
              </span>
            </div>

            {analysis.verdict !== "identified" && !analysis.hasUnobservedConfounder && (
              <button
                type="button"
                onClick={handleAutoFixControls}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold hover:opacity-90 cursor-pointer"
              >
                <Wand2 size={13} />
                <span>
                  {t(
                    "Tự động Sửa Bộ Kiểm soát Tối ưu (Auto-Fix)",
                    "Auto-Fix to Optimal Adjustment Set",
                    "一键修正为最优调整集 (Auto-Fix)"
                  )}
                </span>
              </button>
            )}
          </div>

          {/* Adjustment Formula + Export Full Dossier */}
          <div className="p-3.5 rounded-xl bg-slate-900 text-cyan-200 font-mono text-xs flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-slate-400 mr-2">
                {t("Công thức chuẩn:", "Optimal Formula:", "最优识别公式：")}
              </span>
              <strong>{analysis.formula}</strong>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  const md = [
                    `# ${t("Báo cáo Kiểm toán Sơ đồ Nhân quả (Causal DAG)", "Causal DAG & Identification Audit Report", "因果图 (Causal DAG) 与识别审计报告")}`,
                    "",
                    `- **Formula:** \`${analysis.formula}\``,
                    `- **Minimal Adjustment Set:** ${analysis.minimalAdjustmentSet.join(", ") || "None"}`,
                    `- **Monte Carlo Proof (N = ${monteCarlo.sampleN}):** True β = ${monteCarlo.trueEffect}, Current OLS = ${monteCarlo.currentEstimate} (Bias = ${monteCarlo.currentBias}), Optimal OLS = ${monteCarlo.optimalEstimate}`,
                    "",
                    `## 1. ${t("Phân loại Biến phụ", "Covariate Classification", "协变量角色诊断")}`,
                    ...analysis.nodeDiagnoses.map(
                      (d) =>
                        `- **${getNodeLabel(d.id, d.label)}** (${d.classification}): ${t(d.actionVi, d.actionEn, getActionZh(d))}`
                    ),
                    "",
                    `## 2. ${t("Quan hệ Độc lập Kiểm chứng được (Testable Implications)", "Testable Conditional Independencies", "可检验条件独立性")}`,
                    ...(testableImplications.length > 0
                      ? testableImplications.map((im) => `- \`${im.formatted}\``)
                      : ["- None (saturated observed graph)"]),
                    "",
                    `## 3. ${t("Đoạn Biện luận Chuẩn Q1", "Q1 Empirical Strategy Paragraph", "Q1 方法论识别论证段落")}`,
                    `> ${justification}`,
                    "",
                    "## 4. LaTeX TikZ",
                    "```latex",
                    tikzCode,
                    "```",
                    buildLocalExportFooter(languageMode),
                  ].join("\n");
                  downloadTextFile(
                    md,
                    makeReportFilename("causal-dag-audit", isCustomMode ? "custom" : presetId, "md")
                  );
                }}
                className="px-2.5 py-1 rounded-lg bg-slate-700 hover:bg-slate-600 text-white text-[11px] font-sans font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <Download size={12} />
                <span>{t("Tải Dossier (.md)", "Export (.md)", "导出报告 (.md)")}</span>
              </button>
              <button
                type="button"
                onClick={handleCopyFormula}
                className="px-2.5 py-1 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-[11px] font-sans font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                {copiedKey === "formula" ? <Check size={12} /> : <Copy size={12} />}
                <span>
                  {copiedKey === "formula"
                    ? t("Đã lưu", "Saved", "已保存")
                    : t("Chép & Lưu", "Copy & Save", "复制并保存")}
                </span>
              </button>
            </div>
          </div>

          {/* TESTABLE IMPLICATIONS (d-Separation Falsification) */}
          <div className="p-3.5 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-900/60 space-y-2 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-indigo-900 dark:text-indigo-200 inline-flex items-center gap-1.5">
                <Sparkles size={13} className="text-indigo-600" />
                <span>
                  {t(
                    "Quan hệ Độc lập Kiểm chứng được (Testable Implications · d-Separation)",
                    "Testable Conditional Independencies (DAG Falsification)",
                    "可检验条件独立性（DAG 数据证伪检验）"
                  )}
                </span>
              </span>
              <GlossaryLink slug="d-separation" label="d-Sep ↗" compact />
            </div>
            {testableImplications.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {testableImplications.map((im) => (
                  <span
                    key={im.formatted}
                    className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-800 font-mono text-[11px] font-bold text-indigo-800 dark:text-indigo-300"
                  >
                    {im.formatted}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-[11px] text-slate-600 dark:text-slate-400">
                {t(
                  "Đồ thị quan sát đã bão hòa (mọi cặp biến quan sát đều nối trực tiếp hoặc qua biến ẩn U) — không có ràng buộc độc lập kiểm chứng được.",
                  "Saturated observed graph (every observed pair is adjacent or linked via U) — no testable conditional independencies.",
                  "可观测图已饱和（任意可观测变量对均直接相连或经由 U 连接），无可检验独立约束。"
                )}
              </p>
            )}
          </div>

          {/* COVARIATE ROLE CARDS */}
          <div className="space-y-2 text-xs">
            <div className="font-bold text-slate-800 dark:text-slate-200">
              {t(
                "Phân loại biến phụ (Bấm để bật/tắt kiểm soát):",
                "Covariate Classification (Click to toggle control):",
                "协变量角色诊断（点击切换控制状态）："
              )}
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
                    {t(d.actionVi, d.actionEn, getActionZh(d))}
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
                    ? t("Đang kiểm soát", "Controlled", "已控制")
                    : t("Chưa bật", "Off", "未控制")}
                </span>
              </button>
            ))}
          </div>

          {/* DETECTED PATHS (Interactive Hover Highlight) */}
          <div className="space-y-1.5 text-xs">
            <div className="font-bold text-slate-800 dark:text-slate-200">
              {t(
                "Các đường dẫn giữa X và Y (Rê chuột để tô sáng trên sơ đồ):",
                "Detected Paths X ↔ Y (Hover to highlight on canvas):",
                "已识别路径 X ↔ Y（悬停高亮对应箭头）："
              )}
            </div>
            {analysis.paths.map((p, i) => (
              <div
                key={i}
                onMouseEnter={() => setHoveredPathIdx(i)}
                onMouseLeave={() => setHoveredPathIdx(null)}
                className={`p-2.5 rounded-lg border transition-colors cursor-default ${
                  hoveredPathIdx === i
                    ? "bg-cyan-50 dark:bg-cyan-950/40 border-cyan-400"
                    : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono font-bold text-slate-800 dark:text-slate-100">
                    {p.formatted}
                  </span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                      p.kind === "causal"
                        ? p.isOpen
                          ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300"
                          : "bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-300"
                        : p.isOpen
                          ? "bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-300"
                          : "bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                    }`}
                  >
                    {p.kind} · {p.isOpen ? "OPEN" : "BLOCKED"}
                  </span>
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  {t(p.reasonVi, p.reasonEn, getPathReasonZh(p))}
                </div>
              </div>
            ))}
          </div>

          {/* Q1 JUSTIFICATION + AI CRITIQUE PROMPT */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-slate-800 dark:text-slate-200 inline-flex items-center gap-1.5">
                <FileText size={13} className="text-cyan-600" />
                <span>
                  {t(
                    "Đoạn Biện luận Nhận diện Chuẩn Q1 & Prompt Phản biện AI",
                    "Q1 Empirical Strategy Paragraph & AI Critique Prompt",
                    "Q1 因果识别论证段落与 AI 审稿质询提示词"
                  )}
                </span>
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => copyItem("justify", justification)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-semibold text-slate-700 dark:text-slate-200 hover:border-cyan-500 cursor-pointer"
                >
                  {copiedKey === "justify" ? <Check size={11} className="text-emerald-600" /> : <Copy size={11} />}
                  <span>{copiedKey === "justify" ? t("Đã chép", "Copied", "已复制") : t("Chép Đoạn văn", "Copy Prose", "复制段落")}</span>
                </button>
                <button
                  type="button"
                  onClick={() => copyItem("ai-prompt", aiCritiquePrompt)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-cyan-600 hover:bg-cyan-700 text-white font-semibold cursor-pointer"
                >
                  {copiedKey === "ai-prompt" ? <Check size={11} /> : <Terminal size={11} />}
                  <span>{copiedKey === "ai-prompt" ? t("Đã chép", "Copied", "已复制") : t("Chép Prompt AI", "Copy AI Prompt", "复制 AI 质询词")}</span>
                </button>
              </div>
            </div>
            <p className="text-[11px] leading-relaxed text-slate-700 dark:text-slate-300 italic bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-200 dark:border-slate-800">
              {justification}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

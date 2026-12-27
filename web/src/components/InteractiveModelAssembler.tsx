"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  CheckCircle2,
  XCircle,
  GripVertical,
  RotateCcw,
  Lightbulb,
  Lock,
  Unlock,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import {
  QUAL_PROCESS_LABELS,
  type ParsedResearchProblem,
  type ResearchTrack,
  type QualDesignId,
  type QuanDesignId,
} from "@/lib/research-simulation-engine";
import { pickTri } from "@/lib/research-simulation-data";

export type SlotRole = "predictor" | "mediator" | "moderator" | "process" | "outcome";

interface VariableTile {
  id: string;
  label: string;
  role: SlotRole;
  kind: "variable";
}

interface HypothesisTile {
  id: string; // e.g., "H1"
  code: string;
  label: string; // e.g., "H1: X → M1 (+)"
  expectedArrowId: string;
  kind: "hypothesis";
}

interface ModelSlot {
  id: string;
  acceptedRole: SlotRole;
  titleVi: string;
  titleEn: string;
  titleZh: string;
  hintVi: string;
  hintEn: string;
  hintZh: string;
}

interface ArrowSlot {
  id: string;
  expectedHypId: string;
  shortHint: string;
}

interface InteractiveModelAssemblerProps {
  problem: ParsedResearchProblem;
  track: ResearchTrack;
  qualDesign: QualDesignId;
  quanDesign: QuanDesignId;
  onValidChange: (isValid: boolean) => void;
}

export default function InteractiveModelAssembler({
  problem,
  track,
  qualDesign,
  quanDesign,
  onValidChange,
}: InteractiveModelAssemblerProps) {
  const { lang, tx } = useLanguage();

  const { slots, varTiles, arrowSlots, hypTiles, puzzleKey } = useMemo(() => {
    const X = problem.factorX;
    const Y = problem.outcomeY;
    const [m1, m2, m3] = problem.suggestedMediators;
    const W = problem.suggestedModerator;
    const key = `${track}|${qualDesign}|${quanDesign}|${X}|${Y}|${m1},${m2},${m3}|${W}`;

    if (track === "qualitative") {
      const s: ModelSlot[] = [
        {
          id: "slot-x",
          acceptedRole: "predictor",
          titleVi: "1. Hiện tượng / Bối cảnh",
          titleEn: "1. Core Phenomenon",
          titleZh: "1. 核心现象",
          hintVi: "Đặt hiện tượng trung tâm cần khám phá.",
          hintEn: "Place the central phenomenon being explored.",
          hintZh: "放置待探索的核心现象。",
        },
        {
          id: "slot-proc",
          acceptedRole: "process",
          titleVi: "2. Tiến trình Mã hóa",
          titleEn: "2. Inductive Coding",
          titleZh: "2. 归纳编码过程",
          hintVi: "Đặt bước mã hóa Mở → Trục → Chọn lọc.",
          hintEn: "Place the qualitative coding process here.",
          hintZh: "放置定性编码步骤。",
        },
        {
          id: "slot-y",
          acceptedRole: "outcome",
          titleVi: "3. Cơ chế / Lý thuyết Đầu ra",
          titleEn: "3. Emergent Outcome",
          titleZh: "3. 涌现机制/产出",
          hintVi: "Đặt kết quả hành vi / lý thuyết đầu ra.",
          hintEn: "Place the emergent outcome or theory.",
          hintZh: "放置理论或行为结果。",
        },
      ];
      const vt: VariableTile[] = [
        { id: "tile-y", label: Y, role: "outcome", kind: "variable" },
        { id: "tile-x", label: X, role: "predictor", kind: "variable" },
        {
          id: "tile-proc",
          label: pickTri(lang, QUAL_PROCESS_LABELS[qualDesign] || QUAL_PROCESS_LABELS.grounded),
          role: "process",
          kind: "variable",
        },
      ];
      const as: ArrowSlot[] = [
        { id: "arr-p1", expectedHypId: "P1", shortHint: "X → Coding" },
        { id: "arr-p2", expectedHypId: "P2", shortHint: "Coding → Y" },
      ];
      const ht: HypothesisTile[] = [
        { id: "P2", code: "P2", label: `P2: Coding → ${Y.slice(0, 16)}`, expectedArrowId: "arr-p2", kind: "hypothesis" },
        { id: "P1", code: "P1", label: `P1: ${X.slice(0, 16)} → Coding`, expectedArrowId: "arr-p1", kind: "hypothesis" },
      ];
      return { slots: s, varTiles: vt, arrowSlots: as, hypTiles: ht, puzzleKey: key };
    }

    if (quanDesign === "moderation") {
      const s: ModelSlot[] = [
        {
          id: "slot-x",
          acceptedRole: "predictor",
          titleVi: "Biến Độc lập (X)",
          titleEn: "Predictor (X)",
          titleZh: "自变量 (X)",
          hintVi: "Biến nguyên nhân tác động đến Y.",
          hintEn: "Primary independent variable.",
          hintZh: "核心自变量。",
        },
        {
          id: "slot-w",
          acceptedRole: "moderator",
          titleVi: "Biến Điều tiết (W)",
          titleEn: "Moderator (W)",
          titleZh: "调节变量 (W)",
          hintVi: "Biến điều tiết mối quan hệ X → Y.",
          hintEn: "Moderates the X → Y slope.",
          hintZh: "调节 X → Y 关系强弱。",
        },
        {
          id: "slot-y",
          acceptedRole: "outcome",
          titleVi: "Biến Phụ thuộc (Y)",
          titleEn: "Outcome (Y)",
          titleZh: "因变量 (Y)",
          hintVi: "Biến kết quả cuối cùng.",
          hintEn: "Final dependent variable.",
          hintZh: "最终结果变量。",
        },
      ];
      const vt: VariableTile[] = [
        { id: "tile-w", label: W, role: "moderator", kind: "variable" },
        { id: "tile-y", label: Y, role: "outcome", kind: "variable" },
        { id: "tile-x", label: X, role: "predictor", kind: "variable" },
      ];
      const as: ArrowSlot[] = [
        { id: "arr-h1", expectedHypId: "H1", shortHint: "X → Y" },
        { id: "arr-h2", expectedHypId: "H2", shortHint: "W → Y" },
        { id: "arr-h3", expectedHypId: "H3", shortHint: "X × W → Y" },
      ];
      const ht: HypothesisTile[] = [
        { id: "H3", code: "H3", label: `H3: ${X.slice(0, 12)} × ${W.slice(0, 12)} → Y`, expectedArrowId: "arr-h3", kind: "hypothesis" },
        { id: "H1", code: "H1", label: `H1: ${X.slice(0, 14)} → ${Y.slice(0, 14)}`, expectedArrowId: "arr-h1", kind: "hypothesis" },
        { id: "H2", code: "H2", label: `H2: ${W.slice(0, 14)} → ${Y.slice(0, 14)}`, expectedArrowId: "arr-h2", kind: "hypothesis" },
      ];
      return { slots: s, varTiles: vt, arrowSlots: as, hypTiles: ht, puzzleKey: key };
    }

    if (quanDesign === "experiment") {
      const s: ModelSlot[] = [
        {
          id: "slot-x",
          acceptedRole: "predictor",
          titleVi: "1. Biến Can thiệp (X)",
          titleEn: "1. Treatment (X)",
          titleZh: "1. 实验干预 (X)",
          hintVi: "Yếu tố chủ động thao tác (Cao vs Thấp).",
          hintEn: "Actively manipulated factor.",
          hintZh: "主动操纵条件。",
        },
        {
          id: "slot-proc",
          acceptedRole: "process",
          titleVi: "2. Phân nhóm Ngẫu nhiên",
          titleEn: "2. Randomization A/B",
          titleZh: "2. 随机分组 A/B",
          hintVi: "Chia ngẫu nhiên nhóm A/B.",
          hintEn: "Random assignment A/B.",
          hintZh: "随机分配实验与对照组。",
        },
        {
          id: "slot-y",
          acceptedRole: "outcome",
          titleVi: "3. Kết quả Đo lường (Y)",
          titleEn: "3. Measured Outcome (Y)",
          titleZh: "3. 测量结果 (Y)",
          hintVi: "Kết quả so sánh giữa 2 nhóm.",
          hintEn: "Outcome compared across A/B.",
          hintZh: "对比两组差异的因变量。",
        },
      ];
      const vt: VariableTile[] = [
        {
          id: "tile-proc",
          label: tx({ vi: "Phân nhóm ngẫu nhiên A/B", en: "Random Assignment A/B", zh: "随机分配实验/对照组" }),
          role: "process",
          kind: "variable",
        },
        { id: "tile-y", label: Y, role: "outcome", kind: "variable" },
        { id: "tile-x", label: X, role: "predictor", kind: "variable" },
      ];
      const as: ArrowSlot[] = [
        { id: "arr-h2", expectedHypId: "H2", shortHint: "Manipulation Check" },
        { id: "arr-h1", expectedHypId: "H1", shortHint: "Treatment → Y" },
      ];
      const ht: HypothesisTile[] = [
        { id: "H1", code: "H1", label: `H1: A/B (${X.slice(0, 12)}) → ${Y.slice(0, 12)}`, expectedArrowId: "arr-h1", kind: "hypothesis" },
        { id: "H2", code: "H2", label: `H2: Manipulation Check (${X.slice(0, 12)})`, expectedArrowId: "arr-h2", kind: "hypothesis" },
      ];
      return { slots: s, varTiles: vt, arrowSlots: as, hypTiles: ht, puzzleKey: key };
    }

    // Default: PLS-SEM Parallel Mediation (5 Variable Slots + 6 Hypothesis Arrow Slots H1..H6)
    const s: ModelSlot[] = [
      {
        id: "slot-x",
        acceptedRole: "predictor",
        titleVi: "Biến Độc lập (X)",
        titleEn: "Predictor (X)",
        titleZh: "自变量 (X)",
        hintVi: "Biến khởi phát ở bên trái mô hình.",
        hintEn: "Exogenous predictor on the left.",
        hintZh: "左侧外生前因变量。",
      },
      {
        id: "slot-m1",
        acceptedRole: "mediator",
        titleVi: "Trung gian M1 (Nhánh trên)",
        titleEn: "Mediator M1 (Top)",
        titleZh: "中介 M1（上路）",
        hintVi: "Biến trung gian nhánh 1 (gắn với H1 & H4).",
        hintEn: "Top mediator branch (linked to H1 & H4).",
        hintZh: "上路中介（连接 H1 与 H4）。",
      },
      {
        id: "slot-m2",
        acceptedRole: "mediator",
        titleVi: "Trung gian M2 (Nhánh giữa)",
        titleEn: "Mediator M2 (Middle)",
        titleZh: "中介 M2（中路）",
        hintVi: "Biến trung gian nhánh 2 (gắn với H2 & H5).",
        hintEn: "Middle mediator branch (linked to H2 & H5).",
        hintZh: "中路中介（连接 H2 与 H5）。",
      },
      {
        id: "slot-m3",
        acceptedRole: "mediator",
        titleVi: "Trung gian M3 (Nhánh dưới)",
        titleEn: "Mediator M3 (Bottom)",
        titleZh: "中介 M3（下路）",
        hintVi: "Biến trung gian nhánh 3 (gắn với H3 & H6).",
        hintEn: "Bottom mediator branch (linked to H3 & H6).",
        hintZh: "下路中介（连接 H3 与 H6）。",
      },
      {
        id: "slot-y",
        acceptedRole: "outcome",
        titleVi: "Biến Phụ thuộc (Y)",
        titleEn: "Outcome (Y)",
        titleZh: "因变量 (Y)",
        hintVi: "Biến kết quả cuối cùng bên phải.",
        hintEn: "Endogenous outcome on the right.",
        hintZh: "右侧最终结果变量。",
      },
    ];
    const vt: VariableTile[] = [
      { id: "tile-m2", label: m2, role: "mediator", kind: "variable" },
      { id: "tile-y", label: Y, role: "outcome", kind: "variable" },
      { id: "tile-m1", label: m1, role: "mediator", kind: "variable" },
      { id: "tile-x", label: X, role: "predictor", kind: "variable" },
      { id: "tile-m3", label: m3, role: "mediator", kind: "variable" },
    ];
    const as: ArrowSlot[] = [
      { id: "arr-h1", expectedHypId: "H1", shortHint: "X → M1" },
      { id: "arr-h2", expectedHypId: "H2", shortHint: "X → M2" },
      { id: "arr-h3", expectedHypId: "H3", shortHint: "X → M3" },
      { id: "arr-h4", expectedHypId: "H4", shortHint: "M1 → Y" },
      { id: "arr-h5", expectedHypId: "H5", shortHint: "M2 → Y" },
      { id: "arr-h6", expectedHypId: "H6", shortHint: "M3 → Y" },
    ];
    // Shuffled hypotheses tray
    const ht: HypothesisTile[] = [
      { id: "H4", code: "H4", label: `H4: M1 → Y (+)`, expectedArrowId: "arr-h4", kind: "hypothesis" },
      { id: "H2", code: "H2", label: `H2: X → M2 (+)`, expectedArrowId: "arr-h2", kind: "hypothesis" },
      { id: "H6", code: "H6", label: `H6: M3 → Y (+)`, expectedArrowId: "arr-h6", kind: "hypothesis" },
      { id: "H1", code: "H1", label: `H1: X → M1 (+)`, expectedArrowId: "arr-h1", kind: "hypothesis" },
      { id: "H5", code: "H5", label: `H5: M2 → Y (+)`, expectedArrowId: "arr-h5", kind: "hypothesis" },
      { id: "H3", code: "H3", label: `H3: X → M3 (+)`, expectedArrowId: "arr-h3", kind: "hypothesis" },
    ];
    return { slots: s, varTiles: vt, arrowSlots: as, hypTiles: ht, puzzleKey: key };
  }, [track, qualDesign, quanDesign, problem, lang, tx]);

  // Placed variables: slotId -> tileId
  const [placedVars, setPlacedVars] = useState<Record<string, string>>({});
  // Placed hypotheses: arrowSlotId -> hypId
  const [placedHyps, setPlacedHyps] = useState<Record<string, string>>({});

  const [selectedItem, setSelectedItem] = useState<{ kind: "variable" | "hypothesis"; id: string } | null>(null);
  const [draggingItem, setDraggingItem] = useState<{ kind: "variable" | "hypothesis"; id: string } | null>(null);
  const [showHint, setShowHint] = useState<boolean>(false);

  useEffect(() => {
    setPlacedVars({});
    setPlacedHyps({});
    setSelectedItem(null);
    setShowHint(false);
  }, [puzzleKey]);

  const placedVarIds = useMemo(() => new Set(Object.values(placedVars)), [placedVars]);
  const unplacedVars = useMemo(() => varTiles.filter((t) => !placedVarIds.has(t.id)), [varTiles, placedVarIds]);

  const placedHypIds = useMemo(() => new Set(Object.values(placedHyps)), [placedHyps]);
  const unplacedHyps = useMemo(() => hypTiles.filter((h) => !placedHypIds.has(h.id)), [hypTiles, placedHypIds]);

  // Evaluate both Variables AND Hypothesis Arrows
  const evalState = useMemo(() => {
    const varStatus: Record<string, "empty" | "correct" | "wrong"> = {};
    const arrowStatus: Record<string, "empty" | "correct" | "wrong"> = {};
    let correctVars = 0;
    let wrongVars = 0;
    let correctHyps = 0;
    let wrongHyps = 0;

    for (const s of slots) {
      const tId = placedVars[s.id];
      if (!tId) {
        varStatus[s.id] = "empty";
      } else {
        const tile = varTiles.find((t) => t.id === tId);
        if (tile && tile.role === s.acceptedRole) {
          varStatus[s.id] = "correct";
          correctVars += 1;
        } else {
          varStatus[s.id] = "wrong";
          wrongVars += 1;
        }
      }
    }

    for (const a of arrowSlots) {
      const hId = placedHyps[a.id];
      if (!hId) {
        arrowStatus[a.id] = "empty";
      } else if (hId === a.expectedHypId) {
        arrowStatus[a.id] = "correct";
        correctHyps += 1;
      } else {
        arrowStatus[a.id] = "wrong";
        wrongHyps += 1;
      }
    }

    const totalCorrect = correctVars + correctHyps;
    const totalSlots = slots.length + arrowSlots.length;
    const totalWrong = wrongVars + wrongHyps;
    const isCompleteValid = totalCorrect === totalSlots && totalWrong === 0;

    return {
      varStatus,
      arrowStatus,
      correctVars,
      correctHyps,
      totalCorrect,
      totalSlots,
      totalWrong,
      isCompleteValid,
    };
  }, [slots, varTiles, placedVars, arrowSlots, placedHyps]);

  useEffect(() => {
    onValidChange(evalState.isCompleteValid);
  }, [evalState.isCompleteValid, onValidChange]);

  const assignVarToSlot = (slotId: string, tileId: string) => {
    setPlacedVars((prev) => {
      const next = { ...prev };
      for (const k of Object.keys(next)) {
        if (next[k] === tileId) delete next[k];
      }
      next[slotId] = tileId;
      return next;
    });
    setSelectedItem(null);
    setDraggingItem(null);
  };

  const assignHypToArrow = (arrowId: string, hypId: string) => {
    setPlacedHyps((prev) => {
      const next = { ...prev };
      for (const k of Object.keys(next)) {
        if (next[k] === hypId) delete next[k];
      }
      next[arrowId] = hypId;
      return next;
    });
    setSelectedItem(null);
    setDraggingItem(null);
  };

  const handleAutoSolve = () => {
    const nextVars: Record<string, string> = {};
    const used = new Set<string>();
    for (const s of slots) {
      const match = varTiles.find((t) => t.role === s.acceptedRole && !used.has(t.id));
      if (match) {
        nextVars[s.id] = match.id;
        used.add(match.id);
      }
    }
    const nextHyps: Record<string, string> = {};
    for (const a of arrowSlots) {
      nextHyps[a.id] = a.expectedHypId;
    }
    setPlacedVars(nextVars);
    setPlacedHyps(nextHyps);
    setSelectedItem(null);
  };

  const pickSlotTitle = (s: ModelSlot) =>
    lang === "zh" ? s.titleZh : lang === "en" ? s.titleEn : s.titleVi;
  const pickSlotHint = (s: ModelSlot) =>
    lang === "zh" ? s.hintZh : lang === "en" ? s.hintEn : s.hintVi;

  const renderVarSlot = (s: ModelSlot) => {
    const status = evalState.varStatus[s.id];
    const tId = placedVars[s.id];
    const tile = tId ? varTiles.find((t) => t.id === tId) : null;
    const isVarActive = selectedItem?.kind === "variable" || draggingItem?.kind === "variable";

    const borderStyle =
      status === "correct"
        ? "border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/40 ring-2 ring-emerald-500/20"
        : status === "wrong"
          ? "border-rose-500 bg-rose-50/80 dark:bg-rose-950/40 ring-2 ring-rose-500/20"
          : isVarActive
            ? "border-indigo-400 border-dashed bg-indigo-50/40 dark:bg-indigo-950/20"
            : "border-slate-300 dark:border-slate-700 border-dashed bg-white dark:bg-slate-900/70";

    return (
      <div
        key={s.id}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const payload = e.dataTransfer.getData("text/plain");
          if (payload.startsWith("var:")) {
            assignVarToSlot(s.id, payload.slice(4));
          } else if (draggingItem?.kind === "variable") {
            assignVarToSlot(s.id, draggingItem.id);
          }
        }}
        onClick={() => {
          if (selectedItem?.kind === "variable") {
            assignVarToSlot(s.id, selectedItem.id);
          } else if (tile) {
            setPlacedVars((prev) => {
              const next = { ...prev };
              delete next[s.id];
              return next;
            });
          }
        }}
        className={`p-3 rounded-xl border-2 transition-all cursor-pointer min-h-[78px] flex flex-col justify-between ${borderStyle}`}
      >
        <div className="flex items-center justify-between gap-1">
          <span className="text-[10px] font-mono uppercase font-bold text-slate-500 dark:text-slate-400 truncate">
            {pickSlotTitle(s)}
          </span>
          {status === "correct" && <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />}
          {status === "wrong" && <XCircle size={14} className="text-rose-600 shrink-0" />}
        </div>

        {tile ? (
          <div className="mt-1">
            <div
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData("text/plain", `var:${tile.id}`);
                setDraggingItem({ kind: "variable", id: tile.id });
              }}
              className={`px-2 py-1.5 rounded-lg text-[11px] font-bold flex items-center justify-between gap-1 ${
                status === "correct" ? "bg-emerald-600 text-white" : "bg-rose-600 text-white"
              }`}
            >
              <span className="truncate">{tile.label}</span>
              <span className="text-[10px] opacity-80 shrink-0">×</span>
            </div>
            {status === "wrong" && (
              <p className="text-[9px] text-rose-700 dark:text-rose-300 font-semibold mt-0.5">
                {tx({ vi: "Sai vị trí biến!", en: "Wrong variable slot!", zh: "变量位置错误！" })}
              </p>
            )}
          </div>
        ) : (
          <div className="mt-1.5 text-[10px] text-slate-400 italic">
            {tx({ vi: "Thả biến vào đây...", en: "Drop variable...", zh: "拖入变量……" })}
          </div>
        )}

        {showHint && status !== "correct" && (
          <div className="mt-1 text-[9px] text-indigo-600 dark:text-indigo-400">💡 {pickSlotHint(s)}</div>
        )}
      </div>
    );
  };

  const renderArrowSlot = (arrowId: string, vertical = false) => {
    const slot = arrowSlots.find((a) => a.id === arrowId);
    if (!slot) return null;
    const status = evalState.arrowStatus[arrowId];
    const hId = placedHyps[arrowId];
    const hyp = hId ? hypTiles.find((h) => h.id === hId) : null;
    const isHypActive = selectedItem?.kind === "hypothesis" || draggingItem?.kind === "hypothesis";

    const pillStyle =
      status === "correct"
        ? "border-emerald-500 bg-emerald-600 text-white shadow-xs"
        : status === "wrong"
          ? "border-rose-500 bg-rose-600 text-white shadow-xs"
          : isHypActive
            ? "border-amber-400 border-dashed bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300"
            : "border-slate-300 dark:border-slate-700 border-dashed bg-white dark:bg-slate-900 text-slate-400";

    const lineColor =
      status === "correct"
        ? "bg-emerald-500"
        : status === "wrong"
          ? "bg-rose-500"
          : "bg-slate-300 dark:bg-slate-700";

    return (
      <div
        key={arrowId}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const payload = e.dataTransfer.getData("text/plain");
          if (payload.startsWith("hyp:")) {
            assignHypToArrow(arrowId, payload.slice(4));
          } else if (draggingItem?.kind === "hypothesis") {
            assignHypToArrow(arrowId, draggingItem.id);
          }
        }}
        onClick={() => {
          if (selectedItem?.kind === "hypothesis") {
            assignHypToArrow(arrowId, selectedItem.id);
          } else if (hyp) {
            setPlacedHyps((prev) => {
              const next = { ...prev };
              delete next[arrowId];
              return next;
            });
          }
        }}
        className={`flex ${vertical ? "flex-col" : "flex-row"} items-center justify-center gap-1 cursor-pointer select-none py-1`}
        title={slot.shortHint}
      >
        <div className={vertical ? `w-0.5 h-3 ${lineColor}` : `h-0.5 flex-1 min-w-[10px] ${lineColor}`} />
        <div
          className={`px-2 py-1 rounded-full border-2 text-[10px] font-mono font-extrabold inline-flex items-center gap-1 transition-all whitespace-nowrap ${pillStyle}`}
        >
          {hyp ? (
            <>
              <span>{hyp.code}</span>
              {status === "correct" ? <CheckCircle2 size={11} /> : <XCircle size={11} />}
            </>
          ) : (
            <span>{showHint ? slot.expectedHypId : "H?"}</span>
          )}
        </div>
        <div className={vertical ? `w-0.5 h-3 ${lineColor}` : `h-0.5 flex-1 min-w-[10px] ${lineColor}`} />
        {!vertical && (
          <ArrowRight
            size={14}
            className={
              status === "correct"
                ? "text-emerald-500 shrink-0 -ml-1.5"
                : status === "wrong"
                  ? "text-rose-500 shrink-0 -ml-1.5"
                  : "text-slate-400 shrink-0 -ml-1.5"
            }
          />
        )}
      </div>
    );
  };

  const isMediationLayout = slots.length === 5;
  const isModerationLayout = track !== "qualitative" && quanDesign === "moderation";

  return (
    <div
      className={`rounded-2xl border-2 p-4 sm:p-5 space-y-4 transition-colors ${
        evalState.isCompleteValid
          ? "border-emerald-500 bg-emerald-50/30 dark:bg-emerald-950/15"
          : evalState.totalWrong > 0
            ? "border-rose-400 bg-rose-50/20 dark:bg-rose-950/10"
            : "border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/50"
      }`}
    >
      {/* Top Status Banner */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {evalState.isCompleteValid ? (
            <Unlock size={16} className="text-emerald-600" />
          ) : (
            <Lock size={16} className="text-amber-500" />
          )}
          <span className="text-xs sm:text-sm font-bold">
            {evalState.isCompleteValid
              ? tx({
                  vi: "Chính xác 100%! Cả Biến số và Mũi tên Giả thuyết đều đúng — Đã mở khóa Bước 04!",
                  en: "100% Correct! All Variables & Hypothesis Arrows verified — Step 04 Unlocked!",
                  zh: "100% 正确！所有变量与假设箭头均验证通过——已解锁第 04 步！",
                })
              : tx({
                  vi: `Lắp ráp Biến (${evalState.correctVars}/${slots.length}) & Mũi tên Giả thuyết (${evalState.correctHyps}/${arrowSlots.length}) để mở khóa Bước 04`,
                  en: `Assemble Variables (${evalState.correctVars}/${slots.length}) & Hypothesis Arrows (${evalState.correctHyps}/${arrowSlots.length}) to unlock Step 04`,
                  zh: `拼装变量（${evalState.correctVars}/${slots.length}）与假设箭头（${evalState.correctHyps}/${arrowSlots.length}）以解锁第 04 步`,
                })}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowHint((v) => !v)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 cursor-pointer"
          >
            <Lightbulb size={12} />
            {tx({ vi: "Gợi ý", en: "Hint", zh: "提示" })}
          </button>
          <button
            type="button"
            onClick={handleAutoSolve}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 cursor-pointer"
          >
            <Sparkles size={12} />
            {tx({ vi: "Lắp mẫu", en: "Auto-Fill", zh: "自动装配" })}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlacedVars({});
              setPlacedHyps({});
              setSelectedItem(null);
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 cursor-pointer"
          >
            <RotateCcw size={12} />
            {tx({ vi: "Đặt lại", en: "Reset", zh: "重置" })}
          </button>
        </div>
      </div>

      {/* Two Trays side-by-side: 1. Variable Tray | 2. Hypothesis Arrow Tray */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-3">
        {/* Tray 1: Variables */}
        <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div className="text-[10px] font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400 font-bold mb-2">
            {tx({
              vi: "1. Kho Biến số (Kéo thả vào các ô chữ nhật)",
              en: "1. Variable Tiles (Drag into rectangular node slots)",
              zh: "1. 变量池（拖入矩形节点槽位）",
            })}
          </div>
          {unplacedVars.length === 0 ? (
            <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">
              ✓ {tx({ vi: "Đã đặt hết biến lên mô hình.", en: "All variables placed.", zh: "已放置全部变量。" })}
            </div>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {unplacedVars.map((tile) => {
                const isSel = selectedItem?.kind === "variable" && selectedItem.id === tile.id;
                return (
                  <div
                    key={tile.id}
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData("text/plain", `var:${tile.id}`);
                      setDraggingItem({ kind: "variable", id: tile.id });
                      setSelectedItem({ kind: "variable", id: tile.id });
                    }}
                    onDragEnd={() => setDraggingItem(null)}
                    onClick={() =>
                      setSelectedItem(isSel ? null : { kind: "variable", id: tile.id })
                    }
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold border-2 cursor-grab active:cursor-grabbing select-none transition ${
                      isSel
                        ? "bg-indigo-600 text-white border-indigo-600 shadow-xs"
                        : "bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 border-slate-300 dark:border-slate-700 hover:border-indigo-400"
                    }`}
                  >
                    <GripVertical size={12} className="opacity-60" />
                    <span>{tile.label}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Tray 2: Hypothesis Arrows */}
        <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div className="text-[10px] font-mono uppercase tracking-wider text-amber-600 dark:text-amber-400 font-bold mb-2">
            {tx({
              vi: "2. Kho Mũi tên Giả thuyết (Kéo thả vào các ô tròn H? trên mũi tên)",
              en: "2. Hypothesis Arrows (Drag onto the circular H? arrow slots)",
              zh: "2. 假设箭头池（拖入连线上的圆形 H? 槽位）",
            })}
          </div>
          {unplacedHyps.length === 0 ? (
            <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">
              ✓ {tx({ vi: "Đã gắn hết mũi tên giả thuyết.", en: "All hypothesis arrows placed.", zh: "已放置全部假设箭头。" })}
            </div>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {unplacedHyps.map((hyp) => {
                const isSel = selectedItem?.kind === "hypothesis" && selectedItem.id === hyp.id;
                return (
                  <div
                    key={hyp.id}
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData("text/plain", `hyp:${hyp.id}`);
                      setDraggingItem({ kind: "hypothesis", id: hyp.id });
                      setSelectedItem({ kind: "hypothesis", id: hyp.id });
                    }}
                    onDragEnd={() => setDraggingItem(null)}
                    onClick={() =>
                      setSelectedItem(isSel ? null : { kind: "hypothesis", id: hyp.id })
                    }
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-mono font-bold border-2 cursor-grab active:cursor-grabbing select-none transition ${
                      isSel
                        ? "bg-amber-500 text-slate-950 border-amber-500 shadow-xs"
                        : "bg-amber-50/70 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 border-amber-300 dark:border-amber-800 hover:border-amber-500"
                    }`}
                  >
                    <GripVertical size={12} className="opacity-60" />
                    <span>{hyp.label}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* INTERACTIVE LAYERED BLUEPRINT CANVAS (READY FOR COMPLEX Q1 MODELS) */}
      <div
        className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#070B14] p-4 sm:p-5 space-y-4"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(148,163,184,0.22) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      >
        {/* Role Color Legend Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200/80 dark:border-slate-800/80 text-[10px] font-mono">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold">
              ● IV (X)
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 font-bold">
              ● MV (M)
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 font-bold">
              ● MoV (W)
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold">
              ● DV (Y)
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 font-bold">
              ● CV
            </span>
          </div>
          <span className="text-slate-400">
            {tx({
              vi: "Khung mô hình đa tầng (sẵn sàng mở rộng cho bài báo Q1)",
              en: "Layered Structural Blueprint (Q1-extensible)",
              zh: "多层结构模型画布（支持扩展复杂 Q1 模型）",
            })}
          </span>
        </div>

        {/* Core Structural Flow */}
        {isMediationLayout ? (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 items-center">
            <div className="md:col-span-3 space-y-1">
              <div className="text-[9px] font-mono uppercase tracking-wider text-indigo-500 font-bold text-center">
                {tx({ vi: "Tầng 1 · Biến Độc lập", en: "Layer 1 · Predictors", zh: "第 1 层 · 自变量" })}
              </div>
              {renderVarSlot(slots[0])}
            </div>

            <div className="md:col-span-6 space-y-2.5">
              <div className="text-[9px] font-mono uppercase tracking-wider text-purple-500 font-bold text-center">
                {tx({ vi: "Tầng 2 · Cơ chế Trung gian & Mũi tên Giả thuyết", en: "Layer 2 · Mediators & Hypothesis Paths", zh: "第 2 层 · 中介机制与假设路径" })}
              </div>
              <div className="grid grid-cols-12 items-center gap-1.5">
                <div className="col-span-3">{renderArrowSlot("arr-h1")}</div>
                <div className="col-span-6">{renderVarSlot(slots[1])}</div>
                <div className="col-span-3">{renderArrowSlot("arr-h4")}</div>
              </div>
              <div className="grid grid-cols-12 items-center gap-1.5">
                <div className="col-span-3">{renderArrowSlot("arr-h2")}</div>
                <div className="col-span-6">{renderVarSlot(slots[2])}</div>
                <div className="col-span-3">{renderArrowSlot("arr-h5")}</div>
              </div>
              <div className="grid grid-cols-12 items-center gap-1.5">
                <div className="col-span-3">{renderArrowSlot("arr-h3")}</div>
                <div className="col-span-6">{renderVarSlot(slots[3])}</div>
                <div className="col-span-3">{renderArrowSlot("arr-h6")}</div>
              </div>
            </div>

            <div className="md:col-span-3 space-y-1">
              <div className="text-[9px] font-mono uppercase tracking-wider text-emerald-500 font-bold text-center">
                {tx({ vi: "Tầng 3 · Biến Kết quả", en: "Layer 3 · Outcomes", zh: "第 3 层 · 结果变量" })}
              </div>
              {renderVarSlot(slots[4])}
            </div>
          </div>
        ) : isModerationLayout ? (
          <div className="space-y-2">
            <div className="text-[9px] font-mono uppercase tracking-wider text-amber-500 font-bold text-center">
              {tx({ vi: "Tầng Điều tiết (Boundary Condition Layer)", en: "Moderator / Boundary Condition Layer", zh: "调节变量层（边界条件）" })}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-2 items-center">
              <div className="md:col-span-4" />
              <div className="md:col-span-4">{renderVarSlot(slots[1])}</div>
              <div className="md:col-span-4 flex items-center justify-center">
                {renderArrowSlot("arr-h2")}
              </div>
            </div>
            <div className="flex justify-center">{renderArrowSlot("arr-h3", true)}</div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-2 items-center">
              <div className="md:col-span-4">{renderVarSlot(slots[0])}</div>
              <div className="md:col-span-4">{renderArrowSlot("arr-h1")}</div>
              <div className="md:col-span-4">{renderVarSlot(slots[2])}</div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col md:flex-row items-stretch md:items-center gap-2">
            <div className="flex-1">{renderVarSlot(slots[0])}</div>
            <div className="md:w-28 shrink-0">{renderArrowSlot(arrowSlots[0].id)}</div>
            <div className="flex-1">{renderVarSlot(slots[1])}</div>
            <div className="md:w-28 shrink-0">{renderArrowSlot(arrowSlots[1].id)}</div>
            <div className="flex-1">{renderVarSlot(slots[2])}</div>
          </div>
        )}

        {/* Bottom Control Variables Band (CV -> Y) */}
        <div
          className={`pt-3 border-t border-dashed border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px] ${
            track === "qualitative" ? "opacity-45" : ""
          }`}
        >
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300">
              {tx({ vi: "Biến Kiểm soát (CV)", en: "Control Variables (CV)", zh: "控制变量 (CV)" })}
            </span>
            <span className="text-slate-600 dark:text-slate-300 font-medium">
              {track === "qualitative"
                ? "N/A"
                : tx({
                    vi: "Tuổi · Giới tính · Thu nhập / Kinh nghiệm ┄┄▶ Biến Phụ thuộc (Y)",
                    en: "Age · Gender · Income / Tenure ┄┄▶ Dependent Variable (Y)",
                    zh: "年龄 · 性别 · 收入/经验 ┄┄▶ 因变量 (Y)",
                  })}
            </span>
          </div>
          <span className="text-[10px] font-mono text-slate-400">
            {track === "qualitative"
              ? "Qualitative Inductive"
              : tx({ vi: "Đường nét đứt = Kiểm soát ngoại sinh", en: "Dashed = Covariate control", zh: "虚线 = 协变量控制" })}
          </span>
        </div>
      </div>
    </div>
  );
}

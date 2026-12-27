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
import type {
  ParsedResearchProblem,
  ResearchTrack,
  QuanDesignId,
} from "@/lib/research-simulation-engine";

export type SlotRole = "predictor" | "mediator" | "moderator" | "process" | "outcome";

interface VariableTile {
  id: string;
  label: string;
  role: SlotRole;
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

interface InteractiveModelAssemblerProps {
  problem: ParsedResearchProblem;
  track: ResearchTrack;
  quanDesign: QuanDesignId;
  onValidChange: (isValid: boolean) => void;
}

export default function InteractiveModelAssembler({
  problem,
  track,
  quanDesign,
  onValidChange,
}: InteractiveModelAssemblerProps) {
  const { lang, tx } = useLanguage();

  // Determine active puzzle structure based on track & design
  const { slots, tiles, puzzleKey } = useMemo(() => {
    const key = `${track}|${quanDesign}|${problem.factorX}|${problem.outcomeY}|${problem.suggestedMediators.join(",")}|${problem.suggestedModerator}`;

    if (track === "qualitative") {
      const s: ModelSlot[] = [
        {
          id: "slot-x",
          acceptedRole: "predictor",
          titleVi: "1. Hiện tượng / Bối cảnh (Đầu vào)",
          titleEn: "1. Core Phenomenon (Input)",
          titleZh: "1. 核心现象（输入）",
          hintVi: "Đặt yếu tố/hiện tượng trung tâm cần khám phá.",
          hintEn: "Place the central phenomenon being explored.",
          hintZh: "放置待探索的核心现象。",
        },
        {
          id: "slot-proc",
          acceptedRole: "process",
          titleVi: "2. Tiến trình Mã hóa Quy nạp",
          titleEn: "2. Inductive Coding Process",
          titleZh: "2. 归纳编码过程",
          hintVi: "Đặt bước phân tích định tính (Mã hóa Mở → Trục → Chọn lọc).",
          hintEn: "Place the qualitative coding process here.",
          hintZh: "放置定性编码分析步骤。",
        },
        {
          id: "slot-y",
          acceptedRole: "outcome",
          titleVi: "3. Cơ chế / Lý thuyết Đầu ra",
          titleEn: "3. Emergent Mechanism / Outcome",
          titleZh: "3. 涌现机制/理论产出",
          hintVi: "Đặt kết quả hành vi / lý thuyết cần giải thích.",
          hintEn: "Place the target outcome or emergent theory.",
          hintZh: "放置需要解释的结果或理论产出。",
        },
      ];
      const t: VariableTile[] = [
        { id: "tile-y", label: problem.outcomeY, role: "outcome" },
        { id: "tile-x", label: problem.factorX, role: "predictor" },
        {
          id: "tile-proc",
          label: tx({ vi: "Mã hóa Mở → Trục → Chọn lọc", en: "Open → Axial → Selective Coding", zh: "开放 → 主轴 → 选择性编码" }),
          role: "process",
        },
      ];
      return { slots: s, tiles: t, puzzleKey: key };
    }

    if (track === "quantitative" && quanDesign === "moderation") {
      const s: ModelSlot[] = [
        {
          id: "slot-x",
          acceptedRole: "predictor",
          titleVi: "Biến Độc lập (X)",
          titleEn: "Predictor (X)",
          titleZh: "自变量 (X)",
          hintVi: "Biến nguyên nhân tác động trực tiếp đến Y.",
          hintEn: "The primary independent variable driving Y.",
          hintZh: "直接作用于 Y 的核心自变量。",
        },
        {
          id: "slot-w",
          acceptedRole: "moderator",
          titleVi: "Biến Điều tiết (W)",
          titleEn: "Moderator (W)",
          titleZh: "调节变量 (W)",
          hintVi: "Biến làm mạnh lên hoặc yếu đi mối quan hệ X → Y.",
          hintEn: "Variable that strengthens or weakens X → Y.",
          hintZh: "增强或削弱 X → Y 关系的边界条件变量。",
        },
        {
          id: "slot-y",
          acceptedRole: "outcome",
          titleVi: "Biến Phụ thuộc (Y)",
          titleEn: "Outcome (Y)",
          titleZh: "因变量 (Y)",
          hintVi: "Biến kết quả cuối cùng cần giải thích.",
          hintEn: "The final dependent variable to explain.",
          hintZh: "最终需要解释的结果因变量。",
        },
      ];
      const t: VariableTile[] = [
        { id: "tile-w", label: problem.suggestedModerator, role: "moderator" },
        { id: "tile-y", label: problem.outcomeY, role: "outcome" },
        { id: "tile-x", label: problem.factorX, role: "predictor" },
      ];
      return { slots: s, tiles: t, puzzleKey: key };
    }

    if (track === "quantitative" && quanDesign === "experiment") {
      const s: ModelSlot[] = [
        {
          id: "slot-x",
          acceptedRole: "predictor",
          titleVi: "1. Biến Can thiệp (Treatment X)",
          titleEn: "1. Manipulated Factor (X)",
          titleZh: "1. 实验干预变量 (X)",
          hintVi: "Yếu tố được nhà nghiên cứu chủ động thay đổi (Cao vs Thấp).",
          hintEn: "The factor actively manipulated across scenarios.",
          hintZh: "研究者主动操纵的实验条件（高 vs 低）。",
        },
        {
          id: "slot-proc",
          acceptedRole: "process",
          titleVi: "2. Phân bổ Ngẫu nhiên (A/B)",
          titleEn: "2. Random Assignment (A/B)",
          titleZh: "2. 随机分组（A/B 对照）",
          hintVi: "Bước chia ngẫu nhiên nhóm Thực nghiệm & Đối chứng để loại biến nhiễu.",
          hintEn: "Randomization removes confounding bias.",
          hintZh: "随机分配实验组与对照组以排除混杂偏差。",
        },
        {
          id: "slot-y",
          acceptedRole: "outcome",
          titleVi: "3. Biến Kết quả Đo lường (Y)",
          titleEn: "3. Measured Outcome (Y)",
          titleZh: "3. 测量结果变量 (Y)",
          hintVi: "Kết quả so sánh giữa nhóm A và nhóm B.",
          hintEn: "Outcome compared across Group A and Group B.",
          hintZh: "用于对比 A/B 两组差异的因变量。",
        },
      ];
      const t: VariableTile[] = [
        {
          id: "tile-proc",
          label: tx({ vi: "Phân nhóm ngẫu nhiên A/B", en: "Random Assignment A/B", zh: "随机分配实验/对照组" }),
          role: "process",
        },
        { id: "tile-y", label: problem.outcomeY, role: "outcome" },
        { id: "tile-x", label: problem.factorX, role: "predictor" },
      ];
      return { slots: s, tiles: t, puzzleKey: key };
    }

    // Default: PLS-SEM Parallel Mediation (Quantitative pls-mediation OR Mixed Methods)
    const s: ModelSlot[] = [
      {
        id: "slot-x",
        acceptedRole: "predictor",
        titleVi: "Biến Độc lập (X)",
        titleEn: "Independent Var (X)",
        titleZh: "自变量 (X)",
        hintVi: "Biến khởi phát tác động ở đầu bên trái mô hình.",
        hintEn: "Exogenous predictor at the left of the model.",
        hintZh: "位于模型左侧的外生前因变量。",
      },
      {
        id: "slot-m1",
        acceptedRole: "mediator",
        titleVi: "Biến Trung gian M1",
        titleEn: "Mediator M1",
        titleZh: "中介变量 M1",
        hintVi: "1 trong 3 biến nhận thức/tâm lý truyền dẫn tác động từ X sang Y.",
        hintEn: "One of the 3 parallel mediating mechanisms.",
        hintZh: "传导 X 到 Y 效应的 3 个并行中介之一。",
      },
      {
        id: "slot-m2",
        acceptedRole: "mediator",
        titleVi: "Biến Trung gian M2",
        titleEn: "Mediator M2",
        titleZh: "中介变量 M2",
        hintVi: "1 trong 3 biến nhận thức/tâm lý truyền dẫn tác động từ X sang Y.",
        hintEn: "One of the 3 parallel mediating mechanisms.",
        hintZh: "传导 X 到 Y 效应的 3 个并行中介之一。",
      },
      {
        id: "slot-m3",
        acceptedRole: "mediator",
        titleVi: "Biến Trung gian M3",
        titleEn: "Mediator M3",
        titleZh: "中介变量 M3",
        hintVi: "1 trong 3 biến nhận thức/tâm lý truyền dẫn tác động từ X sang Y.",
        hintEn: "One of the 3 parallel mediating mechanisms.",
        hintZh: "传导 X 到 Y 效应的 3 个并行中介之一。",
      },
      {
        id: "slot-y",
        acceptedRole: "outcome",
        titleVi: "Biến Phụ thuộc (Y)",
        titleEn: "Dependent Var (Y)",
        titleZh: "因变量 (Y)",
        hintVi: "Biến kết quả cuối cùng nằm ở đầu bên phải mô hình.",
        hintEn: "Endogenous outcome at the right of the model.",
        hintZh: "位于模型右侧的最终结果变量。",
      },
    ];
    // Deterministic shuffled order so the user genuinely has to assemble!
    const t: VariableTile[] = [
      { id: "tile-m2", label: problem.suggestedMediators[1], role: "mediator" },
      { id: "tile-y", label: problem.outcomeY, role: "outcome" },
      { id: "tile-m1", label: problem.suggestedMediators[0], role: "mediator" },
      { id: "tile-x", label: problem.factorX, role: "predictor" },
      { id: "tile-m3", label: problem.suggestedMediators[2], role: "mediator" },
    ];
    return { slots: s, tiles: t, puzzleKey: key };
  }, [track, quanDesign, problem, tx]);

  // Map: slotId -> tileId
  const [placed, setPlaced] = useState<Record<string, string>>({});
  const [selectedTileId, setSelectedTileId] = useState<string | null>(null);
  const [draggingTileId, setDraggingTileId] = useState<string | null>(null);
  const [showHint, setShowHint] = useState<boolean>(false);

  // Reset puzzle when topic/track/design changes
  useEffect(() => {
    setPlaced({});
    setSelectedTileId(null);
    setShowHint(false);
  }, [puzzleKey]);

  const placedTileIds = useMemo(() => new Set(Object.values(placed)), [placed]);
  const unplacedTiles = useMemo(
    () => tiles.filter((t) => !placedTileIds.has(t.id)),
    [tiles, placedTileIds],
  );

  // Evaluate each slot
  const slotStatus = useMemo(() => {
    const map: Record<string, "empty" | "correct" | "wrong"> = {};
    let correctCount = 0;
    let wrongCount = 0;
    for (const s of slots) {
      const tId = placed[s.id];
      if (!tId) {
        map[s.id] = "empty";
      } else {
        const tile = tiles.find((t) => t.id === tId);
        if (tile && tile.role === s.acceptedRole) {
          map[s.id] = "correct";
          correctCount += 1;
        } else {
          map[s.id] = "wrong";
          wrongCount += 1;
        }
      }
    }
    const isCompleteValid = correctCount === slots.length && wrongCount === 0;
    return { map, correctCount, wrongCount, isCompleteValid };
  }, [slots, placed, tiles]);

  // Notify parent whenever validity changes
  useEffect(() => {
    onValidChange(slotStatus.isCompleteValid);
  }, [slotStatus.isCompleteValid, onValidChange]);

  const assignTileToSlot = (slotId: string, tileId: string) => {
    setPlaced((prev) => {
      const next = { ...prev };
      // Remove tile from any other slot it might currently occupy
      for (const k of Object.keys(next)) {
        if (next[k] === tileId) delete next[k];
      }
      next[slotId] = tileId;
      return next;
    });
    setSelectedTileId(null);
    setDraggingTileId(null);
  };

  const clearSlot = (slotId: string) => {
    setPlaced((prev) => {
      const next = { ...prev };
      delete next[slotId];
      return next;
    });
  };

  const handleAutoSolve = () => {
    const next: Record<string, string> = {};
    const used = new Set<string>();
    for (const s of slots) {
      const match = tiles.find((t) => t.role === s.acceptedRole && !used.has(t.id));
      if (match) {
        next[s.id] = match.id;
        used.add(match.id);
      }
    }
    setPlaced(next);
    setSelectedTileId(null);
  };

  const pickSlotTitle = (s: ModelSlot) =>
    lang === "zh" ? s.titleZh : lang === "en" ? s.titleEn : s.titleVi;
  const pickSlotHint = (s: ModelSlot) =>
    lang === "zh" ? s.hintZh : lang === "en" ? s.hintEn : s.hintVi;

  const renderSlotCard = (s: ModelSlot) => {
    const status = slotStatus.map[s.id];
    const tId = placed[s.id];
    const tile = tId ? tiles.find((t) => t.id === tId) : null;

    const borderStyle =
      status === "correct"
        ? "border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/40 ring-2 ring-emerald-500/25"
        : status === "wrong"
          ? "border-rose-500 bg-rose-50/80 dark:bg-rose-950/40 ring-2 ring-rose-500/25"
          : selectedTileId || draggingTileId
            ? "border-indigo-400 border-dashed bg-indigo-50/40 dark:bg-indigo-950/20"
            : "border-slate-300 dark:border-slate-700 border-dashed bg-white dark:bg-slate-900/70";

    return (
      <div
        key={s.id}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const droppedId = e.dataTransfer.getData("text/plain") || draggingTileId;
          if (droppedId) assignTileToSlot(s.id, droppedId);
        }}
        onClick={() => {
          if (selectedTileId) {
            assignTileToSlot(s.id, selectedTileId);
          } else if (tile) {
            clearSlot(s.id);
          }
        }}
        className={`p-3.5 rounded-xl border-2 transition-all cursor-pointer min-h-[86px] flex flex-col justify-between ${borderStyle}`}
      >
        <div className="flex items-center justify-between gap-1.5">
          <span className="text-[10px] font-mono uppercase font-bold text-slate-500 dark:text-slate-400">
            {pickSlotTitle(s)}
          </span>
          {status === "correct" && <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />}
          {status === "wrong" && <XCircle size={15} className="text-rose-600 shrink-0" />}
        </div>

        {tile ? (
          <div className="mt-1.5">
            <div
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData("text/plain", tile.id);
                setDraggingTileId(tile.id);
              }}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center justify-between gap-1 ${
                status === "correct"
                  ? "bg-emerald-600 text-white"
                  : "bg-rose-600 text-white"
              }`}
            >
              <span className="truncate">{tile.label}</span>
              <span className="text-[10px] opacity-80 shrink-0">×</span>
            </div>
            {status === "wrong" && (
              <p className="text-[10px] text-rose-700 dark:text-rose-300 font-semibold mt-1 leading-snug">
                {tx({
                  vi: "Sai vị trí nhân quả! Bấm để tháo ra hoặc kéo biến khác vào.",
                  en: "Wrong causal role! Click to remove or drop another variable.",
                  zh: "因果位置错误！点击移除或拖入其他变量。",
                })}
              </p>
            )}
          </div>
        ) : (
          <div className="mt-2 text-[11px] text-slate-400 dark:text-slate-500 italic">
            {selectedTileId
              ? tx({ vi: "Bấm vào đây để thả biến đang chọn", en: "Click here to place selected variable", zh: "点击此处放置已选变量" })
              : tx({ vi: "Kéo thả biến vào ô này...", en: "Drop variable here...", zh: "拖拽变量至此……" })}
          </div>
        )}

        {showHint && status !== "correct" && (
          <div className="mt-1.5 text-[10px] text-indigo-600 dark:text-indigo-400">
            💡 {pickSlotHint(s)}
          </div>
        )}
      </div>
    );
  };

  const isMediationLayout = slots.length === 5;
  const isModerationLayout = track === "quantitative" && quanDesign === "moderation";

  return (
    <div
      className={`rounded-2xl border-2 p-4 sm:p-5 space-y-4 transition-colors ${
        slotStatus.isCompleteValid
          ? "border-emerald-500 bg-emerald-50/30 dark:bg-emerald-950/15"
          : slotStatus.wrongCount > 0
            ? "border-rose-400 bg-rose-50/20 dark:bg-rose-950/10"
            : "border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/50"
      }`}
    >
      {/* Top Status Banner */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {slotStatus.isCompleteValid ? (
            <Unlock size={16} className="text-emerald-600" />
          ) : (
            <Lock size={16} className="text-amber-500" />
          )}
          <span className="text-xs sm:text-sm font-bold">
            {slotStatus.isCompleteValid
              ? tx({
                  vi: "Chính xác 100%! Mô hình đã lắp ráp đúng cấu trúc — Đã mở khóa Bước 04!",
                  en: "100% Correct! Model structure verified — Step 04 Unlocked!",
                  zh: "100% 正确！模型因果结构验证通过——已解锁第 04 步！",
                })
              : tx({
                  vi: `Thực hành Lắp ráp Mô hình: Kéo thả (hoặc bấm chọn) các biến vào đúng vị trí (${slotStatus.correctCount}/${slots.length} đúng)`,
                  en: `Hands-On Model Assembly: Drag & drop (or click) variables into the right slots (${slotStatus.correctCount}/${slots.length} correct)`,
                  zh: `动手拼装模型：拖拽（或点击）下方变量放入正确槽位（已完成 ${slotStatus.correctCount}/${slots.length}）`,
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
              setPlaced({});
              setSelectedTileId(null);
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 cursor-pointer"
          >
            <RotateCcw size={12} />
            {tx({ vi: "Đặt lại", en: "Reset", zh: "重置" })}
          </button>
        </div>
      </div>

      {/* Variable Bank (Draggable / Clickable Chips) */}
      <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold mb-2">
          {tx({
            vi: "Kho Biến số cần lắp ráp (Kéo thả vào sơ đồ bên dưới, hoặc bấm chọn biến rồi bấm vào ô đích)",
            en: "Variable Tray (Drag onto diagram slots below, or click a tile then click a target slot)",
            zh: "待拼装变量池（拖拽至下方模型槽位，或先点击变量再点击目标槽位）",
          })}
        </div>
        {unplacedTiles.length === 0 ? (
          <div className="text-xs text-slate-400 italic">
            {tx({
              vi: "Tất cả biến đã được đặt lên sơ đồ. Bấm vào ô màu đỏ (nếu có) để tháo ra lắp lại.",
              en: "All variables placed. Click any red slot to remove and re-place.",
              zh: "所有变量已放置完毕。如有红色报错槽位，点击即可取下重放。",
            })}
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {unplacedTiles.map((tile) => {
              const isSelected = selectedTileId === tile.id;
              return (
                <div
                  key={tile.id}
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData("text/plain", tile.id);
                    setDraggingTileId(tile.id);
                    setSelectedTileId(tile.id);
                  }}
                  onDragEnd={() => setDraggingTileId(null)}
                  onClick={() => setSelectedTileId(isSelected ? null : tile.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border-2 cursor-grab active:cursor-grabbing select-none transition ${
                    isSelected
                      ? "bg-indigo-600 text-white border-indigo-600 shadow-sm scale-[1.02]"
                      : "bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 border-slate-300 dark:border-slate-700 hover:border-indigo-400"
                  }`}
                >
                  <GripVertical size={13} className="opacity-60" />
                  <span>{tile.label}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Interactive Structural Canvas */}
      {isMediationLayout ? (
        <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-center">
          <div className="md:col-span-3">{renderSlotCard(slots[0])}</div>
          <div className="hidden md:flex md:col-span-1 justify-center">
            <ArrowRight
              size={22}
              className={slotStatus.isCompleteValid ? "text-emerald-500" : "text-slate-400"}
            />
          </div>
          <div className="md:col-span-3 space-y-2.5">
            {renderSlotCard(slots[1])}
            {renderSlotCard(slots[2])}
            {renderSlotCard(slots[3])}
          </div>
          <div className="hidden md:flex md:col-span-1 justify-center">
            <ArrowRight
              size={22}
              className={slotStatus.isCompleteValid ? "text-emerald-500" : "text-slate-400"}
            />
          </div>
          <div className="md:col-span-3">{renderSlotCard(slots[4])}</div>
        </div>
      ) : isModerationLayout ? (
        <div className="space-y-3">
          <div className="max-w-xs mx-auto">{renderSlotCard(slots[1])}</div>
          <div className="text-center text-xs font-mono text-amber-500 font-bold">↓ Moderates (W) ↓</div>
          <div className="grid grid-cols-1 md:grid-cols-7 gap-3 items-center">
            <div className="md:col-span-3">{renderSlotCard(slots[0])}</div>
            <div className="hidden md:flex md:col-span-1 justify-center">
              <ArrowRight
                size={22}
                className={slotStatus.isCompleteValid ? "text-emerald-500" : "text-slate-400"}
              />
            </div>
            <div className="md:col-span-3">{renderSlotCard(slots[2])}</div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-center">
          <div className="md:col-span-3">{renderSlotCard(slots[0])}</div>
          <div className="hidden md:flex md:col-span-1 justify-center">
            <ArrowRight
              size={22}
              className={slotStatus.isCompleteValid ? "text-emerald-500" : "text-slate-400"}
            />
          </div>
          <div className="md:col-span-3">{renderSlotCard(slots[1])}</div>
          <div className="hidden md:flex md:col-span-1 justify-center">
            <ArrowRight
              size={22}
              className={slotStatus.isCompleteValid ? "text-emerald-500" : "text-slate-400"}
            />
          </div>
          <div className="md:col-span-3">{renderSlotCard(slots[2])}</div>
        </div>
      )}
    </div>
  );
}

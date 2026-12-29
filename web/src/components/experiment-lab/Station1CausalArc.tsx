"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  Sparkles,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  Edit3,
  RotateCcw,
  Copy,
  Check,
  Download,
  GitBranch,
  Layers,
  Target,
  Sliders,
} from "lucide-react";
import GlossaryLink from "@/components/GlossaryLink";
import { useLanguage } from "@/lib/i18n";
import {
  pickExpTri,
  type SocialExperimentPreset,
} from "@/lib/social-experiment-presets";
import {
  DEFAULT_LIBBY_AUDIT,
  MECHANISM_STRATEGIES,
  evaluateLibbyAudit,
  evaluateMultiStudyBalance,
  exportCausalBlueprintMarkdown,
  getRivalExplanations,
  type CustomCausalModel,
  type LibbyAuditChecklist,
  type LibbyLinkId,
  type MechanismStrategyId,
  type MultiStudySlot,
} from "@/lib/causal-arc-engine";

interface Station1CausalArcProps {
  preset: SocialExperimentPreset;
  customModel: CustomCausalModel;
  onChangeCustomModel: (next: CustomCausalModel) => void;
  onResetCustomModel: () => void;
}

const STUDY_TYPES: Array<"field" | "lab-core" | "mechanism" | "behavioral"> = [
  "field",
  "lab-core",
  "mechanism",
  "behavioral",
];

export default function Station1CausalArc({
  preset,
  customModel,
  onChangeCustomModel,
  onResetCustomModel,
}: Station1CausalArcProps) {
  const { lang, tx } = useLanguage();

  const [selectedLink, setSelectedLink] = useState<LibbyLinkId>(2);
  const [activeSubTab, setActiveSubTab] = useState<
    "libby" | "mechanism" | "multistudy"
  >("libby");
  const [isEditingModel, setIsEditingModel] = useState<boolean>(false);
  const [audit, setAudit] = useState<LibbyAuditChecklist>(DEFAULT_LIBBY_AUDIT);
  const [mechanismId, setMechanismId] = useState<MechanismStrategyId>(
    "moderation-of-process",
  );
  const [studies, setStudies] = useState<MultiStudySlot[]>(() =>
    preset.multiStudyArc.map((st, idx) => ({
      id: `study-${idx + 1}`,
      enabled: true,
      label: pickExpTri(lang, st.label),
      role: pickExpTri(lang, st.role),
      designSummary: pickExpTri(lang, st.designSummary),
      studyType: STUDY_TYPES[idx] || "lab-core",
    })),
  );
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    setStudies(
      preset.multiStudyArc.map((st, idx) => ({
        id: `study-${idx + 1}`,
        enabled: true,
        label: pickExpTri(lang, st.label),
        role: pickExpTri(lang, st.role),
        designSummary: pickExpTri(lang, st.designSummary),
        studyType: STUDY_TYPES[idx] || "lab-core",
      })),
    );
  }, [preset, lang]);

  const libbyRes = useMemo(() => evaluateLibbyAudit(audit), [audit]);
  const activeLinkMeta =
    libbyRes.links.find((l) => l.id === selectedLink) || libbyRes.links[0];
  const activeMechanism =
    MECHANISM_STRATEGIES.find((m) => m.id === mechanismId) ||
    MECHANISM_STRATEGIES[1];
  const rivalExplanations = useMemo(
    () => getRivalExplanations(preset.id),
    [preset.id],
  );
  const multiStudyBalance = useMemo(
    () => evaluateMultiStudyBalance(studies),
    [studies],
  );

  const blueprintMd = useMemo(
    () =>
      exportCausalBlueprintMarkdown({
        lang,
        preset,
        model: customModel,
        libby: libbyRes,
        mechanism: activeMechanism,
        studies,
        balance: multiStudyBalance,
      }),
    [lang, preset, customModel, libbyRes, activeMechanism, studies, multiStudyBalance],
  );

  const toggleAuditFlag = (key: keyof LibbyAuditChecklist) => {
    setAudit((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleCopyBlueprint = () => {
    navigator.clipboard.writeText(blueprintMd);
    setCopiedKey("blueprint");
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const handleDownloadBlueprint = () => {
    const blob = new Blob([blueprintMd], {
      type: "text/markdown;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `causal-libby-blueprint-${preset.id}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const scoreTone = (score: number) =>
    score >= 80
      ? "bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800"
      : score >= 50
        ? "bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800"
        : "bg-rose-100 text-rose-800 border-rose-300 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800";

  const linkChecklistItems: Record<
    LibbyLinkId,
    Array<{ key: keyof LibbyAuditChecklist; labelVi: string; labelEn: string; labelZh: string }>
  > = {
    1: [
      {
        key: "hasFalsifiableTheory",
        labelVi: "Giả thuyết suy diễn từ lý thuyết nền có khả năng bị bác bỏ (Falsifiable)",
        labelEn: "Hypothesis derived from established theory with clear falsifiability",
        labelZh: "假设基于成熟理论演绎且具备明确可证伪性",
      },
      {
        key: "rulesOutRivalTheory",
        labelVi: "Đã đặt giả thuyết mục tiêu đối đầu với ít nhất 1 lý thuyết giải thích thay thế",
        labelEn: "Explicitly pits focal mechanism against at least one rival theory",
        labelZh: "明确将核心机制与至少一种竞争性替代理论进行对比检验",
      },
    ],
    2: [
      {
        key: "pretestedManipulation",
        labelVi: "Đã chạy Pilot độc lập (n >= 60-100) xác nhận thao túng X_op tạo khác biệt mạnh (d > 0.8)",
        labelEn: "Independent pretest (n >= 60-100) confirms strong manipulation salience (d > 0.8)",
        labelZh: "已通过独立前测（n >= 60-100）验证操纵强度显著（d > 0.8）",
      },
      {
        key: "hasDiscriminantMc",
        labelVi: "Có Discriminant Manipulation Check chứng minh biến nhiễu lân cận KHÔNG đổi giữa các ô",
        labelEn: "Includes Discriminant Manipulation Check proving rival traits stayed constant",
        labelZh: "包含区分性操纵检验，证实邻近混杂构念在各组间保持恒定",
      },
      {
        key: "multiStimulusSampling",
        labelVi: "Dùng nhiều phiên bản tác nhân (Stimulus Sampling) thay vì phụ thuộc 1 kịch bản duy nhất",
        labelEn: "Uses Stimulus Sampling (multiple scenarios/items) rather than a single fixed text",
        labelZh: "采用多刺激抽样（多组情境素材）而非依赖单一固定文本",
      },
    ],
    3: [
      {
        key: "usesBehavioralOrIncentiveDv",
        labelVi: "Kết hợp biến hành vi có hệ quả thực / tương thích khuyến khích (không chỉ Likert tự báo cáo)",
        labelEn: "Includes consequential behavioral or incentive-compatible DV beyond self-report Likert",
        labelZh: "除自陈 Likert 量表外，还纳入具有真实后果的行为或激励相容因变量",
      },
      {
        key: "hasMultiItemOrBlindRubric",
        labelVi: "Thang đo đa biến đã kiểm định độ tin cậy (omega/alpha >= 0.80) hoặc chấm mù (ICC >= 0.85)",
        labelEn: "Validated multi-item scale (alpha/omega >= 0.80) or condition-blind rubric (ICC >= 0.85)",
        labelZh: "采用经验证的多题项量表（信度 >= 0.80）或双盲评分量规（ICC >= 0.85）",
      },
    ],
    4: [
      {
        key: "trueRandomAssignment",
        labelVi: "Phân bổ ngẫu nhiên đích thực (Block / Stratified Randomization) vào tất cả các ô",
        labelEn: "True random assignment (simple or stratified block randomization) across all cells",
        labelZh: "对所有实验单元实施严格随机分配（简单或分层区组随机化）",
      },
      {
        key: "taskParticipantFit",
        labelVi: "Khớp nối Nhiệm vụ – Đối tượng (Libby et al., 2002): không dùng mẫu sinh viên cho bài toán chuyên gia",
        labelEn: "Task-Participant Fit (Libby et al., 2002): sample matches required institutional expertise",
        labelZh: "满足任务—受试者匹配原则（Libby et al., 2002），不误用无经验便利样本",
      },
      {
        key: "preRandomizationScreening",
        labelVi: "Đặt toàn bộ câu sàng lọc & Attention Check (IMC) TRƯỚC thời điểm phân ngẫu nhiên",
        labelEn: "All eligibility screening and Attention Checks (IMC) occur BEFORE random assignment",
        labelZh: "所有资格筛查与注意力检验（IMC）均严格置于随机分组之前",
      },
    ],
    5: [
      {
        key: "blocksLexicalConfound",
        labelVi: "Cân bằng Ceteris Paribus độ dài văn bản (< 15%), giọng điệu và bối cảnh nền giữa các ô",
        labelEn: "Ceteris-paribus parity in word count (< 15%), tone, and background cues across arms",
        labelZh: "严格对齐各组文本篇幅（差异 < 15%）、语气及背景信息",
      },
      {
        key: "blocksDemandEffects",
        labelVi: "Chặn Experimenter Demand Effects (Between-subjects + đặt Manipulation Check sau DV)",
        labelEn: "Controls Experimenter Demand Effects (Between-subjects + post-DV manipulation checks)",
        labelZh: "通过组间设计与后置操纵检验有效阻断实验者需求效应",
      },
      {
        key: "blocksAttritionSpillover",
        labelVi: "Giám sát Differential Attrition theo nhánh (Chi2 p > 0.10) & không lan tỏa SUTVA",
        labelEn: "Monitors arm-specific Differential Attrition (chi2 p > 0.10) & enforces SUTVA isolation",
        labelZh: "监测各组差异化流失（卡方 p > 0.10）并确保 SUTVA 无溢出干扰",
      },
    ],
  };

  return (
    <div className="space-y-4">
      {/* TOP BAR: Custom Topic Editor Toggle + Libby Overall Score + Export Blueprint */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-teal-100 dark:bg-teal-950/70 text-teal-800 dark:text-teal-300 text-[11px] font-bold">
              <Sparkles size={12} />
              <span>
                {tx({
                  vi: `Điểm Libby Boxes 5 Liên kết: ${libbyRes.overallScore}/100`,
                  en: `5-Link Libby Validity Score: ${libbyRes.overallScore}/100`,
                  zh: `Libby 五链路综合效度得分：${libbyRes.overallScore}/100`,
                })}
              </span>
            </span>
            <span className="text-[11px] text-amber-700 dark:text-amber-300 font-semibold">
              {tx({
                vi: `Điểm yếu nhất cần gia cố: ${libbyRes.weakestLink.code} (${libbyRes.weakestLink.score}/100)`,
                en: `Priority bottleneck: ${libbyRes.weakestLink.code} (${libbyRes.weakestLink.score}/100)`,
                zh: `当前优先加固链路：${libbyRes.weakestLink.code}（${libbyRes.weakestLink.score}/100）`,
              })}
            </span>
          </div>
          <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug">
            {customModel.title}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            {customModel.researchQuestion}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsEditingModel((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
              isEditingModel
                ? "bg-indigo-600 text-white border-indigo-600"
                : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-700 hover:border-indigo-400"
            }`}
          >
            <Edit3 size={13} />
            <span>
              {isEditingModel
                ? tx({ vi: "Đóng Trình sửa Đề tài", en: "Close Topic Editor", zh: "收起自定义编辑" })
                : tx({ vi: "Tự sửa Biến & Đề tài riêng", en: "Customize My Topic", zh: "自定义我的课题" })}
            </span>
          </button>

          <button
            type="button"
            onClick={handleCopyBlueprint}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition cursor-pointer"
          >
            {copiedKey === "blueprint" ? <Check size={13} /> : <Copy size={13} />}
            <span>
              {copiedKey === "blueprint"
                ? tx({ vi: "Đã chép Đề cương", en: "Blueprint Copied", zh: "已复制方案" })
                : tx({ vi: "Chép Đề cương Q1", en: "Copy Blueprint", zh: "复制框架草案" })}
            </span>
          </button>

          <button
            type="button"
            onClick={handleDownloadBlueprint}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold hover:border-teal-400 transition cursor-pointer"
          >
            <Download size={13} />
            <span>.MD</span>
          </button>
        </div>
      </div>

      {/* COLLAPSIBLE CUSTOM EXPERIMENT TOPIC EDITOR */}
      {isEditingModel && (
        <div className="rounded-2xl border-2 border-indigo-300 dark:border-indigo-800 bg-indigo-50/40 dark:bg-indigo-950/20 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-bold text-indigo-800 dark:text-indigo-300 flex items-center gap-1.5">
              <Sliders size={14} />
              <span>
                {tx({
                  vi: "Chế độ Tự thiết kế Đề tài Thí nghiệm Riêng (Tự động cập nhật vào sơ đồ Libby Boxes & Hồ sơ xuất bản)",
                  en: "Custom Experiment Authoring Mode (Live-syncs with Libby Boxes & Exported Proposal)",
                  zh: "自定义实验课题编辑器（实时同步至 Libby 效度图与导出方案）",
                })}
              </span>
            </div>
            <button
              type="button"
              onClick={onResetCustomModel}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600 cursor-pointer"
            >
              <RotateCcw size={12} />
              <span>
                {tx({ vi: "Khôi phục kịch bản gốc", en: "Reset to Preset", zh: "恢复默认范式" })}
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 text-xs">
            <div className="space-y-1 md:col-span-2">
              <label className="font-bold text-slate-700 dark:text-slate-200 block">
                {tx({ vi: "Tên đề tài thí nghiệm:", en: "Working Experiment Title:", zh: "实验研究标题：" })}
              </label>
              <input
                type="text"
                value={customModel.title}
                onChange={(e) =>
                  onChangeCustomModel({ ...customModel, title: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2"
              />
            </div>
            <div className="space-y-1">
              <label className="font-bold text-slate-700 dark:text-slate-200 block">
                {tx({ vi: "Lý thuyết nền (Link 1):", en: "Foundational Theory (Link 1):", zh: "基础理论（链路 1）：" })}
              </label>
              <input
                type="text"
                value={customModel.theory}
                onChange={(e) =>
                  onChangeCustomModel({ ...customModel, theory: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700 dark:text-slate-200 block">
                {tx({ vi: "Nhân tố A (Thao túng chính X1):", en: "Focal Factor A (X1):", zh: "核心操纵因子 A (X1)：" })}
              </label>
              <input
                type="text"
                value={customModel.factorAName}
                onChange={(e) =>
                  onChangeCustomModel({ ...customModel, factorAName: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2"
              />
            </div>
            <div className="space-y-1">
              <label className="font-bold text-slate-700 dark:text-slate-200 block">
                {tx({ vi: "Nhân tố B (Điều tiết X2):", en: "Moderator Factor B (X2):", zh: "调节边界因子 B (X2)：" })}
              </label>
              <input
                type="text"
                value={customModel.factorBName}
                onChange={(e) =>
                  onChangeCustomModel({ ...customModel, factorBName: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2"
              />
            </div>
            <div className="space-y-1">
              <label className="font-bold text-slate-700 dark:text-slate-200 block">
                {tx({ vi: "Cơ chế Trung gian (Mediator M):", en: "Process Mediator (M):", zh: "心理/行为中介机制 (M)：" })}
              </label>
              <input
                type="text"
                value={customModel.mediatorName}
                onChange={(e) =>
                  onChangeCustomModel({ ...customModel, mediatorName: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700 dark:text-slate-200 block">
                {tx({ vi: "Biến Kết quả (Outcome Y):", en: "Outcome Construct (Y):", zh: "核心因变量构念 (Y)：" })}
              </label>
              <input
                type="text"
                value={customModel.outcomeYName}
                onChange={(e) =>
                  onChangeCustomModel({ ...customModel, outcomeYName: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2"
              />
            </div>
            <div className="space-y-1">
              <label className="font-bold text-slate-700 dark:text-slate-200 block">
                {tx({ vi: "Thao túng Vận hành (X_op):", en: "Operational Stimulus (X_op):", zh: "具体操作刺激 (X_op)：" })}
              </label>
              <input
                type="text"
                value={customModel.factorAOp}
                onChange={(e) =>
                  onChangeCustomModel({ ...customModel, factorAOp: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2"
              />
            </div>
            <div className="space-y-1">
              <label className="font-bold text-slate-700 dark:text-slate-200 block">
                {tx({ vi: "Kiểm soát Ceteris Paribus (Link 5):", en: "Ceteris Paribus Controls (Link 5):", zh: "混杂控制条件（链路 5）：" })}
              </label>
              <input
                type="text"
                value={customModel.confoundControls}
                onChange={(e) =>
                  onChangeCustomModel({
                    ...customModel,
                    confoundControls: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2"
              />
            </div>
          </div>
        </div>
      )}

      {/* SEGMENTED SUB-VIEW SWITCHER FOR FOCUSED SINGLE-VIEWPORT UX */}
      <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        {(
          [
            {
              id: "libby",
              label: {
                vi: "1. Sơ đồ Libby Boxes 5 Liên kết",
                en: "1. 5-Link Libby Boxes Audit",
                zh: "1. Libby 五链路效度审计",
              },
            },
            {
              id: "mechanism",
              label: {
                vi: "2. Cơ chế Trung gian & Loại trừ Nhiễu",
                en: "2. Mechanism & Rival Elimination",
                zh: "2. 中介机制与竞争解释排除",
              },
            },
            {
              id: "multistudy",
              label: {
                vi: "3. Kiến trúc Gói Multi-Study Q1",
                en: "3. Multi-Study Q1 Package",
                zh: "3. 多实验 Q1 论文包架构",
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

      {/* MAIN ROW 1: INTERACTIVE CLICK-TO-AUDIT LIBBY BOXES (7 COLS) + LINK DEEP-DIVE INSPECTOR (5 COLS) */}
      {activeSubTab === "libby" && (
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Left: Interactive 5-Link Libby Boxes Diagram */}
        <div className="xl:col-span-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-teal-800 dark:text-teal-300 uppercase tracking-wide flex items-center gap-1.5">
                <Target size={15} />
                <span>
                  {tx({
                    vi: "Sơ đồ Kiểm toán Tương tác 5 Liên kết Libby Boxes (Bấm vào từng Liên kết để chấm điểm)",
                    en: "Interactive 5-Link Libby Boxes Diagnostic Canvas (Click Any Link to Audit)",
                    zh: "交互式 Libby Boxes 五链路效度诊断画布（点击任意链路进行审计）",
                  })}
                </span>
              </h4>
            </div>
            <GlossaryLink
              slug="predictive-validity-framework-libby-boxes"
              label="Libby Boxes (2002) ↗"
            />
          </div>

          {/* Interactive 5-Link Diagram Grid */}
          <div className="rounded-2xl border border-teal-200/80 dark:border-teal-900/70 bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900 p-4 space-y-3">
            {/* Plane 1: Conceptual Theory */}
            <div className="grid grid-cols-1 md:grid-cols-11 gap-2 items-center">
              <div className="md:col-span-4 rounded-xl border-2 border-indigo-400/80 dark:border-indigo-700 bg-indigo-50/70 dark:bg-indigo-950/35 p-3">
                <div className="text-[10px] font-mono uppercase font-bold text-indigo-700 dark:text-indigo-300">
                  {tx({ vi: "Khái niệm Độc lập (X)", en: "Conceptual IV (X)", zh: "理论自变量构念 (X)" })}
                </div>
                <div className="text-xs font-bold mt-1 text-slate-900 dark:text-white">
                  A: {customModel.factorAName}
                </div>
                <div className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 mt-0.5">
                  × B: {customModel.factorBName}
                </div>
              </div>

              {/* Clickable Link 1 */}
              <button
                type="button"
                onClick={() => setSelectedLink(1)}
                className={`md:col-span-3 rounded-xl p-2.5 border-2 text-center transition cursor-pointer ${
                  selectedLink === 1
                    ? "ring-2 ring-teal-500 border-teal-500 bg-teal-50 dark:bg-teal-950/50"
                    : "border-dashed border-indigo-300 dark:border-indigo-800 hover:border-teal-400 bg-white dark:bg-slate-900"
                }`}
              >
                <div className="flex items-center justify-center gap-1.5">
                  <span className="text-[11px] font-mono font-bold text-indigo-700 dark:text-indigo-300">
                    Link 1
                  </span>
                  <span className={`px-1.5 py-0.5 rounded-md text-[10px] font-mono font-bold border ${scoreTone(libbyRes.links[0].score)}`}>
                    {libbyRes.links[0].score}%
                  </span>
                </div>
                <div className="text-[11px] font-semibold text-slate-700 dark:text-slate-200 mt-1 truncate">
                  ──({customModel.mediatorName})──▶
                </div>
              </button>

              <div className="md:col-span-4 rounded-xl border-2 border-indigo-400/80 dark:border-indigo-700 bg-indigo-50/70 dark:bg-indigo-950/35 p-3">
                <div className="text-[10px] font-mono uppercase font-bold text-indigo-700 dark:text-indigo-300">
                  {tx({ vi: "Khái niệm Phụ thuộc (Y)", en: "Conceptual DV (Y)", zh: "理论因变量构念 (Y)" })}
                </div>
                <div className="text-xs font-bold mt-1 text-slate-900 dark:text-white">
                  {customModel.outcomeYName}
                </div>
              </div>
            </div>

            {/* Vertical Clickable Links 2 & 3 */}
            <div className="grid grid-cols-2 gap-4 py-1">
              <button
                type="button"
                onClick={() => setSelectedLink(2)}
                className={`rounded-xl px-3 py-2 border-2 flex items-center justify-between gap-2 transition cursor-pointer ${
                  selectedLink === 2
                    ? "ring-2 ring-teal-500 border-teal-500 bg-teal-50 dark:bg-teal-950/50"
                    : "border-dashed border-slate-300 dark:border-slate-700 hover:border-teal-400 bg-white dark:bg-slate-900"
                }`}
              >
                <span className="text-[11px] font-mono font-bold text-teal-700 dark:text-teal-300">
                  ▼ Link 2 ({tx({ vi: "Thao túng", en: "Construct X", zh: "操纵效度" })})
                </span>
                <span className={`px-1.5 py-0.5 rounded-md text-[10px] font-mono font-bold border ${scoreTone(libbyRes.links[1].score)}`}>
                  {libbyRes.links[1].score}%
                </span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedLink(3)}
                className={`rounded-xl px-3 py-2 border-2 flex items-center justify-between gap-2 transition cursor-pointer ${
                  selectedLink === 3
                    ? "ring-2 ring-teal-500 border-teal-500 bg-teal-50 dark:bg-teal-950/50"
                    : "border-dashed border-slate-300 dark:border-slate-700 hover:border-teal-400 bg-white dark:bg-slate-900"
                }`}
              >
                <span className="text-[11px] font-mono font-bold text-teal-700 dark:text-teal-300">
                  ▼ Link 3 ({tx({ vi: "Đo lường Y", en: "Measure Y", zh: "测量效度" })})
                </span>
                <span className={`px-1.5 py-0.5 rounded-md text-[10px] font-mono font-bold border ${scoreTone(libbyRes.links[2].score)}`}>
                  {libbyRes.links[2].score}%
                </span>
              </button>
            </div>

            {/* Plane 2: Operational Experiment */}
            <div className="grid grid-cols-1 md:grid-cols-11 gap-2 items-center">
              <div className="md:col-span-4 rounded-xl border-2 border-teal-500/80 dark:border-teal-700 bg-white dark:bg-slate-900 p-3">
                <div className="text-[10px] font-mono uppercase font-bold text-teal-700 dark:text-teal-400">
                  {tx({ vi: "Vận hành: Thao túng (X_op)", en: "Operational Stimulus (X_op)", zh: "操作层：实验操纵 (X_op)" })}
                </div>
                <p className="text-[11px] text-slate-700 dark:text-slate-200 mt-1">
                  • {customModel.factorAOp}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  • {customModel.factorBOp}
                </p>
              </div>

              {/* Clickable Link 4 */}
              <button
                type="button"
                onClick={() => setSelectedLink(4)}
                className={`md:col-span-3 rounded-xl p-2.5 border-2 text-center transition cursor-pointer ${
                  selectedLink === 4
                    ? "ring-2 ring-teal-500 border-teal-500 bg-teal-50 dark:bg-teal-950/50"
                    : "border-dashed border-teal-300 dark:border-teal-800 hover:border-teal-400 bg-white dark:bg-slate-900"
                }`}
              >
                <div className="flex items-center justify-center gap-1.5">
                  <span className="text-[11px] font-mono font-bold text-teal-700 dark:text-teal-300">
                    Link 4
                  </span>
                  <span className={`px-1.5 py-0.5 rounded-md text-[10px] font-mono font-bold border ${scoreTone(libbyRes.links[3].score)}`}>
                    {libbyRes.links[3].score}%
                  </span>
                </div>
                <div className="text-[11px] font-bold text-teal-600 dark:text-teal-400 mt-1">
                  ══ RCT / Random ══▶
                </div>
              </button>

              <div className="md:col-span-4 rounded-xl border-2 border-teal-500/80 dark:border-teal-700 bg-white dark:bg-slate-900 p-3">
                <div className="text-[10px] font-mono uppercase font-bold text-teal-700 dark:text-teal-400">
                  {tx({ vi: "Vận hành: Đo lường (Y_op)", en: "Operational DV (Y_op)", zh: "操作层：观测指标 (Y_op)" })}
                </div>
                <p className="text-[11px] text-slate-700 dark:text-slate-200 mt-1">
                  {customModel.outcomeYOp}
                </p>
              </div>
            </div>

            {/* Clickable Link 5: Competing Confounds Shield */}
            <button
              type="button"
              onClick={() => setSelectedLink(5)}
              className={`w-full text-left rounded-xl p-3 border-2 flex items-start justify-between gap-3 transition cursor-pointer ${
                selectedLink === 5
                  ? "ring-2 ring-amber-500 border-amber-500 bg-amber-50 dark:bg-amber-950/40"
                  : "border-amber-200 dark:border-amber-900/60 bg-amber-50/50 dark:bg-amber-950/20 hover:border-amber-400"
              }`}
            >
              <div className="flex items-start gap-2 text-xs text-amber-950 dark:text-amber-200">
                <ShieldCheck size={16} className="text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <strong>
                    Link 5 —{" "}
                    {tx({
                      vi: "Hàng rào chặn Biến nhiễu Cạnh tranh (C):",
                      en: "Competing Confounds Control Shield (C):",
                      zh: "竞争性混杂因素阻断护盾 (C)：",
                    })}
                  </strong>{" "}
                  {customModel.confoundControls}
                </div>
              </div>
              <span className={`px-2 py-0.5 rounded-md text-[11px] font-mono font-bold border shrink-0 ${scoreTone(libbyRes.links[4].score)}`}>
                {libbyRes.links[4].score}%
              </span>
            </button>
          </div>
        </div>

        {/* Right: Active Link Deep-Dive Inspector */}
        <div className="xl:col-span-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 flex flex-col justify-between gap-4">
          <div className="space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 flex-wrap">
                {libbyRes.links.map((lk) => (
                  <button
                    key={lk.id}
                    type="button"
                    onClick={() => setSelectedLink(lk.id)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold border cursor-pointer transition ${
                      selectedLink === lk.id
                        ? "bg-teal-600 text-white border-teal-600"
                        : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800"
                    }`}
                  >
                    L{lk.id}: {lk.score}%
                  </button>
                ))}
              </div>
              <GlossaryLink slug={activeLinkMeta.glossarySlug} compact />
            </div>

            <div className="space-y-1">
              <div className="text-[10px] font-mono uppercase tracking-wider text-teal-600 dark:text-teal-400 font-bold">
                {pickExpTri(lang, activeLinkMeta.planeTag)}
              </div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                {pickExpTri(lang, activeLinkMeta.label)}
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {pickExpTri(lang, activeLinkMeta.coreQuestion)}
              </p>
            </div>

            {/* Interactive Q1 Self-Audit Toggles for Selected Link */}
            <div className="space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                {tx({
                  vi: "Tích chọn tiêu chuẩn Q1 mà thiết kế của bạn đã đáp ứng:",
                  en: "Check the Q1 safeguards implemented in your design:",
                  zh: "勾选您的实验设计已落实的 Q1 质量保障条款：",
                })}
              </div>
              {linkChecklistItems[selectedLink].map((chk) => {
                const checked = audit[chk.key];
                return (
                  <label
                    key={chk.key}
                    className={`flex items-start gap-2.5 p-2.5 rounded-xl border text-xs cursor-pointer transition ${
                      checked
                        ? "bg-emerald-50/60 dark:bg-emerald-950/25 border-emerald-300 dark:border-emerald-800/80"
                        : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 hover:border-teal-400"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleAuditFlag(chk.key)}
                      className="mt-0.5 accent-teal-600"
                    />
                    <span className="leading-snug text-slate-800 dark:text-slate-200">
                      {tx({ vi: chk.labelVi, en: chk.labelEn, zh: chk.labelZh })}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Red Flag Alert Box */}
          <div className="rounded-xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/70 p-3 text-xs text-rose-900 dark:text-rose-200 flex items-start gap-2">
            <AlertTriangle size={15} className="text-rose-600 shrink-0 mt-0.5" />
            <div>
              <strong className="block mb-0.5">
                {tx({
                  vi: "Lỗi Desk-Reject thường gặp tại liên kết này:",
                  en: "Typical Q1 Desk-Reject Trap at This Link:",
                  zh: "该链路最常见的顶刊拒稿陷阱：",
                })}
              </strong>
              <span>{pickExpTri(lang, activeLinkMeta.q1RedFlag)}</span>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* MAIN ROW 2: MECHANISM IDENTIFICATION STRATEGY (6 COLS) + RIVAL EXPLANATION ELIMINATION MATRIX (6 COLS) */}
      {activeSubTab === "mechanism" && (
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Left: Spencer, Zanna & Fong (2005) 3-Strategy Selector */}
        <div className="xl:col-span-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-xs sm:text-sm font-bold flex items-center gap-1.5">
              <GitBranch size={15} className="text-teal-600" />
              <span>
                {tx({
                  vi: "Chọn Chiến lược Chứng minh Cơ chế Trung gian (Spencer, Zanna & Fong, 2005)",
                  en: "Causal Mechanism Identification Strategy (Spencer, Zanna & Fong, 2005)",
                  zh: "中介机制因果识别策略选型（Spencer, Zanna & Fong, 2005）",
                })}
              </span>
            </h4>
            <GlossaryLink slug="moderation-of-process-causal-chain" compact />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {MECHANISM_STRATEGIES.map((st) => {
              const active = st.id === mechanismId;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setMechanismId(st.id)}
                  className={`text-left p-3 rounded-xl border transition cursor-pointer space-y-1 ${
                    active
                      ? "bg-teal-600 text-white border-teal-600 shadow-xs"
                      : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 hover:border-teal-400"
                  }`}
                >
                  <div className="text-xs font-bold leading-snug">
                    {pickExpTri(lang, st.title)}
                  </div>
                  <div
                    className={`text-[10px] font-mono ${
                      active ? "text-teal-100" : "text-teal-700 dark:text-teal-400"
                    }`}
                  >
                    {pickExpTri(lang, st.q1StrengthBadge)}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Strategy Detail Card */}
          <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-2.5 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <code className="px-2.5 py-1 rounded-lg bg-teal-600/10 text-teal-800 dark:text-teal-300 font-mono text-[11px] font-bold">
                {activeMechanism.pathFormula}
              </code>
              <span className="text-[11px] font-mono text-slate-500">
                {activeMechanism.citation}
              </span>
            </div>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              <strong>{tx({ vi: "Cơ chế:", en: "Mechanism:", zh: "原理：" })}</strong>{" "}
              {pickExpTri(lang, activeMechanism.summary)}
            </p>
            <p className="text-emerald-800 dark:text-emerald-300 leading-relaxed">
              <strong>{tx({ vi: "Khi nào tối ưu:", en: "Best used when:", zh: "最佳适用场景：" })}</strong>{" "}
              {pickExpTri(lang, activeMechanism.whenBest)}
            </p>
            <p className="text-amber-800 dark:text-amber-300 leading-relaxed">
              <strong>{tx({ vi: "Điểm cần phòng bị:", en: "Key caveat:", zh: "需防范弱点：" })}</strong>{" "}
              {pickExpTri(lang, activeMechanism.vulnerability)}
            </p>
          </div>
        </div>

        {/* Right: Rival Explanation Elimination Matrix */}
        <div className="xl:col-span-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-xs sm:text-sm font-bold flex items-center gap-1.5">
              <ShieldCheck size={15} className="text-indigo-600" />
              <span>
                {tx({
                  vi: "Ma trận Loại trừ Giải thích Thay thế (Rival Explanation Elimination)",
                  en: "Rival Explanation Elimination Matrix (Domain-Specific)",
                  zh: "竞争性替代解释排除矩阵（按学科定制）",
                })}
              </span>
            </h4>
            <GlossaryLink slug="experimenter-demand-effects" compact label="Demand Effects ↗" />
          </div>

          <div className="space-y-2.5">
            {rivalExplanations.map((rv, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3 space-y-1 text-xs"
              >
                <div className="font-bold text-slate-900 dark:text-white">
                  {pickExpTri(lang, rv.rivalTitle)}
                </div>
                <p className="text-[11px] text-rose-700 dark:text-rose-300">
                  <strong>{tx({ vi: "Phản biện:", en: "Attack:", zh: "质疑：" })}</strong>{" "}
                  {pickExpTri(lang, rv.reviewerAttack)}
                </p>
                <p className="text-[11px] text-emerald-700 dark:text-emerald-300">
                  <strong>{tx({ vi: "Khóa bằng thiết kế:", en: "Design Counter:", zh: "设计封堵：" })}</strong>{" "}
                  {pickExpTri(lang, rv.designElimination)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      )}

      {/* MAIN ROW 3: INTERACTIVE MULTI-STUDY Q1 PACKAGE ARCHITECT */}
      {activeSubTab === "multistudy" && (
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <h4 className="text-xs sm:text-sm font-bold flex items-center gap-1.5">
              <Layers size={15} className="text-teal-600" />
              <span>
                {tx({
                  vi: "Kiến trúc sư Gói Đa Nghiên cứu Chuẩn Q1 (Bật / Tắt từng Study để xem Cân bằng Hiệu lực 3 Trụ cột)",
                  en: "Interactive Multi-Study Q1 Package Architect (Toggle Studies to Test 3-Pillar Validity Balance)",
                  zh: "Q1 多实验递进论文包架构师（开关各子研究，实时检测三维效度均衡）",
                })}
              </span>
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              {pickExpTri(lang, multiStudyBalance.readinessVerdict)}
            </p>
          </div>

          {/* 3-Pillar Live Validity Balance Meters */}
          <div className="grid grid-cols-3 gap-2.5 shrink-0 min-w-[300px]">
            {[
              {
                label: tx({ vi: "Nội tại", en: "Internal", zh: "内部效度" }),
                pct: multiStudyBalance.internalValidityPct,
              },
              {
                label: tx({ vi: "Cơ chế M", en: "Process", zh: "机制验证" }),
                pct: multiStudyBalance.constructProcessPct,
              },
              {
                label: tx({ vi: "Hành vi/Thực địa", en: "External", zh: "外部行为" }),
                pct: multiStudyBalance.externalBehavioralPct,
              },
            ].map((pillar, i) => (
              <div
                key={i}
                className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-3 py-2 text-center"
              >
                <div className="text-[10px] font-semibold text-slate-500">
                  {pillar.label}
                </div>
                <div
                  className={`text-sm font-black font-mono ${
                    pillar.pct >= 75
                      ? "text-emerald-600 dark:text-emerald-400"
                      : pillar.pct >= 45
                        ? "text-amber-600 dark:text-amber-400"
                        : "text-rose-600 dark:text-rose-400"
                  }`}
                >
                  {pillar.pct}%
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">
          {studies.map((st, idx) => (
            <div
              key={st.id}
              className={`rounded-xl border p-3.5 space-y-2 transition ${
                st.enabled
                  ? "border-teal-300 dark:border-teal-800 bg-teal-50/30 dark:bg-teal-950/20"
                  : "border-slate-200 dark:border-slate-800 bg-slate-100/60 dark:bg-slate-950/40 opacity-55"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <label className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-teal-700 dark:text-teal-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={st.enabled}
                    onChange={() =>
                      setStudies((prev) =>
                        prev.map((item, j) =>
                          j === idx ? { ...item, enabled: !item.enabled } : item,
                        ),
                      )
                    }
                    className="accent-teal-600"
                  />
                  <span>Study 0{idx + 1}</span>
                </label>
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-500">
                  {st.enabled ? (
                    <CheckCircle2 size={12} className="text-emerald-600" />
                  ) : null}
                  {st.role}
                </span>
              </div>

              <input
                type="text"
                value={st.label}
                onChange={(e) =>
                  setStudies((prev) =>
                    prev.map((item, j) =>
                      j === idx ? { ...item, label: e.target.value } : item,
                    ),
                  )
                }
                className="w-full text-xs font-bold bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5"
              />
              <textarea
                rows={3}
                value={st.designSummary}
                onChange={(e) =>
                  setStudies((prev) =>
                    prev.map((item, j) =>
                      j === idx
                        ? { ...item, designSummary: e.target.value }
                        : item,
                    ),
                  )
                }
                className="w-full text-[11px] leading-relaxed bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-600 dark:text-slate-300"
              />
            </div>
          ))}
        </div>
      </div>
      )}
    </div>
  );
}

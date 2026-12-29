"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Shuffle,
  ArrowRight,
  ArrowLeft,
  FlaskConical,
  ExternalLink,
  Maximize2,
  Minimize2,
  ChevronDown,
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
} from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import DictionaryConceptStrip from "@/components/DictionaryConceptStrip";
import CcByLicenseNotice from "@/components/CcByLicenseNotice";
import ParticipantRoleplayModal, {
  type CellKey,
} from "@/components/experiment-lab/ParticipantRoleplayModal";
import Station1CausalArc from "@/components/experiment-lab/Station1CausalArc";
import Station2DesignMatrix from "@/components/experiment-lab/Station2DesignMatrix";
import Station3StimulusIrb from "@/components/experiment-lab/Station3StimulusIrb";
import Station4FieldingConsort from "@/components/experiment-lab/Station4FieldingConsort";
import Station5InteractionCode from "@/components/experiment-lab/Station5InteractionCode";
import Station6ManuscriptQ1 from "@/components/experiment-lab/Station6ManuscriptQ1";
import type { CustomCausalModel } from "@/lib/causal-arc-engine";
import { useLanguage } from "@/lib/i18n";
import {
  EXPERIMENT_LAB_DICTIONARY_LINKS,
  type ExperimentStationId,
} from "@/lib/dictionary-links";
import {
  EXPERIMENT_STATIONS,
  SOCIAL_EXPERIMENT_PRESETS,
  pickExpTri,
  type AssignmentStructure,
  type EthicsTradition,
  type InteractionPattern,
  type SocialDisciplineId,
} from "@/lib/social-experiment-presets";
import {
  computeFactorialPower,
  auditStimulusAndProtocol,
  simulateFieldingAndAttrition,
  analyzeFactorialAndFloodlight,
  generateStatisticalCode,
  generateAsPredictedDraft,
  generateJarsQuantDraft,
  getReviewer2Challenges,
  type QuestionFlowOrder,
} from "@/lib/social-experiment-engine";

interface SocialExperimentStudioProps {
  initialStation?: ExperimentStationId;
}

export default function SocialExperimentStudio({
  initialStation = "causal-arc",
}: SocialExperimentStudioProps) {
  const { lang, tx, localizePath } = useLanguage();

  const [activeStation, setActiveStation] =
    useState<ExperimentStationId>(initialStation);
  const [disciplineId, setDisciplineId] =
    useState<SocialDisciplineId>("marketing");
  const [isSandboxOpen, setIsSandboxOpen] = useState<boolean>(false);
  const [isFullscreenMode, setIsFullscreenMode] = useState<boolean>(false);
  const [isDisciplineMenuOpen, setIsDisciplineMenuOpen] =
    useState<boolean>(false);
  const [showLexiconBar, setShowLexiconBar] = useState<boolean>(false);

  const disciplineMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (
        disciplineMenuRef.current &&
        !disciplineMenuRef.current.contains(e.target as Node)
      ) {
        setIsDisciplineMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsDisciplineMenuOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    const onFsChange = () => {
      if (!document.fullscreenElement) setIsFullscreenMode(false);
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!isFullscreenMode) {
        setIsFullscreenMode(true);
        if (document.documentElement.requestFullscreen) {
          await document.documentElement.requestFullscreen();
        }
      } else {
        setIsFullscreenMode(false);
        if (document.fullscreenElement && document.exitFullscreen) {
          await document.exitFullscreen();
        }
      }
    } catch {
      // Fallback: CSS fixed inset-0 fullscreen still works
    }
  };

  const preset = useMemo(
    () =>
      SOCIAL_EXPERIMENT_PRESETS.find((p) => p.id === disciplineId) ||
      SOCIAL_EXPERIMENT_PRESETS[0],
    [disciplineId],
  );

  const buildDefaultCustomModel = (
    p: (typeof SOCIAL_EXPERIMENT_PRESETS)[number],
    l: typeof lang,
  ): CustomCausalModel => ({
    title: pickExpTri(l, p.title),
    researchQuestion: pickExpTri(l, p.researchQuestion),
    theory: p.theoryBasis.join(" · "),
    factorAName: pickExpTri(l, p.factorA.name),
    factorALow: pickExpTri(l, p.factorA.levelLow),
    factorAHigh: pickExpTri(l, p.factorA.levelHigh),
    factorAOp: pickExpTri(l, p.factorA.operationalOp),
    factorBName: pickExpTri(l, p.factorB.name),
    factorBLow: pickExpTri(l, p.factorB.levelLow),
    factorBHigh: pickExpTri(l, p.factorB.levelHigh),
    factorBOp: pickExpTri(l, p.factorB.operationalOp),
    mediatorName: pickExpTri(l, p.mediator.name),
    outcomeYName: pickExpTri(l, p.outcomeY.name),
    outcomeYOp: pickExpTri(l, p.outcomeY.operationalMeasure),
    confoundControls: pickExpTri(l, p.confoundControl),
  });

  // Shared state across all 6 workstations
  const [customModel, setCustomModel] = useState<CustomCausalModel>(() =>
    buildDefaultCustomModel(preset, lang),
  );
  const [structure, setStructure] = useState<AssignmentStructure>(
    preset.defaultStructure,
  );
  const [interactionPattern, setInteractionPattern] =
    useState<InteractionPattern>(preset.interactionPattern);
  const [effectSizeD, setEffectSizeD] = useState<number>(0.45);
  const [cellN, setCellN] = useState<number>(120);
  const [withinCorr, setWithinCorr] = useState<number>(0.5);
  const [cupedR2, setCupedR2] = useState<number>(0.25);

  const [customStimuli, setCustomStimuli] = useState<Record<CellKey, string>>({
    A0B0: pickExpTri(lang, preset.cellStimuli.A0B0),
    A1B0: pickExpTri(lang, preset.cellStimuli.A1B0),
    A0B1: pickExpTri(lang, preset.cellStimuli.A0B1),
    A1B1: pickExpTri(lang, preset.cellStimuli.A1B1),
  });
  const [compareTargetCell, setCompareTargetCell] = useState<CellKey>("A1B0");
  const [flowOrder, setFlowOrder] = useState<QuestionFlowOrder>("dv-first");
  const [ethicsTradition, setEthicsTradition] = useState<EthicsTradition>(
    preset.ethicsTradition,
  );
  const [usesDeception, setUsesDeception] = useState<boolean>(false);
  const [includesDebriefing, setIncludesDebriefing] = useState<boolean>(true);
  const [includesBehavioralDv, setIncludesBehavioralDv] =
    useState<boolean>(true);

  const [preScreenPct, setPreScreenPct] = useState<number>(8);
  const [dropoutControlPct, setDropoutControlPct] = useState<number>(4);
  const [dropoutTreatPct, setDropoutTreatPct] = useState<number>(5);
  const [mcFailControlPct] = useState<number>(6);
  const [mcFailTreatPct, setMcFailTreatPct] = useState<number>(8);
  const [dropMcFailures, setDropMcFailures] = useState<boolean>(false);

  const [cellMeans, setCellMeans] = useState(preset.defaultCellMeans);
  const [codeLang, setCodeLang] = useState<"r" | "spss" | "stata" | "python">(
    "r",
  );

  // Sync preset & language updates cleanly
  useEffect(() => {
    setCustomModel(buildDefaultCustomModel(preset, lang));
    setStructure(preset.defaultStructure);
    setInteractionPattern(preset.interactionPattern);
    setEthicsTradition(preset.ethicsTradition);
    setUsesDeception(false);
    setCellMeans(preset.defaultCellMeans);
    setCustomStimuli({
      A0B0: pickExpTri(lang, preset.cellStimuli.A0B0),
      A1B0: pickExpTri(lang, preset.cellStimuli.A1B0),
      A0B1: pickExpTri(lang, preset.cellStimuli.A0B1),
      A1B1: pickExpTri(lang, preset.cellStimuli.A1B1),
    });
  }, [preset, lang]);

  useEffect(() => {
    setActiveStation(initialStation);
  }, [initialStation]);

  // Core shared engines
  const powerRes = useMemo(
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
        clusterSize: 2,
        clusterIcc: 0.12,
      }),
    [effectSizeD, cellN, structure, interactionPattern, withinCorr, cupedR2],
  );

  const stimulusAudit = useMemo(
    () =>
      auditStimulusAndProtocol({
        controlText: customStimuli.A0B0,
        treatmentText: customStimuli[compareTargetCell],
        flowOrder,
        ethicsTradition,
        usesCoverStoryDeception: usesDeception,
        includesDebriefing,
        includesBehavioralDv,
      }),
    [
      customStimuli,
      compareTargetCell,
      flowOrder,
      ethicsTradition,
      usesDeception,
      includesDebriefing,
      includesBehavioralDv,
    ],
  );

  const fieldingRes = useMemo(
    () =>
      simulateFieldingAndAttrition({
        enrolledTotal: Math.round(
          (cellN * 4) / Math.max(0.5, 1 - preScreenPct / 100),
        ),
        preScreenExcludedPct: preScreenPct,
        dropoutControlPct,
        dropoutTreatmentPct: dropoutTreatPct,
        mcFailControlPct,
        mcFailTreatmentPct: mcFailTreatPct,
        trueEffectD: effectSizeD,
        dropMcFailuresInAnalysis: dropMcFailures,
      }),
    [
      cellN,
      preScreenPct,
      dropoutControlPct,
      dropoutTreatPct,
      mcFailControlPct,
      mcFailTreatPct,
      effectSizeD,
      dropMcFailures,
    ],
  );

  const aPrioriFocalCellIdx = useMemo<0 | 1 | 2 | 3>(() => {
    const baselineCells = [
      preset.defaultCellMeans.A0B0,
      preset.defaultCellMeans.A1B0,
      preset.defaultCellMeans.A0B1,
      preset.defaultCellMeans.A1B1,
    ];
    let bestIdx = 0;
    for (let i = 1; i < 4; i++) {
      if (baselineCells[i] > baselineCells[bestIdx]) bestIdx = i;
    }
    return bestIdx as 0 | 1 | 2 | 3;
  }, [preset]);

  const postAttritionTotalN = useMemo(() => {
    const retentionRatio =
      (fieldingRes.analyzedControlN + fieldingRes.analyzedTreatN) /
      Math.max(fieldingRes.randomizedN, 1);
    return structure === "within"
      ? Math.max(12, Math.round(cellN * retentionRatio))
      : fieldingRes.analyzedControlN + fieldingRes.analyzedTreatN;
  }, [fieldingRes, structure, cellN]);

  const analysisRes = useMemo(
    () =>
      analyzeFactorialAndFloodlight({
        mA0B0: cellMeans.A0B0,
        mA1B0: cellMeans.A1B0,
        mA0B1: cellMeans.A0B1,
        mA1B1: cellMeans.A1B1,
        sd: cellMeans.sd,
        cellN,
        structure,
        withinCorrelation: withinCorr,
        postAttritionTotalN,
        aPrioriFocalCellIdx,
      }),
    [
      cellMeans,
      cellN,
      structure,
      withinCorr,
      postAttritionTotalN,
      aPrioriFocalCellIdx,
    ],
  );

  const statCode = useMemo(
    () => generateStatisticalCode({ preset, lang, codeLang, customModel }),
    [preset, lang, codeLang, customModel],
  );

  const asPredictedText = useMemo(
    () =>
      generateAsPredictedDraft({
        preset,
        lang,
        cellN,
        structure,
        includesBehavioralDv,
        customModel,
      }),
    [preset, lang, cellN, structure, includesBehavioralDv, customModel],
  );

  const jarsDraftText = useMemo(
    () =>
      generateJarsQuantDraft({
        preset,
        lang,
        analysis: analysisRes,
        fielding: fieldingRes,
        flowOrder,
        includesBehavioralDv,
        customModel,
      }),
    [
      preset,
      lang,
      analysisRes,
      fieldingRes,
      flowOrder,
      includesBehavioralDv,
      customModel,
    ],
  );

  const r2Challenges = useMemo(
    () =>
      getReviewer2Challenges({
        isPowered: powerRes.isAdequatelyPowered,
        passesCeterisParibus: stimulusAudit.passesCeterisParibus,
        flowOrder,
        dropMcFailures,
        includesBehavioralDv,
        hasDifferentialAttrition: fieldingRes.hasDifferentialAttritionWarning,
      }),
    [
      powerRes.isAdequatelyPowered,
      stimulusAudit.passesCeterisParibus,
      flowOrder,
      dropMcFailures,
      includesBehavioralDv,
      fieldingRes.hasDifferentialAttritionWarning,
    ],
  );

  const overallQ1Score = useMemo(() => {
    const guardedCount = r2Challenges.filter((c) => c.status === "guarded").length;
    return Math.round(
      0.45 * stimulusAudit.rigorScore +
        0.55 * ((guardedCount / r2Challenges.length) * 100),
    );
  }, [r2Challenges, stimulusAudit.rigorScore]);

  const stationHealthMap: Record<ExperimentStationId, "ok" | "warn"> = {
    "causal-arc": "ok",
    "design-matrix": powerRes.isAdequatelyPowered ? "ok" : "warn",
    "stimulus-irb": stimulusAudit.warnings.length === 0 ? "ok" : "warn",
    "fielding-consort":
      !fieldingRes.hasDifferentialAttritionWarning && !dropMcFailures
        ? "ok"
        : "warn",
    "interaction-code": "ok",
    "manuscript-q1": overallQ1Score >= 80 ? "ok" : "warn",
  };

  const currentStationIdx = EXPERIMENT_STATIONS.findIndex(
    (s) => s.id === activeStation,
  );
  const stationMeta =
    EXPERIMENT_STATIONS[currentStationIdx] || EXPERIMENT_STATIONS[0];
  const linkedTerms = EXPERIMENT_LAB_DICTIONARY_LINKS[activeStation];

  return (
    <div
      className={`w-full flex flex-col bg-[#F6F8FA] dark:bg-[#060911] text-slate-900 dark:text-slate-100 ${
        isFullscreenMode
          ? "fixed inset-0 z-50 h-screen overflow-hidden"
          : "min-h-screen lg:h-screen lg:overflow-hidden"
      }`}
    >
      {!isFullscreenMode && <SiteHeader />}

      {/* SLIM SINGLE-ROW STUDIO COMMAND BAR (52px) */}
      <div className="shrink-0 w-full h-13 border-b border-slate-200/90 dark:border-slate-800/90 bg-white/95 dark:bg-[#0B101D]/95 backdrop-blur-md px-3 sm:px-5 flex items-center justify-between gap-2.5 z-30">
        {/* Left: Brand Badge + Sleek 9-Discipline Dropdown Picker */}
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-teal-500 to-emerald-600 text-white flex items-center justify-center shadow-xs">
              <FlaskConical size={14} />
            </div>
            <span className="font-serif text-sm font-bold text-slate-900 dark:text-white tracking-tight">
              {tx({
                vi: "Thí nghiệm KHXH",
                en: "Experiment Studio",
                zh: "社会科学实验台",
              })}
            </span>
          </div>

          <span className="hidden sm:inline text-slate-300 dark:text-slate-700">/</span>

          {/* Compact 9-Discipline Dropdown */}
          <div ref={disciplineMenuRef} className="relative min-w-0">
            <button
              type="button"
              onClick={() => setIsDisciplineMenuOpen((o) => !o)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100/90 dark:bg-slate-900 hover:bg-slate-200/70 dark:hover:bg-slate-800 border border-slate-200/90 dark:border-slate-700/80 text-xs font-semibold text-slate-800 dark:text-slate-100 transition cursor-pointer max-w-[230px] sm:max-w-[300px]"
            >
              <span className="w-2 h-2 rounded-full bg-teal-500 shrink-0" />
              <span className="truncate">{pickExpTri(lang, preset.badge)}</span>
              <ChevronDown
                size={13}
                className={`text-slate-400 shrink-0 transition-transform ${
                  isDisciplineMenuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isDisciplineMenuOpen && (
              <div className="absolute left-0 top-full mt-2 w-80 sm:w-96 rounded-2xl bg-white dark:bg-[#0E1424] border border-slate-200 dark:border-slate-800 shadow-2xl shadow-slate-900/15 dark:shadow-black/50 p-2 z-50">
                <div className="px-2.5 py-1.5 text-[10px] font-mono uppercase tracking-widest font-bold text-slate-400">
                  {tx({
                    vi: "Chọn 1 trong 9 Ngành Khoa học Xã hội (Chuẩn Q1)",
                    en: "Select 1 of 9 Social Science Paradigms (Q1)",
                    zh: "选择 9 大社会科学学科标准范式（Q1）",
                  })}
                </div>
                <div className="max-h-80 overflow-y-auto space-y-0.5">
                  {SOCIAL_EXPERIMENT_PRESETS.map((item, idx) => {
                    const active = item.id === disciplineId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setDisciplineId(item.id);
                          setIsDisciplineMenuOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-xl transition cursor-pointer flex items-start gap-2.5 ${
                          active
                            ? "bg-teal-50 dark:bg-teal-950/60 text-teal-900 dark:text-teal-200 ring-1 ring-teal-300 dark:ring-teal-800"
                            : "hover:bg-slate-50 dark:hover:bg-slate-800/70 text-slate-700 dark:text-slate-200"
                        }`}
                      >
                        <span className="text-[11px] font-mono font-bold text-teal-600 dark:text-teal-400 mt-0.5 w-4 shrink-0">
                          0{idx + 1}
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs font-bold leading-snug">
                            {pickExpTri(lang, item.disciplineName)}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                            {pickExpTri(lang, item.title)}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Q1 Score Pill + Lexicon Toggle + Participant Role-Play + Fullscreen */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <div className="hidden md:inline-flex items-center gap-2 px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-xs">
            <span className="text-[10px] font-mono uppercase text-slate-500">
              Q1
            </span>
            <div className="w-14 h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${
                  overallQ1Score >= 85
                    ? "bg-emerald-500"
                    : overallQ1Score >= 65
                      ? "bg-amber-500"
                      : "bg-rose-500"
                }`}
                style={{ width: `${overallQ1Score}%` }}
              />
            </div>
            <span className="font-mono font-bold text-[11px]">
              {overallQ1Score}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setShowLexiconBar((s) => !s)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
              showLexiconBar
                ? "bg-teal-50 dark:bg-teal-950/60 border-teal-300 dark:border-teal-700 text-teal-800 dark:text-teal-200"
                : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-teal-400"
            }`}
            title={tx({
              vi: "Hiện/Ẩn dải khái niệm Từ điển liên kết",
              en: "Toggle linked dictionary concepts",
              zh: "展开/收起关联词典术语条",
            })}
          >
            <BookOpen size={13} />
            <span className="hidden lg:inline">
              {tx({ vi: "Từ điển", en: "Lexicon", zh: "术语" })} ({linkedTerms.length})
            </span>
          </button>

          <button
            type="button"
            onClick={() => setIsSandboxOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white text-xs font-bold shadow-xs shadow-teal-600/20 transition cursor-pointer"
          >
            <Shuffle size={13} />
            <span>
              {tx({
                vi: "Thử vai Đáp viên",
                en: "Role-Play",
                zh: "盲测体验",
              })}
            </span>
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
              isFullscreenMode
                ? "bg-rose-600 text-white border-rose-600 hover:bg-rose-700"
                : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-teal-400"
            }`}
            title={
              isFullscreenMode
                ? tx({ vi: "Thoát toàn màn hình", en: "Exit Fullscreen", zh: "退出全屏" })
                : tx({ vi: "Toàn màn hình", en: "Fullscreen", zh: "全屏模式" })
            }
          >
            {isFullscreenMode ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
            <span className="hidden xl:inline">
              {isFullscreenMode
                ? tx({ vi: "Thoát", en: "Exit", zh: "退出" })
                : tx({ vi: "Toàn màn hình", en: "Fullscreen", zh: "全屏" })}
            </span>
          </button>
        </div>
      </div>

      {/* MOBILE / TABLET HORIZONTAL STATION PILLS (HIDDEN ON LG+ WHERE LEFT RAIL TAKES OVER) */}
      <div className="lg:hidden shrink-0 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B101D] px-3 py-2 flex items-center gap-1.5 overflow-x-auto">
        {EXPERIMENT_STATIONS.map((st) => {
          const isAct = st.id === activeStation;
          const health = stationHealthMap[st.id];
          return (
            <button
              key={st.id}
              type="button"
              onClick={() => setActiveStation(st.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 flex items-center gap-1.5 border transition cursor-pointer ${
                isAct
                  ? "bg-teal-600 text-white border-teal-600"
                  : "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isAct
                    ? "bg-white"
                    : health === "ok"
                      ? "bg-emerald-500"
                      : "bg-amber-500"
                }`}
              />
              <span>{pickExpTri(lang, st.shortTitle)}</span>
            </button>
          );
        })}
      </div>

      {/* WORKBENCH BODY: LEFT 6-STATION RAIL (DESKTOP) + BREATHING FULL-WIDTH MAIN CANVAS */}
      <div className="flex-1 min-h-0 flex overflow-hidden">
        {/* LEFT SIDEBAR RAIL (LG+) */}
        <aside className="hidden lg:flex flex-col w-60 xl:w-64 shrink-0 border-r border-slate-200/90 dark:border-slate-800/90 bg-white/80 dark:bg-[#0A0F1C] p-3 justify-between gap-3 overflow-y-auto">
          <div className="space-y-1.5">
            <div className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-widest font-bold text-slate-400">
              {tx({
                vi: "Lộ trình 6 Trạm Thực nghiệm",
                en: "6-Station Causal Workflow",
                zh: "6 站因果实验流程",
              })}
            </div>

            <nav
              aria-label={tx({
                vi: "6 Trạm Thiết kế Thí nghiệm",
                en: "6 Experimental Workstations",
                zh: "6 大实验研究工作站",
              })}
              className="space-y-1"
            >
              {EXPERIMENT_STATIONS.map((st) => {
                const isAct = st.id === activeStation;
                const health = stationHealthMap[st.id];
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setActiveStation(st.id)}
                    className={`w-full text-left rounded-xl px-3 py-2.5 transition cursor-pointer flex items-start gap-2.5 border ${
                      isAct
                        ? "bg-teal-600 text-white border-teal-600 shadow-sm shadow-teal-600/20"
                        : "bg-transparent border-transparent hover:bg-slate-100/80 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-200"
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-5 h-5 rounded-md text-[10px] font-mono font-bold flex items-center justify-center shrink-0 ${
                        isAct
                          ? "bg-white/20 text-white"
                          : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                      }`}
                    >
                      {st.index}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-bold truncate leading-tight">
                          {pickExpTri(lang, st.shortTitle).replace(/^\d+\.\s*/, "")}
                        </span>
                        {health === "ok" ? (
                          <CheckCircle2
                            size={12}
                            className={
                              isAct ? "text-teal-100 shrink-0" : "text-emerald-500 shrink-0"
                            }
                          />
                        ) : (
                          <AlertTriangle
                            size={12}
                            className={
                              isAct ? "text-amber-200 shrink-0" : "text-amber-500 shrink-0"
                            }
                          />
                        )}
                      </div>
                      <div
                        className={`text-[10px] leading-snug mt-0.5 line-clamp-1 ${
                          isAct ? "text-teal-100" : "text-slate-500 dark:text-slate-400"
                        }`}
                      >
                        {pickExpTri(lang, st.deliverable)}
                      </div>
                    </div>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Bottom Sidebar Live Experiment Snapshot */}
          <div className="rounded-2xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 p-3.5 space-y-2.5">
            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider font-bold text-slate-500">
              <span className="inline-flex items-center gap-1">
                <Sparkles size={11} className="text-teal-600" />
                {tx({ vi: "Hồ sơ Đang chạy", en: "Live Study", zh: "当前实验参数" })}
              </span>
              <span className="text-teal-600 dark:text-teal-400">
                N = {structure === "within" ? cellN : cellN * 4}
              </span>
            </div>
            <div className="text-[11px] font-bold text-slate-800 dark:text-slate-100 line-clamp-2 leading-snug">
              {customModel.title}
            </div>
            <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1 border-t border-slate-200/70 dark:border-slate-800">
              <span>{structure}</span>
              <Link
                href={localizePath(stationMeta.href)}
                className="inline-flex items-center gap-1 text-teal-700 dark:text-teal-400 font-mono hover:underline"
              >
                <span>Deep-link</span>
                <ExternalLink size={10} />
              </Link>
            </div>
          </div>
        </aside>

        {/* MAIN INTERACTIVE WORKBENCH CANVAS */}
        <main className="flex-1 min-w-0 min-h-0 overflow-y-auto px-4 sm:px-6 xl:px-8 py-5 space-y-4">
          {/* Clean Editorial Station Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-1 border-b border-slate-200/70 dark:border-slate-800/80">
            <div className="min-w-0">
              <div className="text-[11px] font-mono uppercase tracking-wider text-teal-700 dark:text-teal-400 font-bold">
                {pickExpTri(lang, preset.disciplineName)} · {stationMeta.index}/06
              </div>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-slate-900 dark:text-white tracking-tight mt-0.5">
                {pickExpTri(lang, stationMeta.title)}
              </h2>
              <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 mt-0.5 max-w-4xl">
                {pickExpTri(lang, stationMeta.subtitle)}
              </p>
            </div>
          </div>

          {/* On-Demand Linked Dictionary Strip (zero wasted vertical space when collapsed) */}
          {showLexiconBar && (
            <DictionaryConceptStrip
              items={linkedTerms}
              languageMode={lang}
              accent="teal"
              compact
            />
          )}

          {/* Active Station Content */}
          {activeStation === "causal-arc" && (
            <Station1CausalArc
              preset={preset}
              customModel={customModel}
              onChangeCustomModel={setCustomModel}
              onResetCustomModel={() =>
                setCustomModel(buildDefaultCustomModel(preset, lang))
              }
            />
          )}

          {activeStation === "design-matrix" && (
            <Station2DesignMatrix
              preset={preset}
              customModel={customModel}
              structure={structure}
              onChangeStructure={setStructure}
              interactionPattern={interactionPattern}
              onChangeInteractionPattern={setInteractionPattern}
              effectSizeD={effectSizeD}
              onChangeEffectSizeD={setEffectSizeD}
              cellN={cellN}
              onChangeCellN={setCellN}
              withinCorr={withinCorr}
              onChangeWithinCorr={setWithinCorr}
              cupedR2={cupedR2}
              onChangeCupedR2={setCupedR2}
              includesBehavioralDv={includesBehavioralDv}
            />
          )}

          {activeStation === "stimulus-irb" && (
            <Station3StimulusIrb
              preset={preset}
              customModel={customModel}
              customStimuli={customStimuli}
              onChangeCustomStimuli={setCustomStimuli}
              onResetStimuli={() =>
                setCustomStimuli({
                  A0B0: pickExpTri(lang, preset.cellStimuli.A0B0),
                  A1B0: pickExpTri(lang, preset.cellStimuli.A1B0),
                  A0B1: pickExpTri(lang, preset.cellStimuli.A0B1),
                  A1B1: pickExpTri(lang, preset.cellStimuli.A1B1),
                })
              }
              compareTargetCell={compareTargetCell}
              onChangeCompareTargetCell={setCompareTargetCell}
              stimulusAudit={stimulusAudit}
              flowOrder={flowOrder}
              onChangeFlowOrder={setFlowOrder}
              ethicsTradition={ethicsTradition}
              onChangeEthicsTradition={setEthicsTradition}
              usesDeception={usesDeception}
              onChangeUsesDeception={setUsesDeception}
              includesDebriefing={includesDebriefing}
              onChangeIncludesDebriefing={setIncludesDebriefing}
              includesBehavioralDv={includesBehavioralDv}
              onChangeIncludesBehavioralDv={setIncludesBehavioralDv}
              onOpenSandbox={() => setIsSandboxOpen(true)}
            />
          )}

          {activeStation === "fielding-consort" && (
            <Station4FieldingConsort
              preset={preset}
              fieldingRes={fieldingRes}
              effectSizeD={effectSizeD}
              preScreenPct={preScreenPct}
              onChangePreScreenPct={setPreScreenPct}
              dropoutControlPct={dropoutControlPct}
              onChangeDropoutControlPct={setDropoutControlPct}
              dropoutTreatPct={dropoutTreatPct}
              onChangeDropoutTreatPct={setDropoutTreatPct}
              mcFailTreatPct={mcFailTreatPct}
              onChangeMcFailTreatPct={setMcFailTreatPct}
              dropMcFailures={dropMcFailures}
              onChangeDropMcFailures={setDropMcFailures}
            />
          )}

          {activeStation === "interaction-code" && (
            <Station5InteractionCode
              preset={preset}
              customModel={customModel}
              cellMeans={cellMeans}
              onChangeCellMeans={setCellMeans}
              analysisRes={analysisRes}
              codeLang={codeLang}
              onChangeCodeLang={setCodeLang}
              statCode={statCode}
            />
          )}

          {activeStation === "manuscript-q1" && (
            <Station6ManuscriptQ1
              preset={preset}
              customModel={customModel}
              jarsDraftText={jarsDraftText}
              asPredictedText={asPredictedText}
              statCode={statCode}
              r2Challenges={r2Challenges}
              isPowered={powerRes.isAdequatelyPowered}
              passesCeterisParibus={stimulusAudit.passesCeterisParibus}
              flowOrder={flowOrder}
              dropMcFailures={dropMcFailures}
              hasDifferentialAttrition={fieldingRes.hasDifferentialAttritionWarning}
              includesBehavioralDv={includesBehavioralDv}
              includesDebriefing={includesDebriefing}
              usesDeception={usesDeception}
              ethicsTradition={ethicsTradition}
            />
          )}

          <div className="pt-2">
            <CcByLicenseNotice />
          </div>
        </main>
      </div>

      {/* SLIM STICKY BOTTOM STEPPER BAR */}
      <footer className="shrink-0 w-full h-12 border-t border-slate-200/90 dark:border-slate-800/90 bg-white/95 dark:bg-[#0B101D]/95 backdrop-blur px-4 sm:px-6 flex items-center justify-between gap-3">
        <button
          type="button"
          disabled={currentStationIdx <= 0}
          onClick={() =>
            setActiveStation(EXPERIMENT_STATIONS[currentStationIdx - 1].id)
          }
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold disabled:opacity-35 hover:border-teal-400 transition cursor-pointer"
        >
          <ArrowLeft size={14} />
          <span>
            {tx({ vi: "Trạm trước", en: "Previous", zh: "上一站" })}
          </span>
        </button>

        {/* Step Progress Dots */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            {EXPERIMENT_STATIONS.map((st, idx) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setActiveStation(st.id)}
                aria-label={pickExpTri(lang, st.shortTitle)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  st.id === activeStation
                    ? "w-6 bg-teal-600"
                    : idx < currentStationIdx
                      ? "w-2 bg-teal-400/70"
                      : "w-2 bg-slate-300 dark:bg-slate-700"
                }`}
              />
            ))}
          </div>
          <span className="text-[11px] font-mono text-slate-500 hidden sm:inline">
            {currentStationIdx + 1} / {EXPERIMENT_STATIONS.length}
          </span>
        </div>

        {currentStationIdx < EXPERIMENT_STATIONS.length - 1 ? (
          <button
            type="button"
            onClick={() =>
              setActiveStation(EXPERIMENT_STATIONS[currentStationIdx + 1].id)
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition cursor-pointer shadow-xs"
          >
            <span>
              {tx({ vi: "Trạm tiếp theo", en: "Next Station", zh: "下一站" })}
            </span>
            <ArrowRight size={14} />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setIsSandboxOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition cursor-pointer shadow-xs"
          >
            <Shuffle size={14} />
            <span>
              {tx({
                vi: "Thử vai Người tham gia",
                en: "Launch Sandbox",
                zh: "启动盲测沙盒",
              })}
            </span>
          </button>
        )}
      </footer>

      <ParticipantRoleplayModal
        isOpen={isSandboxOpen}
        onClose={() => setIsSandboxOpen(false)}
        preset={preset}
        customModel={customModel}
        cellMeans={cellMeans}
        customStimuli={customStimuli}
        flowOrder={flowOrder}
        includesBehavioralDv={includesBehavioralDv}
      />
    </div>
  );
}

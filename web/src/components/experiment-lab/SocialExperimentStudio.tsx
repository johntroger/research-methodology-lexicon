"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import {
  Shuffle,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ArrowLeft,
  Copy,
  Check,
  Download,
  Layers,
  ShieldCheck,
  BarChart3,
  FileCode2,
  BookOpen,
  Sparkles,
  FlaskConical,
  ExternalLink,
  RefreshCw,
  Eye,
  Scale,
  Award,
  Maximize2,
  Minimize2,
} from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import GlossaryLink from "@/components/GlossaryLink";
import DictionaryConceptStrip from "@/components/DictionaryConceptStrip";
import CcByLicenseNotice from "@/components/CcByLicenseNotice";
import ParticipantRoleplayModal, {
  type CellKey,
} from "@/components/experiment-lab/ParticipantRoleplayModal";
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
  buildConsortSpiSvg,
  analyzeFactorialAndFloodlight,
  generateStatisticalCode,
  generateAsPredictedDraft,
  generateJarsQuantDraft,
  getReviewer2Challenges,
  formatPValue,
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
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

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
      // Fallback: CSS fixed inset-0 fullscreen still works even if browser blocks Fullscreen API
    }
  };

  const preset = useMemo(
    () =>
      SOCIAL_EXPERIMENT_PRESETS.find((p) => p.id === disciplineId) ||
      SOCIAL_EXPERIMENT_PRESETS[0],
    [disciplineId],
  );

  // Station 1 & 2 state
  const [structure, setStructure] = useState<AssignmentStructure>(
    preset.defaultStructure,
  );
  const [interactionPattern, setInteractionPattern] =
    useState<InteractionPattern>(preset.interactionPattern);
  const [effectSizeD, setEffectSizeD] = useState<number>(0.45);
  const [cellN, setCellN] = useState<number>(120);
  const [withinCorr, setWithinCorr] = useState<number>(0.5);
  const [cupedR2, setCupedR2] = useState<number>(0.25);

  // Station 3 state (Stimuli, Flow & IRB)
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

  // Station 4 state (Fielding & Attrition)
  const [preScreenPct, setPreScreenPct] = useState<number>(8);
  const [dropoutControlPct, setDropoutControlPct] = useState<number>(4);
  const [dropoutTreatPct, setDropoutTreatPct] = useState<number>(5);
  const [mcFailControlPct, setMcFailControlPct] = useState<number>(6);
  const [mcFailTreatPct, setMcFailTreatPct] = useState<number>(8);
  const [dropMcFailures, setDropMcFailures] = useState<boolean>(false);

  // Station 5 state (4 cell means & code tab)
  const [cellMeans, setCellMeans] = useState(preset.defaultCellMeans);
  const [codeLang, setCodeLang] = useState<"r" | "spss" | "stata" | "python">(
    "r",
  );

  // Sync preset & language updates cleanly
  useEffect(() => {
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

  // Core computations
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
        enrolledTotal: Math.round((cellN * 4) / Math.max(0.5, 1 - preScreenPct / 100)),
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

  const analysisRes = useMemo(
    () =>
      analyzeFactorialAndFloodlight({
        mA0B0: cellMeans.A0B0,
        mA1B0: cellMeans.A1B0,
        mA0B1: cellMeans.A0B1,
        mA1B1: cellMeans.A1B1,
        sd: cellMeans.sd,
        cellN,
      }),
    [cellMeans, cellN],
  );

  const statCode = useMemo(
    () => generateStatisticalCode({ preset, lang, codeLang }),
    [preset, lang, codeLang],
  );

  const asPredictedText = useMemo(
    () =>
      generateAsPredictedDraft({
        preset,
        lang,
        cellN,
        structure,
        includesBehavioralDv,
      }),
    [preset, lang, cellN, structure, includesBehavioralDv],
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
      }),
    [preset, lang, analysisRes, fieldingRes, flowOrder, includesBehavioralDv],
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
      0.45 * stimulusAudit.rigorScore + 0.55 * ((guardedCount / r2Challenges.length) * 100),
    );
  }, [r2Challenges, stimulusAudit.rigorScore]);

  const currentStationIdx = EXPERIMENT_STATIONS.findIndex(
    (s) => s.id === activeStation,
  );
  const stationMeta =
    EXPERIMENT_STATIONS[currentStationIdx] || EXPERIMENT_STATIONS[0];

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const handleDownloadText = (filename: string, content: string, mime = "text/markdown") => {
    const blob = new Blob([content], { type: `${mime};charset=utf-8` });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  // SVG Plot geometry for Station 5 (2x2 Simple Slopes)
  const plot2x2 = useMemo(() => {
    const minY = 1;
    const maxY = 7;
    const mapY = (val: number) =>
      215 - ((Math.min(Math.max(val, minY), maxY) - minY) / (maxY - minY)) * 170;
    return {
      xLow: 110,
      xHigh: 310,
      yA0B0: mapY(cellMeans.A0B0),
      yA1B0: mapY(cellMeans.A1B0),
      yA0B1: mapY(cellMeans.A0B1),
      yA1B1: mapY(cellMeans.A1B1),
      ciPx: (analysisRes.cellCiHalfWidth / 6) * 170,
      mapY,
    };
  }, [cellMeans, analysisRes.cellCiHalfWidth]);

  // SVG Plot geometry for Station 5 (Johnson-Neyman Floodlight)
  const plotJn = useMemo(() => {
    const pts = analysisRes.floodlightPoints;
    const allVals = pts.flatMap((p) => [p.ciLow, p.ciHigh, 0]);
    const minV = Math.min(...allVals, -1.5);
    const maxV = Math.max(...allVals, 2.5);
    const span = Math.max(maxV - minV, 1);
    const mapX = (w: number) => 55 + ((w - 1) / 6) * 320;
    const mapY = (v: number) => 215 - ((v - minV) / span) * 170;

    const linePath = pts
      .map((p, i) => `${i === 0 ? "M" : "L"} ${mapX(p.w).toFixed(1)} ${mapY(p.effect).toFixed(1)}`)
      .join(" ");
    const upper = pts
      .map((p, i) => `${i === 0 ? "M" : "L"} ${mapX(p.w).toFixed(1)} ${mapY(p.ciHigh).toFixed(1)}`)
      .join(" ");
    const lower = [...pts]
      .reverse()
      .map((p) => `L ${mapX(p.w).toFixed(1)} ${mapY(p.ciLow).toFixed(1)}`)
      .join(" ");
    const bandPath = `${upper} ${lower} Z`;

    return { mapX, mapY, linePath, bandPath, yZero: mapY(0), minV, maxV };
  }, [analysisRes.floodlightPoints]);

  return (
    <div
      className={`w-full flex flex-col bg-slate-50 dark:bg-[#050811] text-slate-900 dark:text-slate-100 ${
        isFullscreenMode
          ? "fixed inset-0 z-50 h-screen overflow-hidden"
          : "min-h-screen lg:h-screen lg:overflow-hidden"
      }`}
    >
      {!isFullscreenMode && <SiteHeader />}

      {/* Compact Full-Width Studio Top Toolbar, 9-Discipline Switcher & 6-Station Stepper */}
      <div className="shrink-0 w-full border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#080D19]/95 backdrop-blur px-4 sm:px-6 xl:px-8 py-2.5 space-y-2.5">
        {/* Row 1: Studio Title + Rigor Score + Role-Play + Fullscreen Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-teal-600/10 dark:bg-teal-400/15 border border-teal-300/60 dark:border-teal-800 text-teal-700 dark:text-teal-300 flex items-center justify-center shrink-0">
              <FlaskConical size={16} />
            </div>
            <div className="min-w-0">
              <h1 className="font-serif text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate leading-tight">
                {tx({
                  vi: "Phòng Thí nghiệm Khoa học Xã hội Thực chiến (Q1 / FT50)",
                  en: "Social Science Experimentation Studio (Q1 / FT50)",
                  zh: "社会科学实验研究实战台（Q1 / FT50 全流程）",
                })}
              </h1>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                {pickExpTri(lang, preset.disciplineName)} — {pickExpTri(lang, preset.title)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 flex-wrap">
            <div className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-2.5 py-1.5 text-xs">
              <span className="text-[10px] font-mono uppercase text-slate-500 dark:text-slate-400">
                {tx({ vi: "Chuẩn Q1", en: "Q1 Rigor", zh: "Q1 严密性" })}
              </span>
              <span
                className={`font-black font-mono ${
                  overallQ1Score >= 85
                    ? "text-emerald-600 dark:text-emerald-400"
                    : overallQ1Score >= 65
                      ? "text-amber-600 dark:text-amber-400"
                      : "text-rose-600 dark:text-rose-400"
                }`}
              >
                {overallQ1Score}/100
              </span>
            </div>

            <button
              type="button"
              onClick={() => setIsSandboxOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white text-xs font-bold shadow-xs transition cursor-pointer"
            >
              <Shuffle size={14} />
              <span>
                {tx({
                  vi: "Thử vai Người tham gia",
                  en: "Role-Play Participant",
                  zh: "扮演受试者体验",
                })}
              </span>
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer transition ${
                isFullscreenMode
                  ? "bg-rose-600 text-white border-rose-600 hover:bg-rose-700"
                  : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-teal-400"
              }`}
              title={
                isFullscreenMode
                  ? tx({ vi: "Thoát chế độ toàn màn hình", en: "Exit Fullscreen Mode", zh: "退出全屏模式" })
                  : tx({ vi: "Mở rộng toàn màn hình", en: "Expand to Fullscreen", zh: "切换至全屏模式" })
              }
            >
              {isFullscreenMode ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
              <span className="hidden md:inline">
                {isFullscreenMode
                  ? tx({ vi: "Thoát toàn màn hình", en: "Exit Fullscreen", zh: "退出全屏" })
                  : tx({ vi: "Toàn màn hình", en: "Fullscreen", zh: "全屏模式" })}
              </span>
            </button>
          </div>
        </div>

        {/* Row 2: 9 Social Science Discipline Quick Strip */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold shrink-0 mr-1">
            {tx({ vi: "9 Ngành:", en: "9 Fields:", zh: "9 学科：" })}
          </span>
          {SOCIAL_EXPERIMENT_PRESETS.map((item, idx) => {
            const active = item.id === disciplineId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setDisciplineId(item.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border whitespace-nowrap shrink-0 transition cursor-pointer ${
                  active
                    ? "bg-teal-600 text-white border-teal-600 shadow-2xs"
                    : "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-teal-400"
                }`}
              >
                <span className="font-mono opacity-75 mr-1">{idx + 1}.</span>
                {pickExpTri(lang, item.badge)}
              </button>
            );
          })}
        </div>

        {/* Row 3: 6-Station Full-Width Interactive Stepper */}
        <nav
          aria-label={tx({
            vi: "6 Trạm Thiết kế Thí nghiệm",
            en: "6 Experimental Workstations",
            zh: "6 大实验研究工作站",
          })}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1.5"
        >
          {EXPERIMENT_STATIONS.map((st) => {
            const isAct = st.id === activeStation;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => setActiveStation(st.id)}
                className={`text-left rounded-xl px-2.5 py-1.5 border transition cursor-pointer flex items-center justify-between gap-1.5 ${
                  isAct
                    ? "bg-teal-600 text-white border-teal-600 shadow-xs"
                    : "bg-slate-50/80 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-teal-400"
                }`}
              >
                <span className="text-[11px] font-bold truncate">
                  {pickExpTri(lang, st.shortTitle)}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Full-Width Edge-to-Edge Scrollable Main Canvas */}
      <main className="flex-1 min-h-0 overflow-y-auto w-full px-4 sm:px-6 xl:px-8 py-4 space-y-4">
        {/* Active Station Header & Dictionary Concept Strip */}
        <div className="space-y-2.5">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-3 flex flex-col md:flex-row md:items-center justify-between gap-2.5">
            <div className="min-w-0">
              <div className="text-[11px] font-mono uppercase tracking-wider text-teal-600 dark:text-teal-400 font-bold truncate">
                {pickExpTri(lang, preset.disciplineName)} —{" "}
                {tx({
                  vi: "Lý thuyết nền:",
                  en: "Foundational Theories:",
                  zh: "理论基础：",
                })}{" "}
                {preset.theoryBasis.join(" · ")}
              </div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white mt-0.5">
                {pickExpTri(lang, stationMeta.title)}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {pickExpTri(lang, stationMeta.subtitle)}
              </p>
            </div>
            <Link
              href={localizePath(stationMeta.href)}
              className="inline-flex items-center gap-1.5 text-[11px] font-mono text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-800 px-3 py-1.5 rounded-xl shrink-0 hover:bg-teal-100 dark:hover:bg-teal-900/50 transition"
            >
              <span>{stationMeta.href}</span>
              <ExternalLink size={12} />
            </Link>
          </div>

          <DictionaryConceptStrip
            items={EXPERIMENT_LAB_DICTIONARY_LINKS[activeStation]}
            languageMode={lang}
            accent="teal"
            compact
          />
        </div>

        {/* =================================================================
            STATION 01: CAUSAL HYPOTHESIS, LIBBY BOXES & 4-STUDY Q1 ARC
           ================================================================= */}
        {activeStation === "causal-arc" && (
          <div className="space-y-6">
            {/* Research Question & Causal Equation */}
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Sparkles size={16} className="text-teal-600" />
                  <span>{pickExpTri(lang, preset.title)}</span>
                </h3>
                <GlossaryLink
                  slug="predictive-validity-framework-libby-boxes"
                  label="Libby Boxes (2002) ↗"
                />
              </div>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-950/60 p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800">
                <strong>
                  {tx({
                    vi: "Câu hỏi nhân quả mục tiêu:",
                    en: "Focal Causal Question:",
                    zh: "核心因果研究问题：",
                  })}
                </strong>{" "}
                {pickExpTri(lang, preset.researchQuestion)}
              </p>

              {/* Visual 5-Link Libby Boxes Framework */}
              <div className="rounded-2xl border border-teal-200 dark:border-teal-900/70 bg-gradient-to-b from-teal-50/40 to-white dark:from-teal-950/20 dark:to-slate-950 p-4 sm:p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-bold text-teal-800 dark:text-teal-300 uppercase tracking-wide">
                    {tx({
                      vi: "Sơ đồ Hiệu lực Dự đoán 5 Liên kết (Libby, Bloomfield & Nelson, 2002)",
                      en: "5-Link Predictive Validity Framework (Libby Boxes Blueprint)",
                      zh: "Libby Boxes 五链路实验效度诊断图（概念层 vs. 操作层分离）",
                    })}
                  </div>
                  <div className="flex items-center gap-2">
                    <GlossaryLink slug="construct-validity" compact label="Construct Validity ↗" />
                    <GlossaryLink slug="moderation-of-process-causal-chain" compact label="Causal Chain ↗" />
                  </div>
                </div>

                {/* Plane 1: Conceptual Theory */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center">
                  <div className="rounded-xl border-2 border-indigo-300 dark:border-indigo-800 bg-indigo-50/60 dark:bg-indigo-950/30 p-3.5">
                    <div className="text-[10px] font-mono font-bold uppercase text-indigo-700 dark:text-indigo-300">
                      {tx({
                        vi: "Tầng Lý thuyết: Khái niệm Độc lập (X)",
                        en: "Conceptual Plane: Construct X",
                        zh: "概念理论层：自变量构念 (X)",
                      })}
                    </div>
                    <div className="text-xs font-bold mt-1">
                      A: {pickExpTri(lang, preset.factorA.name)}
                    </div>
                    <div className="text-xs font-semibold text-slate-600 dark:text-slate-300 mt-0.5">
                      × B: {pickExpTri(lang, preset.factorB.name)}
                    </div>
                  </div>

                  <div className="text-center space-y-1 px-2">
                    <div className="text-[11px] font-mono font-bold text-indigo-700 dark:text-indigo-300">
                      {tx({
                        vi: "Liên kết 1: Lý thuyết nền",
                        en: "Link 1: Theory & Mechanism",
                        zh: "链路 1：理论因果机制",
                      })}
                    </div>
                    <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      ──({pickExpTri(lang, preset.mediator.name)})──▶
                    </div>
                    <div className="text-[10px] text-slate-500">
                      {preset.theoryBasis[0]}
                    </div>
                  </div>

                  <div className="rounded-xl border-2 border-indigo-300 dark:border-indigo-800 bg-indigo-50/60 dark:bg-indigo-950/30 p-3.5">
                    <div className="text-[10px] font-mono font-bold uppercase text-indigo-700 dark:text-indigo-300">
                      {tx({
                        vi: "Tầng Lý thuyết: Khái niệm Phụ thuộc (Y)",
                        en: "Conceptual Plane: Construct Y",
                        zh: "概念理论层：因变量构念 (Y)",
                      })}
                    </div>
                    <div className="text-xs font-bold mt-1">
                      {pickExpTri(lang, preset.outcomeY.name)}
                    </div>
                  </div>
                </div>

                {/* Vertical Construct Validity Arrows (Links 2 & 3) */}
                <div className="grid grid-cols-2 gap-4 text-center text-[11px] font-mono text-teal-700 dark:text-teal-300 py-1">
                  <div>
                    ▼{" "}
                    {tx({
                      vi: "Liên kết 2 (Construct Validity của Thao túng)",
                      en: "Link 2 (Manipulation Construct Validity)",
                      zh: "链路 2（实验操纵的构念效度）",
                    })}
                  </div>
                  <div>
                    ▼{" "}
                    {tx({
                      vi: "Liên kết 3 (Construct Validity của Đo lường DV)",
                      en: "Link 3 (Outcome Measurement Validity)",
                      zh: "链路 3（因变量测量的构念效度）",
                    })}
                  </div>
                </div>

                {/* Plane 2: Operational Experiment */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center">
                  <div className="rounded-xl border-2 border-teal-400 dark:border-teal-700 bg-white dark:bg-slate-900 p-3.5">
                    <div className="text-[10px] font-mono font-bold uppercase text-teal-700 dark:text-teal-400">
                      {tx({
                        vi: "Tầng Vận hành: Thao túng Kích thích (X_op)",
                        en: "Operational Plane: Stimulus (X_op)",
                        zh: "实验操作层：具体操纵刺激 (X_op)",
                      })}
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-200 mt-1">
                      • {pickExpTri(lang, preset.factorA.operationalOp)}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                      • {pickExpTri(lang, preset.factorB.operationalOp)}
                    </p>
                  </div>

                  <div className="text-center space-y-1 px-2">
                    <div className="text-[11px] font-mono font-bold text-teal-700 dark:text-teal-300">
                      {tx({
                        vi: "Liên kết 4: Hiệu lực Nội tại",
                        en: "Link 4: Internal Validity",
                        zh: "链路 4：实验内部效度",
                      })}
                    </div>
                    <div className="text-xs font-bold text-teal-600">
                      ══════ Ngẫu nhiên hóa / RCT ══════▶
                    </div>
                  </div>

                  <div className="rounded-xl border-2 border-teal-400 dark:border-teal-700 bg-white dark:bg-slate-900 p-3.5">
                    <div className="text-[10px] font-mono font-bold uppercase text-teal-700 dark:text-teal-400">
                      {tx({
                        vi: "Tầng Vận hành: Biến Quan sát & Hành vi (Y_op)",
                        en: "Operational Plane: Measured DV (Y_op)",
                        zh: "实验操作层：观测与行为指标 (Y_op)",
                      })}
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-200 mt-1">
                      {pickExpTri(lang, preset.outcomeY.operationalMeasure)}
                    </p>
                  </div>
                </div>

                {/* Link 5: Competing Confounds Blocked */}
                <div className="rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 p-3 text-xs text-amber-950 dark:text-amber-200 flex items-start gap-2">
                  <ShieldCheck size={16} className="text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <strong>
                      {tx({
                        vi: "Liên kết 5 — Chặn biến nhiễu cạnh tranh (Ceteris Paribus Controls):",
                        en: "Link 5 — Blocking Competing Confounds (Ceteris Paribus Controls):",
                        zh: "链路 5 —— 阻断竞争性混杂因素（Ceteris Paribus 严格控制）：",
                      })}
                    </strong>{" "}
                    {pickExpTri(lang, preset.confoundControl)}
                  </div>
                </div>
              </div>
            </div>

            {/* 4-Study Q1 Package Blueprint */}
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    {tx({
                      vi: "Kiến trúc Gói Bài báo Đa Thí nghiệm Chuẩn Tạp chí Q1 (Multi-Study Package)",
                      en: "Q1 Multi-Study Manuscript Architecture (Why 1 Experiment Is Rarely Enough)",
                      zh: "Q1 顶刊多实验递进论文架构（为何单一实验难以发表顶刊）",
                    })}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {tx({
                      vi: "Các tạp chí Q1 (JCR, JMR, OBHDP, JAP, Tourism Management) đòi hỏi sự phối hợp giữa Hiệu lực nội tại, Kiểm chứng cơ chế và Hiệu lực ngoại tại:",
                      en: "Top social-science journals expect a coordinated arc combining internal validity, process evidence, and real-world consequence:",
                      zh: "顶级社科期刊通常要求兼顾内部因果识别、中介过程证据与真实行为外部效度的递进式多研究组合：",
                    })}
                  </p>
                </div>
                <GlossaryLink slug="moderation-of-process-causal-chain" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">
                {preset.multiStudyArc.map((st, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-4 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded-md bg-teal-100 dark:bg-teal-950 text-teal-800 dark:text-teal-300 text-[10px] font-mono font-bold">
                        0{idx + 1}
                      </span>
                      <span className="text-[11px] font-semibold text-teal-700 dark:text-teal-400">
                        {pickExpTri(lang, st.role)}
                      </span>
                    </div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white">
                      {pickExpTri(lang, st.label)}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {pickExpTri(lang, st.designSummary)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* =================================================================
            STATION 02: FACTORIAL MATRIX, 16x POWER & ASPREDICTED PREREG
           ================================================================= */}
        {activeStation === "design-matrix" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Design Controls & 16x Power Calculator */}
            <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold flex items-center gap-2">
                  <Layers size={16} className="text-teal-600" />
                  <span>
                    {tx({
                      vi: "Cấu hình Ma trận Phân bổ & Định lý Cỡ mẫu Tương tác 4× / 16×",
                      en: "Allocation Architecture & Simonsohn's 4× / 16× Interaction Power",
                      zh: "实验分配架构与 Simonsohn 4 倍 / 16 倍交互样本量法则",
                    })}
                  </span>
                </h3>
                <GlossaryLink slug="attenuation-interaction-power-rule" />
              </div>

              {/* Assignment Structure */}
              <div className="space-y-2">
                <div className="text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2">
                  <span>
                    {tx({
                      vi: "1. Cấu trúc phân bổ người tham gia:",
                      en: "1. Participant Assignment Structure:",
                      zh: "1. 受试者分配结构：",
                    })}
                  </span>
                  <GlossaryLink slug="between-subjects-design" compact label="Between ↗" />
                  <GlossaryLink slug="within-subjects-design" compact label="Within ↗" />
                  <GlossaryLink slug="counterbalancing-latin-square" compact label="Latin Square ↗" />
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(
                    [
                      {
                        id: "between",
                        label: { vi: "Between-Subjects", en: "Between-Subjects", zh: "被试间 (Between)" },
                      },
                      {
                        id: "within",
                        label: { vi: "Within (Latin Square)", en: "Within (Latin Square)", zh: "被试内 (拉丁方)" },
                      },
                      {
                        id: "mixed",
                        label: { vi: "Mixed Factorial", en: "Mixed Factorial", zh: "混合因子设计" },
                      },
                      {
                        id: "cluster-field",
                        label: { vi: "Cluster / Audit RCT", en: "Cluster / Audit RCT", zh: "整群 / 现场审计" },
                      },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setStructure(opt.id)}
                      className={`px-3 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                        structure === opt.id
                          ? "bg-teal-600 text-white border-teal-600"
                          : "bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700"
                      }`}
                    >
                      {pickExpTri(lang, opt.label)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Interaction Pattern */}
              <div className="space-y-2">
                <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
                  {tx({
                    vi: "2. Hình dạng giả thuyết tương tác 2×2 dự kiến:",
                    en: "2. Hypothesized 2×2 Interaction Shape:",
                    zh: "2. 预期检验的 2×2 交互效应形态：",
                  })}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {(
                    [
                      {
                        id: "attenuation",
                        label: {
                          vi: "Suy giảm / Tắt ở biên (Quy tắc 16×)",
                          en: "Attenuation / Knockout (16× Rule)",
                          zh: "边界衰减/消除型（16 倍法则）",
                        },
                      },
                      {
                        id: "crossover",
                        label: {
                          vi: "Đảo chiều dấu (Quy tắc 4×)",
                          en: "Cross-over Reversal (4× Rule)",
                          zh: "交叉反向型（4 倍法则）",
                        },
                      },
                      {
                        id: "additive",
                        label: {
                          vi: "Chỉ kiểm định Hiệu ứng chính (1×)",
                          en: "Main Effect Only (1×)",
                          zh: "仅检验主效应（1 倍基准）",
                        },
                      },
                    ] as const
                  ).map((pat) => (
                    <button
                      key={pat.id}
                      type="button"
                      onClick={() => setInteractionPattern(pat.id)}
                      className={`px-3 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                        interactionPattern === pat.id
                          ? "bg-indigo-600 text-white border-indigo-600"
                          : "bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700"
                      }`}
                    >
                      {pickExpTri(lang, pat.label)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sliders */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span>Effect Size (Cohen&apos;s d)</span>
                    <span className="font-mono text-teal-600 font-bold">{effectSizeD.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min={0.2}
                    max={0.9}
                    step={0.05}
                    value={effectSizeD}
                    onChange={(e) => setEffectSizeD(Number(e.target.value))}
                    className="w-full accent-teal-600"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span>
                      {tx({ vi: "Cỡ mẫu mỗi ô (n/cell)", en: "Sample per cell (n)", zh: "每单元样本量 (n)" })}
                    </span>
                    <span className="font-mono text-teal-600 font-bold">{cellN}</span>
                  </div>
                  <input
                    type="range"
                    min={25}
                    max={350}
                    step={5}
                    value={cellN}
                    onChange={(e) => setCellN(Number(e.target.value))}
                    className="w-full accent-teal-600"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="inline-flex items-center gap-1">
                      CUPED R² <GlossaryLink slug="cuped-variance-reduction-lin-estimator" compact />
                    </span>
                    <span className="font-mono text-teal-600 font-bold">{(cupedR2 * 100).toFixed(0)}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={0.6}
                    step={0.05}
                    value={cupedR2}
                    onChange={(e) => setCupedR2(Number(e.target.value))}
                    className="w-full accent-teal-600"
                  />
                </div>
              </div>

              {structure !== "between" && structure !== "cluster-field" && (
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span>
                      {tx({
                        vi: "Tương quan lặp lại trong cùng đáp viên (Within-subject rho):",
                        en: "Within-subject repeated-measures correlation (rho):",
                        zh: "被试内重复测量相关系数 (rho)：",
                      })}
                    </span>
                    <span className="font-mono text-teal-600 font-bold">{withinCorr.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min={0.1}
                    max={0.8}
                    step={0.05}
                    value={withinCorr}
                    onChange={(e) => setWithinCorr(Number(e.target.value))}
                    className="w-full accent-teal-600"
                  />
                </div>
              )}

              {/* Visual 3-Bar Power Comparison */}
              <div className="rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 p-4 space-y-3">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span>
                    {tx({
                      vi: `Tổng người tham gia hiện tại: N = ${powerRes.totalParticipants}`,
                      en: `Current Total Participants: N = ${powerRes.totalParticipants}`,
                      zh: `当前总受试者人数：N = ${powerRes.totalParticipants}`,
                    })}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] ${
                      powerRes.isAdequatelyPowered
                        ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                        : "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                    }`}
                  >
                    {powerRes.isAdequatelyPowered
                      ? tx({ vi: "Đạt chuẩn Power >= 80%", en: "Passes 80% Power Gate", zh: "已达 80% 统计功效标准" })
                      : tx({
                          vi: `Thiếu Power! Cần N >= ${powerRes.requiredTotalTarget}`,
                          en: `Underpowered! Need N >= ${powerRes.requiredTotalTarget}`,
                          zh: `功效不足！需总样本 N >= ${powerRes.requiredTotalTarget}`,
                        })}
                  </span>
                </div>

                {[
                  {
                    label: tx({
                      vi: "Lực thống kê cho Hiệu ứng chính đơn (1×)",
                      en: "Power for Simple Main Effect (1×)",
                      zh: "简单主效应统计功效（1×）",
                    }),
                    val: powerRes.achievedPowerMainEffect,
                    reqCell: powerRes.requiredCellNMain,
                  },
                  {
                    label: tx({
                      vi: "Lực thống kê cho Tương tác Đảo chiều (4×)",
                      en: "Power for Cross-over Interaction (4×)",
                      zh: "交叉反转交互效应功效（4×）",
                    }),
                    val: powerRes.achievedPowerCrossover,
                    reqCell: powerRes.requiredCellNCrossover,
                  },
                  {
                    label: tx({
                      vi: "Lực thống kê cho Tương tác Suy giảm / Tắt ở biên (16×)",
                      en: "Power for Attenuation / Knockout Interaction (16×)",
                      zh: "边界衰减型交互效应功效（16×）",
                    }),
                    val: powerRes.achievedPowerAttenuation,
                    reqCell: powerRes.requiredCellNAttenuation,
                  },
                ].map((bar, idx) => {
                  const pct = Math.round(bar.val * 100);
                  return (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between text-[11px]">
                        <span className="font-medium text-slate-700 dark:text-slate-300">
                          {bar.label}
                        </span>
                        <span className="font-mono font-bold">
                          {pct}% ({tx({ vi: "cần", en: "req", zh: "需" })} {bar.reqCell}/cell)
                        </span>
                      </div>
                      <div className="h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            pct >= 80
                              ? "bg-emerald-500"
                              : pct >= 55
                                ? "bg-amber-500"
                                : "bg-rose-500"
                          }`}
                          style={{ width: `${Math.min(100, Math.max(4, pct))}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: 2x2 Matrix Preview & AsPredicted Draft */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                    {tx({
                      vi: "Ma trận Phân bổ 2×2 (4 Ô Điều kiện)",
                      en: "2×2 Factorial Cell Allocation Grid",
                      zh: "2×2 因子实验四组分配矩阵",
                    })}
                  </h4>
                  <GlossaryLink slug="factorial-design" compact />
                </div>
                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  {(
                    [
                      {
                        cell: "A0B0",
                        a: preset.factorA.levelLow,
                        b: preset.factorB.levelLow,
                      },
                      {
                        cell: "A1B0",
                        a: preset.factorA.levelHigh,
                        b: preset.factorB.levelLow,
                      },
                      {
                        cell: "A0B1",
                        a: preset.factorA.levelLow,
                        b: preset.factorB.levelHigh,
                      },
                      {
                        cell: "A1B1",
                        a: preset.factorA.levelHigh,
                        b: preset.factorB.levelHigh,
                      },
                    ] as const
                  ).map((c) => (
                    <div
                      key={c.cell}
                      className="rounded-xl border border-teal-200 dark:border-teal-900/70 bg-teal-50/40 dark:bg-teal-950/20 p-3 space-y-1"
                    >
                      <div className="flex items-center justify-between font-mono text-[11px] font-bold text-teal-700 dark:text-teal-300">
                        <span>[{c.cell}]</span>
                        <span>n = {cellN}</span>
                      </div>
                      <div className="font-bold text-slate-900 dark:text-white">
                        {pickExpTri(lang, c.a)}
                      </div>
                      <div className="text-[11px] text-slate-600 dark:text-slate-400">
                        × {pickExpTri(lang, c.b)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold">
                    <span>AsPredicted.org / OSF Protocol</span>
                    <GlossaryLink slug="preregistration" compact />
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy("aspredicted", asPredictedText)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-teal-600 text-white text-[11px] font-bold cursor-pointer"
                  >
                    {copiedKey === "aspredicted" ? <Check size={12} /> : <Copy size={12} />}
                    <span>
                      {copiedKey === "aspredicted"
                        ? tx({ vi: "Đã chép", en: "Copied", zh: "已复制" })
                        : tx({ vi: "Chép 8 mục", en: "Copy 8 Items", zh: "复制预注册" })}
                    </span>
                  </button>
                </div>
                <pre className="text-[11px] whitespace-pre-wrap font-mono bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-200 dark:border-slate-800 max-h-56 overflow-y-auto text-slate-700 dark:text-slate-300">
                  {asPredictedText}
                </pre>
              </div>
            </div>
          </div>
        )}

        {/* =================================================================
            STATION 03: STIMULUS CETERIS PARIBUS DIFF, FLOW & IRB ETHICS
           ================================================================= */}
        {activeStation === "stimulus-irb" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left: Side-by-side Editable Stimulus & Word-level Diff */}
              <div className="lg:col-span-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold">
                      {tx({
                        vi: "Xưởng Đối chiếu Từ vựng Ceteris Paribus (Chống Nhiễu Kịch bản)",
                        en: "Ceteris Paribus Stimulus Diff Linter (Anti-Confounding Editor)",
                        zh: "Ceteris Paribus 刺激材料逐词控制审计器（防构念混杂）",
                      })}
                    </h3>
                    <GlossaryLink slug="experimental-vignette-methodology-evm" compact />
                  </div>

                  <div className="flex items-center gap-1.5">
                    {(["A1B0", "A0B1", "A1B1"] as CellKey[]).map((ck) => (
                      <button
                        key={ck}
                        type="button"
                        onClick={() => setCompareTargetCell(ck)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold border cursor-pointer ${
                          compareTargetCell === ck
                            ? "bg-teal-600 text-white border-teal-600"
                            : "bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700"
                        }`}
                      >
                        A0B0 vs. {ck}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-blue-700 dark:text-blue-400 block">
                      [A0B0] {pickExpTri(lang, preset.factorA.levelLow)} ×{" "}
                      {pickExpTri(lang, preset.factorB.levelLow)} ({stimulusAudit.controlWordCount} tokens)
                    </label>
                    <textarea
                      rows={5}
                      value={customStimuli.A0B0}
                      onChange={(e) =>
                        setCustomStimuli((prev) => ({ ...prev, A0B0: e.target.value }))
                      }
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3 text-xs leading-relaxed"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-teal-700 dark:text-teal-400 block">
                      [{compareTargetCell}]{" "}
                      {tx({ vi: "Kịch bản Can thiệp Đối chiếu", en: "Manipulated Cell Text", zh: "对比处理组剧本" })} (
                      {stimulusAudit.treatmentWordCount} tokens)
                    </label>
                    <textarea
                      rows={5}
                      value={customStimuli[compareTargetCell]}
                      onChange={(e) =>
                        setCustomStimuli((prev) => ({
                          ...prev,
                          [compareTargetCell]: e.target.value,
                        }))
                      }
                      className="w-full rounded-xl border border-teal-400 dark:border-teal-800 bg-slate-50 dark:bg-slate-950 p-3 text-xs leading-relaxed"
                    />
                  </div>
                </div>

                {/* Highlighted Diff View */}
                <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-slate-700 dark:text-slate-200">
                      {tx({
                        vi: " X-Ray Từ ngữ Thao túng (chữ tô màu ngọc là từ thay đổi; chữ xám là khung giữ nguyên):",
                        en: "X-Ray Word Diff (highlighted teal tokens = manipulated words; gray = constant backbone):",
                        zh: "X-Ray 逐词差异高亮（青色高亮为操纵词，灰色为保持恒定的背景骨架）：",
                      })}
                    </span>
                    <span className="font-mono text-[11px] font-bold text-teal-700 dark:text-teal-300">
                      {tx({ vi: "Khung câu chung", en: "Shared Backbone", zh: "骨架重合度" })}:{" "}
                      {stimulusAudit.sharedBackbonePct.toFixed(0)}% |{" "}
                      {tx({ vi: "Lệch độ dài", en: "Length Diff", zh: "篇幅差" })}:{" "}
                      {stimulusAudit.lengthImbalancePct.toFixed(0)}%
                    </span>
                  </div>
                  <div className="text-xs leading-relaxed flex flex-wrap gap-1 pt-1">
                    {stimulusAudit.treatmentTokens.map((tok, idx) => (
                      <span
                        key={idx}
                        className={
                          tok.changed
                            ? "px-1.5 py-0.5 rounded-md bg-teal-500/20 text-teal-900 dark:text-teal-200 font-bold border border-teal-500/40"
                            : "text-slate-500 dark:text-slate-400"
                        }
                      >
                        {tok.text}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setCustomStimuli({
                        A0B0: pickExpTri(lang, preset.cellStimuli.A0B0),
                        A1B0: pickExpTri(lang, preset.cellStimuli.A1B0),
                        A0B1: pickExpTri(lang, preset.cellStimuli.A0B1),
                        A1B1: pickExpTri(lang, preset.cellStimuli.A1B1),
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-teal-600 cursor-pointer"
                  >
                    <RefreshCw size={13} />
                    <span>
                      {tx({
                        vi: "Khôi phục văn bản mẫu chuẩn Q1",
                        en: "Reset to Q1 Preset Stimuli",
                        zh: "恢复 Q1 标准示例剧本",
                      })}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsSandboxOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold cursor-pointer"
                  >
                    <Eye size={14} />
                    <span>
                      {tx({
                        vi: "Chạy thử Phiên Người tham gia với kịch bản này",
                        en: "Preview Live Participant Session With These Stimuli",
                        zh: "使用当前剧本预览受试者盲测流程",
                      })}
                    </span>
                  </button>
                </div>
              </div>

              {/* Right: Flow Order, IRB Ethics & Live Linter Warnings */}
              <div className="lg:col-span-4 space-y-4">
                <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                      {tx({
                        vi: "Luồng Câu hỏi & Đạo đức IRB",
                        en: "Questionnaire Sequence & IRB",
                        zh: "问卷测量顺序与伦理规范",
                      })}
                    </h4>
                    <GlossaryLink slug="manipulation-check-measure" compact />
                  </div>

                  {/* Flow order */}
                  <div className="space-y-1.5">
                    <div className="text-xs font-semibold">
                      {tx({
                        vi: "Thứ tự xuất hiện sau khi đọc Stimulus:",
                        en: "Post-Stimulus Measurement Sequence:",
                        zh: "刺激呈现后的测量顺序：",
                      })}
                    </div>
                    {(
                      [
                        {
                          id: "dv-first",
                          label: {
                            vi: "Chuẩn Q1: DV chính → Mediator → Manipulation Check cuối",
                            en: "Q1 Gold: Primary DV → Mediator → Manipulation Check last",
                            zh: "Q1 标准：主因变量 → 中介 → 操纵检验置后",
                          },
                        },
                        {
                          id: "mc-before-dv",
                          label: {
                            vi: "Bẫy sai lầm: Hỏi Manipulation Check TRƯỚC DV!",
                            en: "Trap: Ask Manipulation Check BEFORE Primary DV!",
                            zh: "常见错误：在因变量之前先问操纵检验！",
                          },
                        },
                        {
                          id: "mediator-before-dv",
                          label: {
                            vi: "Đo Trung gian (M) trước DV chính",
                            en: "Measure Mediator (M) before Primary DV",
                            zh: "在主因变量前先测中介变量 (M)",
                          },
                        },
                      ] as const
                    ).map((fo) => (
                      <button
                        key={fo.id}
                        type="button"
                        onClick={() => setFlowOrder(fo.id)}
                        className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                          flowOrder === fo.id
                            ? "bg-teal-600 text-white border-teal-600"
                            : "bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700"
                        }`}
                      >
                        {pickExpTri(lang, fo.label)}
                      </button>
                    ))}
                  </div>

                  {/* Ethics Tradition */}
                  <div className="space-y-1.5">
                    <div className="text-xs font-semibold flex items-center justify-between">
                      <span>
                        {tx({
                          vi: "Truyền thống đạo đức tạp chí mục tiêu:",
                          en: "Target Journal Ethics Tradition:",
                          zh: "目标期刊学科伦理传统：",
                        })}
                      </span>
                      <GlossaryLink slug="deception-and-debriefing-irb" compact />
                    </div>
                    <select
                      value={ethicsTradition}
                      onChange={(e) =>
                        setEthicsTradition(e.target.value as EthicsTradition)
                      }
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-xs font-semibold"
                    >
                      <option value="psych-consumer">
                        {tx({
                          vi: "Tâm lý / Marketing / OB (Cho phép Cover Story + Debrief)",
                          en: "Psychology / Marketing / OB (Cover story + Debriefing)",
                          zh: "心理 / 营销 / 组织行为（允许轻度掩护 + 必做解盲）",
                        })}
                      </option>
                      <option value="econ-no-deception">
                        {tx({
                          vi: "Kinh tế học Thực nghiệm (CẤM TUYỆT ĐỐI Deception!)",
                          en: "Experimental Economics (STRICT ZERO-DECEPTION BAN!)",
                          zh: "实验经济学（严格零欺骗禁令！）",
                        })}
                      </option>
                      <option value="field-waiver">
                        {tx({
                          vi: "Thí nghiệm Hiện trường / Audit CV (IRB Waiver of Consent)",
                          en: "Field / Correspondence Audit (IRB Waiver of Consent)",
                          zh: "现场简历审计实验（IRB 知情同意豁免）",
                        })}
                      </option>
                    </select>
                  </div>

                  {/* Toggles */}
                  <div className="space-y-2 text-xs">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={includesBehavioralDv}
                        onChange={(e) => setIncludesBehavioralDv(e.target.checked)}
                        className="accent-teal-600"
                      />
                      <span>
                        {tx({
                          vi: "Đính kèm Biến hành vi thực / Khuyến khích tiền thật",
                          en: "Include Behavioral / Incentive-Compatible DV",
                          zh: "包含真实行为 / 激励相容因变量",
                        })}
                      </span>
                      <GlossaryLink slug="incentive-compatibility-experiments" compact />
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={usesDeception}
                        onChange={(e) => setUsesDeception(e.target.checked)}
                        className="accent-teal-600"
                      />
                      <span>
                        {tx({
                          vi: "Có dùng thông tin giả lập / kịch bản che giấu (Deception)",
                          en: "Uses mild cover-story deception / simulated bot",
                          zh: "使用掩护故事或模拟虚假刺激（Deception）",
                        })}
                      </span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={includesDebriefing}
                        onChange={(e) => setIncludesDebriefing(e.target.checked)}
                        className="accent-teal-600"
                      />
                      <span>
                        {tx({
                          vi: "Có trang Giải mật & Đính chính cuối phiên (Debriefing)",
                          en: "Includes mandatory exit Debriefing page",
                          zh: "实验结束页包含完整事后解盲说明",
                        })}
                      </span>
                    </label>
                  </div>
                </div>

                {/* Live Audit Feedback */}
                <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span>
                      {tx({
                        vi: "Kết quả Kiểm toán Hiệu lực Trạm 3:",
                        en: "Station 3 Validity Audit:",
                        zh: "第 3 站效度与伦理审计结果：",
                      })}
                    </span>
                    <span className="font-mono text-teal-600">
                      {stimulusAudit.rigorScore}/100
                    </span>
                  </div>
                  {stimulusAudit.warnings.length === 0 ? (
                    <div className="text-xs text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                      <CheckCircle2 size={15} />
                      <span>
                        {tx({
                          vi: "Tuyệt vời! Kịch bản cân bằng Ceteris Paribus, thứ tự đo lường chuẩn Hauser (2018) và tuân thủ đầy đủ chuẩn IRB.",
                          en: "Clean! Stimuli satisfy ceteris-paribus parity, post-DV check sequencing, and IRB norms.",
                          zh: "完美通过！刺激材料符合控制对等要求，操纵检验顺序合规且满足学科伦理标准。",
                        })}
                      </span>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {stimulusAudit.warnings.map((w, i) => (
                        <div
                          key={i}
                          className="rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/80 p-2.5 text-[11px] text-amber-900 dark:text-amber-200 flex items-start gap-2"
                        >
                          <AlertTriangle size={14} className="shrink-0 mt-0.5 text-amber-600" />
                          <span>{pickExpTri(lang, w)}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =================================================================
            STATION 04: FIELDING HAZARDS, ATTRITION & CONSORT-SPI 2018 SVG
           ================================================================= */}
        {activeStation === "fielding-consort" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left controls */}
            <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold flex items-center gap-2">
                  <Scale size={16} className="text-teal-600" />
                  <span>
                    {tx({
                      vi: "Mô phỏng Bẫy Hao hụt Mẫu & Lọc Hậu nghiệm",
                      en: "Selective Attrition & Post-Treatment Exclusion Simulator",
                      zh: "差异化样本流失与事后删样偏误模拟器",
                    })}
                  </span>
                </h3>
                <GlossaryLink slug="differential-attrition-experiments" compact />
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <div className="flex justify-between font-semibold">
                    <span>
                      {tx({
                        vi: "Loại ở bước Sàng lọc/IMC TRƯỚC phân ngẫu nhiên (An toàn):",
                        en: "Pre-randomization IMC exclusion % (Safe):",
                        zh: "随机分组前注意力筛查剔除率（安全无偏）：",
                      })}
                    </span>
                    <span className="font-mono font-bold text-teal-600">{preScreenPct}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={30}
                    value={preScreenPct}
                    onChange={(e) => setPreScreenPct(Number(e.target.value))}
                    className="w-full accent-teal-600"
                  />
                </div>

                <div>
                  <div className="flex justify-between font-semibold">
                    <span>
                      {tx({
                        vi: "Bỏ cuộc giữa chừng — Nhánh Đối chứng (Control Dropout):",
                        en: "Post-randomization Dropout — Control Arm:",
                        zh: "随机化后中途退出率 —— 对照组：",
                      })}
                    </span>
                    <span className="font-mono font-bold text-blue-600">{dropoutControlPct}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={40}
                    value={dropoutControlPct}
                    onChange={(e) => setDropoutControlPct(Number(e.target.value))}
                    className="w-full accent-blue-600"
                  />
                </div>

                <div>
                  <div className="flex justify-between font-semibold">
                    <span>
                      {tx({
                        vi: "Bỏ cuộc giữa chừng — Nhánh Can thiệp (Treatment Dropout):",
                        en: "Post-randomization Dropout — Treatment Arm:",
                        zh: "随机化后中途退出率 —— 实验干预组：",
                      })}
                    </span>
                    <span className="font-mono font-bold text-amber-600">{dropoutTreatPct}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={45}
                    value={dropoutTreatPct}
                    onChange={(e) => setDropoutTreatPct(Number(e.target.value))}
                    className="w-full accent-amber-600"
                  />
                </div>

                <div>
                  <div className="flex justify-between font-semibold">
                    <span>
                      {tx({
                        vi: "Tỷ lệ trượt Manipulation Check ở Nhánh Can thiệp:",
                        en: "Manipulation-Check Failure % in Treatment Arm:",
                        zh: "干预组未通过操纵检验比例：",
                      })}
                    </span>
                    <span className="font-mono font-bold text-rose-600">{mcFailTreatPct}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={35}
                    value={mcFailTreatPct}
                    onChange={(e) => setMcFailTreatPct(Number(e.target.value))}
                    className="w-full accent-rose-600"
                  />
                </div>

                <label className="flex items-start gap-2.5 p-3 rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/50 dark:bg-rose-950/25 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={dropMcFailures}
                    onChange={(e) => setDropMcFailures(e.target.checked)}
                    className="mt-0.5 accent-rose-600"
                  />
                  <div>
                    <span className="font-bold text-rose-800 dark:text-rose-300 block">
                      {tx({
                        vi: "Thử bật BẪY SAI LẦM: Tự ý xóa người trượt Manipulation Check khỏi mẫu!",
                        en: "Toggle COMMON MISTAKE: Drop post-treatment Manipulation-Check failures!",
                        zh: "开启常见错误示范：事后直接剔除未通过操纵检验样本！",
                      })}
                    </span>
                    <span className="text-[11px] text-slate-600 dark:text-slate-400">
                      {tx({
                        vi: "Xem độ chệch chọn lọc (Aronow et al., 2019) làm sai lệch ước lượng nhân quả bên dưới.",
                        en: "Observe how conditioning on a post-treatment variable inflates selection bias below.",
                        zh: "观察右侧因果效应估计值如何因破坏随机性而产生人为虚高偏误。",
                      })}{" "}
                      <GlossaryLink slug="intention-to-treat-analysis" compact label="ITT vs. LATE ↗" />
                    </span>
                  </div>
                </label>

                <button
                  type="button"
                  onClick={() => {
                    setDropoutControlPct(4);
                    setDropoutTreatPct(26);
                    setDropMcFailures(true);
                  }}
                  className="w-full py-2 rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 font-bold text-xs cursor-pointer hover:bg-amber-100 transition"
                >
                  {tx({
                    vi: "⚡ Mô phỏng ngay Kịch bản Thảm họa Zhou & Fishbach (2016) (4% vs. 26% bỏ cuộc)",
                    en: "⚡ Simulate Zhou & Fishbach (2016) Selective Dropout Crisis (4% vs. 26%)",
                    zh: "⚡ 一键演示 Zhou & Fishbach (2016) 差异化流失灾难（4% vs. 26%）",
                  })}
                </button>
              </div>

              {/* Diagnostic cards */}
              <div className="grid grid-cols-2 gap-2.5 pt-1 text-xs">
                <div className="rounded-xl bg-slate-50 dark:bg-slate-950 p-3 border border-slate-200 dark:border-slate-800">
                  <div className="text-[10px] text-slate-500 uppercase font-mono">
                    {tx({ vi: "Ước lượng chuẩn ITT", en: "Unbiased ITT Estimate", zh: "标准 ITT 估计值" })}
                  </div>
                  <div className="text-base font-black font-mono text-teal-600">
                    d = {fieldingRes.ittEstimateD.toFixed(2)}
                  </div>
                  <div className="text-[10px] text-slate-500">
                    Lee Bounds: [{fieldingRes.leeBoundsLowerD.toFixed(2)},{" "}
                    {fieldingRes.leeBoundsUpperD.toFixed(2)}]
                  </div>
                </div>
                <div className="rounded-xl bg-slate-50 dark:bg-slate-950 p-3 border border-slate-200 dark:border-slate-800">
                  <div className="text-[10px] text-slate-500 uppercase font-mono">
                    {tx({ vi: "Ước lượng khi lọc sai", en: "Naive Filtered Estimate", zh: "事后删样有偏估计" })}
                  </div>
                  <div
                    className={`text-base font-black font-mono ${
                      Math.abs(fieldingRes.selectionBiasInflationD) > 0.08
                        ? "text-rose-600"
                        : "text-slate-800 dark:text-slate-100"
                    }`}
                  >
                    d = {fieldingRes.naiveBiasedEstimateD.toFixed(2)}
                  </div>
                  <div className="text-[10px] text-rose-600 font-semibold">
                    {tx({ vi: "Độ chệch giả tạo", en: "Spurious Bias", zh: "人为伪偏误" })}:{" "}
                    {fieldingRes.selectionBiasInflationD >= 0 ? "+" : ""}
                    {fieldingRes.selectionBiasInflationD.toFixed(2)}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Live CONSORT-SPI 2018 SVG Flow Diagram */}
            <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-bold">
                    {tx({
                      vi: "Lưu đồ CONSORT-SPI 2018 Vector (Tự động cập nhật)",
                      en: "Live CONSORT-SPI 2018 Participant Flow Diagram (SVG)",
                      zh: "CONSORT-SPI 2018 受试者流转矢量图（实时生成）",
                    })}
                  </h4>
                  <GlossaryLink slug="consort-spi-2018-statement" compact />
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleDownloadText(
                      `consort-spi-2018-${preset.id}.svg`,
                      buildConsortSpiSvg(fieldingRes, lang),
                      "image/svg+xml",
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold cursor-pointer"
                >
                  <Download size={13} />
                  <span>
                    {tx({
                      vi: "Tải Lưu đồ .SVG cho Bài báo",
                      en: "Download Publication .SVG",
                      zh: "下载论文矢量图 (.SVG)",
                    })}
                  </span>
                </button>
              </div>

              {fieldingRes.hasDifferentialAttritionWarning && (
                <div className="rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-800 p-3 text-xs text-rose-800 dark:text-rose-200 flex items-start gap-2">
                  <AlertTriangle size={15} className="shrink-0 mt-0.5" />
                  <span>
                    {tx({
                      vi: `Cảnh báo Đỏ Reviewer 2: Kiểm định Chi-square hao hụt giữa 2 nhánh đạt Chi2 = ${fieldingRes.attritionChiSquare.toFixed(2)} (p ${formatPValue(fieldingRes.attritionPValue)}). Nhánh Can thiệp mất mẫu lệch so với Đối chứng — bắt buộc báo cáo cận biên Lee (2009) Bounds hoặc cân bằng lại độ dài nhiệm vụ!`,
                      en: `Reviewer-2 Red Flag: Cross-arm attrition Chi2 = ${fieldingRes.attritionChiSquare.toFixed(2)} (p ${formatPValue(fieldingRes.attritionPValue)}). Differential dropout detected — report Lee (2009) trimming bounds and equate task burden!`,
                      zh: `审稿红线警报：组间流失率卡方检验 Chi2 = ${fieldingRes.attritionChiSquare.toFixed(2)} (p ${formatPValue(fieldingRes.attritionPValue)})，存在显著差异化流失！必须报告 Lee (2009) 边界并平衡各组任务耗时。`,
                    })}
                  </span>
                </div>
              )}

              <div
                className="w-full overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 p-2"
                dangerouslySetInnerHTML={{
                  __html: buildConsortSpiSvg(fieldingRes, lang),
                }}
              />
            </div>
          </div>
        )}

        {/* =================================================================
            STATION 05: 2x2 INTERACTION SVG, FLOODLIGHT (JN) & 4-LANG CODE
           ================================================================= */}
        {activeStation === "interaction-code" && (
          <div className="space-y-6">
            {/* Cell Mean Sliders & Quick Archetypes */}
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <BarChart3 size={16} className="text-teal-600" />
                  <h3 className="text-sm font-bold">
                    {tx({
                      vi: "Bảng Điều khiển Trung bình 4 Ô Điều kiện (Thang 1–7) & Hình học Tương tác",
                      en: "Interactive 4-Cell Means Controller (1–7 Scale) & Interaction Geometry",
                      zh: "四实验组均值交互调节器（1–7 量表）与交互几何形态",
                    })}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setCellMeans(preset.defaultCellMeans)}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 cursor-pointer"
                  >
                    {tx({ vi: "Mẫu chuẩn kịch bản", en: "Preset Default", zh: "恢复默认数据" })}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setCellMeans({ A0B0: 3.6, A1B0: 5.5, A0B1: 5.4, A1B1: 3.5, sd: 1.25 })
                    }
                    className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-100 dark:bg-slate-800 cursor-pointer"
                  >
                    {tx({ vi: "Thử Đảo chiều chữ X (Cross-over)", en: "Demo Cross-over (X)", zh: "演示交叉反转 (X 型)" })}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setCellMeans({ A0B0: 3.5, A1B0: 5.3, A0B1: 2.8, A1B1: 2.85, sd: 1.25 })
                    }
                    className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-100 dark:bg-slate-800 cursor-pointer"
                  >
                    {tx({ vi: "Thử Tắt ở biên (Knockout)", en: "Demo Knockout Attenuation", zh: "演示边界归零 (衰减型)" })}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setCellMeans({ A0B0: 3.2, A1B0: 4.8, A0B1: 4.1, A1B1: 5.7, sd: 1.25 })
                    }
                    className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-100 dark:bg-slate-800 cursor-pointer"
                  >
                    {tx({ vi: "Thử Hai đường Song song", en: "Demo Parallel (No Interaction)", zh: "演示平行无交互" })}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
                {(
                  [
                    { key: "A0B0", label: `A0×B0 (${pickExpTri(lang, preset.factorA.levelLow)})` },
                    { key: "A1B0", label: `A1×B0 (${pickExpTri(lang, preset.factorA.levelHigh)})` },
                    { key: "A0B1", label: `A0×B1 (${pickExpTri(lang, preset.factorB.levelHigh)})` },
                    { key: "A1B1", label: `A1×B1 (High A × High B)` },
                  ] as const
                ).map((item) => (
                  <div
                    key={item.key}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 space-y-1"
                  >
                    <div className="flex justify-between font-bold">
                      <span className="truncate pr-1">{item.key}</span>
                      <span className="font-mono text-teal-600">
                        {cellMeans[item.key].toFixed(2)}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={1.2}
                      max={6.8}
                      step={0.05}
                      value={cellMeans[item.key]}
                      onChange={(e) =>
                        setCellMeans((prev) => ({
                          ...prev,
                          [item.key]: Number(e.target.value),
                        }))
                      }
                      className="w-full accent-teal-600"
                    />
                  </div>
                ))}

                <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 space-y-1">
                  <div className="flex justify-between font-bold">
                    <span>Pooled SD</span>
                    <span className="font-mono text-indigo-600">
                      {cellMeans.sd.toFixed(2)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0.6}
                    max={2.2}
                    step={0.05}
                    value={cellMeans.sd}
                    onChange={(e) =>
                      setCellMeans((prev) => ({
                        ...prev,
                        sd: Number(e.target.value),
                      }))
                    }
                    className="w-full accent-indigo-600"
                  />
                </div>
              </div>

              <div className="text-xs font-semibold text-teal-800 dark:text-teal-300 bg-teal-50/70 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-900 rounded-xl px-3.5 py-2">
                {tx({ vi: "Chẩn đoán hình học:", en: "Detected Pattern:", zh: "当前交互形态诊断：" })}{" "}
                <strong>{pickExpTri(lang, analysisRes.interactionShape)}</strong>
              </div>
            </div>

            {/* Dual SVG Plots: 2x2 Simple Slopes & Johnson-Neyman Floodlight */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Left Plot: 2x2 Simple Slopes */}
              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider">
                    {tx({
                      vi: "1. Đồ thị Tương tác 2×2 & Simple Slopes (95% CI)",
                      en: "1. 2×2 Interaction & Simple Slopes Plot (95% CI)",
                      zh: "1. 2×2 简单斜率交互效应图（含 95% 置信区间）",
                    })}
                  </h4>
                  <GlossaryLink slug="spotlight-analysis" compact label="Spotlight ↗" />
                </div>

                <svg viewBox="0 0 420 260" className="w-full h-auto bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800">
                  {/* Grid lines */}
                  {[1, 2, 3, 4, 5, 6, 7].map((tick) => {
                    const y = plot2x2.mapY(tick);
                    return (
                      <g key={tick}>
                        <line x1={55} y1={y} x2={375} y2={y} stroke="#cbd5e1" strokeDasharray="3 3" strokeOpacity={0.5} />
                        <text x={42} y={y + 4} fontSize={10} fill="#64748b" textAnchor="end">
                          {tick}
                        </text>
                      </g>
                    );
                  })}

                  {/* Line B0 (Low B - Solid Teal) */}
                  <line
                    x1={plot2x2.xLow}
                    y1={plot2x2.yA0B0}
                    x2={plot2x2.xHigh}
                    y2={plot2x2.yA1B0}
                    stroke="#0d9488"
                    strokeWidth={3}
                  />
                  {/* Error bars & Dots B0 */}
                  <line x1={plot2x2.xLow} y1={plot2x2.yA0B0 - plot2x2.ciPx} x2={plot2x2.xLow} y2={plot2x2.yA0B0 + plot2x2.ciPx} stroke="#0d9488" strokeWidth={2} />
                  <circle cx={plot2x2.xLow} cy={plot2x2.yA0B0} r={5} fill="#0d9488" />
                  <line x1={plot2x2.xHigh} y1={plot2x2.yA1B0 - plot2x2.ciPx} x2={plot2x2.xHigh} y2={plot2x2.yA1B0 + plot2x2.ciPx} stroke="#0d9488" strokeWidth={2} />
                  <circle cx={plot2x2.xHigh} cy={plot2x2.yA1B0} r={5} fill="#0d9488" />

                  {/* Line B1 (High B - Dashed Indigo) */}
                  <line
                    x1={plot2x2.xLow}
                    y1={plot2x2.yA0B1}
                    x2={plot2x2.xHigh}
                    y2={plot2x2.yA1B1}
                    stroke="#4f46e5"
                    strokeWidth={3}
                    strokeDasharray="6 4"
                  />
                  <line x1={plot2x2.xLow} y1={plot2x2.yA0B1 - plot2x2.ciPx} x2={plot2x2.xLow} y2={plot2x2.yA0B1 + plot2x2.ciPx} stroke="#4f46e5" strokeWidth={2} />
                  <circle cx={plot2x2.xLow} cy={plot2x2.yA0B1} r={5} fill="#4f46e5" />
                  <line x1={plot2x2.xHigh} y1={plot2x2.yA1B1 - plot2x2.ciPx} x2={plot2x2.xHigh} y2={plot2x2.yA1B1 + plot2x2.ciPx} stroke="#4f46e5" strokeWidth={2} />
                  <circle cx={plot2x2.xHigh} cy={plot2x2.yA1B1} r={5} fill="#4f46e5" />

                  {/* X labels */}
                  <text x={plot2x2.xLow} y={240} fontSize={11} fontWeight={700} fill="#334155" textAnchor="middle">
                    {pickExpTri(lang, preset.factorA.levelLow).slice(0, 22)}
                  </text>
                  <text x={plot2x2.xHigh} y={240} fontSize={11} fontWeight={700} fill="#334155" textAnchor="middle">
                    {pickExpTri(lang, preset.factorA.levelHigh).slice(0, 22)}
                  </text>

                  {/* Legend */}
                  <circle cx={70} cy={20} r={4} fill="#0d9488" />
                  <text x={80} y={24} fontSize={10} fontWeight={600} fill="#0f766e">
                    B0: {pickExpTri(lang, preset.factorB.levelLow).slice(0, 24)}
                  </text>
                  <circle cx={235} cy={20} r={4} fill="#4f46e5" />
                  <text x={245} y={24} fontSize={10} fontWeight={600} fill="#4338ca">
                    B1: {pickExpTri(lang, preset.factorB.levelHigh).slice(0, 24)}
                  </text>
                </svg>
              </div>

              {/* Right Plot: Johnson-Neyman Floodlight */}
              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider">
                    {tx({
                      vi: "2. Phân tích Miền Floodlight (Johnson-Neyman Region)",
                      en: "2. Floodlight Analysis (Johnson-Neyman Significance Region)",
                      zh: "2. Johnson-Neyman 泛光灯连续调节显著域图",
                    })}
                  </h4>
                  <GlossaryLink slug="johnson-neyman-technique" compact label="Johnson-Neyman ↗" />
                </div>

                <svg viewBox="0 0 420 260" className="w-full h-auto bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800">
                  {/* Zero horizontal reference line */}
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

                  {/* 95% Confidence Band */}
                  <path d={plotJn.bandPath} fill="#14b8a6" fillOpacity={0.2} />
                  {/* Conditional Effect Slope */}
                  <path d={plotJn.linePath} fill="none" stroke="#0d9488" strokeWidth={2.8} />

                  {/* JN threshold vertical line */}
                  {analysisRes.johnsonNeymanPoint !== null && (
                    <g>
                      <line
                        x1={plotJn.mapX(analysisRes.johnsonNeymanPoint)}
                        y1={35}
                        x2={plotJn.mapX(analysisRes.johnsonNeymanPoint)}
                        y2={220}
                        stroke="#d97706"
                        strokeWidth={2}
                        strokeDasharray="5 3"
                      />
                      <text
                        x={plotJn.mapX(analysisRes.johnsonNeymanPoint)}
                        y={26}
                        fontSize={10}
                        fontWeight={700}
                        fill="#b45309"
                        textAnchor="middle"
                      >
                        JN W* = {analysisRes.johnsonNeymanPoint}
                      </text>
                    </g>
                  )}

                  {/* X ticks 1..7 */}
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
                <p className="text-[11px] text-slate-600 dark:text-slate-400">
                  {tx({
                    vi: "Biến điều tiết liên tục:",
                    en: "Continuous Moderator (W):",
                    zh: "连续调节变量 (W)：",
                  })}{" "}
                  <strong>{pickExpTri(lang, preset.continuousModeratorName)}</strong>.{" "}
                  {analysisRes.johnsonNeymanPoint !== null
                    ? tx({
                        vi: `Ngưỡng chuyển giao ý nghĩa thống kê Johnson-Neyman (95% CI chạm đường 0) nằm tại W = ${analysisRes.johnsonNeymanPoint} (Spiller et al., 2013).`,
                        en: `The Johnson-Neyman significance boundary (where the 95% CI crosses zero) occurs at W = ${analysisRes.johnsonNeymanPoint} (Spiller et al., 2013).`,
                        zh: `Johnson-Neyman 显著性边界（95% 置信带跨越零线处）位于 W = ${analysisRes.johnsonNeymanPoint}（Spiller et al., 2013）。`,
                      })
                    : tx({
                        vi: "Hiệu ứng không đổi trạng thái ý nghĩa dọc theo thang đo 1–7.",
                        en: "Conditional treatment effect maintains uniform significance status across the 1–7 range.",
                        zh: "条件处理效应在 1–7 全量程内保持一致显著性状态。",
                      })}
                </p>
              </div>
            </div>

            {/* APA 7 ANOVA & Simple Effects Table + 4-Language Statistical Syntax */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3 overflow-x-auto">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                  {tx({
                    vi: "Bảng Tổng hợp Kiểm định Chuẩn APA 7th (N = " + analysisRes.totalN + ")",
                    en: "APA 7th ANOVA & Simple-Effects Table (N = " + analysisRes.totalN + ")",
                    zh: "APA 第 7 版方差分析与简单效应汇总表 (N = " + analysisRes.totalN + ")",
                  })}
                </h4>
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-left text-slate-500">
                      <th className="py-2 pr-2">{tx({ vi: "Nguồn / Đối chiếu", en: "Source / Contrast", zh: "变异来源 / 对比项" })}</th>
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
                      <td className="py-2 pr-2">Simple A at Low B (B0)</td>
                      <td className="py-2 px-2 font-mono">t = {analysisRes.simpleA_at_B0.t.toFixed(2)}</td>
                      <td className="py-2 px-2 font-mono">{formatPValue(analysisRes.simpleA_at_B0.p)}</td>
                      <td className="py-2 pl-2 font-mono">d = {analysisRes.simpleA_at_B0.cohensD.toFixed(2)}</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-2">Simple A at High B (B1)</td>
                      <td className="py-2 px-2 font-mono">t = {analysisRes.simpleA_at_B1.t.toFixed(2)}</td>
                      <td className="py-2 px-2 font-mono">{formatPValue(analysisRes.simpleA_at_B1.p)}</td>
                      <td className="py-2 pl-2 font-mono">d = {analysisRes.simpleA_at_B1.cohensD.toFixed(2)}</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-2 text-slate-600 dark:text-slate-400">
                        JDM Contrast [-1,+3,-1,-1]
                      </td>
                      <td className="py-2 px-2 font-mono">F = {analysisRes.plannedContrastF.toFixed(2)}</td>
                      <td className="py-2 px-2 font-mono">{formatPValue(analysisRes.plannedContrastP)}</td>
                      <td className="py-2 pl-2 font-mono">df = 1, {analysisRes.dfError}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="lg:col-span-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <FileCode2 size={15} className="text-teal-600" />
                    <div className="flex gap-1">
                      {(["r", "spss", "stata", "python"] as const).map((cl) => (
                        <button
                          key={cl}
                          type="button"
                          onClick={() => setCodeLang(cl)}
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
                  <button
                    type="button"
                    onClick={() => handleCopy("statcode", statCode)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[11px] font-bold cursor-pointer"
                  >
                    {copiedKey === "statcode" ? <Check size={12} /> : <Copy size={12} />}
                    <span>{copiedKey === "statcode" ? "Copied" : "Copy Code"}</span>
                  </button>
                </div>

                <pre className="text-[11px] font-mono bg-slate-950 text-emerald-300 p-3.5 rounded-xl overflow-x-auto max-h-64">
                  {statCode}
                </pre>
              </div>
            </div>
          </div>
        )}

        {/* =================================================================
            STATION 06: JARS-QUANT DRAFT, /TAP-CHI MATCHER & R2 DEFENSE
           ================================================================= */}
        {activeStation === "manuscript-q1" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left: JARS-Quant Manuscript Draft */}
              <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-bold flex items-center gap-2">
                    <BookOpen size={16} className="text-teal-600" />
                    <span>
                      {tx({
                        vi: "Bản thảo Methods & Results Tự động (APA JARS-Quant & CONSORT-SPI)",
                        en: "Auto-Drafted Methods & Results (APA JARS-Quant & CONSORT-SPI)",
                        zh: "自动生成的论文方法与结果初稿（符合 JARS-Quant 规范）",
                      })}
                    </span>
                  </h3>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleCopy("jars", jarsDraftText)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-teal-600 text-white text-xs font-bold cursor-pointer"
                    >
                      {copiedKey === "jars" ? <Check size={13} /> : <Copy size={13} />}
                      <span>
                        {copiedKey === "jars"
                          ? tx({ vi: "Đã chép", en: "Copied", zh: "已复制" })
                          : tx({ vi: "Sao chép", en: "Copy Prose", zh: "复制正文" })}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleDownloadText(
                          `q1-experiment-protocol-${preset.id}.md`,
                          `${asPredictedText}\n\n---\n\n${jarsDraftText}\n\n---\n\n\`\`\`r\n${statCode}\n\`\`\`\n`,
                        )
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-bold cursor-pointer"
                    >
                      <Download size={13} />
                      <span>
                        {tx({ vi: "Tải Gói .MD", en: "Export .MD Pack", zh: "导出完整方案包" })}
                      </span>
                    </button>
                  </div>
                </div>

                <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap text-slate-800 dark:text-slate-200">
                  {jarsDraftText}
                </div>
              </div>

              {/* Right: Target Q1 Journal Matcher linked to /tap-chi */}
              <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold flex items-center gap-2">
                    <Award size={16} className="text-indigo-600" />
                    <span>
                      {tx({
                        vi: "Tạp chí Q1 Đích & Luật ngầm Ban Biên tập",
                        en: "Target Q1 Journals & Unspoken Editorial Rules",
                        zh: "目标 Q1 顶刊匹配与编辑部审稿潜规则",
                      })}
                    </span>
                  </h3>
                  <Link
                    href={localizePath("/tap-chi")}
                    className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    {tx({ vi: "Cổng Tạp chí ↗", en: "Journal Portal ↗", zh: "期刊核验库 ↗" })}
                  </Link>
                </div>

                <div className="space-y-3">
                  {preset.targetJournals.map((jr, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-3.5 space-y-1.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="text-xs font-bold text-slate-900 dark:text-white">
                          {jr.name}
                        </div>
                        <span className="px-2 py-0.5 rounded-md bg-indigo-100 dark:bg-indigo-950 text-indigo-800 dark:text-indigo-300 text-[10px] font-mono font-bold shrink-0">
                          {jr.tier}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {pickExpTri(lang, jr.editorialRule)}
                      </p>
                      <a
                        href={localizePath(`/tap-chi?q=${encodeURIComponent(jr.searchQuery)}`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-teal-700 dark:text-teal-400 hover:underline pt-0.5"
                      >
                        <span>
                          {tx({
                            vi: "Thẩm định chỉ mục Scopus/WoS/ABDC trên /tap-chi",
                            en: "Verify Scopus/WoS/ABDC indexing on /tap-chi",
                            zh: "前往 /tap-chi 核验 Scopus/WoS/ABDC 分区",
                          })}
                        </span>
                        <ExternalLink size={11} />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Experimental Reviewer-2 Defense Arena */}
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    {tx({
                      vi: "Đấu trường Phòng vệ Reviewer 2 Chuyên mảng Thực nghiệm (6 Đòn Phản biện Kinh điển)",
                      en: "Experimental Reviewer-2 Defense Matrix (Live Vulnerability Diagnostics)",
                      zh: "实验方法 2 号审稿人模拟质询与答辩矩阵（实时漏洞诊断）",
                    })}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {tx({
                      vi: "Trạng thái Xanh/Đỏ dưới đây được chấm trực tiếp từ chính các thông số bạn đã cấu hình ở Trạm 2, 3 và 4:",
                      en: "Each green/red shield reflects your live design settings configured across Stations 2, 3, and 4:",
                      zh: "下方绿/红防护状态直接根据您在第 2、3、4 站配置的实验参数实时联动评估：",
                    })}
                  </p>
                </div>
                <GlossaryLink slug="rebuttal-response-to-reviewers" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {r2Challenges.map((ch) => {
                  const ok = ch.status === "guarded";
                  return (
                    <div
                      key={ch.id}
                      className={`rounded-xl border p-4 space-y-2 ${
                        ok
                          ? "border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/30 dark:bg-emerald-950/15"
                          : "border-rose-300 dark:border-rose-900/80 bg-rose-50/40 dark:bg-rose-950/25"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            ok
                              ? "bg-emerald-600 text-white"
                              : "bg-rose-600 text-white"
                          }`}
                        >
                          {ok ? <CheckCircle2 size={11} /> : <AlertTriangle size={11} />}
                          <span>
                            {ok
                              ? tx({ vi: "Đã khóa lỗ hổng", en: "Guarded", zh: "已有效设防" })
                              : tx({ vi: "Đang hở sườn — Hãy chỉnh lại!", en: "Vulnerable — Fix in Lab!", zh: "存在漏洞 —— 请回前站修正" })}
                          </span>
                        </span>
                      </div>
                      <p className="text-xs font-bold text-slate-900 dark:text-slate-100 leading-relaxed">
                        {pickExpTri(lang, ch.critique)}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {pickExpTri(lang, ch.rebuttalStrategy)}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        <CcByLicenseNotice />
      </main>

      {/* Sticky Full-Width Bottom Action Bar */}
      <footer className="shrink-0 w-full border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#080D19]/95 backdrop-blur px-4 sm:px-6 xl:px-8 py-2.5 flex items-center justify-between gap-3">
        <button
          type="button"
          disabled={currentStationIdx <= 0}
          onClick={() =>
            setActiveStation(EXPERIMENT_STATIONS[currentStationIdx - 1].id)
          }
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold disabled:opacity-40 hover:border-teal-400 transition cursor-pointer"
        >
          <ArrowLeft size={14} />
          <span>
            {tx({ vi: "Trạm trước", en: "Previous Station", zh: "上一工作站" })}
          </span>
        </button>

        <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
          <span>
            {currentStationIdx + 1} / {EXPERIMENT_STATIONS.length}
          </span>
          <span className="hidden md:inline text-slate-400">·</span>
          <span className="hidden md:inline text-[11px] text-slate-500 dark:text-slate-400 truncate max-w-md">
            {pickExpTri(lang, stationMeta.deliverable)}
          </span>
        </div>

        {currentStationIdx < EXPERIMENT_STATIONS.length - 1 ? (
          <button
            type="button"
            onClick={() =>
              setActiveStation(EXPERIMENT_STATIONS[currentStationIdx + 1].id)
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition cursor-pointer"
          >
            <span>
              {tx({ vi: "Sang trạm tiếp theo", en: "Next Station", zh: "前往下一站" })}
            </span>
            <ArrowRight size={14} />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setIsSandboxOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition cursor-pointer"
          >
            <Shuffle size={14} />
            <span>
              {tx({
                vi: "Chạy lại Phiên Đóng vai Người tham gia",
                en: "Test Participant Sandbox Again",
                zh: "再次体验受试者盲测沙盒",
              })}
            </span>
          </button>
        )}
      </footer>

      <ParticipantRoleplayModal
        isOpen={isSandboxOpen}
        onClose={() => setIsSandboxOpen(false)}
        preset={preset}
        cellMeans={cellMeans}
        customStimuli={customStimuli}
        flowOrder={flowOrder}
        includesBehavioralDv={includesBehavioralDv}
      />
    </div>
  );
}

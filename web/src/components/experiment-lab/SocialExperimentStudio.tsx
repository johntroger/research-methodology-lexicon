"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import {
  Shuffle,
  ArrowRight,
  ArrowLeft,
  FlaskConical,
  ExternalLink,
  Maximize2,
  Minimize2,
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
      0.45 * stimulusAudit.rigorScore +
        0.55 * ((guardedCount / r2Challenges.length) * 100),
    );
  }, [r2Challenges, stimulusAudit.rigorScore]);

  const currentStationIdx = EXPERIMENT_STATIONS.findIndex(
    (s) => s.id === activeStation,
  );
  const stationMeta =
    EXPERIMENT_STATIONS[currentStationIdx] || EXPERIMENT_STATIONS[0];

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
                {pickExpTri(lang, preset.disciplineName)} — {customModel.title}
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

        {/* 9 Social Science Discipline Quick Strip */}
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

        {/* 6-Station Full-Width Interactive Stepper */}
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
                {customModel.theory}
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

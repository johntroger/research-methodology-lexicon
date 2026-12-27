"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  Play,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Sliders,
  BarChart3,
  Copy,
  Check,
  GitBranch,
  Layers,
  Award,
  Wand2,
  ClipboardCheck,
  RefreshCw,
  Maximize2,
  Minimize2,
  Activity,
} from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import { useLanguage } from "@/lib/i18n";
import { pickTri } from "@/lib/research-simulation-data";
import {
  DOMAIN_PRESETS,
  TRACK_OPTIONS,
  QUAL_DESIGNS,
  QUAN_DESIGNS,
  MIXED_DESIGNS,
  parseUserProblem,
  runCascadingSimulation,
  type ResearchTrack,
  type QualDesignId,
  type QuanDesignId,
  type MixedDesignId,
  type CleaningRigor,
  type ParsedResearchProblem,
} from "@/lib/research-simulation-engine";

export default function ResearchSimulationLab() {
  const { lang, tx } = useLanguage();

  const [step, setStep] = useState<number>(1);
  const [isFullscreenMode, setIsFullscreenMode] = useState<boolean>(false);

  // Step 1: User's own research problem + parsed editable variables
  const [rawProblem, setRawProblem] = useState<string>(pickTri(lang, DOMAIN_PRESETS[0].problemText));
  const [parsed, setParsed] = useState<ParsedResearchProblem>(() =>
    parseUserProblem(pickTri(lang, DOMAIN_PRESETS[0].problemText), lang),
  );
  const [track, setTrack] = useState<ResearchTrack>("mixed");

  // Step 2: Branch-specific designs
  const [qualDesign, setQualDesign] = useState<QualDesignId>("grounded");
  const [quanDesign, setQuanDesign] = useState<QuanDesignId>("pls-mediation");
  const [mixedDesign, setMixedDesign] = useState<MixedDesignId>("exploratory-seq");

  // Step 3: Instrument & Protocol controls
  const [qualProbes, setQualProbes] = useState<number>(10);
  const [qualTriangulation, setQualTriangulation] = useState<boolean>(true);
  const [qualMemberCheck, setQualMemberCheck] = useState<boolean>(true);
  const [itemsPerConstruct, setItemsPerConstruct] = useState<number>(4);
  const [likertPoints, setLikertPoints] = useState<5 | 7>(5);
  const [screeningCount, setScreeningCount] = useState<number>(4);
  const [pilotReview, setPilotReview] = useState<boolean>(true);

  // Step 4: Sampling & Cleaning controls
  const [qualSampleN, setQualSampleN] = useState<number>(14);
  const [qualSaturationRule, setQualSaturationRule] = useState<boolean>(true);
  const [quanSampleN, setQuanSampleN] = useState<number>(318);
  const [cleaningRigor, setCleaningRigor] = useState<CleaningRigor>("strict");

  // Step 6: Copy state
  const [copied, setCopied] = useState<boolean>(false);

  // Sync browser fullscreen exit (e.g. ESC key)
  useEffect(() => {
    const onFsChange = () => {
      if (!document.fullscreenElement) {
        setIsFullscreenMode(false);
      }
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
      // Fallback: CSS full-viewport mode already toggled
    }
  };

  const handleAnalyzeProblem = () => {
    setParsed(parseUserProblem(rawProblem, lang));
  };

  const applyPreset = (presetId: string) => {
    const p = DOMAIN_PRESETS.find((x) => x.id === presetId);
    if (!p) return;
    const text = pickTri(lang, p.problemText);
    setRawProblem(text);
    setParsed({
      rawInput: text,
      domain: p.domain,
      factorX: pickTri(lang, p.factorX),
      outcomeY: pickTri(lang, p.outcomeY),
      population: pickTri(lang, p.population),
      suggestedMediators: [
        pickTri(lang, p.mediators[0]),
        pickTri(lang, p.mediators[1]),
        pickTri(lang, p.mediators[2]),
      ],
      suggestedModerator: pickTri(lang, p.moderator),
    });
  };

  // Run cascading simulation engine live on every state change!
  const simResult = useMemo(
    () =>
      runCascadingSimulation({
        problem: parsed,
        track,
        qualDesign,
        quanDesign,
        mixedDesign,
        qualProbes,
        qualTriangulation,
        qualMemberCheck,
        itemsPerConstruct,
        likertPoints,
        screeningCount,
        pilotReview,
        qualSampleN,
        qualSaturationRule,
        quanSampleN,
        cleaningRigor,
      }),
    [
      parsed,
      track,
      qualDesign,
      quanDesign,
      mixedDesign,
      qualProbes,
      qualTriangulation,
      qualMemberCheck,
      itemsPerConstruct,
      likertPoints,
      screeningCount,
      pilotReview,
      qualSampleN,
      qualSaturationRule,
      quanSampleN,
      cleaningRigor,
    ],
  );

  // Auto-generated tailored Research Question based on user's X, Y, Population & chosen track
  const tailoredRQ = useMemo(() => {
    const { factorX: X, outcomeY: Y, population: P, suggestedMediators: M, suggestedModerator: W } = parsed;
    if (track === "qualitative") {
      return tx({
        vi: `Làm thế nào và vì sao "${X}" định hình nhận thức, cảm xúc và "${Y}" trong trải nghiệm thực tế của ${P}?`,
        en: `How and why does "${X}" shape the lived experience, perceptions, and "${Y}" among ${P}?`,
        zh: `在 ${P} 的真实体验中，“${X}”如何以及为何塑造其认知与“${Y}”？`,
      });
    }
    if (track === "quantitative") {
      if (quanDesign === "moderation") {
        return tx({
          vi: `"${X}" tác động như thế nào đến "${Y}" của ${P}, và "${W}" điều tiết (làm mạnh/yếu) mối quan hệ này ở mức độ nào?`,
          en: `To what extent does "${X}" influence "${Y}" among ${P}, and how does "${W}" moderate this relationship?`,
          zh: `在 ${P} 群体中，“${X}”对“${Y}”的影响程度如何？“${W}”在其中起怎样的调节作用？`,
        });
      }
      if (quanDesign === "experiment") {
        return tx({
          vi: `Việc can thiệp nâng cao "${X}" (so với nhóm đối chứng) có tạo ra khác biệt nhân quả có ý nghĩa thống kê đối với "${Y}" của ${P} hay không?`,
          en: `Does experimentally manipulating "${X}" (Treatment vs. Control) causally increase "${Y}" among ${P}?`,
          zh: `相比对照组，实验干预提升“${X}”是否对 ${P} 的“${Y}”产生显著的因果效应？`,
        });
      }
      return tx({
        vi: `"${X}" tác động đến "${Y}" của ${P} thông qua vai trò trung gian song song của "${M[0]}", "${M[1]}" và "${M[2]}" ở mức độ nào?`,
        en: `To what extent does "${X}" drive "${Y}" among ${P} through the parallel mediators "${M[0]}", "${M[1]}", and "${M[2]}"?`,
        zh: `在 ${P} 群体中，“${X}”在多大程度上通过“${M[0]}”、“${M[1]}”与“${M[2]}”的并行中介影响“${Y}”？`,
      });
    }
    return tx({
      vi: `(1) ${P} cảm nhận và diễn giải "${X}" như thế nào (Định tính)? (2) "${X}" tác động đến "${Y}" qua các cơ chế trung gian ở mức độ nào và kết quả định tính giải thích gì cho các phát hiện định lượng (Hỗn hợp)?`,
      en: `(1) How do ${P} experience and interpret "${X}" (QUAL)? (2) To what extent does "${X}" drive "${Y}" via mediators, and how do qualitative insights explain quantitative outcomes (MIXED)?`,
      zh: `（1）${P} 如何体验与理解“${X}”（定性）？（2）“${X}”通过中介机制影响“${Y}”的程度如何，定性访谈如何解释定量结果（混合方法）？`,
    });
  }, [parsed, track, quanDesign, tx]);

  const stepLabels = [
    { id: 1, title: tx({ vi: "01. Đề tài & 3 Hướng", en: "01. Topic & 3 Tracks", zh: "01. 选题与三路径" }) },
    { id: 2, title: tx({ vi: "02. Thiết kế & Mô hình", en: "02. Design & Model", zh: "02. 设计与模型" }) },
    { id: 3, title: tx({ vi: "03. Công cụ & Thang đo", en: "03. Instrument", zh: "03. 工具与量表" }) },
    { id: 4, title: tx({ vi: "04. Chọn mẫu & Lọc", en: "04. Sampling & Clean", zh: "04. 抽样与清洗" }) },
    { id: 5, title: tx({ vi: "05. Kết quả Mô phỏng", en: "05. Live Simulation", zh: "05. 动态模拟结果" }) },
    { id: 6, title: tx({ vi: "06. Chấm điểm & Xuất", en: "06. Rigor & Export", zh: "06. 评分与导出" }) },
  ];

  const activeDesignTitle = useMemo(() => {
    if (track === "qualitative") {
      return pickTri(lang, QUAL_DESIGNS.find((d) => d.id === qualDesign)!.title);
    }
    if (track === "quantitative") {
      return pickTri(lang, QUAN_DESIGNS.find((d) => d.id === quanDesign)!.title);
    }
    return pickTri(lang, MIXED_DESIGNS.find((d) => d.id === mixedDesign)!.title);
  }, [track, qualDesign, quanDesign, mixedDesign, lang]);

  const allLiveWarnings = useMemo(() => {
    return [...(simResult.qual?.warnings || []), ...(simResult.quan?.warnings || [])];
  }, [simResult]);

  const handleCopyBlueprint = async () => {
    const trackName = pickTri(lang, TRACK_OPTIONS.find((t) => t.id === track)!.title);
    const lines = [
      `# ${tx({ vi: "Đề cương Mô phỏng Nghiên cứu Cá nhân", en: "Custom Research Simulation Blueprint", zh: "个人定制科研模拟蓝图" })}`,
      `- **${tx({ vi: "Vấn đề nghiên cứu", en: "Research Problem", zh: "研究问题背景" })}**: ${rawProblem}`,
      `- **X**: ${parsed.factorX} | **Y**: ${parsed.outcomeY} | **${tx({ vi: "Đối tượng", en: "Population", zh: "研究对象" })}**: ${parsed.population}`,
      `- **${tx({ vi: "Hướng tiếp cận", en: "Research Track", zh: "研究路径" })}**: ${trackName}`,
      `- **${tx({ vi: "Thiết kế chi tiết", en: "Specific Design", zh: "具体设计" })}**: ${activeDesignTitle}`,
      `- **${tx({ vi: "Câu hỏi nghiên cứu đề xuất", en: "Generated RQ", zh: "生成的研究问题" })}**: ${tailoredRQ}`,
      `- **${tx({ vi: "Điểm chặt chẽ phương pháp", en: "Methodology Rigor Score", zh: "方法严谨度评分" })}**: ${simResult.rigorScore}/100 (Grade ${simResult.grade})`,
    ];
    if (simResult.qual) {
      lines.push(
        `- **${tx({ vi: "Pha Định tính", en: "Qualitative Phase", zh: "定性阶段" })}**: n = ${qualSampleN}, Cohen's κ = ${simResult.qual.cohenKappa}, Credibility = ${simResult.qual.credibilityScore}/100`,
      );
    }
    if (simResult.quan) {
      lines.push(
        `- **${tx({ vi: "Pha Định lượng", en: "Quantitative Phase", zh: "定量阶段" })}**: N = ${quanSampleN} (min ${simResult.quan.minRequiredN}), α = ${simResult.quan.cronbachAlpha}, AVE = ${simResult.quan.ave}, HTMT = ${simResult.quan.maxHtmt}, CMB = ${simResult.quan.harmanCmbPct}%, R² = ${simResult.quan.r2Y}`,
      );
    }
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore
    }
  };

  return (
    <div
      className={`w-full flex flex-col bg-slate-50 dark:bg-[#050811] text-slate-900 dark:text-slate-100 ${
        isFullscreenMode ? "fixed inset-0 z-50 h-screen overflow-hidden" : "min-h-screen lg:h-screen lg:overflow-hidden"
      }`}
    >
      {/* Hide main site header in immersive Fullscreen Focus Mode */}
      {!isFullscreenMode && <SiteHeader />}

      {/* Compact Full-Width Studio Toolbar & Stepper */}
      <div className="shrink-0 w-full border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#080D19]/95 backdrop-blur px-4 sm:px-6 py-2.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-rose-100 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300 text-[11px] font-bold shrink-0">
              <GitBranch size={13} />
              <span>{tx({ vi: "MÔ PHỎNG", en: "SIMULATOR", zh: "科研模拟" })}</span>
            </div>
            <h1 className="font-serif font-bold text-sm sm:text-base text-slate-900 dark:text-white truncate">
              {tx({
                vi: "Phòng Mô phỏng Quy trình Nghiên cứu 3 Hướng",
                en: "3-Track Interactive Research Simulator Studio",
                zh: "三路径交互式科研全流程模拟工作室",
              })}
            </h1>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span
              className={`px-2.5 py-1 rounded-lg font-mono text-xs font-extrabold border ${
                simResult.rigorScore >= 85
                  ? "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800"
                  : simResult.rigorScore >= 70
                    ? "bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800"
                    : "bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800"
              }`}
            >
              Rigor: {simResult.rigorScore}/100 ({simResult.grade})
            </span>

            <button
              type="button"
              onClick={handleCopyBlueprint}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold cursor-pointer transition"
            >
              {copied ? <Check size={13} className="text-emerald-500" /> : <Copy size={13} />}
              {copied
                ? tx({ vi: "Đã chép", en: "Copied", zh: "已复制" })
                : tx({ vi: "Xuất Blueprint", en: "Blueprint", zh: "导出蓝图" })}
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer transition ${
                isFullscreenMode
                  ? "bg-rose-600 text-white border-rose-600 hover:bg-rose-700"
                  : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-indigo-400"
              }`}
              title={tx({
                vi: "Chế độ Toàn màn hình",
                en: "Toggle Fullscreen Mode",
                zh: "切换全屏模式",
              })}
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

        {/* 6-Step Full-Width Horizontal Stepper */}
        <div className="mt-2.5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1.5">
          {stepLabels.map((s) => {
            const active = step === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setStep(s.id)}
                className={`px-3 py-2 rounded-xl border text-left text-xs font-bold transition cursor-pointer truncate ${
                  active
                    ? "bg-slate-900 dark:bg-white text-white dark:text-slate-950 border-slate-900 dark:border-white shadow-xs"
                    : "bg-slate-50 dark:bg-slate-900/70 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-indigo-400"
                }`}
              >
                {s.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Split Cockpit Workspace */}
      <div className="flex-1 min-h-0 w-full grid grid-cols-1 lg:grid-cols-12">
        {/* LEFT / MAIN INTERACTIVE CANVAS (scrollable independently on desktop) */}
        <main className="lg:col-span-8 xl:col-span-9 min-h-0 lg:overflow-y-auto px-4 sm:px-6 py-5 space-y-5">
          {/* ================================================================ */}
          {/* STEP 1: USER PROBLEM INPUT + 3-TRACK BRANCHING                   */}
          {/* ================================================================ */}
          {step === 1 && (
            <div className="space-y-5">
              {/* 1A: User Input Box + Presets */}
              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <h2 className="font-bold text-base flex items-center gap-2">
                    <Wand2 size={18} className="text-rose-500" />
                    {tx({
                      vi: "1A. Nhập Vấn đề Nghiên cứu của Bạn (hoặc chọn mẫu khởi đầu nhanh)",
                      en: "1A. Enter Your Research Problem (or pick a quick starter preset)",
                      zh: "1A. 输入你的研究问题（或选择一个快速示例模板）",
                    })}
                  </h2>
                </div>

                <div className="flex flex-wrap gap-1.5 mb-3">
                  {DOMAIN_PRESETS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => applyPreset(p.id)}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-rose-100 dark:hover:bg-rose-950/60 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 cursor-pointer transition"
                    >
                      {pickTri(lang, p.label)}
                    </button>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <textarea
                    rows={2}
                    value={rawProblem}
                    onChange={(e) => setRawProblem(e.target.value)}
                    placeholder={tx({
                      vi: "VD: Nghiên cứu ảnh hưởng của [yếu tố X] đến [kết quả Y] của [đối tượng]...",
                      en: "e.g., Investigating how [Factor X] influences [Outcome Y] among [Population]...",
                      zh: "例如：研究 [因素 X] 对 [群体] 的 [结果 Y] 的影响机制……",
                    })}
                    className="flex-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
                  />
                  <button
                    type="button"
                    onClick={handleAnalyzeProblem}
                    className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    <Sparkles size={14} />
                    {tx({ vi: "Phân tích Biến số", en: "Parse Variables", zh: "智能提取变量" })}
                  </button>
                </div>

                {/* Editable Extracted Variables */}
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <label className="text-[10px] font-mono uppercase text-indigo-600 dark:text-indigo-400 font-bold block mb-1">
                      {tx({ vi: "Yếu tố trung tâm (X)", en: "Core Factor (X)", zh: "核心自变量 (X)" })}
                    </label>
                    <input
                      type="text"
                      value={parsed.factorX}
                      onChange={(e) => setParsed({ ...parsed, factorX: e.target.value })}
                      className="w-full bg-transparent text-sm font-semibold focus:outline-none"
                    />
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <label className="text-[10px] font-mono uppercase text-emerald-600 dark:text-emerald-400 font-bold block mb-1">
                      {tx({ vi: "Biến kết quả (Y)", en: "Target Outcome (Y)", zh: "结果因变量 (Y)" })}
                    </label>
                    <input
                      type="text"
                      value={parsed.outcomeY}
                      onChange={(e) => setParsed({ ...parsed, outcomeY: e.target.value })}
                      className="w-full bg-transparent text-sm font-semibold focus:outline-none"
                    />
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <label className="text-[10px] font-mono uppercase text-amber-600 dark:text-amber-400 font-bold block mb-1">
                      {tx({ vi: "Đối tượng / Bối cảnh", en: "Population / Context", zh: "研究对象与情境" })}
                    </label>
                    <input
                      type="text"
                      value={parsed.population}
                      onChange={(e) => setParsed({ ...parsed, population: e.target.value })}
                      className="w-full bg-transparent text-sm font-semibold focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* 1B: Choose 1 of 3 Research Paradigms */}
              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5">
                <h2 className="font-bold text-base mb-1 flex items-center gap-2">
                  <GitBranch size={18} className="text-indigo-500" />
                  {tx({
                    vi: "1B. Chọn 1 trong 3 Hướng Nghiên cứu (Định tính · Định lượng · Mixed Methods)",
                    en: "1B. Choose 1 of 3 Research Tracks (Qualitative · Quantitative · Mixed Methods)",
                    zh: "1B. 选择 3 大研究路径之一（定性 · 定量 · 混合方法）",
                  })}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                  {tx({
                    vi: "Mỗi hướng sẽ mở ra hệ thống thiết kế, công cụ và thuật toán kiểm định khác nhau ở các bước tiếp theo:",
                    en: "Each track branches into its own designs, instruments, and downstream simulation engine:",
                    zh: "每条路径都将在后续步骤中展开专属的研究设计、测量工具与统计模拟引擎：",
                  })}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                  {TRACK_OPTIONS.map((opt) => {
                    const selected = track === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setTrack(opt.id)}
                        className={`text-left p-4 rounded-2xl border transition cursor-pointer flex flex-col justify-between ${
                          selected
                            ? "bg-indigo-50/80 dark:bg-indigo-950/40 border-indigo-500 ring-2 ring-indigo-500/30 shadow-sm"
                            : "bg-slate-50/50 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800 hover:border-indigo-400"
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                              {pickTri(lang, opt.badge)}
                            </span>
                            <span className="text-[11px] font-mono text-slate-400">{pickTri(lang, opt.duration)}</span>
                          </div>
                          <div className="font-bold text-sm mt-2 text-slate-900 dark:text-white">
                            {pickTri(lang, opt.title)}
                          </div>
                          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                            {pickTri(lang, opt.summary)}
                          </p>
                        </div>
                        <div className="mt-3 pt-2.5 border-t border-slate-200/70 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400">
                          <strong>{tx({ vi: "Đánh đổi:", en: "Trade-off:", zh: "权衡：" })}</strong>{" "}
                          {pickTri(lang, opt.tradeoff)}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Live Generated RQ Preview */}
                <div className="mt-4 p-4 rounded-xl bg-slate-900 dark:bg-slate-950 text-slate-100 border border-slate-800">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold mb-1">
                    {tx({
                      vi: "Câu hỏi Nghiên cứu sinh tự động theo nhánh bạn chọn",
                      en: "Auto-Generated Research Question for Your Branch",
                      zh: "根据所选路径自动生成的研究问题（RQ）",
                    })}
                  </div>
                  <p className="text-sm font-medium leading-relaxed">{tailoredRQ}</p>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================ */}
          {/* STEP 2: BRANCH-SPECIFIC DESIGN & LIVE SVG MODEL                  */}
          {/* ================================================================ */}
          {step === 2 && (
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-5">
              <div>
                <h2 className="font-bold text-base mb-1 flex items-center gap-2">
                  <Layers size={18} className="text-indigo-500" />
                  {track === "qualitative"
                    ? tx({ vi: "2. Chọn Thiết kế Định tính cho Đề tài của Bạn", en: "2. Select Your Qualitative Design", zh: "2. 选择适合你课题的定性研究设计" })
                    : track === "quantitative"
                      ? tx({ vi: "2. Chọn Cấu trúc Mô hình Định lượng", en: "2. Select Your Quantitative Model Structure", zh: "2. 选择定量研究模型结构" })
                      : tx({ vi: "2. Chọn Trình tự Tích hợp Mixed Methods", en: "2. Select Your Mixed Methods Integration Sequence", zh: "2. 选择混合方法整合序列" })}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {tx({
                    vi: "Sơ đồ nghiên cứu bên dưới tự động vẽ lại theo đúng tên biến và thiết kế bạn chọn:",
                    en: "The live research diagram below updates immediately with your custom variables and selected design:",
                    zh: "下方研究架构图将随你的自定义变量与所选设计实时更新：",
                  })}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {(track === "qualitative"
                  ? QUAL_DESIGNS
                  : track === "quantitative"
                    ? QUAN_DESIGNS
                    : MIXED_DESIGNS
                ).map((d) => {
                  const isSel =
                    (track === "qualitative" && qualDesign === d.id) ||
                    (track === "quantitative" && quanDesign === d.id) ||
                    (track === "mixed" && mixedDesign === d.id);
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => {
                        if (track === "qualitative") setQualDesign(d.id as QualDesignId);
                        else if (track === "quantitative") setQuanDesign(d.id as QuanDesignId);
                        else setMixedDesign(d.id as MixedDesignId);
                      }}
                      className={`text-left p-4 rounded-xl border transition cursor-pointer ${
                        isSel
                          ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                          : "bg-slate-50 dark:bg-slate-950/50 border-slate-200 dark:border-slate-800 hover:border-indigo-400"
                      }`}
                    >
                      <div className={`text-[10px] font-mono font-bold ${isSel ? "text-indigo-200" : "text-indigo-600 dark:text-indigo-400"}`}>
                        {d.methodTag}
                      </div>
                      <div className="font-bold text-sm mt-1">{pickTri(lang, d.title)}</div>
                      <p className={`text-xs mt-1.5 leading-relaxed ${isSel ? "text-indigo-100" : "text-slate-500 dark:text-slate-400"}`}>
                        {pickTri(lang, d.desc)}
                      </p>
                    </button>
                  );
                })}
              </div>

              {(track === "quantitative" || track === "mixed") && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[0, 1, 2].map((idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                      <label className="text-[10px] font-mono uppercase text-slate-400 block mb-1">
                        {tx({ vi: `Biến trung gian M${idx + 1}`, en: `Mediator M${idx + 1}`, zh: `中介变量 M${idx + 1}` })}
                      </label>
                      <input
                        type="text"
                        value={parsed.suggestedMediators[idx]}
                        onChange={(e) => {
                          const next: [string, string, string] = [...parsed.suggestedMediators] as [string, string, string];
                          next[idx] = e.target.value;
                          setParsed({ ...parsed, suggestedMediators: next });
                        }}
                        className="w-full bg-transparent text-xs font-semibold focus:outline-none"
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* Full-width Dynamic SVG Model Diagram */}
              <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 overflow-x-auto">
                <svg viewBox="0 0 700 220" className="w-full min-w-[540px] h-auto select-none">
                  <defs>
                    <marker id="sim-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                      <path d="M 0 1 L 10 5 L 0 9 z" fill="#4f46e5" />
                    </marker>
                  </defs>

                  {track === "qualitative" && (
                    <>
                      <rect x="20" y="75" width="170" height="70" rx="12" className="fill-white dark:fill-slate-900 stroke-indigo-500" strokeWidth="2" />
                      <text x="105" y="104" textAnchor="middle" className="fill-indigo-600 text-[10px] font-mono font-bold">CONTEXT &amp; PHENOMENON</text>
                      <text x="105" y="124" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[11px] font-bold">{parsed.factorX.slice(0, 22)}</text>

                      <line x1="190" y1="110" x2="255" y2="110" stroke="#4f46e5" strokeWidth="2" markerEnd="url(#sim-arr)" />

                      <rect x="260" y="55" width="180" height="110" rx="12" className="fill-indigo-50 dark:fill-indigo-950/60 stroke-indigo-500" strokeWidth="2" strokeDasharray="5 3" />
                      <text x="350" y="84" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300 text-[10px] font-mono font-bold">INDUCTIVE CODING</text>
                      <text x="350" y="106" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[11px] font-semibold">Open → Axial → Selective</text>
                      <text x="350" y="128" textAnchor="middle" className="fill-slate-500 text-[10px]">n = {qualSampleN} ({qualDesign})</text>

                      <line x1="440" y1="110" x2="505" y2="110" stroke="#4f46e5" strokeWidth="2" markerEnd="url(#sim-arr)" />

                      <rect x="510" y="75" width="170" height="70" rx="12" className="fill-white dark:fill-slate-900 stroke-emerald-500" strokeWidth="2" />
                      <text x="595" y="104" textAnchor="middle" className="fill-emerald-600 text-[10px] font-mono font-bold">THEORY / MECHANISM</text>
                      <text x="595" y="124" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[11px] font-bold">{parsed.outcomeY.slice(0, 22)}</text>
                    </>
                  )}

                  {track === "quantitative" && (
                    <>
                      <rect x="20" y="80" width="155" height="60" rx="12" className="fill-white dark:fill-slate-900 stroke-indigo-500" strokeWidth="2" />
                      <text x="97" y="104" textAnchor="middle" className="fill-indigo-600 text-[10px] font-mono font-bold">X (PREDICTOR)</text>
                      <text x="97" y="122" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[11px] font-bold">{parsed.factorX.slice(0, 20)}</text>

                      {quanDesign === "pls-mediation" ? (
                        <>
                          {[0, 1, 2].map((i) => {
                            const y = 20 + i * 70;
                            return (
                              <g key={i}>
                                <line x1="175" y1="110" x2="265" y2={y + 25} stroke="#4f46e5" strokeWidth="1.8" markerEnd="url(#sim-arr)" />
                                <rect x="270" y={y} width="160" height="50" rx="10" className="fill-white dark:fill-slate-900 stroke-slate-400" strokeWidth="1.5" />
                                <text x="350" y={y + 20} textAnchor="middle" className="fill-indigo-500 text-[9px] font-mono">M{i + 1}</text>
                                <text x="350" y={y + 36} textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[11px] font-semibold">
                                  {parsed.suggestedMediators[i].slice(0, 20)}
                                </text>
                                <line x1="430" y1={y + 25} x2="520" y2="110" stroke="#4f46e5" strokeWidth="1.8" markerEnd="url(#sim-arr)" />
                              </g>
                            );
                          })}
                        </>
                      ) : quanDesign === "moderation" ? (
                        <>
                          <line x1="175" y1="110" x2="520" y2="110" stroke="#4f46e5" strokeWidth="2.2" markerEnd="url(#sim-arr)" />
                          <rect x="270" y="20" width="160" height="50" rx="10" className="fill-amber-50 dark:fill-amber-950/50 stroke-amber-500" strokeWidth="1.8" />
                          <text x="350" y="40" textAnchor="middle" className="fill-amber-600 text-[9px] font-mono font-bold">MODERATOR (W)</text>
                          <text x="350" y="56" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[11px] font-semibold">
                            {parsed.suggestedModerator.slice(0, 20)}
                          </text>
                          <line x1="350" y1="70" x2="350" y2="106" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#sim-arr)" />
                        </>
                      ) : (
                        <>
                          <line x1="175" y1="110" x2="265" y2="110" stroke="#4f46e5" strokeWidth="2" markerEnd="url(#sim-arr)" />
                          <rect x="270" y="75" width="160" height="70" rx="10" className="fill-emerald-50 dark:fill-emerald-950/40 stroke-emerald-500" strokeWidth="1.8" />
                          <text x="350" y="102" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[10px] font-mono font-bold">RANDOMIZATION</text>
                          <text x="350" y="122" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[11px] font-semibold">Group A vs. Group B</text>
                          <line x1="430" y1="110" x2="520" y2="110" stroke="#4f46e5" strokeWidth="2" markerEnd="url(#sim-arr)" />
                        </>
                      )}

                      <rect x="525" y="80" width="155" height="60" rx="12" className="fill-white dark:fill-slate-900 stroke-emerald-500" strokeWidth="2" />
                      <text x="602" y="104" textAnchor="middle" className="fill-emerald-600 text-[10px] font-mono font-bold">Y (OUTCOME)</text>
                      <text x="602" y="122" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[11px] font-bold">{parsed.outcomeY.slice(0, 20)}</text>
                    </>
                  )}

                  {track === "mixed" && (
                    <>
                      <rect x="20" y="65" width="185" height="90" rx="12" className="fill-purple-50 dark:fill-purple-950/40 stroke-purple-500" strokeWidth="2" />
                      <text x="112" y="92" textAnchor="middle" className="fill-purple-700 dark:fill-purple-300 text-[10px] font-mono font-bold">
                        {mixedDesign === "explanatory-seq" ? "PHASE 1: QUAN" : "PHASE 1: QUAL"}
                      </text>
                      <text x="112" y="114" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[11px] font-bold">
                        {mixedDesign === "explanatory-seq" ? `PLS-SEM (N=${quanSampleN})` : `Interviews (n=${qualSampleN})`}
                      </text>
                      <text x="112" y="134" textAnchor="middle" className="fill-slate-500 text-[10px]">{parsed.factorX.slice(0, 22)}</text>

                      <line x1="205" y1="110" x2="260" y2="110" stroke="#4f46e5" strokeWidth="2" markerEnd="url(#sim-arr)" />

                      <rect x="265" y="75" width="170" height="70" rx="12" className="fill-amber-50 dark:fill-amber-950/40 stroke-amber-500" strokeWidth="2" strokeDasharray="5 3" />
                      <text x="350" y="103" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10px] font-mono font-bold">INTEGRATION BRIDGE</text>
                      <text x="350" y="123" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[11px] font-semibold">
                        {mixedDesign === "exploratory-seq"
                          ? "Scale Adaptation"
                          : mixedDesign === "explanatory-seq"
                            ? "Explain Null Paths"
                            : "Joint Display"}
                      </text>

                      <line x1="435" y1="110" x2="490" y2="110" stroke="#4f46e5" strokeWidth="2" markerEnd="url(#sim-arr)" />

                      <rect x="495" y="65" width="185" height="90" rx="12" className="fill-emerald-50 dark:fill-emerald-950/40 stroke-emerald-500" strokeWidth="2" />
                      <text x="587" y="92" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[10px] font-mono font-bold">
                        {mixedDesign === "explanatory-seq" ? "PHASE 2: QUAL" : "PHASE 2: QUAN"}
                      </text>
                      <text x="587" y="114" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[11px] font-bold">
                        {mixedDesign === "explanatory-seq" ? `Interviews (n=${qualSampleN})` : `PLS-SEM (N=${quanSampleN})`}
                      </text>
                      <text x="587" y="134" textAnchor="middle" className="fill-slate-500 text-[10px]">{parsed.outcomeY.slice(0, 22)}</text>
                    </>
                  )}
                </svg>
              </div>
            </div>
          )}

          {/* ================================================================ */}
          {/* STEP 3: INSTRUMENT & PROTOCOL BUILDER                            */}
          {/* ================================================================ */}
          {step === 3 && (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
              {(track === "qualitative" || track === "mixed") && (
                <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
                  <h3 className="font-bold text-base text-purple-700 dark:text-purple-400">
                    {tx({
                      vi: "Thiết kế Dàn bài Phỏng vấn (Pha Định tính)",
                      en: "Interview Protocol Setup (Qualitative)",
                      zh: "访谈提纲与信度保障设置（定性阶段）",
                    })}
                  </h3>
                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span>{tx({ vi: "Số câu hỏi mở & gợi mở sâu (Probes)", en: "Number of Open-Ended Probes", zh: "开放式追问问题数量" })}</span>
                      <span className="font-mono text-purple-600">{qualProbes}</span>
                    </div>
                    <input
                      type="range"
                      min={4}
                      max={14}
                      value={qualProbes}
                      onChange={(e) => setQualProbes(Number(e.target.value))}
                      className="w-full accent-purple-600 cursor-pointer"
                    />
                  </div>
                  <label className="flex items-start gap-2.5 p-3 rounded-xl border border-slate-200 dark:border-slate-800 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={qualTriangulation}
                      onChange={(e) => setQualTriangulation(e.target.checked)}
                      className="mt-0.5 accent-purple-600"
                    />
                    <span className="text-xs">
                      <strong>{tx({ vi: "Kiểm chứng chéo (Triangulation)", en: "Source Triangulation", zh: "资料三角验证（Triangulation）" })}</strong>
                      <span className="block text-slate-500 mt-0.5">
                        {tx({ vi: "Kết hợp phỏng vấn + quan sát + tài liệu để tăng Credibility ở Bước 5.", en: "Combine interviews + observation + documents to boost Credibility in Step 5.", zh: "结合访谈、观察与文本资料，显著提升第 5 步的可信度评分。" })}
                      </span>
                    </span>
                  </label>
                  <label className="flex items-start gap-2.5 p-3 rounded-xl border border-slate-200 dark:border-slate-800 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={qualMemberCheck}
                      onChange={(e) => setQualMemberCheck(e.target.checked)}
                      className="mt-0.5 accent-purple-600"
                    />
                    <span className="text-xs">
                      <strong>{tx({ vi: "Xác nhận từ người tham gia (Member Checking)", en: "Member Checking", zh: "受访者回访核查（Member Checking）" })}</strong>
                      <span className="block text-slate-500 mt-0.5">
                        {tx({ vi: "Gửi lại bản tóm tắt mã hóa cho người được phỏng vấn xác nhận để giảm thiên lệch chủ quan.", en: "Send coded summaries back to participants to reduce researcher bias.", zh: "将编码摘要回传给受访者确认，降低研究者主观偏见。" })}
                      </span>
                    </span>
                  </label>
                </div>
              )}

              {(track === "quantitative" || track === "mixed") && (
                <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
                  <h3 className="font-bold text-base text-indigo-700 dark:text-indigo-400">
                    {tx({
                      vi: "Thiết kế Bảng hỏi & Thang đo (Pha Định lượng)",
                      en: "Survey & Measurement Scale Setup (Quantitative)",
                      zh: "问卷与测量量表设置（定量阶段）",
                    })}
                  </h3>
                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span>{tx({ vi: "Số biến quan sát / 1 khái niệm", en: "Items per Construct", zh: "每个潜变量的观测题项数" })}</span>
                      <span className="font-mono text-indigo-600">{itemsPerConstruct}</span>
                    </div>
                    <input
                      type="range"
                      min={3}
                      max={6}
                      value={itemsPerConstruct}
                      onChange={(e) => setItemsPerConstruct(Number(e.target.value))}
                      className="w-full accent-indigo-600 cursor-pointer"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold">{tx({ vi: "Thang đo Likert:", en: "Likert Scale:", zh: "Likert 量表级数：" })}</span>
                    <div className="flex gap-2">
                      {([5, 7] as const).map((pt) => (
                        <button
                          key={pt}
                          type="button"
                          onClick={() => setLikertPoints(pt)}
                          className={`px-3 py-1 rounded-lg font-mono font-bold border cursor-pointer ${
                            likertPoints === pt ? "bg-indigo-600 text-white border-indigo-600" : "border-slate-200 dark:border-slate-700"
                          }`}
                        >
                          {pt}-pt
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span>{tx({ vi: "Số câu hỏi gạn lọc đối tượng", en: "Screening Filter Questions", zh: "筛选题数量" })}</span>
                      <span className="font-mono text-indigo-600">{screeningCount}</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={4}
                      value={screeningCount}
                      onChange={(e) => setScreeningCount(Number(e.target.value))}
                      className="w-full accent-indigo-600 cursor-pointer"
                    />
                  </div>
                  <label className="flex items-start gap-2.5 p-3 rounded-xl border border-slate-200 dark:border-slate-800 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={pilotReview}
                      onChange={(e) => setPilotReview(e.target.checked)}
                      className="mt-0.5 accent-indigo-600"
                    />
                    <span className="text-xs">
                      <strong>{tx({ vi: "Khảo sát thử & Tham vấn chuyên gia (Pilot Test)", en: "Expert Review & Pilot Test", zh: "专家评审与小样本预调研（Pilot Test）" })}</strong>
                      <span className="block text-slate-500 mt-0.5">
                        {tx({ vi: "Tắt mục này sẽ làm tăng tỷ lệ bỏ dở và giảm AVE ở Bước 5!", en: "Unchecking this increases dropout rate and lowers AVE in Step 5!", zh: "取消勾选将提高问卷中途放弃率，并导致第 5 步 AVE 下降！" })}
                      </span>
                    </span>
                  </label>
                </div>
              )}
            </div>
          )}

          {/* ================================================================ */}
          {/* STEP 4: SAMPLING & DATA QUALITY                                  */}
          {/* ================================================================ */}
          {step === 4 && (
            <div className="space-y-4">
              <div className="p-3.5 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 text-xs text-amber-900 dark:text-amber-200 flex items-center gap-2">
                <Sliders size={15} className="shrink-0" />
                <span>
                  {tx({
                    vi: "Quan sát bảng Chỉ số Trực tiếp ở cột bên phải khi bạn kéo thanh trượt cỡ mẫu hoặc chọn 'Bỏ qua' lọc dữ liệu!",
                    en: "Watch the Live Telemetry sidebar on the right react instantaneously as you adjust N or skip cleaning!",
                    zh: "拖动样本量滑块或选择“跳过清洗”时，右侧实时遥测面板会立即呈现指标变化！",
                  })}
                </span>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                {(track === "qualitative" || track === "mixed") && (
                  <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
                    <h3 className="font-bold text-base text-purple-700 dark:text-purple-400">
                      {tx({ vi: "Chiến lược Chọn mẫu Định tính", en: "Qualitative Sampling Strategy", zh: "定性抽样策略" })}
                    </h3>
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span>{tx({ vi: "Số người phỏng vấn (n)", en: "Number of Interviewees (n)", zh: "深度访谈人数 (n)" })}</span>
                        <span className="font-mono text-purple-600 font-bold">n = {qualSampleN}</span>
                      </div>
                      <input
                        type="range"
                        min={4}
                        max={26}
                        value={qualSampleN}
                        onChange={(e) => setQualSampleN(Number(e.target.value))}
                        className="w-full accent-purple-600 cursor-pointer"
                      />
                    </div>
                    <label className="flex items-start gap-2.5 p-3 rounded-xl border border-slate-200 dark:border-slate-800 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={qualSaturationRule}
                        onChange={(e) => setQualSaturationRule(e.target.checked)}
                        className="mt-0.5 accent-purple-600"
                      />
                      <span className="text-xs">
                        <strong>{tx({ vi: "Áp dụng quy tắc dừng tại điểm Bão hòa dữ liệu", en: "Apply Data Saturation Stopping Rule", zh: "采用理论饱和度停止准则" })}</strong>
                      </span>
                    </label>
                  </div>
                )}

                {(track === "quantitative" || track === "mixed") && simResult.quan && (
                  <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
                    <h3 className="font-bold text-base text-indigo-700 dark:text-indigo-400">
                      {tx({ vi: "Cỡ mẫu & Mức độ Làm sạch Dữ liệu Định lượng", en: "Quantitative Sample Size & Cleaning Rigor", zh: "定量样本量与数据清洗严格度" })}
                    </h3>
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span>
                          {tx({ vi: "Cỡ mẫu hợp lệ dự kiến (N)", en: "Planned Valid Sample Size (N)", zh: "计划有效样本量 (N)" })}{" "}
                          <span className="text-slate-400">(min ≥ {simResult.quan.minRequiredN})</span>
                        </span>
                        <span
                          className={`font-mono font-bold ${
                            quanSampleN < simResult.quan.minRequiredN ? "text-rose-600" : "text-emerald-600"
                          }`}
                        >
                          N = {quanSampleN}
                        </span>
                      </div>
                      <input
                        type="range"
                        min={40}
                        max={450}
                        step={5}
                        value={quanSampleN}
                        onChange={(e) => setQuanSampleN(Number(e.target.value))}
                        className="w-full accent-indigo-600 cursor-pointer"
                      />
                      <div className="text-[11px] text-slate-500 mt-1">
                        {tx({
                          vi: `Với tỷ lệ bỏ dở ${simResult.quan.estimatedDropoutPct}%, cần phát tối thiểu ~${simResult.quan.rawNeededN} phiếu thô.`,
                          en: `At ${simResult.quan.estimatedDropoutPct}% dropout, you must collect ~${simResult.quan.rawNeededN} raw responses.`,
                          zh: `按 ${simResult.quan.estimatedDropoutPct}% 流失率，需回收约 ${simResult.quan.rawNeededN} 份原始问卷。`,
                        })}
                      </div>
                    </div>

                    <div>
                      <div className="text-xs font-semibold mb-2">
                        {tx({ vi: "Mức độ làm sạch dữ liệu (Loại phiếu lỗi / straight-lining):", en: "Data Cleaning Rigor:", zh: "数据清洗严格度：" })}
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {(
                          [
                            { id: "strict", label: tx({ vi: "Chặt chẽ", en: "Strict", zh: "严格清洗" }) },
                            { id: "moderate", label: tx({ vi: "Vừa phải", en: "Moderate", zh: "中等清洗" }) },
                            { id: "none", label: tx({ vi: "Bỏ qua", en: "Skip (None)", zh: "跳过清洗" }) },
                          ] as const
                        ).map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setCleaningRigor(opt.id)}
                            className={`py-2 px-2.5 rounded-xl text-xs font-bold border cursor-pointer transition ${
                              cleaningRigor === opt.id
                                ? opt.id === "none"
                                  ? "bg-rose-600 text-white border-rose-600"
                                  : "bg-emerald-600 text-white border-emerald-600"
                                : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800"
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ================================================================ */}
          {/* STEP 5: LIVE CASCADING SIMULATION OUTPUT                         */}
          {/* ================================================================ */}
          {step === 5 && (
            <div className="space-y-5">
              {simResult.qual && (
                <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-bold text-base text-purple-700 dark:text-purple-400 flex items-center gap-2">
                      <BarChart3 size={18} />
                      {tx({
                        vi: "Kết quả Mô phỏng Định tính: Đường cong Bão hòa & Độ tin cậy",
                        en: "Qualitative Simulation: Saturation Curve & Trustworthiness",
                        zh: "定性模拟结果：理论饱和度曲线与可信度评估",
                      })}
                    </h3>
                    <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 font-bold">
                      Cohen&apos;s κ = {simResult.qual.cohenKappa}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
                    <div className="xl:col-span-7 p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                      <div className="text-xs font-bold mb-2">
                        {tx({ vi: "Số mã chủ đề mới xuất hiện qua từng cuộc phỏng vấn", en: "New Emergent Codes per Interview", zh: "每次访谈新增主题编码数" })}
                      </div>
                      <svg viewBox="0 0 460 150" className="w-full h-auto">
                        {simResult.qual.saturationCurve.map((pt, idx) => {
                          const bw = Math.max(8, Math.floor(400 / simResult.qual!.saturationCurve.length) - 4);
                          const x = 30 + idx * (bw + 4);
                          const h = Math.min(105, pt.newCodes * 11);
                          return (
                            <g key={pt.interview}>
                              <rect
                                x={x}
                                y={120 - h}
                                width={bw}
                                height={Math.max(2, h)}
                                rx="3"
                                className={pt.newCodes === 0 ? "fill-emerald-500" : "fill-purple-500"}
                              />
                              <text x={x + bw / 2} y="136" textAnchor="middle" className="fill-slate-400 text-[8px] font-mono">
                                {pt.interview}
                              </text>
                            </g>
                          );
                        })}
                      </svg>
                    </div>

                    <div className="xl:col-span-5 space-y-2.5">
                      {[
                        { label: "Credibility", score: simResult.qual.credibilityScore },
                        { label: "Transferability", score: simResult.qual.transferabilityScore },
                        { label: "Dependability", score: simResult.qual.dependabilityScore },
                        { label: "Confirmability", score: simResult.qual.confirmabilityScore },
                      ].map((c) => (
                        <div key={c.label}>
                          <div className="flex justify-between text-xs font-semibold mb-1">
                            <span>{c.label}</span>
                            <span className="font-mono">{c.score}/100</span>
                          </div>
                          <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                            <div
                              className={`h-full rounded-full ${c.score >= 75 ? "bg-emerald-500" : "bg-amber-500"}`}
                              style={{ width: `${c.score}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {simResult.quan && (
                <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-bold text-base text-indigo-700 dark:text-indigo-400 flex items-center gap-2">
                      <BarChart3 size={18} />
                      {tx({
                        vi: `Kết quả Mô phỏng Định lượng (N = ${quanSampleN}, R² = ${(simResult.quan.r2Y * 100).toFixed(1)}%)`,
                        en: `Quantitative Simulation Output (N = ${quanSampleN}, R² = ${(simResult.quan.r2Y * 100).toFixed(1)}%)`,
                        zh: `定量模拟结果（N = ${quanSampleN}，R² = ${(simResult.quan.r2Y * 100).toFixed(1)}%）`,
                      })}
                    </h3>
                    <span
                      className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                        simResult.quan.measurementPassed
                          ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                          : "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300"
                      }`}
                    >
                      {simResult.quan.measurementPassed
                        ? tx({ vi: "Mô hình đo lường: ĐẠT", en: "Measurement: PASSED", zh: "测量模型：通过" })
                        : tx({ vi: "Mô hình đo lường: KHÔNG ĐẠT", en: "Measurement: FAILED", zh: "测量模型：未通过" })}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 font-mono text-xs">
                    {[
                      { name: "Alpha (≥0.70)", val: simResult.quan.cronbachAlpha.toFixed(3), ok: simResult.quan.cronbachAlpha >= 0.7 },
                      { name: "AVE (≥0.50)", val: simResult.quan.ave.toFixed(3), ok: simResult.quan.ave >= 0.5 },
                      { name: "HTMT (<0.85)", val: simResult.quan.maxHtmt.toFixed(3), ok: simResult.quan.maxHtmt < 0.85 },
                      { name: "CMB (<50%)", val: `${simResult.quan.harmanCmbPct}%`, ok: simResult.quan.harmanCmbPct < 50 },
                      { name: "VIF (<3.0)", val: simResult.quan.maxVif.toFixed(2), ok: simResult.quan.maxVif < 3.0 },
                      { name: "SRMR (<0.08)", val: simResult.quan.srmr.toFixed(3), ok: simResult.quan.srmr < 0.08 },
                    ].map((m) => (
                      <div
                        key={m.name}
                        className={`p-3 rounded-xl border ${
                          m.ok
                            ? "bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800"
                            : "bg-rose-50/70 dark:bg-rose-950/30 border-rose-300 dark:border-rose-800"
                        }`}
                      >
                        <div className="text-[10px] text-slate-500">{m.name}</div>
                        <div className={`text-base font-bold mt-0.5 ${m.ok ? "text-emerald-600" : "text-rose-600"}`}>
                          {m.val}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 font-mono">
                          <th className="py-2 text-left">Path</th>
                          <th className="py-2 text-right">β</th>
                          <th className="py-2 text-right">SE</th>
                          <th className="py-2 text-right">t</th>
                          <th className="py-2 text-right">p</th>
                          <th className="py-2 text-right">Result</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                        {simResult.quan.paths.map((p) => (
                          <tr key={p.id}>
                            <td className="py-2.5 font-semibold">
                              <span className="font-mono text-indigo-600 mr-1.5">{p.id}</span>
                              {p.label}
                              {p.isType2Warning && (
                                <span className="ml-2 text-[10px] px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 font-mono">
                                  Type II Error (N too small!)
                                </span>
                              )}
                            </td>
                            <td className="py-2.5 text-right font-mono">{p.beta.toFixed(3)}</td>
                            <td className="py-2.5 text-right font-mono text-slate-500">{p.se.toFixed(3)}</td>
                            <td className="py-2.5 text-right font-mono">{p.tStat.toFixed(3)}</td>
                            <td className="py-2.5 text-right font-mono">{p.pValue <= 0.001 ? "< 0.001" : p.pValue.toFixed(3)}</td>
                            <td className="py-2.5 text-right">
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                  p.supported
                                    ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                                    : "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300"
                                }`}
                              >
                                {p.supported
                                  ? tx({ vi: "Chấp nhận", en: "Supported", zh: "支持" })
                                  : tx({ vi: "Bác bỏ", en: "Rejected", zh: "未支持" })}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {track === "mixed" && simResult.qual && simResult.quan && (
                <div className="p-5 rounded-2xl bg-gradient-to-r from-purple-950 to-indigo-950 text-white border border-purple-800">
                  <div className="text-[11px] font-mono uppercase tracking-widest text-amber-300 font-bold mb-1">
                    {tx({ vi: "Tích hợp Siêu suy luận (Mixed Methods Meta-Inference)", en: "Mixed Methods Meta-Inference Synthesis", zh: "混合方法元推论整合（Meta-Inference）" })}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    {tx({
                      vi: `Kết hợp Định tính (n = ${qualSampleN}, κ = ${simResult.qual.cohenKappa}) và Định lượng (N = ${quanSampleN}, R² = ${(simResult.quan.r2Y * 100).toFixed(1)}%): Dữ liệu phỏng vấn lý giải sâu bối cảnh vì sao biến trung gian "${parsed.suggestedMediators[1]}" có thể chỉ đóng vai trò nền tảng (hygiene factor), trong khi "${parsed.suggestedMediators[0]}" và "${parsed.suggestedMediators[2]}" trực tiếp chuyển hóa "${parsed.factorX}" thành "${parsed.outcomeY}".`,
                      en: `Integrating QUAL (n = ${qualSampleN}, κ = ${simResult.qual.cohenKappa}) and QUAN (N = ${quanSampleN}, R² = ${(simResult.quan.r2Y * 100).toFixed(1)}%): Interviews illuminate why "${parsed.suggestedMediators[1]}" acts as a baseline hygiene factor while "${parsed.suggestedMediators[0]}" and "${parsed.suggestedMediators[2]}" actively convert "${parsed.factorX}" into "${parsed.outcomeY}".`,
                      zh: `整合定性（n = ${qualSampleN}，κ = ${simResult.qual.cohenKappa}）与定量（N = ${quanSampleN}，R² = ${(simResult.quan.r2Y * 100).toFixed(1)}%）：访谈资料揭示了为何“${parsed.suggestedMediators[1]}”仅起基础保健作用，而“${parsed.suggestedMediators[0]}”与“${parsed.suggestedMediators[2]}”真正将“${parsed.factorX}”转化为“${parsed.outcomeY}”。`,
                    })}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* ================================================================ */}
          {/* STEP 6: RIGOR SCORECARD, REVIEWER CRITIQUE & EXPORT              */}
          {/* ================================================================ */}
          {step === 6 && (
            <div className="space-y-5">
              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                      <Award size={26} />
                    </div>
                    <div>
                      <h2 className="font-serif text-xl font-bold">
                        {tx({ vi: "Báo cáo Thẩm định Phương pháp (Phản biện Giả lập)", en: "Simulated Peer-Review Methodology Report", zh: "模拟同行评审方法论评估报告" })}
                      </h2>
                      <p className="text-xs text-slate-500">
                        {parsed.factorX} → {parsed.outcomeY} ({parsed.population})
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-mono font-extrabold text-indigo-600 dark:text-indigo-400">
                      {simResult.rigorScore}/100
                    </div>
                    <div className="text-xs font-mono text-slate-500">Grade {simResult.grade}</div>
                  </div>
                </div>

                <div className="space-y-2.5">
                  {simResult.reviewerNotes.map((note, idx) => (
                    <div
                      key={idx}
                      className={`p-3.5 rounded-xl border text-xs flex items-start gap-2.5 ${
                        note.type === "strength"
                          ? "bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200"
                          : note.type === "warning"
                            ? "bg-amber-50/70 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200"
                            : "bg-rose-50/70 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200"
                      }`}
                    >
                      {note.type === "strength" ? (
                        <CheckCircle2 size={15} className="shrink-0 mt-0.5 text-emerald-600" />
                      ) : note.type === "warning" ? (
                        <AlertTriangle size={15} className="shrink-0 mt-0.5 text-amber-600" />
                      ) : (
                        <XCircle size={15} className="shrink-0 mt-0.5 text-rose-600" />
                      )}
                      <span>{pickTri(lang, note.text)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-indigo-950 text-white p-6 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-bold flex items-center gap-1.5">
                    <ClipboardCheck size={14} />
                    {tx({ vi: "Sẵn sàng xuất đề cương cá nhân", en: "Ready to Export Your Blueprint", zh: "可立即导出个人研究蓝图" })}
                  </div>
                  <h3 className="font-serif text-xl font-bold mt-1">
                    {tx({ vi: "Sao chép Đề cương Mô phỏng (Markdown)", en: "Copy Custom Research Blueprint (Markdown)", zh: "复制定制科研模拟蓝图（Markdown）" })}
                  </h3>
                  <p className="text-xs text-slate-300 mt-1">
                    {tx({
                      vi: "Chứa toàn bộ biến số X/Y của bạn, hướng đi đã chọn, câu hỏi nghiên cứu, thông số cỡ mẫu và kết quả kiểm định mô phỏng.",
                      en: "Includes your custom X/Y variables, selected track, generated RQ, sample specs, and simulated diagnostics.",
                      zh: "包含你的自定义 X/Y 变量、所选路径、生成的研究问题、抽样参数与模拟检验结果。",
                    })}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyBlueprint}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shrink-0 cursor-pointer transition"
                >
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  {copied
                    ? tx({ vi: "Đã sao chép!", en: "Copied!", zh: "已复制！" })
                    : tx({ vi: "Sao chép Blueprint", en: "Copy Blueprint", zh: "复制研究蓝图" })}
                </button>
              </div>
            </div>
          )}
        </main>

        {/* RIGHT LIVE TELEMETRY & CASCADING IMPACT SIDEBAR */}
        <aside className="lg:col-span-4 xl:col-span-3 min-h-0 lg:overflow-y-auto border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#080D19]/80 p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider font-bold text-indigo-600 dark:text-indigo-400">
              <Activity size={14} />
              <span>{tx({ vi: "Bảng Điều khiển Trực tiếp", en: "Live Telemetry", zh: "实时模拟遥测" })}</span>
            </div>
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              {track}
            </span>
          </div>

          {/* Active Study Card */}
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1.5 text-xs">
            <div className="text-[10px] font-mono uppercase text-slate-400">
              {tx({ vi: "Cấu hình Đề tài hiện tại", en: "Active Study Configuration", zh: "当前课题配置" })}
            </div>
            <div className="font-bold text-slate-900 dark:text-white leading-snug">
              {parsed.factorX} <span className="text-indigo-500">→</span> {parsed.outcomeY}
            </div>
            <div className="text-[11px] text-slate-500">{parsed.population}</div>
            <div className="pt-1.5 border-t border-slate-200/70 dark:border-slate-800 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
              {activeDesignTitle}
            </div>
          </div>

          {/* Live Rigor Progress */}
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <div className="flex justify-between text-xs font-bold mb-1.5">
              <span>{tx({ vi: "Điểm Chặt chẽ", en: "Rigor Score", zh: "严谨度评分" })}</span>
              <span className="font-mono">{simResult.rigorScore}/100 ({simResult.grade})</span>
            </div>
            <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  simResult.rigorScore >= 85
                    ? "bg-emerald-500"
                    : simResult.rigorScore >= 70
                      ? "bg-amber-500"
                      : "bg-rose-500"
                }`}
                style={{ width: `${simResult.rigorScore}%` }}
              />
            </div>
          </div>

          {/* Live Quantitative Snapshot */}
          {simResult.quan && (
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="text-[10px] font-mono uppercase text-indigo-500 font-bold">
                {tx({ vi: "Chỉ số Định lượng (Cập nhật tức thì)", en: "Quantitative Live Metrics", zh: "定量实时指标" })}
              </div>
              <div className="grid grid-cols-2 gap-2 font-mono text-[11px]">
                <div className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800">
                  <div className="text-[9px] text-slate-400">Sample N</div>
                  <div className={`font-bold ${quanSampleN < simResult.quan.minRequiredN ? "text-rose-600" : "text-emerald-600"}`}>
                    {quanSampleN} / {simResult.quan.minRequiredN}
                  </div>
                </div>
                <div className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800">
                  <div className="text-[9px] text-slate-400">AVE / HTMT</div>
                  <div className={`font-bold ${simResult.quan.ave >= 0.5 && simResult.quan.maxHtmt < 0.85 ? "text-emerald-600" : "text-rose-600"}`}>
                    {simResult.quan.ave} / {simResult.quan.maxHtmt}
                  </div>
                </div>
                <div className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800">
                  <div className="text-[9px] text-slate-400">Harman CMB</div>
                  <div className={`font-bold ${simResult.quan.harmanCmbPct < 50 ? "text-emerald-600" : "text-rose-600"}`}>
                    {simResult.quan.harmanCmbPct}%
                  </div>
                </div>
                <div className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800">
                  <div className="text-[9px] text-slate-400">R² / Dropout</div>
                  <div className="font-bold text-indigo-600 dark:text-indigo-400">
                    {(simResult.quan.r2Y * 100).toFixed(1)}% / {simResult.quan.estimatedDropoutPct}%
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Live Qualitative Snapshot */}
          {simResult.qual && (
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="text-[10px] font-mono uppercase text-purple-500 font-bold">
                {tx({ vi: "Chỉ số Định tính (Cập nhật tức thì)", en: "Qualitative Live Metrics", zh: "定性实时指标" })}
              </div>
              <div className="grid grid-cols-2 gap-2 font-mono text-[11px]">
                <div className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800">
                  <div className="text-[9px] text-slate-400">Interviews (n)</div>
                  <div className={`font-bold ${qualSampleN < 10 ? "text-rose-600" : "text-emerald-600"}`}>
                    n = {qualSampleN}
                  </div>
                </div>
                <div className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800">
                  <div className="text-[9px] text-slate-400">Cohen&apos;s κ</div>
                  <div className="font-bold text-purple-600 dark:text-purple-400">{simResult.qual.cohenKappa}</div>
                </div>
              </div>
            </div>
          )}

          {/* Live Cascading Warnings Feed */}
          <div className="space-y-2">
            <div className="text-[10px] font-mono uppercase text-slate-400 font-bold">
              {tx({ vi: `Cảnh báo hệ quả (${allLiveWarnings.length})`, en: `Cascading Alerts (${allLiveWarnings.length})`, zh: `因果预警 (${allLiveWarnings.length})` })}
            </div>
            {allLiveWarnings.length === 0 ? (
              <div className="p-3 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
                <CheckCircle2 size={14} className="shrink-0" />
                <span>
                  {tx({
                    vi: "Mọi tham số hiện tại đều đạt chuẩn phương pháp!",
                    en: "All current methodological parameters pass!",
                    zh: "当前所有方法论参数均已达标！",
                  })}
                </span>
              </div>
            ) : (
              allLiveWarnings.map((w, i) => (
                <div
                  key={i}
                  className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-[11px] text-rose-800 dark:text-rose-200 leading-relaxed flex items-start gap-1.5"
                >
                  <AlertTriangle size={13} className="shrink-0 mt-0.5 text-rose-600" />
                  <span>{pickTri(lang, w)}</span>
                </div>
              ))
            )}
          </div>

          {step !== 5 && (
            <button
              type="button"
              onClick={() => setStep(5)}
              className="w-full py-2.5 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition"
            >
              <RefreshCw size={13} />
              {tx({ vi: "Xem ngay Kết quả Mô phỏng (Bước 5)", en: "Jump to Simulation Results (Step 5)", zh: "立即查看模拟结果（第 5 步）" })}
            </button>
          )}
        </aside>
      </div>

      {/* Pinned Bottom Full-Width Action Bar */}
      <footer className="shrink-0 w-full border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#080D19]/95 px-4 sm:px-6 py-2.5 flex items-center justify-between">
        <button
          type="button"
          disabled={step === 1}
          onClick={() => setStep((s) => Math.max(1, s - 1))}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold disabled:opacity-40 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800"
        >
          <ArrowLeft size={14} />
          {tx({ vi: "Bước trước", en: "Previous", zh: "上一步" })}
        </button>

        <div className="text-xs font-mono text-slate-500 hidden sm:block">
          {stepLabels[step - 1].title} · {step}/6
        </div>

        <button
          type="button"
          disabled={step === 6}
          onClick={() => setStep((s) => Math.min(6, s + 1))}
          className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold disabled:opacity-40 cursor-pointer shadow-xs"
        >
          <Play size={13} className="fill-current" />
          {tx({ vi: "Bước tiếp theo", en: "Next Step", zh: "下一步" })}
          <ArrowRight size={14} />
        </button>
      </footer>
    </div>
  );
}

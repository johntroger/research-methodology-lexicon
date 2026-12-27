"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Play,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  BookOpen,
  Sliders,
  Filter,
  BarChart3,
  Lightbulb,
  Copy,
  Check,
  RotateCcw,
  Eye,
  Compass,
  Info,
  HelpCircle,
  Layers,
  Award,
} from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import { useLanguage } from "@/lib/i18n";
import {
  SIMULATION_STAGES,
  RQ_CHALLENGE_OPTIONS,
  GAP_INGREDIENTS,
  CONSTRUCTS,
  FOUNDATIONAL_THEORIES,
  HYPOTHESES,
  SCALE_ITEMS,
  ITEM_FLAW_QUIZZES,
  DATA_CLEANING_CASES,
  CONSTRUCT_ORDER,
  HTMT_MATRIX,
  FORNELL_LARCKER_MATRIX,
  REJECTED_H5_INSIGHTS,
  FINDING_TO_ACTIONS,
  pickTri,
  type ConstructId,
} from "@/lib/research-simulation-data";

export default function ResearchSimulationLab() {
  const { lang, tx, localizePath } = useLanguage();

  // Active stage (1..6) & visited stages
  const [stage, setStage] = useState<number>(1);
  const [completedStages, setCompletedStages] = useState<number[]>([]);

  // Stage 1 state: Ideation & RQ Challenge + Custom Topic Stress-Tester
  const [selectedGapIds, setSelectedGapIds] = useState<string[]>(["context"]);
  const [selectedRqId, setSelectedRqId] = useState<string | null>(null);
  const [customTopic, setCustomTopic] = useState<string>("");

  // Stage 2 state: Theory highlight & Hypothesis predictions
  const [activeTheoryId, setActiveTheoryId] = useState<string | null>("tam");
  const [selectedHypothesisId, setSelectedHypothesisId] = useState<string>("H3");
  const [predictions, setPredictions] = useState<Record<string, "support" | "reject">>({});

  // Stage 3 state: Scale Adaptation & Flaw Quiz
  const [activeConstruct, setActiveConstruct] = useState<ConstructId>("CNH");
  const [flawAnswers, setFlawAnswers] = useState<Record<string, string>>({});

  // Stage 4 state: Sample Size Calculator & Data Cleaning Game
  const [maxArrows, setMaxArrows] = useState<number>(3);
  const [expectedR2, setExpectedR2] = useState<number>(0.1);
  const [rejectRatePct, setRejectRatePct] = useState<number>(11);
  const [cleaningDecisions, setCleaningDecisions] = useState<Record<string, "keep" | "remove">>({});

  // Stage 5 state: PLS-SEM Interactive Lab
  const [semTab, setSemTab] = useState<"measurement" | "structural">("measurement");
  const [loadingThreshold, setLoadingThreshold] = useState<number>(0.708);
  const [dropTc3, setDropTc3] = useState<boolean>(false);
  const [dropTc2, setDropTc2] = useState<boolean>(false);
  const [matrixMode, setMatrixMode] = useState<"htmt" | "fl">("htmt");
  const [simCnhLevel, setSimCnhLevel] = useState<number>(3.5);
  const [includeDirectCheck, setIncludeDirectCheck] = useState<boolean>(false);
  const [activePathId, setActivePathId] = useState<string>("H5");

  // Stage 6 state: Rejected Hypothesis & Blueprint Export
  const [activeRejectedId, setActiveRejectedId] = useState<string>("hygiene");
  const [activeActionId, setActiveActionId] = useState<string>("act-thi");
  const [copiedBlueprint, setCopiedBlueprint] = useState<boolean>(false);

  const markStageDone = (stageId: number) => {
    setCompletedStages((prev) => (prev.includes(stageId) ? prev : [...prev, stageId]));
  };

  const goToStage = (next: number) => {
    markStageDone(stage);
    setStage(next);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Stage 1: Topic stress-tester metrics
  const topicCheck = useMemo(() => {
    const trimmed = customTopic.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const hasLength = words >= 6;
    const hasRelation = /ảnh hưởng|tác động|mối quan hệ|trung gian|impact|effect|relationship|mediat|影响|关系|中介/i.test(
      trimmed,
    );
    const hasContext = /tại|trên|ngành|thị trường|sinh viên|người tiêu dùng|in |on |among |consumer|student|平台|消费者|市场|企业/i.test(
      trimmed,
    );
    return { trimmed, words, hasLength, hasRelation, hasContext };
  }, [customTopic]);

  // Stage 4: Sample size calculation (Hair et al., 2017 power table approximation for 80% power, 5% alpha)
  const sampleCalc = useMemo(() => {
    const tenTimes = maxArrows * 10;
    const powerTable: Record<number, Record<number, number>> = {
      0.1: { 1: 90, 2: 110, 3: 103, 4: 113, 5: 122, 6: 130, 7: 137, 8: 144 },
      0.25: { 1: 45, 2: 52, 3: 59, 4: 65, 5: 70, 6: 75, 7: 80, 8: 84 },
      0.5: { 1: 30, 2: 33, 3: 38, 4: 42, 5: 45, 6: 48, 7: 51, 8: 54 },
    };
    const row = powerTable[expectedR2] || powerTable[0.1];
    const powerMin = row[maxArrows] || 103;
    const recommendedValid = Math.max(tenTimes, powerMin);
    const rawNeeded = Math.ceil(recommendedValid / (1 - rejectRatePct / 100));
    return { tenTimes, powerMin, recommendedValid, rawNeeded };
  }, [maxArrows, expectedR2, rejectRatePct]);

  // Stage 4: Cleaning score
  const cleaningStats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    for (const c of DATA_CLEANING_CASES) {
      const dec = cleaningDecisions[c.id];
      if (dec) {
        answered += 1;
        if ((dec === "keep" && c.shouldKeep) || (dec === "remove" && !c.shouldKeep)) {
          correct += 1;
        }
      }
    }
    return { answered, correct, total: DATA_CLEANING_CASES.length };
  }, [cleaningDecisions]);

  // Stage 5: Live TC construct metrics when toggling TC3 / TC2
  const tcSimMetrics = useMemo(() => {
    const tcItems = SCALE_ITEMS.filter((i) => i.construct === "TC").filter((i) => {
      if (dropTc3 && i.code === "TC3") return false;
      if (dropTc2 && i.code === "TC2") return false;
      return true;
    });
    const avgLoadSq =
      tcItems.reduce((sum, item) => sum + item.outerLoading * item.outerLoading, 0) / tcItems.length;
    const sumLoad = tcItems.reduce((sum, item) => sum + item.outerLoading, 0);
    const sumErr = tcItems.reduce((sum, item) => sum + (1 - item.outerLoading * item.outerLoading), 0);
    const cr = (sumLoad * sumLoad) / (sumLoad * sumLoad + sumErr);
    let alpha = 0.892;
    if (dropTc3 && !dropTc2) alpha = 0.898;
    else if (!dropTc3 && dropTc2) alpha = 0.908;
    else if (dropTc3 && dropTc2) alpha = 0.921;
    return {
      count: tcItems.length,
      ave: Number(avgLoadSq.toFixed(3)),
      cr: Number(cr.toFixed(3)),
      alpha,
      minLoading: Math.min(...tcItems.map((i) => i.outerLoading)),
    };
  }, [dropTc3, dropTc2]);

  // Stage 5: What-If sensitivity simulation based on standardized betas around sample means
  const whatIf = useMemo(() => {
    const baseCnh = 2.645;
    const deltaCnh = simCnhLevel - baseCnh;
    const predTph = Math.min(5, Math.max(1, 2.754 + 0.4 * deltaCnh));
    const predTc = Math.min(5, Math.max(1, 2.706 + 0.338 * deltaCnh));
    const predThi = Math.min(5, Math.max(1, 2.687 + 0.49 * deltaCnh));
    const viaTph = 0.119 * deltaCnh;
    const viaThi = 0.121 * deltaCnh;
    const viaTc = -0.006 * deltaCnh;
    const directExtra = includeDirectCheck ? 0.034 * deltaCnh : 0;
    const predYdm = Math.min(5, Math.max(1, 2.542 + viaTph + viaThi + viaTc + directExtra));
    return {
      deltaCnh,
      predTph,
      predTc,
      predThi,
      predYdm,
      viaTph,
      viaThi,
      viaTc,
    };
  }, [simCnhLevel, includeDirectCheck]);

  // Stage 2 vs Stage 5 prediction scorecard
  const predictionScore = useMemo(() => {
    const keys = Object.keys(predictions);
    let hits = 0;
    for (const hId of keys) {
      const h = HYPOTHESES.find((item) => item.id === hId);
      if (!h) continue;
      if ((predictions[hId] === "support" && h.supported) || (predictions[hId] === "reject" && !h.supported)) {
        hits += 1;
      }
    }
    return { total: keys.length, hits };
  }, [predictions]);

  const currentStageMeta = SIMULATION_STAGES[stage - 1];
  const progressPct = Math.round((Math.max(completedStages.length, stage - 1) / SIMULATION_STAGES.length) * 100);

  const constructCode = (id: ConstructId) => {
    const c = CONSTRUCTS.find((x) => x.id === id);
    return c ? pickTri(lang, c.code) : id;
  };

  const constructName = (id: ConstructId) => {
    const c = CONSTRUCTS.find((x) => x.id === id);
    return c ? pickTri(lang, c.name) : id;
  };

  const handleCopyBlueprint = async () => {
    const titleLine = customTopic.trim()
      ? customTopic.trim()
      : tx({
          vi: "Nghiên cứu minh họa: Cá nhân hóa nhận thức → Tính phù hợp / Sự tin cậy / Tính hữu ích → Ý định mua hàng TMĐT",
          en: "Worked Example: Perceived Personalization → Relevance / Trust / Usefulness → E-commerce Purchase Intention",
          zh: "示例课题：感知个性化 → 感知相关性 / 信任 / 感知有用性 → 电商购买意愿",
        });

    const md = [
      `# ${tx({ vi: "Bản đồ Thực hành Nghiên cứu Khoa học (6 Bước)", en: "6-Step Empirical Research Blueprint", zh: "实证科研 6 步实践蓝图" })}`,
      `- **${tx({ vi: "Đề tài", en: "Topic", zh: "研究题目" })}**: ${titleLine}`,
      `- **${tx({ vi: "Bước 1 — Khoảng trống & Câu hỏi", en: "Step 1 — Gap & RQs", zh: "第 1 步 — 研究空白与问题" })}**: ${tx({
        vi: "Xác định bối cảnh, nghịch lý lý thuyết và câu hỏi nghiên cứu có cơ chế trung gian.",
        en: "Define practical context, theoretical paradox, and mechanism-driven research questions.",
        zh: "明确现实背景、理论悖论及包含中介机制的研究问题。",
      })}`,
      `- **${tx({ vi: "Bước 2 — Lý thuyết nền", en: "Step 2 — Theories", zh: "第 2 步 — 基础理论" })}**: TRA, TPB, TAM, Commitment-Trust Theory`,
      `- **${tx({ vi: "Bước 3 — Thang đo & Định tính", en: "Step 3 — Scales & Qualitative", zh: "第 3 步 — 定性与量表" })}**: ${tx({
        vi: "Kế thừa thang đo quốc tế, phỏng vấn chuyên gia & nhóm người dùng, Likert 5 mức.",
        en: "Adapt validated scales, run expert & focus-group reviews, 5-point Likert.",
        zh: "继承国际成熟量表，开展专家与用户访谈，采用 5 点 Likert 量表。",
      })}`,
      `- **${tx({ vi: "Bước 4 — Cỡ mẫu & Lọc dữ liệu", en: "Step 4 — Sampling & Cleaning", zh: "第 4 步 — 抽样与清洗" })}**: ${tx({
        vi: `Cỡ mẫu tối thiểu đề xuất = ${sampleCalc.recommendedValid} hợp lệ (cần thu ~${sampleCalc.rawNeeded} phiếu với tỷ lệ loại ${rejectRatePct}%).`,
        en: `Recommended valid sample = ${sampleCalc.recommendedValid} (collect ~${sampleCalc.rawNeeded} raw responses at ${rejectRatePct}% rejection rate).`,
        zh: `建议有效样本量 = ${sampleCalc.recommendedValid}（按 ${rejectRatePct}% 剔除率需回收约 ${sampleCalc.rawNeeded} 份）。`,
      })}`,
      `- **${tx({ vi: "Bước 5 — Kiểm định PLS-SEM", en: "Step 5 — PLS-SEM Evaluation", zh: "第 5 步 — PLS-SEM 检验" })}**: Outer Loading ≥ 0.708, α & CR ≥ 0.70, AVE ≥ 0.50, HTMT < 0.85, VIF < 3.0, SRMR < 0.08, Bootstrap 2,000+`,
      `- **${tx({ vi: "Bước 6 — Thảo luận & Hàm ý", en: "Step 6 — Discussion & Implications", zh: "第 6 步 — 讨论与管理启示" })}**: ${tx({
        vi: "Báo cáo trung thực cả giả thuyết bị bác bỏ, chuyển hóa hệ số β thành KPI thực tiễn.",
        en: "Report both supported and rejected hypotheses transparently; translate betas into actionable KPIs.",
        zh: "透明报告支持与未支持的假设，并将路径系数转化为可落地的管理 KPI。",
      })}`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(md);
      setCopiedBlueprint(true);
      setTimeout(() => setCopiedBlueprint(false), 2200);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#050811] text-slate-900 dark:text-slate-100">
      <SiteHeader />

      {/* Top Hero Banner */}
      <section className="border-b border-slate-200 dark:border-slate-800/80 bg-gradient-to-br from-white via-rose-50/40 to-indigo-50/40 dark:from-[#070B14] dark:via-[#0B1020] dark:to-[#0A0F1D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100/80 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800/70 text-rose-700 dark:text-rose-300 text-xs font-bold mb-3">
                <Play size={13} className="fill-current" />
                <span>
                  {tx({
                    vi: "PHÒNG MÔ PHỎNG TƯƠNG TÁC CHO NGƯỜI MỚI NGHIÊN CỨU",
                    en: "INTERACTIVE RESEARCH SIMULATOR FOR FIRST-TIME RESEARCHERS",
                    zh: "面向科研新手的交互式全流程模拟实验室",
                  })}
                </span>
              </div>
              <h1 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
                {tx({
                  vi: "Mô phỏng Quy trình Nghiên cứu Khoa học Từ A đến Z",
                  en: "Interactive End-to-End Scientific Research Simulator",
                  zh: "从零到一：交互式实证科学研究全流程模拟",
                })}
              </h1>
              <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {tx({
                  vi: "Thay vì đọc giáo trình dài hàng trăm trang, hãy tự tay trải nghiệm từng quyết định trong 6 bước làm nghiên cứu thực nghiệm — từ chọn câu hỏi, dựng mô hình, lọc phiếu khảo sát đến chạy kiểm định PLS-SEM trên một ví dụ thực tế đã ẩn danh hoàn toàn.",
                  en: "Instead of reading static textbooks, practice every decision across 6 stages of an empirical research study — from framing questions and building models to cleaning survey data and running PLS-SEM on a fully anonymized real-world worked example.",
                  zh: "告别枯燥的静态教材，亲手在 6 大实证科研环节中做出关键决策——从凝练研究问题、搭建理论模型、清洗问卷数据到运行 PLS-SEM 检验（基于完全匿名化的真实电商实证案例）。",
                })}
              </p>
            </div>

            {/* Live Progress Card */}
            <div className="shrink-0 w-full lg:w-80 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 p-4 shadow-sm">
              <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                <span>
                  {tx({
                    vi: "Tiến độ mô phỏng",
                    en: "Simulation Progress",
                    zh: "模拟进度",
                  })}
                </span>
                <span className="font-mono text-rose-600 dark:text-rose-400">
                  {stage}/6 ({progressPct}%)
                </span>
              </div>
              <div className="mt-2 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-rose-500 via-indigo-500 to-emerald-500 transition-all duration-300"
                  style={{ width: `${Math.max(16, progressPct)}%` }}
                />
              </div>
              <div className="mt-3 flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/70 rounded-xl p-2.5 border border-slate-200/70 dark:border-slate-700/60">
                <Info size={14} className="text-blue-500 shrink-0 mt-0.5" />
                <span>
                  {tx({
                    vi: "Ví dụ minh họa: Nghiên cứu ẩn danh (N = 318) về Cá nhân hóa nhận thức & Ý định mua hàng TMĐT. Bạn có thể tương tác tự do ở bất kỳ bước nào.",
                    en: "Illustrative case: Anonymized empirical study (N = 318) on Perceived Personalization & E-commerce Purchase Intention. Jump freely to any step.",
                    zh: "示例案例：已完全匿名化的电商感知个性化与购买意愿实证研究（N = 318）。您可自由跳转至任意步骤交互体验。",
                  })}
                </span>
              </div>
            </div>
          </div>

          {/* 6-Step Interactive Stepper */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {SIMULATION_STAGES.map((item) => {
              const isCurrent = item.id === stage;
              const isDone = completedStages.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goToStage(item.id)}
                  className={`text-left px-3 py-2.5 rounded-xl border transition-all cursor-pointer ${
                    isCurrent
                      ? "bg-slate-900 dark:bg-white text-white dark:text-slate-950 border-slate-900 dark:border-white shadow-md"
                      : isDone
                        ? "bg-emerald-50/80 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 border-emerald-200 dark:border-emerald-800/70 hover:border-emerald-400"
                        : "bg-white dark:bg-slate-900/70 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[11px] font-bold truncate">
                      {pickTri(lang, item.shortTitle)}
                    </span>
                    {isDone && !isCurrent && (
                      <CheckCircle2 size={13} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                    )}
                  </div>
                  <div
                    className={`text-[10px] font-mono mt-0.5 ${
                      isCurrent
                        ? "text-slate-300 dark:text-slate-600"
                        : "text-slate-400 dark:text-slate-500"
                    }`}
                  >
                    {pickTri(lang, item.durationHint)}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Interactive Workspace */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stage Header Strip */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-6 border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-rose-600 dark:text-rose-400 font-bold">
              {pickTri(lang, currentStageMeta.durationHint)} · {pickTri(lang, currentStageMeta.outputLabel)}
            </div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">
              {pickTri(lang, currentStageMeta.title)}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              {pickTri(lang, currentStageMeta.subtitle)}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              disabled={stage === 1}
              onClick={() => goToStage(Math.max(1, stage - 1))}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <ArrowLeft size={14} />
              {tx({ vi: "Bước trước", en: "Previous", zh: "上一步" })}
            </button>
            <button
              type="button"
              disabled={stage === 6}
              onClick={() => goToStage(Math.min(6, stage + 1))}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold disabled:opacity-40 cursor-pointer shadow-xs"
            >
              {tx({ vi: "Bước tiếp theo", en: "Next Step", zh: "下一步" })}
              <ArrowRight size={14} />
            </button>
          </div>
        </div>

        {/* ================================================================ */}
        {/* STAGE 1: IDEATION, GAP & RESEARCH QUESTION                       */}
        {/* ================================================================ */}
        {stage === 1 && (
          <div className="space-y-6">
            {/* 1A: Interactive Gap Anatomy */}
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6">
              <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
                <div className="flex items-center gap-2">
                  <Sparkles size={18} className="text-rose-500" />
                  <h3 className="font-bold text-base">
                    {tx({
                      vi: "1A. Giải phẫu 'Lý do chọn đề tài' — Bấm chọn từng mảnh ghép",
                      en: "1A. Anatomy of a Research Rationale — Toggle Each Ingredient",
                      zh: "1A. 解剖“选题依据”——点击拼装三大核心要素",
                    })}
                  </h3>
                </div>
                <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  {selectedGapIds.length}/3 {tx({ vi: "mảnh ghép", en: "active", zh: "已激活" })}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {GAP_INGREDIENTS.map((ing) => {
                  const active = selectedGapIds.includes(ing.id);
                  return (
                    <button
                      key={ing.id}
                      type="button"
                      onClick={() =>
                        setSelectedGapIds((prev) =>
                          prev.includes(ing.id) ? prev.filter((x) => x !== ing.id) : [...prev, ing.id],
                        )
                      }
                      className={`text-left p-4 rounded-xl border transition cursor-pointer ${
                        active
                          ? "bg-rose-50/70 dark:bg-rose-950/30 border-rose-300 dark:border-rose-800 ring-1 ring-rose-300/60"
                          : "bg-slate-50/60 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800 hover:border-slate-400"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-mono uppercase font-bold text-rose-600 dark:text-rose-400">
                          {pickTri(lang, ing.label)}
                        </span>
                        <span
                          className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                            active
                              ? "bg-rose-600 text-white"
                              : "bg-slate-200 dark:bg-slate-800 text-slate-500"
                          }`}
                        >
                          {active ? "✓" : "+"}
                        </span>
                      </div>
                      <div className="font-bold text-sm mt-1.5 text-slate-900 dark:text-white">
                        {pickTri(lang, ing.role)}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                        {pickTri(lang, ing.detail)}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Synthesized Research Problem Preview */}
              <div className="mt-4 p-4 rounded-xl bg-slate-900 dark:bg-slate-950 text-slate-100 border border-slate-800">
                <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 mb-1">
                  {tx({
                    vi: "Đầu ra Đề xuất (tự động tổng hợp theo mảnh ghép bạn chọn)",
                    en: "Synthesized Problem Statement (updates live)",
                    zh: "自动合成的研究问题陈述（随选择实时更新）",
                  })}
                </div>
                {selectedGapIds.length === 3 ? (
                  <p className="text-sm leading-relaxed text-slate-100">
                    {tx({
                      vi: "Đủ cả 3 trụ cột! Trong bối cảnh TMĐT đô thị cạnh tranh mạnh, cá nhân hóa vừa tạo giá trị vừa kích hoạt nghịch lý sự riêng tư — vì vậy cần kiểm định đồng thời 3 cơ chế trung gian (Tính phù hợp, Sự tin cậy, Tính hữu ích) để giải thích đầy đủ Ý định mua hàng.",
                      en: "All 3 pillars locked in! Amid fierce urban e-commerce competition, personalization triggers a privacy paradox — requiring simultaneous testing of Relevance, Trust, and Usefulness to explain Purchase Intention.",
                      zh: "三大支柱齐全！在竞争激烈的城市电商环境中，个性化既创造价值又触发隐私悖论，因此必须同步检验感知相关性、信任与感知有用性三大中介机制以解释购买意愿。",
                    })}
                  </p>
                ) : (
                  <p className="text-xs text-amber-300">
                    {tx({
                      vi: "Hãy bật đủ cả 3 mảnh ghép (Bối cảnh + Nghịch lý + Khoảng trống) để thấy cách một bài nghiên cứu thuyết phục hội đồng duyệt đề cương.",
                      en: "Activate all 3 ingredients (Context + Paradox + Gap) to see how a strong proposal convinces reviewers.",
                      zh: "请同时激活全部 3 项要素（背景 + 悖论 + 空白），查看完整且具说服力的选题论证。",
                    })}
                  </p>
                )}
              </div>
            </div>

            {/* 1B: Interactive RQ Selection Challenge */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6">
                <div className="flex items-center gap-2 mb-3">
                  <HelpCircle size={18} className="text-indigo-500" />
                  <h3 className="font-bold text-base">
                    {tx({
                      vi: "1B. Thử thách: Chọn Câu hỏi Nghiên cứu chuẩn nhất",
                      en: "1B. Decision Challenge: Pick the Strongest Research Question",
                      zh: "1B. 实战挑战：选出最严谨的研究问题（RQ）",
                    })}
                  </h3>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                  {tx({
                    vi: "Cùng một chủ đề TMĐT, nhưng cách đặt câu hỏi sẽ quyết định toàn bộ chất lượng đề tài. Hãy chọn 1 trong 3 phương án:",
                    en: "Same e-commerce topic, very different scholarly rigor. Click one of the three candidates:",
                    zh: "同样的电商主题，提问方式决定了研究的学术高度。请从以下 3 个选项中选择最佳一项：",
                  })}
                </p>

                <div className="space-y-3">
                  {RQ_CHALLENGE_OPTIONS.map((opt) => {
                    const isPicked = selectedRqId === opt.id;
                    const badgeStyle =
                      opt.verdict === "strong"
                        ? "border-emerald-400 bg-emerald-50/70 dark:bg-emerald-950/30"
                        : opt.verdict === "medium"
                          ? "border-amber-400 bg-amber-50/70 dark:bg-amber-950/30"
                          : "border-rose-400 bg-rose-50/70 dark:bg-rose-950/30";

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSelectedRqId(opt.id)}
                        className={`w-full text-left p-3.5 rounded-xl border transition cursor-pointer ${
                          isPicked
                            ? badgeStyle
                            : "border-slate-200 dark:border-slate-800 hover:border-indigo-400 bg-slate-50/50 dark:bg-slate-950/40"
                        }`}
                      >
                        <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                          {pickTri(lang, opt.text)}
                        </div>
                        {isPicked && (
                          <div className="mt-2.5 pt-2.5 border-t border-slate-200/70 dark:border-slate-700/70 text-xs leading-relaxed text-slate-700 dark:text-slate-300 flex items-start gap-2">
                            {opt.verdict === "strong" ? (
                              <CheckCircle2 size={15} className="text-emerald-600 shrink-0 mt-0.5" />
                            ) : opt.verdict === "medium" ? (
                              <AlertTriangle size={15} className="text-amber-600 shrink-0 mt-0.5" />
                            ) : (
                              <XCircle size={15} className="text-rose-600 shrink-0 mt-0.5" />
                            )}
                            <span>{pickTri(lang, opt.feedback)}</span>
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 1C: Test Your Own Topic */}
              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Compass size={18} className="text-emerald-500" />
                    <h3 className="font-bold text-base">
                      {tx({
                        vi: "1C. Thử nhập Tên Đề tài của Riêng Bạn",
                        en: "1C. Stress-Test Your Own Research Topic",
                        zh: "1C. 实时检测你自己的研究题目",
                      })}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                    {tx({
                      vi: "Nhập nháp tên đề tài bạn đang ấp ủ (sẽ được lưu vào Bản đồ Nghiên cứu ở Bước 6):",
                      en: "Draft a working title (saved into your personal Research Blueprint in Step 6):",
                      zh: "输入你计划研究的暂定题目（将自动同步至第 6 步的个人研究蓝图）：",
                    })}
                  </p>
                  <textarea
                    rows={3}
                    value={customTopic}
                    onChange={(e) => setCustomTopic(e.target.value)}
                    placeholder={tx({
                      vi: "VD: Ảnh hưởng của livestream thương mại điện tử đến ý định mua ngẫu hứng của sinh viên tại TP. Hồ Chí Minh thông qua vai trò trung gian của niềm tin...",
                      en: "e.g., Impact of live-commerce interactivity on Gen Z impulse buying intention through trust and perceived enjoyment...",
                      zh: "例如：直播电商互动性通过信任与感知愉悦中介作用对 Z 世代冲动购买意愿的影响研究……",
                    })}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
                  />

                  <div className="mt-4 space-y-2">
                    {[
                      {
                        ok: topicCheck.hasLength,
                        label: tx({
                          vi: "Đủ độ cụ thể (≥ 6 từ, không quá chung chung)",
                          en: "Sufficient specificity (≥ 6 words)",
                          zh: "表述足够具体（≥ 6 个词/短语）",
                        }),
                      },
                      {
                        ok: topicCheck.hasRelation,
                        label: tx({
                          vi: "Có động từ/từ khóa quan hệ (ảnh hưởng, tác động, trung gian...)",
                          en: "Contains causal/relational framing (impact, effect, mediating...)",
                          zh: "包含因果或关系动词（影响、关系、中介等）",
                        }),
                      },
                      {
                        ok: topicCheck.hasContext,
                        label: tx({
                          vi: "Xác định rõ đối tượng hoặc bối cảnh khảo sát",
                          en: "Specifies target population or empirical context",
                          zh: "明确界定了研究对象或实证情境",
                        }),
                      },
                    ].map((rule, idx) => (
                      <div
                        key={idx}
                        className={`flex items-center gap-2 text-xs px-3 py-2 rounded-lg border ${
                          rule.ok
                            ? "bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300"
                            : "bg-slate-50 dark:bg-slate-950/50 border-slate-200 dark:border-slate-800 text-slate-500"
                        }`}
                      >
                        {rule.ok ? (
                          <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                        ) : (
                          <span className="w-3.5 h-3.5 rounded-full border border-slate-300 dark:border-slate-700 shrink-0" />
                        )}
                        <span>{rule.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
                  <span>
                    {tx({
                      vi: "Muốn tìm khoảng trống từ 250M+ bài báo?",
                      en: "Want to search 250M+ papers for gaps?",
                      zh: "想在 2.5 亿+ 文献中挖掘空白？",
                    })}
                  </span>
                  <Link
                    href={localizePath("/marketing-lab/pcc")}
                    className="font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    {tx({ vi: "Mở PCC Lab →", en: "Open PCC Lab →", zh: "前往 PCC 实训 →" })}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* STAGE 2: THEORY MAPPER & CONCEPTUAL MODEL BUILDER                */}
        {/* ================================================================ */}
        {stage === 2 && (
          <div className="space-y-6">
            {/* Interactive Theory Selector */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {FOUNDATIONAL_THEORIES.map((th) => {
                const isActive = activeTheoryId === th.id;
                return (
                  <button
                    key={th.id}
                    type="button"
                    onClick={() => setActiveTheoryId(isActive ? null : th.id)}
                    className={`text-left p-4 rounded-2xl border transition cursor-pointer ${
                      isActive
                        ? "bg-indigo-600 text-white border-indigo-600 shadow-md"
                        : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-indigo-400"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-xs font-mono font-bold px-2 py-0.5 rounded-md ${
                          isActive
                            ? "bg-white/20 text-white"
                            : "bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300"
                        }`}
                      >
                        {th.acronym}
                      </span>
                      <span
                        className={`text-[11px] ${
                          isActive ? "text-indigo-100" : "text-slate-400"
                        }`}
                      >
                        {th.citation}
                      </span>
                    </div>
                    <div className="font-bold text-sm mt-2">{pickTri(lang, th.name)}</div>
                    <p
                      className={`text-xs mt-1.5 leading-relaxed ${
                        isActive ? "text-indigo-100" : "text-slate-600 dark:text-slate-400"
                      }`}
                    >
                      {pickTri(lang, th.roleInModel)}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Interactive SVG Conceptual Model + Prediction Lab */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5">
                <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
                  <h3 className="font-bold text-sm flex items-center gap-2">
                    <Layers size={16} className="text-indigo-500" />
                    {tx({
                      vi: "Sơ đồ Mô hình Đề xuất (Bấm vào mũi tên H1–H6 để xem lập luận)",
                      en: "Interactive Conceptual Model (Click any H1–H6 arrow to inspect rationale)",
                      zh: "交互式概念模型（点击任意 H1–H6 箭头查看理论依据）",
                    })}
                  </h3>
                  {activeTheoryId && (
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                      {tx({ vi: "Đang chiếu sáng:", en: "Highlighting:", zh: "当前高亮：" })}{" "}
                      {FOUNDATIONAL_THEORIES.find((t) => t.id === activeTheoryId)?.acronym}
                    </span>
                  )}
                </div>

                {/* Interactive SVG Conceptual Diagram */}
                <div className="w-full overflow-x-auto">
                  <svg viewBox="0 0 680 310" className="w-full min-w-[520px] h-auto select-none">
                    <defs>
                      <marker id="arrow-idle" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8" />
                      </marker>
                      <marker id="arrow-active" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M 0 1 L 10 5 L 0 9 z" fill="#4f46e5" />
                      </marker>
                    </defs>

                    {/* Mediator group dashed frame */}
                    <rect
                      x="255"
                      y="18"
                      width="170"
                      height="274"
                      rx="14"
                      fill="none"
                      stroke="#cbd5e1"
                      strokeDasharray="6 4"
                      strokeWidth="1.5"
                    />
                    <text x="340" y="13" textAnchor="middle" className="fill-slate-400 text-[10px] font-mono">
                      {tx({ vi: "Biến trung gian (H7a, H7b, H7c)", en: "Parallel Mediators (H7a–H7c)", zh: "并行中介变量 (H7a–H7c)" })}
                    </text>

                    {/* Arrows H1..H6 */}
                    {[
                      { id: "H1", x1: 165, y1: 138, x2: 270, y2: 65, lx: 210, ly: 86 },
                      { id: "H2", x1: 165, y1: 155, x2: 270, y2: 155, lx: 218, ly: 146 },
                      { id: "H3", x1: 165, y1: 172, x2: 270, y2: 245, lx: 210, ly: 224 },
                      { id: "H4", x1: 410, y1: 65, x2: 515, y2: 138, lx: 472, ly: 86 },
                      { id: "H5", x1: 410, y1: 155, x2: 515, y2: 155, lx: 462, ly: 146 },
                      { id: "H6", x1: 410, y1: 245, x2: 515, y2: 172, lx: 472, ly: 224 },
                    ].map((edge) => {
                      const theoryObj = FOUNDATIONAL_THEORIES.find((t) => t.id === activeTheoryId);
                      const inTheory = theoryObj ? theoryObj.linkedHypotheses.includes(edge.id) : false;
                      const isSel = selectedHypothesisId === edge.id;
                      return (
                        <g
                          key={edge.id}
                          onClick={() => setSelectedHypothesisId(edge.id)}
                          className="cursor-pointer"
                        >
                          <line
                            x1={edge.x1}
                            y1={edge.y1}
                            x2={edge.x2}
                            y2={edge.y2}
                            stroke={isSel || inTheory ? "#4f46e5" : "#94a3b8"}
                            strokeWidth={isSel ? 3.2 : inTheory ? 2.4 : 1.6}
                            markerEnd={isSel || inTheory ? "url(#arrow-active)" : "url(#arrow-idle)"}
                          />
                          <rect
                            x={edge.lx - 18}
                            y={edge.ly - 10}
                            width="36"
                            height="18"
                            rx="9"
                            className={
                              isSel
                                ? "fill-indigo-600"
                                : inTheory
                                  ? "fill-indigo-100 dark:fill-indigo-950"
                                  : "fill-slate-100 dark:fill-slate-800"
                            }
                          />
                          <text
                            x={edge.lx}
                            y={edge.ly + 2}
                            textAnchor="middle"
                            className={`text-[10px] font-mono font-bold ${
                              isSel
                                ? "fill-white"
                                : inTheory
                                  ? "fill-indigo-700 dark:fill-indigo-300"
                                  : "fill-slate-600 dark:fill-slate-300"
                            }`}
                          >
                            {edge.id} (+)
                          </text>
                        </g>
                      );
                    })}

                    {/* Construct Nodes */}
                    {(
                      [
                        { id: "CNH" as ConstructId, x: 20, y: 125, w: 145, h: 60 },
                        { id: "TPH" as ConstructId, x: 270, y: 35, w: 140, h: 60 },
                        { id: "TC" as ConstructId, x: 270, y: 125, w: 140, h: 60 },
                        { id: "THI" as ConstructId, x: 270, y: 215, w: 140, h: 60 },
                        { id: "YDM" as ConstructId, x: 515, y: 125, w: 145, h: 60 },
                      ] as const
                    ).map((node) => {
                      const theoryObj = FOUNDATIONAL_THEORIES.find((t) => t.id === activeTheoryId);
                      const highlighted = theoryObj ? theoryObj.linkedConstructs.includes(node.id) : true;
                      return (
                        <g key={node.id}>
                          <rect
                            x={node.x}
                            y={node.y}
                            width={node.w}
                            height={node.h}
                            rx="12"
                            className={
                              highlighted
                                ? "fill-white dark:fill-slate-800 stroke-indigo-500"
                                : "fill-slate-50 dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700 opacity-60"
                            }
                            strokeWidth={highlighted ? 2 : 1.2}
                          />
                          <text
                            x={node.x + node.w / 2}
                            y={node.y + 24}
                            textAnchor="middle"
                            className="fill-indigo-600 dark:fill-indigo-400 text-[11px] font-mono font-bold"
                          >
                            {constructCode(node.id)}
                          </text>
                          <text
                            x={node.x + node.w / 2}
                            y={node.y + 42}
                            textAnchor="middle"
                            className="fill-slate-800 dark:fill-slate-100 text-[11px] font-semibold"
                          >
                            {constructName(node.id)}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                {/* Selected Hypothesis Rationale */}
                {(() => {
                  const h = HYPOTHESES.find((x) => x.id === selectedHypothesisId) || HYPOTHESES[0];
                  return (
                    <div className="mt-3 p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-200/80 dark:border-indigo-800/60">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-mono font-bold text-indigo-700 dark:text-indigo-300">
                          {h.id}: {pickTri(lang, h.pathLabel)}
                        </span>
                        <span className="text-[11px] text-slate-500">
                          {h.type === "direct"
                            ? tx({ vi: "Tác động trực tiếp", en: "Direct Path", zh: "直接路径" })
                            : tx({ vi: "Tác động trung gian", en: "Mediation Path", zh: "中介路径" })}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white mt-1">
                        {pickTri(lang, h.statement)}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                        {pickTri(lang, h.rationale)}
                      </p>
                    </div>
                  );
                })()}
              </div>

              {/* Predict Before Seeing Data */}
              <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="font-bold text-sm">
                    {tx({
                      vi: "Dự đoán của Bạn trước khi chạy Dữ liệu",
                      en: "Your Predictions Before Seeing Data",
                      zh: "在查看数据前做出你的直觉预测",
                    })}
                  </h3>
                  <span className="text-[11px] font-mono text-slate-500">
                    {Object.keys(predictions).length}/9
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                  {tx({
                    vi: "Thử đoán xem trong thực tế khảo sát 318 người tiêu dùng, giả thuyết nào sẽ ĐƯỢC CHẤP NHẬN và giả thuyết nào BỊ BÁC BỎ? Kết quả sẽ đối chiếu ở Bước 5!",
                    en: "Guess which hypotheses will be SUPPORTED or REJECTED in the N = 318 dataset. We will score your intuition in Step 5!",
                    zh: "猜一猜在 N = 318 的真实数据中，哪些假设会被支持、哪些会被拒绝？第 5 步将为你揭晓得分！",
                  })}
                </p>

                <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
                  {HYPOTHESES.map((h) => {
                    const pick = predictions[h.id];
                    return (
                      <div
                        key={h.id}
                        onClick={() => setSelectedHypothesisId(h.id)}
                        className={`p-2.5 rounded-xl border flex items-center justify-between gap-2 cursor-pointer transition ${
                          selectedHypothesisId === h.id
                            ? "border-indigo-400 bg-indigo-50/40 dark:bg-indigo-950/30"
                            : "border-slate-200 dark:border-slate-800 hover:border-slate-300"
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-mono font-bold text-slate-800 dark:text-slate-100">
                            {h.id} · {pickTri(lang, h.pathLabel)}
                          </div>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setPredictions((p) => ({ ...p, [h.id]: "support" }));
                            }}
                            className={`px-2 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition ${
                              pick === "support"
                                ? "bg-emerald-600 text-white"
                                : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-emerald-100"
                            }`}
                          >
                            {tx({ vi: "Chấp nhận", en: "Support", zh: "支持" })}
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setPredictions((p) => ({ ...p, [h.id]: "reject" }));
                            }}
                            className={`px-2 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition ${
                              pick === "reject"
                                ? "bg-rose-600 text-white"
                                : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-rose-100"
                            }`}
                          >
                            {tx({ vi: "Bác bỏ", en: "Reject", zh: "拒绝" })}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* STAGE 3: QUALITATIVE & SCALE ADAPTATION STUDIO                   */}
        {/* ================================================================ */}
        {stage === 3 && (
          <div className="space-y-6">
            {/* 3A: Scale Adaptation Studio */}
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div>
                  <h3 className="font-bold text-base flex items-center gap-2">
                    <BookOpen size={18} className="text-blue-500" />
                    {tx({
                      vi: "3A. Xưởng Hiệu chỉnh Thang đo (Gốc tiếng Anh → Hiệu chỉnh thực tế)",
                      en: "3A. Scale Adaptation Studio (Original Item → Context-Adapted Item)",
                      zh: "3A. 量表本土化修订工坊（英文原题 → 情境修订题项）",
                    })}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {tx({
                      vi: "Ví dụ minh họa đã phỏng vấn 5 chuyên gia (6–15 năm kinh nghiệm) + 1 nhóm 8 người tiêu dùng để hiệu chỉnh 21 biến quan sát.",
                      en: "In the worked example, 5 domain experts (6–15 yrs exp.) and an 8-consumer focus group refined 21 observed items.",
                      zh: "示例研究通过 5 位领域专家（6–15 年经验）深度访谈与 8 人消费者焦点小组，完成了 21 个题项的修订。",
                    })}
                  </p>
                </div>

                {/* Construct Tabs */}
                <div className="flex flex-wrap gap-1.5">
                  {CONSTRUCTS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setActiveConstruct(c.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition ${
                        activeConstruct === c.id
                          ? "bg-blue-600 text-white"
                          : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                      }`}
                    >
                      {pickTri(lang, c.code)} ({c.itemsCount})
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                {SCALE_ITEMS.filter((item) => item.construct === activeConstruct).map((item) => (
                  <div
                    key={item.code}
                    className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40"
                  >
                    <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
                      <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
                        {item.code}
                      </span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400">
                        {tx({ vi: "Nguồn kế thừa:", en: "Adapted from:", zh: "继承来源：" })} {item.source}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
                        <div className="text-[10px] font-mono uppercase text-slate-400 mb-1">
                          {tx({ vi: "Thang đo gốc (EN)", en: "Original Scale Item", zh: "原始英文题项" })}
                        </div>
                        <p className="italic text-slate-600 dark:text-slate-300">{item.originalEn}</p>
                      </div>
                      <div className="p-3 rounded-lg bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200/70 dark:border-emerald-800/50">
                        <div className="text-[10px] font-mono uppercase text-emerald-600 dark:text-emerald-400 mb-1">
                          {tx({ vi: "Bản hiệu chỉnh chính thức", en: "Adapted Final Item", zh: "修订后正式题项" })}
                        </div>
                        <p className="font-medium text-slate-900 dark:text-slate-100">
                          {pickTri(lang, item.adapted)}
                        </p>
                      </div>
                    </div>
                    <div className="mt-2.5 text-xs text-slate-600 dark:text-slate-400 flex items-start gap-1.5">
                      <Lightbulb size={13} className="text-amber-500 shrink-0 mt-0.5" />
                      <span>
                        <strong>{tx({ vi: "Lý do sửa:", en: "Why edited:", zh: "修订原因：" })}</strong>{" "}
                        {pickTri(lang, item.editReason)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3B: Interactive Survey Item Flaw Detector */}
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6">
              <h3 className="font-bold text-base mb-1 flex items-center gap-2">
                <AlertTriangle size={18} className="text-amber-500" />
                {tx({
                  vi: "3B. Thực hành 'Bắt lỗi' Câu hỏi Khảo sát",
                  en: "3B. Hands-On Survey Item Flaw Detector",
                  zh: "3B. 实操演练：识别问卷题项中的常见错误",
                })}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                {tx({
                  vi: "Người làm nghiên cứu lần đầu rất hay mắc lỗi diễn đạt bảng hỏi. Hãy chọn lỗi đúng cho từng câu dưới đây:",
                  en: "First-time researchers frequently introduce wording flaws. Diagnose the defect in each item below:",
                  zh: "科研新手设计问卷时常出现措辞陷阱。请为以下题项诊断出正确的错误类型：",
                })}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {ITEM_FLAW_QUIZZES.map((q) => {
                  const chosen = flawAnswers[q.id];
                  const chosenOpt = q.options.find((o) => o.id === chosen);
                  return (
                    <div
                      key={q.id}
                      className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40"
                    >
                      <div className="p-3 rounded-lg bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 text-sm font-medium text-slate-900 dark:text-slate-100 mb-3">
                        {pickTri(lang, q.flawedItem)}
                      </div>
                      <div className="space-y-2">
                        {q.options.map((opt) => {
                          const isSelected = chosen === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setFlawAnswers((prev) => ({ ...prev, [q.id]: opt.id }))}
                              className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium border transition cursor-pointer ${
                                isSelected
                                  ? opt.isCorrect
                                    ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 text-emerald-800 dark:text-emerald-200"
                                    : "bg-rose-50 dark:bg-rose-950/40 border-rose-400 text-rose-800 dark:text-rose-200"
                                  : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-blue-400"
                              }`}
                            >
                              {pickTri(lang, opt.label)}
                            </button>
                          );
                        })}
                      </div>
                      {chosenOpt && (
                        <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800 text-xs space-y-1.5">
                          <div className={chosenOpt.isCorrect ? "text-emerald-600 font-bold" : "text-rose-600 font-bold"}>
                            {chosenOpt.isCorrect
                              ? tx({ vi: "Chính xác!", en: "Correct!", zh: "判断正确！" })
                              : tx({ vi: "Chưa đúng — hãy xem giải thích:", en: "Not quite — see why:", zh: "还不够准确，请看解析：" })}
                          </div>
                          <p className="text-slate-600 dark:text-slate-300">{pickTri(lang, q.explanation)}</p>
                          <p className="text-emerald-700 dark:text-emerald-400 font-medium">
                            → {pickTri(lang, q.fixedItem)}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* STAGE 4: SAMPLE SIZE CALCULATOR & DATA CLEANING GAME             */}
        {/* ================================================================ */}
        {stage === 4 && (
          <div className="space-y-6">
            {/* 4A: Interactive Sample Size Calculator */}
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6">
              <div className="flex items-center gap-2 mb-4">
                <Sliders size={18} className="text-emerald-500" />
                <h3 className="font-bold text-base">
                  {tx({
                    vi: "4A. Bộ tính Cỡ mẫu Tối thiểu PLS-SEM (Kéo thanh trượt để mô phỏng)",
                    en: "4A. Interactive PLS-SEM Minimum Sample Size Calculator",
                    zh: "4A. 交互式 PLS-SEM 最小样本量计算器",
                  })}
                </h3>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span>
                        {tx({
                          vi: "Số mũi tên tối đa trỏ vào 1 biến phụ thuộc",
                          en: "Max structural arrows pointing at one construct",
                          zh: "指向单个内生潜变量的最大路径数",
                        })}
                      </span>
                      <span className="font-mono text-emerald-600 dark:text-emerald-400">{maxArrows}</span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={8}
                      value={maxArrows}
                      onChange={(e) => setMaxArrows(Number(e.target.value))}
                      className="w-full accent-emerald-600 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1.5">
                      <span>
                        {tx({
                          vi: "Mức R² kỳ vọng tối thiểu (Lực thống kê 80%, α = 5%)",
                          en: "Minimum expected R² (80% power, α = 5%)",
                          zh: "预期最小 R²（统计检验力 80%，α = 5%）",
                        })}
                      </span>
                      <span className="font-mono text-emerald-600 dark:text-emerald-400">R² = {expectedR2}</span>
                    </div>
                    <div className="flex gap-2">
                      {[0.1, 0.25, 0.5].map((val) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setExpectedR2(val)}
                          className={`flex-1 py-1.5 rounded-lg text-xs font-mono font-bold border cursor-pointer ${
                            expectedR2 === val
                              ? "bg-emerald-600 text-white border-emerald-600"
                              : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800"
                          }`}
                        >
                          R² = {val}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span>
                        {tx({
                          vi: "Dự phòng tỷ lệ phiếu lỗi / bị loại khi gạn lọc (%)",
                          en: "Expected invalid / screened-out response rate (%)",
                          zh: "预计无效/被筛除问卷比例（%）",
                        })}
                      </span>
                      <span className="font-mono text-amber-600 dark:text-amber-400">{rejectRatePct}%</span>
                    </div>
                    <input
                      type="range"
                      min={5}
                      max={30}
                      value={rejectRatePct}
                      onChange={(e) => setRejectRatePct(Number(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>
                </div>

                <div className="lg:col-span-5 grid grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <div className="text-[10px] font-mono uppercase text-slate-400">
                      {tx({ vi: "Quy tắc 10 lần", en: "10-Times Rule", zh: "10 倍法则" })}
                    </div>
                    <div className="text-2xl font-mono font-bold text-slate-800 dark:text-white mt-1">
                      {sampleCalc.tenTimes}
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <div className="text-[10px] font-mono uppercase text-slate-400">
                      {tx({ vi: "Chuẩn Hair (2017)", en: "Hair et al. Power", zh: "Hair 统计检验力" })}
                    </div>
                    <div className="text-2xl font-mono font-bold text-emerald-600 dark:text-emerald-400 mt-1">
                      {sampleCalc.powerMin}
                    </div>
                  </div>
                  <div className="col-span-2 p-4 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800">
                    <div className="text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
                      {tx({
                        vi: "Số phiếu thô cần phát tối thiểu:",
                        en: "Target raw questionnaires to collect:",
                        zh: "建议至少回收原始问卷数：",
                      })}
                    </div>
                    <div className="text-3xl font-mono font-extrabold text-emerald-700 dark:text-emerald-300 mt-0.5">
                      N ≥ {sampleCalc.rawNeeded}
                    </div>
                    <div className="text-[11px] text-emerald-700/80 dark:text-emerald-400 mt-1">
                      {tx({
                        vi: "Trong ví dụ minh họa: phát thu về 356 phiếu → loại 38 phiếu (10,7%) → còn 318 phiếu hợp lệ (vượt xa ngưỡng 103).",
                        en: "Worked example: 356 collected → 38 removed (10.7%) → 318 valid responses (well above the 103 minimum).",
                        zh: "示例研究：共回收 356 份 → 剔除 38 份（10.7%）→ 保留 318 份有效样本（远超 103 下限）。",
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 4B: Interactive Data Cleaning Simulator */}
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="font-bold text-base flex items-center gap-2">
                    <Filter size={18} className="text-indigo-500" />
                    {tx({
                      vi: "4B. Trò chơi Làm sạch Dữ liệu Khảo sát (Giữ hay Loại?)",
                      en: "4B. Interactive Survey Data Cleaning Simulator (Keep or Remove?)",
                      zh: "4B. 问卷数据清洗实操模拟（保留还是剔除？）",
                    })}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {tx({
                      vi: "Đóng vai nhà nghiên cứu kiểm tra 5 phiếu khảo sát thực tế dựa trên 4 câu gạn lọc, thời gian làm bài và độ biến thiên câu trả lời.",
                      en: "Act as the researcher auditing 5 raw survey rows using screening filters, completion time, and response variance.",
                      zh: "化身研究者，根据 4 项筛选题、作答时长与评分变异度审查 5 份原始问卷。",
                    })}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-mono font-bold">
                    {tx({ vi: "Đúng:", en: "Score:", zh: "正确率：" })} {cleaningStats.correct}/{cleaningStats.total}
                  </span>
                  <button
                    type="button"
                    onClick={() => setCleaningDecisions({})}
                    className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                    title={tx({ vi: "Làm lại", en: "Reset", zh: "重置" })}
                  >
                    <RotateCcw size={14} />
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                {DATA_CLEANING_CASES.map((row) => {
                  const decision = cleaningDecisions[row.id];
                  const isCorrect =
                    decision !== undefined &&
                    ((decision === "keep" && row.shouldKeep) || (decision === "remove" && !row.shouldKeep));

                  return (
                    <div
                      key={row.id}
                      className={`p-4 rounded-xl border transition ${
                        decision === undefined
                          ? "border-slate-200 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-950/40"
                          : isCorrect
                            ? "border-emerald-300 dark:border-emerald-800 bg-emerald-50/40 dark:bg-emerald-950/20"
                            : "border-rose-300 dark:border-rose-800 bg-rose-50/40 dark:bg-rose-950/20"
                      }`}
                    >
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span className="font-mono font-bold px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800">
                              {row.id}
                            </span>
                            <span className={row.age18Plus ? "text-emerald-600" : "text-rose-600 font-bold"}>
                              A1 (≥18): {row.age18Plus ? "✓" : "✗"}
                            </span>
                            <span className={row.inTargetCity ? "text-emerald-600" : "text-rose-600 font-bold"}>
                              A2 ({tx({ vi: "Địa bàn", en: "City", zh: "地区" })}): {row.inTargetCity ? "✓" : "✗"}
                            </span>
                            <span className={row.usedEcommerce ? "text-emerald-600" : "text-rose-600 font-bold"}>
                              A3 (TMĐT/E-com): {row.usedEcommerce ? "✓" : "✗"}
                            </span>
                            <span className={row.seenRecs ? "text-emerald-600" : "text-rose-600 font-bold"}>
                              A4 ({tx({ vi: "Đã thấy gợi ý", en: "Seen Recs", zh: "见过推荐" })}):{" "}
                              {row.seenRecs ? "✓" : "✗"}
                            </span>
                            <span className="font-mono text-slate-500">
                              ⏱ {row.durationSec}s
                            </span>
                          </div>
                          <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                            Likert (1–5): [{row.answersPreview.join(", ")}]
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => setCleaningDecisions((prev) => ({ ...prev, [row.id]: "keep" }))}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition ${
                              decision === "keep"
                                ? "bg-emerald-600 text-white"
                                : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-emerald-400"
                            }`}
                          >
                            {tx({ vi: "Giữ lại", en: "Keep", zh: "保留" })}
                          </button>
                          <button
                            type="button"
                            onClick={() => setCleaningDecisions((prev) => ({ ...prev, [row.id]: "remove" }))}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition ${
                              decision === "remove"
                                ? "bg-rose-600 text-white"
                                : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-rose-400"
                            }`}
                          >
                            {tx({ vi: "Loại phiếu", en: "Remove", zh: "剔除" })}
                          </button>
                        </div>
                      </div>

                      {decision && (
                        <div className="mt-2.5 pt-2.5 border-t border-slate-200/70 dark:border-slate-800 text-xs flex items-start gap-2">
                          {isCorrect ? (
                            <CheckCircle2 size={14} className="text-emerald-600 shrink-0 mt-0.5" />
                          ) : (
                            <XCircle size={14} className="text-rose-600 shrink-0 mt-0.5" />
                          )}
                          <span className="text-slate-700 dark:text-slate-300">
                            {pickTri(lang, row.reason)}
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* STAGE 5: INTERACTIVE PLS-SEM MEASUREMENT & STRUCTURAL LAB        */}
        {/* ================================================================ */}
        {stage === 5 && (
          <div className="space-y-6">
            {/* Sub-tab Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex p-1 rounded-xl bg-slate-200/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setSemTab("measurement")}
                  className={`px-4 py-2 rounded-lg text-xs font-bold cursor-pointer transition ${
                    semTab === "measurement"
                      ? "bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 shadow-xs"
                      : "text-slate-600 dark:text-slate-400"
                  }`}
                >
                  {tx({
                    vi: "5A. Mô hình Đo lường (Outer Model)",
                    en: "5A. Measurement Model (Outer)",
                    zh: "5A. 测量模型检验（Outer Model）",
                  })}
                </button>
                <button
                  type="button"
                  onClick={() => setSemTab("structural")}
                  className={`px-4 py-2 rounded-lg text-xs font-bold cursor-pointer transition ${
                    semTab === "structural"
                      ? "bg-white dark:bg-slate-800 text-rose-700 dark:text-rose-300 shadow-xs"
                      : "text-slate-600 dark:text-slate-400"
                  }`}
                >
                  {tx({
                    vi: "5B. Mô hình Cấu trúc & Mô phỏng What-If",
                    en: "5B. Structural Model & What-If Simulator",
                    zh: "5B. 结构模型与 What-If 情景模拟",
                  })}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                <span className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                  Harman CMB = 34.08% (&lt; 50%)
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                  SRMR = 0.064 (&lt; 0.08)
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-purple-50 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
                  Max VIF = 1.414 (&lt; 3.0)
                </span>
              </div>
            </div>

            {semTab === "measurement" && (
              <div className="space-y-6">
                {/* Interactive "Keep or Drop TC3 (0.703)?" Decision Lab */}
                <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                    <div>
                      <h3 className="font-bold text-base flex items-center gap-2">
                        <Eye size={18} className="text-indigo-500" />
                        {tx({
                          vi: "Thí nghiệm thực tế: Có nên loại biến TC3 (Outer Loading = 0,703) không?",
                          en: "Real-World Decision Lab: Should You Drop Item TC3 (Outer Loading = 0.703)?",
                          zh: "真实决策实验：应该剔除外部载荷为 0.703 的题项 TC3 吗？",
                        })}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {tx({
                          vi: "Bật/tắt nút loại biến bên phải và kéo ngưỡng Outer Loading để thấy cách quy tắc Hair et al. (2017) vận hành!",
                          en: "Toggle dropping TC3/TC2 and adjust the Outer Loading threshold slider to see Hair et al.'s (2017) rule in action!",
                          zh: "切换下方剔除开关并拖动外部载荷阈值滑块，直观观察 Hair et al. (2017) 准则的运作方式！",
                        })}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setDropTc3((v) => !v)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer transition ${
                          dropTc3
                            ? "bg-rose-600 text-white border-rose-600"
                            : "bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
                        }`}
                      >
                        {dropTc3
                          ? tx({ vi: "Đã loại TC3 (0.703)", en: "TC3 Dropped (0.703)", zh: "已剔除 TC3 (0.703)" })
                          : tx({ vi: "Thử loại TC3 (0.703)", en: "Try Dropping TC3", zh: "尝试剔除 TC3" })}
                      </button>
                      <button
                        type="button"
                        onClick={() => setDropTc2((v) => !v)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer transition ${
                          dropTc2
                            ? "bg-rose-600 text-white border-rose-600"
                            : "bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
                        }`}
                      >
                        {dropTc2
                          ? tx({ vi: "Đã loại TC2 (0.731)", en: "TC2 Dropped (0.731)", zh: "已剔除 TC2 (0.731)" })
                          : tx({ vi: "Thử loại TC2 (0.731)", en: "Try Dropping TC2", zh: "尝试剔除 TC2" })}
                      </button>
                    </div>
                  </div>

                  {/* Threshold Slider */}
                  <div className="mb-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="text-xs font-semibold">
                      {tx({
                        vi: "Ngưỡng kiểm tra Outer Loading:",
                        en: "Outer Loading Audit Threshold:",
                        zh: "外部载荷审计阈值：",
                      })}{" "}
                      <span className="font-mono text-indigo-600 dark:text-indigo-400">
                        ≥ {loadingThreshold.toFixed(3)}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0.6}
                      max={0.85}
                      step={0.002}
                      value={loadingThreshold}
                      onChange={(e) => setLoadingThreshold(Number(e.target.value))}
                      className="w-full sm:w-64 accent-indigo-600 cursor-pointer"
                    />
                  </div>

                  {/* Live Trust Construct Metrics */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                      <div className="text-[10px] font-mono text-slate-400">
                        {tx({ vi: "Số biến TC giữ lại", en: "Trust Items Kept", zh: "保留信任题项数" })}
                      </div>
                      <div className="text-xl font-mono font-bold mt-0.5">{tcSimMetrics.count}/5</div>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                      <div className="text-[10px] font-mono text-slate-400">Cronbach&apos;s α (≥ 0.70)</div>
                      <div className="text-xl font-mono font-bold text-emerald-600 mt-0.5">
                        {tcSimMetrics.alpha.toFixed(3)}
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                      <div className="text-[10px] font-mono text-slate-400">CR (rho_c ≥ 0.70)</div>
                      <div className="text-xl font-mono font-bold text-emerald-600 mt-0.5">
                        {tcSimMetrics.cr.toFixed(3)}
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                      <div className="text-[10px] font-mono text-slate-400">AVE (≥ 0.50)</div>
                      <div className="text-xl font-mono font-bold text-emerald-600 mt-0.5">
                        {tcSimMetrics.ave.toFixed(3)}
                      </div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                    <strong>{tx({ vi: "Kết luận phương pháp:", en: "Methodological Rule:", zh: "方法论结论：" })}</strong>{" "}
                    {dropTc3 || dropTc2
                      ? tx({
                          vi: "Khi bạn loại TC3/TC2, AVE tăng nhẹ nhưng bạn đánh mất nội hàm đo lường về 'niềm tin vào thông tin sản phẩm đề xuất'. Theo Hair et al. (2017), biến có hệ số tải trong vùng 0,40–0,708 chỉ nên loại nếu việc loại giúp CR hoặc AVE vượt ngưỡng — ở đây CR (0,922) và AVE (0,705) đã đạt chuẩn rất cao, nên GIỮ LẠI để bảo toàn giá trị nội dung!",
                          en: "Dropping TC3/TC2 slightly raises AVE, yet sacrifices content validity regarding 'trust in recommended product info'. Per Hair et al. (2017), loadings between 0.40 and 0.708 should only be deleted if CR or AVE is below threshold. Since CR (0.922) and AVE (0.705) already pass comfortably, KEEP them!",
                          zh: "剔除 TC3/TC2 虽略微提高 AVE，却会损失“信任推荐商品信息”的内容效度。根据 Hair et al. (2017)，载荷在 0.40–0.708 之间的题项仅当 CR 或 AVE 不达标时才需删除；此处 CR（0.922）与 AVE（0.705）均已远超标准，因此应当保留！",
                        })
                      : tx({
                          vi: "Hiện đang giữ đủ 5 biến (TC3 = 0,703 sát ngưỡng 0,708). Hãy thử bấm 'Thử loại TC3' ở trên để so sánh tác động lên AVE và giá trị nội dung!",
                          en: "Keeping all 5 items (TC3 = 0.703 sits right near 0.708). Click 'Try Dropping TC3' above to compare the trade-off between AVE and content validity!",
                          zh: "当前保留全部 5 个题项（TC3 = 0.703 接近 0.708 阈值）。点击上方“尝试剔除 TC3”按钮，对比 AVE 与内容效度之间的权衡！",
                        })}
                  </div>
                </div>

                {/* Construct Summary + Discriminant Validity Matrix */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 overflow-x-auto">
                    <h4 className="font-bold text-sm mb-3">
                      {tx({
                        vi: "Độ tin cậy & Giá trị Hội tụ (5 Khái niệm)",
                        en: "Reliability & Convergent Validity (5 Constructs)",
                        zh: "信度与聚合效度汇总（5 个潜变量）",
                      })}
                    </h4>
                    <table className="w-full text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 font-mono">
                          <th className="text-left py-2">Construct</th>
                          <th className="text-right py-2">α</th>
                          <th className="text-right py-2">rho_a</th>
                          <th className="text-right py-2">CR</th>
                          <th className="text-right py-2">AVE</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-mono">
                        {CONSTRUCTS.map((c) => {
                          const items = SCALE_ITEMS.filter((i) => i.construct === c.id);
                          const belowCount = items.filter((i) => i.outerLoading < loadingThreshold).length;
                          return (
                            <tr key={c.id}>
                              <td className="py-2.5 font-sans font-semibold text-slate-800 dark:text-slate-100">
                                {pickTri(lang, c.code)}
                                {belowCount > 0 && (
                                  <span className="ml-1.5 text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300">
                                    {belowCount} &lt; {loadingThreshold.toFixed(2)}
                                  </span>
                                )}
                              </td>
                              <td className="text-right py-2.5 text-emerald-600">{c.alpha.toFixed(3)}</td>
                              <td className="text-right py-2.5 text-emerald-600">{c.rhoA.toFixed(3)}</td>
                              <td className="text-right py-2.5 text-emerald-600">{c.cr.toFixed(3)}</td>
                              <td className="text-right py-2.5 font-bold text-emerald-600">{c.ave.toFixed(3)}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {/* Interactive HTMT / Fornell-Larcker Toggle Matrix */}
                  <div className="lg:col-span-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 overflow-x-auto">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <h4 className="font-bold text-sm">
                        {tx({
                          vi: "Giá trị Phân biệt (Discriminant Validity)",
                          en: "Discriminant Validity Matrix",
                          zh: "区分效度矩阵",
                        })}
                      </h4>
                      <div className="flex gap-1">
                        <button
                          type="button"
                          onClick={() => setMatrixMode("htmt")}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                            matrixMode === "htmt"
                              ? "bg-indigo-600 text-white"
                              : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                          }`}
                        >
                          HTMT (&lt; 0.85)
                        </button>
                        <button
                          type="button"
                          onClick={() => setMatrixMode("fl")}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                            matrixMode === "fl"
                              ? "bg-indigo-600 text-white"
                              : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                          }`}
                        >
                          Fornell–Larcker
                        </button>
                      </div>
                    </div>

                    <table className="w-full text-xs font-mono">
                      <thead>
                        <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400">
                          <th className="py-1.5 text-left"></th>
                          {CONSTRUCT_ORDER.map((col) => (
                            <th key={col} className="py-1.5 text-right">
                              {constructCode(col)}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                        {CONSTRUCT_ORDER.map((row) => (
                          <tr key={row}>
                            <td className="py-2 font-bold text-slate-700 dark:text-slate-200">
                              {constructCode(row)}
                            </td>
                            {CONSTRUCT_ORDER.map((col) => {
                              const val =
                                matrixMode === "htmt"
                                  ? HTMT_MATRIX[row][col]
                                  : FORNELL_LARCKER_MATRIX[row][col];
                              const isDiag = row === col;
                              return (
                                <td
                                  key={col}
                                  className={`py-2 text-right ${
                                    val === undefined
                                      ? "text-slate-300 dark:text-slate-700"
                                      : isDiag
                                        ? "font-bold text-indigo-600 dark:text-indigo-400"
                                        : "text-emerald-600 dark:text-emerald-400"
                                  }`}
                                >
                                  {val !== undefined ? val.toFixed(3) : "—"}
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <p className="mt-2.5 text-[11px] text-slate-500 dark:text-slate-400">
                      {matrixMode === "htmt"
                        ? tx({
                            vi: "Tất cả chỉ số HTMT từ 0,107 đến 0,595 (đều thấp hơn nhiều so với ngưỡng 0,85) ⇒ Đạt giá trị phân biệt rõ ràng.",
                            en: "All HTMT ratios range from 0.107 to 0.595 (well below 0.85) ⇒ Clear discriminant validity.",
                            zh: "所有 HTMT 比值介于 0.107 至 0.595 之间（远低于 0.85 阈值）⇒ 区分效度良好。",
                          })
                        : tx({
                            vi: "Căn bậc hai AVE trên đường chéo (0,839–0,867) đều lớn hơn mọi hệ số tương quan ngoài đường chéo ⇒ Đạt chuẩn Fornell–Larcker.",
                            en: "Diagonal √AVE values (0.839–0.867) exceed all off-diagonal correlations ⇒ Passes Fornell–Larcker.",
                            zh: "对角线上的 AVE 平方根（0.839–0.867）均大于非对角线相关系数 ⇒ 通过 Fornell–Larcker 检验。",
                          })}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {semTab === "structural" && (
              <div className="space-y-6">
                {/* Interactive PLS-SEM Path Diagram + What-If Simulator */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5">
                    <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
                      <h3 className="font-bold text-sm flex items-center gap-2">
                        <BarChart3 size={16} className="text-rose-500" />
                        {tx({
                          vi: "Kết quả PLS-SEM Bootstrap (2.000 mẫu) — Bấm vào đường dẫn",
                          en: "PLS-SEM Bootstrap Results (2,000 resamples) — Click Any Path",
                          zh: "PLS-SEM Bootstrap 检验结果（2,000 次抽样）——点击任意路径",
                        })}
                      </h3>
                      <label className="inline-flex items-center gap-1.5 text-[11px] font-semibold cursor-pointer">
                        <input
                          type="checkbox"
                          checked={includeDirectCheck}
                          onChange={(e) => setIncludeDirectCheck(e.target.checked)}
                          className="accent-indigo-600"
                        />
                        {tx({
                          vi: "Bật đường trực tiếp CNH → YDM (kiểm tra trung gian toàn phần)",
                          en: "Show direct PP → PI check (full mediation test)",
                          zh: "显示直接路径 PP → PI（检验完全中介）",
                        })}
                      </label>
                    </div>

                    <div className="w-full overflow-x-auto">
                      <svg viewBox="0 0 680 320" className="w-full min-w-[520px] h-auto select-none">
                        <defs>
                          <marker id="arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981" />
                          </marker>
                          <marker id="arr-no" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#ef4444" />
                          </marker>
                        </defs>

                        {/* Optional Direct Path Check CNH -> YDM */}
                        {includeDirectCheck && (
                          <g>
                            <path
                              d="M 92 125 Q 340 4 587 125"
                              fill="none"
                              stroke="#94a3b8"
                              strokeWidth="1.8"
                              strokeDasharray="5 5"
                              markerEnd="url(#arr-no)"
                            />
                            <rect x="260" y="10" width="160" height="20" rx="10" className="fill-slate-100 dark:fill-slate-800" />
                            <text x="340" y="23" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px] font-mono">
                              Direct: β = 0.034 (p = 0.625, n.s.)
                            </text>
                          </g>
                        )}

                        {/* Structural Paths */}
                        {[
                          { id: "H1", x1: 165, y1: 145, x2: 270, y2: 75, lx: 210, ly: 95, label: "0.400***", ok: true },
                          { id: "H2", x1: 165, y1: 165, x2: 270, y2: 165, lx: 218, ly: 155, label: "0.338***", ok: true },
                          { id: "H3", x1: 165, y1: 185, x2: 270, y2: 255, lx: 210, ly: 235, label: "0.490***", ok: true },
                          { id: "H4", x1: 410, y1: 75, x2: 515, y2: 145, lx: 470, ly: 95, label: "0.298***", ok: true },
                          { id: "H5", x1: 410, y1: 165, x2: 515, y2: 165, lx: 462, ly: 155, label: "-0.017 (n.s.)", ok: false },
                          { id: "H6", x1: 410, y1: 255, x2: 515, y2: 185, lx: 470, ly: 235, label: "0.248***", ok: true },
                        ].map((edge) => {
                          const isSel = activePathId === edge.id;
                          return (
                            <g
                              key={edge.id}
                              onClick={() => setActivePathId(edge.id)}
                              className="cursor-pointer"
                            >
                              <line
                                x1={edge.x1}
                                y1={edge.y1}
                                x2={edge.x2}
                                y2={edge.y2}
                                stroke={edge.ok ? "#10b981" : "#ef4444"}
                                strokeWidth={isSel ? 3.5 : 2.2}
                                strokeDasharray={edge.ok ? undefined : "6 4"}
                                markerEnd={edge.ok ? "url(#arr-ok)" : "url(#arr-no)"}
                              />
                              <rect
                                x={edge.lx - 34}
                                y={edge.ly - 10}
                                width="68"
                                height="18"
                                rx="9"
                                className={
                                  isSel
                                    ? edge.ok
                                      ? "fill-emerald-600"
                                      : "fill-rose-600"
                                    : edge.ok
                                      ? "fill-emerald-50 dark:fill-emerald-950"
                                      : "fill-rose-50 dark:fill-rose-950"
                                }
                              />
                              <text
                                x={edge.lx}
                                y={edge.ly + 2}
                                textAnchor="middle"
                                className={`text-[10px] font-mono font-bold ${
                                  isSel
                                    ? "fill-white"
                                    : edge.ok
                                      ? "fill-emerald-700 dark:fill-emerald-300"
                                      : "fill-rose-700 dark:fill-rose-300"
                                }`}
                              >
                                {edge.label}
                              </text>
                            </g>
                          );
                        })}

                        {/* Nodes with R² */}
                        {(
                          [
                            { id: "CNH" as ConstructId, x: 20, y: 135, w: 145, h: 62, sub: "X (Exogenous)" },
                            { id: "TPH" as ConstructId, x: 270, y: 45, w: 140, h: 62, sub: "R² = 15.7%" },
                            { id: "TC" as ConstructId, x: 270, y: 135, w: 140, h: 62, sub: "R² = 11.1%" },
                            { id: "THI" as ConstructId, x: 270, y: 225, w: 140, h: 62, sub: "R² = 23.8%" },
                            { id: "YDM" as ConstructId, x: 515, y: 135, w: 145, h: 62, sub: "R² = 21.7%" },
                          ] as const
                        ).map((node) => (
                          <g key={node.id}>
                            <rect
                              x={node.x}
                              y={node.y}
                              width={node.w}
                              height={node.h}
                              rx="12"
                              className="fill-white dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700"
                              strokeWidth="1.6"
                            />
                            <text
                              x={node.x + node.w / 2}
                              y={node.y + 20}
                              textAnchor="middle"
                              className="fill-slate-900 dark:fill-white text-[11px] font-bold"
                            >
                              {constructCode(node.id)} · {constructName(node.id).split(" ").slice(0, 2).join(" ")}
                            </text>
                            <text
                              x={node.x + node.w / 2}
                              y={node.y + 42}
                              textAnchor="middle"
                              className="fill-indigo-600 dark:fill-indigo-400 text-[10px] font-mono font-bold"
                            >
                              {node.sub}
                            </text>
                          </g>
                        ))}
                      </svg>
                    </div>

                    {/* Clicked Path Stat Card */}
                    {(() => {
                      const h = HYPOTHESES.find((x) => x.id === activePathId) || HYPOTHESES[4];
                      return (
                        <div
                          className={`mt-3 p-4 rounded-xl border ${
                            h.supported
                              ? "bg-emerald-50/60 dark:bg-emerald-950/25 border-emerald-200 dark:border-emerald-800"
                              : "bg-rose-50/60 dark:bg-rose-950/25 border-rose-200 dark:border-rose-800"
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono text-xs font-bold">
                              {h.id}: {pickTri(lang, h.pathLabel)}
                            </span>
                            <span
                              className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                                h.supported ? "bg-emerald-600 text-white" : "bg-rose-600 text-white"
                              }`}
                            >
                              {h.supported
                                ? tx({ vi: "CHẤP NHẬN", en: "SUPPORTED", zh: "支持假设" })
                                : tx({ vi: "KHÔNG CHẤP NHẬN", en: "NOT SUPPORTED", zh: "未获支持" })}
                            </span>
                          </div>
                          <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
                            <div>β = {h.beta.toFixed(3)}</div>
                            <div>t = {h.tStat.toFixed(3)}</div>
                            <div>p = {h.pValue === 0 ? "< 0.001" : h.pValue.toFixed(3)}</div>
                            <div>
                              95% CI [{h.ciLow.toFixed(3)}, {h.ciHigh.toFixed(3)}]
                            </div>
                          </div>
                          <p className="text-xs text-slate-700 dark:text-slate-300 mt-2">
                            {pickTri(lang, h.rationale)}
                          </p>
                        </div>
                      );
                    })()}
                  </div>

                  {/* Live What-If Sensitivity Simulator */}
                  <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-sm mb-1 flex items-center gap-2">
                        <Sliders size={16} className="text-indigo-500" />
                        {tx({
                          vi: "Mô phỏng What-If: Nếu sàn cải thiện Cá nhân hóa?",
                          en: "What-If Simulator: What If Personalization Improves?",
                          zh: "What-If 情景模拟：若平台提升个性化水平？",
                        })}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                        {tx({
                          vi: "Kéo điểm Cá nhân hóa nhận thức (mức hiện tại = 2,65/5) để xem hiệu ứng lan truyền qua 3 biến trung gian tới Ý định mua hàng:",
                          en: "Slide Perceived Personalization (current sample mean = 2.65/5) to watch effects propagate through the 3 mediators:",
                          zh: "拖动感知个性化评分（当前样本均值 = 2.65/5），实时观察效应如何经由三大中介传导至购买意愿：",
                        })}
                      </p>

                      <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 mb-4">
                        <div className="flex justify-between text-xs font-bold mb-1">
                          <span>{constructName("CNH")} ({constructCode("CNH")})</span>
                          <span className="font-mono text-indigo-600 dark:text-indigo-400">
                            {simCnhLevel.toFixed(2)} / 5.00
                          </span>
                        </div>
                        <input
                          type="range"
                          min={1.5}
                          max={4.8}
                          step={0.05}
                          value={simCnhLevel}
                          onChange={(e) => setSimCnhLevel(Number(e.target.value))}
                          className="w-full accent-indigo-600 cursor-pointer"
                        />
                      </div>

                      <div className="space-y-2.5">
                        {[
                          { label: constructName("THI"), val: whatIf.predThi, color: "bg-blue-500", sub: "β = 0.490***" },
                          { label: constructName("TPH"), val: whatIf.predTph, color: "bg-indigo-500", sub: "β = 0.400***" },
                          { label: constructName("TC"), val: whatIf.predTc, color: "bg-amber-500", sub: "β = 0.338*** → YDM n.s." },
                          { label: constructName("YDM"), val: whatIf.predYdm, color: "bg-emerald-600", sub: "Full mediation (0.119 + 0.121)" },
                        ].map((bar, idx) => (
                          <div key={idx}>
                            <div className="flex justify-between text-xs mb-1">
                              <span className="font-semibold">{bar.label}</span>
                              <span className="font-mono font-bold">
                                {bar.val.toFixed(2)}{" "}
                                <span className="text-[10px] text-slate-400 font-normal">({bar.sub})</span>
                              </span>
                            </div>
                            <div className="h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                              <div
                                className={`h-full rounded-full transition-all duration-200 ${bar.color}`}
                                style={{ width: `${(bar.val / 5) * 100}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Prediction comparison banner from Stage 2 */}
                    {predictionScore.total > 0 && (
                      <div className="mt-4 p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 text-xs flex items-center gap-2">
                        <Award size={16} className="text-indigo-600 shrink-0" />
                        <span>
                          {tx({
                            vi: `Đối chiếu dự đoán Bước 2 của bạn: Đúng ${predictionScore.hits}/${predictionScore.total} giả thuyết! (Thực tế: 7/9 chấp nhận; H5 và H7b bị bác bỏ).`,
                            en: `Your Step 2 intuition check: ${predictionScore.hits}/${predictionScore.total} correct! (Actual: 7/9 supported; H5 & H7b rejected).`,
                            zh: `对照你在第 2 步的直觉预测：命中 ${predictionScore.hits}/${predictionScore.total} 条！（实证结果：7/9 支持，H5 与 H7b 未获支持）。`,
                          })}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================================================================ */}
        {/* STAGE 6: DISCUSSION, REJECTED HYPOTHESIS & BLUEPRINT EXPORT      */}
        {/* ================================================================ */}
        {stage === 6 && (
          <div className="space-y-6">
            {/* 6A: Why H5 Was Rejected — Turning Null Findings into Insight */}
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6">
              <h3 className="font-bold text-base mb-1 flex items-center gap-2">
                <Lightbulb size={18} className="text-amber-500" />
                {tx({
                  vi: "6A. Đừng hoảng sợ khi Giả thuyết bị Bác bỏ! (Phân tích H5: Sự tin cậy → Ý định mua)",
                  en: "6A. Don't Panic Over Rejected Hypotheses! (Diagnosing H5: Trust → Purchase Intention)",
                  zh: "6A. 假设未获支持无需慌张！（深度剖析 H5：信任 → 购买意愿）",
                })}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                {tx({
                  vi: "Bấm vào từng góc nhìn khoa học dưới đây để học cách viết phần Thảo luận và Hạn chế nghiên cứu chuẩn tạp chí:",
                  en: "Click each scientific lens below to see how seasoned authors turn a non-significant path into a strong discussion:",
                  zh: "点击下方三大科学视角，学习如何将不显著路径转化为高质量的讨论与未来研究方向：",
                })}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
                {REJECTED_H5_INSIGHTS.map((ins) => {
                  const active = activeRejectedId === ins.id;
                  return (
                    <button
                      key={ins.id}
                      type="button"
                      onClick={() => setActiveRejectedId(ins.id)}
                      className={`text-left p-4 rounded-xl border transition cursor-pointer ${
                        active
                          ? "bg-amber-50 dark:bg-amber-950/30 border-amber-400 ring-1 ring-amber-400/50"
                          : "bg-slate-50/50 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800 hover:border-amber-300"
                      }`}
                    >
                      <div className="font-bold text-sm text-slate-900 dark:text-white">
                        {pickTri(lang, ins.title)}
                      </div>
                    </button>
                  );
                })}
              </div>

              {(() => {
                const ins = REJECTED_H5_INSIGHTS.find((x) => x.id === activeRejectedId) || REJECTED_H5_INSIGHTS[0];
                return (
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2 text-xs leading-relaxed">
                    <p className="text-slate-700 dark:text-slate-200">{pickTri(lang, ins.explanation)}</p>
                    <p className="text-indigo-700 dark:text-indigo-400 font-semibold">
                      → {tx({ vi: "Hướng nghiên cứu tiếp theo:", en: "Future Research Direction:", zh: "未来研究方向：" })}{" "}
                      {pickTri(lang, ins.futureDirection)}
                    </p>
                  </div>
                );
              })()}
            </div>

            {/* 6B: Finding-to-Action Matrix */}
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6">
              <h3 className="font-bold text-base mb-3">
                {tx({
                  vi: "6B. Chuyển hóa Con số Thống kê thành Hàm ý Quản trị (Bấm từng phát hiện)",
                  en: "6B. Translating Statistical Betas into Managerial Action (Click Each Finding)",
                  zh: "6B. 将统计系数转化为可落地的管理启示（点击每项发现）",
                })}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {FINDING_TO_ACTIONS.map((item) => {
                  const active = activeActionId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveActionId(item.id)}
                      className={`text-left p-4 rounded-xl border transition cursor-pointer ${
                        active
                          ? "bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-400"
                          : "bg-slate-50/50 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800 hover:border-emerald-300"
                      }`}
                    >
                      <div className="text-[10px] font-mono font-bold text-emerald-700 dark:text-emerald-400 mb-1.5">
                        {item.metricBadge}
                      </div>
                      <div className="text-xs font-bold text-slate-900 dark:text-white">
                        {pickTri(lang, item.finding)}
                      </div>
                    </button>
                  );
                })}
              </div>

              {(() => {
                const act = FINDING_TO_ACTIONS.find((x) => x.id === activeActionId) || FINDING_TO_ACTIONS[0];
                return (
                  <div className="mt-4 p-4 rounded-xl bg-emerald-950 text-emerald-50 border border-emerald-800 space-y-1.5 text-xs leading-relaxed">
                    <div className="font-bold text-emerald-300">
                      {tx({ vi: "Hàm ý quản trị cụ thể:", en: "Actionable Managerial Implication:", zh: "具体管理启示：" })}
                    </div>
                    <p>{pickTri(lang, act.implication)}</p>
                    <div className="pt-1 font-mono text-[11px] text-emerald-300/90">
                      {pickTri(lang, act.kpiToTrack)}
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* 6C: Export Personal Research Blueprint */}
            <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-indigo-950 text-white p-6 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-bold">
                  {tx({ vi: "Hoàn thành mô phỏng 6 bước", en: "6-Step Simulation Complete", zh: "已完成 6 步全流程模拟" })}
                </div>
                <h3 className="font-serif text-xl font-bold mt-1">
                  {tx({
                    vi: "Sao chép Bản đồ Nghiên cứu (Markdown) cho Đề tài của Bạn",
                    en: "Copy Your 6-Step Research Blueprint (Markdown)",
                    zh: "复制你的 6 步科研行动蓝图（Markdown）",
                  })}
                </h3>
                <p className="text-xs text-slate-300 mt-1 max-w-2xl">
                  {tx({
                    vi: "Bao gồm tên đề tài bạn đã nhập ở Bước 1, cỡ mẫu tính được ở Bước 4 và toàn bộ checklist kiểm định PLS-SEM chuẩn mực.",
                    en: "Includes your working topic from Step 1, calculated sample size from Step 4, and the full PLS-SEM quality checklist.",
                    zh: "包含你在第 1 步输入的暂定题目、第 4 步计算的样本量及完整的 PLS-SEM 检验清单。",
                  })}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyBlueprint}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shrink-0 cursor-pointer transition"
              >
                {copiedBlueprint ? <Check size={15} /> : <Copy size={15} />}
                {copiedBlueprint
                  ? tx({ vi: "Đã sao chép Blueprint!", en: "Blueprint Copied!", zh: "已复制研究蓝图！" })
                  : tx({ vi: "Sao chép Blueprint", en: "Copy Blueprint", zh: "复制研究蓝图" })}
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

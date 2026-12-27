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
  BookOpen,
  ShieldCheck,
  Lightbulb,
} from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SimulationBankView from "@/components/SimulationBankView";
import InteractiveModelAssembler from "@/components/InteractiveModelAssembler";
import GlossaryLink from "@/components/GlossaryLink";
import { useLanguage } from "@/lib/i18n";
import { pickTri } from "@/lib/research-simulation-data";
import {
  SIMULATION_BANK_TOPICS,
  type SimulationBankTopic,
} from "@/lib/research-simulation-bank";
import {
  DOMAIN_PRESETS,
  TRACK_OPTIONS,
  THEORY_LIBRARY,
  LIT_STRATEGIES,
  GAP_TYPES,
  QUAL_DESIGNS,
  QUAN_DESIGNS,
  MIXED_DESIGNS,
  LIMITATION_OPTIONS,
  parseUserProblem,
  runCascadingSimulation,
  type ResearchTrack,
  type LitSearchStrategy,
  type ResearchGapType,
  type QualDesignId,
  type QuanDesignId,
  type MixedDesignId,
  type CleaningRigor,
  type ParsedResearchProblem,
} from "@/lib/research-simulation-engine";

export default function ResearchSimulationLab() {
  const { lang, tx } = useLanguage();

  const [step, setStep] = useState<number>(0);
  const [activeBankTopicId, setActiveBankTopicId] = useState<string | null>(
    SIMULATION_BANK_TOPICS[0].id,
  );
  const [isFullscreenMode, setIsFullscreenMode] = useState<boolean>(false);

  // Step 1: User's problem & Track + RQ/RO Alignment
  const [rawProblem, setRawProblem] = useState<string>(pickTri(lang, DOMAIN_PRESETS[0].problemText));
  const [parsed, setParsed] = useState<ParsedResearchProblem>(() =>
    parseUserProblem(pickTri(lang, DOMAIN_PRESETS[0].problemText), lang),
  );
  const [track, setTrack] = useState<ResearchTrack>("mixed");
  const [activeObjectiveIds, setActiveObjectiveIds] = useState<string[]>(["ro1", "ro2", "ro3", "ro4"]);
  const [rqQuizChoice, setRqQuizChoice] = useState<"weak" | "medium" | "strong" | null>(null);

  // Step 2: Literature Review, Gap & Theories
  const [litStrategy, setLitStrategy] = useState<LitSearchStrategy>("systematic");
  const [gapType, setGapType] = useState<ResearchGapType>("mechanism");
  const [selectedTheories, setSelectedTheories] = useState<string[]>(["TAM", "CTT", "TPB"]);

  // Step 3: Design & Pre-registration
  const [qualDesign, setQualDesign] = useState<QualDesignId>("focus-delphi");
  const [quanDesign, setQuanDesign] = useState<QuanDesignId>("pls-mediation");
  const [mixedDesign, setMixedDesign] = useState<MixedDesignId>("exploratory-seq");
  const [preRegistered, setPreRegistered] = useState<boolean>(true);
  const [isModelAssembled, setIsModelAssembled] = useState<boolean>(false);

  // Step 4: Instrument & Research Ethics
  const [qualProbes, setQualProbes] = useState<number>(10);
  const [qualTriangulation, setQualTriangulation] = useState<boolean>(true);
  const [qualMemberCheck, setQualMemberCheck] = useState<boolean>(true);
  const [itemsPerConstruct, setItemsPerConstruct] = useState<number>(4);
  const [likertPoints, setLikertPoints] = useState<5 | 7>(5);
  const [screeningCount, setScreeningCount] = useState<number>(4);
  const [pilotReview, setPilotReview] = useState<boolean>(true);
  const [ethicsConsent, setEthicsConsent] = useState<boolean>(true);
  const [ethicsAnonymity, setEthicsAnonymity] = useState<boolean>(true);
  const [aiDisclosure, setAiDisclosure] = useState<boolean>(true);

  // Step 5: Sampling & Pre-analysis
  const [qualSampleN, setQualSampleN] = useState<number>(13);
  const [qualSaturationRule, setQualSaturationRule] = useState<boolean>(true);
  const [verbatimTranscription, setVerbatimTranscription] = useState<boolean>(true);
  const [quanSampleN, setQuanSampleN] = useState<number>(318);
  const [cleaningRigor, setCleaningRigor] = useState<CleaningRigor>("strict");

  // Step 7: Limitations acknowledged
  const [acknowledgedLimitations, setAcknowledgedLimitations] = useState<string[]>([
    "cross-sectional",
    "sampling",
  ]);

  // Step 8: Copy state
  const [copied, setCopied] = useState<boolean>(false);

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
      // Fallback CSS fullscreen active
    }
  };

  const handleAnalyzeProblem = () => {
    const nextParsed = parseUserProblem(rawProblem, lang);
    setParsed(nextParsed);
    const matchingPreset = DOMAIN_PRESETS.find((p) => p.domain === nextParsed.domain);
    if (matchingPreset) {
      setSelectedTheories(matchingPreset.recommendedTheories);
    }
  };

  const applyBankTopic = (topic: SimulationBankTopic) => {
    const text = pickTri(lang, topic.problemText);
    setActiveBankTopicId(topic.id);
    setRawProblem(text);
    setParsed({
      rawInput: text,
      domain: topic.domain,
      factorX: pickTri(lang, topic.factorX),
      outcomeY: pickTri(lang, topic.outcomeY),
      population: pickTri(lang, topic.population),
      suggestedMediators: [
        pickTri(lang, topic.mediators[0]),
        pickTri(lang, topic.mediators[1]),
        pickTri(lang, topic.mediators[2]),
      ],
      suggestedModerator: pickTri(lang, topic.moderator),
    });
    setTrack(topic.recommendedTrack);
    setQualDesign(topic.qualDesign);
    setQuanDesign(topic.quanDesign);
    setMixedDesign(topic.mixedDesign);
    setGapType(topic.gapType);
    setSelectedTheories(topic.theories);
    setQuanSampleN(topic.defaultQuanN);
    setQualSampleN(topic.defaultQualN);
    setStep(1);
  };

  const startCustomTopic = () => {
    setActiveBankTopicId(null);
    setStep(1);
  };

  const toggleTheory = (id: string) => {
    setSelectedTheories((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id],
    );
  };

  const toggleLimitation = (id: string) => {
    setAcknowledgedLimitations((prev) =>
      prev.includes(id) ? prev.filter((l) => l !== id) : [...prev, id],
    );
  };

  const simResult = useMemo(
    () =>
      runCascadingSimulation({
        problem: parsed,
        track,
        activeObjectiveIds,
        litStrategy,
        gapType,
        selectedTheories,
        qualDesign,
        quanDesign,
        mixedDesign,
        preRegistered,
        isModelAssembled,
        qualProbes,
        qualTriangulation,
        qualMemberCheck,
        itemsPerConstruct,
        likertPoints,
        screeningCount,
        pilotReview,
        ethicsConsent,
        ethicsAnonymity,
        aiDisclosure,
        qualSampleN,
        qualSaturationRule,
        verbatimTranscription,
        quanSampleN,
        cleaningRigor,
        acknowledgedLimitations,
      }),
    [
      parsed,
      track,
      activeObjectiveIds,
      litStrategy,
      gapType,
      selectedTheories,
      qualDesign,
      quanDesign,
      mixedDesign,
      preRegistered,
      isModelAssembled,
      qualProbes,
      qualTriangulation,
      qualMemberCheck,
      itemsPerConstruct,
      likertPoints,
      screeningCount,
      pilotReview,
      ethicsConsent,
      ethicsAnonymity,
      aiDisclosure,
      qualSampleN,
      qualSaturationRule,
      verbatimTranscription,
      quanSampleN,
      cleaningRigor,
      acknowledgedLimitations,
    ],
  );

  // Auto-generated General Objective + 4 aligned Specific Objectives (RO1-RO4) & Research Questions (RQ1-RQ4)
  const rqRoBundle = useMemo(() => {
    const { factorX: X, outcomeY: Y, population: P, suggestedMediators: M, suggestedModerator: W } = parsed;
    const isMod = track !== "qualitative" && quanDesign === "moderation";
    const isExp = track !== "qualitative" && quanDesign === "experiment";

    const generalObjective =
      track === "qualitative"
        ? tx({
            vi: `Khám phá chiều sâu trải nghiệm và xây dựng khung giải thích cách thức "${X}" định hình "${Y}" trong bối cảnh ${P}, từ đó đề xuất hàm ý thực tiễn.`,
            en: `Explore lived experiences and build an inductive framework explaining how "${X}" shapes "${Y}" among ${P}, and derive practical implications.`,
            zh: `深入探索 ${P} 的亲身体验，构建解释“${X}”如何塑造“${Y}”的归纳理论框架，并提出实践启示。`,
          })
        : isMod
          ? tx({
              vi: `Xác định mức độ tác động của "${X}" đến "${Y}" và kiểm định vai trò điều tiết của "${W}" đối với ${P}, qua đó đề xuất hàm ý quản trị.`,
              en: `Measure the effect of "${X}" on "${Y}" and test the moderating boundary role of "${W}" among ${P}, yielding actionable managerial recommendations.`,
              zh: `测度“${X}”对“${Y}”的影响程度，检验“${W}”在 ${P} 群体中的调节边界作用，并提出管理启示。`,
            })
          : isExp
            ? tx({
                vi: `Kiểm chứng bằng chứng nhân quả thông qua thực nghiệm A/B về tác động của "${X}" lên "${Y}" đối với ${P}, từ đó đề xuất giải pháp ứng dụng.`,
                en: `Establish causal evidence via an A/B experiment testing how manipulating "${X}" changes "${Y}" among ${P}, and derive applied recommendations.`,
                zh: `通过 A/B 情景实验验证操纵“${X}”对 ${P} 群体“${Y}”的因果效应，并提出应用建议。`,
              })
            : tx({
                vi: `Xác định và đo lường cơ chế tác động của "${X}" đến "${Y}" của ${P} thông qua vai trò trung gian song song của "${M[0]}", "${M[1]}" và "${M[2]}", từ đó đề xuất hàm ý quản trị.`,
                en: `Identify and measure how "${X}" drives "${Y}" among ${P} through the parallel mediating roles of "${M[0]}", "${M[1]}", and "${M[2]}", and propose managerial implications.`,
                zh: `识别并量化“${X}”通过“${M[0]}”、“${M[1]}”与“${M[2]}”的并行中介作用影响 ${P} “${Y}”的机制，并提出管理启示。`,
              });

    const pairs = [
      {
        id: "ro1",
        roCode: "RO1",
        rqCode: "RQ1",
        ro: tx({
          vi: `Hệ thống hóa cơ sở lý thuyết và xác định khoảng trống nghiên cứu liên quan đến "${X}" và "${Y}".`,
          en: `Systematize foundational theories and establish the research gap linking "${X}" and "${Y}".`,
          zh: `系统梳理关联“${X}”与“${Y}”的基础理论并明确研究空白。`,
        }),
        rq: tx({
          vi: `Những nền tảng lý thuyết và khoảng trống nào giải thích mối quan hệ giữa "${X}" và "${Y}" trong bối cảnh ${P}?`,
          en: `Which theoretical foundations and gaps explain the link between "${X}" and "${Y}" among ${P}?`,
          zh: `哪些基础理论与研究空白能够解释 ${P} 情境中“${X}”与“${Y}”的关系？`,
        }),
      },
      {
        id: "ro2",
        roCode: "RO2",
        rqCode: "RQ2",
        ro:
          track === "qualitative"
            ? tx({
                vi: `Khám phá các chủ đề nhận thức và cảm xúc cốt lõi khi ${P} tiếp xúc với "${X}".`,
                en: `Uncover core cognitive and emotional themes when ${P} experience "${X}".`,
                zh: `挖掘 ${P} 接触“${X}”时涌现的核心认知与情感主题。`,
              })
            : isMod
              ? tx({
                  vi: `Đo lường tác động trực tiếp của "${X}" đến "${Y}" của ${P}.`,
                  en: `Measure the direct impact of "${X}" on "${Y}" among ${P}.`,
                  zh: `量化“${X}”对 ${P} “${Y}”的直接影响效应。`,
                })
              : tx({
                  vi: `Đo lường tác động của "${X}" đến 3 nhận thức trung gian ("${M[0]}", "${M[1]}", "${M[2]}").`,
                  en: `Measure the impact of "${X}" on the three mediators ("${M[0]}", "${M[1]}", "${M[2]}").`,
                  zh: `量化“${X}”对三大中介变量（“${M[0]}”、“${M[1]}”、“${M[2]}”）的影响。`,
                }),
        rq:
          track === "qualitative"
            ? tx({
                vi: `${P} cảm nhận, diễn giải và phản ứng như thế nào trước "${X}" trong thực tế?`,
                en: `How do ${P} perceive, interpret, and react to "${X}" in practice?`,
                zh: `${P} 在现实情境中如何感知、解读并回应“${X}”？`,
              })
            : isMod
              ? tx({
                  vi: `"${X}" tác động trực tiếp như thế nào và ở mức độ nào đến "${Y}" của ${P}?`,
                  en: `To what extent does "${X}" directly influence "${Y}" among ${P}?`,
                  zh: `“${X}”对 ${P} “${Y}”的直接影响方向与强度如何？`,
                })
              : tx({
                  vi: `"${X}" tác động như thế nào đến "${M[0]}", "${M[1]}" và "${M[2]}" của ${P}?`,
                  en: `How strongly does "${X}" influence "${M[0]}", "${M[1]}", and "${M[2]}" among ${P}?`,
                  zh: `“${X}”如何影响 ${P} 的“${M[0]}”、“${M[1]}”与“${M[2]}”？`,
                }),
      },
      {
        id: "ro3",
        roCode: "RO3",
        rqCode: "RQ3",
        ro:
          track === "qualitative"
            ? tx({
                vi: `Xây dựng mô hình lý thuyết quy nạp lý giải cách các chủ đề chuyển hóa thành "${Y}".`,
                en: `Construct an inductive conceptual model explaining how emergent themes shape "${Y}".`,
                zh: `构建归纳概念模型，阐释涌现主题如何转化为“${Y}”。`,
              })
            : isMod
              ? tx({
                  vi: `Kiểm định vai trò điều tiết của "${W}" trong mối quan hệ giữa "${X}" và "${Y}".`,
                  en: `Test the moderating effect of "${W}" on the relationship between "${X}" and "${Y}".`,
                  zh: `检验“${W}”在“${X}”与“${Y}”关系中的调节效应。`,
                })
              : tx({
                  vi: `Kiểm định vai trò trung gian của "${M[0]}", "${M[1]}", "${M[2]}" và xác định cơ chế chủ đạo dẫn tới "${Y}".`,
                  en: `Test the mediating roles of "${M[0]}", "${M[1]}", and "${M[2]}" and identify which mechanism dominates "${Y}".`,
                  zh: `检验“${M[0]}”、“${M[1]}”、“${M[2]}”的中介作用，并识别驱动“${Y}”的主导机制。`,
                }),
        rq:
          track === "qualitative"
            ? tx({
                vi: `Cơ chế sâu xa nào kết nối trải nghiệm về "${X}" với sự hình thành "${Y}"?`,
                en: `What underlying mechanisms connect lived experiences of "${X}" to "${Y}"?`,
                zh: `哪些深层机制将关于“${X}”的体验与“${Y}”的形成联系起来？`,
              })
            : isMod
              ? tx({
                  vi: `"${W}" làm mạnh lên hay yếu đi tác động của "${X}" đến "${Y}" ở mức độ nào?`,
                  en: `How does "${W}" strengthen or weaken the impact of "${X}" on "${Y}"?`,
                  zh: `“${W}”在多大程度上增强或削弱“${X}”对“${Y}”的影响？`,
                })
              : tx({
                  vi: `"${M[0]}", "${M[1]}" và "${M[2]}" có đóng vai trò trung gian giữa "${X}" và "${Y}" hay không? Cơ chế nào chủ đạo?`,
                  en: `Do "${M[0]}", "${M[1]}", and "${M[2]}" mediate "${X}" → "${Y}", and which pathway dominates?`,
                  zh: `“${M[0]}”、“${M[1]}”与“${M[2]}”是否在“${X}”与“${Y}”之间起中介作用？哪条路径占主导？`,
                }),
      },
      {
        id: "ro4",
        roCode: "RO4",
        rqCode: "RQ4",
        ro: tx({
          vi: `Đề xuất hàm ý quản trị và giải pháp thực tiễn nhằm tối ưu hóa "${X}" và nâng cao "${Y}".`,
          en: `Formulate actionable managerial implications to optimize "${X}" and strengthen "${Y}".`,
          zh: `提出可落地的管理启示与实践方案，以优化“${X}”并提升“${Y}”。`,
        }),
        rq: tx({
          vi: `Tổ chức/doanh nghiệp cần triển khai những giải pháp quản trị nào dựa trên kết quả nghiên cứu để tối ưu "${Y}"?`,
          en: `What managerial actions should organizations adopt based on the findings to improve "${Y}"?`,
          zh: `企业或组织应依据研究发现采取哪些管理措施以优化“${Y}”？`,
        }),
      },
    ];

    return { generalObjective, pairs };
  }, [parsed, track, quanDesign, tx]);

  const toggleObjectivePair = (id: string) => {
    setActiveObjectiveIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const stepLabels = [
    { id: 0, title: tx({ vi: "00. Ngân hàng", en: "00. Topic Bank", zh: "00. 课题库" }) },
    { id: 1, title: tx({ vi: "01. Đề tài & 3 Hướng", en: "01. Topic & Tracks", zh: "01. 选题与路径" }) },
    { id: 2, title: tx({ vi: "02. Tổng quan & Lý thuyết", en: "02. Lit & Theory", zh: "02. 综述与理论" }) },
    { id: 3, title: tx({ vi: "03. Mô hình & Giả thuyết", en: "03. Model & H1–Hk", zh: "03. 模型与假设" }) },
    { id: 4, title: tx({ vi: "04. Công cụ & Đạo đức", en: "04. Scale & Ethics", zh: "04. 工具与伦理" }) },
    { id: 5, title: tx({ vi: "05. Cỡ mẫu & Tiền xử lý", en: "05. Sample & Screen", zh: "05. 抽样与清洗" }) },
    { id: 6, title: tx({ vi: "06. Phân tích Mô phỏng", en: "06. Live Analysis", zh: "06. 动态检验" }) },
    { id: 7, title: tx({ vi: "07. Thảo luận & Hạn chế", en: "07. Discussion", zh: "07. 讨论与局限" }) },
    { id: 8, title: tx({ vi: "08. Phản biện & Công bố", en: "08. Review & Export", zh: "08. 评审与导出" }) },
  ];

  const activeDesignTitle = useMemo(() => {
    if (track === "qualitative") return pickTri(lang, QUAL_DESIGNS.find((d) => d.id === qualDesign)!.title);
    if (track === "quantitative") return pickTri(lang, QUAN_DESIGNS.find((d) => d.id === quanDesign)!.title);
    return pickTri(lang, MIXED_DESIGNS.find((d) => d.id === mixedDesign)!.title);
  }, [track, qualDesign, quanDesign, mixedDesign, lang]);

  const allLiveWarnings = useMemo(() => {
    const extra: { vi: string; en: string; zh: string }[] = [];
    if (selectedTheories.length === 0) {
      extra.push({
        vi: "Chưa chọn Lý thuyết nền ở Bước 2 (Mô hình thiếu cơ sở lý thuyết).",
        en: "No foundational theory selected in Step 2 (Under-theorized model).",
        zh: "第 2 步未选择基础理论（缺乏理论支撑）。",
      });
    }
    if (!ethicsConsent || !ethicsAnonymity) {
      extra.push({
        vi: "Thiếu cam kết Đạo đức (Informed Consent / Ẩn danh) ở Bước 4.",
        en: "Missing Research Ethics safeguards (Consent / Anonymity) in Step 4.",
        zh: "第 4 步缺少科研伦理保障（知情同意/匿名承诺）。",
      });
    }
    return [...extra, ...(simResult.qual?.warnings || []), ...(simResult.quan?.warnings || [])];
  }, [selectedTheories, ethicsConsent, ethicsAnonymity, simResult]);

  const handleCopyBlueprint = async () => {
    const trackName = pickTri(lang, TRACK_OPTIONS.find((t) => t.id === track)!.title);
    const lines = [
      `# ${tx({ vi: "Đề cương Nghiên cứu Chuẩn 8 Bước (Mô phỏng)", en: "8-Step Standard Research Blueprint", zh: "8 步标准科研蓝图（模拟生成）" })}`,
      `1. **${tx({ vi: "Vấn đề & 3 Hướng", en: "Problem & Track", zh: "选题与路径" })}**: ${rawProblem} (${trackName})`,
      `   - X: ${parsed.factorX} | Y: ${parsed.outcomeY} | Population: ${parsed.population}`,
      `   - ${tx({ vi: "Mục tiêu tổng quát", en: "General Objective", zh: "总体研究目标" })}: ${rqRoBundle.generalObjective}`,
      ...rqRoBundle.pairs
        .filter((p) => activeObjectiveIds.includes(p.id))
        .map((p) => `   - ${p.roCode} / ${p.rqCode}: ${p.ro} | ${p.rq}`),
      `2. **${tx({ vi: "Tổng quan & Lý thuyết nền", en: "Lit Review & Theories", zh: "文献与理论" })}**: Strategy = ${litStrategy}, Gap = ${gapType}, Theories = ${selectedTheories.join(", ") || "None"}`,
      `3. **${tx({ vi: "Thiết kế & Giả thuyết", en: "Design & Pre-registration", zh: "设计与假设" })}**: ${activeDesignTitle} (Pre-registered: ${preRegistered ? "Yes" : "No"})`,
      `4. **${tx({ vi: "Công cụ & Đạo đức", en: "Instrument & Ethics", zh: "工具与伦理" })}**: Informed Consent=${ethicsConsent ? "Yes" : "No"}, Anonymity=${ethicsAnonymity ? "Yes" : "No"}, AI Disclosure=${aiDisclosure ? "Yes" : "No"}`,
      `5. **${tx({ vi: "Cỡ mẫu & Tiền xử lý", en: "Sampling & Screening", zh: "抽样与清洗" })}**: ${simResult.qual ? `QUAL n=${qualSampleN}` : ""} ${simResult.quan ? `QUAN N=${quanSampleN} (min ${simResult.quan.minRequiredN}, cleaning=${cleaningRigor})` : ""}`,
      `6. **${tx({ vi: "Kết quả Mô phỏng", en: "Simulated Findings", zh: "模拟结果" })}**: ${simResult.quan ? `α=${simResult.quan.cronbachAlpha}, AVE=${simResult.quan.ave}, HTMT=${simResult.quan.maxHtmt}, CMB=${simResult.quan.harmanCmbPct}%, R²=${simResult.quan.r2Y}` : ""} ${simResult.qual ? `Cohen's κ=${simResult.qual.cohenKappa}, Credibility=${simResult.qual.credibilityScore}/100` : ""}`,
      `7. **${tx({ vi: "Hạn chế đã nhận diện", en: "Acknowledged Limitations", zh: "已识别研究局限" })}**: ${acknowledgedLimitations.join(", ") || "None"}`,
      `8. **${tx({ vi: "Đánh giá & Công bố", en: "Rigor & Publication Tier", zh: "严谨度与发表建议" })}**: ${simResult.rigorScore}/100 (Grade ${simResult.grade}) — ${pickTri(lang, simResult.publicationTier)}`,
    ];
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
      {!isFullscreenMode && <SiteHeader />}

      {/* Compact Full-Width Studio Toolbar & 8-Step Stepper */}
      <div className="shrink-0 w-full border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#080D19]/95 backdrop-blur px-4 sm:px-6 py-2.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-rose-100 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300 text-[11px] font-bold shrink-0">
              <GitBranch size={13} />
              <span>{tx({ vi: "MÔ PHỎNG 8 BƯỚC", en: "8-STEP SIMULATOR", zh: "8 步科研模拟" })}</span>
            </div>
            <h1 className="font-serif font-bold text-sm sm:text-base text-slate-900 dark:text-white truncate">
              {tx({
                vi: "Phòng Mô phỏng Quy trình Nghiên cứu Chuẩn Quốc tế",
                en: "Standard 8-Step Interactive Research Simulator Studio",
                zh: "国际标准 8 步交互式科研全流程模拟工作室",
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
              {copied ? tx({ vi: "Đã chép", en: "Copied", zh: "已复制" }) : tx({ vi: "Blueprint", en: "Blueprint", zh: "导出蓝图" })}
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer transition ${
                isFullscreenMode
                  ? "bg-rose-600 text-white border-rose-600 hover:bg-rose-700"
                  : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-indigo-400"
              }`}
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

        {/* 00 + 8-Step Horizontal Stepper */}
        <div className="mt-2.5 grid grid-cols-3 sm:grid-cols-5 xl:grid-cols-9 gap-1.5">
          {stepLabels.map((s) => {
            const active = step === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setStep(s.id)}
                className={`px-2.5 py-1.5 rounded-xl border text-left text-[11px] font-bold transition cursor-pointer truncate ${
                  active
                    ? s.id === 0
                      ? "bg-rose-600 text-white border-rose-600 shadow-xs"
                      : "bg-slate-900 dark:bg-white text-white dark:text-slate-950 border-slate-900 dark:border-white shadow-xs"
                    : "bg-slate-50 dark:bg-slate-900/70 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-indigo-400"
                }`}
              >
                {s.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* STEP 00: E-COMMERCE SIMULATION BANK MARKETPLACE */}
      {step === 0 ? (
        <SimulationBankView
          activeTopicId={activeBankTopicId}
          onSelectTopic={applyBankTopic}
          onStartCustom={startCustomTopic}
        />
      ) : (
      /* Full-Screen Split Cockpit Workspace (Steps 01–08) */
      <div className="flex-1 min-h-0 w-full grid grid-cols-1 lg:grid-cols-12">
        {/* LEFT / MAIN INTERACTIVE CANVAS */}
        <main className="lg:col-span-8 xl:col-span-9 min-h-0 lg:overflow-y-auto px-4 sm:px-6 py-5 space-y-5">
          {/* ================================================================ */}
          {/* STEP 1: PROBLEM INPUT & 3 TRACKS                                 */}
          {/* ================================================================ */}
          {step === 1 && (
            <div className="space-y-5">
              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5">
                <h2 className="font-bold text-base flex items-center gap-2 mb-3">
                  <Wand2 size={18} className="text-rose-500" />
                  {tx({
                    vi: "Bước 1A. Nhập Vấn đề Nghiên cứu của Bạn (hoặc chọn 1 mẫu nhanh)",
                    en: "Step 1A. Enter Your Research Problem (or choose a quick preset)",
                    zh: "第 1A 步：输入你的研究问题（或选择快速示例模板）",
                  })}
                </h2>

                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {tx({
                      vi: "Bạn có thể chỉnh sửa trực tiếp đề tài bên dưới hoặc quay lại chọn chủ đề khác trong Ngân hàng:",
                      en: "Edit your topic freely below or return to the Simulation Bank to pick another case:",
                      zh: "可在下方自由修改课题，或返回课题库选择其他模拟案例：",
                    })}
                  </span>
                  <button
                    type="button"
                    onClick={() => setStep(0)}
                    className="px-3 py-1 rounded-lg text-[11px] font-bold bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 cursor-pointer hover:bg-rose-100"
                  >
                    {tx({ vi: "← Mở Ngân hàng Mô phỏng (00)", en: "← Browse Topic Bank (00)", zh: "← 打开模拟课题库 (00)" })}
                  </button>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <textarea
                    rows={2}
                    value={rawProblem}
                    onChange={(e) => setRawProblem(e.target.value)}
                    className="flex-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
                  />
                  <button
                    type="button"
                    onClick={handleAnalyzeProblem}
                    className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    <Sparkles size={14} />
                    {tx({ vi: "Phân tích Biến số", en: "Parse Variables", zh: "提取变量" })}
                  </button>
                </div>

                {/* Full Research Variable Taxonomy (Active vs Dimmed N/A) */}
                <div className="mt-4 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-mono uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400">
                      {tx({
                        vi: "Hệ thống các loại Biến trong Mô hình Nghiên cứu (Biến không dùng sẽ hiển thị mờ N/A)",
                        en: "Standard Research Variable Taxonomy (Unused variable types appear dimmed as N/A)",
                        zh: "科研模型全量变量图谱（当前课题未涉及的变量类型将置灰显示 N/A）",
                      })}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">
                      {tx({ vi: "Đối tượng:", en: "Population:", zh: "对象：" })} {parsed.population}
                    </span>
                  </div>

                  {(() => {
                    const hasMediators = track !== "qualitative" && quanDesign === "pls-mediation";
                    const hasModerator = track !== "qualitative" && quanDesign === "moderation";
                    const hasControls = track !== "qualitative";
                    const hasConfounder = track !== "qualitative" && quanDesign === "experiment";
                    return (
                      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2.5">
                        {/* 1. Independent Variable (X) */}
                        <div className="p-3 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800/70">
                          <div className="flex items-center justify-between gap-1 mb-1">
                            <span className="text-[10px] font-mono uppercase text-indigo-700 dark:text-indigo-300 font-bold inline-flex items-center gap-1">
                              {tx({ vi: "1. Biến Độc lập (X / IV)", en: "1. Independent Var (X / IV)", zh: "1. 自变量 (X / IV)" })}
                              <GlossaryLink termKey="independent-var" compact />
                            </span>
                            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-indigo-600 text-white font-bold">ACTIVE</span>
                          </div>
                          <input
                            type="text"
                            value={parsed.factorX}
                            onChange={(e) => setParsed({ ...parsed, factorX: e.target.value })}
                            className="w-full bg-transparent text-xs font-bold text-slate-900 dark:text-white focus:outline-none"
                          />
                          <div className="text-[10px] text-slate-500 mt-0.5">
                            {tx({ vi: "Biến nguyên nhân / tác nhân đầu vào", en: "Causal predictor / input stimulus", zh: "原因变量/外部输入刺激" })}
                          </div>
                        </div>

                        {/* 2. Dependent Variable (Y) */}
                        <div className="p-3 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/70">
                          <div className="flex items-center justify-between gap-1 mb-1">
                            <span className="text-[10px] font-mono uppercase text-emerald-700 dark:text-emerald-300 font-bold inline-flex items-center gap-1">
                              {tx({ vi: "2. Biến Phụ thuộc (Y / DV)", en: "2. Dependent Var (Y / DV)", zh: "2. 因变量 (Y / DV)" })}
                              <GlossaryLink termKey="dependent-var" compact />
                            </span>
                            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-600 text-white font-bold">ACTIVE</span>
                          </div>
                          <input
                            type="text"
                            value={parsed.outcomeY}
                            onChange={(e) => setParsed({ ...parsed, outcomeY: e.target.value })}
                            className="w-full bg-transparent text-xs font-bold text-slate-900 dark:text-white focus:outline-none"
                          />
                          <div className="text-[10px] text-slate-500 mt-0.5">
                            {tx({ vi: "Biến kết quả chính cần giải thích", en: "Primary outcome to explain", zh: "需要解释的核心结果变量" })}
                          </div>
                        </div>

                        {/* 3. Mediating Variables (M) */}
                        <div
                          className={`p-3 rounded-xl border transition ${
                            hasMediators
                              ? "bg-purple-50/60 dark:bg-purple-950/30 border-purple-200 dark:border-purple-800/70"
                              : "bg-slate-100/60 dark:bg-slate-950/30 border-dashed border-slate-300 dark:border-slate-800 opacity-50"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1 mb-1">
                            <span className="text-[10px] font-mono uppercase text-purple-700 dark:text-purple-300 font-bold inline-flex items-center gap-1">
                              {tx({ vi: "3. Biến Trung gian (M)", en: "3. Mediator (M / MV)", zh: "3. 中介变量 (M)" })}
                              <GlossaryLink termKey="mediating-var" compact />
                            </span>
                            <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded font-bold ${hasMediators ? "bg-purple-600 text-white" : "bg-slate-300 dark:bg-slate-800 text-slate-600 dark:text-slate-400"}`}>
                              {hasMediators ? "ACTIVE" : "N/A"}
                            </span>
                          </div>
                          <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                            {hasMediators ? parsed.suggestedMediators.join(" · ") : "N/A"}
                          </div>
                          <div className="text-[10px] text-slate-500 mt-0.5">
                            {tx({ vi: "Cơ chế truyền dẫn X → M → Y", en: "Transmission mechanism X → M → Y", zh: "传导机制 X → M → Y" })}
                          </div>
                        </div>

                        {/* 4. Moderating Variable (W) */}
                        <div
                          className={`p-3 rounded-xl border transition ${
                            hasModerator
                              ? "bg-amber-50/60 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800/70"
                              : "bg-slate-100/60 dark:bg-slate-950/30 border-dashed border-slate-300 dark:border-slate-800 opacity-50"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1 mb-1">
                            <span className="text-[10px] font-mono uppercase text-amber-700 dark:text-amber-300 font-bold inline-flex items-center gap-1">
                              {tx({ vi: "4. Biến Điều tiết (W)", en: "4. Moderator (W / MoV)", zh: "4. 调节变量 (W)" })}
                              <GlossaryLink termKey="moderating-var" compact />
                            </span>
                            <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded font-bold ${hasModerator ? "bg-amber-600 text-white" : "bg-slate-300 dark:bg-slate-800 text-slate-600 dark:text-slate-400"}`}>
                              {hasModerator ? "ACTIVE" : "N/A"}
                            </span>
                          </div>
                          <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                            {hasModerator ? parsed.suggestedModerator : "N/A"}
                          </div>
                          <div className="text-[10px] text-slate-500 mt-0.5">
                            {tx({ vi: "Làm mạnh/yếu tác động X → Y", en: "Strengthens or weakens X → Y", zh: "增强或削弱 X → Y 的边界条件" })}
                          </div>
                        </div>

                        {/* 5. Control Variables (CV) */}
                        <div
                          className={`p-3 rounded-xl border transition ${
                            hasControls
                              ? "bg-sky-50/50 dark:bg-sky-950/25 border-sky-200 dark:border-sky-800/60"
                              : "bg-slate-100/60 dark:bg-slate-950/30 border-dashed border-slate-300 dark:border-slate-800 opacity-50"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1 mb-1">
                            <span className="text-[10px] font-mono uppercase text-sky-700 dark:text-sky-300 font-bold inline-flex items-center gap-1">
                              {tx({ vi: "5. Biến Kiểm soát (CV)", en: "5. Control Var (CV)", zh: "5. 控制变量 (CV)" })}
                              <GlossaryLink termKey="control-var" compact />
                            </span>
                            <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded font-bold ${hasControls ? "bg-sky-600 text-white" : "bg-slate-300 dark:bg-slate-800 text-slate-600 dark:text-slate-400"}`}>
                              {hasControls ? "ACTIVE" : "N/A"}
                            </span>
                          </div>
                          <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                            {hasControls
                              ? tx({ vi: "Tuổi, Giới tính, Thu nhập / Kinh nghiệm", en: "Age, Gender, Income / Tenure", zh: "年龄、性别、收入/经验" })
                              : "N/A"}
                          </div>
                          <div className="text-[10px] text-slate-500 mt-0.5">
                            {tx({ vi: "Giữ cố định để tách tác động thuần", en: "Held constant to isolate net effect", zh: "保持恒定以分离净效应" })}
                          </div>
                        </div>

                        {/* 6. Confounding Variable (Conf.) */}
                        <div
                          className={`p-3 rounded-xl border transition ${
                            hasConfounder
                              ? "bg-rose-50/50 dark:bg-rose-950/25 border-rose-200 dark:border-rose-800/60"
                              : "bg-slate-100/60 dark:bg-slate-950/30 border-dashed border-slate-300 dark:border-slate-800 opacity-50"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1 mb-1">
                            <span className="text-[10px] font-mono uppercase text-rose-700 dark:text-rose-300 font-bold inline-flex items-center gap-1">
                              {tx({ vi: "6. Biến Nhiễu (Confounder)", en: "6. Confounder", zh: "6. 混杂变量" })}
                              <GlossaryLink termKey="confounding-var" compact />
                            </span>
                            <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded font-bold ${hasConfounder ? "bg-rose-600 text-white" : "bg-slate-300 dark:bg-slate-800 text-slate-600 dark:text-slate-400"}`}>
                              {hasConfounder ? "CONTROLLED" : "N/A"}
                            </span>
                          </div>
                          <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                            {hasConfounder
                              ? tx({ vi: "Loại nhiễu qua Phân nhóm A/B", en: "Eliminated via A/B Randomization", zh: "通过 A/B 随机分组消除" })
                              : "N/A"}
                          </div>
                          <div className="text-[10px] text-slate-500 mt-0.5">
                            {tx({ vi: "Gây sai lệch nhân quả nếu không kiểm soát", en: "Distorts causality if uncontrolled", zh: "若不控制会导致伪因果" })}
                          </div>
                        </div>

                        {/* 7. Higher-Order / Instrumental Variable (HOC / IV-2SLS) */}
                        <div className="p-3 rounded-xl border border-dashed border-slate-300 dark:border-slate-800 bg-slate-100/60 dark:bg-slate-950/30 opacity-50">
                          <div className="flex items-center justify-between gap-1 mb-1">
                            <span className="text-[10px] font-mono uppercase text-slate-600 dark:text-slate-400 font-bold inline-flex items-center gap-1">
                              {tx({ vi: "7. Biến Bậc hai / Công cụ", en: "7. Higher-Order / IV-2SLS", zh: "7. 高阶构念 / 工具变量" })}
                              <GlossaryLink termKey="instrumental-var" compact />
                            </span>
                            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-slate-300 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold">
                              N/A
                            </span>
                          </div>
                          <div className="text-xs font-bold text-slate-500">N/A</div>
                          <div className="text-[10px] text-slate-500 mt-0.5">
                            {tx({ vi: "Dành cho mô hình Q1 bậc cao / nội sinh", en: "For Q1 multi-level / endogeneity models", zh: "用于高阶 Q1 / 内生性模型" })}
                          </div>
                        </div>

                        {/* 8. Population / Empirical Context */}
                        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                          <div className="flex items-center justify-between gap-1 mb-1">
                            <span className="text-[10px] font-mono uppercase text-slate-600 dark:text-slate-300 font-bold">
                              {tx({ vi: "8. Đối tượng / Bối cảnh", en: "8. Population / Context", zh: "8. 研究对象与情境" })}
                            </span>
                            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-slate-700 text-white font-bold">SCOPE</span>
                          </div>
                          <input
                            type="text"
                            value={parsed.population}
                            onChange={(e) => setParsed({ ...parsed, population: e.target.value })}
                            className="w-full bg-transparent text-xs font-bold text-slate-900 dark:text-white focus:outline-none"
                          />
                          <div className="text-[10px] text-slate-500 mt-0.5">
                            {tx({ vi: "Phạm vi tổng thể khảo sát / phỏng vấn", en: "Empirical sampling boundary", zh: "实证抽样总体边界" })}
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>

              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5">
                <h2 className="font-bold text-base mb-3 flex items-center gap-2">
                  <GitBranch size={18} className="text-indigo-500" />
                  {tx({
                    vi: "Bước 1B. Chọn 1 trong 3 Hướng Nghiên cứu (Định tính · Định lượng · Mixed Methods)",
                    en: "Step 1B. Choose 1 of 3 Research Tracks (Qualitative · Quantitative · Mixed Methods)",
                    zh: "第 1B 步：选择 3 大研究路径之一（定性 · 定量 · 混合方法）",
                  })}
                </h2>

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
                            <div className="flex items-center gap-1.5">
                              <GlossaryLink termKey={opt.id} compact />
                              <span className="text-[11px] font-mono text-slate-400">{pickTri(lang, opt.duration)}</span>
                            </div>
                          </div>
                          <div className="font-bold text-sm mt-2">{pickTri(lang, opt.title)}</div>
                          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                            {pickTri(lang, opt.summary)}
                          </p>
                        </div>
                        <div className="mt-3 pt-2.5 border-t border-slate-200/70 dark:border-slate-800 text-[11px] text-slate-500">
                          <strong>{tx({ vi: "Đánh đổi:", en: "Trade-off:", zh: "权衡：" })}</strong>{" "}
                          {pickTri(lang, opt.tradeoff)}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* 1C: Interactive Research Objectives (RO) & Research Questions (RQ) Simulator */}
                <div className="mt-5 pt-5 border-t border-slate-200 dark:border-slate-800 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white flex items-center gap-2">
                        <ClipboardCheck size={17} className="text-emerald-500" />
                        {tx({
                          vi: "Bước 1C. Mô phỏng Mục tiêu Nghiên cứu (RO) ↔ Câu hỏi Nghiên cứu (RQ)",
                          en: "Step 1C. Interactive Research Objectives (RO) ↔ Research Questions (RQ) Alignment",
                          zh: "第 1C 步：研究目标（RO）↔ 研究问题（RQ）交互式对齐模拟",
                        })}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {tx({
                          vi: "Mỗi mục tiêu cụ thể phải khớp 1-1 với một câu hỏi nghiên cứu. Bấm bật/tắt từng cặp để kiểm tra tính đầy đủ của đề cương:",
                          en: "Every specific objective must align 1-to-1 with a research question. Toggle pairs on/off to test scope completeness:",
                          zh: "每项具体研究目标都必须与一个研究问题一一对应。点击开关测试研究范围的完整性：",
                        })}
                      </p>
                    </div>
                    <span
                      className={`text-[11px] font-mono font-bold px-2.5 py-1 rounded-full ${
                        activeObjectiveIds.length === 4
                          ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300"
                          : "bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300"
                      }`}
                    >
                      {activeObjectiveIds.length}/4 {tx({ vi: "cặp RO–RQ", en: "RO–RQ pairs", zh: "组 RO–RQ" })}
                    </span>
                  </div>

                  {/* General Objective Card */}
                  <div className="p-3.5 rounded-xl bg-slate-900 dark:bg-slate-950 text-slate-100 border border-slate-800">
                    <div className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold mb-1">
                      {tx({ vi: "Mục tiêu Tổng quát (General Objective)", en: "General Research Objective", zh: "总体研究目标（General Objective）" })}
                    </div>
                    <p className="text-xs sm:text-sm font-medium leading-relaxed">{rqRoBundle.generalObjective}</p>
                  </div>

                  {/* 4 Toggleable RO <-> RQ Alignment Rows */}
                  <div className="space-y-2">
                    {rqRoBundle.pairs.map((pair) => {
                      const active = activeObjectiveIds.includes(pair.id);
                      return (
                        <div
                          key={pair.id}
                          onClick={() => toggleObjectivePair(pair.id)}
                          className={`p-3 rounded-xl border transition cursor-pointer grid grid-cols-1 md:grid-cols-12 gap-2.5 items-start ${
                            active
                              ? "bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800/70"
                              : "bg-slate-100/60 dark:bg-slate-950/30 border-dashed border-slate-300 dark:border-slate-800 opacity-50"
                          }`}
                        >
                          <div className="md:col-span-6 text-xs">
                            <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 mr-1.5">
                              {pair.roCode}
                            </span>
                            <span className="font-semibold text-slate-800 dark:text-slate-100">{pair.ro}</span>
                          </div>
                          <div className="md:col-span-6 text-xs md:border-l md:border-slate-200 dark:md:border-slate-800 md:pl-3 flex items-start justify-between gap-2">
                            <div>
                              <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 mr-1.5">
                                {pair.rqCode}
                              </span>
                              <span className="text-slate-700 dark:text-slate-200">{pair.rq}</span>
                            </div>
                            <span className={`text-xs font-bold shrink-0 ${active ? "text-emerald-600" : "text-slate-400"}`}>
                              {active ? "✓" : "+"}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {activeObjectiveIds.length < 4 && (
                    <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 flex items-center gap-2">
                      <AlertTriangle size={14} className="shrink-0 text-amber-600" />
                      <span>
                        {tx({
                          vi: "Bạn đang tắt bớt cặp Mục tiêu – Câu hỏi. Một đề tài chuẩn nên có đủ cả 4 lớp: (1) Cơ sở lý thuyết, (2) Đo lường/Khám phá tác động, (3) Kiểm định cơ chế trung gian/điều tiết, và (4) Hàm ý quản trị.",
                          en: "Some RO–RQ pairs are disabled. A rigorous thesis/paper covers all 4 layers: (1) Theory, (2) Direct effects/Exploration, (3) Mechanism/Boundary test, and (4) Practical implications.",
                          zh: "部分 RO–RQ 组合未启用。严谨的论文通常涵盖全部 4 层：（1）理论基础，（2）直接效应/探索，（3）中介/调节机制检验，（4）管理启示。",
                        })}
                      </span>
                    </div>
                  )}

                  {/* Quick Interactive RQ Stress-Test Mini-Challenge */}
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
                    <div className="text-[11px] font-bold text-slate-700 dark:text-slate-200">
                      {tx({
                        vi: "Thử thách nhanh: Đâu là Câu hỏi Nghiên cứu đạt chuẩn học thuật cho đề tài này?",
                        en: "Quick Check: Which Research Question meets scholarly standards for this topic?",
                        zh: "快速自测：以下哪个研究问题最符合本课题的学术标准？",
                      })}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-xs">
                      {(
                        [
                          {
                            id: "weak",
                            text: tx({
                              vi: `Tình hình "${parsed.factorX}" hiện nay đang diễn ra như thế nào?`,
                              en: `What is the current situation of "${parsed.factorX}" today?`,
                              zh: `当前“${parsed.factorX}”的现状如何？`,
                            }),
                            fb: tx({
                              vi: "Quá chung chung & chỉ mô tả — thiếu biến kết quả (Y) và cơ chế kiểm định.",
                              en: "Too broad and purely descriptive — missing outcome (Y) and mechanism.",
                              zh: "过于宽泛且仅停留在现状描述，缺少因变量（Y）与机制。",
                            }),
                          },
                          {
                            id: "medium",
                            text: tx({
                              vi: `"${parsed.factorX}" có ảnh hưởng đến "${parsed.outcomeY}" không?`,
                              en: `Does "${parsed.factorX}" affect "${parsed.outcomeY}"?`,
                              zh: `“${parsed.factorX}”是否会影响“${parsed.outcomeY}”？`,
                            }),
                            fb: tx({
                              vi: "Câu hỏi Có/Không quá đơn giản — chưa mở hộp đen cơ chế (Tại sao / Thông qua biến nào).",
                              en: "Simple Yes/No framing — fails to open the explanatory black box.",
                              zh: "简单的是/否提问，未能打开“为何及如何影响”的机制黑箱。",
                            }),
                          },
                          {
                            id: "strong",
                            text: rqRoBundle.pairs[2].rq,
                            fb: tx({
                              vi: "Chính xác! Câu hỏi đo lường rõ mức độ tác động, cơ chế trung gian/điều tiết và bám sát mục tiêu RO3.",
                              en: "Spot on! Quantifies mechanism/boundary conditions and aligns 1-to-1 with RO3.",
                              zh: "非常精准！清晰界定了机制或边界条件，并与研究目标 RO3 严格对齐。",
                            }),
                          },
                        ] as const
                      ).map((opt) => {
                        const picked = rqQuizChoice === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setRqQuizChoice(opt.id)}
                            className={`text-left p-2.5 rounded-xl border transition cursor-pointer ${
                              picked
                                ? opt.id === "strong"
                                  ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500"
                                  : "bg-rose-50 dark:bg-rose-950/40 border-rose-500"
                                : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-indigo-400"
                            }`}
                          >
                            <div className="font-medium text-slate-800 dark:text-slate-100 leading-snug">{opt.text}</div>
                            {picked && (
                              <div className={`mt-1.5 pt-1.5 border-t border-slate-200/60 dark:border-slate-800 text-[11px] font-semibold ${opt.id === "strong" ? "text-emerald-700 dark:text-emerald-300" : "text-rose-700 dark:text-rose-300"}`}>
                                {opt.fb}
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================ */}
          {/* STEP 2: LITERATURE REVIEW, GAP & FOUNDATIONAL THEORIES (NEW!)    */}
          {/* ================================================================ */}
          {step === 2 && (
            <div className="space-y-5">
              {/* 2A: Literature Search Strategy & Gap Type */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
                  <h2 className="font-bold text-base flex items-center gap-2">
                    <BookOpen size={18} className="text-blue-500" />
                    {tx({ vi: "2A. Chiến lược Tổng quan Tài liệu (8 Phương pháp chuẩn)", en: "2A. Literature Review Strategy (8 Standard Types)", zh: "2A. 文献综述策略（8 种标准类型）" })}
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {LIT_STRATEGIES.map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => setLitStrategy(st.id)}
                        className={`w-full text-left p-3 rounded-xl border transition cursor-pointer ${
                          litStrategy === st.id
                            ? st.id === "adhoc"
                              ? "bg-rose-50/80 dark:bg-rose-950/40 border-rose-500"
                              : "bg-blue-50/70 dark:bg-blue-950/40 border-blue-500"
                            : "bg-slate-50/50 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800 hover:border-blue-300"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-xs font-bold">{pickTri(lang, st.title)}</span>
                          <GlossaryLink termKey={st.id} compact />
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-snug">{pickTri(lang, st.desc)}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
                  <h2 className="font-bold text-base flex items-center gap-2">
                    <Sparkles size={18} className="text-amber-500" />
                    {tx({ vi: "2B. Định vị Khoảng trống Nghiên cứu (8 Loại Gap chuẩn Miles)", en: "2B. Research Gap Taxonomy (8 Standard Gap Types)", zh: "2B. 研究空白定位（8 类标准 Gap 体系）" })}
                    <GlossaryLink termKey="research-gap" compact />
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {GAP_TYPES.map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => setGapType(g.id)}
                        className={`text-left p-3 rounded-xl border transition cursor-pointer ${
                          gapType === g.id
                            ? "bg-amber-50/80 dark:bg-amber-950/40 border-amber-500"
                            : "bg-slate-50/50 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800 hover:border-amber-300"
                        }`}
                      >
                        <div className="text-xs font-bold">{pickTri(lang, g.label)}</div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-snug">{pickTri(lang, g.desc)}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* 2C: Foundational Theory Selector */}
              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div>
                    <h2 className="font-bold text-base">
                      {tx({
                        vi: "2C. Chọn Lý thuyết nền (Foundational Theories) để biện luận cho mô hình",
                        en: "2C. Select Foundational Theories Grounding Your Model",
                        zh: "2C. 选择支撑你研究模型的基础理论（Foundational Theories）",
                      })}
                    </h2>
                    <p className="text-xs text-slate-500">
                      {tx({
                        vi: "Khuyến nghị chọn 1–3 lý thuyết kinh điển. Nếu bỏ trống (0 lý thuyết), phản biện sẽ đánh lỗi 'thiếu cơ sở lý thuyết'!",
                        en: "Choose 1–3 established theories. Selecting 0 triggers an 'Under-theorized model' blocker!",
                        zh: "建议选择 1–3 个经典理论。若不选（0 个），模拟审稿将直接提示“缺乏理论基础”！",
                      })}
                    </p>
                  </div>
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                    {selectedTheories.length} {tx({ vi: "đã chọn", en: "selected", zh: "已选" })}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
                  {THEORY_LIBRARY.map((th) => {
                    const isPicked = selectedTheories.includes(th.id);
                    const isDomainFit = th.domains.includes(parsed.domain);
                    return (
                      <button
                        key={th.id}
                        type="button"
                        onClick={() => toggleTheory(th.id)}
                        className={`text-left p-4 rounded-xl border transition cursor-pointer ${
                          isPicked
                            ? "bg-indigo-600 text-white border-indigo-600 shadow-xs"
                            : "bg-slate-50/50 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800 hover:border-indigo-400"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className={`text-xs font-mono font-bold ${isPicked ? "text-indigo-100" : "text-indigo-600 dark:text-indigo-400"}`}>
                            {th.acronym}
                          </span>
                          {isDomainFit && (
                            <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded ${isPicked ? "bg-white/20 text-white" : "bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300"}`}>
                              {tx({ vi: "Phù hợp ngành", en: "Domain Fit", zh: "契合领域" })}
                            </span>
                          )}
                        </div>
                        <div className="font-bold text-sm mt-1">{pickTri(lang, th.name)}</div>
                        <div className={`text-[10px] mt-0.5 ${isPicked ? "text-indigo-200" : "text-slate-400"}`}>{th.citation}</div>
                        <p className={`text-xs mt-1.5 leading-snug ${isPicked ? "text-indigo-100" : "text-slate-500 dark:text-slate-400"}`}>
                          {pickTri(lang, th.summary)}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ================================================================ */}
          {/* STEP 3: DESIGN, DYNAMIC SVG MODEL & HYPOTHESIS PRE-REGISTRATION  */}
          {/* ================================================================ */}
          {step === 3 && (
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-5">
              <div>
                <h2 className="font-bold text-base mb-1 flex items-center gap-2">
                  <Layers size={18} className="text-indigo-500" />
                  {track === "qualitative"
                    ? tx({ vi: "Bước 3. Chọn Thiết kế Định tính & Mệnh đề Khám phá", en: "Step 3. Qualitative Design & Exploratory Propositions", zh: "第 3 步：选择定性设计与探索性命题" })
                    : track === "quantitative"
                      ? tx({ vi: "Bước 3. Thiết kế Mô hình Định lượng & Chốt Giả thuyết", en: "Step 3. Quantitative Model & Hypothesis Pre-Registration", zh: "第 3 步：定量模型设计与研究假设预注册" })
                      : tx({ vi: "Bước 3. Thiết kế Tích hợp Mixed Methods & Chốt Giả thuyết", en: "Step 3. Mixed Methods Sequence & Hypotheses", zh: "第 3 步：混合方法整合设计与研究假设" })}
                </h2>
              </div>

              {/* All 3 Method Families Displayed Together — Inactive Families Dimmed */}
              <div className="space-y-4">
                {(
                  [
                    {
                      groupTrack: "qualitative" as ResearchTrack,
                      label: tx({
                        vi: "Nhóm 1 · Phương pháp Định tính (8 phương pháp)",
                        en: "Group 1 · Qualitative Methods (8 designs)",
                        zh: "第 1 组 · 定性研究方法（8 种）",
                      }),
                      items: QUAL_DESIGNS,
                      gridClass: "sm:grid-cols-2 xl:grid-cols-4",
                    },
                    {
                      groupTrack: "quantitative" as ResearchTrack,
                      label: tx({
                        vi: "Nhóm 2 · Phương pháp Định lượng (3 thiết kế cốt lõi)",
                        en: "Group 2 · Quantitative Designs (3 core models)",
                        zh: "第 2 组 · 定量研究设计（3 种核心模型）",
                      }),
                      items: QUAN_DESIGNS,
                      gridClass: "md:grid-cols-3",
                    },
                    {
                      groupTrack: "mixed" as ResearchTrack,
                      label: tx({
                        vi: "Nhóm 3 · Phương pháp Hỗn hợp (3 trình tự tích hợp)",
                        en: "Group 3 · Mixed Methods Sequences (3 designs)",
                        zh: "第 3 组 · 混合方法整合序列（3 种）",
                      }),
                      items: MIXED_DESIGNS,
                      gridClass: "md:grid-cols-3",
                    },
                  ] as const
                ).map((grp) => {
                  const isGroupActive = track === grp.groupTrack;
                  return (
                    <div
                      key={grp.groupTrack}
                      className={`p-3.5 rounded-xl border transition ${
                        isGroupActive
                          ? "bg-white dark:bg-slate-900 border-indigo-300 dark:border-indigo-800/80"
                          : "bg-slate-100/50 dark:bg-slate-950/30 border-dashed border-slate-300 dark:border-slate-800 opacity-50 hover:opacity-80"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="text-[11px] font-mono uppercase tracking-wider font-bold text-slate-700 dark:text-slate-200">
                          {grp.label}
                        </span>
                        <span
                          className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-full ${
                            isGroupActive
                              ? "bg-indigo-600 text-white"
                              : "bg-slate-300 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                          }`}
                        >
                          {isGroupActive
                            ? tx({ vi: "ĐANG SỬ DỤNG", en: "ACTIVE", zh: "当前使用" })
                            : tx({ vi: "KHÔNG SỬ DỤNG · N/A", en: "NOT USED · N/A", zh: "未使用 · N/A" })}
                        </span>
                      </div>

                      <div className={`grid grid-cols-1 gap-2.5 ${grp.gridClass}`}>
                        {grp.items.map((d) => {
                          const isSel =
                            isGroupActive &&
                            ((grp.groupTrack === "qualitative" && qualDesign === d.id) ||
                              (grp.groupTrack === "quantitative" && quanDesign === d.id) ||
                              (grp.groupTrack === "mixed" && mixedDesign === d.id));
                          return (
                            <button
                              key={d.id}
                              type="button"
                              onClick={() => {
                                if (track !== grp.groupTrack) setTrack(grp.groupTrack);
                                if (grp.groupTrack === "qualitative") setQualDesign(d.id as QualDesignId);
                                else if (grp.groupTrack === "quantitative") setQuanDesign(d.id as QuanDesignId);
                                else setMixedDesign(d.id as MixedDesignId);
                              }}
                              className={`text-left p-3 rounded-xl border transition cursor-pointer ${
                                isSel
                                  ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                                  : isGroupActive
                                    ? "bg-slate-50 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 hover:border-indigo-400"
                                    : "bg-white/60 dark:bg-slate-900/40 border-slate-200/70 dark:border-slate-800/70 hover:border-slate-400"
                              }`}
                            >
                              <div className="flex items-center justify-between gap-1">
                                <span className={`text-[10px] font-mono font-bold ${isSel ? "text-indigo-200" : "text-indigo-600 dark:text-indigo-400"}`}>
                                  {d.methodTag}
                                </span>
                                <GlossaryLink
                                  termKey={d.id === "narrative" ? "narrative-design" : d.id}
                                  compact
                                  className={isSel ? "!text-white hover:!bg-white/20" : ""}
                                />
                              </div>
                              <div className="font-bold text-xs mt-1 leading-snug">{pickTri(lang, d.title)}</div>
                              <p className={`text-[11px] mt-1 leading-snug ${isSel ? "text-indigo-100" : "text-slate-500 dark:text-slate-400"}`}>
                                {pickTri(lang, d.desc)}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>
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

              {/* Interactive Drag-and-Drop Model Assembler (Red/Green Gatekeeper) */}
              <InteractiveModelAssembler
                problem={parsed}
                track={track}
                qualDesign={qualDesign}
                quanDesign={quanDesign}
                onValidChange={setIsModelAssembled}
              />

              {/* Explicit Hypotheses / Pre-Registration Anti-HARKing Box */}
              <div
                className={`p-4 rounded-xl border space-y-2.5 transition-all ${
                  isModelAssembled
                    ? "bg-emerald-50/50 dark:bg-emerald-950/25 border-emerald-300 dark:border-emerald-800/70"
                    : "bg-slate-100/60 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800 opacity-75"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-bold text-indigo-800 dark:text-indigo-300">
                    {track === "qualitative"
                      ? tx({ vi: "Mệnh đề Khám phá ban đầu (Sensitizing Propositions)", en: "Initial Exploratory Propositions", zh: "初始探索性研究命题" })
                      : tx({ vi: "Danh sách Giả thuyết nghiên cứu chốt trước khi thu thập dữ liệu", en: "Pre-Registered Research Hypotheses (Anti-HARKing)", zh: "数据收集前锁定的研究假设（防 HARKing）" })}
                  </div>
                  <label className="inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={preRegistered}
                      onChange={(e) => setPreRegistered(e.target.checked)}
                      className="accent-indigo-600"
                    />
                    {tx({ vi: "Khóa giả thuyết trước khi chạy số (Pre-register)", en: "Lock Hypotheses Before Analysis", zh: "分析前锁定假设（预注册）" })}
                    <GlossaryLink termKey="preregistration" compact />
                    <GlossaryLink termKey="harking" label="HARKing ↗" compact />
                  </label>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {simResult.quan ? (
                    simResult.quan.paths.map((p) => (
                      <div key={p.id} className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                        <span className="font-mono font-bold text-indigo-600 mr-1.5">{p.id}:</span>
                        <span>{p.label} ({p.expectedSign})</span>
                        {p.pathType === "indirect" && (
                          <span className="ml-1.5 text-[9px] font-mono px-1.5 py-0.5 rounded bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300">
                            Mediation
                          </span>
                        )}
                      </div>
                    ))
                  ) : (
                    parsed.suggestedMediators.map((m, i) => (
                      <div key={i} className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                        <span className="font-mono font-bold text-purple-600 mr-1.5">P{i + 1}:</span>
                        <span>{parsed.factorX} ↔ {m} ↔ {parsed.outcomeY}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ================================================================ */}
          {/* STEP 4: INSTRUMENT DESIGN & RESEARCH ETHICS (IRB / CONSENT)      */}
          {/* ================================================================ */}
          {step === 4 && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                {(track === "qualitative" || track === "mixed") && (
                  <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3.5">
                    <h3 className="font-bold text-base text-purple-700 dark:text-purple-400">
                      {tx({ vi: "4A. Dàn bài Phỏng vấn (Pha Định tính)", en: "4A. Interview Protocol (Qualitative)", zh: "4A. 定性访谈提纲设置" })}
                    </h3>
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span>{tx({ vi: "Số câu hỏi mở & gợi mở sâu (Probes)", en: "Open-Ended Probes", zh: "开放式追问数量" })}</span>
                        <span className="font-mono text-purple-600">{qualProbes}</span>
                      </div>
                      <input type="range" min={4} max={14} value={qualProbes} onChange={(e) => setQualProbes(Number(e.target.value))} className="w-full accent-purple-600 cursor-pointer" />
                    </div>
                    <label className="flex items-start gap-2.5 p-3 rounded-xl border border-slate-200 dark:border-slate-800 cursor-pointer text-xs">
                      <input type="checkbox" checked={qualTriangulation} onChange={(e) => setQualTriangulation(e.target.checked)} className="mt-0.5 accent-purple-600" />
                      <span className="inline-flex items-center gap-1.5 flex-wrap"><strong>{tx({ vi: "Kiểm chứng chéo (Triangulation)", en: "Source Triangulation", zh: "资料三角验证" })}</strong><GlossaryLink termKey="triangulation" compact /></span>
                    </label>
                    <label className="flex items-start gap-2.5 p-3 rounded-xl border border-slate-200 dark:border-slate-800 cursor-pointer text-xs">
                      <input type="checkbox" checked={qualMemberCheck} onChange={(e) => setQualMemberCheck(e.target.checked)} className="mt-0.5 accent-purple-600" />
                      <span className="inline-flex items-center gap-1.5 flex-wrap"><strong>{tx({ vi: "Xác nhận người tham gia (Member Checking)", en: "Member Checking", zh: "受访者回访核查" })}</strong><GlossaryLink termKey="member-checking" compact /></span>
                    </label>
                  </div>
                )}

                {(track === "quantitative" || track === "mixed") && (
                  <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3.5">
                    <h3 className="font-bold text-base text-indigo-700 dark:text-indigo-400">
                      {tx({ vi: "4A. Bảng hỏi & Thang đo (Pha Định lượng)", en: "4A. Survey & Scale Setup (Quantitative)", zh: "4A. 定量问卷与量表设置" })}
                    </h3>
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span>{tx({ vi: "Số biến quan sát / 1 khái niệm", en: "Items per Construct", zh: "每潜变量题项数" })}</span>
                        <span className="font-mono text-indigo-600">{itemsPerConstruct}</span>
                      </div>
                      <input type="range" min={3} max={6} value={itemsPerConstruct} onChange={(e) => setItemsPerConstruct(Number(e.target.value))} className="w-full accent-indigo-600 cursor-pointer" />
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold inline-flex items-center gap-1">Likert Scale:<GlossaryLink termKey="likert" compact /></span>
                      <div className="flex gap-2">
                        {([5, 7] as const).map((pt) => (
                          <button key={pt} type="button" onClick={() => setLikertPoints(pt)} className={`px-3 py-1 rounded-lg font-mono font-bold border cursor-pointer ${likertPoints === pt ? "bg-indigo-600 text-white border-indigo-600" : "border-slate-200 dark:border-slate-700"}`}>
                            {pt}-pt
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span>{tx({ vi: "Số câu hỏi gạn lọc đối tượng", en: "Screening Questions", zh: "筛选题数量" })}</span>
                        <span className="font-mono text-indigo-600">{screeningCount}</span>
                      </div>
                      <input type="range" min={0} max={4} value={screeningCount} onChange={(e) => setScreeningCount(Number(e.target.value))} className="w-full accent-indigo-600 cursor-pointer" />
                    </div>
                    <label className="flex items-start gap-2.5 p-3 rounded-xl border border-slate-200 dark:border-slate-800 cursor-pointer text-xs">
                      <input type="checkbox" checked={pilotReview} onChange={(e) => setPilotReview(e.target.checked)} className="mt-0.5 accent-indigo-600" />
                      <span className="inline-flex items-center gap-1.5 flex-wrap"><strong>{tx({ vi: "Khảo sát thử & Tham vấn chuyên gia (Pilot Test)", en: "Expert Review & Pilot Test", zh: "专家评审与预调研" })}</strong><GlossaryLink termKey="pilot-test" compact /></span>
                    </label>
                  </div>
                )}
              </div>

              {/* 4B: Research Ethics & IRB Compliance (NEW!) */}
              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
                <h3 className="font-bold text-base flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                  <ShieldCheck size={18} />
                  {tx({
                    vi: "4B. Đạo đức Nghiên cứu & Bảo vệ Dữ liệu (Research Ethics / IRB)",
                    en: "4B. Research Ethics, Informed Consent & AI Disclosure",
                    zh: "4B. 科研伦理、知情同意与 AI 透明披露",
                  })}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                  <label className="flex items-start gap-2.5 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 cursor-pointer">
                    <input type="checkbox" checked={ethicsConsent} onChange={(e) => setEthicsConsent(e.target.checked)} className="mt-0.5 accent-emerald-600" />
                    <span>
                      <strong className="inline-flex items-center gap-1">{tx({ vi: "Đồng thuận tham gia (Informed Consent)", en: "Informed Consent & Withdraw Right", zh: "知情同意与随时退出权" })}<GlossaryLink termKey="informed-consent" compact /></strong>
                      <span className="block text-slate-500 mt-0.5">{tx({ vi: "Nêu rõ mục đích, không có câu đúng/sai, quyền dừng bất cứ lúc nào.", en: "State purpose, no right/wrong answers, right to stop anytime.", zh: "说明研究目的、无对错之分且可随时退出。" })}</span>
                    </span>
                  </label>
                  <label className="flex items-start gap-2.5 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 cursor-pointer">
                    <input type="checkbox" checked={ethicsAnonymity} onChange={(e) => setEthicsAnonymity(e.target.checked)} className="mt-0.5 accent-emerald-600" />
                    <span>
                      <strong>{tx({ vi: "Ẩn danh & Bảo mật dữ liệu cá nhân", en: "Strict Anonymity & Data Privacy", zh: "严格匿名与隐私保护" })}</strong>
                      <span className="block text-slate-500 mt-0.5">{tx({ vi: "Giảm sai lệch kỳ vọng xã hội (CMB) và tuân thủ quy định bảo vệ dữ liệu.", en: "Reduces Social Desirability Bias (CMB) and complies with privacy rules.", zh: "降低社会期许偏差（CMB）并符合数据隐私法规。" })}</span>
                    </span>
                  </label>
                  <label className="flex items-start gap-2.5 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 cursor-pointer">
                    <input type="checkbox" checked={aiDisclosure} onChange={(e) => setAiDisclosure(e.target.checked)} className="mt-0.5 accent-emerald-600" />
                    <span>
                      <strong>{tx({ vi: "Minh bạch Khai báo AI (APA 7th)", en: "Transparent AI Disclosure (APA 7th)", zh: "透明 AI 使用披露（APA 7th）" })}</strong>
                      <span className="block text-slate-500 mt-0.5">{tx({ vi: "Ghi rõ công cụ hỗ trợ biên tập/ngôn ngữ, không bịa dữ liệu.", en: "Declare any language/coding assistance; never fabricate data.", zh: "如实声明语言润色或代码辅助工具，严禁伪造数据。" })}</span>
                    </span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================ */}
          {/* STEP 5: SAMPLING, DATA CLEANING & PRE-ANALYSIS DIAGNOSTICS       */}
          {/* ================================================================ */}
          {step === 5 && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                {(track === "qualitative" || track === "mixed") && (
                  <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
                    <h3 className="font-bold text-base text-purple-700 dark:text-purple-400">
                      {tx({ vi: "5A. Chọn mẫu & Tiền xử lý Định tính", en: "5A. Qualitative Sampling & Transcription", zh: "5A. 定性抽样与逐字稿预处理" })}
                    </h3>
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span>
                          {tx({ vi: "Số người phỏng vấn (n)", en: "Number of Interviewees (n)", zh: "深度访谈人数 (n)" })}{" "}
                          {simResult.qual && (
                            <span className="text-slate-400">
                              (min ≥ {simResult.qual.minRecommendedN})
                            </span>
                          )}
                        </span>
                        <span
                          className={`font-mono font-bold ${
                            simResult.qual && qualSampleN < simResult.qual.minRecommendedN
                              ? "text-rose-600"
                              : "text-purple-600"
                          }`}
                        >
                          n = {qualSampleN}
                        </span>
                      </div>
                      <input type="range" min={4} max={26} value={qualSampleN} onChange={(e) => setQualSampleN(Number(e.target.value))} className="w-full accent-purple-600 cursor-pointer" />
                    </div>
                    <label className="flex items-start gap-2.5 p-3 rounded-xl border border-slate-200 dark:border-slate-800 cursor-pointer text-xs">
                      <input type="checkbox" checked={qualSaturationRule} onChange={(e) => setQualSaturationRule(e.target.checked)} className="mt-0.5 accent-purple-600" />
                      <span className="inline-flex items-center gap-1.5 flex-wrap"><strong>{tx({ vi: "Quy tắc dừng tại điểm Bão hòa (Data Saturation)", en: "Data Saturation Stopping Rule", zh: "理论饱和度停止准则" })}</strong><GlossaryLink termKey="saturation" compact /></span>
                    </label>
                    <label className="flex items-start gap-2.5 p-3 rounded-xl border border-slate-200 dark:border-slate-800 cursor-pointer text-xs">
                      <input type="checkbox" checked={verbatimTranscription} onChange={(e) => setVerbatimTranscription(e.target.checked)} className="mt-0.5 accent-purple-600" />
                      <span>
                        <strong className="inline-flex items-center gap-1">{tx({ vi: "Gỡ băng nguyên văn & Mã hóa thử (Verbatim + Pilot Coding)", en: "Verbatim Transcription & Pilot Coding", zh: "逐字稿转录与试编码" })}<GlossaryLink termKey="verbatim-transcription" compact /></strong>
                        <span className="block text-slate-500 mt-0.5">{tx({ vi: "Đảm bảo chuẩn hóa bộ mã (Codebook) trước khi mã hóa toàn bộ.", en: "Calibrates the codebook before full thematic analysis.", zh: "在全面编码前校准编码簿，提升信度。" })}</span>
                      </span>
                    </label>
                  </div>
                )}

                {(track === "quantitative" || track === "mixed") && simResult.quan && (
                  <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
                    <h3 className="font-bold text-base text-indigo-700 dark:text-indigo-400">
                      {tx({ vi: "5B. Cỡ mẫu, Làm sạch & Kiểm tra Giả định Dữ liệu", en: "5B. Sample Size, Cleaning & Assumption Screening", zh: "5B. 样本量、数据清洗与前提假设诊断" })}
                    </h3>
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span>
                          {tx({ vi: "Cỡ mẫu hợp lệ (N)", en: "Valid Sample Size (N)", zh: "有效样本量 (N)" })}{" "}
                          <span className="text-slate-400">(min ≥ {simResult.quan.minRequiredN})</span>
                        </span>
                        <span className={`font-mono font-bold ${quanSampleN < simResult.quan.minRequiredN ? "text-rose-600" : "text-emerald-600"}`}>
                          N = {quanSampleN}
                        </span>
                      </div>
                      <input type="range" min={40} max={450} step={5} value={quanSampleN} onChange={(e) => setQuanSampleN(Number(e.target.value))} className="w-full accent-indigo-600 cursor-pointer" />
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      {(
                        [
                          { id: "strict", label: tx({ vi: "Lọc chặt chẽ", en: "Strict Clean", zh: "严格清洗" }) },
                          { id: "moderate", label: tx({ vi: "Lọc vừa phải", en: "Moderate", zh: "中等清洗" }) },
                          { id: "none", label: tx({ vi: "Bỏ qua lọc", en: "Skip Clean", zh: "跳过清洗" }) },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setCleaningRigor(opt.id)}
                          className={`py-2 px-2 rounded-xl text-xs font-bold border cursor-pointer transition ${
                            cleaningRigor === opt.id
                              ? opt.id === "none" ? "bg-rose-600 text-white border-rose-600" : "bg-emerald-600 text-white border-emerald-600"
                              : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>

                    {/* Pre-analysis Descriptive & Assumption Strip */}
                    <div className="grid grid-cols-3 gap-2 font-mono text-[11px] pt-2 border-t border-slate-100 dark:border-slate-800">
                      <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                        <div className="text-[9px] text-slate-400">Mean (Likert {likertPoints})</div>
                        <div className="font-bold text-slate-800 dark:text-slate-100">{simResult.quan.meanScore}</div>
                      </div>
                      <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                        <div className="text-[9px] text-slate-400 flex items-center justify-between gap-1">
                          <span>Skewness (±2)</span>
                          <GlossaryLink termKey="skewness-kurtosis" compact />
                        </div>
                        <div className={`font-bold ${cleaningRigor === "none" ? "text-rose-600" : "text-emerald-600"}`}>{simResult.quan.skewnessRange}</div>
                      </div>
                      <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                        <div className="text-[9px] text-slate-400 flex items-center justify-between gap-1">
                          <span>Missing Data</span>
                          <GlossaryLink termKey="missing-data" compact />
                        </div>
                        <div className={`font-bold ${simResult.quan.missingPct > 5 ? "text-rose-600" : "text-emerald-600"}`}>{simResult.quan.missingPct}%</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ================================================================ */}
          {/* STEP 6: LIVE ANALYSIS & SIMULATION RESULTS                       */}
          {/* ================================================================ */}
          {step === 6 && (() => {
            const qualCard = simResult.qual ? (
              <div key="qual-card" className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-bold text-base text-purple-700 dark:text-purple-400 flex items-center gap-2">
                    <BarChart3 size={18} />
                    {tx({ vi: "Kết quả Định tính: Đường cong Bão hòa & Độ tin cậy", en: "Qualitative Output: Saturation Curve & Trustworthiness", zh: "定性模拟结果：理论饱和度曲线与可信度" })}
                  </h3>
                  <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 font-bold inline-flex items-center gap-1">
                    Cohen&apos;s κ = {simResult.qual.cohenKappa}
                    <GlossaryLink termKey="kappa" compact />
                  </span>
                </div>

                {/* Method-Specific Qualitative Deliverable Card */}
                <div className="p-3.5 rounded-xl bg-purple-50/70 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800/70 text-xs">
                  <div className="font-bold text-purple-900 dark:text-purple-200">
                    {pickTri(lang, simResult.qual.deliverableTitle)}
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 mt-0.5">
                    {pickTri(lang, simResult.qual.deliverableSummary)}
                  </p>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
                  <div className="xl:col-span-7 p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <svg viewBox="0 0 460 145" className="w-full h-auto">
                      {simResult.qual.saturationCurve.map((pt, idx) => {
                        const bw = Math.max(8, Math.floor(400 / simResult.qual!.saturationCurve.length) - 4);
                        const x = 30 + idx * (bw + 4);
                        const h = Math.min(100, pt.newCodes * 11);
                        return (
                          <g key={pt.interview}>
                            <rect x={x} y={115 - h} width={bw} height={Math.max(2, h)} rx="3" className={pt.newCodes === 0 ? "fill-emerald-500" : "fill-purple-500"} />
                            <text x={x + bw / 2} y="132" textAnchor="middle" className="fill-slate-400 text-[8px] font-mono">{pt.interview}</text>
                          </g>
                        );
                      })}
                    </svg>
                  </div>
                  <div className="xl:col-span-5 space-y-2.5">
                    {[
                      { label: "Credibility", key: "credibility", score: simResult.qual.credibilityScore },
                      { label: "Transferability", key: "transferability", score: simResult.qual.transferabilityScore },
                      { label: "Dependability", key: "dependability", score: simResult.qual.dependabilityScore },
                      { label: "Confirmability", key: "confirmability", score: simResult.qual.confirmabilityScore },
                    ].map((c) => (
                      <div key={c.label}>
                        <div className="flex justify-between text-xs font-semibold mb-1">
                          <span className="inline-flex items-center gap-1">{c.label}<GlossaryLink termKey={c.key} compact /></span>
                          <span className="font-mono">{c.score}/100</span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                          <div className={`h-full rounded-full ${c.score >= 75 ? "bg-emerald-500" : "bg-amber-500"}`} style={{ width: `${c.score}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : null;

            const quanCard = simResult.quan ? (
              <div key="quan-card" className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-bold text-base text-indigo-700 dark:text-indigo-400 flex items-center gap-2">
                    <BarChart3 size={18} />
                    {tx({
                      vi: `Kết quả Định lượng (N = ${quanSampleN}, R² = ${(simResult.quan.r2Y * 100).toFixed(1)}%)`,
                      en: `Quantitative Results (N = ${quanSampleN}, R² = ${(simResult.quan.r2Y * 100).toFixed(1)}%)`,
                      zh: `定量模拟结果（N = ${quanSampleN}，R² = ${(simResult.quan.r2Y * 100).toFixed(1)}%）`,
                    })}
                  </h3>
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${simResult.quan.measurementPassed ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300" : "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300"}`}>
                    {simResult.quan.measurementPassed ? tx({ vi: "Đo lường: ĐẠT", en: "Measurement: PASSED", zh: "测量模型：通过" }) : tx({ vi: "Đo lường: KHÔNG ĐẠT", en: "Measurement: FAILED", zh: "测量模型：未通过" })}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 font-mono text-xs">
                  {[
                    { name: "Alpha (≥0.70)", key: "alpha", val: simResult.quan.cronbachAlpha.toFixed(3), ok: simResult.quan.cronbachAlpha >= 0.7 },
                    { name: "AVE (≥0.50)", key: "ave", val: simResult.quan.ave.toFixed(3), ok: simResult.quan.ave >= 0.5 },
                    { name: "HTMT (<0.85)", key: "htmt", val: simResult.quan.maxHtmt.toFixed(3), ok: simResult.quan.maxHtmt < 0.85 },
                    { name: "CMB (<50%)", key: "cmb", val: `${simResult.quan.harmanCmbPct}%`, ok: simResult.quan.harmanCmbPct < 50 },
                    { name: "VIF (<3.0)", key: "vif", val: simResult.quan.maxVif.toFixed(2), ok: simResult.quan.maxVif < 3.0 },
                    { name: "SRMR (<0.08)", key: "srmr", val: simResult.quan.srmr.toFixed(3), ok: simResult.quan.srmr < 0.08 },
                  ].map((m) => (
                    <div key={m.name} className={`p-3 rounded-xl border ${m.ok ? "bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800" : "bg-rose-50/70 dark:bg-rose-950/30 border-rose-300 dark:border-rose-800"}`}>
                      <div className="text-[10px] text-slate-500 flex items-center justify-between gap-1">
                        <span>{m.name}</span>
                        <GlossaryLink termKey={m.key} compact />
                      </div>
                      <div className={`text-base font-bold mt-0.5 ${m.ok ? "text-emerald-600" : "text-rose-600"}`}>{m.val}</div>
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
                        <th className="py-2 text-right hidden sm:table-cell">95% CI</th>
                        <th className="py-2 text-right">Result</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                      {simResult.quan.paths.map((p) => (
                        <tr key={p.id} className={p.pathType === "indirect" ? "bg-purple-50/30 dark:bg-purple-950/10" : ""}>
                          <td className="py-2.5 font-semibold">
                            <span className="font-mono text-indigo-600 mr-1.5">{p.id}</span>
                            {p.label}
                            {p.pathType === "indirect" && (
                              <span className="ml-1.5 text-[9px] px-1.5 py-0.5 rounded bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 font-mono">
                                Indirect
                              </span>
                            )}
                            {p.isType2Warning && (
                              <span className="ml-2 inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 font-mono">
                                Type II Error (N too small!)
                                <GlossaryLink termKey="type-ii" compact />
                              </span>
                            )}
                          </td>
                          <td className="py-2.5 text-right font-mono">{p.beta.toFixed(3)}</td>
                          <td className="py-2.5 text-right font-mono text-slate-500">{p.se.toFixed(3)}</td>
                          <td className="py-2.5 text-right font-mono">{p.tStat.toFixed(3)}</td>
                          <td className="py-2.5 text-right font-mono">{p.pValue < 0.001 ? "< 0.001" : p.pValue.toFixed(3)}</td>
                          <td className="py-2.5 text-right font-mono text-[11px] text-slate-500 hidden sm:table-cell">
                            [{p.ciLow.toFixed(3)}, {p.ciHigh.toFixed(3)}]
                          </td>
                          <td className="py-2.5 text-right">
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${p.supported ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300" : "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300"}`}>
                              {p.supported ? tx({ vi: "Chấp nhận", en: "Supported", zh: "支持" }) : tx({ vi: "Bác bỏ", en: "Rejected", zh: "未支持" })}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : null;

            return (
              <div className="space-y-5">
                {/* Mixed Methods Dynamic Sequence Banner & Ordering */}
                {track === "mixed" && simResult.qual && simResult.quan && (
                  <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-950 to-purple-950 text-white border border-indigo-800 space-y-1.5">
                    <div className="text-[10px] font-mono uppercase tracking-widest text-amber-300 font-bold">
                      {mixedDesign === "exploratory-seq"
                        ? tx({ vi: "TRÌNH TỰ KHÁM PHÁ: PHA 1 ĐỊNH TÍNH → CẦU NỐI THANG ĐO → PHA 2 ĐỊNH LƯỢNG", en: "EXPLORATORY SEQUENCE: PHASE 1 QUAL → SCALE BRIDGE → PHASE 2 QUAN", zh: "探索性序列：第 1 阶段定性 → 量表修订桥 → 第 2 阶段定量" })
                        : mixedDesign === "explanatory-seq"
                          ? tx({ vi: "TRÌNH TỰ GIẢI THÍCH: PHA 1 ĐỊNH LƯỢNG → PHÁT HIỆN BÁC BỎ → PHA 2 ĐỊNH TÍNH GIẢI MÃ", en: "EXPLANATORY SEQUENCE: PHASE 1 QUAN → ANOMALY/NULL → PHASE 2 QUAL EXPLAINS WHY", zh: "解释性序列：第 1 阶段定量 → 识别未支持路径 → 第 2 阶段定性深挖原因" })
                          : tx({ vi: "HỘI TỤ SONG SONG: ĐỐI CHIẾU JOINT DISPLAY (QUAL + QUAN)", en: "CONVERGENT PARALLEL: JOINT DISPLAY TRIANGULATION (QUAL + QUAN)", zh: "收敛并行设计：定性 + 定量联合展示表（Joint Display）" })}
                    </div>
                    <p className="text-xs text-slate-200 leading-relaxed">
                      {mixedDesign === "exploratory-seq"
                        ? tx({ vi: "Pha 1 phỏng vấn đã giúp hiệu chỉnh câu hỏi rõ nghĩa hơn, nhờ đó AVE và Cronbach's Alpha ở Pha 2 tăng lên rõ rệt (+0.03).", en: "Phase 1 interviews refined ambiguous items, boosting Phase 2 AVE and Cronbach's Alpha (+0.03).", zh: "第 1 阶段访谈优化了题项表述，直接提升了第 2 阶段的 AVE 与信度（+0.03）。" })
                        : mixedDesign === "explanatory-seq"
                          ? tx({ vi: "Pha 1 định lượng được hiển thị trước để xác định đường dẫn không có ý nghĩa (vd: H5); Pha 2 phỏng vấn sâu phía dưới giải thích cơ chế 'điều kiện nền tảng' đứng sau kết quả đó.", en: "Phase 1 quantitative results appear first to flag null paths (e.g., H5); Phase 2 interviews below explain the underlying hygiene-factor mechanism.", zh: "第 1 阶段定量先定位不显著路径（如 H5），随后第 2 阶段定性访谈专门解释其背后的深层机理。" })
                          : tx({ vi: "Dữ liệu định tính và định lượng được thu thập song song và đối chiếu trực diện trong Bảng Joint Display bên dưới.", en: "Qualitative and quantitative strands are merged side-by-side in the Joint Display below.", zh: "定性与定量证据在下方联合展示表中进行并排交叉验证。" })}
                    </p>
                  </div>
                )}

                {/* Convergent Joint Display Table */}
                {track === "mixed" && mixedDesign === "convergent" && simResult.qual && simResult.quan && (
                  <div className="rounded-2xl bg-white dark:bg-slate-900 border border-emerald-300 dark:border-emerald-800 p-5 overflow-x-auto">
                    <h4 className="font-bold text-sm text-emerald-700 dark:text-emerald-400 mb-3 inline-flex items-center gap-1.5">
                      {tx({ vi: "Bảng Đối chiếu Hội tụ (Joint Display: QUAL + QUAN)", en: "Convergent Joint Display Matrix (QUAL + QUAN)", zh: "收敛联合展示矩阵（Joint Display）" })}
                      <GlossaryLink termKey="joint-display" compact />
                    </h4>
                    <table className="w-full text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 font-mono">
                          <th className="py-2 text-left">{tx({ vi: "Chủ đề / Biến", en: "Theme / Construct", zh: "主题 / 构念" })}</th>
                          <th className="py-2 text-left">{tx({ vi: "Bằng chứng Định tính", en: "Qualitative Evidence", zh: "定性访谈证据" })}</th>
                          <th className="py-2 text-left">{tx({ vi: "Bằng chứng Định lượng", en: "Quantitative Evidence", zh: "定量统计证据" })}</th>
                          <th className="py-2 text-right">{tx({ vi: "Kết luận Hội tụ", en: "Meta-Inference", zh: "整合结论" })}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                        {simResult.qual.emergentThemes.slice(0, 3).map((th, idx) => {
                          const matchPath = simResult.quan!.paths[idx + 3] || simResult.quan!.paths[idx];
                          const isConv = matchPath ? matchPath.supported : true;
                          return (
                            <tr key={th.code}>
                              <td className="py-2.5 font-bold">{th.name}</td>
                              <td className="py-2.5 text-slate-600 dark:text-slate-300 font-mono">{th.quoteCount} quotes ({th.code})</td>
                              <td className="py-2.5 font-mono">
                                {matchPath ? `β = ${matchPath.beta.toFixed(3)}, p = ${matchPath.pValue < 0.001 ? "<0.001" : matchPath.pValue.toFixed(3)}` : "—"}
                              </td>
                              <td className="py-2.5 text-right">
                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${isConv ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300" : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"}`}>
                                  {isConv
                                    ? tx({ vi: "Hội tụ (Convergent)", en: "Convergent", zh: "高度收敛" })
                                    : tx({ vi: "Phân kỳ — Cần giải mã", en: "Divergent — Nuance", zh: "存在分歧—需深挖" })}
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Order Phase 1 & Phase 2 dynamically according to Mixed Methods sequence */}
                {track === "mixed" && mixedDesign === "explanatory-seq" ? (
                  <>
                    {quanCard}
                    {qualCard}
                  </>
                ) : (
                  <>
                    {qualCard}
                    {quanCard}
                  </>
                )}
              </div>
            );
          })()}

          {/* ================================================================ */}
          {/* STEP 7: DISCUSSION, LIMITATIONS & MANAGERIAL IMPLICATIONS (NEW!) */}
          {/* ================================================================ */}
          {step === 7 && (
            <div className="space-y-5">
              {/* 7A: Theoretical Discussion & Null Finding Interpretation */}
              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
                <h2 className="font-bold text-base flex items-center gap-2">
                  <Lightbulb size={18} className="text-amber-500" />
                  {tx({ vi: "7A. Thảo luận Lý thuyết & Xử lý Giả thuyết Bị bác bỏ", en: "7A. Theoretical Discussion & Interpreting Null Findings", zh: "7A. 理论讨论与未支持假设的学术解读" })}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed">
                  <div className="p-4 rounded-xl bg-blue-50/60 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800">
                    <div className="font-bold text-blue-800 dark:text-blue-300 mb-1">
                      {pickTri(lang, simResult.litArtifact.title)}
                    </div>
                    <p className="text-slate-700 dark:text-slate-200">
                      {pickTri(lang, simResult.litArtifact.summary)}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
                    <div className="font-bold text-emerald-800 dark:text-emerald-300 mb-1">
                      {tx({ vi: "Đóng góp giải quyết Khoảng trống (Từ Bước 2B)", en: "Research Gap Contribution (From Step 2B)", zh: "填补研究空白的学术贡献（联动第 2B 步）" })}
                    </div>
                    <p className="text-slate-700 dark:text-slate-200">
                      {pickTri(lang, simResult.gapResolution)}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800">
                    <div className="font-bold text-indigo-800 dark:text-indigo-300 mb-1">
                      {tx({ vi: "Đối chiếu với Lý thuyết nền đã chọn", en: "Dialogue with Selected Theories", zh: "与所选基础理论对话" })}
                    </div>
                    <p className="text-slate-700 dark:text-slate-200">
                      {tx({
                        vi: `Kết quả khẳng định khung lý thuyết (${selectedTheories.join(", ") || "chưa chọn"}) trong bối cảnh ${parsed.population}: "${parsed.factorX}" chuyển hóa mạnh sang "${parsed.outcomeY}" thông qua các cơ chế giá trị thực chất hơn là tác động trực tiếp đơn thuần.`,
                        en: `Results refine (${selectedTheories.join(", ") || "none selected"}) among ${parsed.population}: "${parsed.factorX}" converts into "${parsed.outcomeY}" primarily through substantive value mechanisms.`,
                        zh: `研究结果在 ${parsed.population} 情境中深化了（${selectedTheories.join("、") || "未选理论"}）：“${parsed.factorX}”主要通过实质价值机制转化为“${parsed.outcomeY}”。`,
                      })}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-amber-50/60 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
                    <div className="font-bold text-amber-800 dark:text-amber-300 mb-1">
                      {tx({ vi: "Giá trị khoa học của Giả thuyết không có ý nghĩa (p > 0,05)", en: "Why Null Findings Are Valuable (Never P-Hack!)", zh: "不显著结果的学术价值（严禁篡改 p 值）" })}
                    </div>
                    <p className="text-slate-700 dark:text-slate-200">
                      {tx({
                        vi: `Nếu đường dẫn qua "${parsed.suggestedMediators[1]}" không đạt ý nghĩa thống kê, điều đó gợi mở vai trò "điều kiện nền tảng" (Hygiene Factor) thay vì động lực chuyển đổi trực tiếp — một đóng góp phản biện quý giá!`,
                        en: `When "${parsed.suggestedMediators[1]}" shows a null direct path, it reveals a baseline "Hygiene Factor" boundary condition rather than a direct conversion trigger — a valuable theoretical nuance!`,
                        zh: `当“${parsed.suggestedMediators[1]}”的直接路径不显著时，恰恰揭示了其作为“基础保健因素”而非直接转化驱动力的理论边界条件！`,
                      })}
                    </p>
                  </div>
                </div>
              </div>

              {/* 7B: Interactive Limitations & Future Research Selector */}
              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-bold text-base">
                    {tx({ vi: "7B. Nhận diện Hạn chế Nghiên cứu & Hướng Nghiên cứu Tiếp theo", en: "7B. Honest Limitations & Future Research Agenda", zh: "7B. 客观识别研究局限与未来研究方向" })}
                  </h3>
                  <span className="text-xs font-mono text-slate-500">{acknowledgedLimitations.length}/4</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {LIMITATION_OPTIONS.map((lim) => {
                    const checked = acknowledgedLimitations.includes(lim.id);
                    return (
                      <button
                        key={lim.id}
                        type="button"
                        onClick={() => toggleLimitation(lim.id)}
                        className={`text-left p-3.5 rounded-xl border transition cursor-pointer ${
                          checked
                            ? "bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-400"
                            : "bg-slate-50/50 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800 hover:border-emerald-300"
                        }`}
                      >
                        <div className="text-xs font-bold flex items-center justify-between gap-2">
                          <span>{pickTri(lang, lim.label)}</span>
                          <span>{checked ? "✓" : "+"}</span>
                        </div>
                        {checked && (
                          <div className="mt-2 pt-2 border-t border-emerald-200/70 dark:border-emerald-800/60 text-[11px] text-emerald-800 dark:text-emerald-300">
                            → {pickTri(lang, lim.futureDirection)}
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ================================================================ */}
          {/* STEP 8: PEER REVIEW, PUBLICATION STRATEGY & EXPORT               */}
          {/* ================================================================ */}
          {step === 8 && (
            <div className="space-y-5">
              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                      <Award size={26} />
                    </div>
                    <div>
                      <h2 className="font-serif text-xl font-bold">
                        {tx({ vi: "Bước 8. Thẩm định Phản biện & Chiến lược Công bố", en: "Step 8. Peer-Review Audit & Publication Strategy", zh: "第 8 步：同行评审诊断与期刊发表策略" })}
                      </h2>
                      <p className="text-xs text-slate-500">{parsed.factorX} → {parsed.outcomeY} ({parsed.population})</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-mono font-extrabold text-indigo-600 dark:text-indigo-400">{simResult.rigorScore}/100</div>
                    <div className="text-xs font-mono text-slate-500">Grade {simResult.grade}</div>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-indigo-50/80 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 text-xs font-semibold text-indigo-900 dark:text-indigo-200 mb-4">
                  {tx({ vi: "Mục tiêu công bố khuyến nghị:", en: "Recommended Target Outlet:", zh: "建议投稿/发表级别：" })}{" "}
                  {pickTri(lang, simResult.publicationTier)}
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
                    {tx({ vi: "Hoàn thành đủ 8 bước chuẩn", en: "All 8 Standard Steps Complete", zh: "已完成全部 8 个标准步骤" })}
                  </div>
                  <h3 className="font-serif text-xl font-bold mt-1">
                    {tx({ vi: "Sao chép Đề cương 8 Bước (Markdown)", en: "Copy Complete 8-Step Blueprint (Markdown)", zh: "复制完整 8 步科研蓝图（Markdown）" })}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleCopyBlueprint}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shrink-0 cursor-pointer transition"
                >
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  {copied ? tx({ vi: "Đã sao chép!", en: "Copied!", zh: "已复制！" }) : tx({ vi: "Sao chép Blueprint", en: "Copy Blueprint", zh: "复制研究蓝图" })}
                </button>
              </div>
            </div>
          )}
        </main>

        {/* RIGHT LIVE TELEMETRY SIDEBAR */}
        <aside className="lg:col-span-4 xl:col-span-3 min-h-0 lg:overflow-y-auto border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#080D19]/80 p-4 sm:p-5 space-y-4">
          <div className="p-2.5 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 text-[11px] text-amber-900 dark:text-amber-200 leading-snug">
            <strong>{tx({ vi: "Ví dụ mô phỏng:", en: "Illustrative Only:", zh: "模拟示例：" })}</strong>{" "}
            {tx({
              vi: "Số liệu dùng để minh họa quy trình học thuật; các bộ tình huống chuẩn bài báo Q1 sẽ được bổ sung dần.",
              en: "Figures illustrate research mechanics; real Q1 journal cases will be added soon.",
              zh: "数据仅作科研流程教学演示，真实 Q1 论文案例将陆续上线。",
            })}
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider font-bold text-indigo-600 dark:text-indigo-400">
              <Activity size={14} />
              <span>{tx({ vi: "Bảng Điều khiển Trực tiếp", en: "Live Telemetry", zh: "实时模拟遥测" })}</span>
            </div>
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              {track}
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1.5 text-xs">
            <div className="font-bold text-slate-900 dark:text-white leading-snug">
              {parsed.factorX} <span className="text-indigo-500">→</span> {parsed.outcomeY}
            </div>
            <div className="text-[11px] text-slate-500">{parsed.population}</div>
            <div className="pt-1.5 border-t border-slate-200/70 dark:border-slate-800 flex flex-wrap gap-1">
              {selectedTheories.map((t) => (
                <span key={t} className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold">
                  {t}
                </span>
              ))}
              {selectedTheories.length === 0 && (
                <span className="text-[10px] text-rose-500 font-bold">{tx({ vi: "Chưa chọn lý thuyết", en: "No theory", zh: "未选理论" })}</span>
              )}
            </div>
            <div className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">{activeDesignTitle}</div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <div className="flex justify-between text-xs font-bold mb-1.5">
              <span>{tx({ vi: "Điểm Chặt chẽ 8 Bước", en: "8-Step Rigor Score", zh: "8 步严谨度评分" })}</span>
              <span className="font-mono">{simResult.rigorScore}/100 ({simResult.grade})</span>
            </div>
            <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${simResult.rigorScore >= 85 ? "bg-emerald-500" : simResult.rigorScore >= 70 ? "bg-amber-500" : "bg-rose-500"}`}
                style={{ width: `${simResult.rigorScore}%` }}
              />
            </div>
          </div>

          {simResult.quan && (
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="text-[10px] font-mono uppercase text-indigo-500 font-bold">
                {tx({ vi: "Chỉ số Định lượng Trực tiếp", en: "Quantitative Live Metrics", zh: "定量实时指标" })}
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
                  <div className="text-[9px] text-slate-400">R² / Ethics</div>
                  <div className={`font-bold ${ethicsConsent && ethicsAnonymity ? "text-emerald-600" : "text-rose-600"}`}>
                    {(simResult.quan.r2Y * 100).toFixed(1)}% / {ethicsConsent && ethicsAnonymity ? "OK" : "FAIL"}
                  </div>
                </div>
              </div>
            </div>
          )}

          {simResult.qual && (
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="text-[10px] font-mono uppercase text-purple-500 font-bold">
                {tx({ vi: "Chỉ số Định tính Trực tiếp", en: "Qualitative Live Metrics", zh: "定性实时指标" })}
              </div>
              <div className="grid grid-cols-2 gap-2 font-mono text-[11px]">
                <div className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800">
                  <div className="text-[9px] text-slate-400">Interviews (n / min)</div>
                  <div className={`font-bold ${qualSampleN < simResult.qual.minRecommendedN ? "text-rose-600" : "text-emerald-600"}`}>
                    {qualSampleN} / {simResult.qual.minRecommendedN}
                  </div>
                </div>
                <div className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800">
                  <div className="text-[9px] text-slate-400">Cohen&apos;s κ</div>
                  <div className="font-bold text-purple-600 dark:text-purple-400">{simResult.qual.cohenKappa}</div>
                </div>
              </div>
            </div>
          )}

          <div className="space-y-2">
            <div className="text-[10px] font-mono uppercase text-slate-400 font-bold">
              {tx({ vi: `Cảnh báo hệ quả (${allLiveWarnings.length})`, en: `Cascading Alerts (${allLiveWarnings.length})`, zh: `因果预警 (${allLiveWarnings.length})` })}
            </div>
            {allLiveWarnings.length === 0 ? (
              <div className="p-3 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
                <CheckCircle2 size={14} className="shrink-0" />
                <span>{tx({ vi: "Đạt toàn bộ chuẩn phương pháp 8 bước!", en: "Passes all 8-step rigor checks!", zh: "已通过全部 8 步方法论核查！" })}</span>
              </div>
            ) : (
              allLiveWarnings.map((w, i) => (
                <div key={i} className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-[11px] text-rose-800 dark:text-rose-200 leading-relaxed flex items-start gap-1.5">
                  <AlertTriangle size={13} className="shrink-0 mt-0.5 text-rose-600" />
                  <span>{pickTri(lang, w)}</span>
                </div>
              ))
            )}
          </div>

          {step !== 6 && (
            <button
              type="button"
              onClick={() => setStep(6)}
              className="w-full py-2.5 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition"
            >
              <RefreshCw size={13} />
              {tx({ vi: "Xem Kết quả Phân tích (Bước 6)", en: "Jump to Analysis Results (Step 6)", zh: "查看分析结果（第 6 步）" })}
            </button>
          )}
        </aside>
      </div>
      )}

      {/* Pinned Bottom Full-Width Action Bar */}
      <footer className="shrink-0 w-full border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#080D19]/95 px-4 sm:px-6 py-2.5 flex items-center justify-between">
        <button
          type="button"
          disabled={step === 0}
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold disabled:opacity-40 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800"
        >
          <ArrowLeft size={14} />
          {tx({ vi: "Bước trước", en: "Previous", zh: "上一步" })}
        </button>

        <div className="text-xs font-mono text-slate-500 hidden sm:block">
          {stepLabels[step].title} · {step}/8
        </div>

        <button
          type="button"
          disabled={step === 8 || (step === 3 && !isModelAssembled)}
          onClick={() => setStep((s) => Math.min(8, s + 1))}
          className={`inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-white text-xs font-bold disabled:opacity-45 cursor-pointer shadow-xs transition ${
            step === 3 && isModelAssembled
              ? "bg-emerald-600 hover:bg-emerald-700"
              : "bg-rose-600 hover:bg-rose-700"
          }`}
        >
          <Play size={13} className="fill-current" />
          {step === 3 && !isModelAssembled
            ? tx({ vi: "Lắp đúng mô hình để qua bước 04", en: "Assemble model to unlock Step 04", zh: "拼装正确模型以解锁第 04 步" })
            : tx({ vi: "Bước tiếp theo", en: "Next Step", zh: "下一步" })}
          <ArrowRight size={14} />
        </button>
      </footer>
    </div>
  );
}

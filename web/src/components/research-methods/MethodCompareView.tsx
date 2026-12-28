"use client";

import React, { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import {
  Columns2,
  ArrowRight,
  Plus,
  X,
  Sparkles,
  ShieldCheck,
  Wrench,
  Copy,
  Check,
  Download,
  Share2,
  Award,
  Layers,
  BookOpen,
  SlidersHorizontal,
  Ban,
  CheckCircle2,
  RotateCcw,
  FileText,
} from "lucide-react";
import { tx, withLocalePrefix, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import { METHOD_DICTIONARY_LINKS } from "@/lib/dictionary-links";
import {
  RESEARCH_METHODS,
  AI_SHIFT_LABELS,
} from "@/lib/research-methods-data";
import { getMethodEnrichment } from "@/lib/research-methods-enrichment";
import { getMethodCodePack } from "@/lib/research-methods-code-templates";
import { getMethodAiStudio } from "@/lib/ai-studios";
import { pickLang } from "@/lib/method-ai-studio-types";
import {
  METHOD_ZH,
  METHOD_DETAIL_ZH,
  AI_SHIFT_ZH,
} from "@/lib/i18n/zh-overlays/research-methods-zh";
import {
  buildLocalExportFooter,
  downloadTextFile,
  makeReportFilename,
} from "@/lib/export-report";
import {
  COMPARE_PRESETS,
  DEFAULT_DECISION_WEIGHTS,
  getSixAxisScores,
  computeWeightedFitScore,
  buildHybridBlueprint,
  buildJustificationDraft,
  type DecisionWeights,
  type SixAxisScores,
} from "@/lib/method-compare-helpers";

interface MethodCompareViewProps {
  languageMode: SupportedLanguage;
}

type MatrixFilter = "all" | "design" | "rigor-ai" | "tools-lexicon";

const COLORS = [
  {
    stroke: "#d97706",
    fill: "rgba(217, 119, 6, 0.20)",
    badge: "bg-amber-600",
    ring: "border-amber-300 dark:border-amber-800",
    softBg: "bg-amber-50/70 dark:bg-amber-950/25",
  },
  {
    stroke: "#0284c7",
    fill: "rgba(2, 132, 199, 0.18)",
    badge: "bg-sky-600",
    ring: "border-sky-300 dark:border-sky-800",
    softBg: "bg-sky-50/70 dark:bg-sky-950/25",
  },
  {
    stroke: "#059669",
    fill: "rgba(5, 150, 105, 0.18)",
    badge: "bg-emerald-600",
    ring: "border-emerald-300 dark:border-emerald-800",
    softBg: "bg-emerald-50/70 dark:bg-emerald-950/25",
  },
  {
    stroke: "#7c3aed",
    fill: "rgba(124, 58, 237, 0.18)",
    badge: "bg-violet-600",
    ring: "border-violet-300 dark:border-violet-800",
    softBg: "bg-violet-50/70 dark:bg-violet-950/25",
  },
];

/** Fallback concise AI Red/Green governance summary for the 7 standalone flagship studios (01–07) */
const STANDALONE_AI_GOVERNANCE: Record<
  string,
  {
    redVi: string;
    redEn: string;
    redZh: string;
    greenVi: string;
    greenEn: string;
    greenZh: string;
  }
> = {
  "survey-research": {
    redVi: "Cấm thay thế đáp viên người thật bằng Silicon Sampling trong mẫu chính.",
    redEn: "No replacing real human survey respondents with synthetic LLM answers.",
    redZh: "严禁用 AI 虚拟受访者替代正式问卷样本。",
    greenVi: "Dùng AI tiền kiểm bảng hỏi (cognitive pre-test), dịch ngược và viết mã lọc straightliners.",
    greenEn: "Use AI for cognitive pre-testing, back-translation drafts, and straightliner cleaning code.",
    greenZh: "用 AI 开展认知预测试、回译初稿与敷衍样本清洗脚本。",
  },
  "cb-sem-pls-sem": {
    redVi: "Cấm để AI tự thêm/xóa đường dẫn mô hình (p-hacking) hoặc bịa chỉ số HTMT/Fit.",
    redEn: "No AI-driven post-hoc path fishing or fabricating HTMT/CFI fit indices.",
    redZh: "严禁用 AI 事后删改路径凑显著性或虚构拟合指标。",
    greenVi: "Sinh mã R `lavaan`/`seminr`, chạy PLSpredict, CVPAT, MICOM và Gaussian Copula.",
    greenEn: "Scaffold `lavaan`/`seminr` scripts for PLSpredict, CVPAT, MICOM, and Gaussian Copula.",
    greenZh: "生成 `lavaan`/`seminr` 脚本运行 PLSpredict、CVPAT 与高斯 Copula。",
  },
  "multivariate-multilevel-regression": {
    redVi: "Cấm đưa biến hậu can thiệp (bad controls) vào mô hình hoặc bỏ qua clustering.",
    redEn: "No dumping post-treatment bad controls or ignoring nested cluster SEs.",
    redZh: "严禁纳入事后坏控制变量或忽视嵌套聚类标准误。",
    greenVi: "Sinh mã `lme4`/`fixest`, tính ICC/DEFF, Average Marginal Effects và kiểm định Oster.",
    greenEn: "Generate `lme4`/`fixest` code for ICC/DEFF, AMEs, and Oster sensitivity checks.",
    greenZh: "编写 `lme4`/`fixest` 脚本计算 ICC/DEFF、平均边际效应与 Oster 检验。",
  },
  "scale-development-psychometrics": {
    redVi: "Cấm bỏ qua thẩm định chuyên gia (CVI/p_sa) và chỉ dùng AI sinh bộ câu hỏi cuối.",
    redEn: "No skipping human SME content validation (CVI/p_sa) for AI-drafted items.",
    redZh: "严禁跳过人类专家内容效度审查直接采用 AI 生成量表。",
    greenVi: "Hỗ trợ đa dạng hóa item pool, kiểm tra Jingle-Jangle và sinh mã EFA/CFA/IRT/ω.",
    greenEn: "Expand initial item pools, audit Jingle-Jangle overlap, and scaffold EFA/CFA/IRT/ω code.",
    greenZh: "辅助拓展初始题项池、排查构念混淆并生成 EFA/CFA/IRT/ω 代码。",
  },
  "panel-time-series": {
    redVi: "Cấm dùng System GMM hộp đen với số biến công cụ > số nhóm hoặc bỏ qua Pesaran CD.",
    redEn: "No black-box System GMM with instrument proliferation or ignoring Pesaran CD.",
    redZh: "严禁工具变量泛滥的暗箱 System GMM 或忽略截面相关检验。",
    greenVi: "Sinh mã `fixest`/`plm`/`xtabond2`, Driscoll-Kraay SE và Rolling-Window CV.",
    greenEn: "Scaffold `fixest`/`plm`/`xtabond2`, Driscoll-Kraay SEs, and rolling-window CV.",
    greenZh: "编写 `fixest`/`plm`/`xtabond2`、Driscoll-Kraay 标准误与滚动窗口验证脚本。",
  },
  "randomized-controlled-trials": {
    redVi: "Cấm dừng thu thập mẫu sớm khi thấy p < 0.05 (peeking) hoặc bỏ qua pre-registration.",
    redEn: "No optional stopping/peeking at p < 0.05 or hiding preregistration deviations.",
    redZh: "严禁偷看显著性提前终止实验或隐瞒预注册偏离。",
    greenVi: "Sinh mã tính Power/MDE, phân ngẫu nhiên khối, CUPED/Lin (2013) ATE và Lee bounds.",
    greenEn: "Generate power/MDE scripts, block randomization, CUPED/Lin (2013) ATE, and Lee bounds.",
    greenZh: "生成功效/MDE 计算、区组随机化、CUPED/Lin 估计与 Lee 边界脚本。",
  },
  "difference-in-differences": {
    redVi: "Cấm chỉ báo cáo TWFE đơn thuần dưới staggered rollout hoặc che giấu pre-trends.",
    redEn: "No reporting naive TWFE alone under staggered adoption or hiding pre-trends.",
    redZh: "严禁在交错政策下仅报朴素 TWFE 或隐瞒事前趋势偏离。",
    greenVi: "Sinh mã `did` (CS), `fixest::sunab`, `synthdid` và ngưỡng phá vỡ HonestDiD (M-bar*).",
    greenEn: "Scaffold `did` (CS), `fixest::sunab`, `synthdid`, and HonestDiD (M-bar*) sensitivity.",
    greenZh: "生成 `did` (CS)、`sunab`、`synthdid` 与 HonestDiD 敏感性边界脚本。",
  },
};

export default function MethodCompareView({ languageMode }: MethodCompareViewProps) {
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([
    "cb-sem-pls-sem",
    "necessary-condition-analysis",
    "fsqca-configurational",
  ]);
  const [weights, setWeights] = useState<DecisionWeights>(DEFAULT_DECISION_WEIGHTS);
  const [userTopic, setUserTopic] = useState("");
  const [matrixFilter, setMatrixFilter] = useState<MatrixFilter>("all");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const t = (vi: string, en: string, zh: string) => tx(languageMode, { vi, en, zh });

  // Hydrate from URL query params (?a=...&b=...&c=...&d=...)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const sp = new URLSearchParams(window.location.search);
    const raw = [sp.get("a"), sp.get("b"), sp.get("c"), sp.get("d")];
    const valid = Array.from(
      new Set(
        raw.filter(
          (s): s is string =>
            Boolean(s && RESEARCH_METHODS.some((m) => m.slug === s))
        )
      )
    );
    if (valid.length >= 2) {
      setSelectedSlugs(valid.slice(0, 4));
    } else if (valid.length === 1) {
      const second =
        valid[0] === "cb-sem-pls-sem"
          ? "fsqca-configurational"
          : "cb-sem-pls-sem";
      setSelectedSlugs([valid[0], second]);
    }
  }, []);

  const methods = useMemo(
    () =>
      selectedSlugs
        .map((s) => RESEARCH_METHODS.find((m) => m.slug === s))
        .filter((m): m is (typeof RESEARCH_METHODS)[number] => Boolean(m)),
    [selectedSlugs]
  );

  const methodProfiles = useMemo(() => {
    return methods.map((m, idx) => {
      const scores = getSixAxisScores(m);
      const weightedScore = computeWeightedFitScore(scores, weights);
      return {
        method: m,
        colorIdx: idx,
        scores,
        weightedScore,
      };
    });
  }, [methods, weights]);

  const rankedProfiles = useMemo(
    () => [...methodProfiles].sort((a, b) => b.weightedScore - a.weightedScore),
    [methodProfiles]
  );

  const winnerProfile = rankedProfiles[0];
  const hybridBlueprint = useMemo(() => buildHybridBlueprint(methods), [methods]);

  const justificationText = useMemo(() => {
    if (!winnerProfile || methods.length < 2) return "";
    const others = methods.filter((m) => m.slug !== winnerProfile.method.slug);
    return buildJustificationDraft(
      languageMode,
      winnerProfile.method,
      others,
      userTopic,
      winnerProfile.weightedScore
    );
  }, [languageMode, winnerProfile, methods, userTopic]);

  const updateSlot = (idx: number, slug: string) => {
    setSelectedSlugs((prev) => prev.map((s, i) => (i === idx ? slug : s)));
  };

  const addSlot = () => {
    if (selectedSlugs.length >= 4) return;
    const candidate =
      RESEARCH_METHODS.find((m) => !selectedSlugs.includes(m.slug))?.slug ??
      "double-causal-ml";
    setSelectedSlugs((prev) => [...prev, candidate]);
  };

  const removeSlot = (idx: number) => {
    if (selectedSlugs.length <= 2) return;
    setSelectedSlugs((prev) => prev.filter((_, i) => i !== idx));
  };

  const copyText = async (key: string, val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleShareLink = () => {
    if (typeof window === "undefined") return;
    const keys = ["a", "b", "c", "d"];
    const params = new URLSearchParams();
    selectedSlugs.forEach((slug, i) => {
      if (keys[i]) params.set(keys[i], slug);
    });
    const url = `${window.location.origin}${window.location.pathname}?${params.toString()}`;
    window.history.replaceState({}, "", `?${params.toString()}`);
    copyText("share", url);
  };

  const handleExportDossier = () => {
    const methodNames = methods.map((m) =>
      t(m.nameVi, m.nameEn, METHOD_ZH[m.slug]?.name ?? m.nameEn)
    );
    const md = [
      `# ${t("Hồ sơ So sánh Phương pháp Nghiên cứu Chuẩn Q1", "Q1 Research Method Comparison Dossier", "Q1 研究方法综合对比报告")}`,
      userTopic.trim() ? `- **${t("Đề tài", "Topic", "研究课题")}:** ${userTopic.trim()}` : "",
      `- **${t("Các phương pháp đối chiếu", "Compared Methods", "对比方法")}:** ${methodNames.join(" vs. ")}`,
      "",
      `## 1. ${t("Xếp hạng Phù hợp theo Trọng số & Hồ sơ 6 Chiều", "Weighted Fit Ranking & 6-Axis Profile", "加权适配度排名与六维画像")}`,
      `| Rank | Method | Fit (/100) | Causal | Predictive | Sample Eff. | AI Lev. | Theory Depth | Repro. |`,
      `|---|---|---|---|---|---|---|---|---|`,
      ...rankedProfiles.map(
        (p, idx) =>
          `| #${idx + 1} | **${t(p.method.nameVi, p.method.nameEn, METHOD_ZH[p.method.slug]?.name ?? p.method.nameEn)}** | **${p.weightedScore}** | ${p.scores.causal} | ${p.scores.predictive} | ${p.scores.sampleEfficiency} | ${p.scores.aiLeverage} | ${p.scores.theoryDepth} | ${p.scores.reproducibility} |`
      ),
      "",
      `## 2. ${t(hybridBlueprint.titleVi, hybridBlueprint.titleEn, hybridBlueprint.titleZh)}`,
      t(hybridBlueprint.synergyVi, hybridBlueprint.synergyEn, hybridBlueprint.synergyZh),
      ...hybridBlueprint.phasesVi.map((_, i) => `- ${t(hybridBlueprint.phasesVi[i], hybridBlueprint.phasesEn[i], hybridBlueprint.phasesZh[i])}`),
      "",
      `## 3. ${t("Đoạn Biện luận Chọn Phương pháp (Sẵn sàng cho Section 3 / Reviewer 2)", "Methodology Justification Draft (Section 3 / Reviewer 2)", "方法选择论证草稿（可用于正文或审稿回复）")}`,
      `> ${justificationText}`,
      "",
      `## 4. ${t("Ma trận Đối chiếu Chi tiết", "Detailed Comparison Matrix", "详细对比矩阵")}`,
      `| Axis | ${methodNames.join(" | ")} |`,
      `|---|${methods.map(() => "---").join("|")}|`,
      `| Best Use Case | ${methods.map((m) => t(m.whenToUseVi, m.whenToUseEn, METHOD_ZH[m.slug]?.summary ?? m.whenToUseEn)).join(" | ")} |`,
      `| Q1 Benchmark | ${methods.map((m) => { const e = getMethodEnrichment(m.slug); return t(e.benchmarksVi[0], e.benchmarksEn[0], METHOD_DETAIL_ZH[m.slug]?.benchmark ?? e.benchmarksEn[0]); }).join(" | ")} |`,
      `| Main Pitfall | ${methods.map((m) => t(m.q1PitfallsVi[0], m.q1PitfallsEn[0], METHOD_DETAIL_ZH[m.slug]?.q1Pitfalls?.[0] ?? m.q1PitfallsEn[0])).join(" | ")} |`,
      `| AI Breakthrough | ${methods.map((m) => t(m.aiBreakthroughVi, m.aiBreakthroughEn, METHOD_DETAIL_ZH[m.slug]?.aiBreakthrough ?? m.aiBreakthroughEn)).join(" | ")} |`,
      buildLocalExportFooter(languageMode),
    ]
      .filter(Boolean)
      .join("\n");

    downloadTextFile(
      md,
      makeReportFilename("method-comparison-dossier", userTopic || selectedSlugs.join("-vs-"), "md")
    );
  };

  // 6-Axis Hexagon Radar Geometry
  const cx = 165;
  const cy = 135;
  const maxR = 88;
  const radarAxes: {
    key: keyof SixAxisScores;
    angleDeg: number;
    label: string;
    labelX: number;
    labelY: number;
    anchor: "middle" | "start" | "end";
  }[] = [
    { key: "causal", angleDeg: -90, label: t("Nhân quả", "Causal Power", "因果识别"), labelX: cx, labelY: 28, anchor: "middle" },
    { key: "predictive", angleDeg: -30, label: t("Dự báo", "Predictive", "预测力"), labelX: 256, labelY: 85, anchor: "start" },
    { key: "reproducibility", angleDeg: 30, label: t("Tái lập", "Repro.", "可复现"), labelX: 256, labelY: 190, anchor: "start" },
    { key: "sampleEfficiency", angleDeg: 90, label: t("Hiệu quả Mẫu", "Sample Eff.", "样本效率"), labelX: cx, labelY: 248, anchor: "middle" },
    { key: "theoryDepth", angleDeg: 150, label: t("Chiều sâu LT", "Theory Depth", "理论深度"), labelX: 74, labelY: 190, anchor: "end" },
    { key: "aiLeverage", angleDeg: 210, label: t("Đòn bẩy AI", "AI Leverage", "AI 赋能"), labelX: 74, labelY: 85, anchor: "end" },
  ];

  const polarPoint = (angleDeg: number, ratio: number) => {
    const rad = (angleDeg * Math.PI) / 180;
    return [cx + Math.cos(rad) * maxR * ratio, cy + Math.sin(rad) * maxR * ratio];
  };

  const hexPolygon = (ratio: number) =>
    radarAxes
      .map((a) => polarPoint(a.angleDeg, ratio).map((n) => n.toFixed(1)).join(","))
      .join(" ");

  const scorePolygon = (scores: SixAxisScores) =>
    radarAxes
      .map((a) =>
        polarPoint(a.angleDeg, scores[a.key] / 100)
          .map((n) => n.toFixed(1))
          .join(",")
      )
      .join(" ");

  const getGovernanceSnippet = (slug: string) => {
    const studio = getMethodAiStudio(slug);
    if (studio) {
      const firstRed = studio.governanceRules.find((r) => r.zone === "red");
      const firstGreen = studio.governanceRules.find((r) => r.zone === "green");
      return {
        red: firstRed ? pickLang(languageMode, firstRed.title) : "",
        green: firstGreen ? pickLang(languageMode, firstGreen.title) : "",
      };
    }
    const fb = STANDALONE_AI_GOVERNANCE[slug];
    if (fb) {
      return {
        red: t(fb.redVi, fb.redEn, fb.redZh),
        green: t(fb.greenVi, fb.greenEn, fb.greenZh),
      };
    }
    return {
      red: t("Không dùng AI bịa số liệu/trích dẫn.", "No AI-fabricated data/citations.", "严禁 AI 伪造数据与引文。"),
      green: t("Dùng AI viết mã tái lập & kiểm tra độ bền.", "Use AI for reproducible code & sensitivity checks.", "用 AI 辅助复现脚本与稳健性检验。"),
    };
  };

  const showDesign = matrixFilter === "all" || matrixFilter === "design";
  const showRigorAi = matrixFilter === "all" || matrixFilter === "rigor-ai";
  const showToolsLex = matrixFilter === "all" || matrixFilter === "tools-lexicon";

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
      {/* HERO HEADER */}
      <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-amber-50/90 via-white to-sky-50/70 dark:from-amber-950/35 dark:via-slate-900 dark:to-sky-950/25 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-amber-800 dark:text-amber-300">
            <Columns2 size={13} />
            <span>
              {t(
                "Trạm So sánh & Quyết định Thiết kế Nghiên cứu (2–4 Phương pháp · Radar 6 Chiều · Kỷ nguyên AI)",
                "Flagship Research Method Comparator & Hybrid-Design Studio (2–4 Methods · 6-Axis Radar · AI Era)",
                "旗舰研究方法对比与复合设计决策台（2–4 种方法 · 六维雷达 · AI 时代）"
              )}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleShareLink}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-amber-400 cursor-pointer"
            >
              {copiedKey === "share" ? (
                <Check size={13} className="text-emerald-600" />
              ) : (
                <Share2 size={13} />
              )}
              <span>
                {copiedKey === "share"
                  ? t("Đã chép Link!", "Link Copied!", "链接已复制！")
                  : t("Chia sẻ Link So sánh", "Share Comparison", "分享对比链接")}
              </span>
            </button>
            <button
              type="button"
              onClick={handleExportDossier}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold hover:opacity-90 cursor-pointer"
            >
              <Download size={13} />
              <span>
                {t("Xuất Hồ sơ So sánh (.md)", "Export Dossier (.md)", "导出对比报告 (.md)")}
              </span>
            </button>
          </div>
        </div>

        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          {t(
            "Đặt cạnh nhau tối đa 4 phương pháp — Chấm điểm phù hợp, Thiết kế Hybrid & Soạn Biện luận Q1",
            "Compare up to 4 methods side-by-side — Weighted Fit, Hybrid Blueprint & Q1 Justification",
            "并排对比最多 4 种方法 — 加权适配评分、复合蓝图与 Q1 方法论证"
          )}
        </h2>

        {/* 8 Q1 Presets */}
        <div className="space-y-1.5">
          <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            {t("8 Bộ so sánh kinh điển chuẩn Q1:", "8 Curated Q1 Comparison Presets:", "8 组顶刊经典对比组合：")}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {COMPARE_PRESETS.map((preset) => {
              const isCurrent =
                preset.slugs.length === selectedSlugs.length &&
                preset.slugs.every((s, i) => selectedSlugs[i] === s);
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setSelectedSlugs(preset.slugs)}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
                    isCurrent
                      ? "bg-amber-600 text-white border-amber-600 shadow-xs"
                      : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-amber-400"
                  }`}
                >
                  {t(preset.labelVi, preset.labelEn, preset.labelZh)}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="p-6 space-y-7">
        {/* METHOD SELECTORS (2 to 4 slots) */}
        <div className="flex flex-wrap items-center gap-3">
          <div
            className={`grid grid-cols-1 md:grid-cols-2 ${
              selectedSlugs.length >= 4 ? "xl:grid-cols-4" : "lg:grid-cols-3"
            } gap-3 flex-1`}
          >
            {selectedSlugs.map((slug, idx) => (
              <div
                key={idx}
                className={`flex items-center gap-2 p-2 rounded-xl border ${COLORS[idx].ring} ${COLORS[idx].softBg}`}
              >
                <span className={`w-3 h-3 rounded-full shrink-0 ${COLORS[idx].badge}`} />
                <select
                  value={slug}
                  onChange={(e) => updateSlot(idx, e.target.value)}
                  className="w-full px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-slate-900 dark:text-white"
                >
                  {RESEARCH_METHODS.map((m) => (
                    <option key={m.slug} value={m.slug}>
                      {m.code}. {t(m.nameVi, m.nameEn, METHOD_ZH[m.slug]?.name ?? m.nameEn)}
                    </option>
                  ))}
                </select>
                {selectedSlugs.length > 2 && (
                  <button
                    type="button"
                    onClick={() => removeSlot(idx)}
                    className="p-1 rounded-md text-slate-400 hover:text-rose-600 cursor-pointer"
                    title={t("Xóa phương pháp này", "Remove method", "移除该方法")}
                  >
                    <X size={14} />
                  </button>
                )}
              </div>
            ))}
          </div>
          {selectedSlugs.length < 4 && (
            <button
              type="button"
              onClick={addSlot}
              className="px-3.5 py-2.5 rounded-xl border border-dashed border-amber-400 text-amber-700 dark:text-amber-300 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer hover:bg-amber-50 dark:hover:bg-amber-950/30"
            >
              <Plus size={14} />
              <span>
                {t(
                  `Thêm phương pháp #${selectedSlugs.length + 1}`,
                  `Add Method #${selectedSlugs.length + 1}`,
                  `添加第 ${selectedSlugs.length + 1} 种方法`
                )}
              </span>
            </button>
          )}
        </div>

        {/* 6-DIMENSION HEXAGON RADAR + WEIGHTED DECISION SCORER */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
          {/* Left: 6-Axis Hexagon Radar */}
          <div className="xl:col-span-5 flex flex-col items-center justify-center space-y-2">
            <div className="text-xs font-mono uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400">
              {t("Biểu đồ Radar Năng lực 6 Chiều", "6-Dimension Capability Radar", "六维能力雷达图")}
            </div>
            <svg viewBox="0 0 330 270" className="w-full max-w-[340px] h-auto text-slate-700 dark:text-slate-300">
              {[0.25, 0.5, 0.75, 1].map((lvl) => (
                <polygon
                  key={lvl}
                  points={hexPolygon(lvl)}
                  fill="none"
                  stroke="#94a3b8"
                  strokeOpacity="0.32"
                  strokeWidth="1"
                />
              ))}
              {radarAxes.map((a) => {
                const [x2, y2] = polarPoint(a.angleDeg, 1);
                return (
                  <line
                    key={a.key}
                    x1={cx}
                    y1={cy}
                    x2={x2}
                    y2={y2}
                    stroke="#94a3b8"
                    strokeOpacity="0.38"
                  />
                );
              })}

              {methodProfiles.map((p) => (
                <polygon
                  key={p.method.slug}
                  points={scorePolygon(p.scores)}
                  fill={COLORS[p.colorIdx].fill}
                  stroke={COLORS[p.colorIdx].stroke}
                  strokeWidth="2.3"
                />
              ))}

              {radarAxes.map((a) => (
                <text
                  key={a.key}
                  x={a.labelX}
                  y={a.labelY}
                  textAnchor={a.anchor}
                  fontSize="10.5"
                  fontWeight="bold"
                  fill="currentColor"
                >
                  {a.label}
                </text>
              ))}
            </svg>
            <div className="flex flex-wrap justify-center gap-2 text-[11px]">
              {methodProfiles.map((p) => (
                <span
                  key={p.method.slug}
                  className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-semibold"
                >
                  <span className={`w-2 h-2 rounded-full ${COLORS[p.colorIdx].badge}`} />
                  {p.method.shortName}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Weighted Decision Scorer */}
          <div className="xl:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
                <SlidersHorizontal size={15} className="text-amber-600" />
                <span>
                  {t(
                    "Bộ Chấm điểm Trọng số theo Ưu tiên Đề tài của Bạn",
                    "Weighted Decision Scorer for Your Study Priorities",
                    "按课题优先级加权适配度评分器"
                  )}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setWeights(DEFAULT_DECISION_WEIGHTS)}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                <RotateCcw size={12} />
                <span>{t("Đặt lại trọng số", "Reset weights", "重置权重")}</span>
              </button>
            </div>

            {/* Optional Topic Input */}
            <input
              type="text"
              value={userTopic}
              onChange={(e) => setUserTopic(e.target.value)}
              placeholder={t(
                "Nhập tên đề tài của bạn (tùy chọn) để tự động lồng vào Đoạn Biện luận & Báo cáo xuất .md...",
                "Enter your research topic (optional) to personalize the Justification Draft & .md export...",
                "输入您的研究课题（选填）以自动生成专属方法论证与导出报告..."
              )}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/40"
            />

            {/* 4 Priority Sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(
                [
                  { key: "causal" as const, vi: "Ưu tiên Nhận diện Nhân quả", en: "Causal Identification Priority", zh: "因果识别优先级" },
                  { key: "predictive" as const, vi: "Ưu tiên Dự báo / Phân loại", en: "Predictive / Classification Priority", zh: "预测与分类优先级" },
                  { key: "sampleEfficiency" as const, vi: "Hạn chế Cỡ mẫu nhỏ / Chi phí", en: "Small-Sample / Budget Constraint", zh: "小样本/预算约束" },
                  { key: "aiLeverage" as const, vi: "Đòn bẩy Tăng tốc bằng AI", en: "AI Acceleration Leverage", zh: "AI 提效杠杆优先级" },
                ] as const
              ).map((item) => (
                <div
                  key={item.key}
                  className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1"
                >
                  <div className="flex items-center justify-between text-[11px] font-semibold">
                    <span className="text-slate-700 dark:text-slate-200">
                      {t(item.vi, item.en, item.zh)}
                    </span>
                    <span className="font-mono text-amber-700 dark:text-amber-400 font-bold">
                      {weights[item.key]} / 5
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={5}
                    step={1}
                    value={weights[item.key]}
                    onChange={(e) =>
                      setWeights((prev) => ({
                        ...prev,
                        [item.key]: Number(e.target.value),
                      }))
                    }
                    className="w-full accent-amber-600"
                  />
                </div>
              ))}
            </div>

            {/* Live Ranked Score Cards */}
            <div className="space-y-2">
              {rankedProfiles.map((p, rankIdx) => {
                const isWinner = rankIdx === 0;
                return (
                  <div
                    key={p.method.slug}
                    className={`p-3 rounded-xl border transition-all ${
                      isWinner
                        ? "bg-amber-50/80 dark:bg-amber-950/30 border-amber-400 dark:border-amber-700"
                        : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                            isWinner
                              ? "bg-amber-600 text-white"
                              : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                          }`}
                        >
                          {isWinner && <Award size={11} />}#{rankIdx + 1}
                        </span>
                        <span className={`w-2.5 h-2.5 rounded-full ${COLORS[p.colorIdx].badge}`} />
                        <span className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                          {t(p.method.nameVi, p.method.nameEn, METHOD_ZH[p.method.slug]?.name ?? p.method.nameEn)}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="hidden sm:inline font-mono text-[10px] text-slate-500">
                          C:{p.scores.causal} · P:{p.scores.predictive} · S:{p.scores.sampleEfficiency} · AI:{p.scores.aiLeverage} · T:{p.scores.theoryDepth} · R:{p.scores.reproducibility}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-mono text-xs font-bold">
                          {p.weightedScore}/100
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* HYBRID BLUEPRINT + AUTO-DRAFTED Q1 JUSTIFICATION */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Hybrid / Multi-Method Blueprint */}
          <div className="rounded-2xl border border-teal-200 dark:border-teal-900/70 bg-teal-50/50 dark:bg-teal-950/20 p-5 space-y-3">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider font-bold text-teal-800 dark:text-teal-300">
              <Layers size={13} />
              <span>
                {t(
                  "Bản thiết kế Kết hợp Đa phương pháp (Hybrid Q1 Blueprint)",
                  "Recommended Multi-Method / Hybrid Q1 Blueprint",
                  "推荐多方法复合 Q1 研究蓝图"
                )}
              </span>
            </div>
            <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
              {t(hybridBlueprint.titleVi, hybridBlueprint.titleEn, hybridBlueprint.titleZh)}
            </h3>
            <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {t(hybridBlueprint.synergyVi, hybridBlueprint.synergyEn, hybridBlueprint.synergyZh)}
            </p>
            <ul className="space-y-1.5 pt-1">
              {hybridBlueprint.phasesVi.map((_, i) => (
                <li
                  key={i}
                  className="text-xs text-slate-800 dark:text-slate-200 flex items-start gap-2"
                >
                  <Sparkles size={13} className="text-teal-600 shrink-0 mt-0.5" />
                  <span>
                    {t(
                      hybridBlueprint.phasesVi[i],
                      hybridBlueprint.phasesEn[i],
                      hybridBlueprint.phasesZh[i]
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Copyable Q1 Methodology Justification */}
          <div className="rounded-2xl border border-indigo-200 dark:border-indigo-900/70 bg-indigo-50/50 dark:bg-indigo-950/20 p-5 space-y-3 flex flex-col justify-between">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider font-bold text-indigo-800 dark:text-indigo-300">
                  <FileText size={13} />
                  <span>
                    {t(
                      "Đoạn Biện luận Chọn Phương pháp (Sẵn sàng cho Section 3 / Reviewer 2)",
                      "Copy-Ready Q1 Method Justification (Section 3 / Reviewer 2)",
                      "可复制 Q1 方法选择论证段落（正文 / 审稿回复）"
                    )}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => copyText("justify", justificationText)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-800 text-xs font-semibold text-indigo-800 dark:text-indigo-200 hover:bg-indigo-100 cursor-pointer"
                >
                  {copiedKey === "justify" ? (
                    <Check size={12} className="text-emerald-600" />
                  ) : (
                    <Copy size={12} />
                  )}
                  <span>
                    {copiedKey === "justify"
                      ? t("Đã chép", "Copied", "已复制")
                      : t("Sao chép", "Copy", "复制")}
                  </span>
                </button>
              </div>
              <p className="text-xs leading-relaxed text-slate-800 dark:text-slate-200 bg-white/80 dark:bg-slate-900/80 p-3.5 rounded-xl border border-indigo-100 dark:border-indigo-900/60 italic">
                {justificationText}
              </p>
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              {t(
                "Mẹo: Điều chỉnh 4 thanh trượt trọng số ở trên để đổi phương pháp dẫn đầu và cập nhật đoạn biện luận tức thì.",
                "Tip: Adjust the 4 priority sliders above to switch the top-ranked method and regenerate this paragraph live.",
                "提示：调整上方 4 项优先级滑块即可实时切换最优方法并更新论证段落。"
              )}
            </div>
          </div>
        </div>

        {/* MATRIX FILTER BAR */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
            {t(
              "Ma trận Đối chiếu Toàn diện 12 Tiêu chí Chuẩn Q1 & Kỷ nguyên AI",
              "Comprehensive 12-Criteria Q1 & AI-Era Comparison Matrix",
              "12 维 Q1 与 AI 时代深度对比矩阵"
            )}
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: "all" as const, vi: "Tất cả 12 tiêu chí", en: "All 12 Criteria", zh: "全部 12 维" },
                { id: "design" as const, vi: "Thiết kế & Cỡ mẫu", en: "Design & Data", zh: "设计与样本" },
                { id: "rigor-ai" as const, vi: "Chuẩn Q1 & Ranh giới AI", en: "Q1 Rigor & AI Rules", zh: "Q1 标准与 AI 边界" },
                { id: "tools-lexicon" as const, vi: "Công cụ, Trích dẫn & Từ điển", en: "Tools, Citations & Lexicon", zh: "工具、引文与词典" },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setMatrixFilter(f.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  matrixFilter === f.id
                    ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 dark:border-white"
                    : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400"
                }`}
              >
                {t(f.vi, f.en, f.zh)}
              </button>
            ))}
          </div>
        </div>

        {/* 12-CRITERIA COMPARISON TABLE */}
        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-100 dark:bg-slate-950 text-slate-700 dark:text-slate-200">
              <tr>
                <th className="p-3.5 font-mono uppercase text-[11px] w-48">
                  {t("Tiêu chí Đối chiếu", "Comparison Axis", "对比维度")}
                </th>
                {methodProfiles.map((p) => (
                  <th key={p.method.slug} className="p-3.5 min-w-[230px]">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className={`w-2.5 h-2.5 rounded-full ${COLORS[p.colorIdx].badge}`} />
                        <span className="font-serif text-sm font-bold text-slate-900 dark:text-white">
                          {t(p.method.nameVi, p.method.nameEn, METHOD_ZH[p.method.slug]?.name ?? p.method.nameEn)}
                        </span>
                      </div>
                      <span className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-[10px] font-bold">
                        {p.weightedScore}/100
                      </span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800 align-top">
              {showDesign && (
                <>
                  <tr>
                    <td className="p-3.5 font-bold text-slate-700 dark:text-slate-200">
                      {t("1. Khi nào nên dùng", "1. Best Use Case", "1. 最佳适用场景")}
                    </td>
                    {methods.map((m) => (
                      <td key={m.slug} className="p-3.5 text-slate-600 dark:text-slate-300 leading-relaxed">
                        {t(m.whenToUseVi, m.whenToUseEn, METHOD_ZH[m.slug]?.summary ?? m.whenToUseEn)}
                      </td>
                    ))}
                  </tr>
                  <tr className="bg-slate-50/60 dark:bg-slate-950/40">
                    <td className="p-3.5 font-bold text-slate-700 dark:text-slate-200">
                      {t("2. Cỡ mẫu & Cấu trúc Dữ liệu", "2. Sample & Data Structure", "2. 样本与数据结构")}
                    </td>
                    {methods.map((m) => {
                      const enr = getMethodEnrichment(m.slug);
                      return (
                        <td key={m.slug} className="p-3.5 text-slate-600 dark:text-slate-300 leading-relaxed">
                          {t(enr.sampleAndDataVi, enr.sampleAndDataEn, METHOD_DETAIL_ZH[m.slug]?.sampleAndData ?? enr.sampleAndDataEn)}
                        </td>
                      );
                    })}
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold text-slate-700 dark:text-slate-200">
                      {t("3. Gợi ý Ghép Hybrid", "3. Hybrid Pairing", "3. 复合搭配建议")}
                    </td>
                    {methods.map((m) => {
                      const pack = getMethodCodePack(m.slug);
                      return (
                        <td key={m.slug} className="p-3.5 text-teal-900 dark:text-teal-200 leading-relaxed">
                          {t(pack.hybridPairVi, pack.hybridPairEn, pack.hybridPairZh)}
                        </td>
                      );
                    })}
                  </tr>
                </>
              )}

              {showRigorAi && (
                <>
                  <tr className="bg-slate-50/60 dark:bg-slate-950/40">
                    <td className="p-3.5 font-bold text-slate-700 dark:text-slate-200">
                      {t("4. Ngưỡng thẩm định Q1", "4. Q1 Empirical Benchmarks", "4. Q1 核心检验标准")}
                    </td>
                    {methods.map((m) => {
                      const enr = getMethodEnrichment(m.slug);
                      const list = languageMode === "en" ? enr.benchmarksEn : enr.benchmarksVi;
                      return (
                        <td key={m.slug} className="p-3.5 text-emerald-900 dark:text-emerald-200 leading-relaxed">
                          {languageMode === "zh" ? (
                            METHOD_DETAIL_ZH[m.slug]?.benchmark ?? enr.benchmarksEn[0]
                          ) : (
                            <ul className="list-disc pl-4 space-y-1">
                              {list.slice(0, 3).map((b, i) => (
                                <li key={i}>{b}</li>
                              ))}
                            </ul>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold text-slate-700 dark:text-slate-200">
                      <span className="inline-flex items-center gap-1">
                        <ShieldCheck size={13} className="text-indigo-600" />
                        {t("5. Pin Độ bền R&R", "5. R&R Robustness Suite", "5. 核心 R&R 稳健性套件")}
                      </span>
                    </td>
                    {methods.map((m) => {
                      const pack = getMethodCodePack(m.slug);
                      const list =
                        languageMode === "zh"
                          ? pack.robustnessSuiteZh
                          : languageMode === "en"
                            ? pack.robustnessSuiteEn
                            : pack.robustnessSuiteVi;
                      return (
                        <td key={m.slug} className="p-3.5 text-slate-600 dark:text-slate-300 leading-relaxed">
                          <ul className="list-disc pl-4 space-y-1">
                            {list.slice(0, 3).map((item, i) => (
                              <li key={i}>{item}</li>
                            ))}
                          </ul>
                        </td>
                      );
                    })}
                  </tr>
                  <tr className="bg-slate-50/60 dark:bg-slate-950/40">
                    <td className="p-3.5 font-bold text-slate-700 dark:text-slate-200">
                      {t("6. Bẫy Desk-Reject Q1", "6. Top Q1 Desk-Reject Pitfalls", "6. 高频审稿拒稿陷阱")}
                    </td>
                    {methods.map((m) => {
                      const list =
                        languageMode === "zh"
                          ? METHOD_DETAIL_ZH[m.slug]?.q1Pitfalls ?? m.q1PitfallsEn
                          : languageMode === "en"
                            ? m.q1PitfallsEn
                            : m.q1PitfallsVi;
                      return (
                        <td key={m.slug} className="p-3.5 text-rose-800 dark:text-rose-200 leading-relaxed">
                          <ul className="list-disc pl-4 space-y-1">
                            {list.slice(0, 2).map((pit, i) => (
                              <li key={i}>{pit}</li>
                            ))}
                          </ul>
                        </td>
                      );
                    })}
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold text-slate-700 dark:text-slate-200">
                      {t("7. Đột phá Kỷ nguyên AI", "7. AI-Era Breakthrough", "7. AI 时代核心突破")}
                    </td>
                    {methods.map((m) => (
                      <td key={m.slug} className="p-3.5 text-amber-900 dark:text-amber-200 leading-relaxed space-y-1">
                        <span className="inline-block text-[10px] font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-950">
                          {t(AI_SHIFT_LABELS[m.aiShiftLevel].vi, AI_SHIFT_LABELS[m.aiShiftLevel].en, AI_SHIFT_ZH[m.aiShiftLevel])}
                        </span>
                        <div>
                          {t(m.aiBreakthroughVi, m.aiBreakthroughEn, METHOD_DETAIL_ZH[m.slug]?.aiBreakthrough ?? m.aiBreakthroughEn)}
                        </div>
                      </td>
                    ))}
                  </tr>
                  <tr className="bg-slate-50/60 dark:bg-slate-950/40">
                    <td className="p-3.5 font-bold text-slate-700 dark:text-slate-200">
                      {t("8. Ranh giới AI (Đỏ / Xanh)", "8. AI Governance (Red / Green)", "8. AI 合规红绿线")}
                    </td>
                    {methods.map((m) => {
                      const gov = getGovernanceSnippet(m.slug);
                      return (
                        <td key={m.slug} className="p-3.5 space-y-2 leading-relaxed">
                          <div className="flex items-start gap-1.5 text-rose-700 dark:text-rose-300">
                            <Ban size={13} className="shrink-0 mt-0.5" />
                            <span>{gov.red}</span>
                          </div>
                          <div className="flex items-start gap-1.5 text-emerald-700 dark:text-emerald-300">
                            <CheckCircle2 size={13} className="shrink-0 mt-0.5" />
                            <span>{gov.green}</span>
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                </>
              )}

              {showToolsLex && (
                <>
                  <tr>
                    <td className="p-3.5 font-bold text-slate-700 dark:text-slate-200">
                      <span className="inline-flex items-center gap-1">
                        <Wrench size={13} />
                        {t("9. Phần mềm & AI Stack", "9. Software & AI Stack", "9. 标准软件与 AI 工具")}
                      </span>
                    </td>
                    {methods.map((m) => (
                      <td key={m.slug} className="p-3.5 space-y-1.5">
                        <div className="flex flex-wrap gap-1">
                          {m.traditionalTools.map((tool) => (
                            <span
                              key={tool}
                              className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px]"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {m.aiTools.slice(0, 3).map((tool) => (
                            <span
                              key={tool}
                              className="px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-[10px] font-medium"
                            >
                              AI: {tool}
                            </span>
                          ))}
                        </div>
                      </td>
                    ))}
                  </tr>
                  <tr className="bg-slate-50/60 dark:bg-slate-950/40">
                    <td className="p-3.5 font-bold text-slate-700 dark:text-slate-200">
                      <span className="inline-flex items-center gap-1">
                        <BookOpen size={13} />
                        {t("10. Trích dẫn Kinh điển", "10. Seminal Q1 Citations", "10. 权威方法论文献")}
                      </span>
                    </td>
                    {methods.map((m) => (
                      <td key={m.slug} className="p-3.5 text-slate-600 dark:text-slate-300 leading-relaxed">
                        <ul className="space-y-1">
                          {m.seminalCitations.slice(0, 3).map((cit, i) => (
                            <li key={i} className="text-[11px]">
                              • {cit}
                            </li>
                          ))}
                        </ul>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold text-slate-700 dark:text-slate-200">
                      {t("11. Khái niệm Từ điển Lõi", "11. Core Lexicon Concepts", "11. 核心词典词条")}
                    </td>
                    {methods.map((m) => {
                      const links = METHOD_DICTIONARY_LINKS[m.slug] ?? [];
                      return (
                        <td key={m.slug} className="p-3.5">
                          <div className="flex flex-wrap gap-1.5">
                            {links.slice(0, 5).map((item) => (
                              <GlossaryLink
                                key={item.slug}
                                slug={item.slug}
                                label={`${t(item.labelVi, item.labelEn, item.labelZh)} ↗`}
                                compact
                              />
                            ))}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                  <tr className="bg-slate-50/60 dark:bg-slate-950/40">
                    <td className="p-3.5 font-bold text-slate-700 dark:text-slate-200">
                      {t("12. Hồ sơ & Trạm AI 4 Tab", "12. Profile & 4-Tab AI Studio", "12. 完整档案与 4 栏 AI 实验室")}
                    </td>
                    {methods.map((m) => (
                      <td key={m.slug} className="p-3.5">
                        <Link
                          href={withLocalePrefix(`/phuong-phap-nghien-cuu/${m.slug}`, languageMode)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition-colors"
                        >
                          <span>{t("Mở Trạm AI & Code", "Open AI Studio & Code", "进入 AI 实验室与代码")}</span>
                          <ArrowRight size={13} />
                        </Link>
                      </td>
                    ))}
                  </tr>
                </>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

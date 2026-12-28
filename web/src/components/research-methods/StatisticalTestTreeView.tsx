"use client";

import React, { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import {
  GitFork,
  Code2,
  Copy,
  Check,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  FileText,
  Download,
  Share2,
  Search,
  Terminal,
  SlidersHorizontal,
  Award,
} from "lucide-react";
import { tx, withLocalePrefix, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import {
  buildLocalExportFooter,
  downloadTextFile,
  makeReportFilename,
} from "@/lib/export-report";
import {
  STATISTICAL_TESTS,
  type AnalysisGoal,
  type DvScaleType,
  type DataStructureType,
  type AssumptionProfile,
} from "@/lib/statistical-test-tree";
import {
  DECISION_TREE_PRESETS,
  EXTRA_STATISTICAL_TESTS,
  TEST_EFFECT_SIZE_MAP,
  personalizeTestCode,
  buildTestVerificationPrompt,
} from "@/lib/statistical-test-tree-extra";

interface StatisticalTestTreeViewProps {
  languageMode: SupportedLanguage;
}

const ALL_STATISTICAL_TESTS = [...STATISTICAL_TESTS, ...EXTRA_STATISTICAL_TESTS];

export default function StatisticalTestTreeView({
  languageMode,
}: StatisticalTestTreeViewProps) {
  const [viewMode, setViewMode] = useState<"wizard" | "catalog">("wizard");
  const [goal, setGoal] = useState<AnalysisGoal>("compare-groups");
  const [dvType, setDvType] = useState<DvScaleType>("continuous");
  const [structure, setStructure] = useState<DataStructureType>("independent-2");
  const [assumption, setAssumption] = useState<AssumptionProfile>("parametric");
  const [codeLang, setCodeLang] = useState<"r" | "stata" | "python">("r");
  const [searchQuery, setSearchQuery] = useState("");
  const [dvVar, setDvVar] = useState("");
  const [ivVar, setIvVar] = useState("");
  const [idVar, setIdVar] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const t = (vi: string, en: string, zh: string) => tx(languageMode, { vi, en, zh });

  // Hydrate from URL query params if shared
  useEffect(() => {
    if (typeof window === "undefined") return;
    const sp = new URLSearchParams(window.location.search);
    const g = sp.get("goal") as AnalysisGoal | null;
    const d = sp.get("dv") as DvScaleType | null;
    const s = sp.get("struct") as DataStructureType | null;
    const a = sp.get("assump") as AssumptionProfile | null;
    if (g && ["compare-groups", "association", "predict-model", "causal-panel"].includes(g)) setGoal(g);
    if (d && ["continuous", "binary", "ordinal", "count", "time-to-event", "categorical"].includes(d)) setDvType(d);
    if (s && ["independent-2", "independent-3plus", "paired-repeated", "cross-sectional-multi", "panel-nested"].includes(s)) setStructure(s);
    if (a && ["parametric", "non-parametric", "endogenous"].includes(a)) setAssumption(a);
  }, []);

  const rankedTests = useMemo(() => {
    return ALL_STATISTICAL_TESTS.map((item) => {
      let score = 0;
      if (item.goals.includes(goal)) score += 35;
      if (item.dvTypes.includes(dvType)) score += 30;
      if (item.structures.includes(structure)) score += 20;
      if (item.assumptions.includes(assumption)) score += 15;
      return { ...item, score };
    })
      .sort((a, b) => b.score - a.score)
      .slice(0, 4);
  }, [goal, dvType, structure, assumption]);

  const filteredCatalog = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return ALL_STATISTICAL_TESTS;
    return ALL_STATISTICAL_TESTS.filter((item) => {
      const hay = `${item.nameVi} ${item.nameEn} ${item.nameZh} ${item.whenToUseVi} ${item.whenToUseEn} ${item.codeR} ${item.codeStata}`.toLowerCase();
      return hay.includes(q);
    });
  }, [searchQuery]);

  const displayedTests =
    viewMode === "wizard"
      ? rankedTests
      : filteredCatalog.map((item) => ({ ...item, score: 100 }));

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(key);
      setTimeout(() => setCopiedId((prev) => (prev === key ? null : prev)), 1700);
    } catch {
      // ignore
    }
  };

  const handleShareLink = () => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams({
      goal,
      dv: dvType,
      struct: structure,
      assump: assumption,
    });
    const url = `${window.location.origin}${window.location.pathname}?${params.toString()}`;
    window.history.replaceState({}, "", `?${params.toString()}`);
    copyText("share", url);
  };

  const handleExportDossier = () => {
    const top = rankedTests[0];
    if (!top) return;
    const md = [
      `# ${t("Báo cáo Chọn Phép Kiểm định Thống kê Chuẩn Q1", "Q1 Statistical Test Selection Dossier", "Q1 统计检验方案推荐报告")}`,
      `- **Goal:** ${goal} | **DV Scale:** ${dvType} | **Structure:** ${structure} | **Assumption:** ${assumption}`,
      dvVar || ivVar ? `- **Variables:** DV = \`${dvVar || "Y"}\`, IV = \`${ivVar || "X"}\`, ID = \`${idVar || "id"}\`` : "",
      "",
      ...rankedTests.slice(0, 3).flatMap((test, idx) => {
        const rawCode =
          codeLang === "r"
            ? test.codeR
            : codeLang === "stata"
              ? test.codeStata
              : test.codePython;
        const personalized = personalizeTestCode(rawCode, dvVar, ivVar, idVar);
        return [
          `## #${idx + 1}. ${t(test.nameVi, test.nameEn, test.nameZh)} (${test.score}% match)`,
          `- **Effect Size:** ${TEST_EFFECT_SIZE_MAP[test.id] ?? "Standardized Effect Size + 95% CI"}`,
          `- **When to Use:** ${t(test.whenToUseVi, test.whenToUseEn, test.whenToUseZh)}`,
          `- **APA 7 Template:** ${t(test.apaTemplateVi, test.apaTemplateEn, test.apaTemplateZh)}`,
          "",
          "```" + codeLang,
          personalized,
          "```",
          "",
        ];
      }),
      buildLocalExportFooter(languageMode),
    ]
      .filter((x) => x !== undefined)
      .join("\n");

    downloadTextFile(md, makeReportFilename("statistical-test-plan", top.id, "md"));
  };

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 border border-indigo-200/90 dark:border-indigo-900/60 shadow-sm overflow-hidden">
      {/* HEADER */}
      <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-indigo-50/90 via-white to-violet-50/70 dark:from-indigo-950/35 dark:via-slate-900 dark:to-violet-950/20 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-indigo-700 dark:text-indigo-400">
            <GitFork size={13} />
            <span>
              {t(
                "Cây Quyết định 21 Phép Kiểm định Q1 & Chiến lược Định danh Nhân quả",
                "21-Test Q1 Statistical & Causal Identification Decision Studio",
                "21 项 Q1 统计检验与因果识别策略决策台"
              )}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleShareLink}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-indigo-400 cursor-pointer"
            >
              {copiedId === "share" ? <Check size={13} className="text-emerald-600" /> : <Share2 size={13} />}
              <span>
                {copiedId === "share"
                  ? t("Đã chép Link!", "Link Copied!", "链接已复制！")
                  : t("Chia sẻ Lựa chọn", "Share Selection", "分享当前选择")}
              </span>
            </button>
            <button
              type="button"
              onClick={handleExportDossier}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold hover:opacity-90 cursor-pointer"
            >
              <Download size={13} />
              <span>{t("Xuất Kế hoạch (.md)", "Export Plan (.md)", "导出方案 (.md)")}</span>
            </button>
          </div>
        </div>

        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          {t(
            "Chọn đúng phép kiểm định trong 4 bước — cá nhân hóa tên biến vào mã R / Stata / Python & câu APA 7",
            "Pick the right Q1 test in 4 steps — live-inject your variable names into R / Stata / Python & APA 7",
            "4 步精准锁定 Q1 统计检验 — 实时注入变量名生成 R / Stata / Python 代码与 APA 7 模板"
          )}
        </h2>

        {/* Mode Switcher + 8 Quick Presets */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="inline-flex rounded-xl bg-white dark:bg-slate-950 p-1 border border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setViewMode("wizard")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition ${
                viewMode === "wizard"
                  ? "bg-indigo-600 text-white"
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900"
              }`}
            >
              {t("Cây Quyết định 4 Bước", "4-Step Decision Tree", "4 步决策树")}
            </button>
            <button
              type="button"
              onClick={() => setViewMode("catalog")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition ${
                viewMode === "catalog"
                  ? "bg-indigo-600 text-white"
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900"
              }`}
            >
              {t(`Tra cứu Nhanh ${ALL_STATISTICAL_TESTS.length} Kiểm định`, `Browse All ${ALL_STATISTICAL_TESTS.length} Tests`, `速查全部 ${ALL_STATISTICAL_TESTS.length} 项检验`)}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <GlossaryLink slug="effect-size" label="Effect Size ↗" compact />
            <GlossaryLink slug="average-marginal-effects-ame" label="AME ↗" compact />
            <GlossaryLink slug="cluster-robust-standard-errors" label="Cluster SE ↗" compact />
          </div>
        </div>

        {viewMode === "wizard" && (
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <span className="text-[11px] font-semibold text-slate-500 mr-1">
              {t("8 Tình huống nhanh:", "8 Quick Scenarios:", "8 大高频场景：")}
            </span>
            {DECISION_TREE_PRESETS.map((pr) => (
              <button
                key={pr.id}
                type="button"
                onClick={() => {
                  setGoal(pr.goal);
                  setDvType(pr.dvType);
                  setStructure(pr.structure);
                  setAssumption(pr.assumption);
                }}
                className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white dark:bg-slate-800 text-indigo-800 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 hover:border-indigo-500 cursor-pointer transition"
              >
                {t(pr.labelVi, pr.labelEn, pr.labelZh)}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="p-6 space-y-6">
        {/* WIZARD MODE: 4-STEP MATRIX */}
        {viewMode === "wizard" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 text-xs">
            {/* Step 1: Goal */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="font-bold text-indigo-700 dark:text-indigo-400 font-mono uppercase text-[11px]">
                1. {t("Mục tiêu phân tích", "Analysis Goal", "分析目标")}
              </div>
              {(
                [
                  { id: "compare-groups" as AnalysisGoal, vi: "So sánh nhóm (Trung bình/Tỷ lệ)", en: "Compare Groups (Means/Rates)", zh: "组间差异比较（均值/比例）" },
                  { id: "association" as AnalysisGoal, vi: "Kiểm tra tương quan / liên hệ", en: "Test Correlation / Association", zh: "变量相关性 / 关联检验" },
                  { id: "predict-model" as AnalysisGoal, vi: "Mô hình hồi quy / Dự báo Y", en: "Regression / Predict Outcome Y", zh: "回归建模 / 预测因变量 Y" },
                  { id: "causal-panel" as AnalysisGoal, vi: "Ước lượng nhân quả / Dữ liệu bảng", en: "Causal Inference / Panel Shock", zh: "因果效应识别 / 面板冲击" },
                ]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setGoal(opt.id)}
                  className={`w-full text-left px-3 py-2 rounded-lg border font-semibold transition cursor-pointer ${
                    goal === opt.id
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-indigo-400"
                  }`}
                >
                  {t(opt.vi, opt.en, opt.zh)}
                </button>
              ))}
            </div>

            {/* Step 2: DV Scale */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="font-bold text-indigo-700 dark:text-indigo-400 font-mono uppercase text-[11px]">
                2. {t("Loại biến phụ thuộc (DV)", "Dependent Variable (DV)", "因变量类型 (DV)")}
              </div>
              {(
                [
                  { id: "continuous" as DvScaleType, vi: "Liên tục / Tỷ lệ [0,1] (ROA, Doanh số)", en: "Continuous / Proportion [0,1]", zh: "连续 / 比例 [0,1] 变量" },
                  { id: "binary" as DvScaleType, vi: "Nhị phân 0/1 (Mua/Không mua)", en: "Binary 0/1 (Yes/No, Churn)", zh: "二元 0/1（购买/流失/违约）" },
                  { id: "ordinal" as DvScaleType, vi: "Thứ bậc (Likert đơn, Xếp hạng)", en: "Ordinal (Rank, Single Likert)", zh: "有序分类（评级、单题 Likert）" },
                  { id: "count" as DvScaleType, vi: "Số đếm (0, 1, 2... Bằng sáng chế)", en: "Count (0, 1, 2... Patents)", zh: "非负计数（专利数、被引数）" },
                  { id: "time-to-event" as DvScaleType, vi: "Thời gian sống còn (Survival)", en: "Time-to-Event (Survival)", zh: "生存时间（事件发生时长）" },
                  { id: "categorical" as DvScaleType, vi: "Định danh ≥ 3 nhóm (Choice)", en: "Nominal 3+ Categories", zh: "无序多分类（3 类及以上）" },
                ]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setDvType(opt.id)}
                  className={`w-full text-left px-3 py-1.5 rounded-lg border font-semibold transition cursor-pointer ${
                    dvType === opt.id
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-indigo-400"
                  }`}
                >
                  {t(opt.vi, opt.en, opt.zh)}
                </button>
              ))}
            </div>

            {/* Step 3: Structure */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="font-bold text-indigo-700 dark:text-indigo-400 font-mono uppercase text-[11px]">
                3. {t("Cấu trúc nhóm / Dữ liệu", "Group / Data Structure", "分组与数据结构")}
              </div>
              {(
                [
                  { id: "independent-2" as DataStructureType, vi: "2 nhóm độc lập (A vs. B)", en: "2 Independent Groups", zh: "2 个独立组别（A vs B）" },
                  { id: "independent-3plus" as DataStructureType, vi: "≥ 3 nhóm độc lập / 2×2", en: "3+ Independent Groups / 2×2", zh: "≥ 3 个独立组别 / 2×2 因子" },
                  { id: "paired-repeated" as DataStructureType, vi: "Ghép cặp / Đo lặp (Trước–Sau)", en: "Paired / Repeated (Pre–Post)", zh: "配对 / 重复测量（前后测）" },
                  { id: "cross-sectional-multi" as DataStructureType, vi: "Cắt ngang nhiều biến giải thích", en: "Cross-Sectional (Multi-X)", zh: "横截面多自变量回归" },
                  { id: "panel-nested" as DataStructureType, vi: "Dữ liệu bảng / Phân cụm (Panel/HLM)", en: "Panel / Nested Clusters", zh: "面板数据 / 多层次聚类" },
                ]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setStructure(opt.id)}
                  className={`w-full text-left px-3 py-2 rounded-lg border font-semibold transition cursor-pointer ${
                    structure === opt.id
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-indigo-400"
                  }`}
                >
                  {t(opt.vi, opt.en, opt.zh)}
                </button>
              ))}
            </div>

            {/* Step 4: Distribution / Identification */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="font-bold text-indigo-700 dark:text-indigo-400 font-mono uppercase text-[11px]">
                4. {t("Giả định phân phối & Nội sinh", "Distribution & Endogeneity", "分布假设与内生性")}
              </div>
              {(
                [
                  { id: "parametric" as AssumptionProfile, vi: "Tham số (Chuẩn / Mẫu đủ lớn)", en: "Parametric (Normal / Large N)", zh: "参数检验（近似正态 / 大样本）" },
                  { id: "non-parametric" as AssumptionProfile, vi: "Phi tham số (Lệch nặng / Nhiều 0 / Nhỏ)", en: "Non-Parametric (Skewed / Zeros / Small)", zh: "非参数（偏态 / 零膨胀 / 小样本）" },
                  { id: "endogenous" as AssumptionProfile, vi: "Nghi ngờ Nội sinh / Biến ẩn", en: "Suspected Endogeneity / OVB", zh: "存在遗漏变量 / 双向因果内生性" },
                ]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setAssumption(opt.id)}
                  className={`w-full text-left px-3 py-2 rounded-lg border font-semibold transition cursor-pointer ${
                    assumption === opt.id
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-indigo-400"
                  }`}
                >
                  {t(opt.vi, opt.en, opt.zh)}
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* CATALOG SEARCH MODE */
          <div className="relative">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t(
                "Tìm nhanh trong 21 phép kiểm định (VD: Welch, ZINB, Quantile, Fractional, RDD, 2SLS, DoubleML, Cox, Mixed Logit)...",
                "Search across all 21 Q1 tests (e.g., Welch, ZINB, Quantile, Fractional, RDD, 2SLS, DoubleML, Cox)...",
                "快速检索全部 21 项统计检验（如 Welch、ZINB、分位数、RDD、2SLS、DoubleML、Cox）..."
              )}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
            />
          </div>
        )}

        {/* LIVE VARIABLE NAME INJECTOR */}
        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-3 text-xs">
          <div className="inline-flex items-center gap-1.5 font-bold text-slate-700 dark:text-slate-200">
            <SlidersHorizontal size={13} className="text-indigo-600" />
            <span>{t("Tự điền tên biến vào Code:", "Inject Your Column Names:", "自定义代码变量名：")}</span>
          </div>
          <input
            type="text"
            value={dvVar}
            onChange={(e) => setDvVar(e.target.value)}
            placeholder="DV (vd: roa)"
            className="w-32 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-xs"
          />
          <input
            type="text"
            value={ivVar}
            onChange={(e) => setIvVar(e.target.value)}
            placeholder="IV / Group (vd: ai_use)"
            className="w-40 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-xs"
          />
          <input
            type="text"
            value={idVar}
            onChange={(e) => setIdVar(e.target.value)}
            placeholder="Cluster/ID (vd: firm_id)"
            className="w-40 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-xs"
          />
          <div className="ml-auto flex items-center gap-1.5">
            <span className="text-slate-500 font-semibold">{t("Mã lệnh:", "Code:", "语言：")}</span>
            {(["r", "stata", "python"] as const).map((langKey) => (
              <button
                key={langKey}
                type="button"
                onClick={() => setCodeLang(langKey)}
                className={`px-2.5 py-1 rounded-lg font-mono uppercase font-bold cursor-pointer ${
                  codeLang === langKey
                    ? "bg-indigo-600 text-white"
                    : "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                }`}
              >
                {langKey}
              </button>
            ))}
          </div>
        </div>

        {/* MATCHED TESTS LIST */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white inline-flex items-center gap-2">
              <Sparkles size={18} className="text-indigo-600" />
              <span>
                {viewMode === "wizard"
                  ? t(
                      "Top 4 Phép kiểm định Phù hợp nhất (Xếp hạng theo độ khớp)",
                      "Top 4 Best-Matched Statistical Tests (Ranked by Fit)",
                      "前 4 项最佳匹配统计检验（按契合度排序）"
                    )
                  : t(
                      `Danh mục Kiểm định Q1 (${displayedTests.length} kết quả)`,
                      `Q1 Statistical Test Catalog (${displayedTests.length} tests)`,
                      `Q1 统计检验速查目录（共 ${displayedTests.length} 项）`
                    )}
              </span>
            </h3>
          </div>

          <div className="space-y-4">
            {displayedTests.map((test, idx) => {
              const rawCode =
                codeLang === "r"
                  ? test.codeR
                  : codeLang === "stata"
                    ? test.codeStata
                    : test.codePython;
              const code = personalizeTestCode(rawCode, dvVar, ivVar, idVar);
              const apaText = t(test.apaTemplateVi, test.apaTemplateEn, test.apaTemplateZh);
              const effectSize = TEST_EFFECT_SIZE_MAP[test.id];
              const aiPrompt = buildTestVerificationPrompt(languageMode, test, dvVar, ivVar, idVar);

              return (
                <article
                  key={test.id}
                  className={`rounded-2xl border p-5 space-y-4 ${
                    viewMode === "wizard" && idx === 0
                      ? "bg-indigo-50/45 dark:bg-indigo-950/20 border-indigo-300 dark:border-indigo-800"
                      : "bg-slate-50/70 dark:bg-slate-950 border-slate-200 dark:border-slate-800"
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        {viewMode === "wizard" && (
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                              idx === 0
                                ? "bg-indigo-600 text-white"
                                : "bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                            }`}
                          >
                            {idx === 0 && <Award size={10} />}#{idx + 1} · {test.score}% MATCH
                          </span>
                        )}
                        {effectSize && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                            Effect Size: {effectSize}
                          </span>
                        )}
                        {test.dictSlug && <GlossaryLink slug={test.dictSlug} compact />}
                      </div>
                      <h4 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
                        {t(test.nameVi, test.nameEn, test.nameZh)}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {t(test.whenToUseVi, test.whenToUseEn, test.whenToUseZh)}
                      </p>
                      {test.nonParametricAltVi && (
                        <div className="text-[11px] text-amber-800 dark:text-amber-300 font-semibold">
                          {t("Phương án phi tham số thay thế: ", "Non-parametric fallback: ", "非参数替代方案：")}
                          {t(test.nonParametricAltVi, test.nonParametricAltEn ?? "", test.nonParametricAltZh ?? "")}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => copyText(`${test.id}-ai`, aiPrompt)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-800 text-xs font-bold text-indigo-700 dark:text-indigo-300 hover:border-indigo-500 cursor-pointer"
                      >
                        {copiedId === `${test.id}-ai` ? <Check size={12} className="text-emerald-600" /> : <Terminal size={12} />}
                        <span>
                          {copiedId === `${test.id}-ai`
                            ? t("Đã chép Prompt", "Copied", "已复制")
                            : t("Prompt AI Kiểm định", "AI Audit Prompt", "AI 审核词")}
                        </span>
                      </button>
                      {test.methodSlug && (
                        <Link
                          href={withLocalePrefix(`/phuong-phap-nghien-cuu/${test.methodSlug}`, languageMode)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold text-indigo-700 dark:text-indigo-400 hover:border-indigo-500"
                        >
                          <span>{t("Mở Trạm AI", "Open AI Studio", "进入 AI 实验室")}</span>
                          <ArrowRight size={12} />
                        </Link>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                    <div className="lg:col-span-5 p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
                      <div className="font-bold text-slate-800 dark:text-slate-100">
                        {t("Giả định & Chỉ số bắt buộc báo cáo:", "Assumptions & Required Reporting:", "必备前提假设与报告指标：")}
                      </div>
                      <ul className="space-y-1 text-slate-600 dark:text-slate-300">
                        {tx(languageMode, {
                          vi: test.assumptionsCheckVi,
                          en: test.assumptionsCheckEn,
                          zh: test.assumptionsCheckZh,
                        }).map((item, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <CheckCircle2 size={13} className="text-emerald-600 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="lg:col-span-7 space-y-3">
                      <div className="rounded-xl bg-slate-900 border border-slate-800 overflow-hidden">
                        <div className="px-3 py-1.5 border-b border-slate-800 flex items-center justify-between text-[11px]">
                          <span className="font-mono font-bold text-indigo-300 inline-flex items-center gap-1">
                            <Code2 size={12} /> {codeLang.toUpperCase()}
                          </span>
                          <button
                            type="button"
                            onClick={() => copyText(`${test.id}-code`, code)}
                            className="text-slate-300 hover:text-white inline-flex items-center gap-1 cursor-pointer"
                          >
                            {copiedId === `${test.id}-code` ? <Check size={11} /> : <Copy size={11} />}
                            <span>{copiedId === `${test.id}-code` ? t("Đã chép", "Copied", "已复制") : "Copy"}</span>
                          </button>
                        </div>
                        <pre className="p-3 text-xs font-mono text-slate-100 overflow-x-auto leading-relaxed whitespace-pre-wrap">
                          {code}
                        </pre>
                      </div>

                      <div className="p-3 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900 text-xs space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-emerald-900 dark:text-emerald-300 inline-flex items-center gap-1">
                            <FileText size={12} />
                            {t("Mẫu câu viết kết quả chuẩn APA 7:", "APA 7 Reporting Template:", "APA 7 结果写作模板：")}
                          </span>
                          <button
                            type="button"
                            onClick={() => copyText(`${test.id}-apa`, apaText)}
                            className="text-emerald-700 dark:text-emerald-400 font-semibold inline-flex items-center gap-1 cursor-pointer"
                          >
                            {copiedId === `${test.id}-apa` ? <Check size={11} /> : <Copy size={11} />}
                            <span>Copy</span>
                          </button>
                        </div>
                        <p className="font-serif italic text-emerald-950 dark:text-emerald-100 leading-relaxed">
                          {apaText}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Download,
  ExternalLink,
  Check,
  ArrowLeft,
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  BookOpen,
  Layers,
  Eye,
  RotateCcw,
  FileSpreadsheet,
  FileText,
  Sparkles,
} from "lucide-react";
import {
  DbSourceId,
  DbGoalId,
  DbTone,
  MKT_PRIMARY_SOURCES,
  MKT_CRITERIA,
  MKT_SCENARIOS,
  MKT_RECORD_FIELDS,
  MKT_EXPORT_FORMATS,
  MKT_EXPORT_GOALS,
  MKT_REAL_EXPORT_GUIDES,
  MKT_SUPPORT_SOURCES,
  MKT_SPECIALIST_LISTS,
  MKT_CHECKLIST_ITEMS,
  MKT_DB_QUIZ,
  buildSimulatedExportCsv,
  buildFieldCodeTableCsv,
  buildSearchLogTemplateCsv,
  buildQuizResultCsv,
} from "@/lib/marketing-database-lab-data";
import { ScreeningDoc } from "@/lib/marketing-lab-algorithms";
import DataCleaningPrismaView from "@/components/marketing-lab/DataCleaningPrismaView";
import { type SupportedLanguage, tx, useLanguage } from "@/lib/i18n";

interface DatabaseLabViewProps {
  languageMode: SupportedLanguage;
  onToast: (msg: string) => void;
  onPrismaUpdated?: (stats: { identified: number; duplicates: number }) => void;
  onSendToScreening?: (docs: ScreeningDoc[]) => void;
}

type StepNum = 1 | 2 | 3 | 4 | 5 | 6 | 7;

const TONE_STYLES: Record<
  DbTone,
  { borderTop: string; badge: string; softBg: string; text: string; activeTab: string }
> = {
  teal: {
    borderTop: "border-t-4 border-t-[#087f79]",
    badge: "bg-[#087f79] text-white",
    softBg: "bg-[#e6f5f4] dark:bg-teal-950/45 border-teal-200 dark:border-teal-800",
    text: "text-[#087f79] dark:text-teal-300",
    activeTab: "bg-[#087f79] text-white border-[#087f79]",
  },
  blue: {
    borderTop: "border-t-4 border-t-[#2766c6]",
    badge: "bg-[#2766c6] text-white",
    softBg: "bg-[#ebf2fc] dark:bg-blue-950/45 border-blue-200 dark:border-blue-800",
    text: "text-[#2766c6] dark:text-blue-300",
    activeTab: "bg-[#2766c6] text-white border-[#2766c6]",
  },
  purple: {
    borderTop: "border-t-4 border-t-[#7455aa]",
    badge: "bg-[#7455aa] text-white",
    softBg: "bg-[#f2eef8] dark:bg-purple-950/45 border-purple-200 dark:border-purple-800",
    text: "text-[#7455aa] dark:text-purple-300",
    activeTab: "bg-[#7455aa] text-white border-[#7455aa]",
  },
  amber: {
    borderTop: "border-t-4 border-t-[#aa6018]",
    badge: "bg-[#aa6018] text-white",
    softBg: "bg-[#fdf3e7] dark:bg-amber-950/45 border-amber-200 dark:border-amber-800",
    text: "text-[#aa6018] dark:text-amber-300",
    activeTab: "bg-[#aa6018] text-white border-[#aa6018]",
  },
  rose: {
    borderTop: "border-t-4 border-t-[#ad4c70]",
    badge: "bg-[#ad4c70] text-white",
    softBg: "bg-[#faedf2] dark:bg-rose-950/45 border-rose-200 dark:border-rose-800",
    text: "text-[#ad4c70] dark:text-rose-300",
    activeTab: "bg-[#ad4c70] text-white border-[#ad4c70]",
  },
  navy: {
    borderTop: "border-t-4 border-t-[#173b50]",
    badge: "bg-[#173b50] text-white",
    softBg: "bg-slate-100 dark:bg-slate-800/70 border-slate-300 dark:border-slate-700",
    text: "text-[#173b50] dark:text-slate-200",
    activeTab: "bg-[#173b50] text-white border-[#173b50]",
  },
};

const STEP_META: { num: StepNum; code: string; vi: string; en: string; zh: string; tone: DbTone }[] = [
  { num: 1, code: "01", vi: "Mở thẻ nguồn", en: "Source cards", zh: "数据源卡片", tone: "teal" },
  { num: 2, code: "02", vi: "Chọn nguồn", en: "Choose source", zh: "选择数据源", tone: "blue" },
  { num: 3, code: "03", vi: "Trường dữ liệu", en: "Metadata fields", zh: "元数据字段", tone: "purple" },
  { num: 4, code: "04", vi: "Xuất thử", en: "Export simulator", zh: "导出模拟", tone: "amber" },
  { num: 5, code: "05", vi: "Nguồn bổ trợ", en: "Open & local", zh: "补充数据源", tone: "rose" },
  { num: 6, code: "06", vi: "Tài liệu", en: "Resources", zh: "模板与资料", tone: "teal" },
  { num: 7, code: "07", vi: "Trắc nghiệm", en: "Quiz (10)", zh: "自测（10题）", tone: "navy" },
];

function triggerDownload(content: string, filename: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function DatabaseLabView({
  languageMode,
  onToast,
  onPrismaUpdated,
  onSendToScreening,
}: DatabaseLabViewProps) {
  const { lang: siteLang } = useLanguage();
  const activeLang: SupportedLanguage =
    languageMode === "zh" ? "zh" : siteLang === "zh" ? "zh" : languageMode;
  const t = (vi: string, en: string, zh: string) => tx(activeLang, { vi, en, zh });
  const bi = (vi: string, en: string) => (activeLang === "vi" ? vi : en);

  const [step, setStep] = useState<StepNum>(1);
  const [showAll, setShowAll] = useState(false);

  // Step 01: open source cards
  const [openSources, setOpenSources] = useState<Record<string, boolean>>({});

  // Step 02: criteria & dark-navy scenario chooser
  const [openCriteria, setOpenCriteria] = useState<Record<string, boolean>>({ scope: true });
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [scenarioChoices, setScenarioChoices] = useState<Record<string, string>>({});

  // Step 03: 9-field inspector & citation direction playground
  const [activeFieldId, setActiveFieldId] = useState<string>("TI");
  const [visitedFields, setVisitedFields] = useState<string[]>(["TI"]);
  const [citationDir, setCitationDir] = useState<"outgoing" | "incoming">("outgoing");
  const [showFieldTable, setShowFieldTable] = useState(false);
  const [showCrosswalk, setShowCrosswalk] = useState(false);

  // Step 04: export simulator
  const [simSource, setSimSource] = useState<DbSourceId>("scopus");
  const [simGoal, setSimGoal] = useState<DbGoalId>("cocitation");
  const [simFormat, setSimFormat] = useState<string>("CSV");
  const [simFields, setSimFields] = useState<string[]>(["AU", "TI", "DI"]);
  const [simValidated, setSimValidated] = useState<boolean | null>(null);
  const [missingFields, setMissingFields] = useState<string[]>([]);
  const [showRealGuides, setShowRealGuides] = useState(false);

  // Step 05: supplementary sources
  const [openSupport, setOpenSupport] = useState<Record<string, boolean>>({});

  // Step 06: 7-item checklist
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  // Step 07: 10-question quiz
  const [quizAnswers, setQuizAnswers] = useState<Record<string, "A" | "B" | "C" | "D">>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const visibleStep = (n: StepNum) => showAll || step === n;

  const jumpToStep = (n: StepNum) => {
    setStep(n);
    if (showAll) {
      document.getElementById(`db-step-${n}`)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Step 03 helpers
  const selectField = (id: string) => {
    setActiveFieldId(id);
    setVisitedFields((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };
  const activeField =
    MKT_RECORD_FIELDS.find((f) => f.id === activeFieldId) || MKT_RECORD_FIELDS[1];

  // Step 04 helpers
  const currentGoalDef = MKT_EXPORT_GOALS.find((g) => g.id === simGoal) || MKT_EXPORT_GOALS[0];

  const handleSourceChange = (src: DbSourceId) => {
    setSimSource(src);
    setSimFormat(MKT_EXPORT_FORMATS[src][0]);
    setSimValidated(null);
    setMissingFields([]);
  };

  const handleGoalChange = (g: DbGoalId) => {
    setSimGoal(g);
    setSimValidated(null);
    setMissingFields([]);
  };

  const toggleSimField = (id: string) => {
    setSimFields((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
    setSimValidated(null);
    setMissingFields([]);
  };

  const applyRecommendedFields = () => {
    setSimFields(currentGoalDef.recommendedFields);
    setSimValidated(null);
    setMissingFields([]);
    onToast(
      t(
        "Đã chọn bộ trường gợi ý cho mục tiêu!",
        "Applied recommended fields for this goal!",
        "已自动勾选该分析目标的推荐字段！"
      )
    );
  };

  const validateSim = () => {
    const missing = currentGoalDef.requiredFields.filter((f) => !simFields.includes(f));
    setMissingFields(missing);
    setSimValidated(missing.length === 0);
  };

  const handleDownloadSimCsv = () => {
    const csv = buildSimulatedExportCsv(simSource, simFormat, simGoal, simFields);
    triggerDownload(
      csv,
      "DU_LIEU_MINH_HOA_MARKETING_KHONG_DUNG_NGHIEN_CUU.csv",
      "text/csv;charset=utf-8;"
    );
    onToast(t("Đã tải file CSV minh họa!", "Downloaded sample CSV!", "已下载示例 CSV 文件！"));
  };

  // Step 06 helpers
  const checklistCount = MKT_CHECKLIST_ITEMS.filter((c) => checkedItems[c.id]).length;
  const handleDownloadSummaryTxt = () => {
    const lines = t(
      [
        "=== MARKETING DATABASE LAB — TÀI LIỆU TỔNG HỢP ===",
        "",
        "1. 5 nguồn chính: Scopus, Web of Science Core Collection, Business Source Complete (EBSCO), Google Scholar, Publish or Perish (PoP).",
        "2. 9 trường cốt lõi: AU, TI, AB, DE/ID, C1, AU_CO*, DI, CR, TC.",
        "3. Nguyên tắc vàng:",
        "   - Luôn tách rõ CR (chiều đi ra: A -> B, C) và TC (chiều đi vào: X -> A).",
        "   - Không nhầm quốc gia cơ quan tác giả (AU_CO*) với địa bàn thu thập mẫu.",
        "   - Không cộng gộp trực tiếp lượt trích dẫn từ 2 CSDL khác nhau.",
        "   - Lưu đủ hồ sơ PRISMA-S 7 mục để đảm bảo khả năng tái lập.",
      ].join("\n"),
      [
        "=== MARKETING DATABASE LAB — SUMMARY CHEAT SHEET ===",
        "",
        "1. 5 primary sources: Scopus, Web of Science Core Collection, Business Source Complete (EBSCO), Google Scholar, Publish or Perish (PoP).",
        "2. 9 core metadata fields: AU, TI, AB, DE/ID, C1, AU_CO*, DI, CR, TC.",
        "3. Golden rules:",
        "   - Always distinguish CR (outgoing references: A -> B, C) from TC (incoming citations: X -> A).",
        "   - Do not confuse author affiliation country (AU_CO*) with empirical sampling location.",
        "   - Never sum raw citation counts across two different databases.",
        "   - Maintain all 7 PRISMA-S audit items for reproducibility.",
      ].join("\n"),
      [
        "=== 市场营销数据库实验室 — 核心速查手册 ===",
        "",
        "1. 5 个核心数据源：Scopus、WoS Core Collection、Business Source Complete (EBSCO)、Google Scholar、Publish or Perish (PoP)。",
        "2. 9 个核心 Metadata 字段：AU、TI、AB、DE/ID、C1、AU_CO*、DI、CR、TC。",
        "3. 黄金准则：",
        "   - 始终区分 CR（出向参考文献：A -> B, C）与 TC（入向被引频次：X -> A）。",
        "   - 切勿将作者机构所在国家（AU_CO*）与实证样本采集地混淆。",
        "   - 切勿直接合并相加两个不同数据库的原始被引次数。",
        "   - 完整记录 7 项 PRISMA-S 检索档案以确保研究可复现。",
      ].join("\n")
    );
    triggerDownload(lines, "Marketing_Database_Lab_Summary.txt", "text/plain;charset=utf-8");
    onToast(t("Đã tải tài liệu tổng hợp!", "Downloaded summary guide!", "已下载核心速查手册！"));
  };

  // Step 07 helpers
  const answeredCount = Object.keys(quizAnswers).length;
  const quizScore = MKT_DB_QUIZ.filter((q) => quizAnswers[q.id] === q.correct).length;

  const activeScenario = MKT_SCENARIOS[scenarioIdx] || MKT_SCENARIOS[0];
  const currentStepMeta = STEP_META.find((s) => s.num === step) || STEP_META[0];

  return (
    <div className="space-y-6">
      {/* Real Client-Side Deduplication, Metadata Audit & VOSviewer Thesaurus */}
      <DataCleaningPrismaView
        languageMode={activeLang === "vi" ? "vi" : "en"}
        onPrismaUpdated={onPrismaUpdated}
        onSendToScreening={onSendToScreening}
        onToast={onToast}
      />

      {/* Hero Banner */}
      <div className="p-5 sm:p-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-2 max-w-2xl">
          <div className="text-[11px] font-mono font-bold tracking-widest uppercase text-[#087f79] dark:text-teal-400">
            {t(
              "Database Lab · Học qua khám phá · Áp dụng vào Marketing",
              "Database Lab · Interactive Bibliometric Workshop",
              "Database Lab · 市场营销文献计量数据库交互工作坊"
            )}
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#173548] dark:text-white leading-tight">
            {t(
              "Hiểu nguồn dữ liệu Marketing. Thử ngay từng bước.",
              "Understand Marketing databases. Practice every step.",
              "深入掌握营销学术数据库，逐步实操演练"
            )}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {t(
              "So sánh Scopus, WoS, EBSCO, Google Scholar & PoP; khám phá 9 trường metadata; xuất thử dữ liệu; chuẩn hóa nhật ký PRISMA-S và tự kiểm tra 10 câu.",
              "Compare Scopus, WoS, EBSCO, Google Scholar & PoP; inspect 9 core metadata fields; simulate exports; manage PRISMA-S logs; and test your knowledge.",
              "系统对比 Scopus、WoS、EBSCO、Google Scholar 与 PoP；剖析 9 个核心 Metadata 字段；演练数据导出与 PRISMA-S 日志规范，并完成 10 题自测。"
            )}
          </p>
        </div>

        <div className="flex flex-col items-start lg:items-end gap-3 shrink-0">
          <div className="no-print flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => jumpToStep(6)}
              className="px-3.5 py-2 rounded-xl bg-[#087f79] hover:bg-[#066863] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition"
            >
              <Download size={14} />
              <span>{t("Tải tài liệu", "Resources", "下载资料")}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold flex items-center gap-1.5 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer transition"
            >
              <Eye size={14} />
              <span>
                {showAll
                  ? t("Học từng bước", "Step-by-step view", "分步学习视图")
                  : t("Xem toàn bộ", "Show all 7 steps", "展开全部 7 步")}
              </span>
            </button>
          </div>
          {!showAll && (
            <div className="hidden lg:flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
              <span className="px-2 py-0.5 rounded bg-teal-50 dark:bg-teal-950/60 text-[#087f79] dark:text-teal-300 font-bold">
                {currentStepMeta.code}
              </span>
              <span>
                {t("TRONG 07 BƯỚC KHÁM PHÁ", "OF 07 DISCOVERY STEPS", "共 07 个探索步骤")}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* 7-Step Tab Bar */}
      <div
        role="tablist"
        aria-label={t("Các bước học Database Lab", "Database Lab steps", "Database Lab 学习步骤")}
        className="no-print grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2"
      >
        {STEP_META.map((item) => {
          const isCurrent = !showAll && step === item.num;
          const toneStyle = TONE_STYLES[item.tone];
          return (
            <button
              key={item.num}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              onClick={() => {
                setShowAll(false);
                setStep(item.num);
              }}
              className={`px-2.5 py-2.5 rounded-xl border text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer ${
                isCurrent
                  ? `${toneStyle.activeTab} shadow-sm`
                  : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-400"
              }`}
            >
              <span
                className={`w-5 h-5 rounded-full font-mono text-[10px] font-bold flex items-center justify-center shrink-0 ${
                  isCurrent ? "bg-white/25 text-white" : `${toneStyle.badge} opacity-90`
                }`}
              >
                {item.code}
              </span>
              <span className="truncate">{t(item.vi, item.en, item.zh)}</span>
            </button>
          );
        })}
      </div>

      {/* ================= STEP 01: SOURCE CARDS ================= */}
      {visibleStep(1) && (
        <section
          id="db-step-1"
          className={`p-5 sm:p-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5 ${TONE_STYLES.teal.borderTop}`}
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="text-[11px] font-mono font-bold tracking-widest uppercase text-[#087f79] dark:text-teal-400">
                {t("01 / Nhận diện nguồn", "01 / Identify sources", "01 / 识别数据源")}
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5">
                {t(
                  "Nhận diện nhanh 5 nguồn dữ liệu Marketing cốt lõi",
                  "Recognize the 5 core Marketing databases",
                  "快速认识 5 大核心市场营销数据库"
                )}
              </h3>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() =>
                  setOpenSources(
                    Object.fromEntries(MKT_PRIMARY_SOURCES.map((s) => [s.id, true]))
                  )
                }
                className="px-3 py-1.5 rounded-lg border border-teal-300 dark:border-teal-800 text-xs font-semibold text-[#087f79] dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-950/40 cursor-pointer"
              >
                {t("Mở 5 thẻ", "Expand all 5", "展开全部 5 张")}
              </button>
              <button
                type="button"
                onClick={() => setOpenSources({})}
                className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                {t("Thu gọn", "Collapse", "全部收起")}
              </button>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl bg-teal-50/70 dark:bg-teal-950/30 border border-teal-200/70 dark:border-teal-900 text-xs text-slate-700 dark:text-slate-300">
            <strong>{t("Thử ngay:", "Try now:", "立即尝试：")}</strong>{" "}
            {t(
              "Bấm hoặc chạm vào từng thẻ để xem rõ đây là gì, dùng khi nào và ví dụ áp dụng trong Marketing.",
              "Click any card to inspect its role, Marketing use case, and key caution.",
              "点击任意卡片，查看该数据库的定位、市场营销适用场景与关键注意事项。"
            )}
          </div>

          {/* 6-col balanced grid: 3-up top, 2-up bottom */}
          <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
            {MKT_PRIMARY_SOURCES.map((src, idx) => {
              const toneStyle = TONE_STYLES[src.tone];
              const isOpen = Boolean(openSources[src.id]);
              const spanClass = idx < 3 ? "md:col-span-2" : "md:col-span-3";
              return (
                <div
                  key={src.id}
                  className={`${spanClass} rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/60 overflow-hidden transition ${toneStyle.borderTop}`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenSources((p) => ({ ...p, [src.id]: !p[src.id] }))
                    }
                    className="w-full text-left p-4 sm:p-5 space-y-2.5 hover:bg-slate-100/70 dark:hover:bg-slate-900/70 transition cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`px-2.5 py-1 rounded-lg font-mono font-bold text-xs ${toneStyle.badge}`}>
                        {src.badge}
                      </span>
                      <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
                        {bi(src.roleVi, src.roleEn)}
                      </span>
                    </div>
                    <div className="font-bold text-base text-slate-900 dark:text-white">
                      {src.name}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {bi(src.subtitleVi, src.subtitleEn)}
                    </p>
                    <div className={`text-xs font-semibold flex items-center gap-1 pt-1 ${toneStyle.text}`}>
                      <span>
                        {isOpen
                          ? t("Thu gọn", "Hide details", "收起详情")
                          : t("Thông tin và cách dùng", "Details & usage", "查看详情与用法")}
                      </span>
                      {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-4 sm:px-5 pb-5 pt-2 border-t border-slate-200 dark:border-slate-800 space-y-3 text-xs">
                      <dl className="space-y-2.5">
                        <div>
                          <dt className="font-bold text-slate-900 dark:text-white">
                            {t("Đây là gì?", "What is it?", "这是什么？")}
                          </dt>
                          <dd className="text-slate-600 dark:text-slate-300 mt-0.5">
                            {bi(src.whatIsItVi, src.whatIsItEn)}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-bold text-slate-900 dark:text-white">
                            {t("Dùng khi nào?", "When to use?", "何时使用？")}
                          </dt>
                          <dd className="text-slate-600 dark:text-slate-300 mt-0.5">
                            {bi(src.whenToUseVi, src.whenToUseEn)}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-bold text-slate-900 dark:text-white">
                            {t("Ví dụ áp dụng", "Marketing example", "营销应用示例")}
                          </dt>
                          <dd className="text-slate-600 dark:text-slate-300 mt-0.5">
                            {bi(src.exampleVi, src.exampleEn)}
                          </dd>
                        </div>
                      </dl>
                      <div className={`p-3 rounded-xl border ${toneStyle.softBg}`}>
                        <span className="font-bold text-slate-900 dark:text-white">
                          {t("Ghi nhớ: ", "Remember: ", "要点提示：")}
                        </span>
                        <span className="text-slate-700 dark:text-slate-200">
                          {bi(src.rememberVi, src.rememberEn)}
                        </span>
                      </div>
                      <a
                        href={src.docUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        <span>
                          {t("Đọc từ nguồn chính thức", "Official documentation", "查看官方文档")}
                        </span>
                        <ExternalLink size={12} />
                      </a>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800/70 text-xs text-amber-900 dark:text-amber-100">
            <strong>{t("Điểm cần nhớ:", "Key takeaway:", "核心要点：")}</strong>{" "}
            {t(
              "Publish or Perish (PoP) chỉ là phần mềm trung gian lấy dữ liệu từ nguồn ngoài (Google Scholar, OpenAlex, Crossref...). Chất lượng trường dữ liệu phụ thuộc hoàn toàn vào nguồn bạn chọn.",
              "Publish or Perish (PoP) retrieves records from external databases—always verify which underlying source is selected before trusting its metadata.",
              "Publish or Perish (PoP) 只是从外部数据库（如 Google Scholar、OpenAlex、Crossref 等）抓取数据的工具，Metadata 字段质量完全取决于所选的底层数据源。"
            )}
          </div>
        </section>
      )}

      {/* ================= STEP 02: CHOOSE SOURCE & SCENARIOS ================= */}
      {visibleStep(2) && (
        <section
          id="db-step-2"
          className={`p-5 sm:p-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6 ${TONE_STYLES.blue.borderTop}`}
        >
          <div>
            <div className="text-[11px] font-mono font-bold tracking-widest uppercase text-[#2766c6] dark:text-blue-400">
              {t("02 / Chọn nguồn theo mục tiêu", "02 / Choose source", "02 / 按目标选择数据源")}
            </div>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5">
              {t(
                "4 tiêu chí đánh giá & 3 tình huống chọn nguồn",
                "4 Evaluation Criteria & 3 Marketing Scenarios",
                "4 项评估维度与 3 个市场营销选库情境"
              )}
            </h3>
          </div>

          {/* 4 Criteria Accordions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {MKT_CRITERIA.map((crit) => {
              const isOpen = Boolean(openCriteria[crit.id]);
              return (
                <div
                  key={crit.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-50/50 dark:bg-slate-950/50"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenCriteria((p) => ({ ...p, [crit.id]: !p[crit.id] }))
                    }
                    className="w-full text-left p-4 flex items-center justify-between gap-3 hover:bg-slate-100/70 dark:hover:bg-slate-900 cursor-pointer"
                  >
                    <div>
                      <div className="text-[11px] font-mono font-bold text-[#2766c6] dark:text-blue-400">
                        {crit.num} · {bi(crit.titleVi, crit.titleEn)}
                      </div>
                      <div className="text-xs font-medium text-slate-600 dark:text-slate-300 mt-0.5">
                        {bi(crit.promptVi, crit.promptEn)}
                      </div>
                    </div>
                    {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 pt-2 border-t border-slate-200 dark:border-slate-800 space-y-3">
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {bi(crit.guidanceVi, crit.guidanceEn)}
                      </p>
                      <table className="w-full text-xs border-collapse">
                        <tbody>
                          {crit.rows.map((r) => (
                            <tr
                              key={r.source}
                              className="border-t border-slate-200/70 dark:border-slate-800"
                            >
                              <td className="py-2 pr-3 font-semibold text-slate-900 dark:text-white whitespace-nowrap align-top">
                                {r.source}
                              </td>
                              <td className="py-2 text-slate-600 dark:text-slate-300">
                                {bi(r.noteVi, r.noteEn)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Dark-Navy Scenario Chooser */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#173b50] text-white space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-[10px] font-mono tracking-widest uppercase text-teal-300 font-bold">
                  {t("Thực hành tình huống", "Interactive Practice", "情境交互演练")}
                </div>
                <h4 className="font-serif text-lg sm:text-xl font-bold mt-0.5">
                  {t("Bạn sẽ chọn cách nào?", "Which approach would you pick?", "你会选择哪种方案？")}
                </h4>
              </div>
              <div className="flex flex-wrap gap-1.5 bg-black/25 p-1 rounded-xl">
                {MKT_SCENARIOS.map((sc, idx) => (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => setScenarioIdx(idx)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                      scenarioIdx === idx
                        ? "bg-white text-[#173b50]"
                        : "text-slate-200 hover:bg-white/10"
                    }`}
                  >
                    {bi(sc.tabVi, sc.tabEn)}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="font-bold text-sm text-teal-200">
                {bi(activeScenario.titleVi, activeScenario.titleEn)}
              </div>
              <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
                {bi(activeScenario.promptVi, activeScenario.promptEn)}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {activeScenario.options.map((opt) => {
                const picked = scenarioChoices[activeScenario.id] === opt.letter;
                return (
                  <button
                    key={opt.letter}
                    type="button"
                    aria-pressed={picked}
                    onClick={() =>
                      setScenarioChoices((p) => ({
                        ...p,
                        [activeScenario.id]: opt.letter,
                      }))
                    }
                    className={`text-left p-4 rounded-xl border transition cursor-pointer flex flex-col gap-2 ${
                      picked
                        ? opt.isCorrect
                          ? "bg-emerald-500/25 border-emerald-400 text-white"
                          : "bg-amber-500/25 border-amber-400 text-white"
                        : "bg-white/10 border-white/15 hover:bg-white/15 text-slate-100"
                    }`}
                  >
                    <span className="w-6 h-6 rounded-full bg-white/20 font-mono text-xs font-bold flex items-center justify-center">
                      {opt.letter}
                    </span>
                    <span className="text-xs leading-relaxed">
                      {bi(opt.textVi, opt.textEn)}
                    </span>
                  </button>
                );
              })}
            </div>

            {scenarioChoices[activeScenario.id] && (() => {
              const chosenOpt = activeScenario.options.find(
                (o) => o.letter === scenarioChoices[activeScenario.id]
              );
              if (!chosenOpt) return null;
              return (
                <div
                  className={`p-3.5 rounded-xl border text-xs sm:text-sm ${
                    chosenOpt.isCorrect
                      ? "bg-emerald-950/60 border-emerald-400/60 text-emerald-100"
                      : "bg-amber-950/60 border-amber-400/60 text-amber-100"
                  }`}
                >
                  <strong>
                    {chosenOpt.isCorrect
                      ? t("Phù hợp với tình huống: ", "Strong fit: ", "高度契合该情境：")
                      : t("Hãy cân nhắc lại: ", "Reconsider: ", "建议重新考量：")}
                  </strong>
                  {bi(chosenOpt.feedbackVi, chosenOpt.feedbackEn)}
                </div>
              );
            })()}
          </div>
        </section>
      )}

      {/* ================= STEP 03: 9 METADATA FIELDS ================= */}
      {visibleStep(3) && (
        <section
          id="db-step-3"
          className={`p-5 sm:p-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6 ${TONE_STYLES.purple.borderTop}`}
        >
          <div>
            <div className="text-[11px] font-mono font-bold tracking-widest uppercase text-[#7455aa] dark:text-purple-400">
              {t("03 / Đọc hiểu 9 trường dữ liệu", "03 / Read metadata fields", "03 / 解读 9 个核心 Metadata 字段")}
            </div>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5">
              {t(
                "Bấm vào từng vùng trên bản ghi Marketing mẫu",
                "Click any region on the sample Marketing record",
                "点击市场营销示例文献记录的任意区域进行剖析"
              )}
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left: Interactive Mock Record */}
            <article className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950 overflow-hidden">
              <div className="px-4 py-2.5 bg-slate-200/70 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 text-[10px] font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300 font-bold">
                {t(
                  "Bản ghi hư cấu · Chỉ dùng để thực hành · Bài A · Năm 2025 giả định",
                  "Fictional record · Practice only · Paper A (2025)",
                  "虚构示例记录 · 仅供练习 · 论文 A（2025）"
                )}
              </div>
              <div className="p-3 sm:p-4 space-y-2">
                {MKT_RECORD_FIELDS.map((field) => {
                  const active = field.id === activeFieldId;
                  return (
                    <button
                      key={field.id}
                      type="button"
                      onClick={() => selectField(field.id)}
                      className={`w-full text-left p-3 rounded-xl border transition cursor-pointer ${
                        active
                          ? "border-[#7455aa] bg-[#f2eef8] dark:bg-purple-950/50 ring-2 ring-purple-400/40"
                          : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-purple-300"
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`px-1.5 py-0.5 rounded font-mono text-[10px] font-bold ${active ? "bg-[#7455aa] text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"}`}>
                          {field.index} {field.code}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                          {bi(field.viName, field.enName)}
                        </span>
                      </div>
                      <div className={`text-xs sm:text-sm ${field.id === "TI" ? "font-bold text-slate-900 dark:text-white" : "text-slate-700 dark:text-slate-300"}`}>
                        {field.sampleValue}
                      </div>
                    </button>
                  );
                })}
              </div>
            </article>

            {/* Right: Sticky Inspector Sidebar */}
            <aside className="lg:col-span-5 lg:sticky lg:top-36 p-5 rounded-2xl border border-purple-200 dark:border-purple-800/70 bg-[#f2eef8]/60 dark:bg-purple-950/25 space-y-4">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-mono font-bold text-[#7455aa] dark:text-purple-300">
                  {t(
                    `Đã khám phá ${visitedFields.length}/9 trường`,
                    `Explored ${visitedFields.length}/9 fields`,
                    `已探索 ${visitedFields.length}/9 个字段`
                  )}
                </span>
                <span className="px-2 py-0.5 rounded bg-[#7455aa] text-white font-mono text-[11px] font-bold">
                  {activeField.code}
                </span>
              </div>

              <div>
                <h4 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
                  {bi(activeField.viName, activeField.enName)}
                </h4>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {activeLang === "vi" ? activeField.enName : activeField.code}
                </div>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <div className="font-bold text-slate-900 dark:text-white mb-0.5">
                    {t("Là gì?", "What is it?", "字段含义")}
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    {bi(activeField.whatIsItVi, activeField.whatIsItEn)}
                  </p>
                </div>
                <div>
                  <div className="font-bold text-slate-900 dark:text-white mb-0.5">
                    {t("Dùng làm gì?", "What is it used for?", "主要用途")}
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    {bi(activeField.usedForVi, activeField.usedForEn)}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/70 text-amber-900 dark:text-amber-100">
                  <strong>{t("Dễ nhầm ở đâu? ", "Common pitfall: ", "常见误区：")}</strong>
                  {bi(activeField.pitfallVi, activeField.pitfallEn)}
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-purple-200/70 dark:border-purple-800/60">
                {MKT_RECORD_FIELDS.map((f) => {
                  const visited = visitedFields.includes(f.id);
                  const active = activeFieldId === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => selectField(f.id)}
                      className={`px-2 py-1 rounded-md text-[11px] font-mono font-semibold flex items-center gap-1 cursor-pointer transition ${
                        active
                          ? "bg-[#7455aa] text-white"
                          : visited
                            ? "bg-white dark:bg-slate-900 text-[#7455aa] dark:text-purple-300 border border-purple-300 dark:border-purple-700"
                            : "bg-white/70 dark:bg-slate-900/60 text-slate-500 border border-slate-200 dark:border-slate-700"
                      }`}
                    >
                      {visited && <Check size={10} />}
                      <span>{f.code}</span>
                    </button>
                  );
                })}
              </div>
            </aside>
          </div>

          {/* Citation Direction Playground */}
          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h4 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                {t("Trích dẫn đi theo chiều nào?", "Which way do citations flow?", "引文方向如何流动？")}
              </h4>
              <div className="flex p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setCitationDir("outgoing")}
                  className={`px-3 py-1 rounded-lg cursor-pointer ${
                    citationDir === "outgoing"
                      ? "bg-[#7455aa] text-white"
                      : "text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {t("A trích dẫn ai? (CR)", "A cites whom? (CR)", "论文 A 引用了谁？（CR）")}
                </button>
                <button
                  type="button"
                  onClick={() => setCitationDir("incoming")}
                  className={`px-3 py-1 rounded-lg cursor-pointer ${
                    citationDir === "incoming"
                      ? "bg-[#087f79] text-white"
                      : "text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {t("Ai trích dẫn A? (TC)", "Who cites A? (TC)", "谁引用了论文 A？（TC）")}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center text-center">
              <div
                className={`p-3.5 rounded-xl border transition ${
                  citationDir === "incoming"
                    ? "bg-teal-50 dark:bg-teal-950/60 border-[#087f79] font-bold text-[#087f79] dark:text-teal-200"
                    : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 opacity-50"
                }`}
              >
                <div className="text-xs">
                  {t("Bài X mới hơn (2026)", "Newer Paper X (2026)", "较新论文 X（2026）")}
                </div>
                <div className="text-[11px] font-mono mt-0.5">TC count →</div>
              </div>
              <div className="p-3.5 rounded-xl border-2 border-slate-900 dark:border-white bg-white dark:bg-slate-900 font-bold text-sm">
                {t("Bài A đang xem (2025)", "Target Paper A (2025)", "当前目标论文 A（2025）")}
              </div>
              <div
                className={`p-3.5 rounded-xl border transition ${
                  citationDir === "outgoing"
                    ? "bg-purple-50 dark:bg-purple-950/60 border-[#7455aa] font-bold text-[#7455aa] dark:text-purple-200"
                    : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 opacity-50"
                }`}
              >
                <div className="text-xs">→ Donthu 2021, Paul 2021</div>
                <div className="text-[11px] font-mono mt-0.5">Cited References (CR)</div>
              </div>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 text-center">
              {citationDir === "outgoing"
                ? t(
                    "Trường CR lưu danh sách tài liệu gốc mà Bài A trích dẫn ở cuối bài — nền tảng bắt buộc cho phân tích đồng trích dẫn.",
                    "CR captures outgoing references cited BY Paper A — essential for co-citation and bibliographic coupling.",
                    "CR 字段记录论文 A 文末所引用的参考文献列表，是开展共被引与文献耦合分析的必备基础。"
                  )
                : t(
                    "Trường TC đếm số bài xuất bản sau (như Bài X) đã trích dẫn lại Bài A — đo tầm ảnh hưởng học thuật.",
                    "TC counts subsequent papers (like Paper X) that cite Paper A — reflects citation impact over time.",
                    "TC 字段统计后续发表并引用论文 A 的文献数量（如论文 X），用于衡量随时间推移的学术影响力。"
                  )}
            </p>
          </div>

          {/* 2 Expandable Reference Tables */}
          <div className="space-y-3">
            <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
              <button
                type="button"
                onClick={() => setShowFieldTable((v) => !v)}
                className="w-full px-4 py-3 flex items-center justify-between text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-950 cursor-pointer"
              >
                <span>
                  {t(
                    "Bảng 9 trường dữ liệu và ký hiệu viết tắt",
                    "Summary table of 9 metadata fields",
                    "9 个核心 Metadata 字段与代码汇总表"
                  )}
                </span>
                {showFieldTable ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              </button>
              {showFieldTable && (
                <div className="p-4 overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
                        <th className="py-2 pr-3">{t("Trường", "Field", "字段")}</th>
                        <th className="py-2 pr-3">{t("Viết tắt", "Code", "代码")}</th>
                        <th className="py-2 pr-3">{t("Dùng để làm gì?", "Usage", "用途")}</th>
                        <th className="py-2">{t("Cần lưu ý", "Caution", "注意事项")}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {MKT_RECORD_FIELDS.map((f) => (
                        <tr key={f.id}>
                          <td className="py-2 pr-3 font-semibold whitespace-nowrap">{bi(f.viName, f.enName)}</td>
                          <td className="py-2 pr-3 font-mono font-bold text-[#7455aa] dark:text-purple-300">{f.code}</td>
                          <td className="py-2 pr-3 text-slate-600 dark:text-slate-300">{bi(f.usedForVi, f.usedForEn)}</td>
                          <td className="py-2 text-slate-600 dark:text-slate-400">{bi(f.pitfallVi, f.pitfallEn)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
              <button
                type="button"
                onClick={() => setShowCrosswalk((v) => !v)}
                className="w-full px-4 py-3 flex items-center justify-between text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-950 cursor-pointer"
              >
                <span>
                  {t(
                    "Đối chiếu ký hiệu giữa WoS, Scopus và EBSCO",
                    "Tag crosswalk: WoS vs. Scopus vs. EBSCO",
                    "字段代码对照表：WoS、Scopus 与 EBSCO"
                  )}
                </span>
                {showCrosswalk ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              </button>
              {showCrosswalk && (
                <div className="p-4 overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
                        <th className="py-2 pr-3">{t("Trường", "Field", "字段")}</th>
                        <th className="py-2 pr-3">WoS Plain Text</th>
                        <th className="py-2 pr-3">Scopus CSV</th>
                        <th className="py-2">EBSCO</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {MKT_RECORD_FIELDS.map((f) => (
                        <tr key={f.id}>
                          <td className="py-2 pr-3 font-semibold">{bi(f.viName, f.enName)}</td>
                          <td className="py-2 pr-3 font-mono">{f.wosTag}</td>
                          <td className="py-2 pr-3 font-mono">{f.scopusCol}</td>
                          <td className="py-2 font-mono">{f.ebscoTag}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ================= STEP 04: EXPORT SIMULATOR ================= */}
      {visibleStep(4) && (
        <section
          id="db-step-4"
          className={`p-5 sm:p-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6 ${TONE_STYLES.amber.borderTop}`}
        >
          <div>
            <div className="text-[11px] font-mono font-bold tracking-widest uppercase text-[#aa6018] dark:text-amber-400">
              {t(
                "04 / Xuất thử · Mô phỏng học tập",
                "04 / Export simulator (practice only)",
                "04 / 导出模拟器（教学演练）"
              )}
            </div>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5">
              {t(
                "Chọn đúng trường dữ liệu trước khi bấm Xuất file",
                "Configure & validate your export fields",
                "点击导出前正确配置并校验 Metadata 字段"
              )}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <label className="space-y-1 text-xs">
              <span className="font-bold text-slate-700 dark:text-slate-300">
                {t("1. Nguồn xuất", "1. Source database", "1. 导出数据源")}
              </span>
              <select
                value={simSource}
                onChange={(e) => handleSourceChange(e.target.value as DbSourceId)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
              >
                <option value="scopus">Scopus</option>
                <option value="wos">WoS Core Collection</option>
              </select>
            </label>
            <label className="space-y-1 text-xs">
              <span className="font-bold text-slate-700 dark:text-slate-300">
                {t("2. Mục tiêu trong bài tập", "2. Analysis goal", "2. 分析目标")}
              </span>
              <select
                value={simGoal}
                onChange={(e) => handleGoalChange(e.target.value as DbGoalId)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
              >
                {MKT_EXPORT_GOALS.map((g) => (
                  <option key={g.id} value={g.id}>
                    {bi(g.labelVi, g.labelEn)}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-1 text-xs">
              <span className="font-bold text-slate-700 dark:text-slate-300">
                {t("3. Định dạng dự kiến", "3. File format", "3. 目标文件格式")}
              </span>
              <select
                value={simFormat}
                onChange={(e) => setSimFormat(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
              >
                {MKT_EXPORT_FORMATS[simSource].map((fmt) => (
                  <option key={fmt} value={fmt}>
                    {fmt}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-bold text-slate-700 dark:text-slate-300">
                {t(
                  `4. Chọn các trường cần giữ (${simFields.length}/9 trường)`,
                  `4. Select fields to keep (${simFields.length}/9)`,
                  `4. 选择需保留的字段（已选 ${simFields.length}/9）`
                )}
              </span>
              <button
                type="button"
                onClick={applyRecommendedFields}
                className="text-[#aa6018] dark:text-amber-400 font-semibold hover:underline cursor-pointer flex items-center gap-1"
              >
                <Sparkles size={13} />
                <span>{t("Chọn bộ gợi ý", "Auto-pick recommended", "一键勾选推荐字段")}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {MKT_RECORD_FIELDS.map((f) => {
                const checked = simFields.includes(f.id);
                const isMissing = missingFields.includes(f.id);
                return (
                  <label
                    key={f.id}
                    className={`flex items-center gap-2.5 p-3 rounded-xl border text-xs cursor-pointer transition ${
                      isMissing
                        ? "border-2 border-amber-500 bg-amber-50 dark:bg-amber-950/50"
                        : checked
                          ? "border-[#aa6018] bg-[#fdf3e7] dark:bg-amber-950/35"
                          : "border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleSimField(f.id)}
                      className="rounded"
                    />
                    <span className="font-mono font-bold text-[#aa6018] dark:text-amber-300">
                      {f.code}
                    </span>
                    <span className="text-slate-700 dark:text-slate-200 truncate">
                      {bi(f.viName, f.enName)}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Live column chips preview */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="text-[11px] font-mono uppercase text-slate-500 font-bold">
              {t("Xem trước cột trong file CSV", "Simulated CSV columns preview", "模拟 CSV 列字段预览")}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {simFields.map((fid) => {
                if (fid === "DE_ID") {
                  return (
                    <React.Fragment key={fid}>
                      <span className="px-2 py-0.5 rounded-md bg-amber-100 dark:bg-amber-900/50 text-amber-900 dark:text-amber-200 font-mono text-[11px]">
                        DE · Author KW
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-amber-100 dark:bg-amber-900/50 text-amber-900 dark:text-amber-200 font-mono text-[11px]">
                        ID · Index KW
                      </span>
                    </React.Fragment>
                  );
                }
                const f = MKT_RECORD_FIELDS.find((x) => x.id === fid);
                return (
                  <span
                    key={fid}
                    className="px-2 py-0.5 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-[11px] text-slate-700 dark:text-slate-200"
                  >
                    {f?.code}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Actions & Feedback */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={validateSim}
              className="px-4 py-2 rounded-xl bg-[#aa6018] hover:bg-[#8e4f13] text-white text-xs font-semibold cursor-pointer"
            >
              {t("Kiểm tra lựa chọn", "Validate selection", "校验字段配置")}
            </button>
            <button
              type="button"
              disabled={simValidated !== true}
              onClick={handleDownloadSimCsv}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 dark:disabled:bg-slate-700 disabled:cursor-not-allowed text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <Download size={14} />
              <span>{t("Tải CSV minh họa", "Download sample CSV", "下载示例 CSV")}</span>
            </button>
          </div>

          {simValidated === false && (
            <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-100 flex items-start gap-2">
              <AlertTriangle size={15} className="shrink-0 mt-0.5 text-amber-600" />
              <span>
                {t(
                  `Cần điều chỉnh lựa chọn. Thiếu các trường bắt buộc: ${missingFields.join(", ")}. Ô có viền cam là trường còn thiếu.`,
                  `Missing required fields: ${missingFields.join(", ")}. Highlighted checkboxes must be selected before downloading.`,
                  `缺少必填字段：${missingFields.join(", ")}。请先勾选橙色高亮标记的字段后再下载。`
                )}
              </span>
            </div>
          )}

          {simValidated === true && (
            <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 text-xs text-emerald-900 dark:text-emerald-100 space-y-1">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 size={15} className="text-emerald-600" />
                <span>
                  {t(
                    "Đủ nhóm trường cho mục tiêu của bài tập! Đã mở khóa tải CSV minh họa.",
                    "Valid configuration! Sample CSV download is unlocked.",
                    "字段配置完整！已解锁示例 CSV 下载。"
                  )}
                </span>
              </div>
              <p>
                {simSource === "scopus"
                  ? bi(currentGoalDef.tipScopusVi, currentGoalDef.tipScopusEn)
                  : bi(currentGoalDef.tipWosVi, currentGoalDef.tipWosEn)}
              </p>
            </div>
          )}

          {/* Expandable real export guides */}
          <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
            <button
              type="button"
              onClick={() => setShowRealGuides((v) => !v)}
              className="w-full px-4 py-3 flex items-center justify-between text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-950 cursor-pointer"
            >
              <span>
                {t(
                  "Hướng dẫn xuất thực tế cho 5 nguồn",
                  "Real-world export instructions for 5 sources",
                  "5 大数据库真实导出步骤指南"
                )}
              </span>
              {showRealGuides ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            </button>
            {showRealGuides && (
              <div className="p-4 divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                {MKT_REAL_EXPORT_GUIDES.map((g) => (
                  <div key={g.id} className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">{g.name}</div>
                      <p className="text-slate-600 dark:text-slate-300 mt-0.5">{bi(g.stepsVi, g.stepsEn)}</p>
                    </div>
                    <a
                      href={g.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 dark:text-blue-400 font-semibold hover:underline shrink-0 inline-flex items-center gap-1"
                    >
                      <span>{t("Hướng dẫn", "Guide", "操作指南")}</span>
                      <ExternalLink size={11} />
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ================= STEP 05: SUPPLEMENTARY & SPECIALIST ================= */}
      {visibleStep(5) && (
        <section
          id="db-step-5"
          className={`p-5 sm:p-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6 ${TONE_STYLES.rose.borderTop}`}
        >
          <div>
            <div className="text-[11px] font-mono font-bold tracking-widest uppercase text-[#ad4c70] dark:text-rose-400">
              {t(
                "05 / Nguồn bổ trợ & danh mục Marketing",
                "05 / Open & local sources",
                "05 / 开放获取与补充数据源"
              )}
            </div>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5">
              {t(
                "Mở rộng độ phủ bằng nguồn mở và nguồn tiếng Việt",
                "Expand coverage with Open Access & local journals",
                "结合开放获取与区域期刊拓展文献覆盖度"
              )}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
            {MKT_SUPPORT_SOURCES.map((s, idx) => {
              const open = Boolean(openSupport[s.id]);
              const span = idx < 3 ? "md:col-span-2" : "md:col-span-3";
              return (
                <div
                  key={s.id}
                  className={`${span} rounded-2xl border border-rose-200/80 dark:border-rose-900/60 bg-rose-50/40 dark:bg-rose-950/20 overflow-hidden ${TONE_STYLES.rose.borderTop}`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenSupport((p) => ({ ...p, [s.id]: !p[s.id] }))}
                    className="w-full text-left p-4 space-y-1.5 cursor-pointer"
                  >
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded bg-[#ad4c70] text-white font-mono text-[11px] font-bold">
                        {s.badge}
                      </span>
                      {open ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                    </div>
                    <div className="font-bold text-sm text-slate-900 dark:text-white">{s.name}</div>
                    <div className="text-xs text-[#ad4c70] dark:text-rose-300 font-medium">
                      {bi(s.needVi, s.needEn)}
                    </div>
                  </button>
                  {open && (
                    <div className="px-4 pb-4 pt-2 border-t border-rose-200/60 dark:border-rose-900/50 space-y-2 text-xs">
                      <p className="text-slate-700 dark:text-slate-300">{bi(s.descVi, s.descEn)}</p>
                      <p className="text-amber-800 dark:text-amber-200">
                        <strong>{t("Cần kiểm tra: ", "Check: ", "核查要点：")}</strong>
                        {bi(s.mustCheckVi, s.mustCheckEn)}
                      </p>
                      <a
                        href={s.docUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        <span>{t("Tài liệu chính thức", "Official site", "访问官网")}</span>
                        <ExternalLink size={11} />
                      </a>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Marketing Specialist Lists */}
          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
            <h4 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <Layers size={16} className="text-[#ad4c70] dark:text-rose-400" />
              <span>
                {t(
                  "Thêm lựa chọn chuẩn chất lượng cho nghiên cứu Marketing",
                  "Specialist quality lists for Marketing research",
                  "市场营销研究权威期刊分级目录"
                )}
              </span>
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {MKT_SPECIALIST_LISTS.map((item) => (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-rose-400 transition space-y-1"
                >
                  <div className="font-bold text-xs text-slate-900 dark:text-white flex items-center justify-between gap-1">
                    <span>{item.name}</span>
                    <ExternalLink size={11} className="text-slate-400" />
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                    {bi(item.descVi, item.descEn)}
                  </p>
                </a>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800/70 text-xs text-amber-900 dark:text-amber-100">
            <strong>{t("Lưu ý quan trọng:", "Warning:", "重要警示：")}</strong>{" "}
            {t(
              "Tuyệt đối không cộng trực tiếp số lượt trích dẫn từ nhiều nguồn khác nhau (VD: Scopus + Google Scholar) vì sẽ gây đếm trùng nghiêm trọng.",
              "Never sum raw citation counts across merged databases (e.g., Scopus + Google Scholar) without deduplicating the citing sets first.",
              "切勿在未对施引文献去重的情况下，直接将不同数据库（如 Scopus 与 Google Scholar）的原始被引次数相加，否则会造成严重的重复计数。"
            )}
          </div>
        </section>
      )}

      {/* ================= STEP 06: RESOURCES & CHECKLIST ================= */}
      {visibleStep(6) && (
        <section
          id="db-step-6"
          className={`p-5 sm:p-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6 ${TONE_STYLES.teal.borderTop}`}
        >
          <div>
            <div className="text-[11px] font-mono font-bold tracking-widest uppercase text-[#087f79] dark:text-teal-400">
              {t(
                "06 / Tài liệu & hồ sơ tái lập",
                "06 / Templates & checklist",
                "06 / 模板下载与可复现核查表"
              )}
            </div>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5">
              {t(
                "Tài nguyên tải về & bảng kiểm quy trình 7 mục",
                "Downloadable templates & 7-item PRISMA-S checklist",
                "可下载研究模板与 7 项 PRISMA-S 核查清单"
              )}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              type="button"
              onClick={handleDownloadSummaryTxt}
              className="text-left p-4 rounded-2xl border border-teal-200 dark:border-teal-800 bg-teal-50/60 dark:bg-teal-950/30 hover:bg-teal-100/70 transition cursor-pointer space-y-2"
            >
              <FileText size={20} className="text-[#087f79] dark:text-teal-400" />
              <div className="font-bold text-sm text-slate-900 dark:text-white">
                {t("Tài liệu tổng hợp (.txt)", "Summary Cheat Sheet (.txt)", "核心速查手册 (.txt)")}
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {t(
                  "Tóm tắt 5 nguồn chính, 9 trường & nguyên tắc vàng.",
                  "Key rules for Marketing databases & citations.",
                  "汇总 5 大数据源、9 个核心字段与引文规范。"
                )}
              </p>
            </button>
            <button
              type="button"
              onClick={() => {
                triggerDownload(
                  buildFieldCodeTableCsv(),
                  "Marketing_Database_Lab_Bang_ma_truong.csv",
                  "text/csv;charset=utf-8;"
                );
                onToast(
                  t("Đã tải bảng mã trường CSV!", "Downloaded field code CSV!", "已下载字段代码对照 CSV！")
                );
              }}
              className="text-left p-4 rounded-2xl border border-purple-200 dark:border-purple-800 bg-purple-50/60 dark:bg-purple-950/30 hover:bg-purple-100/70 transition cursor-pointer space-y-2"
            >
              <FileSpreadsheet size={20} className="text-[#7455aa] dark:text-purple-400" />
              <div className="font-bold text-sm text-slate-900 dark:text-white">
                {t("Bảng mã trường dữ liệu (.csv)", "Metadata Field Map (.csv)", "Metadata 字段对照表 (.csv)")}
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {t(
                  "Đối chiếu 9 trường chuẩn giữa WoS, Scopus và EBSCO.",
                  "9-row WoS, Scopus & EBSCO crosswalk.",
                  "WoS、Scopus 与 EBSCO 的 9 行标准字段对照。"
                )}
              </p>
            </button>
            <button
              type="button"
              onClick={() => {
                triggerDownload(
                  buildSearchLogTemplateCsv(),
                  "Marketing_Database_Lab_Nhat_ky_tim_kiem_PRISMA_S.csv",
                  "text/csv;charset=utf-8;"
                );
                onToast(
                  t(
                    "Đã tải mẫu nhật ký PRISMA-S!",
                    "Downloaded 23-col PRISMA-S log!",
                    "已下载 23 列 PRISMA-S 检索日志模板！"
                  )
                );
              }}
              className="text-left p-4 rounded-2xl border border-blue-200 dark:border-blue-800 bg-blue-50/60 dark:bg-blue-950/30 hover:bg-blue-100/70 transition cursor-pointer space-y-2"
            >
              <BookOpen size={20} className="text-[#2766c6] dark:text-blue-400" />
              <div className="font-bold text-sm text-slate-900 dark:text-white">
                {t("Nhật ký tìm kiếm PRISMA-S (.csv)", "PRISMA-S Search Log (.csv)", "PRISMA-S 检索日志 (.csv)")}
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {t(
                  "Mẫu 23 cột chuẩn quốc tế kèm 1 dòng ví dụ Marketing.",
                  "23-column reproducible audit template.",
                  "国际标准 23 列可复现检索审计模板（附营销示例行）。"
                )}
              </p>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-8 space-y-2.5">
              {MKT_CHECKLIST_ITEMS.map((item) => {
                const done = Boolean(checkedItems[item.id]);
                return (
                  <label
                    key={item.id}
                    className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition ${
                      done
                        ? "border-emerald-400 bg-emerald-50/60 dark:bg-emerald-950/35"
                        : "border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={done}
                      onChange={() =>
                        setCheckedItems((p) => ({ ...p, [item.id]: !p[item.id] }))
                      }
                      className="mt-0.5 rounded"
                    />
                    <div className="text-xs">
                      <div className="font-bold text-slate-900 dark:text-white">
                        {bi(item.titleVi, item.titleEn)}
                      </div>
                      <p className="text-slate-600 dark:text-slate-300 mt-0.5">
                        {bi(item.descVi, item.descEn)}
                      </p>
                    </div>
                  </label>
                );
              })}
            </div>
            <aside className="lg:col-span-4 lg:sticky lg:top-36 p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="text-xs font-mono font-bold text-[#087f79] dark:text-teal-400">
                {checklistCount} / {MKT_CHECKLIST_ITEMS.length}{" "}
                {t("mục đã chuẩn bị", "items prepared", "项已就绪")}
              </div>
              <progress
                value={checklistCount}
                max={MKT_CHECKLIST_ITEMS.length}
                className="w-full h-2 rounded-full overflow-hidden accent-[#087f79]"
              />
              <button
                type="button"
                onClick={() => setCheckedItems({})}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <RotateCcw size={13} />
                <span>{t("Bỏ chọn checklist", "Reset checklist", "重置核查清单")}</span>
              </button>
            </aside>
          </div>
        </section>
      )}

      {/* ================= STEP 07: 10-QUESTION QUIZ ================= */}
      {visibleStep(7) && (
        <section
          id="db-step-7"
          className={`p-5 sm:p-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6 ${TONE_STYLES.navy.borderTop}`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-[11px] font-mono font-bold tracking-widest uppercase text-[#173b50] dark:text-slate-300">
                {t("07 / Trắc nghiệm cuối bài", "07 / Self-check quiz", "07 / 课后自测")}
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5">
                {t(
                  "Kiểm tra nhanh 10 câu (Tối đa 10 điểm)",
                  "10-Question Marketing Database Assessment",
                  "市场营销数据库 10 题综合测评（满分 10 分）"
                )}
              </h3>
            </div>
            <div className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300">
              {t(
                `Đã trả lời ${answeredCount}/${MKT_DB_QUIZ.length} câu`,
                `Answered ${answeredCount}/${MKT_DB_QUIZ.length}`,
                `已作答 ${answeredCount}/${MKT_DB_QUIZ.length} 题`
              )}
            </div>
          </div>

          <progress
            value={answeredCount}
            max={MKT_DB_QUIZ.length}
            className="w-full h-2 rounded-full overflow-hidden accent-[#173b50]"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {MKT_DB_QUIZ.map((q, idx) => {
              const picked = quizAnswers[q.id];
              const ok = picked === q.correct;
              return (
                <div
                  key={q.id}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 space-y-2.5"
                >
                  <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-snug">
                    <span className="font-mono text-[#173b50] dark:text-blue-400 mr-1.5">
                      {idx + 1}.
                    </span>
                    {bi(q.promptVi, q.promptEn)}
                  </div>
                  <div className="space-y-1.5">
                    {q.options.map((opt) => {
                      const active = picked === opt.letter;
                      const isRightOpt = opt.letter === q.correct;
                      return (
                        <button
                          key={opt.letter}
                          type="button"
                          disabled={quizSubmitted}
                          onClick={() =>
                            setQuizAnswers((p) => ({ ...p, [q.id]: opt.letter }))
                          }
                          className={`w-full text-left px-3 py-2 rounded-lg border text-xs transition cursor-pointer disabled:cursor-default ${
                            quizSubmitted
                              ? isRightOpt
                                ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-100 font-semibold"
                                : active
                                  ? "border-amber-500 bg-amber-50 dark:bg-amber-950/50 text-amber-900 dark:text-amber-100"
                                  : "border-slate-200 dark:border-slate-800 opacity-60"
                              : active
                                ? "border-[#173b50] bg-[#173b50] text-white font-semibold"
                                : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-slate-400"
                          }`}
                        >
                          <strong className="mr-1.5">{opt.letter}.</strong>
                          {bi(opt.vi, opt.en)}
                        </button>
                      );
                    })}
                  </div>
                  {quizSubmitted && (
                    <div
                      className={`p-2.5 rounded-lg text-[11px] border ${
                        ok
                          ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-100"
                          : "bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-100"
                      }`}
                    >
                      <strong>
                        {ok
                          ? t(`Đúng. Đáp án ${q.correct}. `, `Correct (${q.correct}). `, `回答正确（${q.correct}）。`)
                          : t(`Chưa đúng. Đáp án ${q.correct}. `, `Answer: ${q.correct}. `, `正确答案：${q.correct}。`)}
                      </strong>
                      {bi(q.explanationVi, q.explanationEn)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            {!quizSubmitted ? (
              <button
                type="button"
                onClick={() => setQuizSubmitted(true)}
                className="px-5 py-2.5 rounded-xl bg-[#173b50] hover:bg-[#0f2938] text-white text-xs sm:text-sm font-semibold cursor-pointer"
              >
                {t("Nộp bài và xem kết quả", "Submit & view score", "提交并查看成绩")}
              </button>
            ) : (
              <>
                <div className="px-4 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-800 text-sm font-bold text-emerald-800 dark:text-emerald-200">
                  {quizScore} / {MKT_DB_QUIZ.length} {t("điểm", "points", "分")} ·{" "}
                  {quizScore >= 8
                    ? t("Nắm vững nội dung!", "Excellent mastery!", "掌握非常扎实！")
                    : t("Ôn lại Bước 03 & thử lại", "Review Step 03 & try again", "建议复习第 03 步后重试")}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    triggerDownload(
                      buildQuizResultCsv(quizScore, quizAnswers, activeLang !== "vi"),
                      "Marketing_Database_Lab_Ket_qua_trac_nghiem.csv",
                      "text/csv;charset=utf-8;"
                    );
                    onToast(
                      t(
                        "Đã tải kết quả trắc nghiệm CSV!",
                        "Downloaded quiz results CSV!",
                        "已下载测验成绩 CSV！"
                      )
                    );
                  }}
                  className="px-4 py-2 rounded-xl bg-[#087f79] hover:bg-[#066863] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <Download size={14} />
                  <span>{t("Tải kết quả CSV", "Export CSV", "导出成绩 CSV")}</span>
                </button>
                <button
                  type="button"
                  onClick={() => jumpToStep(3)}
                  className="px-3.5 py-2 rounded-xl border border-purple-300 dark:border-purple-700 text-xs font-semibold text-[#7455aa] dark:text-purple-300 cursor-pointer"
                >
                  {t("Ôn lại bảng trường →", "Review Step 03 →", "复习第 03 步字段表 →")}
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() => {
                setQuizAnswers({});
                setQuizSubmitted(false);
              }}
              className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              {t("Làm lại", "Reset quiz", "重新作答")}
            </button>
          </div>
        </section>
      )}

      {/* Bottom Step Navigation Footer */}
      {!showAll && (
        <div className="no-print flex items-center justify-between gap-3 pt-2">
          <button
            type="button"
            disabled={step === 1}
            onClick={() => setStep((s) => Math.max(1, s - 1) as StepNum)}
            className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-40 flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>{t("Bước trước", "Previous", "上一步")}</span>
          </button>
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
            {t(`Bước ${step} / 7`, `Step ${step} / 7`, `第 ${step} / 7 步`)} ·{" "}
            {t(currentStepMeta.vi, currentStepMeta.en, currentStepMeta.zh)}
          </span>
          <button
            type="button"
            disabled={step === 7}
            onClick={() => setStep((s) => Math.min(7, s + 1) as StepNum)}
            className="px-4 py-2 rounded-xl bg-[#087f79] hover:bg-[#066863] text-white text-xs font-semibold disabled:opacity-40 flex items-center gap-1.5 cursor-pointer"
          >
            <span>{t("Bước tiếp", "Next step", "下一步")}</span>
            <ArrowRight size={14} />
          </button>
        </div>
      )}
    </div>
  );
}

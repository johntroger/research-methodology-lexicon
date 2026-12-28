"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Upload,
  Sparkles,
  Copy,
  Check,
  Download,
  ArrowRight,
  AlertTriangle,
  Code2,
  Table2,
  Search,
  ShieldCheck,
  ClipboardPaste,
  Wand2,
  CheckCircle2,
  Ban,
  FileText,
  Terminal,
} from "lucide-react";
import { tx, withLocalePrefix, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import {
  buildLocalExportFooter,
  downloadTextFile,
  makeReportFilename,
} from "@/lib/export-report";
import { METHOD_ZH } from "@/lib/i18n/zh-overlays/research-methods-zh";
import {
  CsvProfileResult,
  SAMPLE_CSV_DATASETS,
  profileCsvDataset,
} from "@/lib/research-methods-algorithms";
import { getMethodBySlug } from "@/lib/research-methods-data";
import {
  EXTRA_SAMPLE_CSVS,
  normalizeToCsv,
  runForensicCsvAudit,
  cleanCsvLocally,
  buildCsvProseAndPrompt,
  type CleaningOptions,
} from "@/lib/csv-forensic-helpers";

interface CsvDataProfilerViewProps {
  languageMode: SupportedLanguage;
  onSaveCsvSummary?: (summary: string) => void;
}

const SAMPLE_CSV_ZH: Record<string, string> = {
  "survey-likert": "示例 1：Likert 问卷调查 (SEM)",
  "panel-esg": "示例 2：ESG 面板数据 (Panel)",
  "rct-ab": "示例 3：A/B 随机实验 (RCT)",
};

function getRecommendedReasonZh(slug: string, profile: CsvProfileResult): string {
  if (slug === "panel-time-series") {
    return "检测到面板数据结构（个体 ID × 年份）— 推荐优先使用固定效应（Fixed Effects）或 System GMM。";
  }
  if (slug === "difference-in-differences") {
    return "若跨期存在政策冲击或外生干预，可结合多期交错 DID（fixest / did）。";
  }
  if (slug === "cb-sem-pls-sem") {
    return profile.nonNormalCols.length > 0 || profile.rowCount < 220
      ? `检测到 ${profile.likertCount} 个 Likert 指标（n = ${profile.rowCount}，${profile.nonNormalCols.length} 列偏离正态）— 推荐优先采用 PLS-SEM。`
      : `检测到 ${profile.likertCount} 个 Likert 指标（n = ${profile.rowCount}）— 适合采用 PLS-SEM 或 CB-SEM。`;
  }
  if (slug === "fsqca-configurational") {
    return "可结合 fsQCA 探索引致结果的非对称充分条件组态。";
  }
  if (slug === "multivariate-multilevel-regression") {
    return "适合采用多元回归并搭配稳健标准误（Robust SE）与 VIF 共线性诊断。";
  }
  if (slug === "randomized-controlled-trials") {
    return "若数据包含随机分组处理变量（treatment / group），可直接估计 ATE 与 CATE。";
  }
  return "与当前 CSV 数据特征高度匹配。";
}

export default function CsvDataProfilerView({
  languageMode,
  onSaveCsvSummary,
}: CsvDataProfilerViewProps) {
  const [rawCsvText, setRawCsvText] = useState<string>("");
  const [profile, setProfile] = useState<CsvProfileResult | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [showPasteBox, setShowPasteBox] = useState(false);
  const [pasteBuffer, setPasteBuffer] = useState("");
  const [codeLang, setCodeLang] = useState<"r" | "stata" | "python">("r");
  const [colFilter, setColFilter] = useState("");
  const [apaTab, setApaTab] = useState<"markdown" | "latex">("markdown");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [cleanOpts, setCleanOpts] = useState<CleaningOptions>({
    dropDuplicates: true,
    dropStraightliners: true,
    winsorizeOutliers: false,
    dropConstantCols: true,
  });

  const t = (vi: string, en: string, zh: string) => tx(languageMode, { vi, en, zh });

  const runProfile = (filename: string, rawText: string) => {
    const normalized = normalizeToCsv(rawText);
    const res = profileCsvDataset(filename, normalized);
    if (!res) return;
    setRawCsvText(normalized);
    setProfile(res);
    const summary = `${res.filename}: n=${res.rowCount}, ${res.colCount} cols${
      res.isPanel ? " (Panel)" : res.likertCount >= 4 ? ` (${res.likertCount} Likert)` : ""
    } → Recommended: ${res.recommendedMethodSlugs.map((r) => r.slug).join(", ")}`;
    onSaveCsvSummary?.(summary);
  };

  const handleFile = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const f = files[0];
    const text = await f.text();
    runProfile(f.name, text);
  };

  const forensic = useMemo(() => {
    if (!profile || !rawCsvText) return null;
    return runForensicCsvAudit(rawCsvText, profile);
  }, [rawCsvText, profile]);

  const cleaningPreview = useMemo(() => {
    if (!profile || !forensic || !rawCsvText) return null;
    return cleanCsvLocally(rawCsvText, profile, forensic, cleanOpts);
  }, [rawCsvText, profile, forensic, cleanOpts]);

  const proseAndPrompt = useMemo(() => {
    if (!profile || !forensic) return null;
    return buildCsvProseAndPrompt(languageMode, profile, forensic);
  }, [languageMode, profile, forensic]);

  const activeCode = !profile
    ? ""
    : codeLang === "r"
      ? profile.codeR
      : codeLang === "stata"
        ? profile.codeStata
        : profile.codePython;

  const copyItem = async (key: string, val: string) => {
    if (!val) return;
    try {
      await navigator.clipboard.writeText(val);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1800);
    } catch {
      // ignore
    }
  };

  const handleDownloadCleanedCsv = () => {
    if (!cleaningPreview || !profile) return;
    const base = profile.filename.replace(/\.csv$/i, "");
    downloadTextFile(cleaningPreview.cleanedCsv, `cleaned_${base}.csv`, "text/csv;charset=utf-8");
  };

  const handleReauditCleaned = () => {
    if (!cleaningPreview || !profile) return;
    const base = profile.filename.replace(/\.csv$/i, "");
    runProfile(`cleaned_${base}.csv`, cleaningPreview.cleanedCsv);
  };

  const allSamples = [
    ...SAMPLE_CSV_DATASETS.map((s) => ({
      id: s.id,
      filename: s.filename,
      labelVi: s.labelVi,
      labelEn: s.labelEn,
      labelZh: SAMPLE_CSV_ZH[s.id] ?? s.labelEn,
      csv: s.csv,
    })),
    ...EXTRA_SAMPLE_CSVS,
  ];

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 border border-emerald-200/90 dark:border-emerald-900/60 shadow-sm overflow-hidden">
      {/* HEADER */}
      <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-emerald-50/90 via-white to-teal-50/70 dark:from-emerald-950/35 dark:via-slate-900 dark:to-teal-950/20 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-emerald-700 dark:text-emerald-400">
            <ShieldCheck size={14} />
            <span>
              {t(
                "Phòng Lab Kiểm toán Dữ liệu CSV Cục bộ · 100% Trình duyệt · Zero Upload & Zero PII",
                "Browser-Local Forensic CSV Studio · 100% Offline Privacy · Exact VIF, CMB & 1-Click Cleaner",
                "100% 浏览器本地 CSV 法医级审计台 · 零上传隐私保护 · 精确 VIF、CMB 与一键清洗"
              )}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <GlossaryLink slug="multicollinearity-vif" label="VIF ↗" compact />
            <GlossaryLink slug="common-method-bias" label="CMB ↗" compact />
            <GlossaryLink slug="skewness-and-kurtosis" label="Skew/Kurt ↗" compact />
            <GlossaryLink slug="acquiescence-bias-straightlining" label="Straightlining ↗" compact />
          </div>
        </div>

        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          {t(
            "Kiểm toán Dữ liệu Chuẩn Q1: Chấm điểm Sẵn sàng, VIF Thực, Harman CMB, Làm sạch 1 Chạm & Xuất APA 7",
            "Q1 Pre-Analysis Audit: Readiness Score, Exact VIF, Harman CMB, 1-Click Cleaner & APA 7 Table",
            "Q1 预分析数据体检：就绪评分、精确 VIF、Harman CMB、一键清洗与 APA 7 表格"
          )}
        </h2>

        {/* 5 Sample Datasets */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <span className="text-[11px] font-semibold text-slate-500 mr-1">
            {t("5 Bộ dữ liệu mẫu thử nghiệm:", "5 Sample Datasets:", "5 组实测示例数据：")}
          </span>
          {allSamples.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => runProfile(s.filename, s.csv)}
              className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-emerald-500 cursor-pointer transition"
            >
              {t(s.labelVi, s.labelEn, s.labelZh)}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* DROPZONE + PASTE FROM EXCEL TOGGLE */}
        <div className="space-y-3">
          <label
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              handleFile(e.dataTransfer.files);
            }}
            className={`block border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition ${
              isDragging
                ? "border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/30"
                : "border-slate-300 dark:border-slate-700 hover:border-emerald-500 bg-slate-50/60 dark:bg-slate-950/50"
            }`}
          >
            <input
              type="file"
              accept=".csv,.tsv,.txt"
              onChange={(e) => handleFile(e.target.files)}
              className="hidden"
            />
            <Upload size={22} className="mx-auto text-emerald-600 mb-2" />
            <div className="text-sm font-bold text-slate-800 dark:text-slate-100">
              {t(
                "Kéo–thả hoặc bấm chọn file .csv / .tsv dữ liệu nghiên cứu của bạn",
                "Drag & drop or click to select any .csv / .tsv dataset (survey, panel, DID, or experiment)",
                "拖放或点击选择任意 .csv / .tsv 研究数据集（问卷、面板、DID 或实验数据）"
              )}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              {t(
                "Hỗ trợ dấu phẩy (,), chấm phẩy (;) và tab (Excel). Dữ liệu xử lý 100% trong RAM trình duyệt.",
                "Auto-detects comma, semicolon, and Excel tab-delimited formats. Processed 100% in browser RAM.",
                "自动兼容逗号、分号与 Excel 制表符格式，数据 100% 在本地浏览器内存处理。"
              )}
            </div>
          </label>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setShowPasteBox((v) => !v)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer"
            >
              <ClipboardPaste size={13} />
              <span>
                {showPasteBox
                  ? t("Ẩn ô dán dữ liệu Excel / CSV", "Hide Paste Box", "收起粘贴框")
                  : t("Hoặc dán trực tiếp bảng từ Excel / Google Sheets", "Or paste directly from Excel / Google Sheets", "或直接粘贴 Excel / Google Sheets 表格数据")}
              </span>
            </button>
          </div>

          {showPasteBox && (
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2.5">
              <textarea
                rows={5}
                value={pasteBuffer}
                onChange={(e) => setPasteBuffer(e.target.value)}
                placeholder={t(
                  "Dán trực tiếp các dòng có tiêu đề cột từ Excel hoặc CSV vào đây...",
                  "Paste tabular rows with column headers from Excel or CSV here...",
                  "在此直接粘贴含列标题的 Excel 或 CSV 表格内容..."
                )}
                className="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-xs"
              />
              <button
                type="button"
                onClick={() => {
                  if (!pasteBuffer.trim()) return;
                  runProfile("pasted_dataset.csv", pasteBuffer);
                  setShowPasteBox(false);
                }}
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
              >
                {t("Kiểm toán dữ liệu vừa dán", "Audit Pasted Data", "立即审计粘贴数据")}
              </button>
            </div>
          )}
        </div>

        {/* RESULTS */}
        {profile && forensic && cleaningPreview && proseAndPrompt && (
          <div className="space-y-6">
            {/* TOP: Q1 DATA READINESS SCORECARD */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div className="lg:col-span-3 flex flex-col items-center justify-center p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-1.5">
                <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                  {t("Điểm Sẵn sàng Q1", "Q1 Data Readiness", "Q1 数据就绪评分")}
                </div>
                <div
                  className={`font-serif text-4xl font-bold ${
                    forensic.grade === "A"
                      ? "text-emerald-600"
                      : forensic.grade === "B"
                        ? "text-sky-600"
                        : forensic.grade === "C"
                          ? "text-amber-600"
                          : "text-rose-600"
                  }`}
                >
                  {forensic.readinessScore}
                  <span className="text-base text-slate-400 font-mono">/100</span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-slate-900 dark:bg-white text-white dark:text-slate-900">
                  Grade {forensic.grade}
                </span>
                <div className="text-[11px] text-slate-500 pt-1">
                  N = <strong>{profile.rowCount}</strong> · {profile.colCount}{" "}
                  {t("cột", "cols", "列")} ·{" "}
                  {profile.isPanel
                    ? t("Bảng (Panel)", "Panel", "面板")
                    : profile.likertCount >= 4
                      ? `${profile.likertCount} Likert`
                      : t("Cắt ngang", "Cross-Sec", "截面")}
                </div>
              </div>

              <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {forensic.checks.map((chk) => (
                  <div
                    key={chk.id}
                    className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                        {t(chk.labelVi, chk.labelEn, chk.labelZh)}
                      </span>
                      {chk.status === "pass" ? (
                        <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                      ) : chk.status === "warn" ? (
                        <AlertTriangle size={14} className="text-amber-500 shrink-0" />
                      ) : (
                        <Ban size={14} className="text-rose-600 shrink-0" />
                      )}
                    </div>
                    <div className="font-mono text-xs font-bold text-slate-900 dark:text-white">
                      {chk.value}
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                      {t(chk.noteVi, chk.noteEn, chk.noteZh)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 1-CLICK BROWSER-LOCAL DATA CLEANER */}
            <div className="p-4 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/60 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-950 dark:text-emerald-100">
                  <Wand2 size={15} className="text-emerald-600" />
                  <span>
                    {t(
                      "Bộ Làm sạch Dữ liệu 1 Chạm (Browser-Local Cleaner & Xuất CSV Sạch)",
                      "1-Click Browser-Local Data Cleaner & Cleaned CSV Export",
                      "一键本地数据清洗器（支持直接导出清洗后 CSV）"
                    )}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleReauditCleaned}
                    disabled={
                      cleaningPreview.removedRows === 0 &&
                      cleaningPreview.removedCols === 0 &&
                      cleaningPreview.winsorizedCells === 0
                    }
                    className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-emerald-300 dark:border-emerald-800 text-xs font-bold text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 disabled:opacity-40 cursor-pointer"
                  >
                    {t("Tái kiểm toán bản sạch", "Re-Audit Cleaned Data", "重新审计清洗后数据")}
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadCleanedCsv}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                  >
                    <Download size={13} />
                    <span>
                      {t("Tải CSV đã Làm sạch", "Download Cleaned CSV", "下载清洗后 CSV")}
                    </span>
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 text-xs">
                {(
                  [
                    {
                      key: "dropDuplicates" as const,
                      vi: `Xóa dòng trùng lặp (${forensic.duplicateRowCount})`,
                      en: `Drop exact duplicates (${forensic.duplicateRowCount})`,
                      zh: `删除重复行 (${forensic.duplicateRowCount})`,
                    },
                    {
                      key: "dropStraightliners" as const,
                      vi: `Xóa Straightliners (${profile.straightLiningCount})`,
                      en: `Drop straightliners (${profile.straightLiningCount})`,
                      zh: `剔除敷衍样本 (${profile.straightLiningCount})`,
                    },
                    {
                      key: "dropConstantCols" as const,
                      vi: `Xóa cột hằng số (${forensic.constantColumns.length})`,
                      en: `Drop constant columns (${forensic.constantColumns.length})`,
                      zh: `剔除零方差列 (${forensic.constantColumns.length})`,
                    },
                    {
                      key: "winsorizeOutliers" as const,
                      vi: "Winsorize ngoại lai (|Z| > 3.29)",
                      en: "Winsorize outliers (|Z| > 3.29)",
                      zh: "缩尾极端离群值 (|Z| > 3.29)",
                    },
                  ] as const
                ).map((opt) => (
                  <label
                    key={opt.key}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-800/70 cursor-pointer font-medium text-slate-700 dark:text-slate-200"
                  >
                    <input
                      type="checkbox"
                      checked={cleanOpts[opt.key]}
                      onChange={(e) =>
                        setCleanOpts((prev) => ({
                          ...prev,
                          [opt.key]: e.target.checked,
                        }))
                      }
                    />
                    <span>{t(opt.vi, opt.en, opt.zh)}</span>
                  </label>
                ))}
              </div>

              <div className="text-[11px] font-mono text-emerald-900 dark:text-emerald-200">
                {t(
                  `Tác động làm sạch: loại ${cleaningPreview.removedRows} dòng · loại ${cleaningPreview.removedCols} cột hằng số · winsorize ${cleaningPreview.winsorizedCells} ô cực đoan → Còn lại N = ${profile.rowCount - cleaningPreview.removedRows}.`,
                  `Cleaning preview: -${cleaningPreview.removedRows} rows · -${cleaningPreview.removedCols} constant cols · ${cleaningPreview.winsorizedCells} winsorized cells → Final N = ${profile.rowCount - cleaningPreview.removedRows}.`,
                  `清洗预览：剔除 ${cleaningPreview.removedRows} 行 · 剔除 ${cleaningPreview.removedCols} 个常数列 · 缩尾 ${cleaningPreview.winsorizedCells} 单元格 → 留存 N = ${profile.rowCount - cleaningPreview.removedRows}。`
                )}
              </div>
            </div>

            {/* AUTO-RECOMMENDED METHODS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {profile.recommendedMethodSlugs.map((rec) => {
                const m = getMethodBySlug(rec.slug);
                return (
                  <Link
                    key={rec.slug}
                    href={withLocalePrefix(`/phuong-phap-nghien-cuu/${rec.slug}`, languageMode)}
                    className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-emerald-500 transition flex flex-col justify-between gap-2"
                  >
                    <div>
                      <div className="font-serif font-bold text-base text-slate-900 dark:text-white">
                        {m
                          ? t(m.nameVi, m.nameEn, METHOD_ZH[m.slug]?.name ?? m.nameEn)
                          : rec.slug}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                        {t(rec.reasonVi, rec.reasonEn, getRecommendedReasonZh(rec.slug, profile))}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-1">
                      <span>
                        {t("Mở Trạm AI & Code phương pháp này", "Open AI Studio & Code", "进入该方法 AI 实验室")}
                      </span>
                      <ArrowRight size={12} />
                    </span>
                  </Link>
                );
              })}
            </div>

            {/* Q1 DATA SCREENING PROSE + ZERO-PII AI PROMPT */}
            <div className="p-4 rounded-xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-900/60 space-y-2.5 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold text-indigo-950 dark:text-indigo-200 inline-flex items-center gap-1.5">
                  <FileText size={14} className="text-indigo-600" />
                  <span>
                    {t(
                      "Đoạn Báo cáo Sàng lọc Dữ liệu Chuẩn Q1 & Prompt Tư vấn AI (Zero-PII)",
                      "Copy-Ready Q1 Data-Screening Paragraph & Zero-PII AI Audit Prompt",
                      "可复制 Q1 数据清洗报告段落与零隐私 AI 审稿提示词"
                    )}
                  </span>
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => copyItem("prose", proseAndPrompt.screeningProse)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-800 font-semibold text-indigo-800 dark:text-indigo-200 cursor-pointer"
                  >
                    {copiedKey === "prose" ? <Check size={11} className="text-emerald-600" /> : <Copy size={11} />}
                    <span>{copiedKey === "prose" ? t("Đã chép", "Copied", "已复制") : t("Chép Đoạn văn", "Copy Prose", "复制段落")}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => copyItem("ai-prompt", proseAndPrompt.aiAuditPrompt)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold cursor-pointer"
                  >
                    {copiedKey === "ai-prompt" ? <Check size={11} /> : <Terminal size={11} />}
                    <span>{copiedKey === "ai-prompt" ? t("Đã chép", "Copied", "已复制") : t("Chép Prompt AI", "Copy Zero-PII Prompt", "复制脱敏提示词")}</span>
                  </button>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300 italic bg-white/90 dark:bg-slate-900/90 p-3 rounded-lg border border-indigo-100 dark:border-indigo-900/60">
                {proseAndPrompt.screeningProse}
              </p>
            </div>

            {/* FULL COLUMN DIAGNOSTICS WITH EXACT VIF & DISTRIBUTION SPARKLINES */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
                  {t(
                    `Thống kê chi tiết toàn bộ ${profile.columns.length} cột (Kèm VIF Thực & Biểu đồ Phân phối)`,
                    `Full Column Diagnostics (${profile.columns.length} cols · Exact VIF & Distribution Sparklines)`,
                    `全部 ${profile.columns.length} 列变量体检（含精确 VIF 与迷你分布直方图）`
                  )}
                </div>
                <div className="relative">
                  <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={colFilter}
                    onChange={(e) => setColFilter(e.target.value)}
                    placeholder={t("Lọc tên cột...", "Filter columns...", "筛选列名...")}
                    className="pl-7 pr-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                  />
                </div>
              </div>
              <div className="overflow-x-auto max-h-96 rounded-xl border border-slate-200 dark:border-slate-800">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-300 font-mono text-[11px] sticky top-0">
                    <tr>
                      <th className="px-3 py-2">{t("Cột", "Column", "列名")}</th>
                      <th className="px-3 py-2">{t("Loại", "Type", "类型")}</th>
                      <th className="px-3 py-2">{t("Phân phối", "Dist.", "分布")}</th>
                      <th className="px-3 py-2">{t("Thiếu", "Miss", "缺失")}</th>
                      <th className="px-3 py-2">Mean</th>
                      <th className="px-3 py-2">SD</th>
                      <th className="px-3 py-2">Skew</th>
                      <th className="px-3 py-2">Kurt</th>
                      <th className="px-3 py-2">VIF</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {profile.columns
                      .filter(
                        (c) =>
                          !colFilter.trim() ||
                          c.name.toLowerCase().includes(colFilter.trim().toLowerCase())
                      )
                      .map((col) => {
                        const vif = forensic.vifByColumn[col.name];
                        const bins = forensic.histogramsByColumn[col.name];
                        const maxBin = bins ? Math.max(1, ...bins) : 1;
                        return (
                          <tr key={col.name} className="bg-white dark:bg-slate-900">
                            <td className="px-3 py-2 font-mono font-bold text-slate-900 dark:text-white">
                              {col.name}
                              {forensic.constantColumns.includes(col.name) && (
                                <span className="ml-1.5 px-1.5 py-0.5 rounded bg-rose-100 text-rose-700 text-[9px] font-sans">
                                  CONST
                                </span>
                              )}
                            </td>
                            <td className="px-3 py-2 font-mono text-[11px]">{col.kind}</td>
                            <td className="px-3 py-2">
                              {bins ? (
                                <svg viewBox="0 0 64 20" className="w-16 h-5">
                                  {bins.map((b, bi) => {
                                    const h = Math.max(1.5, (b / maxBin) * 18);
                                    return (
                                      <rect
                                        key={bi}
                                        x={bi * 8}
                                        y={20 - h}
                                        width={6.5}
                                        height={h}
                                        rx={1}
                                        className="fill-emerald-500/80 dark:fill-emerald-400/80"
                                      />
                                    );
                                  })}
                                </svg>
                              ) : (
                                <span className="text-slate-400">—</span>
                              )}
                            </td>
                            <td className="px-3 py-2">{col.missingPct}%</td>
                            <td className="px-3 py-2">{col.mean ?? "—"}</td>
                            <td className="px-3 py-2">{col.sd ?? "—"}</td>
                            <td className="px-3 py-2">{col.skewness ?? "—"}</td>
                            <td className="px-3 py-2">{col.kurtosis ?? "—"}</td>
                            <td className="px-3 py-2 font-mono font-bold">
                              {vif !== undefined ? (
                                <span
                                  className={
                                    vif >= 5
                                      ? "text-rose-600"
                                      : vif >= 3.3
                                        ? "text-amber-600"
                                        : "text-emerald-600"
                                  }
                                >
                                  {vif.toFixed(2)}
                                </span>
                              ) : (
                                "—"
                              )}
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* CORRELATION MATRIX HEATMAP */}
            {profile.correlationMatrix.labels.length >= 2 && (
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2.5">
                <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  {t(
                    "Ma trận Tương quan trực quan (Correlation Heatmap)",
                    "Interactive Correlation Matrix Heatmap",
                    "相关系数矩阵热力图 (Correlation Heatmap)"
                  )}
                </div>
                <div className="overflow-x-auto">
                  <table className="text-[10px] font-mono border-collapse">
                    <thead>
                      <tr>
                        <th className="p-1.5 text-left text-slate-500">Var</th>
                        {profile.correlationMatrix.labels.map((lbl, idx) => (
                          <th key={lbl} className="p-1.5 text-center text-slate-500" title={lbl}>
                            {idx + 1}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {profile.correlationMatrix.labels.map((rowLbl, i) => (
                        <tr key={rowLbl}>
                          <td className="p-1.5 font-bold text-slate-700 dark:text-slate-200 whitespace-nowrap">
                            {i + 1}. {rowLbl}
                          </td>
                          {profile.correlationMatrix.values[i].map((val, j) => {
                            const abs = Math.abs(val);
                            const bg =
                              i === j
                                ? "bg-slate-200 dark:bg-slate-800 text-slate-500"
                                : abs >= 0.78
                                  ? "bg-rose-500/80 text-white font-bold"
                                  : val > 0.35
                                    ? "bg-emerald-500/35 text-emerald-950 dark:text-emerald-100"
                                    : val < -0.35
                                      ? "bg-sky-500/35 text-sky-950 dark:text-sky-100"
                                      : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400";
                            return (
                              <td
                                key={`${i}-${j}`}
                                className={`p-1.5 text-center border border-slate-200/70 dark:border-slate-800 min-w-[42px] ${bg}`}
                              >
                                {i === j ? "1.00" : val.toFixed(2)}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* EXPORT APA 7 TABLE 1 */}
            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 overflow-hidden">
              <div className="px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 inline-flex items-center gap-1.5">
                  <Table2 size={14} className="text-emerald-600" />
                  <span>
                    {t(
                      "Xuất Bảng Thống kê Mô tả chuẩn APA 7 (Table 1)",
                      "Export Publication-Ready APA 7 Table 1",
                      "导出 APA 7 标准表 1（描述统计与相关矩阵）"
                    )}
                  </span>
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setApaTab("markdown")}
                    className={`px-2 py-0.5 rounded text-[11px] font-mono font-bold cursor-pointer ${
                      apaTab === "markdown"
                        ? "bg-emerald-600 text-white"
                        : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    Markdown
                  </button>
                  <button
                    type="button"
                    onClick={() => setApaTab("latex")}
                    className={`px-2 py-0.5 rounded text-[11px] font-mono font-bold cursor-pointer ${
                      apaTab === "latex"
                        ? "bg-emerald-600 text-white"
                        : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    LaTeX
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      copyItem(
                        "apa",
                        apaTab === "markdown" ? profile.apaTableMarkdown : profile.apaTableLatex
                      )
                    }
                    className="px-2.5 py-0.5 rounded bg-slate-900 dark:bg-emerald-700 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    {copiedKey === "apa" ? <Check size={11} /> : <Copy size={11} />}
                    <span>{copiedKey === "apa" ? t("Đã chép", "Copied", "已复制") : "Copy"}</span>
                  </button>
                </div>
              </div>
              <pre className="p-3.5 text-[11px] font-mono text-slate-700 dark:text-slate-300 overflow-x-auto leading-relaxed">
                {apaTab === "markdown" ? profile.apaTableMarkdown : profile.apaTableLatex}
              </pre>
            </div>

            {/* AUTO-GENERATED STARTER CODE + FULL AUDIT REPORT DOWNLOAD */}
            <div className="rounded-xl bg-slate-900 border border-slate-800 overflow-hidden">
              <div className="px-4 py-2.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-300">
                  <Code2 size={14} />
                  <span>
                    {t(
                      `Mã lệnh khởi đầu khớp đúng tên cột "${profile.filename}"`,
                      `Starter Code Matched to "${profile.filename}"`,
                      `匹配 "${profile.filename}" 精确列名的启动脚本`
                    )}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {(["r", "stata", "python"] as const).map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setCodeLang(lang)}
                      className={`px-2.5 py-1 rounded text-[11px] font-mono uppercase font-bold cursor-pointer ${
                        codeLang === lang
                          ? "bg-emerald-600 text-white"
                          : "bg-slate-800 text-slate-300"
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      const md = [
                        `# ${t("Báo cáo Kiểm toán Dữ liệu CSV Chuẩn Q1", "Q1 Forensic CSV Audit Report", "Q1 CSV 数据法医级审计报告")}`,
                        "",
                        `- **File:** ${profile.filename}`,
                        `- **Readiness Score:** ${forensic.readinessScore}/100 (Grade ${forensic.grade})`,
                        `- **Rows:** ${profile.rowCount} | **Columns:** ${profile.colCount}`,
                        `- **Max VIF:** ${forensic.maxVif ?? "N/A"} | **Harman 1st Factor:** ${forensic.harmanFirstFactorPct !== null ? `${forensic.harmanFirstFactorPct}%` : "N/A"}`,
                        `- **Duplicates:** ${forensic.duplicateRowCount} | **Straightliners:** ${profile.straightLiningCount} (${profile.straightLiningPct}%)`,
                        "",
                        `## 1. ${t("Đoạn Báo cáo Chuẩn Q1", "Q1 Data Screening Paragraph", "Q1 数据清洗段落")}`,
                        `> ${proseAndPrompt.screeningProse}`,
                        "",
                        `## 2. ${t("Bảng APA 7 Table 1", "APA 7 Table 1", "APA 7 描述统计表")}`,
                        profile.apaTableMarkdown,
                        "",
                        `## 3. Starter Script (${codeLang.toUpperCase()})`,
                        "```",
                        activeCode,
                        "```",
                        buildLocalExportFooter(languageMode),
                      ].join("\n");
                      downloadTextFile(
                        md,
                        makeReportFilename("csv-forensic-audit", profile.filename || "dataset", "md")
                      );
                    }}
                    className="px-2.5 py-1 rounded bg-emerald-700 hover:bg-emerald-600 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer ml-1"
                  >
                    <Download size={11} />
                    <span>{t("Tải Dossier (.md)", "Export (.md)", "导出报告 (.md)")}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => copyItem("code", activeCode)}
                    className="px-2.5 py-1 rounded bg-slate-700 hover:bg-slate-600 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer ml-1"
                  >
                    {copiedKey === "code" ? <Check size={11} /> : <Copy size={11} />}
                    <span>{copiedKey === "code" ? t("Đã chép", "Copied", "已复制") : t("Chép", "Copy", "复制")}</span>
                  </button>
                </div>
              </div>
              <pre className="p-4 text-xs font-mono text-slate-100 overflow-x-auto leading-relaxed">
                {activeCode}
              </pre>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

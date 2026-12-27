"use client";

import React, { useState } from "react";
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
  const [profile, setProfile] = useState<CsvProfileResult | null>(null);
  const [codeLang, setCodeLang] = useState<"r" | "stata" | "python">("r");
  const [copiedCode, setCopiedCode] = useState(false);
  const [colFilter, setColFilter] = useState("");
  const [apaTab, setApaTab] = useState<"markdown" | "latex">("markdown");
  const [copiedApa, setCopiedApa] = useState(false);

  const runProfile = (filename: string, text: string) => {
    const res = profileCsvDataset(filename, text);
    if (!res) return;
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

  const activeCode = !profile
    ? ""
    : codeLang === "r"
      ? profile.codeR
      : codeLang === "stata"
        ? profile.codeStata
        : profile.codePython;

  const handleCopyCode = async () => {
    if (!activeCode) return;
    try {
      await navigator.clipboard.writeText(activeCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 border border-emerald-200/90 dark:border-emerald-900/60 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-emerald-50/90 via-white to-teal-50/70 dark:from-emerald-950/30 dark:via-slate-900 dark:to-teal-950/20 space-y-3">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-emerald-700 dark:text-emerald-400">
          <Sparkles size={13} />
          <span>
            {tx(languageMode, {
              vi: "Kiểm toán Dữ liệu CSV 100% trên Trình duyệt · Không gửi file lên máy chủ",
              en: "100% Browser-Local CSV Profiler · Zero Data Upload",
              zh: "100% 浏览器本地 CSV 数据审计 · 零文件上传服务器",
            })}
          </span>
        </div>
        <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
          {tx(languageMode, {
            vi: "Kéo–thả file CSV thật để kiểm toán dữ liệu & tự sinh code R / Stata / Python",
            en: "Drop your CSV to audit normality/panel/collinearity & generate matching code",
            zh: "拖放真实 CSV 数据集，自动审计正态性 / 面板结构 / 共线性并生成 R / Stata / Python 代码",
          })}
        </h2>

        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <span className="text-[11px] font-semibold text-slate-500 mr-1">
            {tx(languageMode, {
              vi: "Thử bộ dữ liệu mẫu:",
              en: "Try sample CSV:",
              zh: "试用示例数据集：",
            })}
          </span>
          {SAMPLE_CSV_DATASETS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => runProfile(s.filename, s.csv)}
              className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-emerald-500 cursor-pointer"
            >
              {tx(languageMode, {
                vi: s.labelVi,
                en: s.labelEn,
                zh: SAMPLE_CSV_ZH[s.id] ?? s.labelEn,
              })}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6 space-y-5">
        <label className="block border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-emerald-500 rounded-2xl p-6 text-center cursor-pointer transition bg-slate-50/60 dark:bg-slate-950/50">
          <input
            type="file"
            accept=".csv"
            onChange={(e) => handleFile(e.target.files)}
            className="hidden"
          />
          <Upload size={22} className="mx-auto text-emerald-600 mb-2" />
          <div className="text-sm font-bold text-slate-800 dark:text-slate-100">
            {tx(languageMode, {
              vi: "Bấm chọn hoặc thả file .csv dữ liệu nghiên cứu của bạn",
              en: "Click or drop any .csv dataset (survey, panel, or experiment)",
              zh: "点击选择或拖放任意 .csv 研究数据集（问卷、面板或实验数据）",
            })}
          </div>
          <div className="text-xs text-slate-500 mt-1 flex flex-wrap items-center justify-center gap-1.5">
            <span>
              {tx(languageMode, {
                vi: "Tự động tính Mean, SD, Skewness, Kurtosis, nhận diện Panel và cảnh báo đa cộng tuyến.",
                en: "Computes Mean, SD, Skewness, Kurtosis, Panel Detection & Collinearity locally.",
                zh: "本地即时计算均值、标准差、偏度、峰度，自动识别面板结构并预警多重共线性。",
              })}
            </span>
            <GlossaryLink slug="skewness-and-kurtosis" label="Skewness/Kurtosis ↗" compact />
            <GlossaryLink slug="multicollinearity-vif" label="VIF ↗" compact />
            <GlossaryLink slug="missing-data" label="Missing Data ↗" compact />
          </div>
        </label>

        {profile && (
          <div className="space-y-5">
            {/* Summary Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <div className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
                  {profile.rowCount}
                </div>
                <div className="text-[11px] text-slate-500">
                  {tx(languageMode, { vi: "Số dòng (N)", en: "Rows (N)", zh: "样本行数 (N)" })}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <div className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
                  {profile.colCount}
                </div>
                <div className="text-[11px] text-slate-500">
                  {tx(languageMode, { vi: "Số cột", en: "Columns", zh: "变量列数" })}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900">
                <div className="font-serif text-xl font-bold text-emerald-700 dark:text-emerald-300">
                  {profile.isPanel
                    ? tx(languageMode, { vi: "Dữ liệu bảng", en: "Panel Data", zh: "面板数据" })
                    : profile.likertCount >= 4
                      ? `${profile.likertCount} Likert`
                      : tx(languageMode, { vi: "Cắt ngang", en: "Cross-Sec", zh: "横截面" })}
                </div>
                <div className="text-[11px] text-emerald-700 dark:text-emerald-300">
                  {tx(languageMode, { vi: "Cấu trúc phát hiện", en: "Structure", zh: "识别数据结构" })}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900">
                <div className="font-serif text-2xl font-bold text-amber-700 dark:text-amber-300">
                  {profile.highCorrelations.length}
                </div>
                <div className="text-[11px] text-amber-700 dark:text-amber-300">
                  {tx(languageMode, { vi: "Cặp |r| ≥ 0.78", en: "|r| ≥ 0.78 Pairs", zh: "|r| ≥ 0.78 高相关对" })}
                </div>
              </div>
            </div>

            {/* Auto-Recommended Methods */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {profile.recommendedMethodSlugs.map((rec) => {
                const m = getMethodBySlug(rec.slug);
                return (
                  <Link
                    key={rec.slug}
                    href={withLocalePrefix(`/phuong-phap-nghien-cuu/${rec.slug}`, languageMode)}
                    className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-800 hover:border-emerald-500 transition flex flex-col justify-between gap-2"
                  >
                    <div>
                      <div className="font-serif font-bold text-base text-slate-900 dark:text-white">
                        {m
                          ? tx(languageMode, {
                              vi: m.nameVi,
                              en: m.nameEn,
                              zh: METHOD_ZH[m.slug]?.name ?? m.nameEn,
                            })
                          : rec.slug}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                        {tx(languageMode, {
                          vi: rec.reasonVi,
                          en: rec.reasonEn,
                          zh: getRecommendedReasonZh(rec.slug, profile),
                        })}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-1">
                      <span>
                        {tx(languageMode, {
                          vi: "Mở trang phương pháp",
                          en: "Open method profile",
                          zh: "查看方法档案",
                        })}
                      </span>
                      <ArrowRight size={12} />
                    </span>
                  </Link>
                );
              })}
            </div>

            {/* High Correlation Alerts */}
            {profile.highCorrelations.length > 0 && (
              <div className="p-3.5 rounded-xl bg-amber-50/80 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-800 text-xs text-amber-950 dark:text-amber-100 flex items-start gap-2">
                <AlertTriangle size={15} className="text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <strong>
                    {tx(languageMode, {
                      vi: "Cảnh báo tương quan cao (nguy cơ VIF): ",
                      en: "Collinearity alert: ",
                      zh: "多重共线性预警（VIF 风险）：",
                    })}
                  </strong>
                  {profile.highCorrelations
                    .map((p) => `${p.colA} ↔ ${p.colB} (r = ${p.r})`)
                    .join("; ")}
                </div>
              </div>
            )}

            {/* Psychometrics & Data Quality Audit Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <div className="text-[10px] font-mono uppercase text-slate-500 flex items-center justify-between">
                  <span>Cronbach&apos;s α (Likert)</span>
                  <GlossaryLink slug="cronbachs-alpha" compact />
                </div>
                <div className="text-lg font-mono font-bold text-slate-900 dark:text-white mt-1">
                  {profile.cronbachAlpha !== null ? profile.cronbachAlpha.toFixed(3) : "—"}
                </div>
                <div className="text-[10px] text-slate-500">
                  {profile.cronbachAlpha !== null
                    ? profile.cronbachAlpha >= 0.7
                      ? tx(languageMode, { vi: "Đạt chuẩn (≥ 0.70)", en: "Acceptable (≥ 0.70)", zh: "达标（≥ 0.70）" })
                      : tx(languageMode, { vi: "Thấp (< 0.70)", en: "Low (< 0.70)", zh: "偏低（< 0.70）" })
                    : tx(languageMode, { vi: "Cần ≥ 3 cột Likert", en: "Needs ≥ 3 Likert cols", zh: "需至少 3 列 Likert" })}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <div className="text-[10px] font-mono uppercase text-slate-500 flex items-center justify-between">
                  <span>KMO Proxy</span>
                  <GlossaryLink slug="kaiser-meyer-olkin-kmo" compact />
                </div>
                <div className="text-lg font-mono font-bold text-slate-900 dark:text-white mt-1">
                  {profile.kmoScore !== null ? profile.kmoScore.toFixed(2) : "—"}
                </div>
                <div className="text-[10px] text-slate-500">
                  {tx(languageMode, { vi: "Ngưỡng EFA ≥ 0.70", en: "EFA benchmark ≥ 0.70", zh: "EFA 建议 ≥ 0.70" })}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <div className="text-[10px] font-mono uppercase text-slate-500 flex items-center justify-between">
                  <span>Straight-lining</span>
                  <GlossaryLink slug="acquiescence-bias-straightlining" compact />
                </div>
                <div className="text-lg font-mono font-bold text-slate-900 dark:text-white mt-1">
                  {profile.straightLiningCount} ({profile.straightLiningPct}%)
                </div>
                <div className="text-[10px] text-slate-500">
                  {tx(languageMode, { vi: "Phiếu chọn 1 đáp án lặp", en: "Zero-variance rows", zh: "完全重复选项样本" })}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <div className="text-[10px] font-mono uppercase text-slate-500 flex items-center justify-between">
                  <span>Outliers (|Z| &gt; 3.29)</span>
                  <GlossaryLink slug="mahalanobis-distance" compact />
                </div>
                <div className="text-lg font-mono font-bold text-slate-900 dark:text-white mt-1">
                  {profile.outlierCount}
                </div>
                <div className="text-[10px] text-slate-500">
                  {tx(languageMode, { vi: "Dòng có giá trị cực đoan", en: "Flagged extreme rows", zh: "含极端值行样本" })}
                </div>
              </div>
            </div>

            {/* Correlation Matrix Heatmap */}
            {profile.correlationMatrix.labels.length >= 2 && (
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2.5">
                <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  {tx(languageMode, {
                    vi: "Ma trận Tương quan trực quan (Correlation Heatmap)",
                    en: "Interactive Correlation Matrix Heatmap",
                    zh: "相关系数矩阵热力图 (Correlation Heatmap)",
                  })}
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

            {/* Column Statistics Table (All Columns + Search Filter) */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
                  {tx(languageMode, {
                    vi: `Thống kê chi tiết toàn bộ ${profile.columns.length} cột`,
                    en: `Full Column Diagnostics (${profile.columns.length} columns)`,
                    zh: `全部 ${profile.columns.length} 列变量详细统计`,
                  })}
                </div>
                <div className="relative">
                  <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={colFilter}
                    onChange={(e) => setColFilter(e.target.value)}
                    placeholder={tx(languageMode, { vi: "Lọc tên cột...", en: "Filter columns...", zh: "筛选列名..." })}
                    className="pl-7 pr-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                  />
                </div>
              </div>
              <div className="overflow-x-auto max-h-80 rounded-xl border border-slate-200 dark:border-slate-800">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-300 font-mono text-[11px] sticky top-0">
                    <tr>
                      <th className="px-3 py-2">{tx(languageMode, { vi: "Cột", en: "Column", zh: "列名" })}</th>
                      <th className="px-3 py-2">{tx(languageMode, { vi: "Loại", en: "Type", zh: "类型" })}</th>
                      <th className="px-3 py-2">{tx(languageMode, { vi: "Thiếu", en: "Missing", zh: "缺失率" })}</th>
                      <th className="px-3 py-2">{tx(languageMode, { vi: "Mean", en: "Mean", zh: "均值" })}</th>
                      <th className="px-3 py-2">{tx(languageMode, { vi: "SD", en: "SD", zh: "标准差" })}</th>
                      <th className="px-3 py-2">{tx(languageMode, { vi: "Skewness", en: "Skewness", zh: "偏度" })}</th>
                      <th className="px-3 py-2">{tx(languageMode, { vi: "Kurtosis", en: "Kurtosis", zh: "峰度" })}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {profile.columns
                      .filter((c) => !colFilter.trim() || c.name.toLowerCase().includes(colFilter.trim().toLowerCase()))
                      .map((col) => (
                        <tr key={col.name} className="bg-white dark:bg-slate-900">
                          <td className="px-3 py-2 font-mono font-bold text-slate-900 dark:text-white">
                            {col.name}
                          </td>
                          <td className="px-3 py-2 font-mono text-[11px]">{col.kind}</td>
                          <td className="px-3 py-2">{col.missingPct}%</td>
                          <td className="px-3 py-2">{col.mean ?? "—"}</td>
                          <td className="px-3 py-2">{col.sd ?? "—"}</td>
                          <td className="px-3 py-2">{col.skewness ?? "—"}</td>
                          <td className="px-3 py-2">{col.kurtosis ?? "—"}</td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Export APA 7 Table 1 (Markdown / LaTeX) */}
            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 overflow-hidden">
              <div className="px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 inline-flex items-center gap-1.5">
                  <Table2 size={14} className="text-emerald-600" />
                  <span>
                    {tx(languageMode, {
                      vi: "Xuất Bảng Thống kê Mô tả chuẩn APA 7 (Table 1)",
                      en: "Export Publication-Ready APA 7 Table 1",
                      zh: "导出 APA 7 标准表 1（描述统计与相关矩阵）",
                    })}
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
                    onClick={async () => {
                      const txt = apaTab === "markdown" ? profile.apaTableMarkdown : profile.apaTableLatex;
                      try {
                        await navigator.clipboard.writeText(txt);
                        setCopiedApa(true);
                        setTimeout(() => setCopiedApa(false), 1600);
                      } catch {
                        // ignore
                      }
                    }}
                    className="px-2.5 py-0.5 rounded bg-slate-900 dark:bg-emerald-700 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    {copiedApa ? <Check size={11} /> : <Copy size={11} />}
                    <span>{copiedApa ? tx(languageMode, { vi: "Đã chép", en: "Copied", zh: "已复制" }) : "Copy"}</span>
                  </button>
                </div>
              </div>
              <pre className="p-3.5 text-[11px] font-mono text-slate-700 dark:text-slate-300 overflow-x-auto leading-relaxed">
                {apaTab === "markdown" ? profile.apaTableMarkdown : profile.apaTableLatex}
              </pre>
            </div>

            {/* Auto-Generated Code Matched to Exact Columns */}
            <div className="rounded-xl bg-slate-900 border border-slate-800 overflow-hidden">
              <div className="px-4 py-2.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-300">
                  <Code2 size={14} />
                  <span>
                    {tx(languageMode, {
                      vi: `Mã lệnh khởi đầu khớp đúng tên cột "${profile.filename}"`,
                      en: `Starter Code Matched to "${profile.filename}"`,
                      zh: `匹配 "${profile.filename}" 精确列名的启动脚本`,
                    })}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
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
                      if (!profile) return;
                      const md = [
                        `# ${tx(languageMode, { vi: "Báo cáo Kiểm toán Dữ liệu CSV", en: "CSV Data Quality Audit Report", zh: "CSV 数据质量审计报告" })}`,
                        "",
                        `- **File**: ${profile.filename || "dataset.csv"}`,
                        `- **Rows**: ${profile.rowCount} | **Columns**: ${profile.colCount}`,
                        `- **High-Correlation Pairs (|r| >= 0.78)**: ${profile.highCorrelations.length}`,
                        "",
                        `## ${tx(languageMode, { vi: "Tóm tắt các biến", en: "Column Summary", zh: "变量统计摘要" })}`,
                        ...profile.columns.map(
                          (c) =>
                            `- **${c.name}** (${c.kind}): missing ${c.missingPct}%${c.mean != null ? `, mean ${c.mean}, SD ${c.sd ?? "-"}` : ""}`
                        ),
                        "",
                        `## Starter Script (${codeLang.toUpperCase()})`,
                        "```",
                        activeCode,
                        "```",
                        buildLocalExportFooter(languageMode),
                      ].join("\n");
                      downloadTextFile(
                        md,
                        makeReportFilename("csv-audit", profile.filename || "dataset", "md")
                      );
                    }}
                    className="px-2.5 py-1 rounded bg-emerald-700 hover:bg-emerald-600 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer ml-1"
                  >
                    <Download size={11} />
                    <span>{tx(languageMode, { vi: "Tải báo cáo (.md)", en: "Download (.md)", zh: "下载报告 (.md)" })}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="px-2.5 py-1 rounded bg-slate-700 hover:bg-slate-600 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer ml-1"
                  >
                    {copiedCode ? <Check size={11} /> : <Copy size={11} />}
                    <span>
                      {copiedCode
                        ? tx(languageMode, { vi: "Đã chép", en: "Copied", zh: "已复制" })
                        : tx(languageMode, { vi: "Chép", en: "Copy", zh: "复制" })}
                    </span>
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

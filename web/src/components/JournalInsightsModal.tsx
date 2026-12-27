"use client";

import React, { useEffect, useState } from "react";
import {
  X,
  BarChart3,
  Clock,
  DollarSign,
  Globe,
  AlertTriangle,
  ExternalLink,
  RefreshCw,
  CheckCircle2,
  Info,
  Download
} from "lucide-react";
import { JournalItemResult } from "@/lib/journal-search";
import type { JournalInsightsResponse } from "@/app/api/journals/insights/route";

import type { JournalLang } from "@/lib/journal-i18n";
import { tx } from "@/lib/i18n";
import {
  buildLocalExportFooter,
  downloadTextFile,
  makeReportFilename,
} from "@/lib/export-report";

interface JournalInsightsModalProps {
  item: JournalItemResult;
  onClose: () => void;
  languageMode?: JournalLang;
}

export default function JournalInsightsModal({
  item,
  onClose,
  languageMode = "vi"
}: JournalInsightsModalProps) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<JournalInsightsResponse | null>(null);

  useEffect(() => {
    let cancelled = false;
    const issn = item.issn && item.issn !== "N/A" ? item.issn : "";
    const params = new URLSearchParams();
    if (issn) params.set("issn", issn);
    if (item.title) params.set("title", item.title);

    setLoading(true);
    setError(null);

    fetch(`/api/journals/insights?${params.toString()}`)
      .then(async (res) => {
        if (!res.ok) {
          const errJson = await res.json().catch(() => null);
          throw new Error(
            errJson?.error ||
              tx(languageMode, {
                vi: "Không thể tải dữ liệu phân tích sâu.",
                en: "Unable to load deep insights data.",
                zh: "无法加载深度分析数据。"
              })
          );
        }
        return res.json() as Promise<JournalInsightsResponse>;
      })
      .then((json) => {
        if (!cancelled) setData(json);
      })
      .catch((err) => {
        if (!cancelled)
          setError(
            err?.message ||
              tx(languageMode, {
                vi: "Lỗi kết nối API mở (OpenAlex/Crossref).",
                en: "Failed to connect to open APIs (OpenAlex/Crossref).",
                zh: "连接开放 API（OpenAlex/Crossref）失败。"
              })
          );
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [item.issn, item.title, languageMode]);

  const maxYearly = data?.yearlyWorks?.reduce((m, y) => Math.max(m, y.worksCount), 0) || 1;
  const maxHist = data?.reviewSpeed?.histogram?.reduce((m, h) => Math.max(m, h.count), 0) || 1;

  const oaBadgeClass = (model?: string) => {
    if (model === "diamond")
      return "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800";
    if (model === "gold")
      return "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800";
    if (model === "hybrid")
      return "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800";
    return "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700";
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[92vh] bg-white dark:bg-[#0c1222] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-3 bg-slate-50/80 dark:bg-slate-900/60">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-teal-600 text-white flex items-center justify-center shrink-0 mt-0.5">
              <BarChart3 size={18} />
            </div>
            <div className="min-w-0">
              <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white truncate">
                {tx(languageMode, {
                  vi: "Phân tích sâu: APC, Tốc độ phản biện & Xu hướng Liêm chính",
                  en: "Deep Insights: APC, Review Speed & Integrity Trends",
                  zh: "深度分析：APC 费用、审稿周期与学术诚信趋势"
                })}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                {item.title} {item.issn && item.issn !== "N/A" ? `• ISSN: ${item.issn}` : ""}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {data && !loading && (
              <button
                type="button"
                onClick={() => {
                  const md = [
                    `# ${tx(languageMode, { vi: "Báo cáo Phân tích sâu Tạp chí", en: "Deep Journal Insights Report", zh: "期刊深度分析报告" })}: ${item.title}`,
                    "",
                    `- **ISSN**: ${item.issn || "N/A"}`,
                    `- **Open Access**: ${data.openalex.oaModelLabel} (APC: ${data.openalex.apcUsd !== null ? `$${data.openalex.apcUsd}` : "N/A"})`,
                    `- **2-Year Mean Citedness**: ${data.openalex.twoYearMeanCitedness ?? "N/A"} | **h-index**: ${data.openalex.hIndex ?? "N/A"}`,
                    `- **Review Speed (Median)**: ${data.reviewSpeed.medianDays !== null ? `${data.reviewSpeed.medianDays} days (n=${data.reviewSpeed.sampleCount})` : "N/A"}`,
                    ...(data.volumeSpikeWarning ? [`- **Volume Warning**: ${data.volumeSpikeWarning}`] : []),
                    ...(data.countryConcentrationWarning ? [`- **Geography Warning**: ${data.countryConcentrationWarning}`] : []),
                    ...(data.yearlyWorks.length > 0
                      ? [
                          "",
                          `## ${tx(languageMode, { vi: "Sản lượng bài theo năm", en: "Annual Publication Volume", zh: "年度发文量" })}`,
                          ...data.yearlyWorks.map((y) => `- ${y.year}: ${y.worksCount} works (${y.citedByCount} citations)`),
                        ]
                      : []),
                    ...(data.countries.length > 0
                      ? [
                          "",
                          `## ${tx(languageMode, { vi: "Phân bố quốc gia tác giả", en: "Top Author Countries", zh: "作者国家分布" })}`,
                          ...data.countries.map((c) => `- ${c.name} (${c.code}): ${c.pct}% (${c.count})`),
                        ]
                      : []),
                    buildLocalExportFooter(languageMode),
                  ].join("\n");
                  downloadTextFile(
                    md,
                    makeReportFilename("journal-insights", item.title, "md")
                  );
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition cursor-pointer"
              >
                <Download size={13} />
                <span>{tx(languageMode, { vi: "Tải (.md)", en: "Download (.md)", zh: "下载 (.md)" })}</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500 transition cursor-pointer shrink-0"
              aria-label={tx(languageMode, { vi: "Đóng cửa sổ phân tích sâu", en: "Close deep insights", zh: "关闭深度分析窗口" })}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto space-y-5 text-xs sm:text-sm">
          {loading ? (
            <div className="py-16 flex flex-col items-center justify-center gap-3 text-slate-500">
              <RefreshCw className="w-6 h-6 text-teal-600 animate-spin" />
              <p className="font-medium">
                {tx(languageMode, {
                  vi: "Đang truy vấn dữ liệu mở từ OpenAlex & Crossref...",
                  en: "Querying open metrics from OpenAlex & Crossref...",
                  zh: "正在从 OpenAlex 与 Crossref 查询开放数据..."
                })}
              </p>
            </div>
          ) : error ? (
            <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300 flex items-center gap-2">
              <AlertTriangle size={16} />
              <span>{error}</span>
            </div>
          ) : data ? (
            <>
              {/* 1. PHÍ APC, MÔ HÌNH OPEN ACCESS & CHỈ SỐ MỞ */}
              <section className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-bold text-xs uppercase tracking-wider text-teal-700 dark:text-teal-400 flex items-center gap-1.5">
                    <DollarSign size={14} />
                    <span>
                      {tx(languageMode, {
                        vi: "1. Phí đăng bài (APC), Mô hình OA & Chỉ số Mở (OpenAlex)",
                        en: "1. APC, Open Access Model & Open Metrics (OpenAlex)",
                        zh: "1. 发文费用 (APC)、开放获取模式与开放指标 (OpenAlex)"
                      })}
                    </span>
                  </h4>
                  {data.openalex.homepageUrl && (
                    <a
                      href={data.openalex.homepageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
                    >
                      <span>{tx(languageMode, { vi: "Trang chủ tạp chí", en: "Journal Homepage", zh: "期刊官网" })}</span>
                      <ExternalLink size={11} />
                    </a>
                  )}
                </div>

                {!data.openalex.found ? (
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-slate-500 flex items-center gap-2">
                    <Info size={15} />
                    <span>
                      {tx(languageMode, {
                        vi: "Không tìm thấy hồ sơ nguồn mở tương ứng trên OpenAlex cho mã ISSN/tên tạp chí này.",
                        en: "No matching open source record found on OpenAlex for this ISSN/journal title.",
                        zh: "未在 OpenAlex 中找到与该 ISSN 或期刊名称匹配的开放档案。"
                      })}
                    </span>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-1">
                      <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
                        {tx(languageMode, { vi: "Mô hình truy cập", en: "Access model", zh: "访问模式" })}
                      </span>
                      <span className={`inline-block px-2 py-0.5 rounded text-[11px] font-bold border ${oaBadgeClass(data.openalex.oaModel)}`}>
                        {data.openalex.oaModelLabel}
                      </span>
                      {data.openalex.isInDoaj && (
                        <span className="block text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold mt-0.5">
                          {tx(languageMode, { vi: "✓ Có mặt trong DOAJ", en: "✓ Indexed in DOAJ", zh: "✓ 已收录于 DOAJ" })}
                        </span>
                      )}
                    </div>

                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-1">
                      <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
                        {tx(languageMode, { vi: "Phí APC niêm yết", en: "Listed APC", zh: "公布 APC 费用" })}
                      </span>
                      <div className="font-extrabold text-base text-slate-900 dark:text-white font-mono">
                        {data.openalex.apcUsd === 0
                          ? tx(languageMode, { vi: "Miễn phí ($0)", en: "Free ($0)", zh: "免费 ($0)" })
                          : data.openalex.apcUsd !== null
                          ? `$${data.openalex.apcUsd.toLocaleString()}`
                          : tx(languageMode, { vi: "Chưa công bố", en: "Not listed", zh: "未公布" })}
                      </div>
                      <span className="text-[10px] text-slate-400 block">
                        {tx(languageMode, { vi: "Nguồn: OpenAlex / DOAJ", en: "Source: OpenAlex / DOAJ", zh: "来源：OpenAlex / DOAJ" })}
                      </span>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-1">
                      <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
                        {tx(languageMode, { vi: "Trích dẫn TB 2 năm", en: "2-year mean citedness", zh: "2 年篇均被引" })}
                      </span>
                      <div className="font-extrabold text-base text-slate-900 dark:text-white font-mono">
                        {data.openalex.twoYearMeanCitedness ?? "—"}
                      </div>
                      <span className="text-[10px] text-slate-400 block">
                        {tx(languageMode, { vi: "Khác với JCR Impact Factor", en: "Differs from JCR Impact Factor", zh: "不同于 JCR 影响因子" })}
                      </span>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-1">
                      <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
                        {tx(languageMode, { vi: "h-index & Tổng bài", en: "h-index & Total works", zh: "h-index 与总发文量" })}
                      </span>
                      <div className="font-extrabold text-base text-slate-900 dark:text-white font-mono">
                        {data.openalex.hIndex ?? "—"}
                      </div>
                      <span className="text-[10px] text-slate-400 block">
                        {data.openalex.worksCount !== null
                          ? `${data.openalex.worksCount.toLocaleString()} ${tx(languageMode, { vi: "công bố", en: "works", zh: "篇论文" })}`
                          : "—"}
                      </span>
                    </div>
                  </div>
                )}
              </section>

              {/* 2. THỜI GIAN PHẢN BIỆN THỰC TẾ (CROSSREF) */}
              <section className="space-y-3 pt-1 border-t border-slate-200/80 dark:border-slate-800/80">
                <h4 className="font-bold text-xs uppercase tracking-wider text-blue-700 dark:text-blue-400 flex items-center gap-1.5">
                  <Clock size={14} />
                  <span>
                    {tx(languageMode, {
                      vi: "2. Tốc độ phản biện: Ngày nộp → Chấp nhận (Crossref)",
                      en: "2. Review Speed: Received -> Accepted (Crossref)",
                      zh: "2. 审稿周期：投稿至录用天数 (Crossref)"
                    })}
                  </span>
                </h4>

                {data.reviewSpeed.sampleCount === 0 ? (
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 flex items-start gap-2 text-xs">
                    <Info size={15} className="shrink-0 mt-0.5 text-blue-500" />
                    <span>{data.reviewSpeed.note}</span>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      <div className="p-3 rounded-xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/60">
                        <span className="text-[11px] text-blue-700 dark:text-blue-300 block">
                          {tx(languageMode, { vi: "Trung vị (Median)", en: "Median", zh: "中位数 (Median)" })}
                        </span>
                        <div className="font-extrabold text-lg text-blue-900 dark:text-white font-mono">
                          {data.reviewSpeed.medianDays} {tx(languageMode, { vi: "ngày", en: "days", zh: "天" })}
                        </div>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
                        <span className="text-[11px] text-slate-500 block">
                          {tx(languageMode, { vi: "Khoảng IQR (P25–P75)", en: "IQR Range (P25–P75)", zh: "四分位距 (P25–P75)" })}
                        </span>
                        <div className="font-bold text-sm text-slate-900 dark:text-white font-mono mt-1">
                          {data.reviewSpeed.p25Days} – {data.reviewSpeed.p75Days} {tx(languageMode, { vi: "ngày", en: "days", zh: "天" })}
                        </div>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
                        <span className="text-[11px] text-slate-500 block">
                          {tx(languageMode, { vi: "Nhanh nhất / Chậm nhất", en: "Min / Max", zh: "最快 / 最慢" })}
                        </span>
                        <div className="font-bold text-sm text-slate-900 dark:text-white font-mono mt-1">
                          {data.reviewSpeed.minDays} – {data.reviewSpeed.maxDays} {tx(languageMode, { vi: "ngày", en: "days", zh: "天" })}
                        </div>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
                        <span className="text-[11px] text-slate-500 block">
                          {tx(languageMode, { vi: "Kích thước mẫu (n)", en: "Sample size (n)", zh: "样本量 (n)" })}
                        </span>
                        <div className="font-bold text-sm text-slate-900 dark:text-white font-mono mt-1">
                          {data.reviewSpeed.sampleCount} {tx(languageMode, { vi: "bài", en: "papers", zh: "篇" })}
                        </div>
                      </div>
                    </div>

                    {/* Histogram */}
                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 space-y-2">
                      <span className="text-[11px] font-semibold text-slate-500">
                        {tx(languageMode, {
                          vi: "Phân bố thời gian phản biện (số ngày)",
                          en: "Review duration distribution (days)",
                          zh: "审稿周期分布（天数）"
                        })}
                      </span>
                      <div className="flex items-end gap-1.5 h-24 pt-2">
                        {data.reviewSpeed.histogram.map((b) => {
                          const heightPct = b.count > 0 ? Math.max(12, Math.round((b.count / maxHist) * 100)) : 3;
                          return (
                            <div key={b.label} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                              <span className="text-[10px] font-mono text-slate-600 dark:text-slate-300">
                                {b.count > 0 ? b.count : ""}
                              </span>
                              <div
                                className={`w-full rounded-t transition-all ${
                                  b.count > 0 ? "bg-blue-500 dark:bg-blue-400" : "bg-slate-200 dark:bg-slate-800"
                                }`}
                                style={{ height: `${heightPct}%` }}
                                title={`${b.label}: ${b.count} ${tx(languageMode, { vi: "bài", en: "papers", zh: "篇" })}`}
                              />
                              <span className="text-[9px] sm:text-[10px] font-mono text-slate-500 truncate max-w-full">
                                {b.label}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Sample papers */}
                    {data.reviewSpeed.samples.length > 0 && (
                      <div className="space-y-1.5">
                        <span className="text-[11px] font-semibold text-slate-500">
                          {tx(languageMode, {
                            vi: "Bài mẫu gần nhất có công khai ngày:",
                            en: "Recent sample papers with published dates:",
                            zh: "近期公开审稿日期的样本论文："
                          })}
                        </span>
                        <div className="divide-y divide-slate-200 dark:divide-slate-800 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
                          {data.reviewSpeed.samples.map((sp, i) => (
                            <div key={i} className="p-2.5 bg-white dark:bg-slate-900/40 flex flex-wrap items-center justify-between gap-2 text-xs">
                              <div className="min-w-0 flex-1">
                                {sp.doi ? (
                                  <a
                                    href={sp.doi}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-medium text-slate-800 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 line-clamp-1"
                                  >
                                    {sp.title}
                                  </a>
                                ) : (
                                  <span className="font-medium text-slate-800 dark:text-slate-200 line-clamp-1">{sp.title}</span>
                                )}
                                <div className="text-[10px] font-mono text-slate-500 mt-0.5">
                                  {tx(languageMode, { vi: "Nhận:", en: "Received:", zh: "收稿：" })} {sp.receivedDate} → {tx(languageMode, { vi: "Chấp nhận:", en: "Accepted:", zh: "录用：" })} {sp.acceptedDate}
                                </div>
                              </div>
                              <span className="px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-mono font-bold text-[11px] shrink-0">
                                {sp.days} {tx(languageMode, { vi: "ngày", en: "days", zh: "天" })}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <p className="text-[11px] text-slate-500 italic">{data.reviewSpeed.note}</p>
                  </div>
                )}
              </section>

              {/* 3. XU HƯỚNG LIÊM CHÍNH: SẢN LƯỢNG NĂM & QUỐC GIA TÁC GIẢ */}
              <section className="space-y-4 pt-1 border-t border-slate-200/80 dark:border-slate-800/80">
                <h4 className="font-bold text-xs uppercase tracking-wider text-indigo-700 dark:text-indigo-400 flex items-center gap-1.5">
                  <Globe size={14} />
                  <span>
                    {tx(languageMode, {
                      vi: "3. Biểu đồ Phát hiện Bất thường Liêm chính (Integrity Trends)",
                      en: "3. Integrity Anomaly Trends (Volume & Geography)",
                      zh: "3. 学术诚信异常趋势图（发文量与作者地域分布）"
                    })}
                  </span>
                </h4>

                {/* Alert banners if anomalies detected */}
                {data.volumeSpikeWarning && (
                  <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 text-xs text-red-800 dark:text-red-200 flex items-start gap-2">
                    <AlertTriangle size={15} className="text-red-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>{tx(languageMode, { vi: "Cảnh báo sản lượng:", en: "Volume spike warning:", zh: "发文量异常预警：" })}</strong>{" "}
                      {data.volumeSpikeWarning}
                    </span>
                  </div>
                )}
                {data.countryConcentrationWarning && (
                  <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2">
                    <AlertTriangle size={15} className="text-amber-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>{tx(languageMode, { vi: "Cảnh báo tập trung địa lý:", en: "Geographic concentration warning:", zh: "地域过度集中预警：" })}</strong>{" "}
                      {data.countryConcentrationWarning}
                    </span>
                  </div>
                )}
                {!data.volumeSpikeWarning && !data.countryConcentrationWarning && data.yearlyWorks.length > 0 && (
                  <div className="p-2.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 text-xs text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
                    <CheckCircle2 size={14} className="shrink-0" />
                    <span>
                      {tx(languageMode, {
                        vi: "Chưa phát hiện biến động sản lượng đột biến hoặc tập trung địa lý bất thường.",
                        en: "No abnormal publication volume spike or geographic concentration detected.",
                        zh: "未检测到发文量异常激增或作者地域过度集中现象。"
                      })}
                    </span>
                  </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {/* Yearly publications bar chart */}
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 space-y-2">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-bold text-slate-700 dark:text-slate-200">
                        {tx(languageMode, { vi: "Số bài xuất bản theo năm", en: "Annual publication count", zh: "年度发文量" })}
                      </span>
                      <span className="text-slate-400">
                        {tx(languageMode, { vi: "Cột mờ = năm chưa kết thúc", en: "Faded bar = partial year", zh: "虚线柱 = 当年尚未结束" })}
                      </span>
                    </div>
                    {data.yearlyWorks.length === 0 ? (
                      <p className="text-xs text-slate-400 py-6 text-center">
                        {tx(languageMode, { vi: "Không có dữ liệu sản lượng theo năm.", en: "No annual volume data available.", zh: "暂无年度发文量数据。" })}
                      </p>
                    ) : (
                      <div className="flex items-end gap-1.5 h-32 pt-3">
                        {data.yearlyWorks.map((yw) => {
                          const hPct = yw.worksCount > 0 ? Math.max(8, Math.round((yw.worksCount / maxYearly) * 100)) : 2;
                          return (
                            <div key={yw.year} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                              <span className="text-[9px] font-mono text-slate-500 dark:text-slate-400 hidden sm:block">
                                {yw.worksCount >= 1000 ? `${(yw.worksCount / 1000).toFixed(1)}k` : yw.worksCount}
                              </span>
                              <div
                                className={`w-full rounded-t transition-all ${
                                  yw.isPartial
                                    ? "bg-indigo-400/50 dark:bg-indigo-500/40 border border-dashed border-indigo-500"
                                    : "bg-indigo-600 dark:bg-indigo-500"
                                }`}
                                style={{ height: `${hPct}%` }}
                                title={`${yw.year}${yw.isPartial ? tx(languageMode, { vi: " (chưa trọn năm)", en: " (partial year)", zh: "（未满全年）" }) : ""}: ${yw.worksCount.toLocaleString()} ${tx(languageMode, { vi: "bài", en: "works", zh: "篇" })}`}
                              />
                              <span className="text-[9px] sm:text-[10px] font-mono text-slate-500">
                                {String(yw.year).slice(-2)}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Author countries horizontal bar chart */}
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 space-y-2.5">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-bold text-slate-700 dark:text-slate-200">
                        {tx(languageMode, {
                          vi: "Phân bổ quốc gia tác giả (3 năm gần nhất)",
                          en: "Author country distribution (last 3 years)",
                          zh: "作者国家分布（近 3 年）"
                        })}
                      </span>
                      <span className="text-slate-400">Top 8</span>
                    </div>
                    {data.countries.length === 0 ? (
                      <p className="text-xs text-slate-400 py-6 text-center">
                        {tx(languageMode, { vi: "Không có dữ liệu quốc gia tác giả.", en: "No author country data available.", zh: "暂无作者国家分布数据。" })}
                      </p>
                    ) : (
                      <div className="space-y-2">
                        {data.countries.map((c) => (
                          <div key={c.code} className="space-y-0.5">
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="font-medium text-slate-700 dark:text-slate-300 truncate">
                                {c.name} <span className="text-slate-400 font-mono">({c.code})</span>
                              </span>
                              <span className="font-mono font-semibold text-slate-800 dark:text-slate-200 shrink-0">
                                {c.pct}% <span className="text-slate-400 font-normal">({c.count.toLocaleString()})</span>
                              </span>
                            </div>
                            <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                              <div
                                className={`h-full rounded-full ${
                                  c.pct >= 55 ? "bg-amber-500" : "bg-teal-500 dark:bg-teal-400"
                                }`}
                                style={{ width: `${Math.min(100, Math.max(2, c.pct))}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </section>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}

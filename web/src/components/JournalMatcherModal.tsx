"use client";

import React, { useState } from "react";
import {
  X,
  Sparkles,
  Search,
  RefreshCw,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  GitCompare,
  Bookmark,
  BookmarkCheck,
  BarChart3,
  Trash2,
  FileText,
  Download
} from "lucide-react";
import { JournalItemResult } from "@/lib/journal-search";
import { getJournalKey } from "@/lib/journal-storage";
import type { JournalMatchCandidate, JournalMatchResponse } from "@/app/api/journals/match/route";

import type { JournalLang } from "@/lib/journal-i18n";
import { tx } from "@/lib/i18n";
import {
  buildLocalExportFooter,
  downloadTextFile,
  makeReportFilename,
} from "@/lib/export-report";

interface JournalMatcherModalProps {
  compareKeys: Set<string>;
  compareFull: boolean;
  savedKeys: Set<string>;
  onToggleCompare: (item: JournalItemResult) => void;
  onToggleSave: (item: JournalItemResult) => void;
  onOpenInsights: (item: JournalItemResult) => void;
  onClose: () => void;
  languageMode?: JournalLang;
}

const SAMPLE_TITLE =
  "Green finance, digital transformation, and firm ESG performance in emerging Asian economies";
const SAMPLE_ABSTRACT =
  "This study investigates how green finance initiatives and digital transformation jointly affect corporate environmental, social, and governance (ESG) performance in emerging Southeast Asian markets. Using panel regression and instrumental variable analysis on listed firms from 2016 to 2024, we find that digital capabilities amplify the positive impact of green credit on sustainability outcomes, particularly in high-emission manufacturing industries.";

function candidateToFallbackItem(c: JournalMatchCandidate): JournalItemResult {
  if (c.verification) return c.verification;
  return {
    id: `oa-${c.openalexId}`,
    title: c.title,
    issn: c.issn || "N/A",
    status: "active",
    statusBadge: {
      label: "ĐANG HOẠT ĐỘNG (OpenAlex)",
      variant: "info"
    },
    retraction: { count: 0, warningLevel: "none" }
  };
}

export default function JournalMatcherModal({
  compareKeys,
  compareFull,
  savedKeys,
  onToggleCompare,
  onToggleSave,
  onOpenInsights,
  onClose,
  languageMode = "vi"
}: JournalMatcherModalProps) {
  const [title, setTitle] = useState("");
  const [abstract, setAbstract] = useState("");
  const [hideFlagged, setHideFlagged] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<JournalMatchResponse | null>(null);

  const handleMatch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/journals/match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, abstract, hideFlagged })
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(
          json?.error ||
            tx(languageMode, {
              vi: "Không thể gợi ý tạp chí.",
              en: "Unable to match journals.",
              zh: "无法匹配推荐期刊。"
            })
        );
      }
      setResult(json as JournalMatchResponse);
    } catch (err: any) {
      setError(
        err?.message ||
          tx(languageMode, {
            vi: "Lỗi kết nối API gợi ý tạp chí.",
            en: "Failed to connect to journal matcher API.",
            zh: "连接期刊匹配 API 失败。"
          })
      );
    } finally {
      setLoading(false);
    }
  };

  const handleUseSample = () => {
    setTitle(SAMPLE_TITLE);
    setAbstract(SAMPLE_ABSTRACT);
    setError(null);
  };

  const handleClear = () => {
    setTitle("");
    setAbstract("");
    setResult(null);
    setError(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl max-h-[92vh] bg-white dark:bg-[#0c1222] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-3 bg-gradient-to-r from-violet-50/90 to-indigo-50/70 dark:from-violet-950/40 dark:to-indigo-950/30">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
              <Sparkles size={18} />
            </div>
            <div className="min-w-0">
              <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                {tx(languageMode, {
                  vi: "Gợi ý Tạp chí từ Bản thảo (Abstract Matcher)",
                  en: "Manuscript Abstract Matcher",
                  zh: "文稿摘要智能匹配期刊（Abstract Matcher）"
                })}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {tx(languageMode, {
                  vi: "Tìm tạp chí tương đồng qua OpenAlex & tự động đối chiếu rủi ro Scopus/WoS/Hijacked + điểm HĐGSNN",
                  en: "Find topically matched journals via OpenAlex & cross-screen Scopus/WoS/Hijacked risks + HDGSNN",
                  zh: "通过 OpenAlex 匹配主题相近期刊，并自动交叉核查 Scopus/WoS/Hijacked 风险与 HDGSNN 分值"
                })}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-200/80 dark:hover:bg-slate-800 text-slate-500 transition cursor-pointer shrink-0"
            aria-label={tx(languageMode, { vi: "Đóng gợi ý tạp chí", en: "Close matcher", zh: "关闭期刊匹配" })}
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto space-y-5 text-xs sm:text-sm">
          <form onSubmit={handleMatch} className="space-y-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-xs text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <FileText size={14} className="text-violet-600" />
                {tx(languageMode, {
                  vi: "Thông tin bản thảo của bạn (chỉ dùng để tìm bài tương đồng, không lưu trữ)",
                  en: "Your manuscript details (used for similarity search only, never stored)",
                  zh: "您的文稿信息（仅用于相似论文检索，绝不保存）"
                })}
              </span>
              <div className="flex items-center gap-2 text-xs">
                <button
                  type="button"
                  onClick={handleUseSample}
                  className="px-2.5 py-1 rounded-lg bg-violet-100 hover:bg-violet-200 dark:bg-violet-950/60 dark:hover:bg-violet-900/60 text-violet-700 dark:text-violet-300 font-semibold transition cursor-pointer"
                >
                  {tx(languageMode, { vi: "Dùng mẫu Kinh tế", en: "Use Economics sample", zh: "使用经管示例" })}
                </button>
                {(title || abstract || result) && (
                  <button
                    type="button"
                    onClick={handleClear}
                    className="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 size={12} />
                    {tx(languageMode, { vi: "Xóa", en: "Clear", zh: "清空" })}
                  </button>
                )}
              </div>
            </div>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={tx(languageMode, {
                vi: "Tiêu đề bài báo tiếng Anh (nên nhập để kết quả chính xác nhất)...",
                en: "English manuscript title (recommended for best accuracy)...",
                zh: "英文论文标题（建议填写以获得最佳匹配准确度）..."
              })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
            />

            <div className="space-y-1">
              <textarea
                rows={4}
                maxLength={2500}
                value={abstract}
                onChange={(e) => setAbstract(e.target.value)}
                placeholder={tx(languageMode, {
                  vi: "Dán đoạn Tóm tắt (Abstract) của bản thảo vào đây...",
                  en: "Paste your manuscript Abstract here...",
                  zh: "在此粘贴文稿英文摘要（Abstract）..."
                })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-xs sm:text-sm resize-none focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                <label className="inline-flex items-center gap-2 cursor-pointer select-none text-slate-700 dark:text-slate-300 font-medium">
                  <input
                    type="checkbox"
                    checked={hideFlagged}
                    onChange={(e) => setHideFlagged(e.target.checked)}
                    className="w-4 h-4 accent-violet-600 rounded"
                  />
                  <span>
                    {tx(languageMode, {
                      vi: "Tự động ẩn tạp chí nguy hiểm (Scopus Discontinued / WoS / Hijacked)",
                      en: "Automatically hide flagged journals (Scopus Discontinued / WoS / Hijacked)",
                      zh: "自动隐藏高风险期刊（Scopus 剔除 / WoS 剔除 / 劫持假冒）"
                    })}
                  </span>
                </label>
                <span className="font-mono">{abstract.length}/2500</span>
              </div>
            </div>

            {error && (
              <div className="p-2.5 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300 text-xs flex items-center gap-1.5">
                <AlertTriangle size={14} />
                <span>{error}</span>
              </div>
            )}

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={loading || (title.trim().length < 5 && abstract.trim().length < 20)}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {loading ? <RefreshCw size={15} className="animate-spin" /> : <Search size={15} />}
                <span>
                  {loading
                    ? tx(languageMode, { vi: "Đang tìm & kiểm định...", en: "Matching & screening...", zh: "正在匹配与核验..." })
                    : tx(languageMode, { vi: "Tìm tạp chí phù hợp", en: "Find Matching Journals", zh: "匹配推荐期刊" })}
                </span>
              </button>
            </div>
          </form>

          {/* Results */}
          {result && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400 px-1">
                <span>
                  {tx(languageMode, { vi: "Đã phân tích", en: "Analyzed", zh: "已分析" })}{" "}
                  <strong className="text-slate-900 dark:text-white">{result.totalWorksAnalyzed}</strong>{" "}
                  {tx(languageMode, { vi: "bài báo tương đồng → hiển thị", en: "similar papers -> showing", zh: "篇相似论文 → 显示" })}{" "}
                  <strong className="text-slate-900 dark:text-white">{result.matches.length}</strong>{" "}
                  {tx(languageMode, { vi: "tạp chí gợi ý", en: "recommended journals", zh: "本推荐期刊" })}
                </span>
                <div className="flex items-center gap-2">
                  {result.matches.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        const md = [
                          `# ${tx(languageMode, { vi: "Báo cáo Gợi ý Tạp chí từ Bản thảo", en: "Manuscript Journal Matcher Report", zh: "稿件智能匹配期刊报告" })}`,
                          "",
                          `- **Title**: ${title || "N/A"}`,
                          `- **Keywords used**: ${result.queryUsed}`,
                          `- **Works analyzed**: ${result.totalWorksAnalyzed}`,
                          "",
                          `## ${tx(languageMode, { vi: "Danh sách tạp chí đề xuất", en: "Recommended Journals", zh: "推荐期刊列表" })}`,
                          ...result.matches.map(
                            (m, idx) =>
                              `${idx + 1}. **${m.title}** (ISSN: ${m.issn || "N/A"}) — Match ${m.matchScore}% | Risk: ${m.riskLevel.toUpperCase()} | APC: ${m.oa.apcUsd !== null ? `$${m.oa.apcUsd}` : "N/A"} | 2yr Citedness: ${m.twoYearMeanCitedness ?? "N/A"}`
                          ),
                          buildLocalExportFooter(languageMode),
                        ].join("\n");
                        downloadTextFile(
                          md,
                          makeReportFilename("journal-matcher", title, "md")
                        );
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold transition cursor-pointer"
                    >
                      <Download size={12} />
                      <span>{tx(languageMode, { vi: "Tải báo cáo (.md)", en: "Download (.md)", zh: "下载报告 (.md)" })}</span>
                    </button>
                  )}
                  {result.flaggedCount > 0 && (
                    <span className="px-2 py-0.5 rounded-md bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-900 font-semibold">
                      {tx(languageMode, {
                        vi: `Đã phát hiện ${result.flaggedCount} tạp chí có cảnh báo rủi ro`,
                        en: `${result.flaggedCount} flagged journal(s) detected`,
                        zh: `检测到 ${result.flaggedCount} 本存在风险预警的期刊`
                      })}
                    </span>
                  )}
                </div>
              </div>

              {result.matches.length === 0 ? (
                <div className="py-12 text-center text-slate-500 border border-dashed border-slate-300 dark:border-slate-700 rounded-xl">
                  {tx(languageMode, {
                    vi: "Không tìm thấy tạp chí khớp đủ điều kiện. Hãy thử bổ sung thêm từ khóa tiếng Anh vào tiêu đề hoặc tóm tắt.",
                    en: "No matching journals found. Try adding more English domain keywords to your title or abstract.",
                    zh: "未找到符合条件的匹配期刊。请尝试在标题或摘要中补充更多英文学科关键词。"
                  })}
                </div>
              ) : (
                <div className="space-y-3">
                  {result.matches.map((c) => {
                    const item = candidateToFallbackItem(c);
                    const key = getJournalKey(item);
                    const isCompared = compareKeys.has(key);
                    const isSaved = savedKeys.has(key);
                    const v = c.verification;

                    return (
                      <div
                        key={c.openalexId}
                        className={`p-4 rounded-xl border transition space-y-3 ${
                          c.riskLevel === "danger"
                            ? "bg-red-50/60 dark:bg-red-950/20 border-red-200 dark:border-red-900/60"
                            : c.riskLevel === "warning"
                            ? "bg-amber-50/50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900/60"
                            : "bg-white dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 hover:border-violet-300 dark:hover:border-violet-700"
                        }`}
                      >
                        {/* Top row */}
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="space-y-1 min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <h4 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                                {c.title}
                              </h4>
                              {c.issn && (
                                <span className="font-mono text-[11px] text-slate-500">({c.issn})</span>
                              )}
                            </div>

                            {/* Badges */}
                            <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                              {c.riskLevel === "danger" ? (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-red-600 text-white font-bold">
                                  <AlertTriangle size={11} />
                                  {v?.status === "discontinued"
                                    ? tx(languageMode, { vi: "BỊ LOẠI SCOPUS", en: "SCOPUS DISCONTINUED", zh: "SCOPUS 已剔除" })
                                    : v?.status === "wos_delisted"
                                    ? tx(languageMode, { vi: "BỊ LOẠI WOS", en: "WOS DELISTED", zh: "WOS 已剔除" })
                                    : tx(languageMode, { vi: "GIẢ MẠO (HIJACKED)", en: "HIJACKED", zh: "劫持假冒 (HIJACKED)" })}
                                </span>
                              ) : c.riskLevel === "warning" ? (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-500 text-white font-bold">
                                  <AlertTriangle size={11} />
                                  {tx(languageMode, { vi: "Cảnh báo liêm chính", en: "Integrity warning", zh: "学术诚信预警" })}
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 font-semibold border border-emerald-200 dark:border-emerald-800">
                                  <CheckCircle2 size={11} />
                                  {tx(languageMode, { vi: "Không có cảnh báo xấu", en: "No integrity alerts", zh: "无不良诚信预警" })}
                                </span>
                              )}

                              {v?.scopus?.quartile && (
                                <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300 font-bold">
                                  Scopus {v.scopus.quartile}
                                  {v.scopus.sjr !== undefined ? ` (SJR ${v.scopus.sjr})` : ""}
                                </span>
                              )}
                              {v?.abdc?.rating && (
                                <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 font-bold">
                                  ABDC {v.abdc.rating}
                                </span>
                              )}
                              {v?.hdgsnn?.maxPoints && v.hdgsnn.maxPoints !== "N/A" && (
                                <span className="px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300 font-bold">
                                  {tx(languageMode, { vi: "HĐGSNN:", en: "HDGSNN:", zh: "HDGSNN：" })} {v.hdgsnn.maxPoints}
                                  {tx(languageMode, { vi: "đ", en: " pt", zh: " 分" })}
                                </span>
                              )}
                              {c.oa.isOa && (
                                <span className="px-2 py-0.5 rounded bg-teal-100 text-teal-800 dark:bg-teal-950/60 dark:text-teal-300 font-semibold">
                                  {c.oa.apcUsd === 0
                                    ? "Diamond OA ($0)"
                                    : c.oa.apcUsd !== null
                                    ? `OA • APC $${c.oa.apcUsd.toLocaleString()}`
                                    : "Open Access"}
                                </span>
                              )}
                              {!c.oa.isOa && c.oa.apcUsd !== null && c.oa.apcUsd > 0 && (
                                <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 font-medium">
                                  Hybrid • APC ${c.oa.apcUsd.toLocaleString()}
                                </span>
                              )}
                              {c.twoYearMeanCitedness !== null && (
                                <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 font-mono">
                                  Citedness 2y: {c.twoYearMeanCitedness}
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Match score bar */}
                          <div className="w-32 shrink-0 space-y-1 text-right">
                            <div className="text-xs font-extrabold text-violet-700 dark:text-violet-300 font-mono">
                              {c.matchScore}% {tx(languageMode, { vi: "tương đồng", en: "match", zh: "匹配度" })}
                            </div>
                            <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-600"
                                style={{ width: `${c.matchScore}%` }}
                              />
                            </div>
                            <div className="text-[10px] text-slate-500">
                              {c.matchedPaperCount} {tx(languageMode, { vi: "bài khớp chủ đề", en: "matched papers", zh: "篇主题匹配论文" })}
                            </div>
                          </div>
                        </div>

                        {/* Sample evidence papers */}
                        {c.samplePapers.length > 0 && (
                          <div className="pl-3 border-l-2 border-violet-300 dark:border-violet-700 space-y-1">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                              {tx(languageMode, {
                                vi: "Bằng chứng bài báo tương đồng đã đăng:",
                                en: "Similar published papers in this journal:",
                                zh: "该期刊已发表的相似论文参考："
                              })}
                            </span>
                            {c.samplePapers.map((p, i) => (
                              <div key={i} className="text-xs flex items-start justify-between gap-2">
                                {p.doi ? (
                                  <a
                                    href={p.doi}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 line-clamp-1 flex-1"
                                  >
                                    {p.title} <ExternalLink size={10} className="inline ml-0.5 opacity-70" />
                                  </a>
                                ) : (
                                  <span className="text-slate-700 dark:text-slate-300 line-clamp-1 flex-1">{p.title}</span>
                                )}
                                <span className="text-[10px] font-mono text-slate-400 shrink-0">
                                  {p.year || "—"} • {p.citedByCount} {tx(languageMode, { vi: "trích dẫn", en: "citations", zh: "次引用" })}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Actions */}
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <button
                            onClick={() => onToggleCompare(item)}
                            disabled={!isCompared && compareFull}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition flex items-center gap-1 cursor-pointer disabled:opacity-45 ${
                              isCompared
                                ? "bg-indigo-600 text-white border-indigo-600"
                                : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-indigo-400"
                            }`}
                          >
                            <GitCompare size={12} />
                            <span>
                              {isCompared
                                ? tx(languageMode, { vi: "Đang so sánh", en: "Comparing", zh: "已加入对比" })
                                : tx(languageMode, { vi: "So sánh", en: "Compare", zh: "加入对比" })}
                            </span>
                          </button>

                          <button
                            onClick={() => onToggleSave(item)}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition flex items-center gap-1 cursor-pointer ${
                              isSaved
                                ? "bg-amber-500 text-white border-amber-500"
                                : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-amber-400"
                            }`}
                          >
                            {isSaved ? <BookmarkCheck size={12} /> : <Bookmark size={12} />}
                            <span>
                              {isSaved
                                ? tx(languageMode, { vi: "Đã lưu", en: "Saved", zh: "已收藏" })
                                : tx(languageMode, { vi: "Lưu", en: "Save", zh: "收藏" })}
                            </span>
                          </button>

                          <button
                            onClick={() => onOpenInsights(item)}
                            className="px-2.5 py-1 rounded-lg text-[11px] font-semibold border bg-teal-50 hover:bg-teal-100 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-800 flex items-center gap-1 transition cursor-pointer"
                          >
                            <BarChart3 size={12} />
                            <span>{tx(languageMode, { vi: "Phân tích sâu", en: "Deep Insights", zh: "深度分析" })}</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

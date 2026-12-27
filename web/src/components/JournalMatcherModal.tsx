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
  FileText
} from "lucide-react";
import { JournalItemResult } from "@/lib/journal-search";
import { getJournalKey } from "@/lib/journal-storage";
import type { JournalMatchCandidate, JournalMatchResponse } from "@/app/api/journals/match/route";

import type { JournalLang } from "@/lib/journal-i18n";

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
  const isEn = languageMode === "en";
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
        throw new Error(json?.error || "Không thể gợi ý tạp chí.");
      }
      setResult(json as JournalMatchResponse);
    } catch (err: any) {
      setError(err?.message || "Lỗi kết nối API gợi ý tạp chí.");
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
                {isEn
                  ? "Manuscript Abstract Matcher"
                  : "Gợi ý Tạp chí từ Bản thảo (Abstract Matcher)"}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {isEn
                  ? "Find topically matched journals via OpenAlex & cross-screen Scopus/WoS/Hijacked risks + HĐGSNN"
                  : "Tìm tạp chí tương đồng qua OpenAlex & tự động đối chiếu rủi ro Scopus/WoS/Hijacked + điểm HĐGSNN"}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-200/80 dark:hover:bg-slate-800 text-slate-500 transition cursor-pointer shrink-0"
            aria-label="Đóng gợi ý tạp chí"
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
                Thông tin bản thảo của bạn (chỉ dùng để tìm bài tương đồng, không lưu trữ)
              </span>
              <div className="flex items-center gap-2 text-xs">
                <button
                  type="button"
                  onClick={handleUseSample}
                  className="px-2.5 py-1 rounded-lg bg-violet-100 hover:bg-violet-200 dark:bg-violet-950/60 dark:hover:bg-violet-900/60 text-violet-700 dark:text-violet-300 font-semibold transition cursor-pointer"
                >
                  Dùng mẫu Kinh tế
                </button>
                {(title || abstract || result) && (
                  <button
                    type="button"
                    onClick={handleClear}
                    className="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 size={12} />
                    Xóa
                  </button>
                )}
              </div>
            </div>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Tiêu đề bài báo tiếng Anh (nên nhập để kết quả chính xác nhất)..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
            />

            <div className="space-y-1">
              <textarea
                rows={4}
                maxLength={2500}
                value={abstract}
                onChange={(e) => setAbstract(e.target.value)}
                placeholder="Dán đoạn Tóm tắt (Abstract) của bản thảo vào đây..."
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
                  <span>Tự động ẩn tạp chí nguy hiểm (Scopus Discontinued / WoS / Hijacked)</span>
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
                <span>{loading ? "Đang tìm & kiểm định..." : "Tìm tạp chí phù hợp"}</span>
              </button>
            </div>
          </form>

          {/* Results */}
          {result && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400 px-1">
                <span>
                  Đã phân tích <strong className="text-slate-900 dark:text-white">{result.totalWorksAnalyzed}</strong> bài báo tương đồng →
                  hiển thị <strong className="text-slate-900 dark:text-white">{result.matches.length}</strong> tạp chí gợi ý
                </span>
                {result.flaggedCount > 0 && (
                  <span className="px-2 py-0.5 rounded-md bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-900 font-semibold">
                    Đã phát hiện {result.flaggedCount} tạp chí có cảnh báo rủi ro
                  </span>
                )}
              </div>

              {result.matches.length === 0 ? (
                <div className="py-12 text-center text-slate-500 border border-dashed border-slate-300 dark:border-slate-700 rounded-xl">
                  Không tìm thấy tạp chí khớp đủ điều kiện. Hãy thử bổ sung thêm từ khóa tiếng Anh vào tiêu đề hoặc tóm tắt.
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
                                    ? "BỊ LOẠI SCOPUS"
                                    : v?.status === "wos_delisted"
                                    ? "BỊ LOẠI WOS"
                                    : "GIẢ MẠO (HIJACKED)"}
                                </span>
                              ) : c.riskLevel === "warning" ? (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-500 text-white font-bold">
                                  <AlertTriangle size={11} />
                                  Cảnh báo liêm chính
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 font-semibold border border-emerald-200 dark:border-emerald-800">
                                  <CheckCircle2 size={11} />
                                  Không có cảnh báo xấu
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
                                  HĐGSNN: {v.hdgsnn.maxPoints}đ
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
                              {c.matchScore}% tương đồng
                            </div>
                            <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-600"
                                style={{ width: `${c.matchScore}%` }}
                              />
                            </div>
                            <div className="text-[10px] text-slate-500">
                              {c.matchedPaperCount} bài khớp chủ đề
                            </div>
                          </div>
                        </div>

                        {/* Sample evidence papers */}
                        {c.samplePapers.length > 0 && (
                          <div className="pl-3 border-l-2 border-violet-300 dark:border-violet-700 space-y-1">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                              Bằng chứng bài báo tương đồng đã đăng:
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
                                  {p.year || "—"} • {p.citedByCount} trích dẫn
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
                            <span>{isCompared ? "Đang so sánh" : "So sánh"}</span>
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
                            <span>{isSaved ? "Đã lưu" : "Lưu"}</span>
                          </button>

                          <button
                            onClick={() => onOpenInsights(item)}
                            className="px-2.5 py-1 rounded-lg text-[11px] font-semibold border bg-teal-50 hover:bg-teal-100 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-800 flex items-center gap-1 transition cursor-pointer"
                          >
                            <BarChart3 size={12} />
                            <span>Phân tích sâu</span>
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

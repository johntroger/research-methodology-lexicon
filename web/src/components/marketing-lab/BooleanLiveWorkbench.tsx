"use client";

import React, { useMemo, useState } from "react";
import {
  Play,
  Loader2,
  Copy,
  Check,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Sparkles,
  ExternalLink,
  ArrowRight,
  GitBranch,
  ThumbsUp,
  ThumbsDown,
} from "lucide-react";
import { DatabaseSyntax } from "@/lib/marketing-lab-data";
import {
  lintAndTranslateBooleanQuery,
  analyzeRelevanceFeedback,
  ScreeningDoc,
} from "@/lib/marketing-lab-algorithms";

interface LiveWorkItem {
  id: string;
  title: string;
  year: number | null;
  journal: string;
  citedBy: number;
  doi: string | null;
  abstractSnippet: string;
  authors: string;
  keywords: string[];
}

interface LiveSearchResult {
  executedQuery: string;
  totalHits: number;
  hitVerdict: "too-narrow" | "optimal" | "too-broad";
  yearTrend: { year: number; count: number }[];
  sampleWorks: LiveWorkItem[];
}

interface BooleanLiveWorkbenchProps {
  languageMode: "vi" | "en";
  queryText: string;
  onChangeQueryText: (q: string) => void;
  targetDb: DatabaseSyntax;
  onSyncFromBuilder?: () => void;
  onLiveHitsRecorded?: (hits: number) => void;
  onSendToScreening?: (docs: ScreeningDoc[]) => void;
  onToast: (msg: string) => void;
}

const SAMPLE_BROKEN_QUERY =
  'TITLE-ABS-KEY((live-streaming commerce OR "live commerce") AND impulse buying NEAR/3 Gen Z AND ad*)';

export default function BooleanLiveWorkbench({
  languageMode,
  queryText,
  onChangeQueryText,
  targetDb,
  onSyncFromBuilder,
  onLiveHitsRecorded,
  onSendToScreening,
  onToast,
}: BooleanLiveWorkbenchProps) {
  const isEn = languageMode === "en";
  const [yearFrom, setYearFrom] = useState(2016);
  const [yearTo, setYearTo] = useState(2026);
  const [loadingLive, setLoadingLive] = useState(false);
  const [liveResult, setLiveResult] = useState<LiveSearchResult | null>(null);
  const [liveError, setLiveError] = useState<string | null>(null);
  const [verdicts, setVerdicts] = useState<Record<string, "relevant" | "noise">>({});
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const lint = useMemo(
    () => lintAndTranslateBooleanQuery(queryText, targetDb),
    [queryText, targetDb]
  );

  const feedback = useMemo(
    () =>
      liveResult
        ? analyzeRelevanceFeedback(liveResult.sampleWorks, verdicts)
        : null,
    [liveResult, verdicts]
  );

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      onToast(isEn ? "Copied to clipboard" : "Đã sao chép");
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      onToast(isEn ? "Copy failed" : "Không thể sao chép");
    }
  };

  const handleRunLiveSearch = async () => {
    const qToRun = lint.openAlexQuery || queryText.trim();
    if (!qToRun) {
      onToast(isEn ? "Enter a Boolean query first" : "Vui lòng nhập chuỗi Boolean trước");
      return;
    }
    setLoadingLive(true);
    setLiveError(null);
    setVerdicts({});
    try {
      const res = await fetch("/api/marketing-lab/live-search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: qToRun,
          yearFrom,
          yearTo,
          perPage: 12,
        }),
      });
      const data = await res.json();
      if (data?.success && data?.result) {
        setLiveResult(data.result);
        onLiveHitsRecorded?.(data.result.totalHits);
        onToast(
          isEn
            ? `Found ${data.result.totalHits.toLocaleString("en-US")} real articles on OpenAlex`
            : `Tìm thấy ${data.result.totalHits.toLocaleString("vi-VN")} bài báo thật trên OpenAlex`
        );
      } else {
        setLiveError(data?.error || "Search failed");
      }
    } catch {
      setLiveError(isEn ? "Network error reaching OpenAlex" : "Lỗi kết nối OpenAlex");
    } finally {
      setLoadingLive(false);
    }
  };

  const handleApplyNotClause = () => {
    if (!feedback?.suggestedNotClause) return;
    const base = queryText.trim();
    const updated = base.endsWith(")")
      ? `${base.slice(0, -1)} ${feedback.suggestedNotClause})`
      : `${base} ${feedback.suggestedNotClause}`;
    onChangeQueryText(updated);
    onToast(
      isEn
        ? "Appended NOT noise filter to query — re-run Live Search to verify"
        : "Đã thêm bộ lọc loại nhiễu NOT vào chuỗi — bấm Chạy thử lại để kiểm chứng"
    );
  };

  const maxTrendCount = useMemo(() => {
    if (!liveResult?.yearTrend.length) return 1;
    return Math.max(1, ...liveResult.yearTrend.map((d) => d.count));
  }, [liveResult]);

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 border border-teal-200/90 dark:border-teal-900/60 shadow-sm overflow-hidden mb-6">
      <div className="p-5 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-teal-50/90 via-white to-cyan-50/70 dark:from-teal-950/35 dark:via-slate-900 dark:to-cyan-950/25 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-teal-700 dark:text-teal-400">
            <Sparkles size={13} />
            <span>
              {isEn
                ? "Boolean AST Linter · 2-Way Translator · Live OpenAlex Sandbox (250M+ Works)"
                : "Trình Kiểm lỗi AST · Dịch Scopus↔WoS · Chạy thử trên 250M+ Bài báo Thật"}
            </span>
          </div>
          <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white mt-0.5">
            {isEn
              ? "Paste or sync your Boolean query to audit syntax & test real hits"
              : "Dán chuỗi Boolean bất kỳ để kiểm lỗi cú pháp & chạy thử ra bài báo thật"}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onSyncFromBuilder && (
            <button
              type="button"
              onClick={onSyncFromBuilder}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 border border-teal-300 dark:border-teal-700 text-teal-800 dark:text-teal-300 cursor-pointer"
            >
              {isEn ? "Sync from Builder" : "Lấy chuỗi từ Builder"}
            </button>
          )}
          <button
            type="button"
            onClick={() => onChangeQueryText(SAMPLE_BROKEN_QUERY)}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 cursor-pointer"
          >
            {isEn ? "Test broken query" : "Thử chuỗi có lỗi"}
          </button>
        </div>
      </div>

      <div className="p-5 space-y-5">
        {/* Query Input + Live Run Controls */}
        <div className="space-y-3">
          <textarea
            rows={3}
            value={queryText}
            onChange={(e) => onChangeQueryText(e.target.value)}
            placeholder='TITLE-ABS-KEY(("impulse buy*" OR "impulsive buying") AND ("live commerce" OR "live-streaming commerce"))'
            className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-900 text-teal-200 font-mono text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/40"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span
                className={`px-2.5 py-1 rounded-full font-mono font-bold ${
                  lint.healthScore >= 85
                    ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                    : lint.healthScore >= 60
                      ? "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                      : "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                }`}
              >
                Health Score: {lint.healthScore}/100
              </span>
              <span className="text-slate-500">
                {lint.stats.groupCount} groups · {lint.stats.phraseCount} phrases ·{" "}
                {lint.stats.wildcardCount} wildcards
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <label className="text-xs text-slate-500 flex items-center gap-1">
                <span>{isEn ? "Years:" : "Năm:"}</span>
                <input
                  type="number"
                  value={yearFrom}
                  onChange={(e) => setYearFrom(Number(e.target.value) || 2015)}
                  className="w-16 px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
                />
                <span>–</span>
                <input
                  type="number"
                  value={yearTo}
                  onChange={(e) => setYearTo(Number(e.target.value) || 2026)}
                  className="w-16 px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
                />
              </label>

              <button
                type="button"
                disabled={loadingLive || !queryText.trim()}
                onClick={handleRunLiveSearch}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {loadingLive ? (
                  <Loader2 size={14} className="animate-spin" />
                ) : (
                  <Play size={13} />
                )}
                <span>
                  {loadingLive
                    ? isEn
                      ? "Querying OpenAlex..."
                      : "Đang truy vấn OpenAlex..."
                    : isEn
                      ? "Run Live Search (250M+ Works)"
                      : "Chạy thử trên Kho bài báo thật"}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* AST Diagnostics + Visual Logic Tree */}
        {queryText.trim() && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Diagnostics */}
            <div className="lg:col-span-6 p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
              <div className="font-bold text-slate-800 dark:text-slate-100">
                {isEn ? "AST Syntax Diagnostics" : "Kết quả Kiểm lỗi Cú pháp (AST Linter)"}
              </div>
              {lint.diagnostics.length === 0 ? (
                <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-medium">
                  <CheckCircle2 size={15} />
                  <span>
                    {isEn
                      ? "Clean Boolean syntax! No parentheses, precedence, or wildcard errors."
                      : "Cú pháp chuẩn mực! Không có lỗi ngoặc, thứ tự ưu tiên hay wildcard."}
                  </span>
                </div>
              ) : (
                <div className="space-y-2">
                  {lint.diagnostics.map((d, idx) => (
                    <div
                      key={idx}
                      className={`p-2.5 rounded-lg border ${
                        d.severity === "error"
                          ? "bg-rose-50/80 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200"
                          : "bg-amber-50/80 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200"
                      }`}
                    >
                      <div className="font-bold flex items-center gap-1.5">
                        {d.severity === "error" ? (
                          <XCircle size={13} className="shrink-0" />
                        ) : (
                          <AlertTriangle size={13} className="shrink-0" />
                        )}
                        <span>{isEn ? d.messageEn : d.messageVi}</span>
                      </div>
                      {(d.fixHintVi || d.fixHintEn) && (
                        <div className="mt-0.5 opacity-90 pl-5">
                          → {isEn ? d.fixHintEn : d.fixHintVi}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Visual Logic Tree + 2-Way Translations */}
            <div className="lg:col-span-6 p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3 text-xs">
              <div className="font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                <GitBranch size={13} className="text-teal-600" />
                <span>{isEn ? "Visual Logic Tree & 2-Way Translation" : "Cây Logic & Dịch 2 chiều Scopus ↔ WoS"}</span>
              </div>

              {lint.visualTree.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  {lint.visualTree.map((branch, idx) => (
                    <React.Fragment key={idx}>
                      {idx > 0 && (
                        <span
                          className={`px-1.5 py-0.5 rounded font-mono text-[10px] font-bold ${
                            branch.operator === "NOT"
                              ? "bg-rose-600 text-white"
                              : "bg-teal-600 text-white"
                          }`}
                        >
                          {branch.operator}
                        </span>
                      )}
                      <div className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-mono text-[11px] text-slate-700 dark:text-slate-200">
                        {branch.terms.slice(0, 4).join(" OR ")}
                        {branch.terms.length > 4 ? ` +${branch.terms.length - 4}` : ""}
                      </div>
                    </React.Fragment>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-[10px] font-bold text-amber-700 dark:text-amber-400">
                      SCOPUS
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy("scopus", lint.scopusQuery)}
                      className="text-[11px] font-semibold text-teal-700 dark:text-teal-400 inline-flex items-center gap-1 cursor-pointer"
                    >
                      {copiedKey === "scopus" ? <Check size={11} /> : <Copy size={11} />}
                      Copy
                    </button>
                  </div>
                  <div className="font-mono text-[11px] truncate text-slate-600 dark:text-slate-300">
                    {lint.scopusQuery}
                  </div>
                </div>
                <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-[10px] font-bold text-blue-700 dark:text-blue-400">
                      WEB OF SCIENCE
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy("wos", lint.wosQuery)}
                      className="text-[11px] font-semibold text-teal-700 dark:text-teal-400 inline-flex items-center gap-1 cursor-pointer"
                    >
                      {copiedKey === "wos" ? <Check size={11} /> : <Copy size={11} />}
                      Copy
                    </button>
                  </div>
                  <div className="font-mono text-[11px] truncate text-slate-600 dark:text-slate-300">
                    {lint.wosQuery}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Live Search Error */}
        {liveError && (
          <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 text-xs text-rose-800 dark:text-rose-200">
            {liveError}
          </div>
        )}

        {/* LIVE OPENALEX RESULTS + PRECISION@10 */}
        {liveResult && (
          <div className="rounded-2xl border border-teal-200 dark:border-teal-800 bg-teal-50/40 dark:bg-teal-950/20 p-5 space-y-5">
            {/* Summary Metrics + Year Trend SVG */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
              <div className="lg:col-span-4 space-y-1.5">
                <div className="text-[10px] font-mono uppercase tracking-wider font-bold text-teal-700 dark:text-teal-400">
                  OpenAlex Real Hit Count ({yearFrom}–{yearTo})
                </div>
                <div className="font-serif text-3xl font-bold text-slate-900 dark:text-white">
                  {liveResult.totalHits.toLocaleString(isEn ? "en-US" : "vi-VN")}{" "}
                  <span className="text-sm font-sans font-normal text-slate-500">
                    {isEn ? "articles" : "bài báo"}
                  </span>
                </div>
                <span
                  className={`inline-block text-xs font-bold px-2.5 py-0.5 rounded-full ${
                    liveResult.hitVerdict === "optimal"
                      ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                      : liveResult.hitVerdict === "too-narrow"
                        ? "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                        : "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                  }`}
                >
                  {liveResult.hitVerdict === "optimal"
                    ? isEn
                      ? "Sweet spot for SLR / Bibliometrics"
                      : "Phạm vi đẹp cho SLR / Bibliometrics"
                    : liveResult.hitVerdict === "too-narrow"
                      ? isEn
                        ? "Too narrow (<30) — add OR synonyms"
                        : "Quá hẹp (<30) — nên thêm từ đồng nghĩa OR"
                      : isEn
                        ? "Very broad (>5,000) — add AND / W/3"
                        : "Rất rộng (>5.000) — nên thêm nhóm AND hoặc thu hẹp"}
                </span>
              </div>

              {/* Inline SVG Bar Chart */}
              <div className="lg:col-span-8 p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-2">
                  {isEn ? "Publication Trend by Year" : "Xu hướng số bài báo theo năm"}
                </div>
                <div className="flex items-end gap-1.5 h-24">
                  {liveResult.yearTrend.map((d) => {
                    const hPct = Math.max(4, Math.round((d.count / maxTrendCount) * 100));
                    return (
                      <div
                        key={d.year}
                        className="flex-1 flex flex-col items-center gap-1 h-full justify-end"
                        title={`${d.year}: ${d.count}`}
                      >
                        <div
                          className="w-full rounded-t bg-teal-500/80 dark:bg-teal-400/80 transition-all"
                          style={{ height: `${hPct}%` }}
                        />
                        <span className="text-[9px] font-mono text-slate-500">
                          {String(d.year).slice(-2)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Precision@10 Bar */}
            {feedback && (
              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div>
                  <strong className="text-slate-900 dark:text-white">
                    {isEn ? "Interactive Precision Check: " : "Chấm điểm độ chính xác (Precision@10): "}
                  </strong>
                  {feedback.judgedCount === 0 ? (
                    <span className="text-slate-500">
                      {isEn
                        ? "Click Relevant or Noise on sample papers below to compute precision & auto-detect noise words."
                        : "Bấm Đúng chủ đề hoặc Nhiễu trên các bài mẫu bên dưới để tự tính % Precision và tìm từ khóa nhiễu."}
                    </span>
                  ) : (
                    <span>
                      <strong className="text-teal-700 dark:text-teal-400">
                        {feedback.precisionPct}%
                      </strong>{" "}
                      ({feedback.relevantCount} ✓ / {feedback.noiseCount} ✗)
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {feedback.suggestedNotClause && (
                    <button
                      type="button"
                      onClick={handleApplyNotClause}
                      className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold cursor-pointer"
                    >
                      + {feedback.suggestedNotClause}
                    </button>
                  )}
                  {onSendToScreening && liveResult.sampleWorks.length > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        onSendToScreening(
                          liveResult.sampleWorks.map((w) => ({
                            id: w.id,
                            title: w.title,
                            year: w.year ? String(w.year) : "",
                            journal: w.journal,
                            abstract: w.abstractSnippet,
                            keywords: w.keywords.join("; "),
                            doi: w.doi || undefined,
                          }))
                        )
                      }
                      className="px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-700 text-white font-bold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>
                        {isEn ? "Send to TF-IDF Screening" : "Đẩy sang Sàng lọc TF-IDF"}
                      </span>
                      <ArrowRight size={12} />
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Sample Real Papers */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {liveResult.sampleWorks.slice(0, 10).map((w) => {
                const v = verdicts[w.id];
                return (
                  <div
                    key={w.id}
                    className={`p-3.5 rounded-xl bg-white dark:bg-slate-900 border text-xs space-y-2 transition ${
                      v === "relevant"
                        ? "border-emerald-400 ring-1 ring-emerald-400/30"
                        : v === "noise"
                          ? "border-rose-400 opacity-80"
                          : "border-slate-200 dark:border-slate-800"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="font-bold text-slate-900 dark:text-white leading-snug">
                        {w.title}
                      </div>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0">
                        {w.year || "n.d."} · {w.citedBy} cites
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {w.authors} — <em>{w.journal}</em>
                    </div>
                    {w.abstractSnippet && (
                      <p className="text-[11px] text-slate-600 dark:text-slate-400 line-clamp-2">
                        {w.abstractSnippet}
                      </p>
                    )}
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            setVerdicts((prev) => ({ ...prev, [w.id]: "relevant" }))
                          }
                          className={`px-2 py-1 rounded-md text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer ${
                            v === "relevant"
                              ? "bg-emerald-600 text-white"
                              : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                          }`}
                        >
                          <ThumbsUp size={11} />
                          {isEn ? "Relevant" : "Đúng"}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setVerdicts((prev) => ({ ...prev, [w.id]: "noise" }))
                          }
                          className={`px-2 py-1 rounded-md text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer ${
                            v === "noise"
                              ? "bg-rose-600 text-white"
                              : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                          }`}
                        >
                          <ThumbsDown size={11} />
                          {isEn ? "Noise" : "Nhiễu"}
                        </button>
                      </div>
                      {w.doi && (
                        <a
                          href={w.doi}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[11px] font-semibold text-teal-700 dark:text-teal-400 hover:underline inline-flex items-center gap-1"
                        >
                          DOI <ExternalLink size={10} />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

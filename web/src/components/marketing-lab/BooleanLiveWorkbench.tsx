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
import { type SupportedLanguage, tx, useLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import SeedAndSnowballPanel from "@/components/marketing-lab/SeedAndSnowballPanel";
import BooleanProToolsPanel from "@/components/marketing-lab/BooleanProToolsPanel";
import { DOMAIN_BOOLEAN_PRESETS } from "@/lib/research-boolean-pro";
import { ResearchDomainId, RESEARCH_DOMAINS } from "@/lib/research-lab-domains";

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
  languageMode: SupportedLanguage;
  domainId?: ResearchDomainId;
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
  domainId = "marketing",
  queryText,
  onChangeQueryText,
  targetDb,
  onSyncFromBuilder,
  onLiveHitsRecorded,
  onSendToScreening,
  onToast,
}: BooleanLiveWorkbenchProps) {
  const { lang: siteLang } = useLanguage();
  const activeLang: SupportedLanguage =
    languageMode === "zh" ? "zh" : siteLang === "zh" ? "zh" : languageMode;
  const t = (vi: string, en: string, zh: string) => tx(activeLang, { vi, en, zh });
  const bi = (vi: string, en: string) => (activeLang === "vi" ? vi : en);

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
      onToast(t("Đã sao chép", "Copied to clipboard", "已复制到剪贴板"));
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      onToast(t("Không thể sao chép", "Copy failed", "复制失败"));
    }
  };

  const handleRunLiveSearch = async () => {
    const qToRun = lint.openAlexQuery || queryText.trim();
    if (!qToRun) {
      onToast(
        t(
          "Vui lòng nhập chuỗi Boolean trước",
          "Enter a Boolean query first",
          "请先输入 Boolean 检索式"
        )
      );
      return;
    }
    setLoadingLive(true);
    setLiveError(null);
    setVerdicts({});
    try {
      const res = await fetch("/api/research-lab/live-search", {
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
          t(
            `Tìm thấy ${data.result.totalHits.toLocaleString("vi-VN")} bài báo thật trên OpenAlex`,
            `Found ${data.result.totalHits.toLocaleString("en-US")} real articles on OpenAlex`,
            `在 OpenAlex 中找到 ${data.result.totalHits.toLocaleString("zh-CN")} 篇真实文献`
          )
        );
      } else {
        setLiveError(data?.error || t("Truy vấn thất bại", "Search failed", "检索失败"));
      }
    } catch {
      setLiveError(
        t(
          "Lỗi kết nối OpenAlex",
          "Network error reaching OpenAlex",
          "连接 OpenAlex 时发生网络错误"
        )
      );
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
      t(
        "Đã thêm bộ lọc loại nhiễu NOT vào chuỗi — bấm Chạy thử lại để kiểm chứng",
        "Appended NOT noise filter to query — re-run Live Search to verify",
        "已将 NOT 降噪条件追加到检索式 — 请重新运行实时检索以验证"
      )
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
              {t(
                "Trình Kiểm lỗi AST · Dịch Scopus↔WoS · Chạy thử trên 250M+ Bài báo Thật",
                "Boolean AST Linter · 2-Way Translator · Live OpenAlex Sandbox (250M+ Works)",
                "Boolean AST 语法检查 · Scopus↔WoS 双向转换 · OpenAlex 实时沙盒（2.5亿+文献）"
              )}
            </span>
          </div>
          <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white mt-0.5 flex flex-wrap items-center gap-2">
            <span>
              {t(
                "Dán chuỗi Boolean bất kỳ để kiểm lỗi cú pháp & chạy thử ra bài báo thật",
                "Paste or sync your Boolean query to audit syntax & test real hits",
                "粘贴或同步任意 Boolean 检索式，检查语法并实时验证文献命中量"
              )}
            </span>
            <GlossaryLink slug="boolean-search-strategy" label="Boolean ↗" compact />
            <GlossaryLink slug="prisma-s-search-reporting" label="PRISMA-S ↗" compact />
            <GlossaryLink slug="snowballing-citation-chaining" label="Snowballing ↗" compact />
            <GlossaryLink slug="grey-literature" label="Grey Lit ↗" compact />
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onSyncFromBuilder && (
            <button
              type="button"
              onClick={onSyncFromBuilder}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 border border-teal-300 dark:border-teal-700 text-teal-800 dark:text-teal-300 cursor-pointer"
            >
              {t("Lấy chuỗi từ Builder", "Sync from Builder", "从构建器同步检索式")}
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              const preset = DOMAIN_BOOLEAN_PRESETS[domainId] || DOMAIN_BOOLEAN_PRESETS.marketing;
              onChangeQueryText(preset.query);
              onToast(
                t(
                  `Đã nạp chuỗi chuẩn Q1: ${preset.labelVi}`,
                  `Loaded Q1 preset: ${preset.labelEn}`,
                  `已加载 Q1 示例：${preset.labelZh}`
                )
              );
            }}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-teal-600 hover:bg-teal-700 text-white cursor-pointer"
          >
            {t("Nạp mẫu ngành đang chọn", "Load Domain Preset", "加载当前学科示例")}
          </button>
          <button
            type="button"
            onClick={() => onChangeQueryText(SAMPLE_BROKEN_QUERY)}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 cursor-pointer"
          >
            {t("Thử chuỗi có lỗi", "Test broken query", "测试含错检索式")}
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
                {t("Điểm sức khỏe:", "Health Score:", "健康评分：")} {lint.healthScore}/100
              </span>
              <span className="text-slate-500">
                {lint.stats.groupCount} {t("nhóm", "groups", "组")} · {lint.stats.phraseCount}{" "}
                {t("cụm từ", "phrases", "短语")} · {lint.stats.wildcardCount}{" "}
                {t("ký tự đại diện", "wildcards", "通配符")}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <label className="text-xs text-slate-500 flex items-center gap-1">
                <span>{t("Năm:", "Years:", "年份：")}</span>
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
                    ? t(
                        "Đang truy vấn OpenAlex...",
                        "Querying OpenAlex...",
                        "正在查询 OpenAlex..."
                      )
                    : t(
                        "Chạy thử trên Kho bài báo thật",
                        "Run Live Search (250M+ Works)",
                        "实时检索（2.5亿+真实文献）"
                      )}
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
                {t(
                  "Kết quả Kiểm lỗi Cú pháp (AST Linter)",
                  "AST Syntax Diagnostics",
                  "AST 语法诊断结果"
                )}
              </div>
              {lint.diagnostics.length === 0 ? (
                <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-medium">
                  <CheckCircle2 size={15} />
                  <span>
                    {t(
                      "Cú pháp chuẩn mực! Không có lỗi ngoặc, thứ tự ưu tiên hay wildcard.",
                      "Clean Boolean syntax! No parentheses, precedence, or wildcard errors.",
                      "Boolean 语法规范！未发现括号配对、运算优先级或通配符错误。"
                    )}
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
                        <span>{bi(d.messageVi, d.messageEn)}</span>
                      </div>
                      {(d.fixHintVi || d.fixHintEn) && (
                        <div className="mt-0.5 opacity-90 pl-5">
                          → {bi(d.fixHintVi || "", d.fixHintEn || "")}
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
                <span>
                  {t(
                    "Cây Logic & Dịch 2 chiều Scopus ↔ WoS",
                    "Visual Logic Tree & 2-Way Translation",
                    "可视化逻辑树与 Scopus ↔ WoS 双向转换"
                  )}
                </span>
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
                      {t("Sao chép", "Copy", "复制")}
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
                      {t("Sao chép", "Copy", "复制")}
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
                  {t(
                    "Số bài thật trên OpenAlex",
                    "OpenAlex Real Hit Count",
                    "OpenAlex 真实文献命中数"
                  )}{" "}
                  ({yearFrom}–{yearTo})
                </div>
                <div className="font-serif text-3xl font-bold text-slate-900 dark:text-white">
                  {liveResult.totalHits.toLocaleString(
                    activeLang === "vi" ? "vi-VN" : activeLang === "zh" ? "zh-CN" : "en-US"
                  )}{" "}
                  <span className="text-sm font-sans font-normal text-slate-500">
                    {t("bài báo", "articles", "篇文献")}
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
                    ? t(
                        "Phạm vi đẹp cho SLR / Bibliometrics",
                        "Sweet spot for SLR / Bibliometrics",
                        "适合系统综述 / 文献计量的理想体量"
                      )
                    : liveResult.hitVerdict === "too-narrow"
                      ? t(
                          "Quá hẹp (<30) — nên thêm từ đồng nghĩa OR",
                          "Too narrow (<30) — add OR synonyms",
                          "范围过窄（<30）— 建议用 OR 补充同义词"
                        )
                      : t(
                          "Rất rộng (>5.000) — nên thêm nhóm AND hoặc thu hẹp",
                          "Very broad (>5,000) — add AND / W/3",
                          "范围过宽（>5,000）— 建议增加 AND 限定组或使用 W/3"
                        )}
                </span>
              </div>

              {/* Inline SVG Bar Chart */}
              <div className="lg:col-span-8 p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-2">
                  {t(
                    "Xu hướng số bài báo theo năm",
                    "Publication Trend by Year",
                    "按年份发文趋势"
                  )}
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
                    {t(
                      "Chấm điểm độ chính xác (Precision@10): ",
                      "Interactive Precision Check: ",
                      "交互式查准率评估（Precision@10）："
                    )}
                  </strong>
                  {feedback.judgedCount === 0 ? (
                    <span className="text-slate-500">
                      {t(
                        "Bấm Đúng chủ đề hoặc Nhiễu trên các bài mẫu bên dưới để tự tính % Precision và tìm từ khóa nhiễu.",
                        "Click Relevant or Noise on sample papers below to compute precision & auto-detect noise words.",
                        "在下方样本文献上点击「相关」或「噪声」，系统将自动计算查准率并提取噪声词。"
                      )}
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
                        {t(
                          "Đẩy sang Sàng lọc TF-IDF",
                          "Send to TF-IDF Screening",
                          "推送至 TF-IDF 文献筛选"
                        )}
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
                        {w.year || "n.d."} · {w.citedBy} {t("trích dẫn", "cites", "被引")}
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
                          {t("Đúng", "Relevant", "相关")}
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
                          {t("Nhiễu", "Noise", "噪声")}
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

        <BooleanProToolsPanel
          languageMode={activeLang}
          queryText={queryText}
          targetDb={targetDb}
          lint={lint}
          yearFrom={yearFrom}
          yearTo={yearTo}
          currentLiveHits={liveResult?.totalHits ?? null}
          onChangeQueryText={onChangeQueryText}
          onToast={onToast}
        />

        {/* Quick 7-Domain Preset Strip */}
        <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-1.5 text-[11px]">
          <span className="font-bold text-slate-500 mr-1">
            {t("Mẫu Boolean 7 ngành:", "7-Domain Presets:", "7 学科标准检索式：")}
          </span>
          {RESEARCH_DOMAINS.map((d) => {
            const p = DOMAIN_BOOLEAN_PRESETS[d.id];
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => {
                  onChangeQueryText(p.query);
                  onToast(t(`Đã nạp mẫu ${d.shortVi}`, `Loaded ${d.shortEn} preset`, `已加载${d.shortZh}检索式`));
                }}
                className={`px-2.5 py-1 rounded-lg border font-semibold cursor-pointer transition ${
                  d.id === domainId
                    ? "bg-teal-50 dark:bg-teal-950/50 border-teal-400 text-teal-800 dark:text-teal-200"
                    : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-teal-400"
                }`}
              >
                {t(d.shortVi, d.shortEn, d.shortZh)}
              </button>
            );
          })}
        </div>

        <SeedAndSnowballPanel
          languageMode={activeLang}
          queryText={queryText}
          onAppendKeyword={(term) => {
            const next = queryText.trim()
              ? `${queryText.trim()} OR ${term}`
              : term;
            onChangeQueryText(next);
            onToast(
              t(
                `Đã thêm từ khóa ${term} vào chuỗi Boolean`,
                `Appended ${term} to Boolean query`,
                `已将 ${term} 追加到布尔检索式`
              )
            );
          }}
          onSendToScreening={onSendToScreening}
          onToast={onToast}
        />
      </div>
    </section>
  );
}

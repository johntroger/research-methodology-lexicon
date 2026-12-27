"use client";

import React, { useMemo, useState, useEffect } from "react";
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  Download,
  Sparkles,
  ExternalLink,
  TrendingUp,
} from "lucide-react";
import { tx, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import {
  ScreeningDoc,
  SAMPLE_SCOPUS_WOS_RECORDS,
  deduplicateAndAuditRecords,
  rankScreeningPool,
} from "@/lib/marketing-lab-algorithms";

interface ActiveScreeningLabViewProps {
  languageMode: SupportedLanguage;
  incomingDocs: ScreeningDoc[] | null;
  onStatsUpdated?: (stats: { included: number; excluded: number }) => void;
  onToast: (msg: string) => void;
}

const DEFAULT_DOCS: ScreeningDoc[] = deduplicateAndAuditRecords(
  SAMPLE_SCOPUS_WOS_RECORDS
).uniqueRecords.map((r) => ({
  id: r.id,
  title: r.title,
  year: r.year,
  journal: r.journal,
  abstract: r.abstract,
  keywords: r.keywords,
  doi: r.doi || undefined,
}));

export default function ActiveScreeningLabView({
  languageMode,
  incomingDocs,
  onStatsUpdated,
  onToast,
}: ActiveScreeningLabViewProps) {
  const t = (vi: string, en: string, zh: string) =>
    tx(languageMode, { vi, en, zh });
  const [docs, setDocs] = useState<ScreeningDoc[]>(
    incomingDocs && incomingDocs.length > 0 ? incomingDocs : DEFAULT_DOCS
  );
  const [decisions, setDecisions] = useState<
    Record<string, "include" | "exclude">
  >({});
  const [decisionOrder, setDecisionOrder] = useState<string[]>([]);

  useEffect(() => {
    if (incomingDocs && incomingDocs.length > 0) {
      setDocs(incomingDocs);
      setDecisions({});
      setDecisionOrder([]);
    }
  }, [incomingDocs]);

  const ranked = useMemo(
    () => rankScreeningPool(docs, decisions, decisionOrder),
    [docs, decisions, decisionOrder]
  );

  const handleDecide = (id: string, verdict: "include" | "exclude") => {
    const nextDecisions = { ...decisions, [id]: verdict };
    const nextOrder = decisionOrder.includes(id)
      ? decisionOrder
      : [...decisionOrder, id];
    setDecisions(nextDecisions);
    setDecisionOrder(nextOrder);

    const inc = Object.values(nextDecisions).filter((v) => v === "include").length;
    const exc = Object.values(nextDecisions).filter((v) => v === "exclude").length;
    onStatsUpdated?.({ included: inc, excluded: exc });
  };

  const handleReset = () => {
    setDecisions({});
    setDecisionOrder([]);
    onStatsUpdated?.({ included: 0, excluded: 0 });
    onToast(t("Đã đặt lại phiên sàng lọc", "Screening session reset", "已重置筛选会话"));
  };

  const handleExportIncluded = () => {
    const includedDocs = docs.filter((d) => decisions[d.id] === "include");
    if (includedDocs.length === 0) {
      onToast(
        t(
          "Chưa có bài nào được chọn (Include)",
          "No included records yet",
          "暂无已纳入（Include）文献"
        )
      );
      return;
    }
    const esc = (v: string) => `"${(v || "").replace(/"/g, '""')}"`;
    const csv =
      "\uFEFF" +
      [
        "Title,Year,Journal,DOI,Keywords,Abstract",
        ...includedDocs.map((d) =>
          [
            esc(d.title),
            esc(d.year),
            esc(d.journal),
            esc(d.doi || ""),
            esc(d.keywords),
            esc(d.abstract),
          ].join(",")
        ),
      ].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "screened_included_records.csv";
    a.click();
    URL.revokeObjectURL(url);
    onToast(
      t(
        `Đã xuất ${includedDocs.length} bài đã chọn (Include)`,
        `Exported ${includedDocs.length} included articles`,
        `已导出 ${includedDocs.length} 篇纳入文献`
      )
    );
  };

  const topCandidate = ranked.rankedUndecided[0] ?? null;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-cyan-200/90 dark:border-cyan-900/60 p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-cyan-700 dark:text-cyan-400 mb-1">
              <Sparkles size={13} />
              <span>
                {t(
                  "Mô phỏng Học máy Sàng lọc SLR · TF-IDF + Cosine Ranking",
                  "Client-Side Active Learning · TF-IDF + Cosine Ranking",
                  "本地主动学习筛选模拟 · TF-IDF + Cosine 排序"
                )}
              </span>
            </div>
            <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white flex flex-wrap items-center gap-2">
              <span>
                {t(
                  "Xưởng Sàng lọc Tiêu đề & Tóm tắt bằng Học máy (Kiểu ASReview)",
                  "Active-Learning Title & Abstract Screening Lab",
                  "主动学习标题与摘要筛选实训台（ASReview 模式）"
                )}
              </span>
              <GlossaryLink slug="active-learning-screening-tfidf" label="Active Learning ↗" compact />
              <GlossaryLink slug="systematic-literature-review" label="SLR ↗" compact />
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-3xl">
              {t(
                "Mỗi lần bạn bấm Chọn (Include) hoặc Loại (Exclude), thuật toán TF-IDF + Cosine tự động cập nhật trọng số từ khóa và đẩy bài có xác suất liên quan cao nhất lên đầu.",
                "Every Include/Exclude click recalculates TF-IDF feature weights in real time and pushes the highest-probability relevant studies to the top.",
                "每次点击纳入（Include）或排除（Exclude），TF-IDF + Cosine 算法都会实时重算关键词权重，并将相关性最高的文献置顶。"
              )}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleExportIncluded}
              className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Download size={13} />
              <span>{t("Xuất CSV bài chọn", "Export Included CSV", "导出已纳入 CSV")}</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw size={13} />
              <span>{t("Làm lại", "Reset", "重置")}</span>
            </button>
          </div>
        </div>

        {/* Live Counters */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900">
            <div className="font-serif text-2xl font-bold text-emerald-700 dark:text-emerald-300">
              {ranked.includedCount}
            </div>
            <div className="text-[11px] text-emerald-800 dark:text-emerald-200 font-semibold">
              {t("Đã chọn (Included)", "Included", "已纳入")}
            </div>
          </div>
          <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
            <div className="font-serif text-2xl font-bold text-rose-700 dark:text-rose-300">
              {ranked.excludedCount}
            </div>
            <div className="text-[11px] text-rose-800 dark:text-rose-200 font-semibold">
              {t("Đã loại (Excluded)", "Excluded", "已排除")}
            </div>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <div className="font-serif text-2xl font-bold text-slate-800 dark:text-white">
              {ranked.undecidedCount}
            </div>
            <div className="text-[11px] text-slate-500 font-semibold">
              {t("Còn lại", "Remaining", "待筛选")}
            </div>
          </div>
          <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900">
            <div className="font-serif text-2xl font-bold text-amber-700 dark:text-amber-300">
              {ranked.consecutiveExcludes}
            </div>
            <div className="text-[11px] text-amber-800 dark:text-amber-200 font-semibold">
              {t("Loại liên tiếp", "Consecutive Excludes", "连续排除")}
            </div>
          </div>
        </div>
      </section>

      {/* Main Screening Card + Recall Curve */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Active Top Candidate */}
        <div className="lg:col-span-7 space-y-4">
          {topCandidate ? (
            <article className="rounded-2xl bg-white dark:bg-slate-900 border-2 border-cyan-500/70 p-6 shadow-md space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-cyan-100 dark:bg-cyan-950 text-cyan-800 dark:text-cyan-300">
                  {t(
                    "Bài ưu tiên cao nhất tiếp theo",
                    "Next Priority Paper",
                    "下一篇最高优先级文献"
                  )}{" "}
                  · {topCandidate.relevanceScore}%{" "}
                  {t("Độ liên quan", "Relevance", "相关度")}
                </span>
                <span className="text-xs font-mono text-slate-500">
                  {topCandidate.year || "n.d."} · {topCandidate.journal}
                </span>
              </div>

              <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white leading-snug">
                {topCandidate.title}
              </h3>

              {topCandidate.abstract ? (
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {topCandidate.abstract}
                </p>
              ) : (
                <p className="text-xs italic text-slate-400">
                  {t(
                    "Bản ghi không có abstract.",
                    "No abstract in metadata.",
                    "该记录暂无摘要。"
                  )}
                </p>
              )}

              {topCandidate.keywords && (
                <div className="flex flex-wrap gap-1.5">
                  {topCandidate.keywords.split(/[;,]/).map((kw) => {
                    const clean = kw.trim();
                    if (!clean) return null;
                    return (
                      <span
                        key={clean}
                        className="px-2 py-0.5 rounded-md text-[11px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                      >
                        {clean}
                      </span>
                    );
                  })}
                </div>
              )}

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleDecide(topCandidate.id, "include")}
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer transition"
                  >
                    <CheckCircle2 size={16} />
                    <span>{t("Chọn (Include)", "Include (Relevant)", "纳入（相关）")}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDecide(topCandidate.id, "exclude")}
                    className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer transition"
                  >
                    <XCircle size={16} />
                    <span>{t("Loại (Exclude)", "Exclude (Irrelevant)", "排除（不相关）")}</span>
                  </button>
                </div>

                {topCandidate.doi && (
                  <a
                    href={
                      topCandidate.doi.startsWith("http")
                        ? topCandidate.doi
                        : `https://doi.org/${topCandidate.doi}`
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-cyan-700 dark:text-cyan-400 hover:underline inline-flex items-center gap-1"
                  >
                    DOI <ExternalLink size={12} />
                  </a>
                )}
              </div>
            </article>
          ) : (
            <div className="rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 p-8 text-center space-y-2">
              <CheckCircle2 size={32} className="mx-auto text-emerald-600" />
              <h3 className="font-serif text-xl font-bold text-emerald-950 dark:text-emerald-100">
                {t(
                  "Đã hoàn thành sàng lọc toàn bộ tập bài!",
                  "All records screened!",
                  "已完成全部文献筛选！"
                )}
              </h3>
              <p className="text-xs text-emerald-800 dark:text-emerald-200">
                {t(
                  "Bấm Xuất CSV bài chọn ở phía trên để tải danh sách bài đã tuyển chọn.",
                  "Click Export Included CSV above to download your screened corpus.",
                  "请点击上方“导出已纳入 CSV”按钮下载已筛选文献集。"
                )}
              </p>
            </div>
          )}

          {/* Queue Preview */}
          {ranked.rankedUndecided.length > 1 && (
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-2">
              <div className="text-xs font-bold text-slate-600 dark:text-slate-400">
                {t(
                  "Hàng đợi tự động xếp hạng lại (TF-IDF + Cosine)",
                  "Live Re-Ranked Queue (Next Up)",
                  "实时重排队列（TF-IDF + Cosine）"
                )}
              </div>
              <div className="space-y-1.5">
                {ranked.rankedUndecided.slice(1, 6).map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs"
                  >
                    <span className="truncate text-slate-700 dark:text-slate-200">
                      {item.title}
                    </span>
                    <span className="font-mono text-[11px] font-bold text-cyan-700 dark:text-cyan-400 shrink-0">
                      {item.relevanceScore}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Live Recall Curve SVG */}
        <aside className="lg:col-span-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <TrendingUp size={16} className="text-cyan-600" />
            <span>
              {t(
                "Biểu đồ Đường cong Phát hiện (Recall Curve)",
                "Live Discovery Recall Curve",
                "实时发现召回曲线（Recall Curve）"
              )}
            </span>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            {ranked.recallCurve.length === 0 ? (
              <div className="h-36 flex items-center justify-center text-xs text-slate-400 text-center">
                {t(
                  "Bấm Chọn hoặc Loại ít nhất 1 bài để vẽ đường cong phát hiện.",
                  "Screen at least 1 paper to plot the active-learning recall curve.",
                  "至少筛选 1 篇文献后即可绘制主动学习召回曲线。"
                )}
              </div>
            ) : (
              <svg viewBox="0 0 280 120" className="w-full h-36">
                <line x1="25" y1="100" x2="270" y2="100" stroke="currentColor" strokeOpacity="0.2" />
                <line x1="25" y1="10" x2="25" y2="100" stroke="currentColor" strokeOpacity="0.2" />
                <polyline
                  fill="none"
                  stroke="#0891b2"
                  strokeWidth="2.5"
                  points={ranked.recallCurve
                    .map((pt) => {
                      const x = 25 + (pt.screened / Math.max(1, docs.length)) * 240;
                      const y =
                        100 -
                        (pt.included / Math.max(1, ranked.includedCount || 1)) * 85;
                      return `${x},${y}`;
                    })
                    .join(" ")}
                />
                <text x="145" y="116" textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.6">
                  {t("Số bài đã sàng lọc", "Papers Screened", "已筛选文献数")}
                </text>
              </svg>
            )}
          </div>

          <div className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900 text-xs text-amber-950 dark:text-amber-100 leading-relaxed">
            <strong>
              {t(
                "Quy tắc dừng (Stopping Rule): ",
                "PRISMA Stopping Rule Tip: ",
                "PRISMA 停止规则提示："
              )}
            </strong>
            {t(
              "Trong tổng quan dùng học máy (như ASReview), nhóm nghiên cứu quy định trước ngưỡng dừng (VD: loại liên tiếp 50–100 bài không liên quan) và báo cáo rõ trong PRISMA.",
              "In active-learning reviews (e.g., ASReview), teams pre-specify a stopping rule such as 50–100 consecutive excluded records before halting.",
              "在主动学习系统综述（如 ASReview）中，研究团队通常会预先设定停止阈值（例如连续排除 50–100 篇不相关文献），并在 PRISMA 报告中透明披露。"
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

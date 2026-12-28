"use client";

import React, { useMemo, useState } from "react";
import { FileSearch, Loader2, ShieldAlert, CheckCircle2, AlertTriangle, Sparkles } from "lucide-react";
import { tx, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import { scoreClaimFaithfulness } from "@/lib/ai-research-advanced-algorithms";

interface ClaimFaithfulnessPanelProps {
  languageMode: SupportedLanguage;
  onToast?: (msg: string) => void;
}

const SAMPLE_CLAIM =
  "According to Kock & Hadaya (2018), the 10-times rule is sufficient and accurate for small PLS-SEM samples under 80 observations.";
const SAMPLE_SOURCE =
  "Minimum sample size estimation in PLS-SEM: The inverse square root and gamma-exponential methods. We show that the widely used 10-times rule is inaccurate and severely underestimates required minimum sample sizes in PLS-SEM. We propose the inverse square root method and gamma-exponential method instead.";

export default function ClaimFaithfulnessPanel({
  languageMode,
  onToast,
}: ClaimFaithfulnessPanelProps) {
  const [doiQuery, setDoiQuery] = useState("10.1111/isj.12131");
  const [claim, setClaim] = useState(SAMPLE_CLAIM);
  const [sourceText, setSourceText] = useState(SAMPLE_SOURCE);
  const [fetching, setFetching] = useState(false);
  const [fetchedMeta, setFetchedMeta] = useState<string | null>(null);

  const t = (vi: string, en: string, zh: string) =>
    tx(languageMode, { vi, en, zh });

  const result = useMemo(
    () => scoreClaimFaithfulness(claim, sourceText),
    [claim, sourceText]
  );

  const handleFetchAbstract = async () => {
    if (!doiQuery.trim()) return;
    setFetching(true);
    setFetchedMeta(null);
    try {
      const res = await fetch("/api/ai-research/fetch-abstract", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: doiQuery }),
      });
      const data = await res.json();
      if (data?.found && data?.abstract) {
        setSourceText(data.abstract);
        setFetchedMeta(`${data.title} (${data.year ?? "n.d."}) [${String(data.source).toUpperCase()}]`);
        onToast?.(
          t(
            "Đã tự động kéo Abstract gốc từ OpenAlex/Crossref!",
            "Fetched original abstract from OpenAlex/Crossref!",
            "已从 OpenAlex/Crossref 自动拉取原文摘要！"
          )
        );
      } else {
        setFetchedMeta(data?.error || t("Không tìm thấy abstract mở, hãy dán thủ công.", "No open abstract found; paste manually.", "未找到开放摘要，请手动粘贴。"));
      }
    } catch {
      setFetchedMeta(t("Lỗi mạng khi tra cứu abstract.", "Network error fetching abstract.", "拉取摘要时发生网络错误。"));
    } finally {
      setFetching(false);
    }
  };

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 border border-teal-200/90 dark:border-teal-900/60 shadow-sm overflow-hidden">
      <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-teal-50/90 via-white to-emerald-50/70 dark:from-teal-950/30 dark:via-slate-900 dark:to-emerald-950/20 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-teal-700 dark:text-teal-400">
            <FileSearch size={13} />
            <span>
              {t(
                "KIỂM ĐỊNH ĐỘ TRUNG THỰC LUẬN ĐIỂM (CLAIM-TO-SOURCE FAITHFULNESS & POLARITY FLIP)",
                "CLAIM-TO-SOURCE FAITHFULNESS & NEGATION-FLIP AUDITOR",
                "引文论点忠实度与极性反转审计器"
              )}
            </span>
          </div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5 flex flex-wrap items-center gap-2">
            <span>
              {t(
                "Kiểm tra bài báo gốc có thực sự nói điều AI gán cho nó không (chống đảo chiều luận điểm)",
                "Verify whether the cited source actually supports your claim (catches polarity flips & invented numbers)",
                "核查原文摘要是否真正支持您的引述（精准拦截观点反转与虚构数字）"
              )}
            </span>
            <GlossaryLink slug="citation-misattribution-faithfulness" label="Citation Faithfulness ↗" compact />
          </h2>
        </div>

        <button
          type="button"
          onClick={() => {
            setClaim(SAMPLE_CLAIM);
            setSourceText(SAMPLE_SOURCE);
          }}
          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 border border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-300 cursor-pointer shrink-0 inline-flex items-center gap-1"
        >
          <Sparkles size={12} />
          <span>{t("Thử ví dụ đảo chiều", "Load Flip Example", "载入反转示例")}</span>
        </button>
      </div>

      <div className="p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            value={doiQuery}
            onChange={(e) => setDoiQuery(e.target.value)}
            placeholder={t("Nhập DOI hoặc tiêu đề bài gốc để kéo Abstract thật...", "Enter DOI or paper title to auto-fetch real abstract...", "输入 DOI 或论文标题自动拉取原文摘要...")}
            className="flex-1 min-w-[220px] px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-mono"
          />
          <button
            type="button"
            disabled={fetching || !doiQuery.trim()}
            onClick={handleFetchAbstract}
            className="px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            {fetching ? <Loader2 size={13} className="animate-spin" /> : <FileSearch size={13} />}
            <span>{t("Kéo Abstract thật (OpenAlex)", "Fetch Abstract (OpenAlex)", "拉取原文摘要")}</span>
          </button>
        </div>

        {fetchedMeta && (
          <div className="text-[11px] font-mono text-teal-700 dark:text-teal-300 bg-teal-50/60 dark:bg-teal-950/30 px-3 py-1.5 rounded-lg border border-teal-200/70 dark:border-teal-900">
            {fetchedMeta}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-200">
              {t("1. Câu văn có trích dẫn trong bài viết của bạn", "1. Your Cited Claim in Manuscript", "1. 正文中的引述句子")}
            </label>
            <textarea
              rows={4}
              value={claim}
              onChange={(e) => setClaim(e.target.value)}
              className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs leading-relaxed"
            />
          </div>
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-200">
              {t("2. Abstract / Đoạn trích từ bài báo gốc", "2. Source Abstract / Verbatim Excerpt", "2. 原文摘要 / 原始段落")}
            </label>
            <textarea
              rows={4}
              value={sourceText}
              onChange={(e) => setSourceText(e.target.value)}
              className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs leading-relaxed"
            />
          </div>
        </div>

        {result && (
          <div
            className={`p-4 rounded-xl border text-xs space-y-2 ${
              result.verdict === "faithful"
                ? "bg-emerald-50/70 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900"
                : result.verdict === "caution"
                  ? "bg-amber-50/70 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900"
                  : "bg-rose-50/80 dark:bg-rose-950/25 border-rose-200 dark:border-rose-900"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-bold text-sm">
                {result.verdict === "faithful" ? (
                  <CheckCircle2 size={16} className="text-emerald-600" />
                ) : result.verdict === "caution" ? (
                  <AlertTriangle size={16} className="text-amber-600" />
                ) : (
                  <ShieldAlert size={16} className="text-rose-600" />
                )}
                <span>
                  {t("Điểm trung thực nguồn:", "Faithfulness Score:", "论点忠实度评分：")}{" "}
                  <strong className="font-mono">{result.score}/100</strong>
                </span>
              </div>
              <span className="font-mono text-[11px]">
                {t("Độ phủ khái niệm:", "Concept Overlap:", "概念覆盖度：")} {result.conceptCoveragePct}%
              </span>
            </div>
            <p className="text-slate-800 dark:text-slate-100">
              {t(result.polarityDetailVi, result.polarityDetailEn, result.polarityDetailZh)}
            </p>
            {result.unmatchedNumbers.length > 0 && (
              <div className="text-rose-700 dark:text-rose-300 font-semibold">
                {t("Con số không thấy trong nguồn gốc:", "Numbers absent from source:", "原文未出现的数字：")}{" "}
                <span className="font-mono">{result.unmatchedNumbers.join(", ")}</span>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

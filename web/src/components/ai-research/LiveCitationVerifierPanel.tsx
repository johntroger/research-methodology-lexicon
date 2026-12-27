"use client";

import React, { useState } from "react";
import {
  ShieldCheck,
  AlertTriangle,
  XCircle,
  Loader2,
  ExternalLink,
  Download,
  SearchCheck,
} from "lucide-react";
import { tx, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import { downloadTextFile, makeReportFilename } from "@/lib/export-report";
import type { VerifiedReferenceItem } from "@/app/api/ai-research/verify-references/route";

interface LiveCitationVerifierPanelProps {
  languageMode: SupportedLanguage;
  onAuditComplete?: (summaryText: string) => void;
  onToast?: (msg: string) => void;
}

const SAMPLE_MIXED_REFS = `Kock, N., & Hadaya, P. (2018). Minimum sample size estimation in PLS-SEM: The inverse square root and gamma-exponential methods. Information Systems Journal, 28(1), 227-261. https://doi.org/10.1111/isj.12131
Bail, C. A. (2024). Can generative AI improve social science? Proceedings of the National Academy of Sciences, 121(21), e2314021121. https://doi.org/10.1073/pnas.2314021121
Smith, J. R., & Anderson, K. L. (2025). Quantum neural frameworks for Vietnamese consumer metaverse loyalty. Journal of Global AI Marketing, 19(4), 112-139. https://doi.org/10.1016/j.jgaim.2025.999999`;

export default function LiveCitationVerifierPanel({
  languageMode,
  onAuditComplete,
  onToast,
}: LiveCitationVerifierPanelProps) {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [summary, setSummary] = useState<{
    total: number;
    verified: number;
    mismatch: number;
    hallucinated: number;
  } | null>(null);
  const [results, setResults] = useState<VerifiedReferenceItem[]>([]);

  const t = (vi: string, en: string, zh: string) =>
    tx(languageMode, { vi, en, zh });

  const handleVerify = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/ai-research/verify-references", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: input }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || t("Không thể kiểm chứng danh sách trích dẫn.", "Verification failed.", "核验失败。"));
        return;
      }
      setSummary(data.summary);
      setResults(data.results || []);
      const s = data.summary;
      const sumText = `${s.verified}/${s.total} Verified · ${s.mismatch} Mismatch · ${s.hallucinated} Hallucinated`;
      onAuditComplete?.(sumText);
      onToast?.(
        t(
          `Đã đối chiếu ${s.total} trích dẫn trên Crossref & OpenAlex`,
          `Audited ${s.total} citations via Crossref & OpenAlex`,
          `已通过 Crossref 与 OpenAlex 核验 ${s.total} 条引文`
        )
      );
    } catch {
      setError(t("Lỗi kết nối mạng khi tra cứu Crossref/OpenAlex.", "Network error contacting Crossref/OpenAlex.", "连接 Crossref/OpenAlex 时发生网络错误。"));
    } finally {
      setLoading(false);
    }
  };

  const handleExportMd = () => {
    if (!results.length || !summary) return;
    const md = [
      "# Live Citation & AI Hallucination Audit Report",
      `- Verified: ${summary.verified} / ${summary.total}`,
      `- Metadata Mismatch: ${summary.mismatch}`,
      `- Likely Hallucinated: ${summary.hallucinated}`,
      "",
      ...results.map((r, i) =>
        [
          `## ${i + 1}. [${r.status.toUpperCase()}]`,
          `- **Input:** ${r.raw}`,
          r.matchedTitle ? `- **Matched Record (${r.source}):** ${r.matchedTitle} (${r.matchedYear ?? "n.d."}) — ${r.matchedJournal ?? ""}` : "",
          r.matchedDoiUrl ? `- **Verified DOI:** ${r.matchedDoiUrl}` : "",
          `- **Diagnosis:** ${t(r.reasonVi, r.reasonEn, r.reasonZh)}`,
          "",
        ]
          .filter(Boolean)
          .join("\n")
      ),
    ].join("\n");
    downloadTextFile(md, makeReportFilename("citation-audit", "crossref-openalex", "md"));
  };

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 border border-rose-200/90 dark:border-rose-900/60 shadow-sm overflow-hidden">
      <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-rose-50/90 via-white to-amber-50/70 dark:from-rose-950/30 dark:via-slate-900 dark:to-amber-950/20 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-rose-700 dark:text-rose-400">
            <SearchCheck size={13} />
            <span>
              {t(
                "KIỂM CHỨNG TRÍCH DẪN THẬT · CROSSREF + OPENALEX (MIỄN PHÍ 100%)",
                "LIVE CITATION & HALLUCINATION VERIFIER · CROSSREF + OPENALEX",
                "真实引文与 AI 幻觉在线核验 · CROSSREF + OPENALEX"
              )}
            </span>
          </div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5 flex flex-wrap items-center gap-2">
            <span>
              {t(
                "Đối chiếu danh mục tài liệu tham khảo để bắt trích dẫn ma do AI bịa đặt",
                "Verify reference lists live to catch AI-hallucinated or mismatched citations",
                "实时核查参考文献列表，拦截 AI 虚构引文与错配 DOI"
              )}
            </span>
            <GlossaryLink slug="ai-hallucination" label="AI Hallucination ↗" compact />
            <GlossaryLink slug="human-in-the-loop-ai" label="HITL ↗" compact />
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setInput(SAMPLE_MIXED_REFS)}
          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 hover:bg-rose-50 cursor-pointer shrink-0"
        >
          {t("Nạp 3 trích dẫn mẫu (2 thật + 1 giả)", "Load 3 Sample Citations (2 real + 1 fake)", "载入 3 条示例（2 真 + 1 假）")}
        </button>
      </div>

      <div className="p-5 sm:p-6 space-y-4">
        <textarea
          rows={5}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t(
            "Dán mỗi tài liệu tham khảo trên 1 dòng (tối đa 15 dòng/lần, có hoặc không có DOI)...",
            "Paste one reference per line (up to 15 citations per batch, with or without DOIs)...",
            "每行粘贴一条参考文献（单次最多 15 条，支持含或不含 DOI）..."
          )}
          className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm font-mono focus:outline-none focus:ring-2 focus:ring-rose-500"
        />

        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] text-slate-500">
            {t(
              "Tra cứu trực tiếp API Crossref & OpenAlex (250M+ bài báo) — không tốn AI API key.",
              "Queries Crossref & OpenAlex (250M+ works) directly — zero AI API key required.",
              "直接调用 Crossref 与 OpenAlex（2.5 亿+ 文献）开放接口，无需消耗 AI API Key。"
            )}
          </span>
          <div className="flex items-center gap-2">
            {results.length > 0 && (
              <button
                type="button"
                onClick={handleExportMd}
                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Download size={13} />
                <span>{t("Xuất báo cáo (.md)", "Export Report (.md)", "导出核验报告 (.md)")}</span>
              </button>
            )}
            <button
              type="button"
              disabled={loading || !input.trim()}
              onClick={handleVerify}
              className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              {loading ? <Loader2 size={14} className="animate-spin" /> : <SearchCheck size={14} />}
              <span>
                {loading
                  ? t("Đang đối chiếu Crossref & OpenAlex...", "Verifying via Crossref & OpenAlex...", "正在联机核验...")
                  : t("Kiểm chứng Trích dẫn Thật", "Verify Citations Live", "立即联机核验引文")}
              </span>
            </button>
          </div>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300">
            {error}
          </div>
        )}

        {summary && (
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
              <div className="text-[10px] font-mono uppercase font-bold text-emerald-700 dark:text-emerald-400">
                {t("Xác thực thật", "Verified", "真实核验")}
              </div>
              <div className="font-serif text-2xl font-bold text-emerald-800 dark:text-emerald-200">
                {summary.verified}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
              <div className="text-[10px] font-mono uppercase font-bold text-amber-700 dark:text-amber-400">
                {t("Lệch DOI / Năm", "Metadata Mismatch", "元数据错配")}
              </div>
              <div className="font-serif text-2xl font-bold text-amber-800 dark:text-amber-200">
                {summary.mismatch}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800">
              <div className="text-[10px] font-mono uppercase font-bold text-rose-700 dark:text-rose-400">
                {t("Nghi trích dẫn ma", "Likely Hallucinated", "疑似虚构引文")}
              </div>
              <div className="font-serif text-2xl font-bold text-rose-800 dark:text-rose-200">
                {summary.hallucinated}
              </div>
            </div>
          </div>
        )}

        {results.length > 0 && (
          <div className="space-y-2.5">
            {results.map((r, idx) => {
              const cls =
                r.status === "verified"
                  ? "bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/60"
                  : r.status === "mismatch"
                    ? "bg-amber-50/70 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900/60"
                    : "bg-rose-50/70 dark:bg-rose-950/25 border-rose-200 dark:border-rose-900/60";
              return (
                <div key={idx} className={`p-3.5 rounded-xl border text-xs space-y-1.5 ${cls}`}>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2 min-w-0">
                      {r.status === "verified" ? (
                        <ShieldCheck size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                      ) : r.status === "mismatch" ? (
                        <AlertTriangle size={16} className="text-amber-600 shrink-0 mt-0.5" />
                      ) : (
                        <XCircle size={16} className="text-rose-600 shrink-0 mt-0.5" />
                      )}
                      <div className="font-mono text-[11px] text-slate-800 dark:text-slate-100 break-words">
                        {r.raw}
                      </div>
                    </div>
                    {r.matchedDoiUrl && (
                      <a
                        href={r.matchedDoiUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[10px] font-bold text-blue-600 dark:text-blue-400 inline-flex items-center gap-1 shrink-0"
                      >
                        <span>DOI</span>
                        <ExternalLink size={10} />
                      </a>
                    )}
                  </div>
                  <div className="pl-6 text-[11px] text-slate-700 dark:text-slate-300">
                    <strong>{t("Chẩn đoán:", "Diagnosis:", "诊断结果：")}</strong>{" "}
                    {t(r.reasonVi, r.reasonEn, r.reasonZh)}
                  </div>
                  {r.matchedTitle && (
                    <div className="pl-6 text-[11px] text-slate-500 dark:text-slate-400">
                      <strong>{r.source.toUpperCase()}:</strong> {r.matchedTitle}
                      {r.matchedAuthors ? ` — ${r.matchedAuthors}` : ""}
                      {r.matchedYear ? ` (${r.matchedYear})` : ""}
                      {r.matchedJournal ? ` · ${r.matchedJournal}` : ""}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

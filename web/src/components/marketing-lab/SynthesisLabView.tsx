"use client";

import React, { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import {
  BarChart3,
  Download,
  Upload,
  Plus,
  Table2,
  Code2,
  ExternalLink,
  Trash2,
  Sparkles,
  ShieldCheck,
  Loader2,
  Users,
  Award,
  Network,
  Copy,
  Check,
  FileText,
} from "lucide-react";
import { tx, withLocalePrefix, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import {
  ParsedBibRecord,
  ScreeningDoc,
  SAMPLE_SCOPUS_WOS_RECORDS,
  deduplicateAndAuditRecords,
  parseBibOrCsvFile,
} from "@/lib/marketing-lab-algorithms";
import {
  parseWosPlainText,
  computeBibliometrics,
  buildBibliometrixRScript,
  buildCoOccurrenceNetworkSvg,
  buildAnnualProductionSvg,
  buildSynthesisReportMarkdown,
  MatrixSchemaId,
  EvidenceMatrixRow,
  getMatrixHeaders,
  buildMatrixCsv,
  buildMatrixMarkdown,
  buildMatrixLatex,
} from "@/lib/research-lab-algorithms";

interface SynthesisLabViewProps {
  languageMode: SupportedLanguage;
  incomingDocs: ScreeningDoc[] | null;
  onToast: (msg: string) => void;
}

interface VerifiedJournalMeta {
  status: "safe" | "warning" | "danger" | "unverified" | "not_found";
  badge: string;
}

function downloadText(content: string, filename: string, mime = "text/plain;charset=utf-8;") {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

const DEFAULT_RECORDS: ParsedBibRecord[] = deduplicateAndAuditRecords(
  SAMPLE_SCOPUS_WOS_RECORDS
).uniqueRecords;

export default function SynthesisLabView({
  languageMode,
  incomingDocs,
  onToast,
}: SynthesisLabViewProps) {
  const t = (vi: string, en: string, zh: string) =>
    tx(languageMode, { vi, en, zh });

  const [records, setRecords] = useState<ParsedBibRecord[]>(DEFAULT_RECORDS);
  const [schema, setSchema] = useState<MatrixSchemaId>("tccm");
  const [verifyingJournals, setVerifyingJournals] = useState(false);
  const [journalBadges, setJournalBadges] = useState<Record<string, VerifiedJournalMeta>>({});
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [matrixRows, setMatrixRows] = useState<EvidenceMatrixRow[]>(() =>
    DEFAULT_RECORDS.slice(0, 5).map((r, idx) => ({
      id: `row-${idx}-${r.id}`,
      study: `${(r.authors.split(";")[0] || "Author").trim()} (${r.year || "n.d."})`,
      year: r.year || "n.d.",
      col1: idx % 2 === 0 ? "S-O-R Theory" : "Signaling Theory",
      col2: idx % 2 === 0 ? "China / Live Commerce" : "Emerging Markets / Retail",
      col3: r.keywords.split(/[;,]/).slice(0, 2).join(", ") || "Trust, Purchase Intention",
      col4: idx % 2 === 0 ? "PLS-SEM (N = 412)" : "Survey / CB-SEM (N = 350)",
    }))
  );

  useEffect(() => {
    if (incomingDocs && incomingDocs.length > 0) {
      const converted: ParsedBibRecord[] = incomingDocs.map((d) => ({
        id: d.id,
        sourceFile: "screened_included.csv",
        title: d.title,
        authors: "Screened Corpus",
        year: d.year,
        journal: d.journal,
        doi: d.doi || "",
        abstract: d.abstract,
        keywords: d.keywords,
        references: "",
        citedBy: "0",
      }));
      setRecords(converted);
      setJournalBadges({});
      setMatrixRows(
        incomingDocs.slice(0, 12).map((d, idx) => ({
          id: `inc-${idx}-${d.id}`,
          study: d.title.slice(0, 42),
          year: d.year || "n.d.",
          col1: "",
          col2: "",
          col3: d.keywords.split(/[;,]/).slice(0, 2).join(", "),
          col4: "",
        }))
      );
    }
  }, [incomingDocs]);

  const biblio = useMemo(() => computeBibliometrics(records), [records]);
  const [h1, h2, h3, h4] = getMatrixHeaders(schema);

  const networkSvg = useMemo(
    () => buildCoOccurrenceNetworkSvg(biblio.topKeywords, biblio.coOccurrencePairs),
    [biblio.topKeywords, biblio.coOccurrencePairs]
  );

  const annualSvg = useMemo(
    () => buildAnnualProductionSvg(biblio.annualTrend),
    [biblio.annualTrend]
  );

  const allBradfordJournals = useMemo(
    () =>
      biblio.bradfordZones.flatMap((z) =>
        z.journals.map((j) => ({ ...j, zone: z.zone }))
      ),
    [biblio.bradfordZones]
  );

  const gapStats = useMemo(() => {
    const countCol = (getter: (r: EvidenceMatrixRow) => string) => {
      const map = new Map<string, number>();
      for (const row of matrixRows) {
        const val = getter(row).trim();
        if (!val) continue;
        map.set(val, (map.get(val) || 0) + 1);
      }
      return Array.from(map.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 6);
    };
    return {
      col1: countCol((r) => r.col1),
      col2: countCol((r) => r.col2),
      col4: countCol((r) => r.col4),
    };
  }, [matrixRows]);

  const synthesizedGapParagraph = useMemo(() => {
    const dom1 = gapStats.col1[0]?.[0] || "dominant theoretical lenses";
    const dom2 = gapStats.col2[0]?.[0] || "single-country settings";
    const dom4 = gapStats.col4[0]?.[0] || "cross-sectional surveys";
    return t(
      `Tổng hợp theo khung ${schema.toUpperCase()} trên ${matrixRows.length} nghiên cứu cho thấy y văn hiện tại tập trung dày đặc vào "${dom1}" (${h1}), bối cảnh "${dom2}" (${h2}) và phương pháp "${dom4}" (${h4}). Các khoảng trống nghiên cứu ưu tiên cho tương lai bao gồm: (1) tích hợp đa lý thuyết thay thế cho "${dom1}", (2) mở rộng kiểm chứng xuyên văn hóa ngoài "${dom2}", và (3) áp dụng thiết kế theo chiều dọc / bán thực nghiệm (DID, thực nghiệm trường) để khắc phục hạn chế nhân quả của "${dom4}".`,
      `Synthesis of ${matrixRows.length} coded studies under the ${schema.toUpperCase()} matrix reveals heavy concentration in "${dom1}" (${h1}), "${dom2}" (${h2}), and "${dom4}" (${h4}). Priority future research avenues include: (1) advancing competing theoretical mechanisms beyond "${dom1}", (2) conducting cross-market replication beyond "${dom2}", and (3) adopting longitudinal or quasi-experimental designs (DID, field experiments) to overcome endogeneity limits of "${dom4}".`,
      `基于 ${schema.toUpperCase()} 矩阵对 ${matrixRows.length} 篇文献的编码汇总显示，现有研究高度集中于“${dom1}”（${h1}）、“${dom2}”（${h2}）及“${dom4}”（${h4}）。未来优先研究议程包括：（1）突破“${dom1}”引入竞争性理论机制；（2）在“${dom2}”之外开展跨市场/跨文化验证；（3）采用纵向面板或准自然实验（DID、田野实验）以克服“${dom4}”的因果识别局限。`
    );
  }, [gapStats, schema, matrixRows.length, h1, h2, h4, languageMode]);

  const handleVerifyJournals = async () => {
    const names = allBradfordJournals
      .map((j) => j.journal)
      .filter((name) => name && name !== "Unknown Journal")
      .slice(0, 20);
    if (names.length === 0) {
      onToast(t("Không có tên tạp chí hợp lệ để đối chiếu", "No journal titles to verify", "无有效期刊名可校验"));
      return;
    }
    setVerifyingJournals(true);
    try {
      const res = await fetch("/api/journals/batch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: names }),
      });
      const data = await res.json();
      if (!res.ok || !Array.isArray(data?.rows)) {
        onToast(data?.error || "Journal verification failed");
      } else {
        const next: Record<string, VerifiedJournalMeta> = {};
        for (const row of data.rows) {
          const item = row.item;
          const parts: string[] = [];
          if (item?.scopusQuartile) parts.push(`Scopus ${item.scopusQuartile}`);
          if (item?.abdcRank) parts.push(`ABDC ${item.abdcRank}`);
          if (item?.absRank) parts.push(`ABS ${item.absRank}`);
          if (item?.wosIndex) parts.push(String(item.wosIndex));
          const badge =
            row.status === "danger"
              ? "DELISTED / RISK"
              : row.status === "warning"
                ? "WARNING"
                : parts.length > 0
                  ? parts.slice(0, 2).join(" · ")
                  : row.status === "safe"
                    ? "Verified"
                    : "Unlisted";
          next[String(row.input).toLowerCase()] = { status: row.status, badge };
        }
        setJournalBadges(next);
        onToast(
          t(
            `Đã đối chiếu ${data.rows.length} tạp chí với kho xếp hạng /tap-chi!`,
            `Verified ${data.rows.length} journals against /tap-chi rankings!`,
            `已完成 ${data.rows.length} 本期刊的评级核验！`
          )
        );
      }
    } catch {
      onToast(t("Lỗi kết nối API /tap-chi", "Failed to reach /api/journals/batch", "连接期刊核验接口失败"));
    } finally {
      setVerifyingJournals(false);
    }
  };

  const handleUploadCorpus = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const loaded: ParsedBibRecord[] = [];
    for (const file of Array.from(files)) {
      const text = await file.text();
      const lower = file.name.toLowerCase();
      const parsed =
        lower.endsWith(".txt") || lower.endsWith(".ciw")
          ? parseWosPlainText(text)
          : parseBibOrCsvFile(file.name, text);
      loaded.push(...parsed);
    }
    if (loaded.length === 0) {
      onToast(t("Không đọc được bản ghi hợp lệ", "No valid records parsed", "未解析到有效记录"));
      return;
    }
    const clean = deduplicateAndAuditRecords(loaded).uniqueRecords;
    setRecords(clean);
    setJournalBadges({});
    onToast(
      t(
        `Đã nạp ${clean.length} bài vào Bảng Trắc lượng Thư mục tức thì!`,
        `Loaded ${clean.length} unique records into Instant Bibliometrics!`,
        `已将 ${clean.length} 篇去重文献导入即时文献计量看板！`
      )
    );
  };

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      onToast(t("Đã sao chép!", "Copied!", "已复制！"));
      setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      onToast(t("Không thể sao chép", "Copy failed", "复制失败"));
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <div className="space-y-6">
      {/* Section 1: Instant Bibliometrics Dashboard */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-indigo-200/90 dark:border-indigo-900/60 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-indigo-50/90 via-white to-cyan-50/60 dark:from-indigo-950/35 dark:via-slate-900 dark:to-cyan-950/25 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-indigo-700 dark:text-indigo-400">
              <BarChart3 size={13} />
              <span>
                {t(
                  "Mini-Biblioshiny Trực tiếp trên Trình duyệt · Xuất SVG Vector · Khớp /tap-chi",
                  "Browser Bibliometrics Studio · Vector SVG Plots · Live /tap-chi Verification",
                  "浏览器端文献计量看板 · 矢量 SVG 导出 · 期刊评级实时核验"
                )}
              </span>
            </div>
            <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white mt-0.5 flex flex-wrap items-center gap-2">
              <span>
                {t(
                  "05. Synthesis Lab · Bradford, Lotka, Mạng Co-word SVG & Ma trận TCCM",
                  "05. Synthesis Lab · Bradford, Lotka, Co-Word SVG & TCCM Matrix",
                  "05. 证据合成实验室 · 布拉德福、洛特卡、共词网络与 TCCM 矩阵"
                )}
              </span>
              <GlossaryLink slug="bibliometric-analysis" label="Bibliometrics ↗" compact />
              <GlossaryLink slug="co-word-analysis" label="Co-Word ↗" compact />
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer">
              <Upload size={13} />
              <span>{t("Nạp CSV/Bib/TXT", "Upload CSV/Bib/TXT", "上传文献")}</span>
              <input
                type="file"
                multiple
                accept=".csv,.bib,.ris,.txt,.ciw"
                className="hidden"
                onChange={(e) => handleUploadCorpus(e.target.files)}
              />
            </label>
            <button
              type="button"
              onClick={() => {
                downloadText(buildBibliometrixRScript(), "bibliometrix_analysis.R");
                onToast(t("Đã tải script R (bibliometrix)!", "Downloaded R bibliometrix script!", "已下载 R bibliometrix 脚本！"));
              }}
              className="px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <Code2 size={13} />
              <span>R Script</span>
            </button>
            <button
              type="button"
              onClick={() => {
                const md = buildSynthesisReportMarkdown(
                  biblio,
                  schema,
                  matrixRows,
                  synthesizedGapParagraph
                );
                downloadText(md, "Synthesis_Bibliometrics_Report.md", "text/markdown;charset=utf-8;");
                onToast(t("Đã xuất Báo cáo Tổng hợp trọn gói (.md)!", "Exported full Synthesis Report (.md)!", "已导出完整合成分析报告（.md）！"));
              }}
              className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <FileText size={13} />
              <span>{t("Báo cáo (.md)", "Full Report (.md)", "完整报告 (.md)")}</span>
            </button>
          </div>
        </div>

        <div className="p-5 space-y-5">
          {/* KPI Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
                {biblio.totalPapers}
              </div>
              <div className="text-[11px] font-semibold text-slate-500">
                {t("Tổng số bài", "Total Articles", "文献总数")}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900">
              <div className="font-serif text-2xl font-bold text-indigo-700 dark:text-indigo-300">
                {biblio.totalCitations}
              </div>
              <div className="text-[11px] font-semibold text-indigo-800 dark:text-indigo-200">
                {t("Tổng trích dẫn", "Total Citations", "总被引频次")}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-teal-50 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-900">
              <div className="font-serif text-2xl font-bold text-teal-700 dark:text-teal-300">
                {biblio.avgCitations}
              </div>
              <div className="text-[11px] font-semibold text-teal-800 dark:text-teal-200">
                {t("TB trích dẫn/bài", "Avg Cites / Paper", "篇均被引")}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900">
              <div className="font-serif text-2xl font-bold text-emerald-700 dark:text-emerald-300">
                {biblio.cagrPercent !== null ? `${biblio.cagrPercent}%` : biblio.yearSpan}
              </div>
              <div className="text-[11px] font-semibold text-emerald-800 dark:text-emerald-200">
                {biblio.cagrPercent !== null
                  ? `CAGR (${biblio.yearSpan})`
                  : t("Giai đoạn", "Time Span", "时间跨度")}
              </div>
            </div>
          </div>

          {/* Row 1: Annual Production SVG + Keyword Co-Occurrence Network SVG */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-6 rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                  {t("Biểu đồ Sản lượng theo Năm (Vector SVG)", "Annual Scientific Production (SVG)", "年度发文量趋势图（SVG）")}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    downloadText(annualSvg, "annual_scientific_production.svg", "image/svg+xml;charset=utf-8;");
                    onToast(t("Đã tải biểu đồ năm SVG!", "Downloaded Annual Production SVG!", "已下载年度趋势 SVG！"));
                  }}
                  className="px-2 py-1 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Download size={11} /> SVG
                </button>
              </div>
              <div
                className="rounded-lg bg-white p-2 border border-slate-200 dark:border-slate-700 overflow-x-auto"
                dangerouslySetInnerHTML={{ __html: annualSvg }}
              />
            </div>

            <div className="lg:col-span-6 rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5">
                  <Network size={13} className="text-cyan-600" />
                  {t("Mạng lưới Đồng xuất hiện Từ khóa (Mini-VOSviewer SVG)", "Keyword Co-Occurrence Network (SVG)", "关键词共现网络图（SVG）")}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    downloadText(networkSvg, "keyword_cooccurrence_network.svg", "image/svg+xml;charset=utf-8;");
                    onToast(t("Đã tải đồ thị Co-occurrence SVG!", "Downloaded Co-Occurrence Network SVG!", "已下载共词网络 SVG！"));
                  }}
                  className="px-2 py-1 rounded-md bg-cyan-50 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Download size={11} /> SVG
                </button>
              </div>
              <div
                className="rounded-lg bg-white p-2 border border-slate-200 dark:border-slate-700 overflow-x-auto"
                dangerouslySetInnerHTML={{ __html: networkSvg }}
              />
            </div>
          </div>

          {/* Row 2: Bradford Core Journals + Live /tap-chi Matching & Lotka Top Authors */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                  {t("Phân vùng Tạp chí (Bradford's Law) & Khớp Xếp hạng /tap-chi", "Bradford's Law Core Journals + Live Tier Check", "布拉德福核心期刊与期刊评级核验")}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={verifyingJournals}
                    onClick={handleVerifyJournals}
                    className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    {verifyingJournals ? <Loader2 size={11} className="animate-spin" /> : <ShieldCheck size={11} />}
                    {t("Khớp Q1 / ABDC / ABS", "Verify Q1 / ABDC / ABS", "核验 Q1 / ABDC")}
                  </button>
                  <Link
                    href={withLocalePrefix("/tap-chi", languageMode)}
                    target="_blank"
                    className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1"
                  >
                    /tap-chi <ExternalLink size={10} />
                  </Link>
                </div>
              </div>
              <div className="space-y-1.5 max-h-56 overflow-y-auto text-xs">
                {allBradfordJournals.slice(0, 15).map((j) => {
                  const badgeInfo = journalBadges[j.journal.toLowerCase()];
                  return (
                    <div
                      key={j.journal}
                      className="flex flex-wrap items-center justify-between gap-2 p-2 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
                    >
                      <div className="flex items-center gap-2 min-w-0 flex-1">
                        <span
                          className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold shrink-0 ${
                            j.zone === 1
                              ? "bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300"
                              : "bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                          }`}
                        >
                          Z{j.zone}
                        </span>
                        <span className="font-semibold text-slate-800 dark:text-slate-200 truncate">
                          {j.journal}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {badgeInfo && (
                          <span
                            className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold ${
                              badgeInfo.status === "danger"
                                ? "bg-rose-600 text-white"
                                : badgeInfo.status === "warning"
                                  ? "bg-amber-500 text-white"
                                  : badgeInfo.status === "safe"
                                    ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300"
                                    : "bg-slate-200 dark:bg-slate-800 text-slate-600"
                            }`}
                          >
                            {badgeInfo.badge}
                          </span>
                        )}
                        <span className="font-mono text-[11px] text-indigo-700 dark:text-indigo-300">
                          {j.count} {t("bài", "docs", "篇")} · {j.citations} cites
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Lotka's Law Top Authors */}
            <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-2.5">
              <div className="text-xs font-bold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5">
                <Users size={13} className="text-purple-600" />
                <span>{t("Tác giả Năng suất cao (Lotka's Law)", "Most Productive Authors (Lotka's Law)", "高产作者榜（洛特卡定律）")}</span>
              </div>
              <div className="space-y-1.5 max-h-56 overflow-y-auto text-xs">
                {biblio.topAuthors.length === 0 ? (
                  <span className="text-slate-400">—</span>
                ) : (
                  biblio.topAuthors.map((a, idx) => (
                    <div
                      key={a.author}
                      className="flex items-center justify-between gap-2 p-2 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
                    >
                      <span className="truncate font-medium text-slate-800 dark:text-slate-200">
                        <strong className="font-mono text-slate-400 mr-1.5">#{idx + 1}</strong>
                        {a.author}
                      </span>
                      <span className="font-mono text-[11px] font-bold text-purple-700 dark:text-purple-300 shrink-0">
                        {a.count} {t("bài", "papers", "篇")}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Row 3: Top Cited Landmark Papers */}
          {biblio.topCited.length > 0 && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-2.5">
              <div className="text-xs font-bold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5">
                <Award size={14} className="text-amber-600" />
                <span>
                  {t(
                    "Các Công trình Nền tảng Trích dẫn Cao nhất (Landmark Papers)",
                    "Top Cited Landmark Papers (Total & Citations/Year)",
                    "高被引奠基性文献（总被引与年均被引）"
                  )}
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-300 font-bold">
                    <tr>
                      <th className="p-2">{t("Tiêu đề", "Title", "文献标题")}</th>
                      <th className="p-2 w-16">{t("Năm", "Year", "年份")}</th>
                      <th className="p-2 w-40">{t("Tạp chí", "Journal", "期刊")}</th>
                      <th className="p-2 w-20 text-right">{t("Trích dẫn", "Cites", "被引")}</th>
                      <th className="p-2 w-20 text-right">Cites/yr</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {biblio.topCited.map((p, idx) => {
                      const yr = Number(p.year);
                      const age = Number.isFinite(yr) && yr > 1950 ? Math.max(1, currentYear - yr + 1) : 1;
                      const cpy = (p.citedBy / age).toFixed(1);
                      return (
                        <tr key={idx}>
                          <td className="p-2 font-medium text-slate-900 dark:text-white">
                            {p.doi ? (
                              <a
                                href={p.doi.startsWith("http") ? p.doi : `https://doi.org/${p.doi}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-indigo-600 hover:underline"
                              >
                                {p.title}
                              </a>
                            ) : (
                              p.title
                            )}
                          </td>
                          <td className="p-2 font-mono text-slate-500">{p.year}</td>
                          <td className="p-2 text-slate-600 dark:text-slate-300 truncate max-w-[160px]">{p.journal}</td>
                          <td className="p-2 font-mono font-bold text-right text-amber-700 dark:text-amber-400">{p.citedBy}</td>
                          <td className="p-2 font-mono text-right text-slate-500">{cpy}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Section 2: Evidence Extraction Matrix (TCCM / ADO / PICO) + Auto Gap Synthesis */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-purple-200/90 dark:border-purple-900/60 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-purple-50/80 via-white to-amber-50/50 dark:from-purple-950/35 dark:via-slate-900 dark:to-amber-950/20 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-purple-700 dark:text-purple-400">
              <Table2 size={13} />
              <span>
                {t(
                  "Ma trận Trích xuất Bằng chứng & Tự sinh Research Gap Agenda",
                  "Structured Evidence Extraction Matrix & Auto Gap Agenda",
                  "结构化证据提取矩阵与研究空白议程自动生成"
                )}
              </span>
            </div>
            <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white mt-0.5 flex flex-wrap items-center gap-2">
              <span>
                {t("Bảng Tổng hợp Chuẩn Q1 (TCCM / ADO / PICO)", "Q1 Evidence Matrix (TCCM / ADO / PICO)", "Q1 证据合成矩阵（TCCM / ADO / PICO）")}
              </span>
              <GlossaryLink slug="tccm-framework" label="TCCM ↗" compact />
              <GlossaryLink slug="ado-framework" label="ADO ↗" compact />
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-lg bg-slate-100 dark:bg-slate-800 p-0.5 text-xs font-bold">
              {(["tccm", "ado", "pico"] as const).map((sc) => (
                <button
                  key={sc}
                  type="button"
                  onClick={() => setSchema(sc)}
                  className={`px-2.5 py-1 rounded-md uppercase cursor-pointer ${
                    schema === sc
                      ? "bg-white dark:bg-purple-600 text-purple-700 dark:text-white shadow-2xs"
                      : "text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {sc}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                downloadText(buildMatrixCsv(schema, matrixRows), `evidence_matrix_${schema}.csv`, "text/csv;charset=utf-8;");
                onToast(t("Đã xuất CSV Ma trận!", "Exported Matrix CSV!", "已导出矩阵 CSV！"));
              }}
              className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <Download size={12} /> CSV
            </button>
            <button
              type="button"
              onClick={() => {
                downloadText(buildMatrixMarkdown(schema, matrixRows), `evidence_matrix_${schema}.md`);
                onToast(t("Đã xuất Markdown Table!", "Exported Markdown Table!", "已导出 Markdown 表格！"));
              }}
              className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <Download size={12} /> MD
            </button>
            <button
              type="button"
              onClick={() => {
                downloadText(buildMatrixLatex(schema, matrixRows), `evidence_matrix_${schema}.tex`);
                onToast(t("Đã xuất bảng LaTeX booktabs!", "Exported LaTeX booktabs table!", "已导出 LaTeX 表格！"));
              }}
              className="px-2.5 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <Download size={12} /> LaTeX
            </button>
          </div>
        </div>

        <div className="p-5 space-y-4">
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-100 dark:bg-slate-950 text-slate-700 dark:text-slate-300 font-bold">
                <tr>
                  <th className="p-2.5 min-w-[160px]">{t("Nghiên cứu", "Study", "文献")}</th>
                  <th className="p-2.5 w-20">{t("Năm", "Year", "年份")}</th>
                  <th className="p-2.5 min-w-[150px]">{h1}</th>
                  <th className="p-2.5 min-w-[150px]">{h2}</th>
                  <th className="p-2.5 min-w-[160px]">{h3}</th>
                  <th className="p-2.5 min-w-[160px]">{h4}</th>
                  <th className="p-2.5 w-10"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {matrixRows.map((row, idx) => (
                  <tr key={row.id} className="bg-white dark:bg-slate-900">
                    {(["study", "year", "col1", "col2", "col3", "col4"] as const).map((field) => (
                      <td key={field} className="p-1.5">
                        <input
                          type="text"
                          value={row[field]}
                          onChange={(e) => {
                            const next = [...matrixRows];
                            next[idx] = { ...next[idx], [field]: e.target.value };
                            setMatrixRows(next);
                          }}
                          className="w-full px-2 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950 text-xs text-slate-900 dark:text-white"
                        />
                      </td>
                    ))}
                    <td className="p-1.5 text-center">
                      <button
                        type="button"
                        onClick={() => setMatrixRows((prev) => prev.filter((r) => r.id !== row.id))}
                        className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                        aria-label="Remove row"
                      >
                        <Trash2 size={13} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <button
            type="button"
            onClick={() =>
              setMatrixRows((prev) => [
                ...prev,
                {
                  id: `row-${Date.now()}`,
                  study: "Author (2025)",
                  year: "2025",
                  col1: "",
                  col2: "",
                  col3: "",
                  col4: "",
                },
              ])
            }
            className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
          >
            <Plus size={13} />
            {t("Thêm dòng nghiên cứu", "Add Study Row", "新增文献行")}
          </button>

          {/* Auto-Synthesized Research Gap & Future Agenda Box */}
          <div className="rounded-xl border border-purple-200 dark:border-purple-900 bg-purple-50/50 dark:bg-purple-950/25 p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-purple-900 dark:text-purple-200 inline-flex items-center gap-1.5">
                <Sparkles size={14} className="text-purple-600" />
                {t(
                  "Bản nháp Tổng hợp Research Gap & Future Research Agenda (tự động từ Ma trận)",
                  "Auto-Synthesized Research Gaps & Future Research Agenda Draft",
                  "基于矩阵自动生成的研究空白与未来议程草稿"
                )}
              </span>
              <button
                type="button"
                onClick={() => handleCopy("gap-draft", synthesizedGapParagraph)}
                className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-purple-200 dark:border-purple-800 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                {copiedKey === "gap-draft" ? <Check size={11} className="text-emerald-600" /> : <Copy size={11} />}
                {t("Chép đoạn văn", "Copy Draft", "复制草稿")}
              </button>
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              {synthesizedGapParagraph}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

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
        .slice(0, 5);
    };
    return {
      col1: countCol((r) => r.col1),
      col4: countCol((r) => r.col4),
    };
  }, [matrixRows]);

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
    onToast(
      t(
        `Đã nạp ${clean.length} bài vào Bảng Trắc lượng Thư mục tức thì!`,
        `Loaded ${clean.length} unique records into Instant Bibliometrics!`,
        `已将 ${clean.length} 篇去重文献导入即时文献计量看板！`
      )
    );
  };

  const maxYearCount = Math.max(1, ...biblio.annualTrend.map((y) => y.count));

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
                  "Trắc lượng Thư mục Tức thì trên Trình duyệt · 100% Cục bộ",
                  "Instant Browser Bibliometrics · Zero R/Python Setup",
                  "浏览器端即时文献计量看板 · 无需安装 R/Python"
                )}
              </span>
            </div>
            <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white mt-0.5 flex flex-wrap items-center gap-2">
              <span>
                {t(
                  "05. Synthesis Lab · Phân tích Bradford, Lotka, Co-word & Khớp Tạp chí",
                  "05. Synthesis Lab · Bradford, Lotka, Co-Word & Journal Tier Check",
                  "05. 证据合成实验室 · 布拉德福、洛特卡、共词网络与期刊匹配"
                )}
              </span>
              <GlossaryLink slug="bibliometric-analysis" label="Bibliometrics ↗" compact />
              <GlossaryLink slug="co-word-analysis" label="Co-Word ↗" compact />
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer">
              <Upload size={13} />
              <span>{t("Nạp CSV/Bib/WoS TXT", "Upload CSV/Bib/TXT", "上传 CSV/Bib/TXT")}</span>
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
              <span>{t("Tải R Script", "Download R Script", "下载 R 脚本")}</span>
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

          {/* Annual Trend + Bradford Core Journals */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-6 rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-3">
              <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
                {t("Sản lượng khoa học theo năm", "Annual Scientific Production", "年度发文趋势")}
              </div>
              <div className="flex items-end gap-2 h-40 pt-4">
                {biblio.annualTrend.map((pt) => (
                  <div key={pt.year} className="flex-1 flex flex-col items-center gap-1">
                    <span className="text-[10px] font-mono font-bold text-indigo-600 dark:text-indigo-400">
                      {pt.count}
                    </span>
                    <div
                      className="w-full max-w-[36px] rounded-t-md bg-gradient-to-t from-indigo-600 to-cyan-500 transition-all"
                      style={{ height: `${Math.max(12, Math.round((pt.count / maxYearCount) * 110))}px` }}
                    />
                    <span className="text-[10px] font-mono text-slate-500">{pt.year}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                  {t("Tạp chí lõi (Bradford's Law — Zone 1)", "Core Journals (Bradford's Law — Zone 1)", "核心期刊（布拉德福第一区）")}
                </span>
                <Link
                  href={withLocalePrefix("/tap-chi", languageMode)}
                  target="_blank"
                  className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1"
                >
                  {t("Tra cứu Q1/ABDC/ABS tại /tap-chi", "Check Q1/ABDC/ABS on /tap-chi", "前往 /tap-chi 查期刊评级")}
                  <ExternalLink size={11} />
                </Link>
              </div>
              <div className="space-y-1.5 max-h-44 overflow-y-auto text-xs">
                {biblio.bradfordZones[0]?.journals.map((j) => (
                  <div
                    key={j.journal}
                    className="flex items-center justify-between gap-2 p-2 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
                  >
                    <span className="font-semibold text-slate-800 dark:text-slate-200 truncate">
                      {j.journal}
                    </span>
                    <span className="font-mono text-[11px] text-indigo-700 dark:text-indigo-300 shrink-0">
                      {j.count} {t("bài", "docs", "篇")} · {j.citations} cites
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Keywords & Co-occurrence Pairs */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-2">
              <div className="font-bold text-slate-700 dark:text-slate-200">
                {t("Từ khóa nổi bật (Top Author Keywords)", "Top Author Keywords", "高频作者关键词")}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {biblio.topKeywords.map((kw) => (
                  <span
                    key={kw.keyword}
                    className="px-2.5 py-1 rounded-lg bg-purple-50 dark:bg-purple-950/40 text-purple-800 dark:text-purple-200 border border-purple-200 dark:border-purple-900 font-mono text-[11px]"
                  >
                    {kw.keyword} ({kw.count})
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-2">
              <div className="font-bold text-slate-700 dark:text-slate-200">
                {t("Cặp Đồng xuất hiện (Co-occurrence Links)", "Top Co-Occurrence Pairs", "高频共词对")}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {biblio.coOccurrencePairs.length === 0 ? (
                  <span className="text-slate-400">—</span>
                ) : (
                  biblio.coOccurrencePairs.map((p) => (
                    <span
                      key={`${p.a}-${p.b}`}
                      className="px-2.5 py-1 rounded-lg bg-cyan-50 dark:bg-cyan-950/40 text-cyan-800 dark:text-cyan-200 border border-cyan-200 dark:border-cyan-900 font-mono text-[11px]"
                    >
                      {p.a} ↔ {p.b} ({p.weight})
                    </span>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Evidence Extraction Matrix (TCCM / ADO / PICO) */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-purple-200/90 dark:border-purple-900/60 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-purple-50/80 via-white to-amber-50/50 dark:from-purple-950/35 dark:via-slate-900 dark:to-amber-950/20 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-purple-700 dark:text-purple-400">
              <Table2 size={13} />
              <span>
                {t(
                  "Ma trận Trích xuất Bằng chứng & Phát hiện Research Gap",
                  "Structured Evidence Extraction Matrix & Gap Finder",
                  "结构化证据提取矩阵与研究空白发现"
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
                        onClick={() =>
                          setMatrixRows((prev) => prev.filter((r) => r.id !== row.id))
                        }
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

          <div className="flex flex-wrap items-center justify-between gap-3">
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

            <div className="text-xs text-slate-600 dark:text-slate-400 inline-flex items-center gap-2 flex-wrap">
              <Sparkles size={13} className="text-purple-500" />
              <strong>{t("Tần suất nổi bật:", "Dominant Patterns:", "高频分布：")}</strong>
              {gapStats.col1.map(([k, v]) => (
                <span key={k} className="px-2 py-0.5 rounded bg-purple-50 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300 font-mono text-[11px]">
                  {k}: {v}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

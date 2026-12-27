"use client";

import React, { useMemo, useState } from "react";
import {
  Upload,
  Download,
  Sparkles,
  CheckCircle2,
  Trash2,
  ArrowRight,
  FileSpreadsheet,
  Tags,
  ShieldAlert,
  Loader2,
} from "lucide-react";
import { tx, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import PrismaDiagramStudio from "@/components/marketing-lab/PrismaDiagramStudio";
import {
  ParsedBibRecord,
  ScreeningDoc,
  SAMPLE_SCOPUS_WOS_RECORDS,
  parseBibOrCsvFile,
  deduplicateAndAuditRecords,
  buildCleanCsv,
  buildVosviewerThesaurusTxt,
} from "@/lib/marketing-lab-algorithms";
import {
  parseWosPlainText,
  buildCleanBibtex,
  buildCleanRis,
} from "@/lib/research-lab-algorithms";

interface DataCleaningPrismaViewProps {
  languageMode: SupportedLanguage;
  onPrismaUpdated?: (stats: { identified: number; duplicates: number }) => void;
  onSendToScreening?: (docs: ScreeningDoc[]) => void;
  onToast: (msg: string) => void;
}

function downloadBlob(content: string, filename: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function DataCleaningPrismaView({
  languageMode,
  onPrismaUpdated,
  onSendToScreening,
  onToast,
}: DataCleaningPrismaViewProps) {
  const t = (vi: string, en: string, zh: string) =>
    tx(languageMode, { vi, en, zh });
  const [records, setRecords] = useState<ParsedBibRecord[]>([]);
  const [retractionLoading, setRetractionLoading] = useState(false);
  const [retractedDois, setRetractedDois] = useState<Record<string, boolean>>({});

  const audit = useMemo(() => {
    if (records.length === 0) return null;
    return deduplicateAndAuditRecords(records);
  }, [records]);

  const retractedCount = useMemo(() => {
    if (!audit) return 0;
    return audit.uniqueRecords.filter(
      (r) => r.doi && retractedDois[r.doi.toLowerCase().trim()]
    ).length;
  }, [audit, retractedDois]);

  const handleRetractionCheck = async () => {
    if (!audit) return;
    const dois = audit.uniqueRecords
      .map((r) => r.doi?.trim())
      .filter((d): d is string => Boolean(d && d.startsWith("10.")));
    if (dois.length === 0) {
      onToast(
        t(
          "Tập dữ liệu không có DOI hợp lệ để kiểm tra Retraction",
          "No valid DOIs found for retraction audit",
          "当前数据集中没有可供核查的有效 DOI"
        )
      );
      return;
    }
    setRetractionLoading(true);
    try {
      const res = await fetch("/api/research-lab/retraction-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dois }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        onToast(json.error || "Retraction check failed");
      } else {
        const nextFlags: Record<string, boolean> = {};
        for (const [doi, info] of Object.entries(json.flags || {})) {
          if ((info as { isRetracted?: boolean })?.isRetracted) {
            nextFlags[doi.toLowerCase()] = true;
          }
        }
        setRetractedDois(nextFlags);
        onToast(
          t(
            `Đã kiểm tra ${json.checkedCount} DOI trên OpenAlex · Phát hiện ${json.retractedCount} bài bị rút`,
            `Audited ${json.checkedCount} DOIs on OpenAlex · ${json.retractedCount} retracted`,
            `已核查 ${json.checkedCount} 个 DOI · 发现 ${json.retractedCount} 篇撤稿文献`
          )
        );
      }
    } catch {
      onToast(t("Lỗi kết nối OpenAlex", "OpenAlex connection error", "连接 OpenAlex 失败"));
    } finally {
      setRetractionLoading(false);
    }
  };

  const handleFileUpload = async (files: FileList | null) => {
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
      onToast(
        t(
          "Không đọc được bản ghi hợp lệ. Hãy dùng file CSV Scopus/WoS, .bib hoặc .ris.",
          "No valid records parsed. Use Scopus/WoS CSV, BibTeX (.bib), or RIS (.ris).",
          "未解析到有效记录。请上传 Scopus/WoS CSV、BibTeX（.bib）或 RIS（.ris）文件。"
        )
      );
      return;
    }
    const combined = [...records, ...loaded];
    setRecords(combined);
    const res = deduplicateAndAuditRecords(combined);
    onPrismaUpdated?.({
      identified: res.identifiedTotal,
      duplicates: res.duplicatesRemoved,
    });
    onToast(
      t(
        `Đã nạp ${loaded.length} bản ghi (phát hiện ${res.duplicatesRemoved} bài trùng)`,
        `Loaded ${loaded.length} records (${res.duplicatesRemoved} duplicates detected)`,
        `已导入 ${loaded.length} 条记录（检测到 ${res.duplicatesRemoved} 条重复）`
      )
    );
  };

  const loadDemoDataset = () => {
    setRecords(SAMPLE_SCOPUS_WOS_RECORDS);
    const res = deduplicateAndAuditRecords(SAMPLE_SCOPUS_WOS_RECORDS);
    onPrismaUpdated?.({
      identified: res.identifiedTotal,
      duplicates: res.duplicatesRemoved,
    });
    onToast(
      t(
        "Đã nạp bộ dữ liệu mẫu Scopus + WoS (10 dòng, có 2 bài trùng)",
        "Loaded realistic Scopus + WoS sample (10 rows, 2 duplicates)",
        "已加载 Scopus + WoS 示例数据集（10 条记录，含 2 条重复）"
      )
    );
  };

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 border border-teal-200/90 dark:border-teal-900/60 shadow-sm overflow-hidden mb-6">
      <div className="p-5 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-[#e6f5f4] via-white to-blue-50/70 dark:from-teal-950/35 dark:via-slate-900 dark:to-blue-950/25 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-[#087f79] dark:text-teal-400">
            <Sparkles size={13} />
            <span>
              {t(
                "Xử lý 100% trên Trình duyệt · Không gửi file lên máy chủ",
                "Client-Side Engine · Zero Server Upload · 100% Private",
                "100% 浏览器本地处理 · 无需上传服务器 · 隐私安全"
              )}
            </span>
          </div>
          <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white mt-0.5 flex flex-wrap items-center gap-2">
            <span>
              {t(
                "Xưởng Khử trùng lặp Scopus/WoS, Kiểm toán Metadata & Sinh Thesaurus VOSviewer",
                "Real Scopus / WoS Deduplication, Metadata Audit & VOSviewer Thesaurus",
                "Scopus / WoS 文献去重、元数据审计与 VOSviewer 同义词表生成"
              )}
            </span>
            <GlossaryLink slug="bibliographic-deduplication" label="Deduplication ↗" compact />
            <GlossaryLink slug="vosviewer-software" label="VOSviewer ↗" compact />
            <GlossaryLink slug="prisma-flow-diagram" label="PRISMA 2020 ↗" compact />
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={loadDemoDataset}
            className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#087f79] hover:bg-teal-700 text-white cursor-pointer"
          >
            {t("Thử bộ mẫu Scopus + WoS", "Load Demo Scopus + WoS", "加载 Scopus + WoS 示例")}
          </button>
          {records.length > 0 && (
            <button
              type="button"
              onClick={() => setRecords([])}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 inline-flex items-center gap-1 cursor-pointer"
            >
              <Trash2 size={12} />
              {t("Xóa", "Clear", "清空")}
            </button>
          )}
        </div>
      </div>

      <div className="p-5 space-y-5">
        {/* Dropzone */}
        <label className="block border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-[#087f79] rounded-2xl p-6 text-center cursor-pointer transition bg-slate-50/60 dark:bg-slate-950/50">
          <input
            type="file"
            multiple
            accept=".csv,.bib,.ris,.txt"
            onChange={(e) => handleFileUpload(e.target.files)}
            className="hidden"
          />
          <Upload size={22} className="mx-auto text-[#087f79] mb-2" />
          <div className="text-sm font-bold text-slate-800 dark:text-slate-100">
            {t(
              "Bấm chọn hoặc thả file xuất từ Scopus / Web of Science (.csv, .bib, .ris)",
              "Click or drop real Scopus / Web of Science files (.csv, .bib, .ris)",
              "点击选择或拖放 Scopus / Web of Science 导出文件（.csv、.bib、.ris）"
            )}
          </div>
          <div className="text-xs text-slate-500 mt-1">
            {t(
              "Hỗ trợ gộp nhiều file cùng lúc: Tầng 1 Exact DOI + Tầng 2 Khớp mờ tiêu đề (Dice ≥ 0.90).",
              "Supports multi-file merging: Tier-1 Exact DOI Hash + Tier-2 Fuzzy Title Similarity ≥ 0.90.",
              "支持多文件合并：一级精确 DOI 哈希 + 二级标题模糊相似度匹配（Dice ≥ 0.90）。"
            )}
          </div>
        </label>

        {audit && (
          <div className="space-y-5">
            {/* PRISMA 2020 Summary Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-xl bg-blue-50/80 dark:bg-blue-950/25 border border-blue-200 dark:border-blue-900">
                <div className="text-[10px] font-mono uppercase font-bold text-blue-700 dark:text-blue-400">
                  {t("PRISMA · Đã thu thập", "PRISMA · Identified", "PRISMA · 检索识别")}
                </div>
                <div className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
                  {audit.identifiedTotal}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-rose-50/80 dark:bg-rose-950/25 border border-rose-200 dark:border-rose-900">
                <div className="text-[10px] font-mono uppercase font-bold text-rose-700 dark:text-rose-400">
                  {t("Bản ghi trùng đã loại", "Duplicates Removed", "已去除重复")}
                </div>
                <div className="font-serif text-2xl font-bold text-rose-700 dark:text-rose-300">
                  −{audit.duplicatesRemoved}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-900">
                <div className="text-[10px] font-mono uppercase font-bold text-emerald-700 dark:text-emerald-400">
                  {t("Duy nhất để sàng lọc", "Unique for Screening", "去重后待筛选")}
                </div>
                <div className="font-serif text-2xl font-bold text-emerald-700 dark:text-emerald-300">
                  {audit.uniqueRecords.length}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-amber-50/80 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-900">
                <div className="text-[10px] font-mono uppercase font-bold text-amber-700 dark:text-amber-400">
                  {t("Cụm đồng nghĩa Thesaurus", "Thesaurus Clusters", "同义词表聚类")}
                </div>
                <div className="font-serif text-2xl font-bold text-amber-700 dark:text-amber-300">
                  {audit.thesaurusPairs.length}
                </div>
              </div>
            </div>

            {/* Metadata Completeness Audit */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2.5">
              <div className="text-xs font-bold text-slate-800 dark:text-slate-100">
                {t(
                  "Kiểm toán Độ đầy đủ Metadata (Sẵn sàng nạp VOSviewer / Bibliometrix)",
                  "Metadata Completeness Audit (VOSviewer / Bibliometrix Readiness)",
                  "元数据完整度审计（VOSviewer / Bibliometrix 就绪度）"
                )}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-xs">
                {[
                  { label: "DOI", pct: audit.completeness.doiPct },
                  { label: t("Tóm tắt", "Abstract", "摘要"), pct: audit.completeness.abstractPct },
                  { label: t("Từ khóa", "Keywords", "关键词"), pct: audit.completeness.keywordsPct },
                  { label: t("Tài liệu TK (CR)", "References (CR)", "参考文献（CR）"), pct: audit.completeness.referencesPct },
                  { label: t("Năm", "Year", "年份"), pct: audit.completeness.yearPct },
                ].map((m) => (
                  <div
                    key={m.label}
                    className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                  >
                    <div className="flex justify-between text-[11px] font-semibold mb-1">
                      <span>{m.label}</span>
                      <span
                        className={
                          m.pct >= 80
                            ? "text-emerald-600"
                            : m.pct >= 50
                              ? "text-amber-600"
                              : "text-rose-600"
                        }
                      >
                        {m.pct}%
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full ${
                          m.pct >= 80
                            ? "bg-emerald-500"
                            : m.pct >= 50
                              ? "bg-amber-500"
                              : "bg-rose-500"
                        }`}
                        style={{ width: `${m.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Duplicate Pairs & Thesaurus Preview */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="font-bold text-slate-800 dark:text-slate-100">
                  {t(
                    `Các cặp bài trùng đã phát hiện (${audit.duplicatePairs.length})`,
                    `Detected Duplicates (${audit.duplicatePairs.length})`,
                    `已检测到的重复文献（${audit.duplicatePairs.length}）`
                  )}
                </div>
                {audit.duplicatePairs.length === 0 ? (
                  <div className="text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle2 size={14} />
                    <span>
                      {t("Không phát hiện bài trùng.", "No duplicates found.", "未检测到重复文献。")}
                    </span>
                  </div>
                ) : (
                  <div className="max-h-44 overflow-y-auto space-y-2">
                    {audit.duplicatePairs.map((pair, idx) => (
                      <div
                        key={idx}
                        className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300">
                            {pair.reason === "exact-doi"
                              ? t("Trùng DOI chính xác", "Exact DOI", "精确 DOI 重复")
                              : t(
                                  `Khớp mờ tiêu đề ${(pair.similarity * 100).toFixed(0)}%`,
                                  `Fuzzy Title ${(pair.similarity * 100).toFixed(0)}%`,
                                  `标题模糊匹配 ${(pair.similarity * 100).toFixed(0)}%`
                                )}
                          </span>
                          <span className="text-[10px] text-slate-500">
                            {t("Giữ lại:", "Kept:", "保留：")} {pair.kept.sourceFile}
                          </span>
                        </div>
                        <div className="font-medium text-slate-800 dark:text-slate-200 line-clamp-2">
                          {pair.kept.title}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                  <Tags size={13} className="text-amber-600" />
                  <span>
                    {t(
                      "Từ điển gộp từ khóa VOSviewer tự động",
                      "Auto-Generated VOSviewer Thesaurus",
                      "自动生成 VOSviewer 同义词表"
                    )}
                  </span>
                </div>
                {audit.thesaurusPairs.length === 0 ? (
                  <div className="text-slate-500">
                    {t(
                      "Chưa phát hiện biến thể chính tả/gạch nối giữa các từ khóa.",
                      "No spelling/hyphen keyword variants detected.",
                      "暂未检测到关键词拼写或连字符变体。"
                    )}
                  </div>
                ) : (
                  <div className="max-h-44 overflow-y-auto space-y-1.5">
                    {audit.thesaurusPairs.map((tp, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono text-[11px]"
                      >
                        <span className="text-slate-600 dark:text-slate-400">
                          {tp.label}
                        </span>
                        <span className="text-amber-600 font-bold">→</span>
                        <span className="text-emerald-700 dark:text-emerald-400 font-bold">
                          {tp.replaceBy}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Action Downloads + Handoff */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    downloadBlob(
                      buildCleanCsv(audit.uniqueRecords),
                      "cleaned_deduplicated_records.csv",
                      "text/csv;charset=utf-8;"
                    );
                    onToast(
                      t("Đã tải file CSV sạch", "Exported clean CSV", "已导出清洗后的 CSV 文件")
                    );
                  }}
                  className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <FileSpreadsheet size={14} />
                  <span>{t("Tải CSV đã khử trùng", "Download Clean CSV", "下载去重后 CSV")}</span>
                </button>

                {audit.thesaurusPairs.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      downloadBlob(
                        buildVosviewerThesaurusTxt(audit.thesaurusPairs),
                        "vosviewer_thesaurus.txt",
                        "text/plain;charset=utf-8;"
                      );
                      onToast(
                        t(
                          "Đã tải thesaurus.txt cho VOSviewer",
                          "Exported VOSviewer thesaurus.txt",
                          "已导出 VOSviewer thesaurus.txt"
                        )
                      );
                    }}
                    className="px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download size={14} />
                    <span>{t("Tải thesaurus.txt", "Download thesaurus.txt", "下载 thesaurus.txt")}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    downloadBlob(
                      buildCleanBibtex(audit.uniqueRecords),
                      "clean_deduplicated_records.bib",
                      "text/plain;charset=utf-8;"
                    );
                    onToast(t("Đã tải file BibTeX (.bib)!", "Exported clean BibTeX (.bib)!", "已导出干净 BibTeX（.bib）！"));
                  }}
                  className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Download size={13} />
                  BibTeX
                </button>

                <button
                  type="button"
                  onClick={() => {
                    downloadBlob(
                      buildCleanRis(audit.uniqueRecords),
                      "clean_deduplicated_records.ris",
                      "text/plain;charset=utf-8;"
                    );
                    onToast(t("Đã tải file RIS (.ris)!", "Exported clean RIS (.ris)!", "已导出干净 RIS（.ris）！"));
                  }}
                  className="px-3 py-2 rounded-xl bg-slate-700 hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Download size={13} />
                  RIS
                </button>

                <button
                  type="button"
                  disabled={retractionLoading}
                  onClick={handleRetractionCheck}
                  className="px-3 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {retractionLoading ? <Loader2 size={13} className="animate-spin" /> : <ShieldAlert size={13} />}
                  <span>
                    {t(
                      `Kiểm tra Retraction (${retractedCount})`,
                      `Retraction Audit (${retractedCount})`,
                      `撤稿核查 (${retractedCount})`
                    )}
                  </span>
                </button>
              </div>

              {onSendToScreening && (
                <button
                  type="button"
                  onClick={() =>
                    onSendToScreening(
                      audit.uniqueRecords.map((r) => ({
                        id: r.id,
                        title: r.title,
                        year: r.year,
                        journal: r.journal,
                        abstract: r.abstract,
                        keywords: r.keywords,
                        doi: r.doi || undefined,
                      }))
                    )
                  }
                  className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>
                    {t(
                      "Đẩy sang Xưởng Sàng lọc TF-IDF",
                      "Send Unique Records to TF-IDF Screening",
                      "将去重文献发送至 TF-IDF 筛选台"
                    )}
                  </span>
                  <ArrowRight size={14} />
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Publication-ready PRISMA 2020 & SPAR-4-SLR SVG/PNG/Mermaid/TikZ Studio */}
      <div className="p-5 border-t border-slate-200 dark:border-slate-800">
        <PrismaDiagramStudio
          languageMode={languageMode}
          initialIdentified={audit?.identifiedTotal || 0}
          initialDuplicates={audit?.duplicatesRemoved || 0}
          initialRetracted={retractedCount}
          onToast={onToast}
        />
      </div>
    </section>
  );
}

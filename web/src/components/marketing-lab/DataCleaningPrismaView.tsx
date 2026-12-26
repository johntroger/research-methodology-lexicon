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
} from "lucide-react";
import {
  ParsedBibRecord,
  ScreeningDoc,
  SAMPLE_SCOPUS_WOS_RECORDS,
  parseBibOrCsvFile,
  deduplicateAndAuditRecords,
  buildCleanCsv,
  buildVosviewerThesaurusTxt,
} from "@/lib/marketing-lab-algorithms";

interface DataCleaningPrismaViewProps {
  languageMode: "vi" | "en";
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
  const isEn = languageMode === "en";
  const [records, setRecords] = useState<ParsedBibRecord[]>([]);

  const audit = useMemo(() => {
    if (records.length === 0) return null;
    return deduplicateAndAuditRecords(records);
  }, [records]);

  const handleFileUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const loaded: ParsedBibRecord[] = [];
    for (const file of Array.from(files)) {
      const text = await file.text();
      const parsed = parseBibOrCsvFile(file.name, text);
      loaded.push(...parsed);
    }
    if (loaded.length === 0) {
      onToast(
        isEn
          ? "No valid records parsed. Use Scopus/WoS CSV, BibTeX (.bib), or RIS (.ris)."
          : "Không đọc được bản ghi hợp lệ. Hãy dùng file CSV Scopus/WoS, .bib hoặc .ris."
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
      isEn
        ? `Loaded ${loaded.length} records (${res.duplicatesRemoved} duplicates detected)`
        : `Đã nạp ${loaded.length} bản ghi (phát hiện ${res.duplicatesRemoved} bài trùng)`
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
      isEn
        ? "Loaded realistic Scopus + WoS sample (10 rows, 2 duplicates)"
        : "Đã nạp bộ dữ liệu mẫu Scopus + WoS (10 dòng, có 2 bài trùng)"
    );
  };

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 border border-teal-200/90 dark:border-teal-900/60 shadow-sm overflow-hidden mb-6">
      <div className="p-5 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-[#e6f5f4] via-white to-blue-50/70 dark:from-teal-950/35 dark:via-slate-900 dark:to-blue-950/25 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-[#087f79] dark:text-teal-400">
            <Sparkles size={13} />
            <span>
              {isEn
                ? "Client-Side Engine · Zero Server Upload · 100% Private"
                : "Xử lý 100% trên Trình duyệt · Không gửi file lên máy chủ"}
            </span>
          </div>
          <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white mt-0.5">
            {isEn
              ? "Real Scopus / WoS Deduplication, Metadata Audit & VOSviewer Thesaurus"
              : "Xưởng Khử trùng lặp Scopus/WoS, Kiểm toán Metadata & Sinh Thesaurus VOSviewer"}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={loadDemoDataset}
            className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#087f79] hover:bg-teal-700 text-white cursor-pointer"
          >
            {isEn ? "Load Demo Scopus + WoS" : "Thử bộ mẫu Scopus + WoS"}
          </button>
          {records.length > 0 && (
            <button
              type="button"
              onClick={() => setRecords([])}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 inline-flex items-center gap-1 cursor-pointer"
            >
              <Trash2 size={12} />
              {isEn ? "Clear" : "Xóa"}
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
            {isEn
              ? "Click or drop real Scopus / Web of Science files (.csv, .bib, .ris)"
              : "Bấm chọn hoặc thả file xuất từ Scopus / Web of Science (.csv, .bib, .ris)"}
          </div>
          <div className="text-xs text-slate-500 mt-1">
            {isEn
              ? "Supports multi-file merging: Tier-1 Exact DOI Hash + Tier-2 Fuzzy Title Similarity ≥ 0.90."
              : "Hỗ trợ gộp nhiều file cùng lúc: Tầng 1 Exact DOI + Tầng 2 Khớp mờ tiêu đề (Dice ≥ 0.90)."}
          </div>
        </label>

        {audit && (
          <div className="space-y-5">
            {/* PRISMA 2020 Summary Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-xl bg-blue-50/80 dark:bg-blue-950/25 border border-blue-200 dark:border-blue-900">
                <div className="text-[10px] font-mono uppercase font-bold text-blue-700 dark:text-blue-400">
                  PRISMA · Identified
                </div>
                <div className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
                  {audit.identifiedTotal}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-rose-50/80 dark:bg-rose-950/25 border border-rose-200 dark:border-rose-900">
                <div className="text-[10px] font-mono uppercase font-bold text-rose-700 dark:text-rose-400">
                  Duplicates Removed
                </div>
                <div className="font-serif text-2xl font-bold text-rose-700 dark:text-rose-300">
                  −{audit.duplicatesRemoved}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-900">
                <div className="text-[10px] font-mono uppercase font-bold text-emerald-700 dark:text-emerald-400">
                  Unique for Screening
                </div>
                <div className="font-serif text-2xl font-bold text-emerald-700 dark:text-emerald-300">
                  {audit.uniqueRecords.length}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-amber-50/80 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-900">
                <div className="text-[10px] font-mono uppercase font-bold text-amber-700 dark:text-amber-400">
                  Thesaurus Clusters
                </div>
                <div className="font-serif text-2xl font-bold text-amber-700 dark:text-amber-300">
                  {audit.thesaurusPairs.length}
                </div>
              </div>
            </div>

            {/* Metadata Completeness Audit */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2.5">
              <div className="text-xs font-bold text-slate-800 dark:text-slate-100">
                {isEn
                  ? "Metadata Completeness Audit (VOSviewer / Bibliometrix Readiness)"
                  : "Kiểm toán Độ đầy đủ Metadata (Sẵn sàng nạp VOSviewer / Bibliometrix)"}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-xs">
                {[
                  { label: "DOI", pct: audit.completeness.doiPct },
                  { label: "Abstract", pct: audit.completeness.abstractPct },
                  { label: "Keywords", pct: audit.completeness.keywordsPct },
                  { label: "References (CR)", pct: audit.completeness.referencesPct },
                  { label: "Year", pct: audit.completeness.yearPct },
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
                  {isEn
                    ? `Detected Duplicates (${audit.duplicatePairs.length})`
                    : `Các cặp bài trùng đã phát hiện (${audit.duplicatePairs.length})`}
                </div>
                {audit.duplicatePairs.length === 0 ? (
                  <div className="text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle2 size={14} />
                    <span>{isEn ? "No duplicates found." : "Không phát hiện bài trùng."}</span>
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
                              ? "Exact DOI"
                              : `Fuzzy Title ${(pair.similarity * 100).toFixed(0)}%`}
                          </span>
                          <span className="text-[10px] text-slate-500">
                            Kept: {pair.kept.sourceFile}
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
                    {isEn
                      ? "Auto-Generated VOSviewer Thesaurus"
                      : "Từ điển gộp từ khóa VOSviewer tự động"}
                  </span>
                </div>
                {audit.thesaurusPairs.length === 0 ? (
                  <div className="text-slate-500">
                    {isEn
                      ? "No spelling/hyphen keyword variants detected."
                      : "Chưa phát hiện biến thể chính tả/gạch nối giữa các từ khóa."}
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
                    onToast(isEn ? "Exported clean CSV" : "Đã tải file CSV sạch");
                  }}
                  className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <FileSpreadsheet size={14} />
                  <span>{isEn ? "Download Clean CSV" : "Tải CSV đã khử trùng"}</span>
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
                        isEn ? "Exported VOSviewer thesaurus.txt" : "Đã tải thesaurus.txt cho VOSviewer"
                      );
                    }}
                    className="px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download size={14} />
                    <span>{isEn ? "Download thesaurus.txt" : "Tải thesaurus.txt"}</span>
                  </button>
                )}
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
                    {isEn
                      ? "Send Unique Records to TF-IDF Screening"
                      : "Đẩy sang Xưởng Sàng lọc TF-IDF"}
                  </span>
                  <ArrowRight size={14} />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

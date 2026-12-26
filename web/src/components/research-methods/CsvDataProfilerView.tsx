"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Upload,
  Sparkles,
  Copy,
  Check,
  ArrowRight,
  AlertTriangle,
  Code2,
} from "lucide-react";
import {
  CsvProfileResult,
  SAMPLE_CSV_DATASETS,
  profileCsvDataset,
} from "@/lib/research-methods-algorithms";
import { getMethodBySlug } from "@/lib/research-methods-data";

interface CsvDataProfilerViewProps {
  languageMode: "vi" | "en";
  onSaveCsvSummary?: (summary: string) => void;
}

export default function CsvDataProfilerView({
  languageMode,
  onSaveCsvSummary,
}: CsvDataProfilerViewProps) {
  const isEn = languageMode === "en";
  const [profile, setProfile] = useState<CsvProfileResult | null>(null);
  const [codeLang, setCodeLang] = useState<"r" | "stata" | "python">("r");
  const [copiedCode, setCopiedCode] = useState(false);

  const runProfile = (filename: string, text: string) => {
    const res = profileCsvDataset(filename, text);
    if (!res) return;
    setProfile(res);
    const summary = `${res.filename}: n=${res.rowCount}, ${res.colCount} cols${
      res.isPanel ? " (Panel)" : res.likertCount >= 4 ? ` (${res.likertCount} Likert)` : ""
    } → Recommended: ${res.recommendedMethodSlugs.map((r) => r.slug).join(", ")}`;
    onSaveCsvSummary?.(summary);
  };

  const handleFile = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const f = files[0];
    const text = await f.text();
    runProfile(f.name, text);
  };

  const activeCode = !profile
    ? ""
    : codeLang === "r"
      ? profile.codeR
      : codeLang === "stata"
        ? profile.codeStata
        : profile.codePython;

  const handleCopyCode = async () => {
    if (!activeCode) return;
    try {
      await navigator.clipboard.writeText(activeCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 border border-emerald-200/90 dark:border-emerald-900/60 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-emerald-50/90 via-white to-teal-50/70 dark:from-emerald-950/30 dark:via-slate-900 dark:to-teal-950/20 space-y-3">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-emerald-700 dark:text-emerald-400">
          <Sparkles size={13} />
          <span>
            {isEn
              ? "100% Browser-Local CSV Profiler · Zero Data Upload"
              : "Kiểm toán Dữ liệu CSV 100% trên Trình duyệt · Không gửi file lên máy chủ"}
          </span>
        </div>
        <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
          {isEn
            ? "Drop your CSV to audit normality/panel/collinearity & generate matching code"
            : "Kéo–thả file CSV thật để kiểm toán dữ liệu & tự sinh code R / Stata / Python"}
        </h2>

        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <span className="text-[11px] font-semibold text-slate-500 mr-1">
            {isEn ? "Try sample CSV:" : "Thử bộ dữ liệu mẫu:"}
          </span>
          {SAMPLE_CSV_DATASETS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => runProfile(s.filename, s.csv)}
              className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-emerald-500 cursor-pointer"
            >
              {isEn ? s.labelEn : s.labelVi}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6 space-y-5">
        <label className="block border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-emerald-500 rounded-2xl p-6 text-center cursor-pointer transition bg-slate-50/60 dark:bg-slate-950/50">
          <input
            type="file"
            accept=".csv"
            onChange={(e) => handleFile(e.target.files)}
            className="hidden"
          />
          <Upload size={22} className="mx-auto text-emerald-600 mb-2" />
          <div className="text-sm font-bold text-slate-800 dark:text-slate-100">
            {isEn
              ? "Click or drop any .csv dataset (survey, panel, or experiment)"
              : "Bấm chọn hoặc thả file .csv dữ liệu nghiên cứu của bạn"}
          </div>
          <div className="text-xs text-slate-500 mt-1">
            {isEn
              ? "Computes Mean, SD, Skewness, Kurtosis, Panel Detection & Collinearity locally."
              : "Tự động tính Mean, SD, Skewness, Kurtosis, nhận diện Panel và cảnh báo đa cộng tuyến."}
          </div>
        </label>

        {profile && (
          <div className="space-y-5">
            {/* Summary Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <div className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
                  {profile.rowCount}
                </div>
                <div className="text-[11px] text-slate-500">Rows (N)</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <div className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
                  {profile.colCount}
                </div>
                <div className="text-[11px] text-slate-500">Columns</div>
              </div>
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900">
                <div className="font-serif text-xl font-bold text-emerald-700 dark:text-emerald-300">
                  {profile.isPanel
                    ? "Panel Data"
                    : profile.likertCount >= 4
                      ? `${profile.likertCount} Likert`
                      : "Cross-Sec"}
                </div>
                <div className="text-[11px] text-emerald-700 dark:text-emerald-300">
                  {isEn ? "Structure" : "Cấu trúc phát hiện"}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900">
                <div className="font-serif text-2xl font-bold text-amber-700 dark:text-amber-300">
                  {profile.highCorrelations.length}
                </div>
                <div className="text-[11px] text-amber-700 dark:text-amber-300">
                  |r| ≥ 0.78 Pairs
                </div>
              </div>
            </div>

            {/* Auto-Recommended Methods */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {profile.recommendedMethodSlugs.map((rec) => {
                const m = getMethodBySlug(rec.slug);
                return (
                  <Link
                    key={rec.slug}
                    href={`/phuong-phap-nghien-cuu/${rec.slug}`}
                    className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-800 hover:border-emerald-500 transition flex flex-col justify-between gap-2"
                  >
                    <div>
                      <div className="font-serif font-bold text-base text-slate-900 dark:text-white">
                        {m ? (isEn ? m.nameEn : m.nameVi) : rec.slug}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                        {isEn ? rec.reasonEn : rec.reasonVi}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-1">
                      <span>{isEn ? "Open method profile" : "Mở trang phương pháp"}</span>
                      <ArrowRight size={12} />
                    </span>
                  </Link>
                );
              })}
            </div>

            {/* High Correlation Alerts */}
            {profile.highCorrelations.length > 0 && (
              <div className="p-3.5 rounded-xl bg-amber-50/80 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-800 text-xs text-amber-950 dark:text-amber-100 flex items-start gap-2">
                <AlertTriangle size={15} className="text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <strong>{isEn ? "Collinearity alert: " : "Cảnh báo tương quan cao (nguy cơ VIF): "}</strong>
                  {profile.highCorrelations
                    .map((p) => `${p.colA} ↔ ${p.colB} (r = ${p.r})`)
                    .join("; ")}
                </div>
              </div>
            )}

            {/* Column Statistics Table */}
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-300 font-mono text-[11px]">
                  <tr>
                    <th className="px-3 py-2">Column</th>
                    <th className="px-3 py-2">Type</th>
                    <th className="px-3 py-2">Missing</th>
                    <th className="px-3 py-2">Mean</th>
                    <th className="px-3 py-2">SD</th>
                    <th className="px-3 py-2">Skewness</th>
                    <th className="px-3 py-2">Kurtosis</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {profile.columns.slice(0, 14).map((col) => (
                    <tr key={col.name} className="bg-white dark:bg-slate-900">
                      <td className="px-3 py-2 font-mono font-bold text-slate-900 dark:text-white">
                        {col.name}
                      </td>
                      <td className="px-3 py-2 font-mono text-[11px]">{col.kind}</td>
                      <td className="px-3 py-2">{col.missingPct}%</td>
                      <td className="px-3 py-2">{col.mean ?? "—"}</td>
                      <td className="px-3 py-2">{col.sd ?? "—"}</td>
                      <td className="px-3 py-2">{col.skewness ?? "—"}</td>
                      <td className="px-3 py-2">{col.kurtosis ?? "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Auto-Generated Code Matched to Exact Columns */}
            <div className="rounded-xl bg-slate-900 border border-slate-800 overflow-hidden">
              <div className="px-4 py-2.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-300">
                  <Code2 size={14} />
                  <span>
                    {isEn
                      ? `Starter Code Matched to "${profile.filename}"`
                      : `Mã lệnh khởi đầu khớp đúng tên cột "${profile.filename}"`}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  {(["r", "stata", "python"] as const).map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setCodeLang(lang)}
                      className={`px-2.5 py-1 rounded text-[11px] font-mono uppercase font-bold cursor-pointer ${
                        codeLang === lang
                          ? "bg-emerald-600 text-white"
                          : "bg-slate-800 text-slate-300"
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="px-2.5 py-1 rounded bg-slate-700 hover:bg-slate-600 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer ml-1"
                  >
                    {copiedCode ? <Check size={11} /> : <Copy size={11} />}
                    Copy
                  </button>
                </div>
              </div>
              <pre className="p-4 text-xs font-mono text-slate-100 overflow-x-auto leading-relaxed">
                {activeCode}
              </pre>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

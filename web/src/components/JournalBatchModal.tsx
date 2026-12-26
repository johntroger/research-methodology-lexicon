"use client";

import React, { useState } from "react";
import {
  X,
  ListChecks,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
  Download,
  Search,
  Trash2
} from "lucide-react";
import type { BatchVerifyResponse, BatchRowStatus } from "@/app/api/journals/batch/route";
import { exportJournalsToCsv } from "@/lib/journal-storage";
import type { JournalLang } from "@/lib/journal-i18n";

interface JournalBatchModalProps {
  languageMode?: JournalLang;
  onClose: () => void;
}

const SAMPLE_LIST = [
  "0148-2963",
  "2588-1000",
  "2071-1050",
  "0007-9235",
  "Journal of Marketing Education"
].join("\n");

export default function JournalBatchModal({
  languageMode = "vi",
  onClose
}: JournalBatchModalProps) {
  const isEn = languageMode === "en";
  const [rawText, setRawText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<BatchVerifyResponse | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const lines = rawText
      .split(/[\r\n,;]+/)
      .map((l) => l.trim())
      .filter((l) => l.length >= 2);
    if (lines.length === 0) {
      setError(
        isEn
          ? "Enter at least one ISSN or journal title (one per line)."
          : "Vui lòng nhập ít nhất 1 mã ISSN hoặc tên tạp chí (mỗi dòng 1 tạp chí)."
      );
      return;
    }

    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/journals/batch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: lines })
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json?.error || "Batch verification failed");
      }
      setResult(json as BatchVerifyResponse);
    } catch (err: any) {
      setError(err?.message || (isEn ? "Connection error." : "Lỗi kết nối API."));
    } finally {
      setLoading(false);
    }
  };

  const handleExport = () => {
    if (!result) return;
    const validItems = result.rows.map((r) => r.item).filter((x): x is NonNullable<typeof x> => Boolean(x));
    if (validItems.length > 0) {
      exportJournalsToCsv(validItems, "vnresearch-batch-verify.csv");
    }
  };

  const renderStatus = (st: BatchRowStatus) => {
    switch (st) {
      case "safe":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
            <CheckCircle2 size={11} />
            {isEn ? "Safe" : "An toàn"}
          </span>
        );
      case "warning":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
            <ShieldAlert size={11} />
            {isEn ? "Warning" : "Cảnh báo"}
          </span>
        );
      case "danger":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-bold bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-300">
            <AlertTriangle size={11} />
            {isEn ? "Flagged" : "Nguy hiểm"}
          </span>
        );
      case "unverified":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            <ShieldAlert size={11} />
            {isEn ? "OpenAlex only" : "Chưa kiểm định"}
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] text-slate-500 bg-slate-100 dark:bg-slate-900">
            {isEn ? "Not found" : "Không thấy"}
          </span>
        );
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[92vh] bg-white dark:bg-[#0c1222] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-3 bg-slate-50/80 dark:bg-slate-900/60">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 mt-0.5">
              <ListChecks size={18} />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                {isEn
                  ? "Batch ISSN / Journal Verification (up to 25)"
                  : "Thẩm định hàng loạt theo ISSN / Tên tạp chí (tối đa 25)"}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isEn
                  ? "Paste ISSNs or journal titles — one per line — to screen integrity, Scopus quartiles, ABDC, and HĐGSNN at once."
                  : "Dán danh sách ISSN hoặc tên tạp chí (mỗi dòng 1 tạp chí) để rà soát nhanh liêm chính, Scopus Q1–Q4, ABDC và điểm HĐGSNN."}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500 transition cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-4 text-xs sm:text-sm">
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-slate-600 dark:text-slate-300">
                {isEn ? "Journal list (max 25 entries):" : "Danh sách cần thẩm định (tối đa 25 dòng):"}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setRawText(SAMPLE_LIST);
                    setError(null);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-semibold hover:bg-blue-100 cursor-pointer"
                >
                  {isEn ? "Use sample list" : "Dùng danh sách mẫu"}
                </button>
                {rawText && (
                  <button
                    type="button"
                    onClick={() => {
                      setRawText("");
                      setResult(null);
                      setError(null);
                    }}
                    className="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-500 hover:text-slate-800 flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 size={12} />
                    {isEn ? "Clear" : "Xóa"}
                  </button>
                )}
              </div>
            </div>

            <textarea
              rows={5}
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              placeholder={"0148-2963\n2588-1000\n2071-1050\nJournal of Marketing Education"}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-mono text-xs resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            {error && (
              <div className="p-2.5 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300 text-xs flex items-center gap-1.5">
                <AlertTriangle size={14} />
                <span>{error}</span>
              </div>
            )}

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm flex items-center gap-2 transition disabled:opacity-50 cursor-pointer"
              >
                {loading ? <RefreshCw size={15} className="animate-spin" /> : <Search size={15} />}
                <span>{loading ? (isEn ? "Verifying..." : "Đang rà soát...") : (isEn ? "Verify Batch" : "Bắt đầu thẩm định")}</span>
              </button>
            </div>
          </form>

          {result && (
            <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-800">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 font-semibold">
                    {isEn ? "Total" : "Tổng"}: {result.total}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 font-semibold">
                    {isEn ? "Safe" : "An toàn"}: {result.safeCount}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-300 font-semibold">
                    {isEn ? "Flagged" : "Rủi ro"}: {result.dangerCount + result.warningCount}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-semibold">
                    {isEn ? "Unverified / Missing" : "Chưa KĐ / Không thấy"}: {result.unverifiedCount + result.notFoundCount}
                  </span>
                </div>

                <button
                  onClick={handleExport}
                  className="px-3 py-1.5 rounded-lg border border-emerald-200 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-xs font-semibold flex items-center gap-1.5 hover:bg-emerald-100 cursor-pointer"
                >
                  <Download size={13} />
                  <span>{isEn ? "Export CSV" : "Xuất CSV"}</span>
                </button>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                <table className="w-full text-xs border-collapse min-w-[640px]">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-500">
                      <th className="text-left px-3 py-2">{isEn ? "Input" : "Đầu vào"}</th>
                      <th className="text-left px-3 py-2">{isEn ? "Matched Journal" : "Tạp chí khớp"}</th>
                      <th className="text-left px-3 py-2">{isEn ? "Status" : "Kết quả"}</th>
                      <th className="text-center px-2 py-2">Scopus</th>
                      <th className="text-center px-2 py-2">ABDC</th>
                      <th className="text-center px-2 py-2">HĐGSNN</th>
                      <th className="text-center px-2 py-2">{isEn ? "Retr." : "Rút bài"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {result.rows.map((row, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/40">
                        <td className="px-3 py-2 font-mono text-[11px] text-slate-500">{row.input}</td>
                        <td className="px-3 py-2">
                          <div className="font-semibold text-slate-900 dark:text-white">
                            {row.item?.title || "—"}
                          </div>
                          {row.item?.issn && row.item.issn !== "N/A" && (
                            <div className="font-mono text-[10px] text-slate-400">{row.item.issn}</div>
                          )}
                        </td>
                        <td className="px-3 py-2">{renderStatus(row.status)}</td>
                        <td className="px-2 py-2 text-center font-bold">
                          {row.item?.scopus?.quartile || "—"}
                        </td>
                        <td className="px-2 py-2 text-center font-bold">
                          {row.item?.abdc?.rating || "—"}
                        </td>
                        <td className="px-2 py-2 text-center font-mono">
                          {row.item?.hdgsnn?.maxPoints && row.item.hdgsnn.maxPoints !== "N/A"
                            ? `${row.item.hdgsnn.maxPoints}đ`
                            : "—"}
                        </td>
                        <td className="px-2 py-2 text-center font-mono">
                          {row.item?.retraction?.count ?? "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

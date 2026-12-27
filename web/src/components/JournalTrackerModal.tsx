"use client";

import React, { useState } from "react";
import { X, NotebookPen, Save, Trash2 } from "lucide-react";
import { JournalItemResult } from "@/lib/journal-search";
import {
  SavedJournalEntry,
  SUBMISSION_STATUS_META,
  SubmissionStatus
} from "@/lib/journal-storage";
import type { JournalLang } from "@/lib/journal-i18n";

interface JournalTrackerModalProps {
  item: JournalItemResult;
  existing?: SavedJournalEntry;
  onSave: (data: {
    submissionStatus: SubmissionStatus;
    submittedDate?: string;
    decisionDate?: string;
    notes?: string;
  }) => void;
  onDelete?: () => void;
  onClose: () => void;
  languageMode?: JournalLang;
}

export default function JournalTrackerModal({
  item,
  existing,
  onSave,
  onDelete,
  onClose,
  languageMode = "vi"
}: JournalTrackerModalProps) {
  const isEn = languageMode !== "vi";
  const [status, setStatus] = useState<SubmissionStatus>(existing?.submissionStatus || "interested");
  const [submittedDate, setSubmittedDate] = useState(existing?.submittedDate || "");
  const [decisionDate, setDecisionDate] = useState(existing?.decisionDate || "");
  const [notes, setNotes] = useState(existing?.notes || "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      submissionStatus: status,
      submittedDate: submittedDate || undefined,
      decisionDate: decisionDate || undefined,
      notes: notes.trim() || undefined
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white dark:bg-[#0c1222] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-3 bg-slate-50/80 dark:bg-slate-900/60">
          <div className="flex items-start gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-amber-500 text-white flex items-center justify-center shrink-0 mt-0.5">
              <NotebookPen size={16} />
            </div>
            <div className="min-w-0">
              <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white truncate">
                {isEn ? "Submission Tracker & Notes" : "Theo dõi & Ghi chú nộp bài"}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                {item.title} {item.issn && item.issn !== "N/A" ? `(${item.issn})` : ""}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500 transition cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4 text-xs sm:text-sm">
          <div className="space-y-1.5">
            <label className="font-semibold text-slate-700 dark:text-slate-300">
              Trạng thái tiến độ
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {(Object.keys(SUBMISSION_STATUS_META) as SubmissionStatus[]).map((key) => {
                const meta = SUBMISSION_STATUS_META[key];
                const active = status === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setStatus(key)}
                    className={`px-2.5 py-2 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                      active
                        ? "bg-blue-600 text-white border-blue-600 shadow-xs"
                        : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-blue-400"
                    }`}
                  >
                    {isEn ? meta.labelEn : meta.labelVi}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="space-y-1">
              <span className="font-semibold text-slate-700 dark:text-slate-300">Ngày nộp bài</span>
              <input
                type="date"
                value={submittedDate}
                onChange={(e) => setSubmittedDate(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
              />
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-slate-700 dark:text-slate-300">Ngày có kết quả</span>
              <input
                type="date"
                value={decisionDate}
                onChange={(e) => setDecisionDate(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
              />
            </label>
          </div>

          <label className="block space-y-1">
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              Ghi chú cá nhân (được lưu riêng trên trình duyệt này)
            </span>
            <textarea
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ví dụ: Special issue hạn 30/05, phí APC khoảng $1200, yêu cầu abstract ≤ 200 từ..."
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 resize-none"
            />
          </label>

          <div className="pt-2 flex items-center justify-between gap-3">
            {existing && onDelete ? (
              <button
                type="button"
                onClick={() => {
                  onDelete();
                  onClose();
                }}
                className="px-3 py-2 rounded-lg border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 text-xs font-semibold flex items-center gap-1.5 hover:bg-red-100 transition cursor-pointer"
              >
                <Trash2 size={14} />
                <span>Xóa khỏi danh sách</span>
              </button>
            ) : (
              <span className="text-[11px] text-slate-400">Không cần đăng nhập</span>
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer shadow-xs"
              >
                <Save size={14} />
                <span>Lưu ghi chú</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

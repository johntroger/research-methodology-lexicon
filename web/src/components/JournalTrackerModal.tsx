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
import { tx } from "@/lib/i18n";

const SUBMISSION_STATUS_ZH: Record<SubmissionStatus, string> = {
  interested: "关注中",
  drafting: "撰写中",
  submitted: "已投稿",
  revising: "修改中 (R&R)",
  accepted: "已录用",
  rejected: "已拒稿"
};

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
                {tx(languageMode, {
                  vi: "Theo dõi & Ghi chú nộp bài",
                  en: "Submission Tracker & Notes",
                  zh: "投稿进度跟踪与备注"
                })}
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
              {tx(languageMode, {
                vi: "Trạng thái tiến độ",
                en: "Submission status",
                zh: "投稿状态"
              })}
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
                    {tx(languageMode, {
                      vi: meta.labelVi,
                      en: meta.labelEn,
                      zh: SUBMISSION_STATUS_ZH[key]
                    })}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="space-y-1">
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                {tx(languageMode, { vi: "Ngày nộp bài", en: "Submitted date", zh: "投稿日期" })}
              </span>
              <input
                type="date"
                value={submittedDate}
                onChange={(e) => setSubmittedDate(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
              />
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                {tx(languageMode, { vi: "Ngày có kết quả", en: "Decision date", zh: "审稿结果日期" })}
              </span>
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
              {tx(languageMode, {
                vi: "Ghi chú cá nhân (được lưu riêng trên trình duyệt này)",
                en: "Personal notes (saved locally in this browser)",
                zh: "个人备注（仅保存在当前浏览器本地）"
              })}
            </span>
            <textarea
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={tx(languageMode, {
                vi: "Ví dụ: Special issue hạn 30/05, phí APC khoảng $1200, yêu cầu abstract ≤ 200 từ...",
                en: "e.g. Special issue deadline May 30, APC ~$1200, abstract limit <= 200 words...",
                zh: "例如：专刊截稿日期 5 月 30 日，APC 约 $1200，摘要限 200 词以内..."
              })}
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
                <span>
                  {tx(languageMode, {
                    vi: "Xóa khỏi danh sách",
                    en: "Remove from list",
                    zh: "从列表移除"
                  })}
                </span>
              </button>
            ) : (
              <span className="text-[11px] text-slate-400">
                {tx(languageMode, {
                  vi: "Không cần đăng nhập",
                  en: "No sign-in required",
                  zh: "无需登录"
                })}
              </span>
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
              >
                {tx(languageMode, { vi: "Hủy", en: "Cancel", zh: "取消" })}
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer shadow-xs"
              >
                <Save size={14} />
                <span>{tx(languageMode, { vi: "Lưu ghi chú", en: "Save notes", zh: "保存备注" })}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

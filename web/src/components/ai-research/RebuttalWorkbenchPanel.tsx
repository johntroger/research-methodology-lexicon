"use client";

import React, { useState } from "react";
import { MessageSquareText, Download, Sparkles, Copy, Check } from "lucide-react";
import { tx, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import {
  parseReviewerComments,
  buildDraftResponseTemplate,
  buildRebuttalMarkdown,
  SAMPLE_REVIEWER_COMMENTS,
  type RebuttalItem,
  type RebuttalDecision,
} from "@/lib/ai-research-algorithms";
import { downloadTextFile, makeReportFilename } from "@/lib/export-report";

interface RebuttalWorkbenchPanelProps {
  languageMode: SupportedLanguage;
  onToast?: (msg: string) => void;
}

export default function RebuttalWorkbenchPanel({
  languageMode,
  onToast,
}: RebuttalWorkbenchPanelProps) {
  const [rawComments, setRawComments] = useState("");
  const [items, setItems] = useState<RebuttalItem[]>([]);
  const [copied, setCopied] = useState(false);

  const t = (vi: string, en: string, zh: string) =>
    tx(languageMode, { vi, en, zh });

  const handleParse = (source = rawComments) => {
    const parsed = parseReviewerComments(source, languageMode);
    setItems(parsed);
    if (parsed.length > 0) {
      onToast?.(
        t(
          `Đã phân loại ${parsed.length} nhận xét phản biện thành bảng Rebuttal`,
          `Parsed ${parsed.length} reviewer comments into a structured Rebuttal Matrix`,
          `已将 ${parsed.length} 条审稿意见解析为结构化回复矩阵`
        )
      );
    }
  };

  const updateItem = (id: string, patch: Partial<RebuttalItem>) => {
    setItems((prev) =>
      prev.map((it) => {
        if (it.id !== id) return it;
        const next = { ...it, ...patch };
        if (patch.decision && patch.decision !== it.decision) {
          next.draftResponse = buildDraftResponseTemplate(
            next.severity,
            patch.decision,
            languageMode
          );
        }
        return next;
      })
    );
  };

  const handleCopyMd = async () => {
    if (!items.length) return;
    try {
      await navigator.clipboard.writeText(buildRebuttalMarkdown(items));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 border border-amber-200/90 dark:border-amber-900/60 shadow-sm overflow-hidden">
      <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-amber-50/90 via-white to-orange-50/70 dark:from-amber-950/30 dark:via-slate-900 dark:to-orange-950/20 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-amber-700 dark:text-amber-400">
            <MessageSquareText size={13} />
            <span>
              {t(
                "XƯỞNG SOẠN BẢNG TRẢ LỜI PHẢN BIỆN Q1 (REBUTTAL MATRIX WORKBENCH)",
                "PEER-REVIEW RESPONSE & REBUTTAL MATRIX WORKBENCH",
                "Q1 审稿意见结构化回复工作台 (REBUTTAL MATRIX)"
              )}
            </span>
          </div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5 flex flex-wrap items-center gap-2">
            <span>
              {t(
                "Phân loại nhận xét Reviewer 1/2/3 & xuất bảng Response-to-Reviewers chuẩn R&R",
                "Triage reviewer comments & build a publication-ready Response-to-Reviewers table",
                "自动分类审稿意见并生成标准 Revise & Resubmit 逐点回复表"
              )}
            </span>
            <GlossaryLink slug="rebuttal-letter-response-to-reviewers" label="Rebuttal Matrix ↗" compact />
          </h2>
        </div>

        <button
          type="button"
          onClick={() => {
            setRawComments(SAMPLE_REVIEWER_COMMENTS);
            handleParse(SAMPLE_REVIEWER_COMMENTS);
          }}
          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300 hover:bg-amber-50 cursor-pointer shrink-0 inline-flex items-center gap-1"
        >
          <Sparkles size={12} />
          <span>{t("Nạp 3 nhận xét mẫu", "Load 3 Sample Comments", "载入 3 条示例审稿意见")}</span>
        </button>
      </div>

      <div className="p-5 sm:p-6 space-y-4">
        <textarea
          rows={4}
          value={rawComments}
          onChange={(e) => setRawComments(e.target.value)}
          placeholder={t(
            "Dán từng nhận xét của Reviewer trên mỗi dòng (VD: Reviewer 1 - Comment 1: ...)...",
            "Paste each reviewer comment on its own line (e.g., Reviewer 1 - Comment 1: ...)...",
            "每行粘贴一条审稿意见（如 Reviewer 1 - Comment 1: ...）..."
          )}
          className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-mono"
        />

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={!rawComments.trim()}
            onClick={() => handleParse()}
            className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white text-xs font-bold cursor-pointer"
          >
            {t("Phân loại & Dựng Bảng Rebuttal", "Parse & Build Rebuttal Matrix", "解析并生成回复矩阵")}
          </button>
          {items.length > 0 && (
            <>
              <button
                type="button"
                onClick={handleCopyMd}
                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
              >
                {copied ? <Check size={12} /> : <Copy size={12} />}
                <span>{copied ? t("Đã chép", "Copied", "已复制") : t("Chép Markdown", "Copy Markdown", "复制 Markdown")}</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  downloadTextFile(
                    buildRebuttalMarkdown(items),
                    makeReportFilename("response-to-reviewers", "rebuttal-matrix", "md")
                  )
                }
                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
              >
                <Download size={12} />
                <span>{t("Tải bảng (.md)", "Download (.md)", "下载回复表 (.md)")}</span>
              </button>
            </>
          )}
        </div>

        {items.length > 0 && (
          <div className="space-y-3">
            {items.map((it) => (
              <div
                key={it.id}
                className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2.5 text-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 dark:text-white">{it.reviewer}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-mono uppercase font-bold ${
                        it.severity === "major-method"
                          ? "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                          : it.severity === "theory"
                            ? "bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300"
                            : "bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      }`}
                    >
                      {it.severity}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={it.decision}
                      onChange={(e) =>
                        updateItem(it.id, { decision: e.target.value as RebuttalDecision })
                      }
                      className="px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] font-semibold"
                    >
                      <option value="accepted">{t("Tiếp thu & Chỉnh sửa", "Accepted & Revised", "完全接受并修改")}</option>
                      <option value="partial">{t("Tiếp thu một phần", "Partially Accepted", "部分接受")}</option>
                      <option value="pushback">{t("Giữ quan điểm (Lịch sự)", "Polite Pushback", "礼貌坚持原方案")}</option>
                    </select>
                    <input
                      type="text"
                      value={it.manuscriptLocation}
                      onChange={(e) => updateItem(it.id, { manuscriptLocation: e.target.value })}
                      className="px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] w-44"
                    />
                  </div>
                </div>
                <p className="text-slate-600 dark:text-slate-300 italic">&ldquo;{it.comment}&rdquo;</p>
                <textarea
                  rows={3}
                  value={it.draftResponse}
                  onChange={(e) => updateItem(it.id, { draftResponse: e.target.value })}
                  className="w-full p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-serif leading-relaxed"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

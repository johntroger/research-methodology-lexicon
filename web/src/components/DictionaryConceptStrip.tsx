"use client";

import React from "react";
import { BookOpen, ArrowUpRight } from "lucide-react";
import { tx, withLocalePrefix, type SupportedLanguage } from "@/lib/i18n";
import type { DictionaryLinkItem } from "@/lib/dictionary-links";

interface DictionaryConceptStripProps {
  items: DictionaryLinkItem[];
  languageMode: SupportedLanguage;
  accent?: "purple" | "cyan" | "amber" | "blue" | "teal" | "emerald";
  titleVi?: string;
  titleEn?: string;
  titleZh?: string;
  compact?: boolean;
}

const ACCENT_STYLES = {
  purple: {
    box: "bg-purple-50/60 dark:bg-purple-950/20 border-purple-200/80 dark:border-purple-900/50",
    label: "text-purple-700 dark:text-purple-300",
    chip: "bg-white dark:bg-slate-900 border-purple-200/90 dark:border-purple-800/80 text-purple-900 dark:text-purple-100 hover:bg-purple-600 hover:text-white hover:border-purple-600",
  },
  cyan: {
    box: "bg-cyan-50/60 dark:bg-cyan-950/20 border-cyan-200/80 dark:border-cyan-900/50",
    label: "text-cyan-700 dark:text-cyan-300",
    chip: "bg-white dark:bg-slate-900 border-cyan-200/90 dark:border-cyan-800/80 text-cyan-900 dark:text-cyan-100 hover:bg-cyan-600 hover:text-white hover:border-cyan-600",
  },
  amber: {
    box: "bg-amber-50/60 dark:bg-amber-950/20 border-amber-200/80 dark:border-amber-900/50",
    label: "text-amber-700 dark:text-amber-300",
    chip: "bg-white dark:bg-slate-900 border-amber-200/90 dark:border-amber-800/80 text-amber-950 dark:text-amber-100 hover:bg-amber-600 hover:text-white hover:border-amber-600",
  },
  blue: {
    box: "bg-blue-50/60 dark:bg-blue-950/20 border-blue-200/80 dark:border-blue-900/50",
    label: "text-blue-700 dark:text-blue-300",
    chip: "bg-white dark:bg-slate-900 border-blue-200/90 dark:border-blue-800/80 text-blue-900 dark:text-blue-100 hover:bg-blue-600 hover:text-white hover:border-blue-600",
  },
  teal: {
    box: "bg-teal-50/60 dark:bg-teal-950/20 border-teal-200/80 dark:border-teal-900/50",
    label: "text-teal-700 dark:text-teal-300",
    chip: "bg-white dark:bg-slate-900 border-teal-200/90 dark:border-teal-800/80 text-teal-900 dark:text-teal-100 hover:bg-teal-600 hover:text-white hover:border-teal-600",
  },
  emerald: {
    box: "bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-200/80 dark:border-emerald-900/50",
    label: "text-emerald-700 dark:text-emerald-300",
    chip: "bg-white dark:bg-slate-900 border-emerald-200/90 dark:border-emerald-800/80 text-emerald-900 dark:text-emerald-100 hover:bg-emerald-600 hover:text-white hover:border-emerald-600",
  },
};

export default function DictionaryConceptStrip({
  items,
  languageMode,
  accent = "blue",
  titleVi = "Khái niệm liên kết Từ điển:",
  titleEn = "Linked Dictionary Concepts:",
  titleZh = "关联词典术语：",
  compact = false,
}: DictionaryConceptStripProps) {
  if (!items || items.length === 0) return null;
  const styles = ACCENT_STYLES[accent];

  return (
    <div
      className={`rounded-xl border ${styles.box} ${
        compact ? "px-3 py-2" : "px-4 py-3"
      } flex flex-wrap items-center gap-2`}
    >
      <span
        className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide shrink-0 ${styles.label}`}
      >
        <BookOpen size={13} />
        <span>{tx(languageMode, { vi: titleVi, en: titleEn, zh: titleZh })}</span>
      </span>
      <div className="flex flex-wrap items-center gap-1.5">
        {items.map((item) => {
          const label =
            languageMode === "en"
              ? item.labelEn
              : languageMode === "zh"
                ? item.labelZh
                : item.labelVi;
          return (
            <a
              key={item.slug}
              href={withLocalePrefix(`/tra-cuu-tu-dien/${item.slug}`, languageMode)}
              target="_blank"
              rel="noopener noreferrer"
              title={tx(languageMode, {
                vi: "Mở từ điển (tab mới) để không mất dữ liệu đang thao tác",
                en: "Open dictionary in a new tab without losing current workspace state",
                zh: "在新标签页打开词典，不丢失当前操作进度",
              })}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition ${styles.chip}`}
            >
              <span>{label}</span>
              <ArrowUpRight size={11} className="opacity-70" />
            </a>
          );
        })}
      </div>
    </div>
  );
}

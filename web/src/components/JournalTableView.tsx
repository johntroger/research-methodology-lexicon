"use client";

import React from "react";
import {
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
  FileText,
  BarChart3,
  GitCompare,
  Bookmark,
  BookmarkCheck,
  NotebookPen,
  XCircle
} from "lucide-react";
import type { JournalItemResult } from "@/lib/journal-search";
import {
  evaluateJournalCriteria,
  getJournalKey,
  JournalCriteria,
  SavedJournalEntry,
  SubmissionStatus,
  SUBMISSION_STATUS_META
} from "@/lib/journal-storage";
import { getJournalStrings, JournalLang } from "@/lib/journal-i18n";
import { tx } from "@/lib/i18n";

const SUBMISSION_STATUS_ZH: Record<SubmissionStatus, string> = {
  interested: "关注中",
  drafting: "撰写中",
  submitted: "已投稿",
  revising: "修改中 (R&R)",
  accepted: "已录用",
  rejected: "已拒稿"
};

interface JournalTableViewProps {
  items: JournalItemResult[];
  languageMode: JournalLang;
  compareKeys: Set<string>;
  compareFull: boolean;
  savedMap: Map<string, SavedJournalEntry>;
  criteria: JournalCriteria;
  onToggleCompare: (item: JournalItemResult) => void;
  onToggleSave: (item: JournalItemResult) => void;
  onOpenTracker: (item: JournalItemResult) => void;
  onOpenInsights: (item: JournalItemResult) => void;
  onOpenDossier: (item: JournalItemResult) => void;
}

export default function JournalTableView({
  items,
  languageMode,
  compareKeys,
  compareFull,
  savedMap,
  criteria,
  onToggleCompare,
  onToggleSave,
  onOpenTracker,
  onOpenInsights,
  onOpenDossier
}: JournalTableViewProps) {
  const s = getJournalStrings(languageMode);

  const renderIntegrityBadge = (item: JournalItemResult) => {
    if (item.openalexOnly) {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700 whitespace-nowrap">
          <ShieldAlert size={11} />
          {s.tblUnverified}
        </span>
      );
    }
    if (item.status === "discontinued") {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-300 border border-red-200 dark:border-red-900 whitespace-nowrap">
          <AlertTriangle size={11} />
          {s.tblDisc}
        </span>
      );
    }
    if (item.status === "wos_delisted") {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-300 border border-red-200 dark:border-red-900 whitespace-nowrap">
          <AlertTriangle size={11} />
          {s.tblWosDel}
        </span>
      );
    }
    if (item.status === "hijacked") {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold bg-rose-600 text-white whitespace-nowrap">
          <AlertTriangle size={11} />
          {s.tblHijacked}
        </span>
      );
    }
    if (item.status === "predatory" || (item.retraction && item.retraction.count >= 5)) {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200 dark:border-amber-900 whitespace-nowrap">
          <ShieldAlert size={11} />
          {s.tblWarning}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900 whitespace-nowrap">
        <CheckCircle2 size={11} />
        {s.tblSafe}
      </span>
    );
  };

  return (
    <div className="rounded-2xl bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-xs border-collapse min-w-[920px]">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <th className="text-left px-4 py-3 w-[34%]">{s.tblJournal}</th>
              <th className="text-left px-3 py-3">{s.tblIntegrity}</th>
              <th className="text-left px-3 py-3">{s.tblScopus}</th>
              <th className="text-center px-3 py-3">{s.tblAbdc}</th>
              <th className="text-left px-3 py-3">{s.tblHdgs}</th>
              <th className="text-center px-3 py-3">{s.tblRetractions}</th>
              <th className="text-right px-4 py-3">{s.tblActions}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800/80">
            {items.map((item) => {
              const key = getJournalKey(item);
              const isCompared = compareKeys.has(key);
              const savedEntry = savedMap.get(key);
              const ev = evaluateJournalCriteria(item, criteria);
              const retractions = item.retraction?.count ?? 0;

              return (
                <tr
                  key={item.id}
                  className="hover:bg-slate-50/90 dark:hover:bg-slate-900/50 transition-colors group"
                >
                  {/* Journal */}
                  <td className="px-4 py-3 align-top">
                    <button
                      onClick={() => onOpenDossier(item)}
                      className="text-left font-bold text-[13px] text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition cursor-pointer leading-snug"
                    >
                      {item.title}
                    </button>
                    <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-slate-500 dark:text-slate-400">
                      <span className="font-mono text-slate-600 dark:text-slate-300">
                        {item.issn || "N/A"}
                      </span>
                      {item.publisher && (
                        <span className="truncate max-w-[230px]" title={item.publisher}>
                          • {item.publisher}
                        </span>
                      )}
                      {item.country && <span>({item.country})</span>}
                    </div>
                    {(ev.active || savedEntry) && (
                      <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                        {ev.active && (
                          <span
                            title={ev.pass ? s.cardCriteriaPass : ev.failures.join(" • ")}
                            className={`inline-flex items-center gap-1 px-1.5 py-0.2 rounded text-[10px] font-semibold border ${
                              ev.pass
                                ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800"
                                : "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800"
                            }`}
                          >
                            {ev.pass ? <CheckCircle2 size={10} /> : <XCircle size={10} />}
                            {ev.pass ? s.cardCriteriaPass : s.cardCriteriaFail}
                          </span>
                        )}
                        {savedEntry && (
                          <span
                            className={`px-1.5 py-0.2 rounded text-[10px] font-semibold border ${SUBMISSION_STATUS_META[savedEntry.submissionStatus].badgeClass}`}
                          >
                            {tx(languageMode, {
                              vi: SUBMISSION_STATUS_META[savedEntry.submissionStatus].labelVi,
                              en: SUBMISSION_STATUS_META[savedEntry.submissionStatus].labelEn,
                              zh: SUBMISSION_STATUS_ZH[savedEntry.submissionStatus]
                            })}
                          </span>
                        )}
                      </div>
                    )}
                  </td>

                  {/* Integrity */}
                  <td className="px-3 py-3 align-top">{renderIntegrityBadge(item)}</td>

                  {/* Scopus / SJR */}
                  <td className="px-3 py-3 align-top whitespace-nowrap">
                    {item.scopus?.quartile ? (
                      <div className="space-y-0.5">
                        <span
                          className={`inline-block px-2 py-0.5 rounded text-[11px] font-bold ${
                            item.scopus.quartile === "Q1"
                              ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                              : item.scopus.quartile === "Q2"
                              ? "bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300"
                              : item.scopus.quartile === "Q3"
                              ? "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
                              : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                          }`}
                        >
                          {item.scopus.quartile}
                        </span>
                        {item.scopus.sjr !== undefined && (
                          <div className="font-mono text-[10px] text-slate-500">
                            SJR {item.scopus.sjr}
                          </div>
                        )}
                      </div>
                    ) : item.openalexOnly?.twoYearMeanCitedness !== null &&
                      item.openalexOnly?.twoYearMeanCitedness !== undefined ? (
                      <div className="font-mono text-[10px] text-slate-500">
                        2y: {item.openalexOnly.twoYearMeanCitedness}
                      </div>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </td>

                  {/* ABDC */}
                  <td className="px-3 py-3 align-top text-center whitespace-nowrap">
                    {item.abdc?.rating ? (
                      <span className="inline-block px-2 py-0.5 rounded bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 font-bold text-[11px]">
                        {item.abdc.rating}
                      </span>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </td>

                  {/* HĐGSNN */}
                  <td className="px-3 py-3 align-top whitespace-nowrap">
                    {item.hdgsnn?.maxPoints && item.hdgsnn.maxPoints !== "N/A" ? (
                      <div
                        title={item.hdgsnn.councils
                          .map((c) => `${c.council}: ${c.points}`)
                          .join(" | ")}
                      >
                        <span className="font-bold text-indigo-700 dark:text-indigo-300 font-mono">
                          {item.hdgsnn.maxPoints}
                          {tx(languageMode, { vi: "đ", en: " pt", zh: " 分" })}
                        </span>
                        <div className="text-[10px] text-slate-500 truncate max-w-[140px]">
                          {item.hdgsnn.councils[0]?.council}
                          {item.hdgsnn.councils.length > 1
                            ? ` +${item.hdgsnn.councils.length - 1}`
                            : ""}
                        </div>
                      </div>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </td>

                  {/* Retractions */}
                  <td className="px-3 py-3 align-top text-center font-mono whitespace-nowrap">
                    {retractions > 0 ? (
                      <span
                        className={`px-1.5 py-0.5 rounded text-[11px] font-bold ${
                          retractions >= 5
                            ? "bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"
                            : "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300"
                        }`}
                      >
                        {retractions}
                      </span>
                    ) : (
                      <span className="text-slate-400">0</span>
                    )}
                  </td>

                  {/* Actions */}
                  <td className="px-4 py-3 align-top text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1">
                      <button
                        onClick={() => onOpenDossier(item)}
                        title={s.tblDossier}
                        className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-blue-600 hover:border-blue-400 transition cursor-pointer"
                      >
                        <FileText size={13} />
                      </button>
                      <button
                        onClick={() => onOpenInsights(item)}
                        title={s.cardInsightsBtn}
                        className="p-1.5 rounded-lg border border-teal-200 dark:border-teal-800 bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300 hover:bg-teal-100 transition cursor-pointer"
                      >
                        <BarChart3 size={13} />
                      </button>
                      <button
                        onClick={() => onToggleCompare(item)}
                        disabled={!isCompared && compareFull}
                        title={isCompared ? s.cardComparing : s.cardCompare}
                        className={`p-1.5 rounded-lg border transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                          isCompared
                            ? "bg-indigo-600 text-white border-indigo-600"
                            : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400 hover:text-indigo-600"
                        }`}
                      >
                        <GitCompare size={13} />
                      </button>
                      <button
                        onClick={() => onToggleSave(item)}
                        title={savedEntry ? s.cardSaved : s.cardSave}
                        className={`p-1.5 rounded-lg border transition cursor-pointer ${
                          savedEntry
                            ? "bg-amber-500 text-white border-amber-500"
                            : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-400 hover:text-amber-600"
                        }`}
                      >
                        {savedEntry ? <BookmarkCheck size={13} /> : <Bookmark size={13} />}
                      </button>
                      <button
                        onClick={() => onOpenTracker(item)}
                        title={s.cardNotes}
                        className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:border-blue-400 hover:text-blue-600 transition cursor-pointer"
                      >
                        <NotebookPen size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

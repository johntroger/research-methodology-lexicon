"use client";

import React, { useMemo, useState } from "react";
import { Users, Upload, Download, CheckCircle2, AlertTriangle } from "lucide-react";
import { tx, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import { ScreeningDoc } from "@/lib/marketing-lab-algorithms";
import {
  ScreeningDecisionValue,
  computeCohensKappa,
} from "@/lib/research-lab-algorithms";

interface DualKappaPanelProps {
  languageMode: SupportedLanguage;
  docs: ScreeningDoc[];
  reviewerADecisions: Record<string, ScreeningDecisionValue>;
  onResolveConflict: (docId: string, verdict: "include" | "exclude") => void;
  onToast: (msg: string) => void;
}

export default function DualKappaPanel({
  languageMode,
  docs,
  reviewerADecisions,
  onResolveConflict,
  onToast,
}: DualKappaPanelProps) {
  const t = (vi: string, en: string, zh: string) =>
    tx(languageMode, { vi, en, zh });

  const [reviewerBDecisions, setReviewerBDecisions] = useState<
    Record<string, ScreeningDecisionValue>
  >({});

  const kappa = useMemo(
    () => computeCohensKappa(reviewerADecisions, reviewerBDecisions, docs),
    [reviewerADecisions, reviewerBDecisions, docs]
  );

  const handleExportReviewerA = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      role: "Reviewer-A",
      decisions: reviewerADecisions,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "screening_reviewer_A.json";
    a.click();
    URL.revokeObjectURL(url);
    onToast(
      t(
        "Đã xuất file quyết định Reviewer A (.json)",
        "Exported Reviewer A decisions (.json)",
        "已导出评审员 A 筛选结果（.json）"
      )
    );
  };

  const handleUploadReviewerB = async (files: FileList | null) => {
    if (!files || !files[0]) return;
    try {
      const text = await files[0].text();
      const parsed = JSON.parse(text);
      const dec = parsed?.decisions || parsed;
      if (dec && typeof dec === "object") {
        setReviewerBDecisions(dec);
        onToast(
          t(
            "Đã nạp quyết định của Reviewer B và tính Cohen's κ!",
            "Loaded Reviewer B decisions and computed Cohen's κ!",
            "已加载评审员 B 的决定并计算 Cohen's κ！"
          )
        );
      }
    } catch {
      onToast(t("File JSON không hợp lệ", "Invalid JSON file", "无效的 JSON 文件"));
    }
  };

  const handleSimulateReviewerB = () => {
    const decidedEntries = Object.entries(reviewerADecisions).filter(
      ([, v]) => v === "include" || v === "exclude"
    );
    if (decidedEntries.length < 3) {
      onToast(
        t(
          "Hãy sàng lọc ít nhất 3 bài trước khi chạy mô phỏng Reviewer B",
          "Screen at least 3 papers first to simulate Reviewer B",
          "请先至少筛选 3 篇文献再模拟评审员 B"
        )
      );
      return;
    }
    const sim: Record<string, ScreeningDecisionValue> = {};
    decidedEntries.forEach(([id, v], idx) => {
      // Flip ~15% to demonstrate conflict resolution & realistic Kappa (~0.70)
      if (idx % 6 === 2) {
        sim[id] = v === "include" ? "exclude" : "include";
      } else {
        sim[id] = v;
      }
    });
    setReviewerBDecisions(sim);
    onToast(
      t(
        "Đã mô phỏng quyết định độc lập của Reviewer B!",
        "Simulated independent Reviewer B decisions!",
        "已模拟评审员 B 的独立盲审结果！"
      )
    );
  };

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 border border-indigo-200/90 dark:border-indigo-900/60 p-5 shadow-sm space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-indigo-700 dark:text-indigo-400">
            <Users size={13} />
            <span>
              {t(
                "Sàng lọc Độc lập 2 Tác giả · Độ tin cậy Liên đánh giá (IRR)",
                "Dual-Reviewer Blind Screening · Inter-Rater Reliability",
                "双评审独立盲审 · 评审者间信度（IRR）"
              )}
            </span>
          </div>
          <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white mt-0.5 flex flex-wrap items-center gap-2">
            <span>
              {t(
                "Đối chiếu Cohen's Kappa (κ) & Giải quyết Tranh chấp (Conflict Resolver)",
                "Cohen's Kappa (κ) Calculator & Conflict Resolver",
                "Cohen's Kappa (κ) 计算器与冲突仲裁台"
              )}
            </span>
            <GlossaryLink slug="cohens-kappa-coefficient" label="Cohen's κ ↗" compact />
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExportReviewerA}
            className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
          >
            <Download size={12} />
            {t("Xuất file Reviewer A", "Export Reviewer A", "导出评审员 A")}
          </button>
          <label className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer">
            <Upload size={12} />
            {t("Nạp JSON Reviewer B", "Import Reviewer B", "导入评审员 B")}
            <input
              type="file"
              accept=".json"
              className="hidden"
              onChange={(e) => handleUploadReviewerB(e.target.files)}
            />
          </label>
          <button
            type="button"
            onClick={handleSimulateReviewerB}
            className="px-3 py-1.5 rounded-lg border border-indigo-300 dark:border-indigo-700 text-indigo-700 dark:text-indigo-300 text-xs font-bold cursor-pointer hover:bg-indigo-50 dark:hover:bg-indigo-950/50"
          >
            {t("Mô phỏng Reviewer B", "Simulate Reviewer B", "模拟评审员 B")}
          </button>
        </div>
      </div>

      {kappa.overlapCount > 0 && (
        <div className="space-y-4 pt-2 border-t border-slate-200 dark:border-slate-800">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900">
              <div className="font-serif text-2xl font-bold text-indigo-700 dark:text-indigo-300">
                {kappa.kappa}
              </div>
              <div className="text-[11px] font-semibold text-indigo-800 dark:text-indigo-200">
                Cohen&apos;s κ
              </div>
            </div>
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900">
              <div className="font-serif text-2xl font-bold text-emerald-700 dark:text-emerald-300">
                {kappa.observedAgreement}%
              </div>
              <div className="text-[11px] font-semibold text-emerald-800 dark:text-emerald-200">
                {t("Đồng thuận (Po)", "Agreement (Po)", "一致率 (Po)")}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div className="font-serif text-2xl font-bold text-slate-800 dark:text-white">
                {kappa.overlapCount}
              </div>
              <div className="text-[11px] font-semibold text-slate-500">
                {t("Bài đối chiếu", "Shared Papers", "重叠文献数")}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900">
              <div className="font-serif text-2xl font-bold text-amber-700 dark:text-amber-300">
                {kappa.conflicts.length}
              </div>
              <div className="text-[11px] font-semibold text-amber-800 dark:text-amber-200">
                {t("Bất đồng (Conflicts)", "Conflicts", "冲突文献")}
              </div>
            </div>
          </div>

          <div className="text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5">
            {kappa.kappa >= 0.61 ? (
              <CheckCircle2 size={14} className="text-emerald-600" />
            ) : (
              <AlertTriangle size={14} className="text-amber-600" />
            )}
            <span>
              {t("Đánh giá Landis & Koch:", "Landis & Koch Band:", "Landis & Koch 评级：")}{" "}
              {t(kappa.bandVi, kappa.bandEn, kappa.bandZh)}
            </span>
          </div>

          {kappa.conflicts.length > 0 && (
            <div className="space-y-2">
              <div className="text-xs font-bold text-amber-700 dark:text-amber-400">
                {t(
                  "Danh sách bài bất đồng cần chốt quyết định cuối:",
                  "Conflicting papers to resolve:",
                  "待仲裁的冲突文献："
                )}
              </div>
              {kappa.conflicts.map((c) => (
                <div
                  key={c.id}
                  className="p-3 rounded-xl border border-amber-200 dark:border-amber-900/70 bg-amber-50/40 dark:bg-amber-950/20 flex flex-wrap items-center justify-between gap-2 text-xs"
                >
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-slate-900 dark:text-white">
                      {c.title}
                    </div>
                    <div className="font-mono text-[11px] text-slate-500 mt-0.5">
                      Reviewer A: <strong>{c.reviewerA}</strong> · Reviewer B:{" "}
                      <strong>{c.reviewerB}</strong>
                    </div>
                  </div>
                  <div className="flex gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        onResolveConflict(c.id, "include");
                        setReviewerBDecisions((prev) => ({ ...prev, [c.id]: "include" }));
                      }}
                      className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-bold cursor-pointer"
                    >
                      {t("Chốt Chọn", "Final Include", "最终纳入")}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onResolveConflict(c.id, "exclude");
                        setReviewerBDecisions((prev) => ({ ...prev, [c.id]: "exclude" }));
                      }}
                      className="px-2.5 py-1 rounded-lg bg-rose-600 text-white font-bold cursor-pointer"
                    >
                      {t("Chốt Loại", "Final Exclude", "最终排除")}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}

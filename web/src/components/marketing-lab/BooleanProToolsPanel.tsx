"use client";

import React, { useMemo, useState } from "react";
import {
  Wand2,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Plus,
  GitCompare,
  Download,
  Copy,
  Check,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { tx, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import { DatabaseSyntax } from "@/lib/marketing-lab-data";
import { BooleanLintResult } from "@/lib/marketing-lab-algorithms";
import {
  autoFixBooleanQuery,
  detectUkUsAndMorphVariants,
  evaluatePress2015Checklist,
  buildPrismaSearchTableMarkdown,
  buildPrismaSearchTableLatex,
} from "@/lib/research-boolean-pro";

interface BooleanProToolsPanelProps {
  languageMode: SupportedLanguage;
  queryText: string;
  targetDb: DatabaseSyntax;
  lint: BooleanLintResult;
  yearFrom: number;
  yearTo: number;
  currentLiveHits: number | null;
  onChangeQueryText: (q: string) => void;
  onToast: (msg: string) => void;
}

function downloadText(content: string, filename: string, mime = "text/plain;charset=utf-8;") {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function BooleanProToolsPanel({
  languageMode,
  queryText,
  targetDb,
  lint,
  yearFrom,
  yearTo,
  currentLiveHits,
  onChangeQueryText,
  onToast,
}: BooleanProToolsPanelProps) {
  const t = (vi: string, en: string, zh: string) =>
    tx(languageMode, { vi, en, zh });

  const [lastFixNotes, setLastFixNotes] = useState<string[]>([]);
  const [snapshotA, setSnapshotA] = useState<{
    query: string;
    hits: number | null;
    savedAt: string;
  } | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const missingVariants = useMemo(
    () => detectUkUsAndMorphVariants(queryText),
    [queryText]
  );

  const pressAudit = useMemo(
    () =>
      evaluatePress2015Checklist(
        queryText,
        lint,
        missingVariants.length,
        yearFrom,
        yearTo
      ),
    [queryText, lint, missingVariants.length, yearFrom, yearTo]
  );

  const handleAutoFix = () => {
    const res = autoFixBooleanQuery(queryText, targetDb);
    onChangeQueryText(res.fixedQuery);
    const notes =
      languageMode === "vi"
        ? res.changesVi
        : languageMode === "zh"
          ? res.changesZh
          : res.changesEn;
    setLastFixNotes(notes);
    onToast(notes[0] || t("Đã sửa cú pháp!", "Auto-fixed query!", "已自动修复检索式！"));
  };

  const handleInsertVariant = (found: string, missingVariant: string) => {
    const escaped = found.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const quotedRegex = new RegExp(`"${escaped}"`, "i");
    const bareRegex = new RegExp(`\\b${escaped}\\b`, "i");
    const replacement = missingVariant.includes(" ")
      ? `"${missingVariant}"`
      : `"${missingVariant}"`;

    let next = queryText;
    if (quotedRegex.test(queryText)) {
      next = queryText.replace(quotedRegex, `("${found}" OR ${replacement})`);
    } else if (bareRegex.test(queryText)) {
      next = queryText.replace(bareRegex, `("${found}" OR ${replacement})`);
    } else {
      next = `${queryText.trim()} OR ${replacement}`;
    }
    onChangeQueryText(next);
    onToast(
      t(
        `Đã chèn biến thể ${replacement} vào chuỗi Boolean!`,
        `Inserted variant ${replacement} into Boolean query!`,
        `已将拼写变体 ${replacement} 插入检索式！`
      )
    );
  };

  const handleSaveSnapshotA = () => {
    if (!queryText.trim()) return;
    setSnapshotA({
      query: queryText.trim(),
      hits: currentLiveHits,
      savedAt: new Date().toLocaleTimeString(),
    });
    onToast(
      t(
        "Đã lưu mốc Query A (Baseline) — giờ bạn có thể sửa chuỗi để so sánh A/B!",
        "Saved Query A (Baseline) — edit your query and re-run to compare A/B!",
        "已保存检索式 A 基准 — 现在修改检索式并重新运行即可对比 A/B！"
      )
    );
  };

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      onToast(t("Đã sao chép!", "Copied!", "已复制！"));
      setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      onToast(t("Không thể sao chép", "Copy failed", "复制失败"));
    }
  };

  const deltaHits =
    snapshotA && snapshotA.hits !== null && currentLiveHits !== null
      ? currentLiveHits - snapshotA.hits
      : null;
  const deltaPct =
    deltaHits !== null && snapshotA?.hits && snapshotA.hits > 0
      ? Number(((deltaHits / snapshotA.hits) * 100).toFixed(1))
      : null;

  return (
    <div className="space-y-5 mt-5">
      {/* Row 1: 1-Click Auto-Fixer + UK/US Variant Assistant + Query A/B Diff */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Auto-Fix & UK/US Variants */}
        <div className="lg:col-span-7 rounded-2xl bg-slate-50/80 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-bold text-slate-800 dark:text-slate-200 inline-flex items-center gap-1.5">
              <Wand2 size={14} className="text-purple-600" />
              <span>
                {t(
                  "Sửa lỗi Cú pháp 1 Chạm & Mở rộng Biến thể Anh–Mỹ / Gạch nối",
                  "1-Click Syntax Auto-Fix & UK/US Spelling Assistant",
                  "一键语法修复与英美拼写/连字符变体补全"
                )}
              </span>
            </div>
            <button
              type="button"
              onClick={handleAutoFix}
              disabled={!queryText.trim()}
              className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-700 disabled:opacity-40 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles size={12} />
              <span>{t("Tự động sửa lỗi (Auto-Fix)", "Auto-Fix Query", "一键修复语法")}</span>
            </button>
          </div>

          {lastFixNotes.length > 0 && (
            <div className="p-2.5 rounded-xl bg-purple-50/70 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-900 text-[11px] text-purple-900 dark:text-purple-200 space-y-0.5">
              {lastFixNotes.map((n, i) => (
                <div key={i} className="flex items-start gap-1.5">
                  <CheckCircle2 size={12} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span>{n}</span>
                </div>
              ))}
            </div>
          )}

          {/* Missing UK/US Variants */}
          <div className="space-y-1.5">
            <div className="text-[11px] font-semibold text-slate-500">
              {missingVariants.length > 0
                ? t(
                    `Phát hiện ${missingVariants.length} biến thể chính tả Anh–Mỹ / gạch nối bị thiếu (bấm để chèn OR):`,
                    `Detected ${missingVariants.length} missing UK/US or hyphenation variant(s) (click to insert OR):`,
                    `检测到缺失 ${missingVariants.length} 个英美拼写/连字符变体（点击一键补全 OR）：`
                  )
                : t(
                    "Không phát hiện thiếu biến thể Anh–Mỹ phổ biến (VD: behavior/behaviour, organization/organisation, e-commerce/ecommerce).",
                    "No missing common UK/US or hyphenation variants detected.",
                    "未检测到遗漏的常见英美拼写或连字符变体。"
                  )}
            </div>
            {missingVariants.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {missingVariants.map((v) => (
                  <button
                    key={`${v.found}-${v.missingVariant}`}
                    type="button"
                    onClick={() => handleInsertVariant(v.found, v.missingVariant)}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold bg-amber-50 dark:bg-amber-950/50 text-amber-900 dark:text-amber-200 border border-amber-200 dark:border-amber-800 hover:border-amber-500 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Plus size={11} />
                    <span>
                      {v.found} → <strong>{v.missingVariant}</strong>
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Query A/B Sensitivity Comparator */}
        <div className="lg:col-span-5 rounded-2xl bg-slate-50/80 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-bold text-slate-800 dark:text-slate-200 inline-flex items-center gap-1.5">
              <GitCompare size={14} className="text-teal-600" />
              <span>
                {t("So sánh A/B Độ nhạy (Query A vs B)", "Query A/B Sensitivity Diff", "检索式 A/B 灵敏度对比")}
              </span>
            </div>
            <button
              type="button"
              onClick={handleSaveSnapshotA}
              disabled={!queryText.trim()}
              className="px-2.5 py-1 rounded-lg bg-teal-600 hover:bg-teal-700 disabled:opacity-40 text-white text-[11px] font-bold cursor-pointer"
            >
              {t("Lưu mốc Query A", "Pin Query A", "固定基准 A")}
            </button>
          </div>

          {!snapshotA ? (
            <p className="text-[11px] text-slate-500 leading-relaxed">
              {t(
                "Bấm 'Lưu mốc Query A' sau khi chạy thử OpenAlex, sau đó thêm/bớt từ khóa để đo chính xác mức tăng giảm số bài (Δ Hits).",
                "Click 'Pin Query A' after a Live OpenAlex search, then refine your query and re-run to measure exact Δ Hits.",
                "运行 OpenAlex 实时检索后点击“固定基准 A”，再调整检索词重跑即可精准对比命中量变化（Δ Hits）。"
              )}
            </p>
          ) : (
            <div className="space-y-2 text-xs">
              <div className="grid grid-cols-2 gap-2">
                <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div className="text-[10px] font-mono text-slate-400">
                    QUERY A ({snapshotA.savedAt})
                  </div>
                  <div className="font-serif text-lg font-bold text-slate-800 dark:text-white">
                    {snapshotA.hits !== null ? snapshotA.hits.toLocaleString() : "—"}
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-teal-200 dark:border-teal-900">
                  <div className="text-[10px] font-mono text-teal-600">QUERY B (CURRENT)</div>
                  <div className="font-serif text-lg font-bold text-teal-700 dark:text-teal-300 flex items-baseline gap-1.5">
                    <span>
                      {currentLiveHits !== null ? currentLiveHits.toLocaleString() : "—"}
                    </span>
                    {deltaHits !== null && (
                      <span
                        className={`text-[11px] font-mono ${
                          deltaHits > 0
                            ? "text-emerald-600"
                            : deltaHits < 0
                              ? "text-rose-600"
                              : "text-slate-400"
                        }`}
                      >
                        ({deltaHits > 0 ? `+${deltaHits}` : deltaHits}
                        {deltaPct !== null ? ` / ${deltaPct > 0 ? `+${deltaPct}%` : `${deltaPct}%`}` : ""})
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  onChangeQueryText(snapshotA.query);
                  onToast(t("Đã khôi phục về Query A", "Restored Query A", "已恢复至基准检索式 A"));
                }}
                className="text-[11px] font-semibold text-teal-700 dark:text-teal-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw size={11} />
                {t("Khôi phục về Query A", "Restore Query A", "恢复检索式 A")}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Row 2: PRESS 2015 Automated Peer-Review Scorecard + PRISMA-S Export */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-indigo-200/90 dark:border-indigo-900/60 p-5 space-y-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white inline-flex items-center gap-2 flex-wrap">
              <ShieldCheck size={18} className="text-indigo-600" />
              <span>
                {t(
                  "Kiểm định Chuẩn PRESS 2015 (6 Trụ cột) & Xuất Bảng PRISMA-S 6 CSDL",
                  "PRESS 2015 Peer-Review Audit (6 Pillars) & PRISMA-S Table Export",
                  "PRESS 2015 检索策略审计（6 维度）与 PRISMA-S 6 库表格导出"
                )}
              </span>
              <GlossaryLink slug="press-2015-search-peer-review" label="PRESS 2015 ↗" compact />
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`px-2.5 py-1 rounded-full text-xs font-mono font-bold ${
                pressAudit.score >= 80
                  ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                  : pressAudit.score >= 60
                    ? "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                    : "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
              }`}
            >
              PRESS: {pressAudit.score}/100
            </span>
            <button
              type="button"
              disabled={!queryText.trim()}
              onClick={() =>
                handleCopy(
                  "prisma-md",
                  buildPrismaSearchTableMarkdown(queryText, yearFrom, yearTo, currentLiveHits)
                )
              }
              className="px-2.5 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 disabled:opacity-40 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              {copiedKey === "prisma-md" ? <Check size={12} /> : <Copy size={12} />}
              PRISMA-S MD
            </button>
            <button
              type="button"
              disabled={!queryText.trim()}
              onClick={() => {
                downloadText(
                  buildPrismaSearchTableLatex(queryText, yearFrom, yearTo),
                  "prisma_s_search_strategies.tex"
                );
                onToast(
                  t(
                    "Đã tải bảng PRISMA-S LaTeX booktabs!",
                    "Exported PRISMA-S LaTeX table!",
                    "已导出 PRISMA-S LaTeX 表格！"
                  )
                );
              }}
              className="px-2.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <Download size={12} />
              PRISMA-S LaTeX
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
          {pressAudit.items.map((item) => (
            <div
              key={item.id}
              className={`p-3 rounded-xl border space-y-1 ${
                item.status === "pass"
                  ? "bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/60"
                  : item.status === "warn"
                    ? "bg-amber-50/40 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900/60"
                    : "bg-rose-50/40 dark:bg-rose-950/20 border-rose-200 dark:border-rose-900/60"
              }`}
            >
              <div className="flex items-center justify-between gap-2 font-bold text-slate-900 dark:text-white">
                <span>{t(item.pillarVi, item.pillarEn, item.pillarZh)}</span>
                {item.status === "pass" ? (
                  <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                ) : item.status === "warn" ? (
                  <AlertTriangle size={14} className="text-amber-600 shrink-0" />
                ) : (
                  <XCircle size={14} className="text-rose-600 shrink-0" />
                )}
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
                {t(item.noteVi, item.noteEn, item.noteZh)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

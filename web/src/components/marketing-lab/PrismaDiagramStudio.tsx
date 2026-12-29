"use client";

import React, { useMemo, useState, useEffect } from "react";
import {
  Download,
  Copy,
  Check,
  FileCode2,
  Image as ImageIcon,
  Plus,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
} from "lucide-react";
import { tx, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import {
  PrismaFlowState,
  buildPrisma2020Svg,
  buildPrisma2020Mermaid,
  buildPrisma2020Tikz,
} from "@/lib/research-lab-algorithms";

interface PrismaDiagramStudioProps {
  languageMode: SupportedLanguage;
  initialIdentified?: number;
  initialDuplicates?: number;
  initialAutomationIneligible?: number;
  initialRetracted?: number;
  initialIncluded?: number;
  initialExcluded?: number;
  onToast: (msg: string) => void;
}

function downloadBlob(content: string | Blob, filename: string, mime?: string) {
  const blob =
    content instanceof Blob
      ? content
      : new Blob([content], { type: mime || "text/plain;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function PrismaDiagramStudio({
  languageMode,
  initialIdentified = 0,
  initialDuplicates = 0,
  initialAutomationIneligible = 0,
  initialRetracted = 0,
  initialIncluded = 0,
  initialExcluded = 0,
  onToast,
}: PrismaDiagramStudioProps) {
  const t = (vi: string, en: string, zh: string) =>
    tx(languageMode, { vi, en, zh });

  const [state, setState] = useState<PrismaFlowState>({
    template: "prisma2020",
    dbIdentified: initialIdentified || 420,
    otherIdentified: 18,
    duplicatesRemoved: initialDuplicates || 96,
    automationIneligible: 14,
    retractedRemoved: initialRetracted || 2,
    recordsScreened: Math.max(0, (initialIdentified || 420) + 18 - (initialDuplicates || 96) - 14 - (initialRetracted || 2)),
    recordsExcludedTitleAbs: initialExcluded || 245,
    reportsNotRetrieved: 4,
    reportsAssessedFullText: 77,
    exclusionReasons: [
      { reason: "Wrong Population / Sample", count: 14 },
      { reason: "Wrong Concept / Intervention", count: 18 },
      { reason: "Non-empirical / Editorial", count: 9 },
    ],
    studiesIncluded: initialIncluded || 36,
  });

  useEffect(() => {
    if (initialIdentified > 0) {
      const screened = Math.max(
        0,
        initialIdentified - initialDuplicates - initialAutomationIneligible - initialRetracted
      );
      setState((prev) => ({
        ...prev,
        dbIdentified: initialIdentified,
        duplicatesRemoved: initialDuplicates,
        automationIneligible: initialAutomationIneligible,
        retractedRemoved: initialRetracted,
        recordsScreened: screened,
      }));
    }
  }, [initialIdentified, initialDuplicates, initialAutomationIneligible, initialRetracted]);

  const arithmeticAudit = useMemo(() => {
    const totalId = state.dbIdentified + state.otherIdentified;
    const totalRemoved =
      state.duplicatesRemoved + state.automationIneligible + state.retractedRemoved;
    const expectedScreened = Math.max(0, totalId - totalRemoved);
    const expectedFullText = Math.max(
      0,
      state.recordsScreened - state.recordsExcludedTitleAbs - state.reportsNotRetrieved
    );
    const totalFtExcluded = state.exclusionReasons.reduce((s, r) => s + r.count, 0);
    const expectedIncluded = Math.max(0, state.reportsAssessedFullText - totalFtExcluded);

    const issues: string[] = [];
    if (state.recordsScreened !== expectedScreened) {
      issues.push(
        t(
          `Screened (${state.recordsScreened}) ≠ Identified (${totalId}) − Removed (${totalRemoved}) = ${expectedScreened}`,
          `Screened (${state.recordsScreened}) ≠ Identified (${totalId}) − Removed (${totalRemoved}) = ${expectedScreened}`,
          `初筛数 (${state.recordsScreened}) ≠ 总识别 (${totalId}) − 剔除 (${totalRemoved}) = ${expectedScreened}`
        )
      );
    }
    if (state.reportsAssessedFullText !== expectedFullText) {
      issues.push(
        t(
          `Full-text (${state.reportsAssessedFullText}) ≠ Screened (${state.recordsScreened}) − Excluded Ti/Ab (${state.recordsExcludedTitleAbs}) − Not Retrieved (${state.reportsNotRetrieved}) = ${expectedFullText}`,
          `Full-text (${state.reportsAssessedFullText}) ≠ Screened (${state.recordsScreened}) − Excluded Ti/Ab (${state.recordsExcludedTitleAbs}) − Not Retrieved (${state.reportsNotRetrieved}) = ${expectedFullText}`,
          `全文评估 (${state.reportsAssessedFullText}) ≠ 初筛 (${state.recordsScreened}) − 初筛排除 (${state.recordsExcludedTitleAbs}) − 未获取 (${state.reportsNotRetrieved}) = ${expectedFullText}`
        )
      );
    }
    if (state.studiesIncluded !== expectedIncluded) {
      issues.push(
        t(
          `Included (${state.studiesIncluded}) ≠ Full-text (${state.reportsAssessedFullText}) − Excluded w/ Reasons (${totalFtExcluded}) = ${expectedIncluded}`,
          `Included (${state.studiesIncluded}) ≠ Full-text (${state.reportsAssessedFullText}) − Excluded w/ Reasons (${totalFtExcluded}) = ${expectedIncluded}`,
          `最终纳入 (${state.studiesIncluded}) ≠ 全文评估 (${state.reportsAssessedFullText}) − 全文排除 (${totalFtExcluded}) = ${expectedIncluded}`
        )
      );
    }
    return {
      isValid: issues.length === 0,
      issues,
      expectedScreened,
      expectedFullText,
      expectedIncluded,
    };
  }, [state, languageMode]);

  const handleAutoBalance = () => {
    setState((prev) => {
      const screened = Math.max(
        0,
        prev.dbIdentified +
          prev.otherIdentified -
          prev.duplicatesRemoved -
          prev.automationIneligible -
          prev.retractedRemoved
      );
      const ft = Math.max(
        0,
        screened - prev.recordsExcludedTitleAbs - prev.reportsNotRetrieved
      );
      const ftExcl = prev.exclusionReasons.reduce((s, r) => s + r.count, 0);
      const inc = Math.max(0, ft - ftExcl);
      return {
        ...prev,
        recordsScreened: screened,
        reportsAssessedFullText: ft,
        studiesIncluded: inc,
      };
    });
    onToast(
      t(
        "Đã cân bằng tự động 100% phương trình số học PRISMA 2020!",
        "Auto-balanced all PRISMA 2020 arithmetic equations!",
        "已自动配平全部 PRISMA 2020 流程数量！"
      )
    );
  };

  const [codeTab, setCodeTab] = useState<"preview" | "mermaid" | "tikz">("preview");
  const [copied, setCopied] = useState(false);

  const svgMarkup = useMemo(
    () => buildPrisma2020Svg(state, languageMode),
    [state, languageMode]
  );
  const mermaidCode = useMemo(() => buildPrisma2020Mermaid(state), [state]);
  const tikzCode = useMemo(() => buildPrisma2020Tikz(state), [state]);

  const handleDownloadSvg = () => {
    downloadBlob(svgMarkup, `${state.template}-flow-diagram.svg`, "image/svg+xml;charset=utf-8;");
    onToast(t("Đã tải sơ đồ vector SVG!", "Downloaded vector SVG!", "已下载矢量 SVG 流程图！"));
  };

  const handleDownloadPng = () => {
    const img = new window.Image();
    const svgBlob = new Blob([svgMarkup], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);
    img.onload = () => {
      const scale = 2.5;
      const canvas = document.createElement("canvas");
      canvas.width = 880 * scale;
      canvas.height = 650 * scale;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.scale(scale, scale);
        ctx.drawImage(img, 0, 0);
        canvas.toBlob((blob) => {
          if (blob) {
            downloadBlob(blob, `${state.template}-flow-diagram-300dpi.png`);
            onToast(t("Đã xuất ảnh PNG chất lượng cao!", "Exported high-DPI PNG!", "已导出高清 PNG 流程图！"));
          }
        }, "image/png");
      }
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      onToast(t("Đã sao chép mã!", "Copied code!", "已复制代码！"));
      setTimeout(() => setCopied(false), 1600);
    } catch {
      onToast(t("Không thể sao chép", "Copy failed", "复制失败"));
    }
  };

  const updateNum = (field: keyof PrismaFlowState, val: string) => {
    const n = Math.max(0, Number(val) || 0);
    setState((prev) => ({ ...prev, [field]: n }));
  };

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 border border-blue-200/90 dark:border-blue-900/60 shadow-sm overflow-hidden mb-6">
      <div className="p-5 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-blue-50/80 via-white to-teal-50/60 dark:from-blue-950/35 dark:via-slate-900 dark:to-teal-950/25 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-widest font-bold text-blue-700 dark:text-blue-400">
            {t(
              "Studio Đồ họa Xuất bản · PRISMA 2020 & SPAR-4-SLR",
              "Publication Graphics Studio · PRISMA 2020 & SPAR-4-SLR",
              "期刊级流程图工作室 · PRISMA 2020 与 SPAR-4-SLR"
            )}
          </div>
          <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white mt-0.5 flex flex-wrap items-center gap-2">
            <span>
              {t(
                "Trình tạo Sơ đồ PRISMA 2020 / SPAR-4-SLR (Xuất SVG, PNG 300 DPI, Mermaid & LaTeX TikZ)",
                "Interactive PRISMA 2020 / SPAR-4-SLR Diagram Generator",
                "交互式 PRISMA 2020 / SPAR-4-SLR 流程图生成器"
              )}
            </span>
            <GlossaryLink slug="prisma-flow-diagram" label="PRISMA 2020 ↗" compact />
            <GlossaryLink slug="spar-4-slr-protocol" label="SPAR-4-SLR ↗" compact />
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg bg-slate-100 dark:bg-slate-800 p-0.5 text-xs font-bold">
            {(["prisma2020", "spar4slr"] as const).map((tpl) => (
              <button
                key={tpl}
                type="button"
                onClick={() => setState((prev) => ({ ...prev, template: tpl }))}
                className={`px-2.5 py-1 rounded-md cursor-pointer transition ${
                  state.template === tpl
                    ? "bg-white dark:bg-blue-600 text-blue-700 dark:text-white shadow-2xs"
                    : "text-slate-600 dark:text-slate-300"
                }`}
              >
                {tpl === "prisma2020" ? "PRISMA 2020" : "SPAR-4-SLR"}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={handleDownloadSvg}
            className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
          >
            <Download size={13} />
            SVG
          </button>
          <button
            type="button"
            onClick={handleDownloadPng}
            className="px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
          >
            <ImageIcon size={13} />
            PNG
          </button>
        </div>
      </div>

      <div className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Controls */}
        <div className="lg:col-span-4 space-y-3 text-xs">
          {/* PRISMA Arithmetic Validator */}
          <div
            className={`p-3 rounded-xl border space-y-2 ${
              arithmeticAudit.isValid
                ? "bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900 text-emerald-900 dark:text-emerald-200"
                : "bg-amber-50/80 dark:bg-amber-950/30 border-amber-200 dark:border-amber-900 text-amber-900 dark:text-amber-200"
            }`}
          >
            <div className="flex items-center justify-between gap-2 font-bold">
              <span className="inline-flex items-center gap-1.5">
                {arithmeticAudit.isValid ? (
                  <CheckCircle2 size={14} className="text-emerald-600" />
                ) : (
                  <AlertTriangle size={14} className="text-amber-600" />
                )}
                {arithmeticAudit.isValid
                  ? t("Số học PRISMA chuẩn 100%", "PRISMA Arithmetic Valid", "PRISMA 数量核验通过")
                  : t("Lệch số học PRISMA", "PRISMA Arithmetic Mismatch", "PRISMA 数量不平")}
              </span>
              {!arithmeticAudit.isValid && (
                <button
                  type="button"
                  onClick={handleAutoBalance}
                  className="px-2 py-0.5 rounded-md bg-amber-600 hover:bg-amber-700 text-white text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Sparkles size={10} />
                  {t("Cân bằng", "Auto-Balance", "一键配平")}
                </button>
              )}
            </div>
            {!arithmeticAudit.isValid && (
              <ul className="space-y-0.5 text-[11px] font-mono">
                {arithmeticAudit.issues.map((iss, idx) => (
                  <li key={idx}>• {iss}</li>
                ))}
              </ul>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {[
              { k: "dbIdentified", vi: "CSDL (Scopus/WoS)", en: "Databases (n)", zh: "数据库检索 (n)" },
              { k: "otherIdentified", vi: "Snowballing/Khác", en: "Other methods (n)", zh: "滚雪球/其他 (n)" },
              { k: "duplicatesRemoved", vi: "Trùng lặp đã xóa", en: "Duplicates removed", zh: "去重剔除" },
              { k: "automationIneligible", vi: "Lọc tự động (Năm/AB)", en: "Auto-filtered", zh: "自动过滤剔除" },
              { k: "retractedRemoved", vi: "Bài bị rút (Retracted)", en: "Retracted removed", zh: "撤稿剔除" },
              { k: "recordsScreened", vi: "Sàng lọc Tiêu đề/AB", en: "Records screened", zh: "标题摘要筛选" },
              { k: "recordsExcludedTitleAbs", vi: "Loại Tiêu đề/AB", en: "Excluded (Ti/Ab)", zh: "初筛排除" },
              { k: "reportsNotRetrieved", vi: "Thiếu toàn văn", en: "Not retrieved", zh: "未获取全文" },
              { k: "reportsAssessedFullText", vi: "Đọc toàn văn", en: "Full-text assessed", zh: "全文评估" },
              { k: "studiesIncluded", vi: "Bài đưa vào Tổng quan", en: "Studies included", zh: "最终纳入" },
            ].map((item) => (
              <label key={item.k} className="space-y-1">
                <span className="font-semibold text-slate-600 dark:text-slate-300 block">
                  {t(item.vi, item.en, item.zh)}
                </span>
                <input
                  type="number"
                  min={0}
                  value={state[item.k as keyof PrismaFlowState] as number}
                  onChange={(e) =>
                    updateNum(item.k as keyof PrismaFlowState, e.target.value)
                  }
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-slate-900 dark:text-white"
                />
              </label>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-slate-700 dark:text-slate-200">
                {t("Lý do loại ở vòng Toàn văn:", "Full-text exclusion reasons:", "全文排除理由：")}
              </span>
              <button
                type="button"
                onClick={() =>
                  setState((prev) => ({
                    ...prev,
                    exclusionReasons: [
                      ...prev.exclusionReasons,
                      { reason: "Other reason", count: 0 },
                    ],
                  }))
                }
                className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-[11px] font-bold inline-flex items-center gap-0.5 cursor-pointer"
              >
                <Plus size={11} />
                {t("Thêm", "Add", "新增")}
              </button>
            </div>
            {state.exclusionReasons.map((r, idx) => (
              <div key={idx} className="flex gap-1.5 items-center">
                <input
                  type="text"
                  value={r.reason}
                  onChange={(e) => {
                    const next = [...state.exclusionReasons];
                    next[idx] = { ...next[idx], reason: e.target.value };
                    setState((prev) => ({ ...prev, exclusionReasons: next }));
                  }}
                  className="flex-1 px-2 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
                />
                <input
                  type="number"
                  min={0}
                  value={r.count}
                  onChange={(e) => {
                    const next = [...state.exclusionReasons];
                    next[idx] = { ...next[idx], count: Math.max(0, Number(e.target.value) || 0) };
                    setState((prev) => ({ ...prev, exclusionReasons: next }));
                  }}
                  className="w-16 px-2 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono text-xs"
                />
                {state.exclusionReasons.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setState((prev) => ({
                        ...prev,
                        exclusionReasons: prev.exclusionReasons.filter((_, i) => i !== idx),
                      }))
                    }
                    className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                    aria-label="Remove reason"
                  >
                    <Trash2 size={12} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Preview / Mermaid / TikZ */}
        <div className="lg:col-span-8 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex rounded-lg bg-slate-100 dark:bg-slate-800 p-0.5 text-xs font-semibold">
              {(
                [
                  { id: "preview", label: t("Xem trước SVG", "SVG Preview", "SVG 预览") },
                  { id: "mermaid", label: "Mermaid" },
                  { id: "tikz", label: "LaTeX TikZ" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCodeTab(tab.id)}
                  className={`px-3 py-1 rounded-md cursor-pointer ${
                    codeTab === tab.id
                      ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-2xs"
                      : "text-slate-600 dark:text-slate-400"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {codeTab !== "preview" && (
              <button
                type="button"
                onClick={() =>
                  handleCopyCode(codeTab === "mermaid" ? mermaidCode : tikzCode)
                }
                className="px-2.5 py-1 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                {copied ? <Check size={12} /> : <Copy size={12} />}
                <FileCode2 size={12} />
                {t("Sao chép mã", "Copy code", "复制代码")}
              </button>
            )}
          </div>

          {codeTab === "preview" ? (
            <div
              className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white p-3 overflow-x-auto"
              dangerouslySetInnerHTML={{ __html: svgMarkup }}
            />
          ) : (
            <pre className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 text-slate-100 p-4 text-xs font-mono overflow-x-auto max-h-96">
              {codeTab === "mermaid" ? mermaidCode : tikzCode}
            </pre>
          )}
        </div>
      </div>
    </section>
  );
}

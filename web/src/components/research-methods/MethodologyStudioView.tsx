"use client";

import React, { useMemo, useState, useEffect } from "react";
import {
  FileText,
  ShieldAlert,
  Copy,
  Check,
  Download,
  Printer,
  Sparkles,
} from "lucide-react";
import { tx, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import {
  buildLocalExportFooter,
  downloadTextFile,
  makeReportFilename,
} from "@/lib/export-report";
import { RESEARCH_METHODS } from "@/lib/research-methods-data";
import { METHOD_ZH } from "@/lib/i18n/zh-overlays/research-methods-zh";
import type { SavedMethodologyWorkspace } from "@/lib/research-methods-algorithms";
import {
  REVIEWER_DEFENSE_PLAYBOOK,
  buildSection3Draft,
  type ReviewerAttackCategory,
} from "@/lib/methodology-studio-data";

interface MethodologyStudioViewProps {
  languageMode: SupportedLanguage;
  workspace: SavedMethodologyWorkspace;
}

export default function MethodologyStudioView({
  languageMode,
  workspace,
}: MethodologyStudioViewProps) {
  const [topic, setTopic] = useState("");
  const [primarySlug, setPrimarySlug] = useState<string>(
    workspace.shortlistSlugs[0] || "cb-sem-pls-sem"
  );
  const [secondarySlug, setSecondarySlug] = useState<string>(
    workspace.shortlistSlugs[1] || ""
  );
  const [includeAiDisclosure, setIncludeAiDisclosure] = useState(true);
  const [defenseFilter, setDefenseFilter] = useState<ReviewerAttackCategory | "all">("all");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const m = new URLSearchParams(window.location.search).get("method");
    if (m && RESEARCH_METHODS.some((x) => x.slug === m)) {
      setPrimarySlug(m);
    }
  }, []);

  const t = (vi: string, en: string, zh: string) => tx(languageMode, { vi, en, zh });

  const draftMarkdown = useMemo(
    () =>
      buildSection3Draft({
        lang: languageMode,
        topic,
        primarySlug,
        secondarySlug,
        workspace,
        includeAiDisclosure,
      }),
    [languageMode, topic, primarySlug, secondarySlug, workspace, includeAiDisclosure]
  );

  const filteredCards = useMemo(
    () =>
      defenseFilter === "all"
        ? REVIEWER_DEFENSE_PLAYBOOK
        : REVIEWER_DEFENSE_PLAYBOOK.filter((c) => c.category === defenseFilter),
    [defenseFilter]
  );

  const copyText = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-6">
      {/* PART 1: Section 3. Methodology Assembler */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-rose-200/80 dark:border-rose-900/60 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-rose-50/80 via-white to-amber-50/70 dark:from-rose-950/30 dark:via-slate-900 dark:to-amber-950/20 space-y-2">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-rose-700 dark:text-rose-400">
            <FileText size={13} />
            <span>
              {t(
                "Studio Soạn Mục 3. Methodology & Phản biện Reviewer-2",
                "Section 3 Methodology Assembler & Reviewer-2 Defense Studio",
                "第 3 节研究方法撰稿工作台与审稿人 2 号答辩库"
              )}
            </span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            {t(
              "Tự động lắp ráp khung Mục 3. Phương pháp từ Workspace của bạn (Không bịa trích dẫn)",
              "Auto-assemble a Q1 Section 3 Methodology draft directly from your Workspace",
              "基于当前工作区自动组装 Q1 第 3 节研究方法框架（零虚构引文）"
            )}
          </h2>
        </div>

        <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Controls */}
          <div className="lg:col-span-5 space-y-4 text-xs">
            <div>
              <label className="block font-bold mb-1 text-slate-700 dark:text-slate-200">
                {t("Tên đề tài nghiên cứu:", "Research Topic / Title:", "研究课题名称：")}
              </label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder={t(
                  "VD: Tác động của minh bạch AI đến niềm tin khách hàng...",
                  "e.g., Impact of AI transparency on consumer trust...",
                  "例如：AI 透明度对消费者信任的影响机制..."
                )}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm"
              />
            </div>

            <div>
              <label className="block font-bold mb-1 text-slate-700 dark:text-slate-200">
                {t("Phương pháp chính:", "Primary Method:", "主研究方法：")}
              </label>
              <select
                value={primarySlug}
                onChange={(e) => setPrimarySlug(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-semibold"
              >
                {RESEARCH_METHODS.map((m) => (
                  <option key={m.slug} value={m.slug}>
                    {m.code}. {t(m.nameVi, m.nameEn, METHOD_ZH[m.slug]?.name ?? m.nameEn)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-bold mb-1 text-slate-700 dark:text-slate-200">
                {t("Phương pháp bổ trợ (Hybrid — tùy chọn):", "Complementary Hybrid Method (Optional):", "辅助复合方法（选填）：")}
              </label>
              <select
                value={secondarySlug}
                onChange={(e) => setSecondarySlug(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
              >
                <option value="">{t("— Không dùng phương pháp phụ —", "— None (Single method) —", "— 不使用辅助方法 —")}</option>
                {RESEARCH_METHODS.filter((m) => m.slug !== primarySlug).map((m) => (
                  <option key={m.slug} value={m.slug}>
                    {m.code}. {t(m.nameVi, m.nameEn, METHOD_ZH[m.slug]?.name ?? m.nameEn)}
                  </option>
                ))}
              </select>
            </div>

            <label className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 cursor-pointer">
              <input
                type="checkbox"
                checked={includeAiDisclosure}
                onChange={(e) => setIncludeAiDisclosure(e.target.checked)}
                className="accent-rose-600"
              />
              <span className="font-semibold text-slate-700 dark:text-slate-200">
                {t(
                  "Kèm Mục 3.5 Khai báo Minh bạch AI (Chuẩn COPE/Elsevier)",
                  "Include Section 3.5 AI Transparency Disclosure (COPE/Elsevier)",
                  "附带第 3.5 节 AI 透明披露声明（COPE/Elsevier 标准）"
                )}
              </span>
            </label>

            {/* Workspace Sync Status */}
            <div className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900 space-y-1 text-[11px] text-amber-950 dark:text-amber-100">
              <div className="font-bold inline-flex items-center gap-1">
                <Sparkles size={12} className="text-amber-600" />
                {t("Dữ liệu tự động kéo từ Workspace:", "Synced from your Lab Workspace:", "自动同步自您的实验工作区：")}
              </div>
              <div>
                • {t("Cỡ mẫu (Tab 02):", "Power (Tab 02):", "样本量（Tab 02）：")}{" "}
                <strong>{workspace.lastSampleSummary ? "✓" : t("Chưa chạy", "Not run", "未运行")}</strong>
              </div>
              <div>
                • {t("Causal DAG (Tab 03):", "Causal DAG (Tab 03):", "因果图（Tab 03）：")}{" "}
                <strong>{workspace.lastDagFormula ? "✓" : t("Chưa chạy", "Not run", "未运行")}</strong>
              </div>
              <div>
                • {t("Kiểm toán CSV (Tab 04):", "CSV Audit (Tab 04):", "CSV 审计（Tab 04）：")}{" "}
                <strong>{workspace.lastCsvSummary ? "✓" : t("Chưa chạy", "Not run", "未运行")}</strong>
              </div>
            </div>
          </div>

          {/* Live Markdown Output */}
          <div className="lg:col-span-7 rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden flex flex-col">
            <div className="px-4 py-2.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono font-bold text-rose-300">
                Section-3-Methodology-Draft.md
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => copyText("draft", draftMarkdown)}
                  className="px-2.5 py-1 rounded-lg bg-slate-700 hover:bg-slate-600 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  {copiedKey === "draft" ? <Check size={11} /> : <Copy size={11} />}
                  <span>{copiedKey === "draft" ? t("Đã chép", "Copied", "已复制") : "Copy"}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    downloadTextFile(
                      draftMarkdown + buildLocalExportFooter(languageMode),
                      makeReportFilename("section3-methodology", primarySlug, "md")
                    )
                  }
                  className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Download size={11} />
                  <span>.md</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Printer size={11} />
                  <span>PDF</span>
                </button>
              </div>
            </div>
            <pre className="p-4 text-xs font-mono text-slate-100 whitespace-pre-wrap overflow-y-auto max-h-[430px] leading-relaxed">
              {draftMarkdown}
            </pre>
          </div>
        </div>
      </section>

      {/* PART 2: Reviewer-2 Defense Playbook */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-amber-700 dark:text-amber-400">
              <ShieldAlert size={13} />
              <span>
                {t(
                  "Kho Kịch bản Đối đáp Phản biện số 2 (Reviewer-2 Defense Playbook)",
                  "Reviewer-2 Defense Playbook (R&R Rebuttal Templates)",
                  "审稿人 2 号高频质疑答辩库（R&R 回复模板）"
                )}
              </span>
            </div>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5">
              {t(
                "Xử lý kỹ thuật & Mẫu câu trả lời lịch sự chuẩn tạp chí Q1",
                "Technical Fixes & Diplomatic Academic Rebuttal Templates",
                "技术补救方案与 Q1 学术礼貌回复模板"
              )}
            </h3>
          </div>

          <div className="flex flex-wrap gap-1.5 text-xs">
            {(
              [
                { id: "all" as const, vi: "Tất cả", en: "All", zh: "全部" },
                { id: "endogeneity" as const, vi: "Nội sinh & DID", en: "Endogeneity & DID", zh: "内生性与 DID" },
                { id: "cmb" as const, vi: "CMB", en: "CMB", zh: "CMB" },
                { id: "sample" as const, vi: "Cỡ mẫu", en: "Sample Size", zh: "样本量" },
                { id: "qualitative" as const, vi: "Định tính", en: "Qualitative", zh: "质性严谨度" },
                { id: "ai-ethics" as const, vi: "Đạo đức AI", en: "AI Disclosure", zh: "AI 合规披露" },
              ]
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setDefenseFilter(f.id)}
                className={`px-3 py-1 rounded-lg font-semibold border cursor-pointer transition ${
                  defenseFilter === f.id
                    ? "bg-amber-600 text-white border-amber-600"
                    : "bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                }`}
              >
                {t(f.vi, f.en, f.zh)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredCards.map((card) => {
            const rebuttal = t(
              card.rebuttalTemplateVi,
              card.rebuttalTemplateEn,
              card.rebuttalTemplateZh
            );
            return (
              <article
                key={card.id}
                className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2.5 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono uppercase font-bold bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300">
                      Reviewer 2
                    </span>
                    <GlossaryLink slug={card.dictSlug} compact />
                  </div>
                  <p className="font-serif italic text-sm font-bold text-rose-900 dark:text-rose-200 leading-relaxed">
                    {t(card.critiqueVi, card.critiqueEn, card.critiqueZh)}
                  </p>
                  <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                    <strong className="text-indigo-700 dark:text-indigo-400 block">
                      {t("Chiến lược xử lý kỹ thuật:", "Technical Remediation:", "技术补救步骤：")}
                    </strong>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      {t(card.technicalFixVi, card.technicalFixEn, card.technicalFixZh)}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <strong className="text-emerald-800 dark:text-emerald-300">
                        {t("Mẫu câu trả lời R&R:", "R&R Rebuttal Template:", "R&R 回复模板：")}
                      </strong>
                      <button
                        type="button"
                        onClick={() => copyText(card.id, rebuttal)}
                        className="text-emerald-700 dark:text-emerald-400 font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        {copiedKey === card.id ? <Check size={11} /> : <Copy size={11} />}
                        <span>{copiedKey === card.id ? t("Đã chép", "Copied", "已复制") : "Copy"}</span>
                      </button>
                    </div>
                    <p className="text-emerald-950 dark:text-emerald-100 leading-relaxed">
                      {rebuttal}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

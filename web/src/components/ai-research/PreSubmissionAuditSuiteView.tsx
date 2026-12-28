"use client";

import React, { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import {
  ShieldCheck,
  SearchCheck,
  Calculator,
  FileSearch,
  Activity,
  MessageSquareText,
  BookOpen,
  Download,
  Sparkles,
  AlertTriangle,
  XCircle,
  CheckCircle2,
} from "lucide-react";
import { tx, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import {
  SAMPLE_FULL_MANUSCRIPT,
  runUnifiedPreSubmissionAudit,
  buildPreSubmissionReportMarkdown,
} from "@/lib/manuscript-audit-engine";
import { downloadTextFile, makeReportFilename } from "@/lib/export-report";

const LiveCitationVerifierPanel = dynamic(() => import("@/components/ai-research/LiveCitationVerifierPanel"), { ssr: false });
const StatcheckAuditorPanel = dynamic(() => import("@/components/ai-research/StatcheckAuditorPanel"), { ssr: false });
const ClaimFaithfulnessPanel = dynamic(() => import("@/components/ai-research/ClaimFaithfulnessPanel"), { ssr: false });
const StylometryHeatmapPanel = dynamic(() => import("@/components/ai-research/StylometryHeatmapPanel"), { ssr: false });
const RebuttalWorkbenchPanel = dynamic(() => import("@/components/ai-research/RebuttalWorkbenchPanel"), { ssr: false });
const AiGuidesView = dynamic(() => import("@/components/ai-research/AiGuidesView"), { ssr: false });

type AuditSubTab =
  | "unified"
  | "doi"
  | "statcheck"
  | "faithfulness"
  | "stylometry"
  | "rebuttal"
  | "guides";

interface PreSubmissionAuditSuiteViewProps {
  languageMode: SupportedLanguage;
  onAuditComplete?: (summary: string) => void;
  onToast: (msg: string) => void;
}

export default function PreSubmissionAuditSuiteView({
  languageMode,
  onAuditComplete,
  onToast,
}: PreSubmissionAuditSuiteViewProps) {
  const [subTab, setSubTab] = useState<AuditSubTab>("unified");
  const [manuscript, setManuscript] = useState(SAMPLE_FULL_MANUSCRIPT);

  const t = (vi: string, en: string, zh: string) =>
    tx(languageMode, { vi, en, zh });

  const report = useMemo(
    () => runUnifiedPreSubmissionAudit(manuscript),
    [manuscript]
  );

  const SUB_TABS: {
    id: AuditSubTab;
    vi: string;
    en: string;
    zh: string;
    icon: typeof ShieldCheck;
  }[] = [
    { id: "unified", vi: "01. Tổng Kiểm toán 1-Paste", en: "01. 1-Paste All-in-One", zh: "01. 一键综合审计", icon: ShieldCheck },
    { id: "doi", vi: "02. Kiểm chứng DOI thật", en: "02. Live DOI Check", zh: "02. 真实 DOI 核验", icon: SearchCheck },
    { id: "statcheck", vi: "03. Statcheck APA", en: "03. Statcheck APA", zh: "03. Statcheck 统计", icon: Calculator },
    { id: "faithfulness", vi: "04. Trung thực Luận điểm", en: "04. Claim Faithfulness", zh: "04. 论点忠实度", icon: FileSearch },
    { id: "stylometry", vi: "05. Văn phong Burstiness", en: "05. Stylometry Heatmap", zh: "05. 文体热力图", icon: Activity },
    { id: "rebuttal", vi: "06. Bảng Rebuttal R&R", en: "06. Rebuttal R&R", zh: "06. 审稿回复矩阵", icon: MessageSquareText },
    { id: "guides", vi: "07. 4 Cẩm nang Q1", en: "07. 4 Q1 Playbooks", zh: "07. 4 本深度指南", icon: BookOpen },
  ];

  return (
    <div className="space-y-5">
      {/* Clean 7-Module Segmented Sub-Nav */}
      <div className="p-1.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs flex flex-wrap gap-1.5">
        {SUB_TABS.map((item) => {
          const Icon = item.icon;
          const active = subTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSubTab(item.id)}
              className={`px-3 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer ${
                active
                  ? "bg-cyan-600 text-white shadow-xs"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              <Icon size={13} />
              <span>{t(item.vi, item.en, item.zh)}</span>
            </button>
          );
        })}
      </div>

      {/* 01. UNIFIED 1-PASTE PRE-SUBMISSION AUDIT */}
      {subTab === "unified" && (
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-cyan-200/90 dark:border-cyan-900/60 shadow-sm overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-cyan-50/90 via-white to-indigo-50/70 dark:from-cyan-950/30 dark:via-slate-900 dark:to-indigo-950/20 flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-cyan-700 dark:text-cyan-400">
                <ShieldCheck size={13} />
                <span>
                  {t(
                    "TỔNG KIỂM TOÁN BẢN THẢO 1-PASTE · ĐỐI CHIẾU CHÉO TRÍCH DẪN + STATCHECK + STYLOMETRY",
                    "1-PASTE PRE-SUBMISSION Q1 AUDITOR · CITATION CROSS-CHECK + STATCHECK + STYLOMETRY",
                    "投稿前一键综合审计 · 引文交叉核对 + STATCHECK + 文体分析"
                  )}
                </span>
              </div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5 flex flex-wrap items-center gap-2">
                <span>
                  {t(
                    "Dán bản thảo kèm mục References — quét cùng lúc trích dẫn mồ côi, sai số p-value & văn phong AI",
                    "Paste manuscript + References once — simultaneously audit orphan citations, APA p-values & AI prose",
                    "一次粘贴正文与参考文献，同步拦截孤立引文、APA 统计错误与 AI 套话"
                  )}
                </span>
                <GlossaryLink slug="manuscript-pre-submission-audit" label="Pre-Submission Audit ↗" compact />
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setManuscript(SAMPLE_FULL_MANUSCRIPT)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 border border-cyan-200 dark:border-cyan-800 text-cyan-700 dark:text-cyan-300 cursor-pointer inline-flex items-center gap-1"
              >
                <Sparkles size={12} />
                <span>{t("Nạp bản thảo mẫu", "Load Sample", "载入示例手稿")}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  downloadTextFile(
                    buildPreSubmissionReportMarkdown(report),
                    makeReportFilename("pre-submission-q1-audit", "manuscript", "md")
                  );
                  onToast(
                    t(
                      "Đã xuất Báo cáo Tổng Kiểm toán Trước Nộp Q1 (.md)!",
                      "Exported Pre-Submission Q1 Audit Report (.md)!",
                      "已导出投稿前 Q1 综合审计报告 (.md)！"
                    )
                  );
                }}
                className="px-3.5 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Download size={12} />
                <span>{t("Xuất báo cáo (.md)", "Export Report (.md)", "导出报告 (.md)")}</span>
              </button>
            </div>
          </div>

          <div className="p-5 sm:p-6 space-y-5">
            <textarea
              rows={7}
              value={manuscript}
              onChange={(e) => setManuscript(e.target.value)}
              placeholder={t(
                "Dán đoạn thân bài có trích dẫn (Họ, Năm) + biểu thức thống kê, sau đó xuống dòng ghi 'References' (hoặc 'Tài liệu tham khảo') và dán danh mục tài liệu...",
                "Paste manuscript body with (Author, Year) citations and APA stats, followed by a 'References' heading and your reference list...",
                "粘贴含（作者, 年份）引文与 APA 统计量的正文，并在文末附上 References / 参考文献 列表..."
              )}
              className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-mono leading-relaxed"
            />

            {/* 4 Composite KPI Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-center">
              <div className="p-3.5 rounded-xl bg-cyan-50 dark:bg-cyan-950/30 border border-cyan-200 dark:border-cyan-800">
                <div className="text-[10px] font-mono uppercase font-bold text-cyan-700 dark:text-cyan-300">
                  {t("Điểm Sẵn sàng Q1", "Q1 Readiness", "Q1 投稿就绪度")}
                </div>
                <div className="font-serif text-2xl font-bold text-cyan-950 dark:text-white">
                  {report.readinessScore}/100 ({report.grade})
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <div className="text-[10px] font-mono uppercase font-bold text-slate-500">
                  {t("Khớp Trích dẫn ↔ DM", "Ref Cross-Match", "引文交叉匹配")}
                </div>
                <div className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
                  {report.crossCheck.matchedCount}/{report.crossCheck.inTextCitations.length}
                </div>
                <div className="text-[10px] text-rose-600 dark:text-rose-400 font-semibold">
                  {report.crossCheck.orphanInText.length} orphan · {report.crossCheck.uncitedReferences.length} uncited
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <div className="text-[10px] font-mono uppercase font-bold text-slate-500">
                  Statcheck APA
                </div>
                <div className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
                  {report.statcheck.decisionErrors === 0 ? "0 Err" : `${report.statcheck.decisionErrors} Err`}
                </div>
                <div className="text-[10px] text-slate-500">
                  {report.statcheck.consistent} OK · {report.statcheck.warnings} warn
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <div className="text-[10px] font-mono uppercase font-bold text-slate-500">
                  {t("Tự nhiên & Burstiness", "Prose & Burstiness", "文体自然度")}
                </div>
                <div className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
                  {report.stylometry ? `${report.stylometry.naturalnessScore}/100` : "—"}
                </div>
                <div className="text-[10px] text-slate-500">
                  {report.stylometry ? `CV=${report.stylometry.cv.toFixed(2)} · MATTR=${report.stylometry.mattr.toFixed(2)}` : ""}
                </div>
              </div>
            </div>

            {/* Detailed Findings Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
              {/* Citation Cross-Match Findings */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2.5">
                <div className="font-bold text-slate-900 dark:text-white flex items-center justify-between">
                  <span>{t("1. Đối chiếu Trích dẫn thân bài ↔ Danh mục", "1. In-Text ↔ Reference List Cross-Check", "1. 正文引文 ↔ 参考文献表核对")}</span>
                  <button
                    type="button"
                    onClick={() => setSubTab("doi")}
                    className="text-[11px] text-cyan-700 dark:text-cyan-400 hover:underline cursor-pointer"
                  >
                    {t("Kiểm tra DOI thật →", "Verify DOIs live →", "联机核验 DOI →")}
                  </button>
                </div>

                {report.crossCheck.orphanInText.length > 0 && (
                  <div className="p-2.5 rounded-lg bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200 flex items-start gap-2">
                    <XCircle size={14} className="text-rose-600 shrink-0 mt-0.5" />
                    <div>
                      <strong>{t("Trích dẫn mồ côi (có trong bài, THIẾU ở References):", "Orphan Citations (missing from References):", "孤立引文（正文有引，文末缺失）：")}</strong>{" "}
                      <span className="font-mono">{report.crossCheck.orphanInText.map((c) => c.display).join(", ")}</span>
                    </div>
                  </div>
                )}

                {report.crossCheck.uncitedReferences.length > 0 && (
                  <div className="p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200 flex items-start gap-2">
                    <AlertTriangle size={14} className="text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <strong>{t("Tài liệu thừa (có ở References, KHÔNG trích trong bài):", "Uncited References (never cited in body):", "未引用条目（文末有列，正文未引）：")}</strong>{" "}
                      <span className="font-mono">{report.crossCheck.uncitedReferences.map((c) => c.display).join(", ")}</span>
                    </div>
                  </div>
                )}

                {report.crossCheck.orphanInText.length === 0 &&
                  report.crossCheck.uncitedReferences.length === 0 && (
                    <div className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                      <span>
                        {t(
                          "Không phát hiện trích dẫn mồ côi hay tài liệu thừa.",
                          "No orphan citations or uncited references detected.",
                          "未发现孤立引文或未引用参考文献。"
                        )}
                      </span>
                    </div>
                  )}
              </div>

              {/* Statcheck Quick Summary */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2.5">
                <div className="font-bold text-slate-900 dark:text-white flex items-center justify-between">
                  <span>{t("2. Kiểm toán Thống kê Statcheck APA", "2. Statcheck APA Summary", "2. Statcheck 统计核验摘要")}</span>
                  <button
                    type="button"
                    onClick={() => setSubTab("statcheck")}
                    className="text-[11px] text-cyan-700 dark:text-cyan-400 hover:underline cursor-pointer"
                  >
                    {t("Mở Statcheck đầy đủ →", "Open Full Statcheck →", "打开完整 Statcheck →")}
                  </button>
                </div>
                {report.statcheck.findings.length === 0 ? (
                  <p className="text-slate-500">
                    {t("Chưa thấy biểu thức thống kê (t, F, χ², r, z) trong đoạn dán vào.", "No APA test statistics found in pasted excerpt.", "未检测到 APA 统计检验表达式。")}
                  </p>
                ) : (
                  <div className="space-y-1.5">
                    {report.statcheck.findings.slice(0, 4).map((f, i) => (
                      <div
                        key={i}
                        className={`p-2 rounded-lg border text-[11px] ${
                          f.status === "decision-error"
                            ? "bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200"
                            : f.status === "apa-or-rounding"
                              ? "bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200"
                              : "bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200"
                        }`}
                      >
                        <strong className="font-mono">{f.raw}</strong> — {t(f.noteVi, f.noteEn, f.noteZh)}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {subTab === "doi" && (
        <LiveCitationVerifierPanel
          languageMode={languageMode}
          onAuditComplete={onAuditComplete}
          onToast={onToast}
        />
      )}
      {subTab === "statcheck" && <StatcheckAuditorPanel languageMode={languageMode} />}
      {subTab === "faithfulness" && (
        <ClaimFaithfulnessPanel languageMode={languageMode} onToast={onToast} />
      )}
      {subTab === "stylometry" && <StylometryHeatmapPanel languageMode={languageMode} />}
      {subTab === "rebuttal" && (
        <RebuttalWorkbenchPanel languageMode={languageMode} onToast={onToast} />
      )}
      {subTab === "guides" && (
        <AiGuidesView languageMode={languageMode} onToast={onToast} />
      )}
    </div>
  );
}

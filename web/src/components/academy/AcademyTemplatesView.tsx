"use client";

import React, { useState, useMemo } from "react";
import {
  FileText,
  Download,
  Copy,
  Check,
  ClipboardCheck,
  MessageSquareQuote,
  CheckSquare,
  Square,
  RotateCcw,
  AlertTriangle,
  Sparkles,
} from "lucide-react";
import GlossaryLink from "@/components/GlossaryLink";
import { downloadTextFile } from "@/lib/export-report";
import { useLanguage } from "@/lib/i18n";
import {
  ACADEMY_TEMPLATES,
  PRE_SUBMISSION_RUBRIC,
  VIVA_DEFENSE_QA,
  LEVEL_LABELS,
  pickAcademyTri,
  type AcademyLevel,
} from "@/lib/academy";

type TemplatesSubTab = "templates" | "rubric" | "viva";

interface AcademyTemplatesViewProps {
  checkedRubricIds: string[];
  onToggleRubricItem: (id: string) => void;
  onResetRubric: () => void;
}

export default function AcademyTemplatesView({
  checkedRubricIds,
  onToggleRubricItem,
  onResetRubric,
}: AcademyTemplatesViewProps) {
  const { lang, tx } = useLanguage();
  const [subTab, setSubTab] = useState<TemplatesSubTab>("templates");
  const [selectedTplId, setSelectedTplId] = useState<string>(
    ACADEMY_TEMPLATES[0].id,
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [vivaLevelFilter, setVivaLevelFilter] = useState<AcademyLevel | "all">(
    "all",
  );

  const activeTemplate =
    ACADEMY_TEMPLATES.find((t) => t.id === selectedTplId) ||
    ACADEMY_TEMPLATES[0];

  const rubricScore = useMemo(
    () =>
      PRE_SUBMISSION_RUBRIC.reduce(
        (acc, item) =>
          checkedRubricIds.includes(item.id) ? acc + item.weight : acc,
        0,
      ),
    [checkedRubricIds],
  );

  const filteredViva = useMemo(
    () =>
      VIVA_DEFENSE_QA.filter(
        (v) => vivaLevelFilter === "all" || v.level === vivaLevelFilter,
      ),
    [vivaLevelFilter],
  );

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* 3 Sub-Tools Switcher */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <button
          type="button"
          onClick={() => setSubTab("templates")}
          className={`p-4 rounded-2xl border text-left transition cursor-pointer flex items-start gap-3 ${
            subTab === "templates"
              ? "border-emerald-500 bg-white dark:bg-slate-900 ring-2 ring-emerald-500/20 shadow-md"
              : "border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/60 hover:border-emerald-300"
          }`}
        >
          <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
            <FileText size={18} />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-900 dark:text-white">
              {tx({
                vi: "1. Bộ 5 Mẫu Đề cương & Bài báo Q1",
                en: "1. 5 Proposal & Q1 Templates",
                zh: "1. 五套开题报告与顶刊投稿模板",
              })}
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              {tx({
                vi: "Sao chép hoặc tải file Markdown (.md) 1 chạm",
                en: "1-click copy or download clean Markdown (.md)",
                zh: "支持一键复制或下载标准 Markdown 文档",
              })}
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setSubTab("rubric")}
          className={`p-4 rounded-2xl border text-left transition cursor-pointer flex items-start gap-3 ${
            subTab === "rubric"
              ? "border-emerald-500 bg-white dark:bg-slate-900 ring-2 ring-emerald-500/20 shadow-md"
              : "border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/60 hover:border-emerald-300"
          }`}
        >
          <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
            <ClipboardCheck size={18} />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-900 dark:text-white">
              {tx({
                vi: "2. Rubric 12 Mục Tự Kiểm toán Trước Nộp",
                en: "2. 12-Item Pre-Submission Rubric",
                zh: "2. 投稿/送审前 12 项自查评分量表",
              })}
            </div>
            <p className="text-[11px] text-emerald-700 dark:text-emerald-400 font-mono font-bold mt-0.5">
              {tx({
                vi: `Điểm sẵn sàng hiện tại: ${rubricScore}/100`,
                en: `Current Readiness Score: ${rubricScore}/100`,
                zh: `当前完备度评分：${rubricScore}/100`,
              })}
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setSubTab("viva")}
          className={`p-4 rounded-2xl border text-left transition cursor-pointer flex items-start gap-3 ${
            subTab === "viva"
              ? "border-emerald-500 bg-white dark:bg-slate-900 ring-2 ring-emerald-500/20 shadow-md"
              : "border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/60 hover:border-emerald-300"
          }`}
        >
          <div className="w-9 h-9 rounded-xl bg-purple-600 text-white flex items-center justify-center shrink-0">
            <MessageSquareQuote size={18} />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-900 dark:text-white">
              {tx({
                vi: "3. Hỏi đáp Bảo vệ Hội đồng (Viva Q&A)",
                en: "3. Viva & Thesis Defense Q&A",
                zh: "3. 学位论文答辩高频质询模拟",
              })}
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              {tx({
                vi: "10 câu hỏi hóc búa nhất & cấu trúc trả lời bản lĩnh",
                en: "10 tough examiner questions & model responses",
                zh: "10 道评委高频犀利提问与标准应答策略",
              })}
            </p>
          </div>
        </button>
      </div>

      {/* SUB-TOOL 1: TEMPLATES */}
      {subTab === "templates" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 space-y-2.5">
            {ACADEMY_TEMPLATES.map((tpl) => {
              const active = tpl.id === activeTemplate.id;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => setSelectedTplId(tpl.id)}
                  className={`w-full text-left rounded-2xl p-4 border transition cursor-pointer space-y-1.5 ${
                    active
                      ? "border-emerald-500 bg-white dark:bg-slate-900 ring-2 ring-emerald-500/20 shadow-md"
                      : "border-slate-200 dark:border-slate-800 bg-white/85 dark:bg-slate-900/60 hover:border-emerald-300"
                  }`}
                >
                  <span className="inline-block px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold">
                    {pickAcademyTri(lang, tpl.categoryBadge)}
                  </span>
                  <h3 className="font-serif font-bold text-xs sm:text-sm text-slate-900 dark:text-white leading-snug">
                    {pickAcademyTri(lang, tpl.title)}
                  </h3>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4 shadow-xs">
            <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="space-y-1">
                <h2 className="font-serif font-bold text-lg sm:text-xl text-slate-900 dark:text-white">
                  {pickAcademyTri(lang, activeTemplate.title)}
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  {pickAcademyTri(lang, activeTemplate.description)}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      activeTemplate.id,
                      pickAcademyTri(lang, activeTemplate.markdownContent),
                    )
                  }
                  className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-emerald-400 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedId === activeTemplate.id ? (
                    <Check size={13} className="text-emerald-600" />
                  ) : (
                    <Copy size={13} />
                  )}
                  <span>
                    {copiedId === activeTemplate.id
                      ? tx({ vi: "Đã chép!", en: "Copied!", zh: "已复制！" })
                      : tx({ vi: "Sao chép", en: "Copy", zh: "复制全文" })}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    downloadTextFile(
                      pickAcademyTri(lang, activeTemplate.markdownContent),
                      activeTemplate.filename,
                    )
                  }
                  className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shadow-2xs"
                >
                  <Download size={13} />
                  <span>{activeTemplate.filename}</span>
                </button>
              </div>
            </div>

            <pre className="p-4 sm:p-5 rounded-xl bg-slate-950 text-slate-100 font-mono text-xs leading-relaxed overflow-x-auto whitespace-pre-wrap max-h-[520px] overflow-y-auto border border-slate-800">
              {pickAcademyTri(lang, activeTemplate.markdownContent)}
            </pre>

            <div className="flex flex-wrap items-center gap-1.5">
              {activeTemplate.dictionarySlugs.map((slug) => (
                <GlossaryLink key={slug} slug={slug} label={slug} />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TOOL 2: 12-ITEM PRE-SUBMISSION RUBRIC */}
      {subTab === "rubric" && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 space-y-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div>
              <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
                {tx({
                  vi: "Bảng Kiểm 12 Tiêu chí Tự Kiểm toán Chống Desk-Reject",
                  en: "12-Point Anti-Desk-Reject Manuscript & Thesis Rubric",
                  zh: "12 项防直接拒稿（Anti-Desk-Reject）自查量表",
                })}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                {tx({
                  vi: "Đạt từ 85/100 điểm trở lên trước khi gửi hội đồng chấm luận án hoặc nộp tạp chí Scopus/SSCI.",
                  en: "Aim for >= 85/100 points before submitting to your thesis committee or target Scopus/SSCI journal.",
                  zh: "建议在提交学位论文盲审或投稿 Scopus/SSCI 期刊前达到 85/100 分以上。",
                })}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div
                className={`px-4 py-2 rounded-xl font-mono text-sm font-extrabold ${
                  rubricScore >= 85
                    ? "bg-emerald-600 text-white"
                    : rubricScore >= 60
                      ? "bg-amber-500 text-white"
                      : "bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200"
                }`}
              >
                {rubricScore} / 100 pts
              </div>
              <button
                type="button"
                onClick={onResetRubric}
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 cursor-pointer"
                title={tx({ vi: "Đặt lại", en: "Reset", zh: "重置勾选" })}
              >
                <RotateCcw size={15} />
              </button>
            </div>
          </div>

          <div className="space-y-2.5">
            {PRE_SUBMISSION_RUBRIC.map((item) => {
              const checked = checkedRubricIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onToggleRubricItem(item.id)}
                  className={`w-full text-left p-4 rounded-xl border transition cursor-pointer flex items-start justify-between gap-3 ${
                    checked
                      ? "border-emerald-500 bg-emerald-50/60 dark:bg-emerald-950/30"
                      : "border-slate-200 dark:border-slate-800 hover:border-emerald-300"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {checked ? (
                      <CheckSquare
                        size={18}
                        className="text-emerald-600 shrink-0 mt-0.5"
                      />
                    ) : (
                      <Square
                        size={18}
                        className="text-slate-400 shrink-0 mt-0.5"
                      />
                    )}
                    <div className="space-y-1">
                      <span className="inline-block px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-bold text-slate-600 dark:text-slate-300">
                        {pickAcademyTri(lang, item.pillar)}
                      </span>
                      <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
                        {pickAcademyTri(lang, item.criterion)}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400 shrink-0">
                    +{item.weight}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* SUB-TOOL 3: VIVA & THESIS DEFENSE Q&A */}
      {subTab === "viva" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setVivaLevelFilter("all")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                vivaLevelFilter === "all"
                  ? "bg-emerald-600 text-white border-emerald-600"
                  : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300"
              }`}
            >
              {tx({
                vi: "Tất cả 10 Câu hỏi Hội đồng",
                en: "All 10 Viva Questions",
                zh: "全部 10 道答辩质询",
              })}
            </button>
            {(Object.keys(LEVEL_LABELS) as AcademyLevel[]).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setVivaLevelFilter(lvl)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                  vivaLevelFilter === lvl
                    ? "bg-emerald-600 text-white border-emerald-600"
                    : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300"
                }`}
              >
                {pickAcademyTri(lang, LEVEL_LABELS[lvl])}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {filteredViva.map((qa) => (
              <div
                key={qa.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4 shadow-2xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 text-[11px] font-bold">
                    {pickAcademyTri(lang, LEVEL_LABELS[qa.level])}
                  </span>
                  <GlossaryLink
                    slug={qa.dictionarySlug}
                    label={qa.dictionarySlug}
                  />
                </div>

                <h3 className="font-serif font-bold text-base sm:text-lg text-slate-900 dark:text-white leading-snug">
                  {pickAcademyTri(lang, qa.question)}
                </h3>

                <p className="text-xs text-slate-500 dark:text-slate-400 italic">
                  <strong className="not-italic text-slate-700 dark:text-slate-300">
                    {tx({
                      vi: "Ý đồ thực sự của Phản biện: ",
                      en: "What Examiners Really Probe: ",
                      zh: "评委背后的真实考察意图：",
                    })}
                  </strong>
                  {pickAcademyTri(lang, qa.hiddenIntent)}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 text-xs text-emerald-950 dark:text-emerald-100 leading-relaxed space-y-1">
                    <div className="font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                      <Sparkles size={13} />
                      <span>
                        {tx({
                          vi: "Cấu trúc Trả lời Thuyết phục Hội đồng:",
                          en: "Recommended Answer Architecture:",
                          zh: "高分标准应答框架：",
                        })}
                      </span>
                    </div>
                    <p>{pickAcademyTri(lang, qa.answerStructure)}</p>
                  </div>

                  <div className="p-4 rounded-xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/60 text-xs text-rose-950 dark:text-rose-100 leading-relaxed space-y-1">
                    <div className="font-bold text-rose-700 dark:text-rose-300 flex items-center gap-1.5">
                      <AlertTriangle size={13} />
                      <span>
                        {tx({
                          vi: "Bẫy Trả lời Tuyệt đối Phải Tránh:",
                          en: "Fatal Trap to Avoid:",
                          zh: "答辩现场严禁踩踏的雷区：",
                        })}
                      </span>
                    </div>
                    <p>{pickAcademyTri(lang, qa.trapToAvoid)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

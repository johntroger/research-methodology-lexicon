"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  CheckSquare,
  ClipboardCheck,
  Copy,
  Download,
  Eye,
  FileText,
  MessageSquareQuote,
  Play,
  RotateCcw,
  Shuffle,
  SlidersHorizontal,
  Sparkles,
  Square,
  Timer,
} from "lucide-react";
import GlossaryLink from "@/components/GlossaryLink";
import { downloadTextFile } from "@/lib/export-report";
import { useLanguage } from "@/lib/i18n";
import {
  ALL_ACADEMY_TEMPLATES,
  ALL_VIVA_DEFENSE_QA,
  LEVEL_LABELS,
  PRE_SUBMISSION_RUBRIC,
  applyTemplatePlaceholders,
  pickAcademyTri,
  type AcademyLevel,
} from "@/lib/academy";

type TemplatesSubTab = "templates" | "rubric" | "viva";

const VIVA_MASTERED_KEY = "rv_viva_mastered_v1";
const MOCK_VIVA_SECONDS = 90;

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
    ALL_ACADEMY_TEMPLATES[0].id,
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Live Template Placeholder Customizer
  const [customTitle, setCustomTitle] = useState("");
  const [customAuthor, setCustomAuthor] = useState("");
  const [customTarget, setCustomTarget] = useState("");
  const [customMethod, setCustomMethod] = useState("");

  // Viva Filter + Mock Viva 90s Simulator
  const [vivaLevelFilter, setVivaLevelFilter] = useState<AcademyLevel | "all">(
    "all",
  );
  const [vivaMode, setVivaMode] = useState<"browse" | "mock">("browse");
  const [mockIdx, setMockIdx] = useState(0);
  const [mockSeconds, setMockSeconds] = useState(MOCK_VIVA_SECONDS);
  const [mockRunning, setMockRunning] = useState(false);
  const [mockRevealed, setMockRevealed] = useState(false);
  const [mockNotes, setMockNotes] = useState("");
  const [masteredVivaIds, setMasteredVivaIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(VIVA_MASTERED_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setMasteredVivaIds(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (!mockRunning) return;
    const id = window.setInterval(() => {
      setMockSeconds((s) => {
        if (s <= 1) {
          setMockRunning(false);
          setMockRevealed(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [mockRunning]);

  const toggleMasteredViva = (id: string) => {
    setMasteredVivaIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev, id];
      try {
        localStorage.setItem(VIVA_MASTERED_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const activeTemplate =
    ALL_ACADEMY_TEMPLATES.find((t) => t.id === selectedTplId) ||
    ALL_ACADEMY_TEMPLATES[0];

  const renderedTemplateMarkdown = useMemo(() => {
    const raw = pickAcademyTri(lang, activeTemplate.markdownContent);
    return applyTemplatePlaceholders(raw, {
      title: customTitle,
      author: customAuthor,
      target: customTarget,
      method: customMethod,
    });
  }, [
    activeTemplate,
    lang,
    customTitle,
    customAuthor,
    customTarget,
    customMethod,
  ]);

  const rubricScore = useMemo(
    () =>
      PRE_SUBMISSION_RUBRIC.reduce(
        (acc, item) =>
          checkedRubricIds.includes(item.id) ? acc + item.weight : acc,
        0,
      ),
    [checkedRubricIds],
  );

  // Pillar breakdown for Rubric
  const pillarBreakdown = useMemo(() => {
    const map = new Map<string, { label: string; earned: number; max: number }>();
    for (const item of PRE_SUBMISSION_RUBRIC) {
      const key = item.pillar.en;
      const cur = map.get(key) || {
        label: pickAcademyTri(lang, item.pillar),
        earned: 0,
        max: 0,
      };
      cur.max += item.weight;
      if (checkedRubricIds.includes(item.id)) cur.earned += item.weight;
      map.set(key, cur);
    }
    return [...map.values()];
  }, [checkedRubricIds, lang]);

  const filteredViva = useMemo(
    () =>
      ALL_VIVA_DEFENSE_QA.filter(
        (v) => vivaLevelFilter === "all" || v.level === vivaLevelFilter,
      ),
    [vivaLevelFilter],
  );

  const activeMockQa =
    filteredViva[mockIdx % Math.max(1, filteredViva.length)] ||
    ALL_VIVA_DEFENSE_QA[0];

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 2000);
  };

  const handleExportRubricReport = () => {
    const passed = PRE_SUBMISSION_RUBRIC.filter((i) =>
      checkedRubricIds.includes(i.id),
    );
    const missing = PRE_SUBMISSION_RUBRIC.filter(
      (i) => !checkedRubricIds.includes(i.id),
    );
    const lines = [
      `# Pre-Submission Readiness Audit Report (${rubricScore}/100)`,
      `- Verdict: ${
        rubricScore >= 85
          ? "READY FOR SUBMISSION"
          : rubricScore >= 65
            ? "NEEDS TARGETED REVISION"
            : "HIGH DESK-REJECT RISK"
      }`,
      "",
      `## Missing Priority Items (${missing.length})`,
      ...(missing.length
        ? missing.map(
            (m) =>
              `- [ ] (+${m.weight} pts) [${pickAcademyTri(lang, m.pillar)}] ${pickAcademyTri(lang, m.criterion)}`,
          )
        : ["- None! All 12 Q1 criteria satisfied."]),
      "",
      `## Passed Items (${passed.length})`,
      ...passed.map(
        (p) =>
          `- [x] (+${p.weight} pts) [${pickAcademyTri(lang, p.pillar)}] ${pickAcademyTri(lang, p.criterion)}`,
      ),
    ];
    downloadTextFile(lines.join("\n"), "q1-readiness-audit-report.md");
  };

  const startMockQuestion = (nextIdx: number) => {
    setMockIdx(nextIdx);
    setMockSeconds(MOCK_VIVA_SECONDS);
    setMockRunning(true);
    setMockRevealed(false);
    setMockNotes("");
  };

  return (
    <div className="space-y-6">
      {/* 1. STUDIO HERO BANNER */}
      <section className="rounded-2xl bg-gradient-to-r from-[#0B1F3F] via-[#146EBE] to-[#0F766E] text-white p-6 sm:p-7 flex flex-col xl:flex-row xl:items-center justify-between gap-5 shadow-sm">
        <div className="space-y-2 max-w-3xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider bg-white/15 px-3 py-1 rounded-full">
            <ClipboardCheck className="w-3.5 h-3.5 text-amber-300" />
            <span>
              {tx({
                vi: "Templates, Rubric & Mock Viva Studio • Chuẩn Nộp Bài Q1 & Bảo Vệ Hội Đồng",
                en: "Templates, Rubric & Mock Viva Studio • Submission & Defense Toolkit",
                zh: "学术模板定制、自查量表与 90 秒答辩模拟工作室",
              })}
            </span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold leading-snug">
            {tx({
              vi: `Xưởng Mẫu biểu Cá nhân hóa (${ALL_ACADEMY_TEMPLATES.length} mẫu), Rubric 100 Điểm & Phòng Tập Bảo vệ (${ALL_VIVA_DEFENSE_QA.length} câu)`,
              en: `Customizable Templates (${ALL_ACADEMY_TEMPLATES.length}), 100-Pt Rubric & Timed Mock Viva (${ALL_VIVA_DEFENSE_QA.length} Qs)`,
              zh: `可定制科研模板（${ALL_ACADEMY_TEMPLATES.length} 套）、100 分自查量表与限时答辩模拟（${ALL_VIVA_DEFENSE_QA.length} 题）`,
            })}
          </h2>
          <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
            {tx({
              vi: "Điền nhanh thông tin đề tài để xuất ngay bộ 9 mẫu chuẩn (Đề cương, OSF PAP, IRB, CRediT + AI Disclosure, R&R, 12 Slide Bảo vệ), chấm điểm sẵn sàng chống Desk-Reject và tập trả lời hội đồng tính giờ 90 giây.",
              en: "Auto-fill 9 submission-ready Markdown templates (Proposal, OSF PAP, IRB, CRediT + AI Disclosure, R&R, 12-Slide Deck), audit manuscript readiness with pillar scores, and rehearse tough examiners under a 90-second timer.",
              zh: "输入课题信息一键生成 9 套标准模板（含 OSF 预注册、IRB 同意书、CRediT + AI 披露、12 页答辩脚本），分维度自评投稿完备度，并开启 90 秒限时答辩模拟。",
            })}
          </p>
        </div>

        <dl className="rounded-xl bg-white/10 border border-white/20 p-4 grid grid-cols-3 gap-5 shrink-0 text-center">
          <div>
            <dd className="text-2xl font-extrabold tabular-nums">
              {ALL_ACADEMY_TEMPLATES.length}
            </dd>
            <dt className="text-[11px] text-sky-100">
              {tx({ vi: "Mẫu chuẩn", en: "Templates", zh: "标准模板" })}
            </dt>
          </div>
          <div>
            <dd className="text-2xl font-extrabold tabular-nums text-amber-300">
              {rubricScore}/100
            </dd>
            <dt className="text-[11px] text-sky-100">
              {tx({ vi: "Điểm Rubric", en: "Rubric", zh: "自查评分" })}
            </dt>
          </div>
          <div>
            <dd className="text-2xl font-extrabold tabular-nums text-emerald-300">
              {masteredVivaIds.length}/{ALL_VIVA_DEFENSE_QA.length}
            </dd>
            <dt className="text-[11px] text-sky-100">
              {tx({ vi: "Tự tin Viva", en: "Viva Ready", zh: "答辩就绪" })}
            </dt>
          </div>
        </dl>
      </section>

      {/* 2. 3 SUB-TOOL UNDERLINE TABS */}
      <nav className="flex gap-1 overflow-x-auto border-b border-slate-200 dark:border-slate-800">
        {(
          [
            {
              id: "templates" as const,
              Icon: FileText,
              label: tx({
                vi: `1. Bộ ${ALL_ACADEMY_TEMPLATES.length} Mẫu biểu Cá nhân hóa (.md)`,
                en: `1. ${ALL_ACADEMY_TEMPLATES.length} Customizable Templates (.md)`,
                zh: `1. ${ALL_ACADEMY_TEMPLATES.length} 套可定制科研模板 (.md)`,
              }),
            },
            {
              id: "rubric" as const,
              Icon: ClipboardCheck,
              label: tx({
                vi: `2. Rubric 12 Tiêu chí Tự Kiểm toán (${rubricScore}/100)`,
                en: `2. 12-Point Readiness Rubric (${rubricScore}/100)`,
                zh: `2. 12 项投稿自查量表 (${rubricScore}/100)`,
              }),
            },
            {
              id: "viva" as const,
              Icon: MessageSquareQuote,
              label: tx({
                vi: `3. Hỏi đáp & Tập Bảo vệ 90s (${ALL_VIVA_DEFENSE_QA.length} câu)`,
                en: `3. Viva Q&A & 90s Mock Defense (${ALL_VIVA_DEFENSE_QA.length} Qs)`,
                zh: `3. 答辩题库与 90 秒限时演练 (${ALL_VIVA_DEFENSE_QA.length} 题)`,
              }),
            },
          ] as const
        ).map(({ id, Icon, label }) => {
          const on = subTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setSubTab(id)}
              className={`shrink-0 px-4 py-2.5 text-xs sm:text-sm font-semibold border-b-2 -mb-px inline-flex items-center gap-1.5 transition cursor-pointer ${
                on
                  ? "border-[#146EBE] text-[#146EBE] dark:text-sky-300"
                  : "border-transparent text-slate-600 dark:text-slate-400 hover:text-[#146EBE]"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>

      {/* ================================================================= */}
      {/* SUB-TOOL 1: 9 CUSTOMIZABLE TEMPLATES                              */}
      {/* ================================================================= */}
      {subTab === "templates" && (
        <div className="space-y-5">
          {/* Live Placeholder Customizer Bar */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#146EBE]" />
                <span>
                  {tx({
                    vi: "Điền nhanh Thông tin Đề tài (Tự động chèn vào Mẫu OSF, IRB, CRediT & 12 Slide)",
                    en: "Quick Project Auto-Fill (Live-interpolates into OSF, IRB, CRediT & 12-Slide templates)",
                    zh: "快速填入课题信息（实时自动填充至 OSF、IRB、CRediT 与答辩大纲）",
                  })}
                </span>
              </span>
              {(customTitle || customAuthor || customTarget || customMethod) && (
                <button
                  type="button"
                  onClick={() => {
                    setCustomTitle("");
                    setCustomAuthor("");
                    setCustomTarget("");
                    setCustomMethod("");
                  }}
                  className="text-[#146EBE] font-bold hover:underline cursor-pointer"
                >
                  {tx({ vi: "Xóa nhanh", en: "Clear", zh: "清空" })}
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              <input
                type="text"
                value={customTitle}
                onChange={(e) => setCustomTitle(e.target.value)}
                placeholder={tx({
                  vi: "Tên đề tài nghiên cứu...",
                  en: "Study / Manuscript Title...",
                  zh: "研究课题 / 论文题目...",
                })}
                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
              />
              <input
                type="text"
                value={customAuthor}
                onChange={(e) => setCustomAuthor(e.target.value)}
                placeholder={tx({
                  vi: "Tác giả / Ứng viên...",
                  en: "Author / Candidate Name...",
                  zh: "作者 / 答辩人姓名...",
                })}
                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
              />
              <input
                type="text"
                value={customTarget}
                onChange={(e) => setCustomTarget(e.target.value)}
                placeholder={tx({
                  vi: "Tạp chí Q1 / Hội đồng...",
                  en: "Target Journal / Committee...",
                  zh: "目标期刊 / 答辩委员会...",
                })}
                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
              />
              <input
                type="text"
                value={customMethod}
                onChange={(e) => setCustomMethod(e.target.value)}
                placeholder={tx({
                  vi: "Thiết kế & Cỡ mẫu (vd: PLS-SEM, N=350)...",
                  en: "Design & Sample (e.g., 2x2 RCT, N=400)...",
                  zh: "方法与样本量（如 PLS-SEM, N=350）...",
                })}
                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
              />
            </div>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4 space-y-2">
              {ALL_ACADEMY_TEMPLATES.map((tpl, idx) => {
                const active = tpl.id === activeTemplate.id;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => setSelectedTplId(tpl.id)}
                    className={`w-full text-left rounded-xl p-3.5 border transition cursor-pointer space-y-1 ${
                      active
                        ? "border-[#146EBE] bg-[#146EBE] text-white shadow-sm"
                        : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-[#146EBE]"
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono font-bold">
                      <span>#0{idx + 1}</span>
                      <span
                        className={
                          active
                            ? "text-sky-100"
                            : "text-[#146EBE] dark:text-sky-300"
                        }
                      >
                        {pickAcademyTri(lang, tpl.categoryBadge)}
                      </span>
                    </div>
                    <h3 className="font-serif font-bold text-xs sm:text-sm leading-snug">
                      {pickAcademyTri(lang, tpl.title)}
                    </h3>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4 shadow-xs">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
                <div className="space-y-1">
                  <h3 className="font-serif font-bold text-lg sm:text-xl text-slate-900 dark:text-white">
                    {pickAcademyTri(lang, activeTemplate.title)}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    {pickAcademyTri(lang, activeTemplate.description)}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(activeTemplate.id, renderedTemplateMarkdown)
                    }
                    className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-[#146EBE] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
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
                        renderedTemplateMarkdown,
                        activeTemplate.filename,
                      )
                    }
                    className="px-3.5 py-2 rounded-xl bg-[#146EBE] hover:bg-[#0f5ba0] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shadow-2xs"
                  >
                    <Download size={13} />
                    <span>{activeTemplate.filename}</span>
                  </button>
                </div>
              </div>

              <pre className="p-4 sm:p-5 rounded-xl bg-[#0B1F3F] text-sky-50 font-mono text-xs leading-relaxed overflow-x-auto whitespace-pre-wrap max-h-[540px] overflow-y-auto border border-slate-800">
                {renderedTemplateMarkdown}
              </pre>

              <div className="flex flex-wrap items-center gap-1.5">
                {activeTemplate.dictionarySlugs.map((slug) => (
                  <GlossaryLink key={slug} slug={slug} label={slug} />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* SUB-TOOL 2: 12-ITEM PRE-SUBMISSION RUBRIC + PILLAR SCORES + EXPORT*/}
      {/* ================================================================= */}
      {subTab === "rubric" && (
        <div className="space-y-5">
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 space-y-5 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
                  {tx({
                    vi: "Bảng Kiểm 12 Tiêu chí Tự Kiểm toán Chống Desk-Reject",
                    en: "12-Point Anti-Desk-Reject Manuscript & Thesis Rubric",
                    zh: "12 项防直接拒稿（Anti-Desk-Reject）自查量表",
                  })}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                  {rubricScore >= 85
                    ? tx({
                        vi: "Trạng thái: SẴN SÀNG NỘP BÀI Q1 / HỘI ĐỒNG (≥ 85/100)",
                        en: "Verdict: SUBMISSION-READY FOR Q1 / COMMITTEE (>= 85/100)",
                        zh: "评估结果：已达 Q1 投稿与送审标准（≥ 85/100）",
                      })
                    : rubricScore >= 65
                      ? tx({
                          vi: "Trạng thái: CẦN BỔ SUNG CÁC MỤC CHƯA ĐẠT TRƯỚC KHI NỘP (65–84/100)",
                          en: "Verdict: TARGETED POLISH NEEDED BEFORE SUBMISSION (65–84/100)",
                          zh: "评估结果：建议补齐未勾选核心项后再提交（65–84/100）",
                        })
                      : tx({
                          vi: "Trạng thái: NGUY CƠ DESK-REJECT CAO — CẦN RÀ SOÁT KỸ (< 65/100)",
                          en: "Verdict: HIGH DESK-REJECT RISK — ADDRESS GAPS FIRST (< 65/100)",
                          zh: "评估结果：初审拒稿风险较高，请优先排查短板（< 65/100）",
                        })}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div
                  className={`px-4 py-2 rounded-xl font-mono text-sm font-extrabold ${
                    rubricScore >= 85
                      ? "bg-emerald-600 text-white"
                      : rubricScore >= 65
                        ? "bg-amber-500 text-white"
                        : "bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200"
                  }`}
                >
                  {rubricScore} / 100 pts
                </div>
                <button
                  type="button"
                  onClick={handleExportRubricReport}
                  className="px-3.5 py-2 rounded-xl bg-[#146EBE] hover:bg-[#0f5ba0] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Download size={13} />
                  <span>
                    {tx({
                      vi: "Xuất Báo cáo (.md)",
                      en: "Export Report (.md)",
                      zh: "导出审计报告 (.md)",
                    })}
                  </span>
                </button>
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

            {/* Pillar Breakdown Bars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {pillarBreakdown.map((pl) => (
                <div
                  key={pl.label}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3 space-y-1.5"
                >
                  <div className="flex justify-between text-xs font-bold">
                    <span className="truncate text-slate-700 dark:text-slate-200">
                      {pl.label}
                    </span>
                    <span className="font-mono text-[#146EBE] dark:text-sky-300">
                      {pl.earned}/{pl.max}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#146EBE] transition-all"
                      style={{ width: `${(pl.earned / Math.max(1, pl.max)) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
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
                        : "border-slate-200 dark:border-slate-800 hover:border-[#146EBE]"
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
                    <span className="font-mono text-xs font-bold text-[#146EBE] dark:text-sky-300 shrink-0">
                      +{item.weight}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* ================================================================= */}
      {/* SUB-TOOL 3: 14 VIVA Q&As + 90-SECOND TIMED MOCK VIVA SIMULATOR    */}
      {/* ================================================================= */}
      {subTab === "viva" && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setVivaLevelFilter("all")}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  vivaLevelFilter === "all"
                    ? "bg-[#146EBE] text-white border-[#146EBE]"
                    : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300"
                }`}
              >
                {tx({
                  vi: `Tất cả (${ALL_VIVA_DEFENSE_QA.length} câu)`,
                  en: `All (${ALL_VIVA_DEFENSE_QA.length} Qs)`,
                  zh: `全部 (${ALL_VIVA_DEFENSE_QA.length} 题)`,
                })}
              </button>
              {(Object.keys(LEVEL_LABELS) as AcademyLevel[]).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => {
                    setVivaLevelFilter(lvl);
                    setMockIdx(0);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                    vivaLevelFilter === lvl
                      ? "bg-[#146EBE] text-white border-[#146EBE]"
                      : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {pickAcademyTri(lang, LEVEL_LABELS[lvl])}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setVivaMode("browse");
                  setMockRunning(false);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                  vivaMode === "browse"
                    ? "bg-[#146EBE] text-white border-[#146EBE]"
                    : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                }`}
              >
                {tx({ vi: "Xem toàn bộ danh sách", en: "Browse All Q&A", zh: "浏览全部问答" })}
              </button>
              <button
                type="button"
                onClick={() => {
                  setVivaMode("mock");
                  startMockQuestion(0);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
                  vivaMode === "mock"
                    ? "bg-amber-400 text-[#0B1F3F]"
                    : "bg-[#0B1F3F] text-white hover:bg-[#146EBE]"
                }`}
              >
                <Timer className="w-3.5 h-3.5" />
                <span>
                  {tx({
                    vi: "Tập Bảo vệ 90 Giây (Mock Viva)",
                    en: "90s Timed Mock Viva",
                    zh: "90 秒限时模拟答辩",
                  })}
                </span>
              </button>
            </div>
          </div>

          {vivaMode === "mock" ? (
            <section className="rounded-2xl border-2 border-[#146EBE]/40 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-5 shadow-md">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-[#0B1F3F] text-amber-300 font-mono text-xs font-bold">
                    {tx({ vi: "CÂU HỎI HỘI ĐỒNG", en: "EXAMINER PROMPT", zh: "答辩评委质询" })}{" "}
                    {(mockIdx % filteredViva.length) + 1}/{filteredViva.length}
                  </span>
                  <GlossaryLink
                    slug={activeMockQa.dictionarySlug}
                    label={activeMockQa.dictionarySlug}
                  />
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`font-mono text-xl font-extrabold tabular-nums inline-flex items-center gap-1.5 ${
                      mockSeconds <= 15 ? "text-rose-600" : "text-[#146EBE]"
                    }`}
                  >
                    <Timer className="w-5 h-5" />
                    <span>{mockSeconds}s</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setMockRunning((r) => !r)}
                    className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Play className="w-3 h-3" />
                    <span>
                      {mockRunning
                        ? tx({ vi: "Tạm dừng", en: "Pause", zh: "暂停" })
                        : tx({ vi: "Tiếp tục", en: "Resume", zh: "继续" })}
                    </span>
                  </button>
                </div>
              </div>

              <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-snug">
                &ldquo;{pickAcademyTri(lang, activeMockQa.question)}&rdquo;
              </h3>

              <textarea
                rows={3}
                value={mockNotes}
                onChange={(e) => setMockNotes(e.target.value)}
                placeholder={tx({
                  vi: "Gạch nhanh 3 ý chính bạn sẽ trả lời hội đồng trước khi bấm Xem gợi ý chuẩn...",
                  en: "Jot down your 3 key defense bullets before revealing the model architecture...",
                  zh: "在查看标准应答策略前，先快速列出你的 3 条答辩要点...",
                })}
                className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm"
              />

              {!mockRevealed ? (
                <button
                  type="button"
                  onClick={() => {
                    setMockRunning(false);
                    setMockRevealed(true);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-[#146EBE] hover:bg-[#0f5ba0] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                  <span>
                    {tx({
                      vi: "Mở Cấu trúc Trả lời Chuẩn & Bẫy cần tránh",
                      en: "Reveal Model Defense & Fatal Trap",
                      zh: "查看高分应答框架与雷区",
                    })}
                  </span>
                </button>
              ) : (
                <div className="space-y-4">
                  <p className="text-xs text-slate-500 italic">
                    <strong className="not-italic text-slate-700 dark:text-slate-300">
                      {tx({
                        vi: "Ý đồ thực sự của Phản biện: ",
                        en: "Hidden Examiner Intent: ",
                        zh: "评委真实考察意图：",
                      })}
                    </strong>
                    {pickAcademyTri(lang, activeMockQa.hiddenIntent)}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="p-4 rounded-xl bg-emerald-50/75 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 text-xs text-emerald-950 dark:text-emerald-100 leading-relaxed">
                      <strong className="block text-emerald-800 dark:text-emerald-300 mb-1">
                        ✓{" "}
                        {tx({
                          vi: "Cấu trúc Trả lời Thuyết phục:",
                          en: "Recommended Answer Architecture:",
                          zh: "高分标准应答框架：",
                        })}
                      </strong>
                      {pickAcademyTri(lang, activeMockQa.answerStructure)}
                    </div>
                    <div className="p-4 rounded-xl bg-rose-50/75 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 text-xs text-rose-950 dark:text-rose-100 leading-relaxed">
                      <strong className="block text-rose-700 dark:text-rose-300 mb-1">
                        ✕{" "}
                        {tx({
                          vi: "Bẫy Trả lời Phải Tránh:",
                          en: "Fatal Trap to Avoid:",
                          zh: "严禁踩踏的答辩雷区：",
                        })}
                      </strong>
                      {pickAcademyTri(lang, activeMockQa.trapToAvoid)}
                    </div>
                  </div>
                </div>
              )}

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => toggleMasteredViva(activeMockQa.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
                    masteredVivaIds.includes(activeMockQa.id)
                      ? "bg-emerald-600 text-white"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {masteredVivaIds.includes(activeMockQa.id)
                      ? tx({ vi: "Đã tự tin bảo vệ ✓", en: "Confident ✓", zh: "已能从容应对 ✓" })
                      : tx({ vi: "Đánh dấu Đã tự tin", en: "Mark Confident", zh: "标记为已掌握" })}
                  </span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      startMockQuestion(
                        Math.floor(Math.random() * filteredViva.length),
                      )
                    }
                    className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Shuffle className="w-3.5 h-3.5" />
                    <span>{tx({ vi: "Rút câu ngẫu nhiên", en: "Random Q", zh: "随机抽题" })}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      startMockQuestion((mockIdx + 1) % filteredViva.length)
                    }
                    className="px-4 py-2 rounded-xl bg-[#146EBE] hover:bg-[#0f5ba0] text-white text-xs font-bold cursor-pointer"
                  >
                    {tx({ vi: "Câu hỏi tiếp theo →", en: "Next Question →", zh: "下一道质询 →" })}
                  </button>
                </div>
              </div>
            </section>
          ) : (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
              {filteredViva.map((qa) => {
                const mastered = masteredVivaIds.includes(qa.id);
                return (
                  <div
                    key={qa.id}
                    className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3.5 shadow-2xs flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-sky-50 dark:bg-sky-950/60 text-[#146EBE] dark:text-sky-300 text-[11px] font-bold">
                          {pickAcademyTri(lang, LEVEL_LABELS[qa.level])}
                        </span>
                        <div className="flex items-center gap-2">
                          <GlossaryLink slug={qa.dictionarySlug} compact />
                          <button
                            type="button"
                            onClick={() => toggleMasteredViva(qa.id)}
                            className={`px-2 py-0.5 rounded-lg text-[10px] font-bold cursor-pointer ${
                              mastered
                                ? "bg-emerald-600 text-white"
                                : "bg-slate-100 dark:bg-slate-800 text-slate-500"
                            }`}
                          >
                            {mastered ? "✓ Ready" : "+ Mark"}
                          </button>
                        </div>
                      </div>

                      <h3 className="font-serif font-bold text-sm sm:text-base text-slate-900 dark:text-white leading-snug">
                        {pickAcademyTri(lang, qa.question)}
                      </h3>

                      <p className="text-xs text-slate-500 dark:text-slate-400 italic">
                        <strong className="not-italic text-slate-700 dark:text-slate-300">
                          {tx({
                            vi: "Ý đồ Phản biện: ",
                            en: "Examiner Intent: ",
                            zh: "评委意图：",
                          })}
                        </strong>
                        {pickAcademyTri(lang, qa.hiddenIntent)}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-2.5 pt-1">
                      <div className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 text-xs text-emerald-950 dark:text-emerald-100 leading-relaxed space-y-1">
                        <div className="font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                          <Sparkles size={13} />
                          <span>
                            {tx({
                              vi: "Cấu trúc Trả lời Chuẩn:",
                              en: "Model Answer Structure:",
                              zh: "高分标准应答框架：",
                            })}
                          </span>
                        </div>
                        <p>{pickAcademyTri(lang, qa.answerStructure)}</p>
                      </div>

                      <div className="p-3.5 rounded-xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/60 text-xs text-rose-950 dark:text-rose-100 leading-relaxed space-y-1">
                        <div className="font-bold text-rose-700 dark:text-rose-300 flex items-center gap-1.5">
                          <AlertTriangle size={13} />
                          <span>
                            {tx({
                              vi: "Bẫy Phải Tránh:",
                              en: "Trap to Avoid:",
                              zh: "答辩雷区：",
                            })}
                          </span>
                        </div>
                        <p>{pickAcademyTri(lang, qa.trapToAvoid)}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

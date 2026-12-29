"use client";

import React, { useMemo, useState, useEffect } from "react";
import {
  Layers,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Plus,
  BookOpen,
  Wand2,
  Compass,
  Copy,
  Check,
  Download,
  Trash2,
  X,
  ClipboardList,
  HelpCircle,
  Tags,
} from "lucide-react";
import { tx, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import {
  QUESTION_FRAMEWORKS,
  QuestionFrameworkId,
  ResearchDomainId,
  getQuestionFramework,
  getResearchDomain,
  auditQuestionFiner,
} from "@/lib/research-lab-domains";
import {
  ReviewGoalId,
  recommendFrameworkFromGoal,
  smartExtractTopicAcrossDomains,
  generateSubResearchQuestions,
  buildDefaultEligibilityCriteria,
  buildEligibilityMarkdown,
  buildEligibilityLatex,
  buildBooleanPreviewFromTerms,
  buildFramingBriefMarkdown,
  getAllDomainLibraryExamples,
  EligibilityCriterionRow,
} from "@/lib/research-frameworks-engine";
import { HandoffPayload } from "@/lib/marketing-lab-data";

interface MultiFrameworkStudioPanelProps {
  languageMode: SupportedLanguage;
  domainId: ResearchDomainId;
  savedTopicText?: string;
  onSaveTopicText?: (text: string) => void;
  onHandoffToBoolean: (payload: HandoffPayload) => void;
  onToast: (msg: string) => void;
}

type StudioSubTab = "pillars" | "questions" | "criteria";

const WIZARD_GOALS: {
  id: ReviewGoalId;
  vi: string;
  en: string;
  zh: string;
}[] = [
  {
    id: "map-field",
    vi: "Lập bản đồ lĩnh vực / Trắc lượng thư mục",
    en: "Map field breadth / Bibliometrics",
    zh: "绘制领域全景 / 文献计量",
  },
  {
    id: "causal-intervention",
    vi: "Đo tác động can thiệp / Meta-Analysis",
    en: "Test intervention effect / Meta-Analysis",
    zh: "评估干预效应 / 元分析",
  },
  {
    id: "observational-shock",
    vi: "Dữ liệu bảng / Cú sốc chính sách (DID, RDD)",
    en: "Observational / Policy shock (DID, RDD)",
    zh: "观察性面板 / 政策冲击（DID/RDD）",
  },
  {
    id: "management-mechanism",
    vi: "Giải thích cơ chế quản trị (How & Why)",
    en: "Management mechanism (How & Why)",
    zh: "解释管理作用机制（如何生效）",
  },
  {
    id: "qualitative-experience",
    vi: "Tổng hợp nghiên cứu Định tính / Phỏng vấn",
    en: "Qualitative / Interview synthesis",
    zh: "质性研究 / 访谈证据合成",
  },
  {
    id: "domain-gaps",
    vi: "SLR tìm khoảng trống Lý thuyết – Phương pháp",
    en: "Domain SLR for Theory/Method gaps",
    zh: "领域系统综述（理论/方法空白）",
  },
  {
    id: "conceptual-chain",
    vi: "Xây mô hình Tiền tố → Quyết định → Kết quả",
    en: "Build Antecedents -> Decisions -> Outcomes",
    zh: "构建前因 → 决策 → 结果概念链",
  },
];

function downloadText(content: string, filename: string, mime = "text/plain;charset=utf-8;") {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function MultiFrameworkStudioPanel({
  languageMode,
  domainId,
  savedTopicText = "",
  onSaveTopicText,
  onHandoffToBoolean,
  onToast,
}: MultiFrameworkStudioPanelProps) {
  const t = (vi: string, en: string, zh: string) =>
    tx(languageMode, { vi, en, zh });
  const domain = getResearchDomain(domainId);

  const [frameworkId, setFrameworkId] = useState<QuestionFrameworkId>("pcc");
  const [subTab, setSubTab] = useState<StudioSubTab>("pillars");
  const [showWizard, setShowWizard] = useState(false);
  const [wizardGoal, setWizardGoal] = useState<ReviewGoalId>("domain-gaps");
  const [topicDraft, setTopicDraft] = useState(savedTopicText);
  const [slots, setSlots] = useState<Record<string, string>>({});
  const [termsBySlot, setTermsBySlot] = useState<Record<string, string[]>>({});
  const [newTermInput, setNewTermInput] = useState<Record<string, string>>({});
  const [customMainQuestion, setCustomMainQuestion] = useState("");
  const [criteriaRows, setCriteriaRows] = useState<EligibilityCriterionRow[]>([]);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [showAllDomainExamples, setShowAllDomainExamples] = useState(false);

  const framework = getQuestionFramework(frameworkId);
  const wizardRec = useMemo(() => recommendFrameworkFromGoal(wizardGoal), [wizardGoal]);
  const allDomainExamples = useMemo(() => getAllDomainLibraryExamples(), []);

  useEffect(() => {
    setTopicDraft(savedTopicText);
  }, [savedTopicText]);

  // Regenerate default criteria whenever framework, domain, or language changes and user hasn't customized
  useEffect(() => {
    setCriteriaRows(buildDefaultEligibilityCriteria(framework, slots, domain, languageMode));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [frameworkId, domainId, languageMode]);

  const autoQuestion = useMemo(() => {
    if (languageMode === "vi") return framework.buildQuestionVi(slots);
    if (languageMode === "zh") return framework.buildQuestionZh(slots);
    return framework.buildQuestionEn(slots);
  }, [framework, slots, languageMode]);

  const activeMainQuestion = customMainQuestion.trim() || autoQuestion;

  const subQuestions = useMemo(
    () => generateSubResearchQuestions(framework, slots, languageMode),
    [framework, slots, languageMode]
  );

  const filledCount = framework.slots.filter(
    (s) =>
      (slots[s.key] || "").trim().length > 0 ||
      (termsBySlot[s.key] || []).length > 0
  ).length;

  const finer = useMemo(
    () => auditQuestionFiner(activeMainQuestion, filledCount, framework.slots.length),
    [activeMainQuestion, filledCount, framework.slots.length]
  );

  const booleanPreview = useMemo(
    () => buildBooleanPreviewFromTerms(framework, slots, termsBySlot),
    [framework, slots, termsBySlot]
  );

  const handleCopy = async (key: string, text: string) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      onToast(t("Đã sao chép!", "Copied to clipboard!", "已复制！"));
      setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      onToast(t("Không thể sao chép", "Copy failed", "复制失败"));
    }
  };

  const handleSmartExtract = (overrideText?: string) => {
    const raw = (overrideText ?? topicDraft).trim();
    if (!raw) {
      onToast(
        t(
          "Hãy dán tên đề tài hoặc câu hỏi nghiên cứu vào ô trên trước",
          "Paste a research topic or title first",
          "请先粘贴研究主题或题目"
        )
      );
      return;
    }
    const extracted = smartExtractTopicAcrossDomains(raw, domainId);
    setFrameworkId(extracted.recommendedFrameworkId);
    setSlots(extracted.slots);
    setTermsBySlot(extracted.termsBySlot);
    setCustomMainQuestion("");
    const detectedDom = getResearchDomain(extracted.detectedDomainId);
    const detectedFw = getQuestionFramework(extracted.recommendedFrameworkId);
    setCriteriaRows(
      buildDefaultEligibilityCriteria(detectedFw, extracted.slots, detectedDom, languageMode)
    );
    onToast(
      t(
        `Đã tách tự động: Ngành ${detectedDom.shortVi} · Khung ${detectedFw.code} (${extracted.confidence}% khớp)`,
        `Auto-extracted: ${detectedDom.shortEn} · ${detectedFw.code} (${extracted.confidence}% match)`,
        `已自动提取：${detectedDom.shortZh} · ${detectedFw.code} 框架（匹配度 ${extracted.confidence}%）`
      )
    );
  };

  const applySamplePrompt = (
    defaultSlots: Record<string, string>,
    sampleText: string,
    targetDomainId: ResearchDomainId = domainId
  ) => {
    setTopicDraft(sampleText);
    onSaveTopicText?.(sampleText);
    setSlots((prev) => ({ ...prev, ...defaultSlots }));
    // Populate starter terms from slot values
    const nextTerms: Record<string, string[]> = {};
    for (const [k, v] of Object.entries(defaultSlots)) {
      nextTerms[k] = v
        .split(/[,;&]+|\band\b/i)
        .map((x) => x.trim())
        .filter((x) => x.length >= 2)
        .map((x) => (x.includes(" ") ? `"${x}"` : x));
    }
    setTermsBySlot((prev) => ({ ...prev, ...nextTerms }));
    setCustomMainQuestion("");
    const targetDom = getResearchDomain(targetDomainId);
    setCriteriaRows(
      buildDefaultEligibilityCriteria(framework, { ...slots, ...defaultSlots }, targetDom, languageMode)
    );
    onToast(
      t(
        "Đã nạp ví dụ mẫu + bộ từ khóa đồng nghĩa!",
        "Loaded domain example + synonym keywords!",
        "已加载示例与推荐检索词！"
      )
    );
  };

  const addTermChip = (slotKey: string, rawTerm?: string) => {
    const val = (rawTerm ?? newTermInput[slotKey] ?? "").trim();
    if (!val) return;
    const formatted =
      val.includes(" ") && !val.startsWith('"') && !val.endsWith('"')
        ? `"${val}"`
        : val;
    setTermsBySlot((prev) => {
      const existing = prev[slotKey] || [];
      if (existing.includes(formatted)) return prev;
      return { ...prev, [slotKey]: [...existing, formatted] };
    });
    if (!rawTerm) {
      setNewTermInput((prev) => ({ ...prev, [slotKey]: "" }));
    }
  };

  const removeTermChip = (slotKey: string, term: string) => {
    setTermsBySlot((prev) => ({
      ...prev,
      [slotKey]: (prev[slotKey] || []).filter((x) => x !== term),
    }));
  };

  const handleHandoff = () => {
    const filled = framework.slots
      .map((s) => {
        const chipTerms = termsBySlot[s.key] || [];
        const fallbackTerms = (slots[s.key] || "")
          .split(/[,;]+/)
          .map((x) => x.trim())
          .filter(Boolean)
          .map((x) => (x.includes(" ") && !x.startsWith('"') ? `"${x}"` : x));
        return {
          label: t(s.labelVi, s.labelEn, s.labelZh),
          terms: chipTerms.length > 0 ? chipTerms : fallbackTerms,
        };
      })
      .filter((x) => x.terms.length > 0);

    if (filled.length === 0) {
      onToast(
        t(
          "Nhập ít nhất 1 trụ cột hoặc từ khóa trước khi chuyển sang Boolean Lab",
          "Fill at least one pillar or keyword before transferring to Boolean Lab",
          "请至少填写一个框架要素或关键词后再转入 Boolean 实验室"
        )
      );
      return;
    }

    const payload: HandoffPayload = {
      populationLabel: filled[0]?.label || "Group A",
      populationTerms: filled[0]?.terms || [],
      conceptLabel: filled[1]?.label || "Group B",
      conceptTerms: filled[1]?.terms || [],
      contextLabel: filled[2]?.label || "Group C",
      contextTerms: filled[2]?.terms || [],
      subLabel: filled[3]?.label || "",
      subTerms: filled[3]?.terms || [],
      question: activeMainQuestion,
    };

    onHandoffToBoolean(payload);
  };

  const handleExportBrief = () => {
    const md = buildFramingBriefMarkdown({
      domain,
      framework,
      slots,
      termsBySlot,
      mainQuestion: activeMainQuestion,
      subQuestions,
      finerScore: finer.overall,
      booleanPreview,
      criteria: criteriaRows,
    });
    downloadText(md, `Framing-Brief-${framework.code}-${domain.id}.md`, "text/markdown;charset=utf-8;");
    onToast(
      t(
        `Đã xuất Hồ sơ Thiết kế ${framework.code} trọn bộ (.md)!`,
        `Exported complete ${framework.code} Framing Brief (.md)!`,
        `已导出完整 ${framework.code} 研究设计方案（.md）！`
      )
    );
  };

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 border border-indigo-200/90 dark:border-indigo-900/60 shadow-sm overflow-hidden">
      {/* Top Studio Header + Smart Auto-Extractor + 7 Frameworks Selector */}
      <div className="p-5 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-indigo-50/90 via-white to-purple-50/70 dark:from-indigo-950/35 dark:via-slate-900 dark:to-purple-950/25 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-indigo-700 dark:text-indigo-400">
              <Layers size={13} />
              <span>
                {t(
                  "Xưởng Khung Nghiên cứu Chuẩn Q1 · 7 Khung × 7 Khối ngành",
                  "Q1 Research Frameworks Workbench · 7 Frameworks × 7 Domains",
                  "Q1 研究框架工作台 · 7 大国际框架 × 7 大学科"
                )}
              </span>
            </div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5 flex flex-wrap items-center gap-2">
              <span>
                {t(
                  "Thiết kế Câu hỏi, Ma trận Từ khóa & Tiêu chí PRISMA / JBI",
                  "Question Framing, Synonym Matrix & PRISMA Eligibility Studio",
                  "研究问题构建、检索词矩阵与 PRISMA 纳排标准工作室"
                )}
              </span>
              <GlossaryLink slug={framework.glossarySlug} label={`${framework.code} ↗`} compact />
              <GlossaryLink slug="finer-criteria" label="FINER ↗" compact />
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowWizard((v) => !v)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 border cursor-pointer transition ${
                showWizard
                  ? "bg-purple-600 text-white border-purple-600"
                  : "bg-white dark:bg-slate-800 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800 hover:border-purple-400"
              }`}
            >
              <HelpCircle size={13} />
              <span>{t("Nên chọn khung nào?", "Which Framework?", "如何选择框架？")}</span>
            </button>
            <button
              type="button"
              onClick={handleExportBrief}
              className="px-3 py-1.5 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Download size={13} />
              <span>{t("Xuất Hồ sơ (.md)", "Export Brief (.md)", "导出设计案（.md）")}</span>
            </button>
          </div>
        </div>

        {/* Interactive Framework Decision Wizard */}
        {showWizard && (
          <div className="rounded-xl border border-purple-200 dark:border-purple-800 bg-white/95 dark:bg-slate-950/90 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-purple-800 dark:text-purple-300 inline-flex items-center gap-1.5">
                <Compass size={14} />
                {t(
                  "Chọn mục tiêu tổng quan của bạn — hệ thống gợi ý khung chuẩn Q1 phù hợp nhất:",
                  "Select your review objective to get the best Q1 framework match:",
                  "选择您的综述研究目标，系统推荐最匹配的国际框架："
                )}
              </span>
              <button
                type="button"
                onClick={() => setShowWizard(false)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X size={14} />
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {WIZARD_GOALS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setWizardGoal(g.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition ${
                    wizardGoal === g.id
                      ? "bg-purple-600 text-white border-purple-600"
                      : "bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-purple-400"
                  }`}
                >
                  {t(g.vi, g.en, g.zh)}
                </button>
              ))}
            </div>
            <div className="p-3 rounded-xl bg-purple-50/70 dark:bg-purple-950/40 border border-purple-200/80 dark:border-purple-900 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="space-y-0.5 max-w-2xl">
                <div className="font-bold text-purple-950 dark:text-purple-100">
                  {t("Khuyến nghị:", "Recommended:", "推荐框架：")}{" "}
                  <span className="px-1.5 py-0.5 rounded bg-purple-600 text-white font-mono text-[11px] mx-1">
                    {wizardRec.frameworkId.toUpperCase()}
                  </span>
                  · {t(wizardRec.reviewTypeVi, wizardRec.reviewTypeEn, wizardRec.reviewTypeZh)}
                </div>
                <p className="text-slate-700 dark:text-slate-300">
                  {t(wizardRec.reasonVi, wizardRec.reasonEn, wizardRec.reasonZh)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setFrameworkId(wizardRec.frameworkId);
                  setShowWizard(false);
                  onToast(
                    t(
                      `Đã chuyển sang khung ${wizardRec.frameworkId.toUpperCase()}!`,
                      `Switched to ${wizardRec.frameworkId.toUpperCase()} framework!`,
                      `已切换至 ${wizardRec.frameworkId.toUpperCase()} 框架！`
                    )
                  );
                }}
                className="px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold cursor-pointer shrink-0"
              >
                {t(`Áp dụng ${wizardRec.frameworkId.toUpperCase()}`, `Apply ${wizardRec.frameworkId.toUpperCase()}`, `应用 ${wizardRec.frameworkId.toUpperCase()}`)}
              </button>
            </div>
          </div>
        )}

        {/* Smart Topic Auto-Extractor Bar */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-3 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Wand2 size={14} className="text-indigo-600 shrink-0" />
            <input
              type="text"
              value={topicDraft}
              onChange={(e) => {
                setTopicDraft(e.target.value);
                onSaveTopicText?.(e.target.value);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleSmartExtract();
                }
              }}
              placeholder={t(
                "Dán tên đề tài bất kỳ (VI/EN/ZH) để tự động nhận diện ngành, chọn khung & bóc tách từ khóa...",
                "Paste any research topic (VI/EN/ZH) to auto-detect domain, framework & synonym terms...",
                "粘贴任意研究主题（中/英/越），自动识别学科、匹配框架并提取英文检索词..."
              )}
              className="flex-1 bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none min-w-[220px]"
            />
            <button
              type="button"
              onClick={() => handleSmartExtract()}
              className="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              <Sparkles size={12} />
              <span>{t("Tách tự động", "Auto-Extract", "智能提取")}</span>
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
            <span className="font-semibold text-slate-500">
              {t(`Mẫu nhanh (${domain.shortVi}):`, `Quick ${domain.shortEn}:`, `${domain.shortZh}示例：`)}
            </span>
            {domain.samplePrompts.map((sp) => (
              <button
                key={sp.id}
                type="button"
                onClick={() =>
                  applySamplePrompt(
                    sp.defaultSlots,
                    t(sp.textVi, sp.textEn, sp.textZh),
                    domainId
                  )
                }
                className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-indigo-100 dark:hover:bg-indigo-950 font-medium cursor-pointer"
              >
                {t(sp.labelVi, sp.labelEn, sp.labelZh)}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setShowAllDomainExamples((v) => !v)}
              className="px-2 py-0.5 rounded-md text-indigo-600 dark:text-indigo-400 font-bold hover:underline cursor-pointer"
            >
              {showAllDomainExamples
                ? t("Thu gọn", "Hide all", "收起")
                : t(`Xem đủ ${allDomainExamples.length} mẫu 7 ngành`, `Browse all ${allDomainExamples.length} examples`, `查看 7 学科共 ${allDomainExamples.length} 个示例`)}
            </button>
          </div>
          {showAllDomainExamples && (
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-1.5">
              {allDomainExamples.map((ex) => (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => {
                    applySamplePrompt(
                      ex.defaultSlots,
                      t(ex.textVi, ex.textEn, ex.textZh),
                      ex.domainId
                    );
                    setShowAllDomainExamples(false);
                  }}
                  className="px-2.5 py-1 rounded-lg text-[11px] bg-indigo-50/70 dark:bg-indigo-950/40 text-indigo-800 dark:text-indigo-200 border border-indigo-200 dark:border-indigo-900 hover:border-indigo-500 cursor-pointer"
                >
                  <strong className="mr-1">[{t(ex.domainShortVi, ex.domainShortEn, ex.domainShortZh)}]</strong>
                  {t(ex.labelVi, ex.labelEn, ex.labelZh)}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 7-Framework Pill Selector */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {QUESTION_FRAMEWORKS.map((fw) => (
              <button
                key={fw.id}
                type="button"
                onClick={() => {
                  setFrameworkId(fw.id);
                  setCustomMainQuestion("");
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer border ${
                  frameworkId === fw.id
                    ? "bg-indigo-600 text-white border-indigo-600 shadow-xs"
                    : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400"
                }`}
              >
                {fw.code}
              </button>
            ))}
          </div>

          <div className="text-xs text-slate-600 dark:text-slate-400 inline-flex items-center gap-1.5">
            <BookOpen size={13} className="text-indigo-500 shrink-0" />
            <span>
              <strong>{framework.code}:</strong>{" "}
              {t(framework.bestForVi, framework.bestForEn, framework.bestForZh)} ·{" "}
              <span className="font-mono text-[11px]">{framework.citation}</span>
            </span>
          </div>
        </div>

        {/* 3 Sub-Tabs Navigation */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          {(
            [
              {
                id: "pillars",
                icon: Tags,
                label: t(
                  `1. Trụ cột ${framework.code} & Từ khóa (${filledCount}/${framework.slots.length})`,
                  `1. ${framework.code} Pillars & Synonyms (${filledCount}/${framework.slots.length})`,
                  `1. ${framework.code} 要素与检索词（${filledCount}/${framework.slots.length}）`
                ),
              },
              {
                id: "questions",
                icon: Sparkles,
                label: t(
                  `2. Câu hỏi Chính/Phụ & FINER (${finer.overall}/100)`,
                  `2. Main/Sub-RQs & FINER (${finer.overall}/100)`,
                  `2. 主/子研究问题与 FINER（${finer.overall}/100）`
                ),
              },
              {
                id: "criteria",
                icon: ClipboardList,
                label: t(
                  `3. Tiêu chí Chọn/Loại PRISMA (${criteriaRows.length})`,
                  `3. Inclusion/Exclusion Criteria (${criteriaRows.length})`,
                  `3. PRISMA 纳排标准（${criteriaRows.length}）`
                ),
              },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSubTab(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition border ${
                  subTab === tab.id
                    ? "bg-slate-900 dark:bg-indigo-600 text-white border-transparent shadow-xs"
                    : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400"
                }`}
              >
                <Icon size={13} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Sub-Tab Content */}
      <div className="p-5 space-y-5">
        {/* TAB 1: PILLARS & SYNONYM MATRIX */}
        {subTab === "pillars" && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {framework.slots.map((slot) => {
                const terms = termsBySlot[slot.key] || [];
                return (
                  <div
                    key={slot.key}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4 space-y-3"
                  >
                    <label className="flex items-center justify-between gap-2 text-xs font-bold text-slate-800 dark:text-slate-200">
                      <span className="inline-flex items-center gap-2">
                        <span className="w-6 h-6 rounded-md bg-indigo-600 text-white font-mono text-[11px] flex items-center justify-center shrink-0">
                          {slot.badge}
                        </span>
                        <span>
                          {t(slot.labelVi, slot.labelEn, slot.labelZh)}
                          {slot.required && <span className="text-rose-500 ml-0.5">*</span>}
                        </span>
                      </span>
                      <span className="text-[10px] font-mono text-slate-400">
                        {terms.length} {t("từ khóa", "terms", "词")}
                      </span>
                    </label>

                    <input
                      type="text"
                      value={slots[slot.key] || ""}
                      onChange={(e) =>
                        setSlots((prev) => ({ ...prev, [slot.key]: e.target.value }))
                      }
                      placeholder={t(slot.placeholderVi, slot.placeholderEn, slot.placeholderZh)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
                    />

                    {/* Synonym chips for this pillar */}
                    <div className="space-y-2">
                      <div className="flex flex-wrap gap-1.5">
                        {terms.map((term) => (
                          <span
                            key={term}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-indigo-100/80 dark:bg-indigo-950/70 text-indigo-900 dark:text-indigo-200 border border-indigo-200 dark:border-indigo-800 text-[11px] font-mono"
                          >
                            {term}
                            <button
                              type="button"
                              onClick={() => removeTermChip(slot.key, term)}
                              className="text-indigo-500 hover:text-rose-600 cursor-pointer"
                              aria-label="Remove term"
                            >
                              <X size={11} />
                            </button>
                          </span>
                        ))}
                      </div>
                      <div className="flex gap-1.5">
                        <input
                          type="text"
                          value={newTermInput[slot.key] || ""}
                          onChange={(e) =>
                            setNewTermInput((prev) => ({ ...prev, [slot.key]: e.target.value }))
                          }
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              addTermChip(slot.key);
                            }
                          }}
                          placeholder={t(
                            'Thêm từ đồng nghĩa tiếng Anh (VD: "brand trust", greenwash*)...',
                            'Add English synonym (e.g., "brand trust", greenwash*)...',
                            '添加英文同义词（如 "brand trust", greenwash*）...'
                          )}
                          className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono text-slate-800 dark:text-slate-200"
                        />
                        <button
                          type="button"
                          onClick={() => addTermChip(slot.key)}
                          className="px-2.5 py-1.5 rounded-lg bg-slate-800 dark:bg-slate-700 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Plus size={11} />
                          {t("Thêm", "Add", "添加")}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quick Domain Term Chips */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3.5 bg-slate-50/50 dark:bg-slate-950/40 space-y-2">
              <div className="text-[11px] font-mono uppercase tracking-wider font-bold text-slate-500">
                {t(
                  `Gợi ý thuật ngữ học thuật ngành ${domain.nameVi} (bấm để nạp cả nhãn + bộ đồng nghĩa tiếng Anh)`,
                  `Quick ${domain.nameEn} academic term packs (click to add label + English synonyms)`,
                  `${domain.nameZh}学术检索词包（点击一键添加概念与英文同义词）`
                )}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {domain.quickConcepts.map((c) => (
                  <button
                    key={c.labelEn}
                    type="button"
                    onClick={() => {
                      const targetKey = framework.slots[1]?.key || framework.slots[0].key;
                      setSlots((prev) => ({ ...prev, [targetKey]: c.labelEn }));
                      c.terms.forEach((tm) => addTermChip(targetKey, tm));
                    }}
                    className="px-2.5 py-1 rounded-lg text-xs font-medium bg-purple-50 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 hover:bg-purple-100 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Plus size={11} />
                    {t(c.labelVi, c.labelEn, c.labelZh)}
                  </button>
                ))}
                {domain.quickPopulations.map((p) => (
                  <button
                    key={p.labelEn}
                    type="button"
                    onClick={() => {
                      const targetKey = framework.slots[0].key;
                      setSlots((prev) => ({ ...prev, [targetKey]: p.labelEn }));
                      p.terms.forEach((tm) => addTermChip(targetKey, tm));
                    }}
                    className="px-2.5 py-1 rounded-lg text-xs font-medium bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 hover:bg-blue-100 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Plus size={11} />
                    {t(p.labelVi, p.labelEn, p.labelZh)}
                  </button>
                ))}
                {domain.quickContexts.map((ctx) => (
                  <button
                    key={ctx.labelEn}
                    type="button"
                    onClick={() => {
                      const targetKey = framework.slots[2]?.key || framework.slots[0].key;
                      setSlots((prev) => ({ ...prev, [targetKey]: ctx.labelEn }));
                      ctx.terms.forEach((tm) => addTermChip(targetKey, tm));
                    }}
                    className="px-2.5 py-1 rounded-lg text-xs font-medium bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 hover:bg-teal-100 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Plus size={11} />
                    {t(ctx.labelVi, ctx.labelEn, ctx.labelZh)}
                  </button>
                ))}
              </div>
            </div>

            {/* Live Boolean Preview + Handoff CTA */}
            <div className="rounded-xl border border-teal-200 dark:border-teal-900 bg-teal-50/40 dark:bg-teal-950/20 p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-teal-800 dark:text-teal-300">
                  {t(
                    "Xem trước Chuỗi Boolean (Scopus TITLE-ABS-KEY)",
                    "Live Boolean Preview (Scopus TITLE-ABS-KEY)",
                    "实时布尔检索式预览（Scopus 语法）"
                  )}
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy("bool", booleanPreview)}
                    disabled={!booleanPreview}
                    className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold inline-flex items-center gap-1 cursor-pointer disabled:opacity-40"
                  >
                    {copiedKey === "bool" ? <Check size={12} className="text-emerald-600" /> : <Copy size={12} />}
                    {t("Chép chuỗi", "Copy", "复制")}
                  </button>
                  <button
                    type="button"
                    onClick={handleHandoff}
                    className="px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    <span>
                      {t(
                        "Chuyển sang Bước 02 (Boolean Lab)",
                        "Transfer to Step 02 (Boolean Lab)",
                        "转入步骤 02（Boolean 检索）"
                      )}
                    </span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              </div>
              <pre className="p-3 rounded-lg bg-slate-950 text-teal-300 text-xs font-mono whitespace-pre-wrap break-words">
                {booleanPreview ||
                  t(
                    "Điền ít nhất 1 trụ cột hoặc bấm nút gợi ý thuật ngữ ở trên để sinh chuỗi Boolean...",
                    "Fill at least one pillar or click a domain term pack above to preview Boolean syntax...",
                    "填写至少一个要素或点击上方检索词包即可实时生成布尔检索式..."
                  )}
              </pre>
            </div>
          </>
        )}

        {/* TAB 2: MAIN RQ + SUB-RQS + DETAILED FINER AUDIT */}
        {subTab === "questions" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="rounded-xl border border-indigo-200 dark:border-indigo-900 bg-indigo-50/40 dark:bg-indigo-950/25 p-4 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-indigo-800 dark:text-indigo-300 inline-flex items-center gap-1.5">
                    <Sparkles size={13} />
                    {t(
                      `Câu hỏi Nghiên cứu Trung tâm (Main RQ — ${framework.code})`,
                      `Main Research Question (${framework.code})`,
                      `核心研究问题（Main RQ — ${framework.code}）`
                    )}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy("main-rq", activeMainQuestion)}
                    className="px-2 py-0.5 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                  >
                    {copiedKey === "main-rq" ? <Check size={11} className="text-emerald-600" /> : <Copy size={11} />}
                    {t("Chép", "Copy", "复制")}
                  </button>
                </div>
                <textarea
                  rows={3}
                  value={activeMainQuestion}
                  onChange={(e) => setCustomMainQuestion(e.target.value)}
                  className="w-full rounded-lg border border-indigo-200 dark:border-indigo-800 bg-white dark:bg-slate-900 p-3 font-serif text-sm font-semibold text-slate-900 dark:text-white leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                />
                {customMainQuestion && (
                  <button
                    type="button"
                    onClick={() => setCustomMainQuestion("")}
                    className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                  >
                    {t("Khôi phục câu hỏi tự động từ khung", "Reset to framework template", "恢复框架自动生成")}
                  </button>
                )}
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950 p-4 space-y-2.5">
                <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  {t(
                    "Bộ 3 Câu hỏi Phụ Chuẩn Q1 (Sub-Research Questions)",
                    "Q1-Ready Sub-Research Questions (Sub-RQs)",
                    "Q1 期刊标准子研究问题（Sub-RQs）"
                  )}
                </div>
                <div className="space-y-2">
                  {subQuestions.map((sq, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-200 leading-relaxed flex items-start gap-2"
                    >
                      <CheckCircle2 size={14} className="text-emerald-600 shrink-0 mt-0.5" />
                      <span>{sq}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Detailed FINER Scorecard with actionable tips */}
            <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 inline-flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-emerald-600" />
                  {t("Thẩm định Chuyên sâu theo FINER", "Detailed FINER Quality Audit", "FINER 深度质量审计")}
                </span>
                <span className="px-2 py-0.5 rounded-full text-xs font-mono font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                  {finer.overall}/100
                </span>
              </div>
              <div className="space-y-3">
                {finer.scores.map((item) => (
                  <div key={item.key} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-800 dark:text-slate-200">
                        {t(item.labelVi, item.labelEn, item.labelZh)}
                      </span>
                      <span className="font-mono text-[11px] font-bold text-slate-500">
                        {item.score}%
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          item.score >= 75
                            ? "bg-emerald-500"
                            : item.score >= 55
                              ? "bg-amber-500"
                              : "bg-rose-500"
                        }`}
                        style={{ width: `${item.score}%` }}
                      />
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                      {t(item.tipVi, item.tipEn, item.tipZh)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: INCLUSION & EXCLUSION CRITERIA BUILDER */}
        {subTab === "criteria" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs text-slate-600 dark:text-slate-400">
                {t(
                  "Bảng Tiêu chí Tuyển chọn (Inclusion) & Loại trừ (Exclusion) chuẩn PRISMA 2020 / JBI — có thể chỉnh sửa trực tiếp và xuất sang bản thảo.",
                  "Editable PRISMA 2020 / JBI Inclusion & Exclusion Criteria table ready for manuscript export.",
                  "可编辑的 PRISMA 2020 / JBI 纳入与排除标准表，支持一键导出至论文手稿。"
                )}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy("crit-md", buildEligibilityMarkdown(criteriaRows))}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-800 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  {copiedKey === "crit-md" ? <Check size={12} /> : <Copy size={12} />}
                  Markdown
                </button>
                <button
                  type="button"
                  onClick={() => {
                    downloadText(buildEligibilityLatex(criteriaRows), `eligibility_criteria_${framework.code}.tex`);
                    onToast(t("Đã tải bảng LaTeX booktabs!", "Exported LaTeX table!", "已导出 LaTeX 表格！"));
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Download size={12} />
                  LaTeX
                </button>
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-100 dark:bg-slate-950 font-bold text-slate-700 dark:text-slate-300">
                  <tr>
                    <th className="p-2.5 w-44">{t("Tiêu chí", "Criterion", "维度")}</th>
                    <th className="p-2.5">{t("Tiêu chí Tuyển chọn (Inclusion)", "Inclusion Criteria", "纳入标准 (Inclusion)")}</th>
                    <th className="p-2.5">{t("Tiêu chí Loại trừ (Exclusion)", "Exclusion Criteria", "排除标准 (Exclusion)")}</th>
                    <th className="p-2.5 w-10"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {criteriaRows.map((row, idx) => (
                    <tr key={row.id} className="bg-white dark:bg-slate-900">
                      {(["dimension", "inclusion", "exclusion"] as const).map((field) => (
                        <td key={field} className="p-1.5">
                          <input
                            type="text"
                            value={row[field]}
                            onChange={(e) => {
                              const next = [...criteriaRows];
                              next[idx] = { ...next[idx], [field]: e.target.value };
                              setCriteriaRows(next);
                            }}
                            className="w-full px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950 text-xs text-slate-900 dark:text-white"
                          />
                        </td>
                      ))}
                      <td className="p-1.5 text-center">
                        <button
                          type="button"
                          onClick={() =>
                            setCriteriaRows((prev) => prev.filter((r) => r.id !== row.id))
                          }
                          className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                          aria-label="Remove criterion"
                        >
                          <Trash2 size={13} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <button
              type="button"
              onClick={() =>
                setCriteriaRows((prev) => [
                  ...prev,
                  {
                    id: `crit-${Date.now()}`,
                    dimension: t("Tiêu chí bổ sung", "Additional Criterion", "补充标准"),
                    inclusion: "",
                    exclusion: "",
                  },
                ])
              }
              className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <Plus size={12} />
              {t("Thêm dòng tiêu chí", "Add Criterion Row", "新增纳排标准行")}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

"use client";

import React, { useMemo, useState, useEffect } from "react";
import {
  Copy,
  Check,
  Download,
  ExternalLink,
  FileText,
  Scale,
  Ban,
  Quote,
  Search,
  ShieldCheck,
  AlertTriangle,
  ArrowDown,
} from "lucide-react";
import {
  PUBLISHER_POLICIES,
  THESIS_VN_TEMPLATE,
  DISCLOSURE_TOOLS,
  DISCLOSURE_PURPOSES,
  COMPLIANCE_ACTIVITIES,
  evaluateCompliance,
} from "@/lib/ai-research-data";
import { tx, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import {
  buildLocalExportFooter,
  downloadTextFile,
  makeReportFilename,
} from "@/lib/export-report";
import { PUBLISHER_POLICY_ZH } from "@/lib/i18n/zh-overlays/ai-research-zh";

interface DisclosureBuilderViewProps {
  languageMode: SupportedLanguage;
  handoffToolIds?: string[] | null;
  onClearHandoff?: () => void;
  onSaveDisclosure?: (text: string) => void;
  onToast: (msg: string) => void;
}

const COMPLIANCE_ACTIVITIES_ZH: Record<string, { label: string; note: string }> = {
  "grammar-polish": {
    label: "润色作者自写文本的语法、拼写与表达清晰度",
    note: "绝大多数出版商允许（若使用生成式 AI 进行改写，建议透明披露）。",
  },
  "code-debug": {
    label: "编写、优化或调试 R / Python / Stata 代码（仅提供变量名）",
    note: "只要作者亲自运行代码并对输出结果负责，即合规安全。",
  },
  "lit-screening": {
    label: "辅助文献检索、构建 Boolean 检索式或初筛排序",
    note: "须在 Methods / PRISMA-S 中清晰记录，并 100% 人工核验 DOI。",
  },
  "translation-assist": {
    label: "将初稿翻译为学术英文",
    note: "必须逐项核校专业构念术语，并按期刊要求进行透明披露。",
  },
  "ai-figures": {
    label: "使用生成式 AI 制作或修改研究图片 / 数据图表",
    note: "Elsevier、Springer Nature 等主流出版商严格限制或禁止 AI 生成/篡改研究图像。",
  },
  "ai-coauthor": {
    label: "将 ChatGPT / Claude / AI 列为共同作者",
    note: "严重违规：COPE、ICMJE 及全部主流出版商均严禁 AI 署名作者。",
  },
  "confidential-review": {
    label: "将保密同行评审中的他人稿件上传至公开 AI 工具",
    note: "严重违反保密协议：可能导致被移出审稿人库并面临学术伦理处分。",
  },
  "synthetic-survey": {
    label: "用 AI 生成虚假问卷数据替代真实实证采集",
    note: "学术不端行为：将直接导致拒稿或永久撤稿（retraction）。",
  },
};

const DISCLOSURE_PURPOSES_ZH: Record<string, string> = {
  "language-editing": "语法校对、拼写检查与学术语言可读性润色",
  "translation-check": "专业术语核对与双语学术翻译辅助",
  "code-debugging": "统计分析脚本编写与报错调试（R/Python/Stata）",
  "literature-discovery": "初步文献检索与系统综述筛选优先级辅助",
  "structure-feedback": "文章逻辑结构自查与模拟同行评审自检",
  "table-formatting": "表格排版、核查清单整理与 BibTeX / APA 7th 引文规范化",
};

const PUBLISHER_DETAILS_ZH: Record<
  string,
  {
    allowedUses: string[];
    prohibitedUses: string[];
    disclosureRequired: string;
    disclosurePlacement: string;
    imagePolicy: string;
    templateZh: string;
  }
> = {
  elsevier: {
    allowedUses: [
      "在人工监督与控制下，用于提升稿件可读性与学术语言质量。",
      "作者仔细审校并编辑全部输出的技术辅助。",
    ],
    prohibitedUses: [
      "将 AI 工具列为作者或共同作者。",
      "使用生成式 AI 制作或修改研究图表（除非属于明确说明的研究方法本身）。",
      "审稿人将保密稿件上传至公开 AI 工具。",
    ],
    disclosureRequired: "写作过程中使用生成式 AI 必须强制披露（基础拼写/语法检查除外）。",
    disclosurePlacement:
      "参考文献（References）前的独立章节：“Declaration of generative AI and AI-assisted technologies in the writing process”。",
    imagePolicy: "不允许使用生成式 AI 制作或修改研究数据图片。",
    templateZh:
      "在准备本稿件的过程中，作者使用了 {TOOLS} 以辅助 {PURPOSES}。使用相关工具后，作者对内容进行了全面审阅与必要修改，并对发表论文的全部内容承担完全责任。",
  },
  "springer-nature": {
    allowedUses: [
      "AI 辅助语言润色（copy editing），以提升可读性与语言规范度。",
      "在 Methods 中透明记录的科研或编程辅助。",
    ],
    prohibitedUses: [
      "将 LLM 署名为论文作者。",
      "在发表文章中使用生成式 AI 制作的图片或视频（极少数经批准的例外除外）。",
    ],
    disclosureRequired: "若在研究或撰稿中实质性使用，须在 Methods（或指定章节）中说明。",
    disclosurePlacement: "Methods 章节（或期刊指定的 Declaration / Acknowledgements 章节）。",
    imagePolicy: "Springer Nature 期刊通常禁止使用生成式 AI 制作的配图。",
    templateZh:
      "作者使用 {TOOLS} 辅助开展 {PURPOSES}。所有输出结果均经作者严格核验、修改并确认，作者对稿件的准确性与学术诚信承担全部责任。",
  },
  wiley: {
    allowedUses: ["在作者全程把控下用于语言润色、起草辅助与技术支持。"],
    prohibitedUses: ["将 AI 列为作者。", "使用未经核验的引文或将学术责任转嫁给 AI。"],
    disclosureRequired: "必须详细披露所使用的 AI 工具名称、版本及具体使用方式。",
    disclosurePlacement: "按目标期刊指南置于 Methods 或 Acknowledgements 章节。",
    imagePolicy: "AI 生成的视觉素材严禁伪造或误导实证数据。",
    templateZh:
      "作者声明在稿件准备中使用了 {TOOLS} 以协助 {PURPOSES}。作者已全面审校并核实所有相关内容，并对最终发表成果承担全部责任。",
  },
  "taylor-francis": {
    allowedUses: ["初期构思、语言润色以及透明记录的方法与编程辅助。"],
    prohibitedUses: ["将 AI 列为共同作者。", "审稿人将保密审稿稿件输入 AI 系统。"],
    disclosureRequired: "须明确披露工具名称、版本号及具体使用目的。",
    disclosurePlacement: "Acknowledgements 或 Methods 章节。",
    imagePolicy: "须遵守编辑部规定，严禁用于伪造实证图像数据。",
    templateZh:
      "在撰写本稿件过程中，作者仅将 {TOOLS} 用于 {PURPOSES}。全部内容均经作者后续核验与修订，作者对最终文本承担完全责任。",
  },
  sage: {
    allowedUses: ["用于语法/拼写/排版的辅助型 AI，以及经透明披露的生成式 AI 支持。"],
    prohibitedUses: ["AI 署名作者，或隐瞒使用生成式 AI 生成核心内容。"],
    disclosureRequired: "必须在 Methods 或 Acknowledgements 中清晰披露生成式 AI 使用情况。",
    disclosurePlacement: "Methods、Acknowledgements 或 Declarations 章节。",
    imagePolicy: "如涉及辅助插图须明确披露，且绝不可损害科学准确性。",
    templateZh:
      "作者披露在准备本稿件期间使用 {TOOLS} 辅助 {PURPOSES}。所有论点、分析与结论均由作者独立核实并确认。",
  },
  ieee: {
    allowedUses: ["轻度语言编辑，或经完整引用与披露的文本、图表或代码辅助。"],
    prohibitedUses: ["将 AI 列为作者；未披露即使用 AI 生成的稿件内容。"],
    disclosureRequired: "必须明确指出文章中哪些部分使用了 AI 生成内容及对应系统名称。",
    disclosurePlacement: "文章的 Acknowledgments 章节。",
    imagePolicy: "任何由 AI 生成的图表或示意图都必须明确标注说明。",
    templateZh:
      "作者在本文准备中使用了 {TOOLS} 辅助 {PURPOSES}。作者已审阅、验证本文全部内容并对其承担全部责任。",
  },
  apa: {
    allowedUses: ["在 Method / Introduction 中透明说明用法并按软件规范引用时，可用于研究或编辑辅助。"],
    prohibitedUses: ["将 AI 视为学术作者或未经核验的一手权威证据来源。"],
    disclosureRequired: "在 Method 或 Introduction 中说明使用方式，并按 APA 7th 软件格式列入参考文献。",
    disclosurePlacement: "Method / Introduction、References（必要时在 Appendix 附 Prompt 记录）。",
    imagePolicy: "若包含 AI 生成的视觉元素，须明确注明工具来源。",
    templateZh:
      "在准备本稿件的过程中，作者使用 {TOOLS} 辅助 {PURPOSES}。具体输出均已由作者审查核实，作者对最终稿件承担全部责任。",
  },
  "cope-icmje": {
    allowedUses: ["全球出版伦理基准：允许在人类作者完全负责的前提下，将 AI 作为透明的辅助工具。"],
    prohibitedUses: ["AI 无法承担学术问责、处理利益冲突或签署版权协议，因此绝不能作为作者。"],
    disclosureRequired: "作者必须透明说明所用 AI 工具及其在研究或写作中的具体参与方式。",
    disclosurePlacement: "投稿信（Cover Letter）以及 Methods / Acknowledgements / Disclosure 章节。",
    imagePolicy: "所有图像生成或编辑均须确保科学数据的完整性与真实性。",
    templateZh:
      "依据 COPE 与 ICMJE 伦理准则，作者特此披露在 {PURPOSES} 中使用了 {TOOLS}。AI 工具未列为作者，人类作者对本研究的准确性、原创性与学术诚信承担全部责任。",
  },
};

const THESIS_ZH_TEMPLATE =
  "在完成本学位论文期间，作者仅将 {TOOLS} 用于辅助 {PURPOSES}。相关工具未用于伪造数据、编造参考文献或替代作者的独立学术论证。文中所有最终论点、实证数据、文献引用与分析结论均已由作者对照一手原始资料逐一核验，作者对本论文的学术诚信承担全部责任。";

function getComplianceHeadlineZh(
  status: "safe" | "caution" | "high-risk",
  count: number,
): string {
  if (count === 0) return "请至少勾选 1 项场景以诊断出版商 AI 政策合规风险。";
  if (status === "high-risk") {
    return "存在严重的出版商政策/学术伦理违规风险——投稿前请立即移除标红行为。";
  }
  if (status === "caution") {
    return "属于有条件允许范围：必须进行透明披露并完成 100% 人工核验。";
  }
  return "合规且符合国际出版规范——建议随稿附简明 AI 使用披露说明。";
}

export default function DisclosureBuilderView({
  languageMode,
  handoffToolIds,
  onClearHandoff,
  onSaveDisclosure,
  onToast,
}: DisclosureBuilderViewProps) {
  const isZh = languageMode === "zh";
  const t = (vi: string, en: string, zh: string) => tx(languageMode, { vi, en, zh });
  void PUBLISHER_POLICY_ZH;

  // Compliance Checker state
  const [checkedActivities, setCheckedActivities] = useState<string[]>([
    "grammar-polish",
  ]);
  const complianceResult = useMemo(
    () => evaluateCompliance(checkedActivities),
    [checkedActivities]
  );

  // Generator state
  const [selectedPolicyId, setSelectedPolicyId] = useState<string>("elsevier");
  const [selectedToolIds, setSelectedToolIds] = useState<string[]>(["chatgpt"]);
  const [customTool, setCustomTool] = useState<string>("");
  const [selectedPurposeIds, setSelectedPurposeIds] = useState<string[]>([
    "language-editing",
  ]);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Apply handoff tools from Tool Stack Recommender
  useEffect(() => {
    if (handoffToolIds && handoffToolIds.length > 0) {
      setSelectedToolIds(handoffToolIds);
      onClearHandoff?.();
    }
  }, [handoffToolIds, onClearHandoff]);

  // APA 7th citation helper state
  const [apaCompany, setApaCompany] = useState("OpenAI");
  const [apaYear, setApaYear] = useState("2025");
  const [apaModel, setApaModel] = useState("ChatGPT");
  const [apaVersion, setApaVersion] = useState("Mar 2025 version");
  const [apaUrl, setApaUrl] = useState("https://chat.openai.com/chat");

  // Policy filter state
  const [policySearch, setPolicySearch] = useState("");

  const toggleActivity = (id: string) => {
    setCheckedActivities((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const applyComplianceToGenerator = () => {
    if (complianceResult.mappedPurposeIds.length > 0) {
      setSelectedPurposeIds(complianceResult.mappedPurposeIds);
    }
    const el = document.getElementById("disclosure-generator-section");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    onToast(
      t(
        "Đã nạp các mục đích hợp lệ xuống Trình tạo Khai báo",
        "Applied valid purposes into Disclosure Generator",
        "已将合规用途填入 AI 披露生成器",
      ),
    );
  };

  const toggleTool = (id: string) => {
    setSelectedToolIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const togglePurpose = (id: string) => {
    setSelectedPurposeIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toolsText = useMemo(() => {
    const names = selectedToolIds
      .map((id) => {
        const item = DISCLOSURE_TOOLS.find((opt) => opt.id === id);
        if (!item) return null;
        return item.defaultModel
          ? `${item.labelEn} (${item.defaultModel})`
          : item.labelEn;
      })
      .filter(Boolean) as string[];
    if (customTool.trim()) names.push(customTool.trim());
    if (names.length === 0) return t("[tên công cụ AI]", "[AI tool name]", "[AI 工具名称]");
    if (names.length === 1) return names[0];
    return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
  }, [selectedToolIds, customTool, languageMode]);

  const toolsTextZh = useMemo(() => {
    const names = selectedToolIds
      .map((id) => {
        const item = DISCLOSURE_TOOLS.find((opt) => opt.id === id);
        if (!item) return null;
        return item.defaultModel
          ? `${item.labelEn} (${item.defaultModel})`
          : item.labelEn;
      })
      .filter(Boolean) as string[];
    if (customTool.trim()) names.push(customTool.trim());
    if (names.length === 0) return "[AI 工具名称]";
    return names.join("、");
  }, [selectedToolIds, customTool]);

  const purposesEnText = useMemo(() => {
    const items = selectedPurposeIds
      .map((id) => DISCLOSURE_PURPOSES.find((p) => p.id === id)?.labelEn)
      .filter(Boolean) as string[];
    if (items.length === 0) return "[specified purpose]";
    if (items.length === 1) return items[0];
    return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
  }, [selectedPurposeIds]);

  const purposesViText = useMemo(() => {
    const items = selectedPurposeIds
      .map((id) => DISCLOSURE_PURPOSES.find((p) => p.id === id)?.labelVi)
      .filter(Boolean) as string[];
    if (items.length === 0) return "[mục đích cụ thể]";
    if (items.length === 1) return items[0];
    return `${items.slice(0, -1).join(", ")}, và ${items[items.length - 1]}`;
  }, [selectedPurposeIds]);

  const purposesZhText = useMemo(() => {
    const items = selectedPurposeIds
      .map((id) => DISCLOSURE_PURPOSES_ZH[id])
      .filter(Boolean) as string[];
    if (items.length === 0) return "[具体用途]";
    return items.join("、");
  }, [selectedPurposeIds]);

  const activeTemplate = useMemo(() => {
    if (selectedPolicyId === THESIS_VN_TEMPLATE.id) {
      return {
        name: t(
          THESIS_VN_TEMPLATE.name,
          "University Thesis / Dissertation",
          "高校硕士/博士学位论文",
        ),
        en: THESIS_VN_TEMPLATE.templateEn,
        vi: THESIS_VN_TEMPLATE.templateVi,
        zh: THESIS_ZH_TEMPLATE,
        placement: t(
          "Đặt tại Lời cam đoan hoặc mục Phương pháp nghiên cứu của luận văn/luận án.",
          "Place in Declaration / Methodology section of your thesis.",
          "请置于学位论文的原创性声明或研究方法（Methodology）章节。",
        ),
      };
    }
    const found =
      PUBLISHER_POLICIES.find((p) => p.id === selectedPolicyId) ??
      PUBLISHER_POLICIES[0];
    const zhPol = PUBLISHER_DETAILS_ZH[found.id];
    return {
      name: found.name,
      en: found.templateEn,
      vi: found.templateVi,
      zh: zhPol?.templateZh ?? found.templateEn,
      placement: t(
        found.disclosurePlacementVi,
        found.disclosurePlacementEn,
        zhPol?.disclosurePlacement ?? found.disclosurePlacementEn,
      ),
    };
  }, [selectedPolicyId, languageMode]);

  const generatedEn = activeTemplate.en
    .replace("{TOOLS}", toolsText)
    .replace("{PURPOSES}", purposesEnText);

  const generatedVi = activeTemplate.vi
    .replace("{TOOLS}", toolsText.replace(" and ", " và "))
    .replace("{PURPOSES}", purposesViText);

  const generatedZh = activeTemplate.zh
    .replace("{TOOLS}", toolsTextZh)
    .replace("{PURPOSES}", purposesZhText);

  const apaInText = `(${apaCompany || "Company"}, ${apaYear || "n.d."})`;
  const apaReference = `${apaCompany || "Company"}. (${apaYear || "n.d."}). ${apaModel || "Model"}${
    apaVersion.trim() ? ` (${apaVersion.trim()})` : ""
  } [Large language model]. ${apaUrl || "https://"}`;

  const filteredPolicies = useMemo(() => {
    const q = policySearch.trim().toLowerCase();
    if (!q) return PUBLISHER_POLICIES;
    return PUBLISHER_POLICIES.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.disclosurePlacementVi.toLowerCase().includes(q) ||
        p.disclosurePlacementEn.toLowerCase().includes(q)
    );
  }, [policySearch]);

  const handleCopy = async (key: string, text: string, msg: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      if (key.startsWith("decl-")) onSaveDisclosure?.(text);
      onToast(msg);
      setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2000);
    } catch {
      onToast(
        t("Không thể sao chép tự động", "Unable to copy automatically", "无法自动复制"),
      );
    }
  };

  const statusStyles =
    complianceResult.status === "high-risk"
      ? "bg-rose-50/90 dark:bg-rose-950/30 border-rose-300 dark:border-rose-800 text-rose-950 dark:text-rose-100"
      : complianceResult.status === "caution"
        ? "bg-amber-50/90 dark:bg-amber-950/30 border-amber-300 dark:border-amber-800 text-amber-950 dark:text-amber-100"
        : "bg-emerald-50/90 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800 text-emerald-950 dark:text-emerald-100";

  return (
    <div className="space-y-8">
      {/* INTERACTIVE COMPLIANCE CHECKER */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-cyan-200/90 dark:border-cyan-900/60 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-cyan-50/90 via-white to-teal-50/70 dark:from-cyan-950/35 dark:via-slate-900 dark:to-teal-950/25">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-cyan-700 dark:text-cyan-400 mb-1">
            <ShieldCheck size={13} />
            <span>
              {t(
                "Chẩn đoán Tuân thủ Chính sách NXB",
                "Interactive Compliance Diagnosis",
                "出版商 AI 政策合规交互式诊断",
              )}
            </span>
          </div>
          <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white flex flex-wrap items-center gap-2">
            <span>
              {t(
                "Tích chọn các việc bạn đã/định dùng AI để kiểm tra mức rủi ro",
                "Check if your AI usage complies with Q1 publisher rules",
                "勾选您已使用或计划使用 AI 的场景，即时评估 Q1 期刊合规风险",
              )}
            </span>
            <GlossaryLink slug="ai-disclosure-statement" label="AI Disclosure ↗" compact />
            <GlossaryLink slug="institutional-review-board-irb" label="IRB ↗" compact />
          </h2>
        </div>

        <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {COMPLIANCE_ACTIVITIES.map((act) => {
              const checked = checkedActivities.includes(act.id);
              const badgeCls =
                act.severity === "high-risk"
                  ? "text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/50"
                  : act.severity === "caution"
                    ? "text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/50"
                    : "text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/50";
              return (
                <label
                  key={act.id}
                  className={`flex items-start gap-2.5 p-3 rounded-xl border text-xs cursor-pointer transition ${
                    checked
                      ? "bg-cyan-50/70 dark:bg-cyan-950/30 border-cyan-400 dark:border-cyan-700"
                      : "bg-slate-50/70 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 hover:border-slate-300"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleActivity(act.id)}
                    className="mt-0.5 accent-cyan-600"
                  />
                  <div className="space-y-1">
                    <span className="font-semibold text-slate-800 dark:text-slate-100 block leading-snug">
                      {t(
                        act.labelVi,
                        act.labelEn,
                        COMPLIANCE_ACTIVITIES_ZH[act.id]?.label ?? act.labelEn,
                      )}
                    </span>
                    <span
                      className={`inline-block text-[10px] font-bold px-1.5 py-0.5 rounded ${badgeCls}`}
                    >
                      {act.severity === "high-risk"
                        ? t("Rủi ro vi phạm", "High Risk", "高违规风险")
                        : act.severity === "caution"
                          ? t("Cần khai báo", "Disclose", "须透明披露")
                          : t("An toàn", "Safe", "合规安全")}
                    </span>
                  </div>
                </label>
              );
            })}
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <div className={`p-5 rounded-xl border space-y-3 ${statusStyles}`}>
              <div className="flex items-center gap-2 font-bold text-sm">
                {complianceResult.status === "high-risk" ? (
                  <Ban size={18} className="text-rose-600 shrink-0" />
                ) : complianceResult.status === "caution" ? (
                  <AlertTriangle size={18} className="text-amber-600 shrink-0" />
                ) : (
                  <ShieldCheck size={18} className="text-emerald-600 shrink-0" />
                )}
                <span>
                  {complianceResult.status === "high-risk"
                    ? t("Cảnh báo: Nguy cơ vi phạm", "Risk of Policy Violation", "警告：存在违规风险")
                    : complianceResult.status === "caution"
                      ? t("Cần khai báo minh bạch", "Mandatory Disclosure Required", "必须透明披露 AI 使用")
                      : t("An toàn & Đạt chuẩn", "Compliant & Low Risk", "合规且低风险")}
                </span>
              </div>
              <p className="text-xs leading-relaxed font-medium">
                {t(
                  complianceResult.headlineVi,
                  complianceResult.headlineEn,
                  getComplianceHeadlineZh(complianceResult.status, checkedActivities.length),
                )}
              </p>

              {complianceResult.findings.length > 0 && (
                <ul className="space-y-1.5 text-[11px] pt-2 border-t border-current/15">
                  {complianceResult.findings.map(({ activity }) => (
                    <li key={activity.id} className="leading-relaxed">
                      •{" "}
                      <strong>
                        {t(
                          activity.labelVi,
                          activity.labelEn,
                          COMPLIANCE_ACTIVITIES_ZH[activity.id]?.label ?? activity.labelEn,
                        )}
                        :
                      </strong>{" "}
                      {t(
                        activity.noteVi,
                        activity.noteEn,
                        COMPLIANCE_ACTIVITIES_ZH[activity.id]?.note ?? activity.noteEn,
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <button
              type="button"
              onClick={applyComplianceToGenerator}
              className="w-full py-2.5 px-4 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-bold transition inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>
                {t(
                  "Áp dụng mục đích hợp lệ xuống Trình tạo Khai báo",
                  "Apply valid purposes to Declaration Generator",
                  "将合规用途填入 AI 披露声明生成器",
                )}
              </span>
              <ArrowDown size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION A: Disclosure Statement Generator */}
      <section
        id="disclosure-generator-section"
        className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm"
      >
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-cyan-700 dark:text-cyan-400 mb-1">
            <FileText size={13} />
            <span>
              {t(
                "Công cụ tạo mẫu · Song ngữ Anh – Việt",
                "Interactive Generator · Publication-Ready",
                "交互式生成器 · 中英双语规范模板",
              )}
            </span>
          </div>
          <h3 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
            {t(
              "Trình tạo Tuyên bố Sử dụng AI (AI Disclosure)",
              "AI Disclosure Statement Generator",
              "AI 使用披露声明生成器",
            )}
          </h3>
        </div>

        <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
                {t(
                  "1. Mẫu theo Nhà xuất bản / Luận văn",
                  "1. Target Publisher / Format",
                  "1. 选择目标出版商 / 学位论文模板",
                )}
              </label>
              <select
                value={selectedPolicyId}
                onChange={(e) => setSelectedPolicyId(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-medium text-slate-900 dark:text-slate-100"
              >
                {PUBLISHER_POLICIES.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
                <option value={THESIS_VN_TEMPLATE.id}>
                  {t(
                    THESIS_VN_TEMPLATE.name,
                    "University Thesis / Dissertation",
                    "高校硕士/博士学位论文",
                  )}
                </option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
                {t("2. Công cụ AI đã sử dụng", "2. AI Tools Used", "2. 使用的 AI 工具")}
              </label>
              <div className="flex flex-wrap gap-1.5">
                {DISCLOSURE_TOOLS.map((tool) => {
                  const active = selectedToolIds.includes(tool.id);
                  return (
                    <button
                      key={tool.id}
                      type="button"
                      onClick={() => toggleTool(tool.id)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                        active
                          ? "bg-cyan-600 text-white border-cyan-600"
                          : "bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-cyan-400"
                      }`}
                    >
                      {t(tool.labelVi, tool.labelEn, tool.labelEn)}
                    </button>
                  );
                })}
              </div>
              <input
                type="text"
                value={customTool}
                onChange={(e) => setCustomTool(e.target.value)}
                placeholder={t(
                  "Công cụ khác hoặc phiên bản cụ thể (tùy chọn)",
                  "Other tool / specific version (optional)",
                  "其他工具或具体版本号（可选）",
                )}
                className="mt-2.5 w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
                {t("3. Mục đích sử dụng", "3. Purpose of Use", "3. 使用目的")}
              </label>
              <div className="space-y-1.5">
                {DISCLOSURE_PURPOSES.map((purpose) => {
                  const checked = selectedPurposeIds.includes(purpose.id);
                  return (
                    <label
                      key={purpose.id}
                      className={`flex items-start gap-2.5 p-2.5 rounded-xl border text-xs cursor-pointer transition ${
                        checked
                          ? "bg-cyan-50/70 dark:bg-cyan-950/30 border-cyan-300 dark:border-cyan-800 text-slate-900 dark:text-white"
                          : "bg-slate-50/60 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => togglePurpose(purpose.id)}
                        className="mt-0.5 accent-cyan-600"
                      />
                      <span>
                        {t(
                          purpose.labelVi,
                          purpose.labelEn,
                          DISCLOSURE_PURPOSES_ZH[purpose.id] ?? purpose.labelEn,
                        )}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono font-bold text-cyan-700 dark:text-cyan-400">
                  ENGLISH DECLARATION ({activeTemplate.name})
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      const md = [
                        `# AI Disclosure Statement (${activeTemplate.name})`,
                        "",
                        `## English Declaration`,
                        generatedEn,
                        ...(languageMode === "vi"
                          ? ["", `## Bản khai báo Tiếng Việt`, generatedVi]
                          : []),
                        ...(isZh ? ["", `## 中文 AI 披露声明`, generatedZh] : []),
                        "",
                        `## Placement`,
                        activeTemplate.placement,
                        "",
                        `## APA 7th Software Reference`,
                        apaReference,
                        buildLocalExportFooter(languageMode),
                      ].join("\n");
                      if (
                        downloadTextFile(
                          md,
                          makeReportFilename("ai-disclosure", activeTemplate.name, "md")
                        )
                      ) {
                        onToast(
                          t(
                            "Đã tải file khai báo AI (.md) về máy",
                            "Downloaded AI disclosure (.md)",
                            "已下载 AI 披露声明 (.md)"
                          )
                        );
                      }
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-cyan-300 dark:border-cyan-700 bg-white dark:bg-slate-900 text-cyan-700 dark:text-cyan-300 hover:bg-cyan-50 dark:hover:bg-cyan-950/50 text-xs font-semibold cursor-pointer"
                  >
                    <Download size={13} />
                    <span>{t("Tải (.md)", "Download (.md)", "下载 (.md)")}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        "decl-en",
                        generatedEn,
                        t(
                          "Đã chép bản khai báo tiếng Anh",
                          "Copied English disclosure",
                          "已复制英文 AI 披露声明",
                        ),
                      )
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-semibold cursor-pointer"
                  >
                    {copiedKey === "decl-en" ? <Check size={13} /> : <Copy size={13} />}
                    <span>
                      {copiedKey === "decl-en"
                        ? t("Đã chép", "Copied", "已复制")
                        : t("Chép", "Copy", "复制")}
                    </span>
                  </button>
                </div>
              </div>
              <p className="text-sm text-slate-800 dark:text-slate-100 leading-relaxed font-serif">
                {generatedEn}
              </p>
            </div>

            {languageMode === "vi" && (
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold text-teal-700 dark:text-teal-400">
                    BẢN KHAI BÁO TIẾNG VIỆT ({activeTemplate.name})
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        "decl-vi",
                        generatedVi,
                        "Đã chép bản khai báo tiếng Việt"
                      )
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold cursor-pointer"
                  >
                    {copiedKey === "decl-vi" ? <Check size={13} /> : <Copy size={13} />}
                    <span>{copiedKey === "decl-vi" ? "Đã chép" : "Chép"}</span>
                  </button>
                </div>
                <p className="text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
                  {generatedVi}
                </p>
              </div>
            )}

            {isZh && (
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold text-teal-700 dark:text-teal-400">
                    中文 AI 披露声明（{activeTemplate.name}）
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        "decl-zh",
                        generatedZh,
                        "已复制中文 AI 披露声明"
                      )
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold cursor-pointer"
                  >
                    {copiedKey === "decl-zh" ? <Check size={13} /> : <Copy size={13} />}
                    <span>{copiedKey === "decl-zh" ? "已复制" : "复制"}</span>
                  </button>
                </div>
                <p className="text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
                  {generatedZh}
                </p>
              </div>
            )}

            <div className="px-4 py-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900/50 text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
              <span className="font-bold">
                {t("Vị trí đặt trong bản thảo: ", "Where to place: ", "稿件放置位置：")}
              </span>
              {activeTemplate.placement}
            </div>

            <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-100">
                  <Quote size={14} className="text-cyan-600 dark:text-cyan-400" />
                  <span>
                    {t(
                      "Trích dẫn công cụ AI theo chuẩn APA 7th",
                      "APA 7th AI Software Citation Helper",
                      "APA 7th AI 软件引用格式助手",
                    )}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      "apa-ref",
                      apaReference,
                      t(
                        "Đã chép trích dẫn APA 7th",
                        "Copied APA 7th reference",
                        "已复制 APA 7th 参考文献条目",
                      ),
                    )
                  }
                  className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-700 dark:text-cyan-400 hover:underline cursor-pointer"
                >
                  {copiedKey === "apa-ref" ? <Check size={13} /> : <Copy size={13} />}
                  <span>
                    {copiedKey === "apa-ref"
                      ? t("Đã chép", "Copied", "已复制")
                      : t("Chép APA", "Copy APA", "复制 APA")}
                  </span>
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <input type="text" value={apaCompany} onChange={(e) => setApaCompany(e.target.value)} placeholder="Company" className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs" />
                <input type="text" value={apaYear} onChange={(e) => setApaYear(e.target.value)} placeholder="Year" className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs" />
                <input type="text" value={apaModel} onChange={(e) => setApaModel(e.target.value)} placeholder="Model" className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs" />
                <input type="text" value={apaVersion} onChange={(e) => setApaVersion(e.target.value)} placeholder="Version" className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs" />
              </div>
              <input type="text" value={apaUrl} onChange={(e) => setApaUrl(e.target.value)} placeholder="Official URL" className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-mono" />
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1 text-xs">
                <div>
                  <span className="font-mono text-[10px] text-slate-500 uppercase mr-2">In-text:</span>
                  <span className="font-medium text-slate-800 dark:text-slate-200">{apaInText}</span>
                </div>
                <div className="font-serif italic text-slate-700 dark:text-slate-300 leading-relaxed">
                  {apaReference}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION B: Publisher Policy Comparison Matrix */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Scale size={20} className="text-cyan-600 dark:text-cyan-400" />
              <span>
                {t(
                  "Ma trận So sánh Chính sách AI của 8 NXB & Tổ chức",
                  "Publisher AI Policy Matrix (8 Major Bodies)",
                  "8 大国际出版商与伦理组织 AI 政策对比矩阵",
                )}
              </span>
            </h3>
          </div>
          <div className="relative w-full sm:w-64">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={policySearch}
              onChange={(e) => setPolicySearch(e.target.value)}
              placeholder={t("Lọc nhà xuất bản...", "Filter publisher...", "筛选出版商...")}
              className="w-full pl-8 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredPolicies.map((pol) => {
            const zhPol = PUBLISHER_DETAILS_ZH[pol.id];
            return (
              <article
                key={pol.id}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-2xs flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-serif font-bold text-lg text-slate-900 dark:text-white">
                      {pol.name}
                    </h4>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 shrink-0">
                      <Ban size={11} />
                      {t("Cấm AI làm tác giả", "No AI Authorship", "严禁 AI 署名作者")}
                    </span>
                  </div>
                  <div className="space-y-2 text-xs leading-relaxed">
                    <div>
                      <span className="font-bold text-emerald-700 dark:text-emerald-400">
                        {t("Cho phép: ", "Allowed: ", "允许范围：")}
                      </span>
                      <span className="text-slate-700 dark:text-slate-300">
                        {(isZh && zhPol
                          ? zhPol.allowedUses
                          : languageMode === "en"
                            ? pol.allowedUsesEn
                            : pol.allowedUsesVi
                        ).join(" ")}
                      </span>
                    </div>
                    <div>
                      <span className="font-bold text-rose-700 dark:text-rose-400">
                        {t("Cấm: ", "Prohibited: ", "严禁行为：")}
                      </span>
                      <span className="text-slate-700 dark:text-slate-300">
                        {(isZh && zhPol
                          ? zhPol.prohibitedUses
                          : languageMode === "en"
                            ? pol.prohibitedUsesEn
                            : pol.prohibitedUsesVi
                        ).join(" ")}
                      </span>
                    </div>
                    <div>
                      <span className="font-bold text-cyan-700 dark:text-cyan-400">
                        {t("Khai báo: ", "Disclosure: ", "披露要求：")}
                      </span>
                      <span className="text-slate-700 dark:text-slate-300">
                        {t(
                          pol.disclosureRequiredVi,
                          pol.disclosureRequiredEn,
                          zhPol?.disclosureRequired ?? pol.disclosureRequiredEn,
                        )}
                      </span>
                    </div>
                    <div>
                      <span className="font-bold text-slate-700 dark:text-slate-200">
                        {t("Vị trí đặt: ", "Placement: ", "放置位置：")}
                      </span>
                      <span className="text-slate-600 dark:text-slate-400">
                        {t(
                          pol.disclosurePlacementVi,
                          pol.disclosurePlacementEn,
                          zhPol?.disclosurePlacement ?? pol.disclosurePlacementEn,
                        )}
                      </span>
                    </div>
                    <div>
                      <span className="font-bold text-amber-700 dark:text-amber-400">
                        {t("Hình ảnh AI: ", "AI Images: ", "AI 图像规范：")}
                      </span>
                      <span className="text-slate-600 dark:text-slate-400">
                        {t(
                          pol.imagePolicyVi,
                          pol.imagePolicyEn,
                          zhPol?.imagePolicy ?? pol.imagePolicyEn,
                        )}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedPolicyId(pol.id);
                      const el = document.getElementById("disclosure-generator-section");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                      onToast(
                        t(
                          `Đã nạp mẫu khai báo ${pol.shortName}`,
                          `Loaded ${pol.shortName} template`,
                          `已加载 ${pol.shortName} 披露模板`,
                        ),
                      );
                    }}
                    className="text-xs font-semibold text-cyan-700 dark:text-cyan-400 hover:underline cursor-pointer"
                  >
                    {t("Dùng mẫu này ↑", "Use template ↑", "使用此模板 ↑")}
                  </button>
                  <a
                    href={pol.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-400"
                  >
                    <span>{t("Chính sách gốc", "Official Policy", "查看官方政策")}</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

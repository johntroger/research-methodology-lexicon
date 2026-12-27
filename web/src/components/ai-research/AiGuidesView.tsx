"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Clock,
  CheckCircle2,
  ArrowRight,
  AlertCircle,
  Sparkles,
  ExternalLink,
  SearchCheck,
  Wand2,
  Download,
} from "lucide-react";
import {
  AI_GUIDES,
  auditAcademicText,
  auditCitationsText,
} from "@/lib/ai-research-data";
import { tx, useLanguage, type SupportedLanguage } from "@/lib/i18n";
import GlossaryLink from "@/components/GlossaryLink";
import {
  buildLocalExportFooter,
  downloadTextFile,
  makeReportFilename,
} from "@/lib/export-report";
import { AI_GUIDE_ZH } from "@/lib/i18n/zh-overlays/ai-research-zh";

interface AiGuidesViewProps {
  languageMode: SupportedLanguage;
  onToast: (msg: string) => void;
}

interface GuideFullZh {
  tag: string;
  title: string;
  summary: string;
  keyTakeaways: string[];
  sections: Record<string, { heading: string; body: string[]; callout?: string }>;
  relatedLabLabel?: string;
}

const AI_GUIDES_FULL_ZH: Record<string, GuideFullZh> = {
  "citation-verification": {
    tag: "引文核验规范",
    title: "使用 AI 时的 5 步 100% 引文真实性核验规程",
    summary:
      "解析大语言模型为何仍会生成看似逼真的虚假 DOI，以及确保稿件零虚假引文（phantom citation）的实战核验流程。",
    keyTakeaways: [
      "绝不直接复制粘贴通用聊天机器人生成的参考文献列表。",
      "逐条核查 4 个维度：真实存在（DOI/ISSN）、元数据准确、论点忠实度与撤稿状态（Retracted）。",
      "将经核验的规范书目导入 Zotero 后，再插入 Word 或 LaTeX 稿件。",
    ],
    sections: {
      "why-hallucinate": {
        heading: "1. 为什么 LLM 会编造听起来非常真实的参考文献？",
        body: [
          "大语言模型预测的是概率上最合理的词元序列，除非接入外部检索增强工具（RAG），否则并不会真正查询权威书目数据库。因此，模型很容易将真实知名学者、真实 Q1 期刊名以及格式合规但并不存在的 DOI 拼接在一起。",
        ],
      },
      "five-steps": {
        heading: "2. 投稿前 5 步引文核验工作流",
        body: [
          "第 1 步——在附带真实 DOI 的引擎检索：使用 Scopus、Web of Science、Google Scholar、Semantic Scholar、Elicit 或 Consensus，而非无检索源的聊天机器人。",
          "第 2 步——直接解析每条 DOI（https://doi.org/...）：核实文章标题、作者、年份、卷期与页码与出版商官网完全一致。",
          "第 3 步——核查论点忠实度（Faithfulness Check）：打开 PDF 原文或摘要，确认该文献确实支持你所归属的结论（许多错误属于文献真实但张冠李戴）。",
          "第 4 步——筛查撤稿与期刊状态：通过 Scite.ai 或 Crossref / Retraction Watch 检查撤稿记录，并确认期刊未被剔除（Discontinued）。",
          "第 5 步——将官方 BibTeX / RIS 导入 Zotero，切勿手动抄录 AI 输出。",
        ],
        callout:
          "黄金法则：哪怕仅有一条伪造或误引的参考文献，都足以让审稿人对整篇稿件的可信度产生严重怀疑。",
      },
    },
    relatedLabLabel: "前往期刊核验门户（/zh/tap-chi）核查期刊资质",
  },
  "qualitative-llm": {
    tag: "质性研究严谨性",
    title: "借助 LLM 辅助质性编码（Gioia / 主题分析）而不失学术严谨性",
    summary:
      "如何将 AI 定位为“探索性辅助编码者”，同时完整保留受访者本土视角（informant-centric）、可追溯审计轨迹与 Methods 透明度。",
    keyTakeaways: [
      "在接触任何云端 AI 工具前，对访谈逐字稿进行 100% 彻底脱敏。",
      "仅限 AI 提供初步一阶概念建议或盲点排查；二阶主题与理论抽象权须由研究者掌握。",
      "在 Methods 中详细记录工具名称、核心 Prompt 逻辑与人工核验流程，保障可信度（trustworthiness）。",
    ],
    sections: {
      "human-role": {
        heading: "1. 辅助编码与自动诠释的学术边界",
        body: [
          "在 Gioia（2013）归纳法或 Braun & Clarke（2006）主题分析中，学术严谨性取决于研究者在阅读文化语境、情绪停顿与受访者微言大义时的理论敏感度。LLM 可以加速浏览数百页逐字稿，但缺乏田野在场感，绝不能替代研究者的诠释反思。",
        ],
      },
      "audit-trail": {
        heading: "2. 构建可辩护审计轨迹（Audit Trail）的 4 个步骤",
        body: [
          "1. 彻底脱敏：在输入 Prompt 前删除真实姓名、特定职务、敏感企业与地名。",
          "2. 人工先行（Human-first）：先独立精读并手工编码至少 2–3 份访谈稿，建立对原始数据的第一手感知。",
          "3. 交叉核对原话：将 AI 建议的一阶概念视为“第二位反思编码者”，并逐字核对每条原话引用。",
          "4. 留存透明记录：记录模型版本、核心 Prompt 结构及筛选取舍规则，写入 Methods 或附录。",
        ],
      },
    },
  },
  "ai-detectors": {
    tag: "AI 检测器与非母语学者",
    title: "正确认识 AI 检测器与误判偏差（False Positives）",
    summary:
      "斯坦福大学实证研究（Liang et al., 2023）表明，主流 AI 检测工具对非英语母语学者的清晰规范写作存在极高的误判率。",
    keyTakeaways: [
      "AI 检测器属于概率启发式工具，不能作为认定学术不端的决定性证据。",
      "非英语母语作者撰写的语法规范、结构清晰文本更容易被误标为 AI 生成（高误报率）。",
      "最可靠的自证方式是保留 Google Docs / Word 版本历史与研究笔记，切勿使用“降 AI 率/拟人化改写”工具。",
    ],
    sections: {
      "stanford-finding": {
        heading: "1. 关于 AI 检测器偏差的实证证据",
        body: [
          "在发表于 Patterns（Cell Press）的研究中，Liang 等（2023）测试了 7 款主流 GPT 检测器，发现超过半数由非英语母语者独立完成的文章（TOEFL 作文）被误判为 AI 生成，而英语母语者的文章误报率极低。原因在于规范的二语学术写作往往困惑度（perplexity）较低，易触发检测器误报。",
        ],
      },
      "protect-yourself": {
        heading: "2. 投稿与学位论文提交前的原创自证方法",
        body: [
          "保留修订历史：在 Google Docs、Word（开启版本历史/修订模式）或 Git / Overleaf 中撰写，自然记录迭代过程。",
          "保存提纲与文献阅读笔记：充分证明论点源于独立学术研究。",
          "如实披露合规润色：主动透明披露远比消极规避检测更具说服力。",
        ],
        callout:
          "远离所谓“AI 规避/拟人化改写”工具——它们通常会扭曲专业术语并破坏论文学术质量。",
      },
    },
  },
  "data-privacy-irb": {
    tag: "数据隐私与 IRB 伦理",
    title: "使用 AI 时的研究数据隐私保护、IRB 合规与学术伦理",
    summary:
      "实用分级核查清单：明确区分哪些公开材料可安全使用 AI，哪些涉密数据必须保留在本地离线环境以保护受访者并满足 IRB 要求。",
    keyTakeaways: [
      "严禁将包含个人身份信息（PII，如姓名、电话、邮箱、录音）的原始数据上传至公开 AI 接口。",
      "尽可能在账号隐私设置中关闭“用于模型训练”（opt-out）。",
      "对于受托评审的保密同行评审稿件，必须严格遵守编辑部保密规定。",
    ],
    sections: {
      "data-tiers": {
        heading: "1. 粘贴至 AI 前的三级数据分类原则",
        body: [
          "一级——公开数据（安全）：已公开发表的开放获取论文、上市公司年报、概念框架以及仅含变量名的数据结构（不含真实观测行）。",
          "二级——脱敏数据/本人草稿（谨慎）：已彻底脱敏的访谈稿与本人未发表草稿（优先选择不用于训练的机构版/团队版或 API）。",
          "三级——涉密/敏感数据（严禁上传公开 AI）：含个人身份信息的问卷、医疗/金融微观数据、未脱敏访谈录音及他人保密审稿稿件。",
        ],
      },
      "irb-checklist": {
        heading: "2. 伦理审查委员会（IRB）与知情同意书注意事项",
        body: [
          "若研究流程中拟使用云端 AI 工具处理受访者文本（即使已脱敏），请在 IRB 伦理申请表及知情同意书（Informed Consent）中明确披露工具名称及数据安全保障措施。",
        ],
      },
    },
  },
};

const SAMPLE_PROSE = `In today's ever-evolving landscape, this study delves into the multifaceted tapestry of green marketing. Our findings undoubtedly underscore the importance of brand trust and prove that eco-labels definitely play a pivotal role in consumer behavior. In conclusion, this study is a testament to sustainable innovation.`;

const SAMPLE_CITATIONS = `Henseler, J., Ringle, C. M., & Sarstedt, M. (2015). A new criterion for assessing discriminant validity in variance-based structural equation modeling. Journal of the Academy of Marketing Science, 43(1), 115–135. https://doi.org/10.1007/s11747-014-0403-8
Liang, W., Yuksekgonul, M., Mao, Y., Wu, E., & Zou, J. (2023). GPT detectors are biased against non-native English writers. Patterns, 4(7), 100779. https://doi.org/10.1016/j.patter.2023.100779
Smith, J. & Doe, A. (2029). Future imagined study on consumer AI adoption. Journal of Marketing.
Prior research highlights the importance of rigor (Hair et al., 2022) and validity (Gioia et al., 2013).`;

export default function AiGuidesView({ languageMode, onToast }: AiGuidesViewProps) {
  const { localizePath } = useLanguage();
  const isZh = languageMode === "zh";
  const t = (vi: string, en: string, zh: string) => tx(languageMode, { vi, en, zh });
  void AI_GUIDE_ZH;
  const [selectedGuideId, setSelectedGuideId] = useState<string>(AI_GUIDES[0].id);

  // Quick Auditor state
  const [auditorMode, setAuditorMode] = useState<"style" | "citations">("style");
  const [auditInput, setAuditInput] = useState("");

  const styleAudit = useMemo(() => auditAcademicText(auditInput), [auditInput]);
  const citationAudit = useMemo(() => auditCitationsText(auditInput), [auditInput]);

  const activeGuide =
    AI_GUIDES.find((g) => g.id === selectedGuideId) ?? AI_GUIDES[0];

  const loadSample = () => {
    setAuditInput(auditorMode === "style" ? SAMPLE_PROSE : SAMPLE_CITATIONS);
    onToast(
      t(
        "Đã dán đoạn mẫu — xem kết quả kiểm tra ngay bên dưới",
        "Sample text loaded — review live audit below",
        "已加载示例文本——请在下方查看实时审计结果",
      ),
    );
  };

  return (
    <div className="space-y-8">
      {/* INTERACTIVE ACADEMIC QUICK AUDITOR */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-cyan-200/90 dark:border-cyan-900/60 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-cyan-50/90 via-white to-teal-50/70 dark:from-cyan-950/35 dark:via-slate-900 dark:to-teal-950/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest font-bold text-cyan-700 dark:text-cyan-400 mb-1">
              <Sparkles size={13} />
              <span>
                {t(
                  "Công cụ Kiểm tra Nhanh (Chạy ngay trên trình duyệt)",
                  "Interactive Quick Auditor (Zero Upload · Runs in Browser)",
                  "交互式快速审计工具（零上传 · 浏览器本地运行）",
                )}
              </span>
            </div>
            <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white flex flex-wrap items-center gap-2">
              <span>
                {t(
                  "Soi sáo ngữ AI, lỗi khẳng định quá đà & trích dẫn DOI",
                  "Audit AI Cliches, Overclaiming & Citations Instantly",
                  "即时核查 AI 套话、过度断言与 DOI 引文真实性",
                )}
              </span>
              <GlossaryLink slug="ai-hallucination" label="Citation Fabrication ↗" compact />
              <GlossaryLink slug="ai-disclosure-statement" label="AI Disclosure ↗" compact />
            </h2>
          </div>

          <div className="flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-xs font-semibold shrink-0">
            <button
              type="button"
              onClick={() => {
                setAuditorMode("style");
                setAuditInput("");
              }}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer transition ${
                auditorMode === "style"
                  ? "bg-white dark:bg-cyan-600 text-cyan-700 dark:text-white shadow-2xs"
                  : "text-slate-600 dark:text-slate-400"
              }`}
            >
              <Wand2 size={13} />
              <span>{t("Sáo ngữ AI & Hedging", "AI Cliche & Hedging", "AI 套话与措辞审计")}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setAuditorMode("citations");
                setAuditInput("");
              }}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer transition ${
                auditorMode === "citations"
                  ? "bg-white dark:bg-cyan-600 text-cyan-700 dark:text-white shadow-2xs"
                  : "text-slate-600 dark:text-slate-400"
              }`}
            >
              <SearchCheck size={13} />
              <span>{t("Trích dẫn & DOI", "Citations & DOI", "引文与 DOI 核验")}</span>
            </button>
          </div>
        </div>

        <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-200">
                {auditorMode === "style"
                  ? t(
                      "Dán đoạn tiếng Anh học thuật cần kiểm tra",
                      "Paste English academic paragraph",
                      "粘贴需要审计的英文学术段落",
                    )
                  : t(
                      "Dán danh mục TLTK hoặc đoạn có trích dẫn",
                      "Paste references or in-text citations",
                      "粘贴参考文献列表或含引文段落",
                    )}
              </label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={loadSample}
                  className="text-xs font-semibold text-cyan-700 dark:text-cyan-400 hover:underline cursor-pointer"
                >
                  {t("Dán đoạn mẫu", "Load sample", "加载示例文本")}
                </button>
                {auditInput && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        const md =
                          auditorMode === "style"
                            ? [
                                `# ${t("Báo cáo Kiểm tra Văn phong AI & Hedging", "AI Style & Hedging Audit Report", "AI 学术文风与措辞审计报告")}`,
                                "",
                                `- ${t("Độ sạch văn phong", "Tone Score", "学术文风评分")}: **${styleAudit.cleanlinessScore}/100**`,
                                `- ${t("Sáo ngữ AI", "AI Cliches", "AI 高频套话")}: **${styleAudit.clicheCount}**`,
                                `- ${t("Khẳng định quá đà", "Overclaims", "过度断言")}: **${styleAudit.overclaimCount}**`,
                                "",
                                `## ${t("Chi tiết phát hiện", "Detected Phrases", "检测明细")}`,
                                ...(styleAudit.hits.length === 0
                                  ? [t("Không phát hiện cụm sáo ngữ AI phổ biến.", "No common AI cliches detected.", "未检测到常见 AI 套话。")]
                                  : styleAudit.hits.map(
                                      (h) => `- "${h.phrase}" (${h.count}x) -> ${h.suggestionEn}`
                                    )),
                                buildLocalExportFooter(languageMode),
                              ].join("\n")
                            : [
                                `# ${t("Báo cáo Kiểm tra Trích dẫn & DOI", "Citations & DOI Audit Report", "引文与 DOI 核验报告")}`,
                                "",
                                `- DOIs: **${citationAudit.dois.length}**`,
                                `- In-text citations: **${citationAudit.inTextCitations.length}**`,
                                `- ${t("Cảnh báo", "Alerts", "风险提示")}: **${citationAudit.missingDoiLineCount + citationAudit.suspiciousLines.length}**`,
                                ...(citationAudit.dois.length > 0
                                  ? [
                                      "",
                                      `## DOIs`,
                                      ...citationAudit.dois.map((d) => `- https://doi.org/${d}`),
                                    ]
                                  : []),
                                ...(citationAudit.suspiciousLines.length > 0
                                  ? [
                                      "",
                                      `## ${t("Dòng bất thường", "Suspicious Lines", "异常条目")}`,
                                      ...citationAudit.suspiciousLines.map((l) => `- ${l}`),
                                    ]
                                  : []),
                                buildLocalExportFooter(languageMode),
                              ].join("\n");
                        if (
                          downloadTextFile(
                            md,
                            makeReportFilename(
                              auditorMode === "style" ? "ai-style-audit" : "citation-doi-audit",
                              undefined,
                              "md"
                            )
                          )
                        ) {
                          onToast(
                            t(
                              "Đã tải báo cáo kiểm tra (.md) về máy",
                              "Downloaded audit report (.md)",
                              "已下载审计报告 (.md)"
                            )
                          );
                        }
                      }}
                      className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer"
                    >
                      <Download size={12} />
                      <span>{t("Tải báo cáo (.md)", "Download (.md)", "下载报告 (.md)")}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setAuditInput("")}
                      className="text-xs text-slate-500 hover:text-slate-700 cursor-pointer"
                    >
                      {t("Xóa", "Clear", "清空")}
                    </button>
                  </>
                )}
              </div>
            </div>
            <textarea
              rows={7}
              value={auditInput}
              onChange={(e) => setAuditInput(e.target.value)}
              placeholder={
                auditorMode === "style"
                  ? t(
                      "Dán đoạn văn bản tiếng Anh vào đây để quét các cụm sáo ngữ đặc trưng của LLM...",
                      "Paste your draft text here to detect common LLM cliches and overclaiming words...",
                      "在此粘贴英文草稿，自动检测常见 LLM 套话与过度断言词汇...",
                    )
                  : t(
                      "Dán danh mục tài liệu tham khảo hoặc đoạn chứa DOI vào đây...",
                      "Paste your APA references or paragraphs with DOIs here...",
                      "在此粘贴 APA 参考文献或包含 DOI 的段落...",
                    )
              }
              className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
            />
          </div>

          {/* Live Audit Output */}
          <div className="lg:col-span-6 space-y-3">
            {auditorMode === "style" ? (
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-2.5">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-center">
                    <div className="text-xl font-bold text-cyan-600 dark:text-cyan-400">
                      {styleAudit.cleanlinessScore}/100
                    </div>
                    <div className="text-[10px] text-slate-500 uppercase font-semibold">
                      {t("Độ sạch văn phong", "Tone Score", "学术文风评分")}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/70 dark:border-amber-900/40 text-center">
                    <div className="text-xl font-bold text-amber-600 dark:text-amber-400">
                      {styleAudit.clicheCount}
                    </div>
                    <div className="text-[10px] text-amber-700 dark:text-amber-300 uppercase font-semibold">
                      {t("Sáo ngữ AI", "AI Cliches", "AI 高频套话")}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200/70 dark:border-rose-900/40 text-center">
                    <div className="text-xl font-bold text-rose-600 dark:text-rose-400">
                      {styleAudit.overclaimCount}
                    </div>
                    <div className="text-[10px] text-rose-700 dark:text-rose-300 uppercase font-semibold">
                      {t("Khẳng định quá đà", "Overclaims", "过度断言")}
                    </div>
                  </div>
                </div>

                {styleAudit.wordCount === 0 ? (
                  <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-dashed border-slate-300 dark:border-slate-700 text-xs text-slate-500 text-center">
                    {t(
                      'Dán văn bản hoặc bấm "Dán đoạn mẫu" để xem gợi ý thay thế chuẩn Q1.',
                      'Paste text or click "Load sample" to see instant Q1 replacement suggestions.',
                      '粘贴文本或点击“加载示例文本”，立即获取 Q1 期刊级学术替换建议。',
                    )}
                  </div>
                ) : styleAudit.hits.length === 0 ? (
                  <div className="p-4 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-900/50 text-xs text-emerald-900 dark:text-emerald-200 flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                    <span>
                      {t(
                        "Văn phong sạch sẽ! Không phát hiện cụm sáo ngữ AI hay từ khẳng định quá đà phổ biến.",
                        "Clean academic tone! No common AI cliches or overclaiming phrases detected.",
                        "学术文风严谨自然！未检测到常见 AI 套话或过度断言表达。",
                      )}
                    </span>
                  </div>
                ) : (
                  <div className="max-h-56 overflow-y-auto space-y-2 pr-1">
                    {styleAudit.hits.map((hit) => (
                      <div
                        key={hit.phrase}
                        className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs flex items-start justify-between gap-3"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-slate-900 dark:text-white">
                              &ldquo;{hit.phrase}&rdquo;
                            </span>
                            <span
                              className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                                hit.kind === "overclaim"
                                  ? "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300"
                                  : "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
                              }`}
                            >
                              ×{hit.count}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-500 mt-0.5">
                            {t(
                              hit.noteVi,
                              "Avoid overused LLM phrasing in formal manuscripts.",
                              "正式学术稿件中应避免高频机械化 LLM 套话或过度断言。",
                            )}
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="text-[10px] text-slate-400 uppercase font-semibold">
                            {t("Nên thay bằng", "Prefer", "建议替换为")}
                          </div>
                          <div className="font-semibold text-emerald-700 dark:text-emerald-400">
                            {hit.suggestionEn}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-2.5">
                  <div className="p-3 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200/70 text-center">
                    <div className="text-xl font-bold text-emerald-600">
                      {citationAudit.dois.length}
                    </div>
                    <div className="text-[10px] text-emerald-700 uppercase font-semibold">
                      DOIs
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-cyan-50/70 dark:bg-cyan-950/20 border border-cyan-200/70 text-center">
                    <div className="text-xl font-bold text-cyan-600">
                      {citationAudit.inTextCitations.length}
                    </div>
                    <div className="text-[10px] text-cyan-700 uppercase font-semibold">
                      In-text
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/70 text-center">
                    <div className="text-xl font-bold text-amber-600">
                      {citationAudit.missingDoiLineCount + citationAudit.suspiciousLines.length}
                    </div>
                    <div className="text-[10px] text-amber-700 uppercase font-semibold">
                      {t("Cảnh báo", "Alerts", "风险提示")}
                    </div>
                  </div>
                </div>

                {auditInput.trim() === "" ? (
                  <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-dashed border-slate-300 dark:border-slate-700 text-xs text-slate-500 text-center">
                    {t(
                      'Dán tài liệu tham khảo hoặc bấm "Dán đoạn mẫu" để tách link kiểm chứng DOI trực tiếp.',
                      'Paste references or click "Load sample" to extract clickable DOI verification links.',
                      '粘贴参考文献或点击“加载示例文本”，自动提取可点击的 DOI 核验链接。',
                    )}
                  </div>
                ) : (
                  <div className="max-h-56 overflow-y-auto space-y-2 pr-1 text-xs">
                    {citationAudit.suspiciousLines.map((line, i) => (
                      <div
                        key={`sus-${i}`}
                        className="p-2.5 rounded-xl bg-rose-50/80 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 text-rose-900 dark:text-rose-200"
                      >
                        <strong>{t("Năm bất thường: ", "Future/unusual year: ", "年份异常：")}</strong>
                        {line}
                      </div>
                    ))}
                    {citationAudit.missingDoiLineCount > 0 && (
                      <div className="p-2.5 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 text-amber-900 dark:text-amber-200">
                        {t(
                          `Phát hiện ${citationAudit.missingDoiLineCount} dòng TLTK chưa có mã DOI — hãy kiểm chứng thủ công trên Crossref/Google Scholar.`,
                          `${citationAudit.missingDoiLineCount} reference line(s) look missing a DOI — verify manually on Crossref/Scholar.`,
                          `检测到 ${citationAudit.missingDoiLineCount} 条参考文献缺少 DOI——请在 Crossref 或 Google Scholar 人工核验。`,
                        )}
                      </div>
                    )}
                    {citationAudit.dois.map((doi) => (
                      <a
                        key={doi}
                        href={`https://doi.org/${doi}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-cyan-500 transition"
                      >
                        <span className="font-mono text-slate-800 dark:text-slate-200 truncate">
                          {doi}
                        </span>
                        <span className="inline-flex items-center gap-1 text-cyan-700 dark:text-cyan-400 font-semibold shrink-0">
                          {t("Mở DOI", "Verify", "核验 DOI")}
                          <ExternalLink size={11} />
                        </span>
                      </a>
                    ))}
                    {citationAudit.inTextCitations.map((cit) => (
                      <a
                        key={cit}
                        href={`https://scholar.google.com/scholar?q=${encodeURIComponent(
                          cit.replace(/[()]/g, "")
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-teal-500 transition"
                      >
                        <span className="text-slate-700 dark:text-slate-300 truncate">
                          {cit}
                        </span>
                        <span className="inline-flex items-center gap-1 text-teal-700 dark:text-teal-400 font-semibold shrink-0">
                          Scholar
                          <ExternalLink size={11} />
                        </span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* PLAYBOOKS READER */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-4 space-y-2.5 lg:sticky lg:top-36">
          <div className="px-1 pb-1">
            <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
              {t("Chuyên đề & Cẩm nang", "Research Playbooks", "专题与深度指南")}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {t(
                "Các hướng dẫn chuyên sâu, ngắn gọn và có trích dẫn gốc.",
                "Deep-dive scholarly guides on responsible AI workflows.",
                "聚焦负责任 AI 科研工作流的权威深度指南。",
              )}
            </p>
          </div>

          {AI_GUIDES.map((guide) => {
            const isActive = guide.id === activeGuide.id;
            const zhGuide = AI_GUIDES_FULL_ZH[guide.id];
            return (
              <button
                key={guide.id}
                type="button"
                onClick={() => setSelectedGuideId(guide.id)}
                className={`w-full text-left p-4 rounded-2xl border transition cursor-pointer ${
                  isActive
                    ? "bg-white dark:bg-slate-900 border-cyan-500 shadow-sm ring-1 ring-cyan-500/30"
                    : "bg-white/70 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 hover:border-cyan-400/70"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-cyan-700 dark:text-cyan-400">
                    {t(guide.tagVi, guide.tagEn, zhGuide?.tag ?? guide.tagEn)}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] text-slate-500">
                    <Clock size={11} />
                    {guide.readTimeMin} {t("phút", "min", "分钟")}
                  </span>
                </div>
                <div className="font-serif font-bold text-sm text-slate-900 dark:text-white leading-snug">
                  {t(guide.titleVi, guide.titleEn, zhGuide?.title ?? guide.titleEn)}
                </div>
              </button>
            );
          })}
        </aside>

        <article className="lg:col-span-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
          {(() => {
            const zhActive = AI_GUIDES_FULL_ZH[activeGuide.id];
            return (
              <>
                <div className="p-6 sm:p-8 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-br from-cyan-50/70 via-white to-slate-50 dark:from-cyan-950/25 dark:via-slate-900 dark:to-slate-950 space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="px-2.5 py-0.5 rounded-full font-bold bg-cyan-100 dark:bg-cyan-950 text-cyan-800 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-800">
                      {t(activeGuide.tagVi, activeGuide.tagEn, zhActive?.tag ?? activeGuide.tagEn)}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <Clock size={13} />
                      {activeGuide.readTimeMin} {t("phút đọc", "min read", "分钟阅读")}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white leading-tight">
                    {t(activeGuide.titleVi, activeGuide.titleEn, zhActive?.title ?? activeGuide.titleEn)}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {t(activeGuide.summaryVi, activeGuide.summaryEn, zhActive?.summary ?? activeGuide.summaryEn)}
                  </p>

                  <div className="mt-4 p-4 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/25 border border-emerald-200/80 dark:border-emerald-900/50 space-y-2">
                    <div className="text-xs font-mono uppercase tracking-wider font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                      <CheckCircle2 size={14} />
                      <span>{t("Điểm cốt lõi cần nhớ", "Key Takeaways", "核心要点")}</span>
                    </div>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-emerald-950 dark:text-emerald-100">
                      {(isZh && zhActive
                        ? zhActive.keyTakeaways
                        : languageMode === "en"
                          ? activeGuide.keyTakeawaysEn
                          : activeGuide.keyTakeawaysVi
                      ).map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="font-bold text-emerald-600">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-7">
                  {activeGuide.sections.map((sec) => {
                    const zhSec = zhActive?.sections[sec.id];
                    return (
                      <section key={sec.id} className="space-y-3">
                        <h4 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
                          {t(sec.headingVi, sec.headingEn, zhSec?.heading ?? sec.headingEn)}
                        </h4>
                        {(isZh && zhSec
                          ? zhSec.body
                          : languageMode === "en"
                            ? sec.bodyEn
                            : sec.bodyVi
                        ).map((para, i) => (
                          <p
                            key={i}
                            className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
                          >
                            {para}
                          </p>
                        ))}
                        {(sec.calloutVi || sec.calloutEn) && (
                          <div className="p-4 rounded-xl bg-amber-50/80 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-900/50 flex items-start gap-2.5 text-xs sm:text-sm text-amber-950 dark:text-amber-100">
                            <AlertCircle size={16} className="text-amber-600 shrink-0 mt-0.5" />
                            <span>
                              {t(
                                sec.calloutVi ?? "",
                                sec.calloutEn ?? "",
                                zhSec?.callout ?? sec.calloutEn ?? "",
                              )}
                            </span>
                          </div>
                        )}
                      </section>
                    );
                  })}

                  <div className="pt-6 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
                    <h5 className="text-xs font-mono uppercase tracking-wider font-bold text-slate-500 flex items-center gap-1.5">
                      <BookOpen size={13} />
                      <span>
                        {t(
                          "Tài liệu tham khảo (APA 7th)",
                          "References (APA 7th)",
                          "参考文献（APA 7th）",
                        )}
                      </span>
                    </h5>
                    <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400 font-serif">
                      {activeGuide.references.map((ref, idx) => (
                        <li key={idx} className="pl-4 -indent-4 leading-relaxed">
                          {ref}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-2">
                    {activeGuide.relatedTerms.map((term) => (
                      <Link
                        key={term.id}
                        href={localizePath(`/tra-cuu-tu-dien?term=${term.id}`)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 hover:bg-blue-100 transition"
                      >
                        <span>{term.label}</span>
                        <ArrowRight size={12} />
                      </Link>
                    ))}
                    {activeGuide.relatedLabHref && (
                      <Link
                        href={localizePath(activeGuide.relatedLabHref.href)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-cyan-50 dark:bg-cyan-950/60 text-cyan-800 dark:text-cyan-200 border border-cyan-200 dark:border-cyan-800 hover:bg-cyan-100 transition"
                      >
                        <span>
                          {t(
                            activeGuide.relatedLabHref.labelVi,
                            activeGuide.relatedLabHref.labelEn,
                            zhActive?.relatedLabLabel ?? activeGuide.relatedLabHref.labelEn,
                          )}
                        </span>
                        <ArrowRight size={12} />
                      </Link>
                    )}
                  </div>
                </div>
              </>
            );
          })()}
        </article>
      </div>
    </div>
  );
}

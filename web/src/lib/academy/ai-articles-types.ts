import type { AcademyLevel, AcademyParadigm, TriText } from "./academy-types-roadmap.ts";

export type AiArticleCategoryId =
  | "ai-governance"
  | "ai-literature-rag"
  | "ai-prompt-design"
  | "ai-qualitative-coding"
  | "ai-quantitative-code"
  | "ai-publishing-review";

export interface AiArticleCategoryMeta {
  id: AiArticleCategoryId;
  code: string;
  label: TriText;
  shortLabel: TriText;
  description: TriText;
  accentClass: string;
}

export const AI_ARTICLE_CATEGORIES: AiArticleCategoryMeta[] = [
  {
    id: "ai-governance",
    code: "01",
    shortLabel: {
      vi: "Chính sách & Đạo đức AI",
      en: "Policy & AI Ethics",
      zh: "出版政策与AI伦理",
    },
    label: {
      vi: "01. Chính sách NXB, Đạo đức & Khai báo AI",
      en: "01. Publisher Policies, Ethics & AI Disclosure",
      zh: "01. 出版商政策、伦理治理与AI披露",
    },
    description: {
      vi: "Khai báo theo nhiệm vụ, bảo mật dữ liệu và phạm vi ủy quyền AI.",
      en: "Task-specific disclosure, data protection and delegation.",
      zh: "按任务说明披露、隐私与授权范围。",
    },
    accentClass: "text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800",
  },
  {
    id: "ai-literature-rag",
    code: "02",
    shortLabel: {
      vi: "SLR, RAG & Trích dẫn",
      en: "SLR, RAG & Citations",
      zh: "系统综述、RAG与引文",
    },
    label: {
      vi: "02. Tổng quan Hệ thống (SLR), RAG & Kiểm toán Trích dẫn",
      en: "02. Systematic Review (SLR), RAG & Citation Auditing",
      zh: "02. 系统综述 (SLR)、RAG 检索与引文审计",
    },
    description: {
      vi: "Chống ảo giác trích dẫn 5 lớp, phân biệt RAG với hướng dẫn báo cáo PRISMA và khắc phục suy giảm ngữ cảnh.",
      en: "5-layer hallucination audits, RAG validation and PRISMA reporting, and long-context batching strategies.",
      zh: "五层引文防幻觉审计、检索验证与PRISMA报告及长上下文分批综合策略。",
    },
    accentClass: "text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/60 border-sky-200 dark:border-sky-800",
  },
  {
    id: "ai-prompt-design",
    code: "03",
    shortLabel: {
      vi: "Prompt & Thiết kế",
      en: "Prompting & Design",
      zh: "科研提示词与设计",
    },
    label: {
      vi: "03. Kỹ thuật Prompt Học thuật & Quản lý Ngữ cảnh",
      en: "03. Reproducible Scientific Prompting & Context Control",
      zh: "03. 可复现学术提示工程与上下文治理",
    },
    description: {
      vi: "Thiết kế Prompt Zero-Shot, Few-Shot, Rubric-Guided có tính tái lập và kiểm soát suy giảm giữa ngữ cảnh.",
      en: "Zero-shot, few-shot, and rubric-guided scientific prompting with context-degradation controls.",
      zh: "面向科研任务的零样本、少样本与量表驱动提示词设计，规避上下文中间信息遗忘。",
    },
    accentClass: "text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 border-indigo-200 dark:border-indigo-800",
  },
  {
    id: "ai-qualitative-coding",
    code: "04",
    shortLabel: {
      vi: "Định tính & LLM Coder",
      en: "Qualitative & LLM Coder",
      zh: "质性编码与LLM评估",
    },
    label: {
      vi: "04. AI trong Nghiên cứu Định tính & LLM-as-a-Coder",
      en: "04. Qualitative Inquiry & LLM-as-a-Coder Validation",
      zh: "04. 质性研究与大语言模型辅助编码验证",
    },
    description: {
      vi: "Phân biệt độ tin cậy mã hóa, phân tích theo Gioia và phân tích chủ đề phản tư.",
      en: "Structured codebooks, human-LLM inter-coder reliability (Cohen's kappa & Krippendorff's alpha), and audit trails.",
      zh: "构建质性编码手册、计算人机编码员间信度（Cohen's Kappa / Krippendorff's Alpha）与可追溯审计链。",
    },
    accentClass: "text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-800",
  },
  {
    id: "ai-quantitative-code",
    code: "05",
    shortLabel: {
      vi: "Định lượng, Code & Dữ liệu Ảo",
      en: "Quant, Code & Synthetic Data",
      zh: "定量编程与合成样本",
    },
    label: {
      vi: "05. AI trong Phân tích Định lượng, Lập trình & Dữ liệu Tổng hợp",
      en: "05. Quantitative Analysis, Reproducible Code & Silicon Sampling",
      zh: "05. 定量分析、可复现代码与硅基合成样本",
    },
    description: {
      vi: "Đánh giá tính hợp lệ của Silicon Sampling (đáp viên ảo) và quy trình kiểm toán mã R/Python/Stata tái lập.",
      en: "Validity limits of Silicon Sampling (synthetic respondents) and auditable R/Python/Stata AI coding pipelines.",
      zh: "评估硅基样本（虚拟受访者）的效度边界与 R/Python/Stata 可复现 AI 编程审计规程。",
    },
    accentClass: "text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/60 border-teal-200 dark:border-teal-800",
  },
  {
    id: "ai-publishing-review",
    code: "06",
    shortLabel: {
      vi: "Phản biện R&R & Bộ dò AI",
      en: "Peer Review & AI Detectors",
      zh: "审稿回复与AI检测",
    },
    label: {
      vi: "06. Phản biện Quốc tế (R&R), Bộ dò AI & Công bố Q1",
      en: "06. Peer Review Red-Teaming, AI Detectors & Q1 Publishing",
      zh: "06. 国际审稿模拟、AI 检测误报与 Q1 发表",
    },
    description: {
      vi: "Mô phỏng phản biện Reviewer 2 trước khi nộp bài và bảo vệ tác giả ESL trước sai số dương tính giả của AI Detectors.",
      en: "Pre-submission Reviewer-2 red-teaming and protecting ESL scholars from AI-detector false positives.",
      zh: "投稿前红队审稿人模拟质询，以及非英语母语学者应对 AI 文本检测假阳性的透明举证策略。",
    },
    accentClass: "text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/60 border-rose-200 dark:border-rose-800",
  },
];

export interface AiArticleSectionBlock {
  id: string;
  heading: TriText;
  /** Self-contained 40-75 word answer-first lead for AEO/GEO extractability */
  leadAnswer: TriText;
  paragraphs: TriText[];
  calloutRule?: TriText;
}

export interface AiArticleComparisonTable {
  caption: TriText;
  headers: TriText[];
  rows: TriText[][];
}

export interface AiArticlePromptBox {
  title: TriText;
  modelParams: TriText;
  promptText: TriText;
  hitlCheck: TriText;
}

export interface AiArticleFaqItem {
  q: TriText;
  a: TriText;
}

export interface AiArticleReference {
  cite: string;
  apa: string;
  url?: string;
}

export interface AiResearchArticle {
  id: string;
  slug: string;
  category: AiArticleCategoryId;
  /** Kept for compatibility with existing paradigm typing */
  paradigm: AcademyParadigm;
  level: AcademyLevel;
  readingTimeMin: number;
  publishedAt: string;
  updatedAt: string;
  title: TriText;
  keywords: TriText;
  revisionNote: TriText;
  abstractSummary: TriText;
  abstract?: TriText;
  /** AEO 40-65 word Direct Answer Box */
  directAnswer: TriText;
  /** GEO Quotable Executive Takeaways */
  executiveTakeaways: TriText[];
  comparisonTable: AiArticleComparisonTable;
  sections: AiArticleSectionBlock[];
  samplePrompt: AiArticlePromptBox;
  checklist: TriText[];
  faq: AiArticleFaqItem[];
  keyReferences: AiArticleReference[];
  dictionarySlugs: string[];
  dictionaryLabels?: Record<string, TriText>;
  relatedArticleIds: string[];
  actionLabHref: string;
  actionLabLabel: TriText;
}

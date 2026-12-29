/**
 * Central Registry of Site Hubs, Interactive Labs, and Pillar Pages (VI / EN / ZH).
 *
 * Adding a new hub, lab, or pillar page in the future only requires adding one entry here
 * and running `npm run sync:data`. The Two-Layer Hybrid Internal Linking Engine will
 * automatically index its keywords, create cross-silo bridges from dictionary terms & methods,
 * and verify zero orphans in CI.
 */

export interface SiteHubNode {
  id: string;
  canonicalPath: string;
  labelVi: string;
  labelEn: string;
  labelZh: string;
  group: string;
  keywords: string[];
  /** Curated dictionary slugs that strongly map to this hub */
  curatedTermSlugs?: string[];
  /** Strategic phrases for Layer 1 contextual linking (VI / EN / ZH) */
  strategicPhrases?: {
    vi?: string[];
    en?: string[];
    zh?: string[];
  };
}

export const SITE_HUB_NODES: SiteHubNode[] = [
  {
    id: "hub-simulation-lab",
    canonicalPath: "/mo-phong",
    labelVi: "Phòng Lab Mô phỏng Định lượng (OLS, IV, DID, RDD, SEM)",
    labelEn: "Quantitative Simulation Lab (OLS, IV, DID, RDD, SEM)",
    labelZh: "定量仿真实验室 (OLS, IV, DID, RDD, SEM)",
    group: "simulation",
    keywords: [
      "simulation", "monte carlo", "ols", "endogeneity", "instrumental variable",
      "2sls", "difference-in-differences", "regression discontinuity", "rdd",
      "pls-sem", "cb-sem", "heteroskedasticity", "multicollinearity", "vif",
      "collider bias", "omitted variable bias", "p-hacking", "statistical power",
    ],
    strategicPhrases: {
      vi: ["phòng lab mô phỏng", "mô phỏng định lượng"],
      en: ["quantitative simulation lab", "interactive statistical simulation"],
      zh: ["定量仿真实验室", "统计仿真实验"],
    },
  },
  {
    id: "hub-power-calculator",
    canonicalPath: "/phuong-phap-nghien-cuu/tinh-co-mau",
    labelVi: "Máy tính Cỡ mẫu & Statistical Power (G*Power / PLS-SEM)",
    labelEn: "Sample Size & Statistical Power Calculator",
    labelZh: "样本量与统计功效计算器",
    group: "quantitative",
    keywords: [
      "power analysis", "sample size", "statistical power", "minimum detectable effect",
      "mde", "effect size", "cohen d", "inverse square root", "cochran formula",
      "events per variable", "epv", "design effect", "deff", "information power",
      "attrition bias", "post-hoc power", "type ii error",
    ],
    strategicPhrases: {
      vi: ["tính cỡ mẫu", "máy tính cỡ mẫu"],
      en: ["sample size calculator", "statistical power calculator"],
      zh: ["样本量计算器", "统计功效计算"],
    },
  },
  {
    id: "hub-dag-builder",
    canonicalPath: "/phuong-phap-nghien-cuu/so-do-dag",
    labelVi: "Trình dựng Sơ đồ Nhân quả DAG & Backdoor Audit",
    labelEn: "Causal DAG Builder & Backdoor Criterion Auditor",
    labelZh: "因果有向无环图 (DAG) 与后门准则审计工具",
    group: "causal",
    keywords: [
      "directed acyclic graph", "dag", "backdoor criterion", "front-door criterion",
      "confounder", "collider bias", "m-bias", "overcontrol bias", "bad controls",
      "d-separation", "causal inference", "pearl", "mediator",
    ],
    strategicPhrases: {
      vi: ["sơ đồ nhân quả dag", "vẽ sơ đồ dag"],
      en: ["causal dag builder", "backdoor criterion audit"],
      zh: ["因果图构建工具", "后门准则审计"],
    },
  },
  {
    id: "hub-csv-audit",
    canonicalPath: "/phuong-phap-nghien-cuu/kiem-toan-csv",
    labelVi: "Kiểm toán Dữ liệu Khảo sát CSV (Cronbach α, KMO, Straightlining)",
    labelEn: "Survey CSV Data Auditor (Cronbach α, KMO, Straightlining)",
    labelZh: "问卷 CSV 数据审计工具 (Cronbach α, KMO, 直线作答)",
    group: "quantitative",
    keywords: [
      "cronbach alpha", "kmo", "kaiser-meyer-olkin", "skewness", "kurtosis",
      "straightlining", "mahalanobis distance", "common method bias", "outlier",
      "missing data", "data screening", "bartlett test", "normality",
    ],
  },
  {
    id: "hub-test-selector",
    canonicalPath: "/phuong-phap-nghien-cuu/chon-kiem-dinh",
    labelVi: "Cây Quyết định Chọn Kiểm định Thống kê",
    labelEn: "Statistical Test Decision Tree",
    labelZh: "统计检验选择决策树",
    group: "quantitative",
    keywords: [
      "t-test", "welch", "anova", "mann-whitney", "kruskal-wallis", "chi-square",
      "wilcoxon", "ordinal logistic", "tobit", "cox proportional hazards",
      "non-parametric", "parametric test", "hypothesis testing",
    ],
  },
  {
    id: "hub-methods-studio",
    canonicalPath: "/phuong-phap-nghien-cuu/soan-phuong-phap",
    labelVi: "Studio Soạn Phương pháp & Response to Reviewers (R&R)",
    labelEn: "Methods Writer & Response to Reviewers (R&R) Studio",
    labelZh: "研究方法撰写与审稿回复 (R&R) 工作室",
    group: "methods",
    keywords: [
      "response to reviewers", "rebuttal", "peer review", "preregistration",
      "methodology section", "endogeneity", "common method bias", "desk reject",
      "robustness check", "sensitivity analysis",
    ],
  },
  {
    id: "hub-experiment-studio",
    canonicalPath: "/thi-nghiem",
    labelVi: "Studio Thiết kế Thực nghiệm Khoa học Xã hội (2×2, CONSORT, Floodlight)",
    labelEn: "Social Science Experimentation Studio (2×2, CONSORT, Floodlight)",
    labelZh: "社会科学实验设计工作室 (2×2, CONSORT, Floodlight)",
    group: "causal",
    keywords: [
      "experimental design", "true experiment", "factorial design", "between-subjects",
      "within-subjects", "latin square", "vignette", "evm", "manipulation check",
      "attention check", "experimenter demand", "consort", "attrition", "itt",
      "cace", "late", "floodlight", "johnson-neyman", "libby boxes", "irb",
      "deception", "debriefing", "incentive compatibility", "jars-quant",
    ],
    strategicPhrases: {
      vi: ["studio thiết kế thực nghiệm", "thực nghiệm khoa học xã hội"],
      en: ["experimentation studio", "social science experiment studio"],
      zh: ["实验设计工作室", "社会科学实验平台"],
    },
  },
  {
    id: "hub-research-lab",
    canonicalPath: "/research-lab",
    labelVi: "Research Lab — Tổng quan Hệ thống (PRISMA 2020, Boolean, Screening)",
    labelEn: "Research Lab — Systematic Review Workbench (PRISMA 2020, Boolean)",
    labelZh: "系统综述工作台 (PRISMA 2020, 布尔检索, 文献筛选)",
    group: "synthesis",
    keywords: [
      "systematic literature review", "slr", "prisma", "scoping review", "pcc",
      "pico", "peco", "cimo", "spider", "tccm", "ado", "finer", "boolean search",
      "press 2015", "seed paper", "snowballing", "grey literature", "deduplication",
      "active learning screening", "cohen kappa", "prospero", "osf", "spar-4-slr",
      "bibliometric", "vosviewer", "co-word", "bibliographic coupling",
    ],
  },
  {
    id: "hub-ai-research",
    canonicalPath: "/ai-nghien-cuu",
    labelVi: "AI trong Nghiên cứu Khoa học (Governance, LLM-as-a-Judge, Disclosure)",
    labelEn: "AI in Scientific Research (Governance, LLM-as-a-Judge, Disclosure)",
    labelZh: "科研人工智能应用指南 (AI 治理, LLM 评审, 披露声明)",
    group: "computational",
    keywords: [
      "large language model", "llm", "generative ai", "ai governance", "llm-as-a-judge",
      "human-in-the-loop", "rag", "retrieval-augmented generation", "prompt engineering",
      "structured output", "json schema", "few-shot", "zero-shot", "ai hallucination",
      "ai disclosure", "credit taxonomy", "zero data retention", "anonymization",
      "statcheck", "citation faithfulness", "burstiness", "silicon sampling",
    ],
  },
  {
    id: "hub-journal-search",
    canonicalPath: "/tap-chi",
    labelVi: "Tra cứu Tạp chí Khoa học (Scopus Q1–Q4, SSCI, ABDC, ABS, HĐGSNN)",
    labelEn: "Academic Journal Verification (Scopus Q1–Q4, SSCI, ABDC, ABS)",
    labelZh: "国际学术期刊核验检索 (Scopus Q1–Q4, SSCI, ABDC, ABS)",
    group: "publishing",
    keywords: [
      "scopus", "web of science", "ssci", "scie", "abdc", "abs", "ajg",
      "impact factor", "citescore", "sjr", "predatory journal", "discontinued",
      "peer review", "publication bias", "journal ranking",
    ],
  },
  {
    id: "hub-open-datasets",
    canonicalPath: "/data",
    labelVi: "Kho Dữ liệu Mở Nghiên cứu Kinh tế – Xã hội",
    labelEn: "Open Research Datasets Directory (Economics & Social Sciences)",
    labelZh: "开放科研数据集目录 (经管与社会科学)",
    group: "data",
    keywords: [
      "open data", "secondary data", "panel dataset", "world bank", "imf",
      "microdata", "survey dataset", "archival data", "reproducibility", "osf",
    ],
  },
  {
    id: "hub-research-academy",
    canonicalPath: "/hoc-vien",
    labelVi: "Học viện Nghiên cứu Khoa học (Khóa học, Sách kinh điển, Trắc nghiệm & Giải phẫu Q1)",
    labelEn: "Scientific Research Academy (Open Courses, Classic Books, Practice Quizzes & Q1 Anatomy)",
    labelZh: "科学研究院（研究方法课程、经典书库、题库实训与 Q1 论文解剖）",
    group: "academy",
    keywords: [
      "research proposal", "imrad", "research onion", "research gap", "jars-quant",
      "desk rejection", "academic writing", "doctoral training", "methodology course",
      "methodology textbook", "viva defense", "peer review", "theoretical framework",
      "conceptual framework", "falsificationism", "positivism", "critical realism",
    ],
    strategicPhrases: {
      vi: ["học viện nghiên cứu", "khóa học phương pháp nghiên cứu", "sách phương pháp nghiên cứu"],
      en: ["research methodology academy", "research methods courses", "q1 paper anatomy"],
      zh: ["科研方法学院", "研究方法课程", "顶刊论文解剖"],
    },
  },
];

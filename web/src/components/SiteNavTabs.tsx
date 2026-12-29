"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  BookMarked,
  BookOpen,
  Database,
  Compass,
  FlaskConical,
  Sparkles,
  ChevronDown,
  GitBranch,
  Wrench,
  Terminal,
  Scale,
  LayoutGrid,
  Calculator,
  FileSpreadsheet,
  Columns2,
  Target,
  SearchCode,
  Filter,
  PlayCircle,
  BarChart3,
  ShieldCheck,
  GitFork,
  FileText,
  TestTubeDiagonal,
  Shuffle,
  Trophy,
  GraduationCap,
  Award,
  Microscope,
  ClipboardCheck,
} from "lucide-react";
import {
  stripLocalePrefix,
  useLanguage,
  withLocalePrefix,
  type SupportedLanguage,
} from "@/lib/i18n";

interface SiteNavTabsProps {
  languageMode?: SupportedLanguage;
  className?: string;
}

interface SubMenuItem {
  id: string;
  href: string;
  labelVi: string;
  labelEn: string;
  labelZh: string;
  descVi: string;
  descEn: string;
  descZh: string;
  icon: typeof GitBranch;
}

export const MARKETING_LAB_SUBITEMS: SubMenuItem[] = [
  {
    id: "pcc",
    href: "/research-lab/frameworks",
    labelVi: "01. Frameworks Lab",
    labelEn: "01. Frameworks Lab",
    labelZh: "01. 研究框架",
    descVi: "Đa khung PCC, PICO, CIMO, SPIDER, TCCM & FINER",
    descEn: "PCC, PICO, CIMO, SPIDER, TCCM & FINER auditor",
    descZh: "PCC/PICO/CIMO/SPIDER/TCCM 框架与 FINER 评估",
    icon: Target,
  },
  {
    id: "boolean",
    href: "/research-lab/boolean",
    labelVi: "02. Boolean & Live",
    labelEn: "02. Boolean & Live",
    labelZh: "02. Boolean 检索",
    descVi: "Dịch 6 CSDL, AST Linter, Seed Recall & Snowballing",
    descEn: "6-DB translator, AST linter, Seed Recall & Snowball",
    descZh: "6 数据库语法转换、种子文献验证与引文追踪",
    icon: SearchCode,
  },
  {
    id: "database",
    href: "/research-lab/data-prisma",
    labelVi: "03. Data & PRISMA",
    labelEn: "03. Data & PRISMA",
    labelZh: "03. 数据与 PRISMA",
    descVi: "Khử trùng, Retraction Check & PRISMA 2020 SVG",
    descEn: "Deduplication, Retraction check & PRISMA 2020 SVG",
    descZh: "去重、撤稿核查与 PRISMA 2020 矢量流程图",
    icon: Database,
  },
  {
    id: "screening",
    href: "/research-lab/screening",
    labelVi: "04. Screening AI",
    labelEn: "04. Screening AI",
    labelZh: "04. AI 筛选",
    descVi: "Sàng lọc TF-IDF, lý do loại & Dual Cohen's Kappa",
    descEn: "TF-IDF active screening, reasons & Dual Cohen's κ",
    descZh: "TF-IDF 主动筛选、排除理由与双评审 Kappa",
    icon: Filter,
  },
  {
    id: "synthesis",
    href: "/research-lab/synthesis",
    labelVi: "05. Synthesis Lab",
    labelEn: "05. Synthesis Lab",
    labelZh: "05. 计量与合成",
    descVi: "Trắc lượng thư mục tức thì, /tap-chi & Ma trận TCCM",
    descEn: "Instant Bibliometrics, journal tiers & TCCM Matrix",
    descZh: "即时文献计量看板、期刊评级匹配与 TCCM 矩阵",
    icon: BarChart3,
  },
  {
    id: "protocol",
    href: "/research-lab/protocol",
    labelVi: "06. Protocol & MMAT",
    labelEn: "06. Protocol & MMAT",
    labelZh: "06. 质量与方案包",
    descVi: "Đánh giá MMAT, PRISMA 27 mục & Gói tái lập OSF",
    descEn: "MMAT quality appraisal, PRISMA 27 items & OSF pack",
    descZh: "MMAT 质量评估、PRISMA 27 项清单与 OSF 方案包",
    icon: ShieldCheck,
  },
];

export const AI_RESEARCH_SUBITEMS: SubMenuItem[] = [
  {
    id: "workflow",
    href: "/ai-nghien-cuu/hoach-dinh",
    labelVi: "Hoạch định AI",
    labelEn: "AI Planner",
    labelZh: "AI 科研规划",
    descVi: "Lộ trình 6 giai đoạn & tư vấn theo đề tài",
    descEn: "6-stage roadmap & tailored topic advice",
    descZh: "6 阶段研究路线与选题建议",
    icon: GitBranch,
  },
  {
    id: "tools",
    href: "/ai-nghien-cuu/cong-cu",
    labelVi: "Gợi ý Công cụ",
    labelEn: "Tool Finder",
    labelZh: "工具推荐",
    descVi: "Chọn combo AI & danh mục 16 công cụ",
    descEn: "Matched 3-tool stack & 16 audited tools",
    descZh: "AI 组合匹配与 16 款核验工具",
    icon: Wrench,
  },
  {
    id: "prompts",
    href: "/ai-nghien-cuu/prompt",
    labelVi: "Xưởng Prompt",
    labelEn: "Prompt Studio",
    labelZh: "Prompt 工坊",
    descVi: "Tự động điền & chạy thử 10 prompt Q1",
    descEn: "Auto-fill & test 10 Q1 prompt templates",
    descZh: "自动填充与测试 10 套 Q1 模板",
    icon: Terminal,
  },
  {
    id: "disclosure",
    href: "/ai-nghien-cuu/khai-bao",
    labelVi: "Tuân thủ & Khai báo",
    labelEn: "Compliance & Disclosure",
    labelZh: "合规与披露",
    descVi: "Kiểm tra rủi ro & tạo AI Disclosure APA",
    descEn: "Risk check & bilingual AI Disclosure builder",
    descZh: "风险核查与 APA 格式 AI 披露生成",
    icon: Scale,
  },
  {
    id: "guides",
    href: "/ai-nghien-cuu/cam-nang",
    labelVi: "Kiểm tra & Cẩm nang",
    labelEn: "Auditor & Guides",
    labelZh: "核查与指南",
    descVi: "Soi sáo ngữ AI, DOI & 4 cẩm nang sâu",
    descEn: "AI cliche/DOI auditor & 4 playbooks",
    descZh: "AI 套话与 DOI 审计及 4 本深度指南",
    icon: BookOpen,
  },
];

export const RESEARCH_METHODS_SUBITEMS: SubMenuItem[] = [
  {
    id: "directory",
    href: "/phuong-phap-nghien-cuu",
    labelVi: "01. Chẩn đoán & 32 PP",
    labelEn: "01. 32 Methods & AI",
    labelZh: "01. 32 种方法与 AI",
    descVi: "Chẩn đoán MCDA & 32 phương pháp Q1 kèm Trạm AI 4 tab",
    descEn: "MCDA diagnostic & 32 Q1 methods with 4-tab AI Studios",
    descZh: "MCDA 诊断与 32 种 Q1 方法（含 4 栏 AI 实验室）",
    icon: LayoutGrid,
  },
  {
    id: "power",
    href: "/phuong-phap-nghien-cuu/tinh-co-mau",
    labelVi: "02. Tính Cỡ mẫu",
    labelEn: "02. Sample Size",
    labelZh: "02. 样本量计算",
    descVi: "10 thiết kế Q1, cấu hình G*Power 3.1 & R/Python",
    descEn: "10 Q1 designs, G*Power 3.1 spec & R/Python",
    descZh: "10 类 Q1 设计、G*Power 3.1 配置与代码",
    icon: Calculator,
  },
  {
    id: "dag",
    href: "/phuong-phap-nghien-cuu/so-do-dag",
    labelVi: "03. Sơ đồ DAG",
    labelEn: "03. Causal DAG",
    labelZh: "03. 因果 DAG",
    descVi: "12 kịch bản DAG, kéo-thả, Monte Carlo & mã R/Python/Stata/TikZ",
    descEn: "12 DAG scenarios, drag-drop, Monte Carlo & 4-format code",
    descZh: "12 大因果场景、拖拽画布、蒙特卡洛偏误证明与四格式代码",
    icon: GitBranch,
  },
  {
    id: "csv",
    href: "/phuong-phap-nghien-cuu/kiem-toan-csv",
    labelVi: "04. Kiểm toán CSV",
    labelEn: "04. CSV Forensic",
    labelZh: "04. CSV 法医审计",
    descVi: "VIF thực, Harman CMB, làm sạch 1 chạm & xuất APA 7 cục bộ",
    descEn: "Local exact VIF, Harman CMB, 1-click cleaner & APA 7",
    descZh: "本地精确 VIF、Harman CMB、一键清洗与 APA 7 表格",
    icon: FileSpreadsheet,
  },
  {
    id: "compare",
    href: "/phuong-phap-nghien-cuu/so-sanh",
    labelVi: "05. So sánh",
    labelEn: "05. Compare (2–4)",
    labelZh: "05. 多方法对比",
    descVi: "Đối chiếu 2–4 phương pháp, Radar 6 chiều & thiết kế Hybrid",
    descEn: "Compare 2–4 methods, 6-axis Radar & Hybrid blueprint",
    descZh: "并排对比 2–4 种方法、六维雷达与复合研究蓝图",
    icon: Columns2,
  },
  {
    id: "decision-tree",
    href: "/phuong-phap-nghien-cuu/chon-kiem-dinh",
    labelVi: "06. Chọn Kiểm định",
    labelEn: "06. 21-Test Tree",
    labelZh: "06. 21 项检验决策",
    descVi: "Cây quyết định 21 phép kiểm định Q1, tùy biến code & APA 7",
    descEn: "21-test Q1 decision tree, live variable code & APA 7",
    descZh: "21 项 Q1 统计与因果检验决策树、自定义代码与 APA 7",
    icon: GitFork,
  },
  {
    id: "methods-studio",
    href: "/phuong-phap-nghien-cuu/soan-phuong-phap",
    labelVi: "07. Studio R2",
    labelEn: "07. R2 Studio",
    labelZh: "07. 撰稿与 R2 答辩",
    descVi: "Soạn mục Methodology chuẩn Q1 & mô phỏng phản biện Reviewer 2",
    descEn: "Q1 Methodology drafter & Reviewer-2 defense simulator",
    descZh: "Q1 方法论章节撰写与 2 号审稿人模拟答辩",
    icon: FileText,
  },
];

export const RESOURCES_SUBITEMS: SubMenuItem[] = [
  {
    id: "journals",
    href: "/tap-chi",
    labelVi: "Thẩm định Tạp chí",
    labelEn: "Journal Verifier",
    labelZh: "期刊完整性核验",
    descVi: "31.700+ Scopus SJR, WoS, ABDC, HĐGSNN & cảnh báo loại bỏ",
    descEn: "31,700+ Scopus SJR, WoS, ABDC, HDGSNN & delisted alerts",
    descZh: "31,700+ Scopus SJR、WoS、ABDC 排名与剔除预警",
    icon: BookOpen,
  },
  {
    id: "datasets",
    href: "/data",
    labelVi: "Kho Dữ liệu Mở",
    labelEn: "Open Datasets",
    labelZh: "开放研究数据集",
    descVi: "1.000+ bộ dữ liệu thực nghiệm Kinh tế, Quản trị & VN/ASEAN",
    descEn: "1,000+ empirical datasets for Economics, Business & ASEAN",
    descZh: "1,000+ 经济、管理、社科与东盟公开实证数据集",
    icon: Database,
  },
  {
    id: "hall-of-fame",
    href: "/hall-of-fame",
    labelVi: "Bảng Vinh danh Học giả",
    labelEn: "Scholarly Hall of Fame",
    labelZh: "学者荣誉榜",
    descVi: "Ghi nhận giảng viên, chuyên gia & cộng đồng đóng góp học thuật",
    descEn: "Recognizing peer reviewers and academic contributors",
    descZh: "表彰参与词库与方法论建设的审稿专家与学者",
    icon: Trophy,
  },
];

export const EXPERIMENT_LAB_SUBITEMS: SubMenuItem[] = [
  {
    id: "causal-arc",
    href: "/thi-nghiem/khung-nhan-qua",
    labelVi: "01. Khung Nhân quả & Libby",
    labelEn: "01. Causal & Libby Arc",
    labelZh: "01. 因果与 Libby 框架",
    descVi: "Sơ đồ 5 liên kết Libby Boxes & gói 4 Studies chuẩn Q1",
    descEn: "5-link Libby Boxes blueprint & 4-study Q1 package",
    descZh: "Libby 五链路效度框图与四实验组合蓝图",
    icon: Target,
  },
  {
    id: "design-matrix",
    href: "/thi-nghiem/ma-tran-thiet-ke",
    labelVi: "02. Ma trận & Cỡ mẫu 16x",
    labelEn: "02. Matrix & 16x Power",
    labelZh: "02. 因子矩阵与 16 倍样本",
    descVi: "Between vs Within, quy tắc tương tác 16x & AsPredicted",
    descEn: "Between vs Within, 16x interaction power & AsPredicted",
    descZh: "组间与组内对比、16 倍交互样本与预注册",
    icon: Calculator,
  },
  {
    id: "stimulus-irb",
    href: "/thi-nghiem/kich-thich-irb",
    labelVi: "03. Stimulus, Đóng vai & IRB",
    labelEn: "03. Stimulus, Role-Play & IRB",
    labelZh: "03. 刺激材料、盲测与伦理",
    descVi: "Đóng vai đáp viên mù, soi Ceteris Paribus & No-Deception",
    descEn: "Blind participant sandbox, Ceteris Paribus & IRB rules",
    descZh: "受试者盲测沙盒、刺激逐词控制与伦理核查",
    icon: Shuffle,
  },
  {
    id: "fielding-consort",
    href: "/thi-nghiem/thu-thap-consort",
    labelVi: "04. Hao hụt & CONSORT-SPI",
    labelEn: "04. Attrition & CONSORT-SPI",
    labelZh: "04. 样本流失与 CONSORT",
    descVi: "Bẫy Differential Attrition, ITT vs LATE & CONSORT SVG",
    descEn: "Differential attrition trap, ITT vs LATE & CONSORT SVG",
    descZh: "差异化流失模拟、ITT 估计与 CONSORT 矢量图",
    icon: Filter,
  },
  {
    id: "interaction-code",
    href: "/thi-nghiem/phan-tich-tuong-tac",
    labelVi: "05. Đồ thị 2x2, JN & Code",
    labelEn: "05. 2x2 Plot, JN & Code",
    labelZh: "05. 交互图、泛光灯与代码",
    descVi: "Simple Slopes 2x2, miền Floodlight JN & R/SPSS/Stata/Py",
    descEn: "2x2 simple slopes, Johnson-Neyman Floodlight & 4-lang code",
    descZh: "2x2 简单斜率、Johnson-Neyman 泛光灯与四语言代码",
    icon: BarChart3,
  },
  {
    id: "manuscript-q1",
    href: "/thi-nghiem/dong-goi-q1",
    labelVi: "06. JARS-Quant, Tạp chí & R2",
    labelEn: "06. JARS-Quant, Journals & R2",
    labelZh: "06. 论文撰稿、选刊与答辩",
    descVi: "Bản thảo JARS-Quant, khớp tạp chí /tap-chi & phòng vệ R2",
    descEn: "JARS-Quant prose, Q1 journal matcher & Reviewer-2 defense",
    descZh: "JARS-Quant 初稿生成、顶刊匹配与审稿答辩",
    icon: ShieldCheck,
  },
];

export const ACADEMY_SUBITEMS: SubMenuItem[] = [
  {
    id: "roadmap",
    href: "/hoc-vien/lo-trinh",
    labelVi: "01. Lộ trình Học tập",
    labelEn: "01. Learning Paths",
    labelZh: "01. 学习路线",
    descVi: "Chẩn đoán 30s & 4 lộ trình Đại học -> Thạc sĩ -> Tiến sĩ -> Q1",
    descEn: "30s diagnostic & 4 tracks from Undergrad to PhD & Scopus Q1",
    descZh: "30 秒能力测评与本硕博至 Q1 发表四阶进阶路线",
    icon: Compass,
  },
  {
    id: "courses",
    href: "/hoc-vien/khoa-hoc",
    labelVi: "02. Khóa học Phương pháp",
    labelEn: "02. Open Courses",
    labelZh: "02. 方法课程",
    descVi: "6 khóa tự học 24 bài giảng (lưu tiến độ) & 8 MOOC MIT/Stanford",
    descEn: "6 interactive courses (24 lessons) & 8 MIT/Stanford/Harvard MOOCs",
    descZh: "6 门交互课程（24 讲进度追踪）与 8 门名校免费公开课",
    icon: GraduationCap,
  },
  {
    id: "books",
    href: "/hoc-vien/sach",
    labelVi: "03. Sách Phương pháp",
    labelEn: "03. Classic Books",
    labelZh: "03. 经典书库",
    descVi: "16 giáo trình kinh điển & Open-Access kèm APA 7th / BibTeX",
    descEn: "16 canonical textbooks & Open-Access books with APA / BibTeX",
    descZh: "16 部经典教材与免费开放获取专著（附一键 APA/BibTeX）",
    icon: BookOpen,
  },
  {
    id: "practice",
    href: "/hoc-vien/luyen-tap",
    labelVi: "04. Luyện tập Câu hỏi",
    labelEn: "04. Practice & Quiz",
    labelZh: "04. 题库实训",
    descVi: "20 câu trắc nghiệm Q1, 8 hồ sơ bắt lỗi Reviewer 2 & 16 Flashcards",
    descEn: "20 Q1 MCQs, 8 Reviewer-2 flaw cases & 16 benchmark flashcards",
    descZh: "20 道诊断单选、8 个审稿人挑错案例与 16 张阈值闪卡",
    icon: Award,
  },
  {
    id: "articles",
    href: "/hoc-vien/bai-viet",
    labelVi: "05. Bài viết Học thuật",
    labelEn: "05. Scholarly Articles",
    labelZh: "05. 学术专栏",
    descVi: "8 chuyên khảo toàn văn: Gap, Trung gian/Điều tiết, SEM, Nội sinh & R&R",
    descEn: "8 full-text essays: Gaps, Mediation, SEM, Endogeneity, CMB & R&R",
    descZh: "8 篇方法深度长文：研究空白、中介调节、SEM、内生性与 R&R",
    icon: FileText,
  },
  {
    id: "anatomy",
    href: "/hoc-vien/giai-phau-q1",
    labelVi: "06. Giải phẫu Bài Q1",
    labelEn: "06. Q1 Paper Anatomy",
    labelZh: "06. 顶刊论文解剖",
    descVi: "X-Ray 6 mục IMRaD trên 4 khuôn mẫu bài Q1 & cảnh báo Desk-Reject",
    descEn: "X-Ray 6 IMRaD sections across 4 Q1 genres & desk-reject alerts",
    descZh: "逐段解剖 4 类 Q1 顶刊论文 IMRaD 结构与直接拒稿红线",
    icon: Microscope,
  },
  {
    id: "templates",
    href: "/hoc-vien/mau-bieu",
    labelVi: "07. Mẫu biểu & Bảo vệ",
    labelEn: "07. Templates & Viva",
    labelZh: "07. 模板与答辩",
    descVi: "5 mẫu Đề cương/IMRaD/R&R, Rubric 12 mục & 10 câu hỏi Hội đồng",
    descEn: "5 Markdown templates, 12-item readiness rubric & 10 Viva Q&As",
    descZh: "5 套科研模板下载、12 项投稿自查量表与 10 道答辩问答",
    icon: ClipboardCheck,
  },
];

type DropdownMenuId =
  | "academy"
  | "resources"
  | "marketing-lab"
  | "ai-research"
  | "research-methods"
  | "experiment-lab";

interface DropdownConfig {
  parentHref: string;
  headerVi: string;
  headerEn: string;
  headerZh: string;
  alignRight?: boolean;
  items: SubMenuItem[];
  headerColor: string;
  subActiveClass: string;
  subIconActive: string;
  subIconIdle: string;
  mobileActiveBtn: string;
  mobileSubActive: string;
}

const DROPDOWN_CONFIGS: Record<DropdownMenuId, DropdownConfig> = {
  academy: {
    parentHref: "/hoc-vien",
    headerVi: "Học viện Nghiên cứu Khoa học (7 Phân hệ)",
    headerEn: "Scientific Research Academy (7 Modules)",
    headerZh: "科学研究方法学院（7 大实训模块）",
    items: ACADEMY_SUBITEMS,
    headerColor: "text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/50",
    subActiveClass: "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200 ring-1 ring-emerald-200 dark:ring-emerald-800",
    subIconActive: "bg-emerald-600 text-white",
    subIconIdle: "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400",
    mobileActiveBtn: "bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800",
    mobileSubActive: "bg-emerald-600 text-white",
  },
  resources: {
    parentHref: "/tap-chi",
    headerVi: "Tài nguyên & Thẩm định Học thuật",
    headerEn: "Scholarly Resources & Verification",
    headerZh: "学术资源与期刊核验",
    items: RESOURCES_SUBITEMS,
    headerColor: "text-indigo-700 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/50",
    subActiveClass: "bg-indigo-50 dark:bg-indigo-950/60 text-indigo-800 dark:text-indigo-200 ring-1 ring-indigo-200 dark:ring-indigo-800",
    subIconActive: "bg-indigo-600 text-white",
    subIconIdle: "bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400",
    mobileActiveBtn: "bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800",
    mobileSubActive: "bg-indigo-600 text-white",
  },
  "marketing-lab": {
    parentHref: "/research-lab",
    headerVi: "Research Lab — Xưởng Nghiên cứu 6 Bước",
    headerEn: "Research Lab (6-Step Q1 Workbench)",
    headerZh: "科研实训实验室（6 步全流程）",
    items: MARKETING_LAB_SUBITEMS,
    headerColor: "text-purple-700 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-950/50",
    subActiveClass: "bg-purple-50 dark:bg-purple-950/60 text-purple-800 dark:text-purple-200 ring-1 ring-purple-200 dark:ring-purple-800",
    subIconActive: "bg-purple-600 text-white",
    subIconIdle: "bg-purple-50 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400",
    mobileActiveBtn: "bg-purple-50 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800",
    mobileSubActive: "bg-purple-600 text-white",
  },
  "ai-research": {
    parentHref: "/ai-nghien-cuu",
    headerVi: "AI trong Nghiên cứu Khoa học",
    headerEn: "AI in Scientific Research",
    headerZh: "AI 赋能科学研究",
    alignRight: true,
    items: AI_RESEARCH_SUBITEMS,
    headerColor: "text-cyan-700 dark:text-cyan-400 hover:bg-cyan-50 dark:hover:bg-cyan-950/50",
    subActiveClass: "bg-cyan-50 dark:bg-cyan-950/60 text-cyan-800 dark:text-cyan-200 ring-1 ring-cyan-200 dark:ring-cyan-800",
    subIconActive: "bg-cyan-600 text-white",
    subIconIdle: "bg-cyan-50 dark:bg-cyan-950/50 text-cyan-600 dark:text-cyan-400",
    mobileActiveBtn: "bg-cyan-50 dark:bg-cyan-950/70 text-cyan-700 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-800",
    mobileSubActive: "bg-cyan-600 text-white",
  },
  "research-methods": {
    parentHref: "/phuong-phap-nghien-cuu",
    headerVi: "Phòng Lab Phương pháp Nghiên cứu",
    headerEn: "Research Methodology Lab",
    headerZh: "科研方法实验室",
    alignRight: true,
    items: RESEARCH_METHODS_SUBITEMS,
    headerColor: "text-amber-700 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/50",
    subActiveClass: "bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-200 ring-1 ring-amber-200 dark:ring-amber-800",
    subIconActive: "bg-amber-600 text-white",
    subIconIdle: "bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400",
    mobileActiveBtn: "bg-amber-50 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800",
    mobileSubActive: "bg-amber-600 text-white",
  },
  "experiment-lab": {
    parentHref: "/thi-nghiem",
    headerVi: "Phòng Thí nghiệm KHXH (6 Trạm & Đóng vai)",
    headerEn: "Social Science Experiments (6-Station Studio)",
    headerZh: "社会科学实验研究实战台（6 站全流程）",
    alignRight: true,
    items: EXPERIMENT_LAB_SUBITEMS,
    headerColor: "text-teal-700 dark:text-teal-400 hover:bg-teal-50 dark:hover:bg-teal-950/50",
    subActiveClass: "bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-200 ring-1 ring-teal-200 dark:ring-teal-800",
    subIconActive: "bg-teal-600 text-white",
    subIconIdle: "bg-teal-50 dark:bg-teal-950/50 text-teal-600 dark:text-teal-400",
    mobileActiveBtn: "bg-teal-50 dark:bg-teal-950/70 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800",
    mobileSubActive: "bg-teal-600 text-white",
  },
};

function isDropdownId(id: string): id is DropdownMenuId {
  return (
    id === "academy" ||
    id === "resources" ||
    id === "marketing-lab" ||
    id === "ai-research" ||
    id === "research-methods" ||
    id === "experiment-lab"
  );
}

const NAV_ITEMS = [
  {
    id: "dictionary",
    href: "/tra-cuu-tu-dien",
    labelVi: "Từ điển",
    labelEn: "Lexicon",
    labelZh: "词典",
    icon: BookMarked,
    match: (p: string) => p.startsWith("/tra-cuu-tu-dien"),
    activeColor:
      "bg-white dark:bg-slate-800 text-blue-700 dark:text-blue-300 shadow-xs ring-1 ring-slate-200/80 dark:ring-slate-700",
    iconColor: "text-blue-600 dark:text-blue-400",
  },
  {
    id: "academy",
    href: "/hoc-vien",
    labelVi: "Học viện",
    labelEn: "Academy",
    labelZh: "科研学院",
    icon: GraduationCap,
    match: (p: string) => p.startsWith("/hoc-vien"),
    activeColor:
      "bg-white dark:bg-slate-800 text-emerald-700 dark:text-emerald-300 shadow-xs ring-1 ring-slate-200/80 dark:ring-slate-700",
    iconColor: "text-emerald-600 dark:text-emerald-400",
  },
  {
    id: "resources",
    href: "/tap-chi",
    labelVi: "Tài nguyên",
    labelEn: "Resources",
    labelZh: "学术资源",
    icon: BookOpen,
    match: (p: string) =>
      p.startsWith("/tap-chi") ||
      p.startsWith("/journals") ||
      p.startsWith("/tra-cuu-tap-chi") ||
      p.startsWith("/data") ||
      p.startsWith("/hall-of-fame"),
    activeColor:
      "bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 shadow-xs ring-1 ring-slate-200/80 dark:ring-slate-700",
    iconColor: "text-indigo-600 dark:text-indigo-400",
  },
  {
    id: "research-methods",
    href: "/phuong-phap-nghien-cuu",
    labelVi: "Phương pháp",
    labelEn: "Methods",
    labelZh: "研究方法",
    icon: Compass,
    match: (p: string) =>
      p.startsWith("/phuong-phap-nghien-cuu") ||
      p.startsWith("/research-methods"),
    activeColor:
      "bg-white dark:bg-slate-800 text-amber-700 dark:text-amber-300 shadow-xs ring-1 ring-slate-200/80 dark:ring-slate-700",
    iconColor: "text-amber-600 dark:text-amber-400",
  },
  {
    id: "marketing-lab",
    href: "/research-lab",
    labelVi: "Research Lab",
    labelEn: "Research Lab",
    labelZh: "科研实验",
    icon: FlaskConical,
    match: (p: string) =>
      p.startsWith("/research-lab") ||
      p.startsWith("/marketing-lab") ||
      p.startsWith("/database-lab"),
    activeColor:
      "bg-white dark:bg-slate-800 text-purple-700 dark:text-purple-300 shadow-xs ring-1 ring-slate-200/80 dark:ring-slate-700",
    iconColor: "text-purple-600 dark:text-purple-400",
  },
  {
    id: "experiment-lab",
    href: "/thi-nghiem",
    labelVi: "Thí nghiệm",
    labelEn: "Experiments",
    labelZh: "社会实验",
    icon: TestTubeDiagonal,
    match: (p: string) => p.startsWith("/thi-nghiem"),
    activeColor:
      "bg-white dark:bg-slate-800 text-teal-700 dark:text-teal-300 shadow-xs ring-1 ring-slate-200/80 dark:ring-slate-700",
    iconColor: "text-teal-600 dark:text-teal-400",
  },
  {
    id: "simulation",
    href: "/mo-phong",
    labelVi: "Mô phỏng",
    labelEn: "Simulator",
    labelZh: "科研模拟",
    icon: PlayCircle,
    match: (p: string) => p.startsWith("/mo-phong"),
    activeColor:
      "bg-white dark:bg-slate-800 text-rose-700 dark:text-rose-300 shadow-xs ring-1 ring-slate-200/80 dark:ring-slate-700",
    iconColor: "text-rose-600 dark:text-rose-400",
  },
  {
    id: "ai-research",
    href: "/ai-nghien-cuu",
    labelVi: "AI Nghiên cứu",
    labelEn: "AI Research",
    labelZh: "AI 科研",
    icon: Sparkles,
    match: (p: string) =>
      p.startsWith("/ai-nghien-cuu") || p.startsWith("/ai-research"),
    activeColor:
      "bg-white dark:bg-slate-800 text-cyan-700 dark:text-cyan-300 shadow-xs ring-1 ring-slate-200/80 dark:ring-slate-700",
    iconColor: "text-cyan-600 dark:text-cyan-400",
  },
];

function pickLabel(
  lang: SupportedLanguage,
  vi: string,
  en: string,
  zh: string,
): string {
  if (lang === "zh") return zh;
  if (lang === "en") return en;
  return vi;
}

export default function SiteNavTabs({
  languageMode,
  className = "",
}: SiteNavTabsProps) {
  const rawPathname = usePathname() || "/";
  const pathname = stripLocalePrefix(rawPathname);
  const ctx = useLanguage();
  const activeLang: SupportedLanguage = languageMode ?? ctx.lang;
  const hrefFor = (href: string) => withLocalePrefix(href, activeLang);

  const [openMenu, setOpenMenu] = useState<DropdownMenuId | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setOpenMenu(null);
  }, [rawPathname]);

  useEffect(() => {
    const onOutsideClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("mousedown", onOutsideClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onOutsideClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const handleMouseEnter = (id: DropdownMenuId) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenMenu(id);
  };

  const handleMouseLeave = () => {
    closeTimerRef.current = setTimeout(() => {
      setOpenMenu(null);
    }, 150);
  };

  return (
    <nav
      ref={navRef}
      aria-label={pickLabel(activeLang, "Điều hướng chính", "Primary navigation", "主导航")}
      className={`hidden xl:flex items-center gap-0.5 p-1 rounded-xl bg-slate-100/90 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 shrink-0 ${className}`}
    >
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive = item.match(pathname);

        if (isDropdownId(item.id)) {
          const menuId = item.id;
          const cfg = DROPDOWN_CONFIGS[menuId];
          const isOpen = openMenu === menuId;

          return (
            <div
              key={item.id}
              className="relative"
              onMouseEnter={() => handleMouseEnter(menuId)}
              onMouseLeave={handleMouseLeave}
            >
              <div
                className={`rounded-lg text-[11px] 2xl:text-xs font-semibold transition-all duration-150 flex items-center whitespace-nowrap ${
                  isActive
                    ? item.activeColor
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/60 dark:hover:bg-slate-800/60"
                }`}
              >
                <Link
                  href={hrefFor(cfg.parentHref)}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setOpenMenu(null)}
                  className="pl-1.5 2xl:pl-2 pr-0.5 py-1.5 flex items-center gap-1 2xl:gap-1.5"
                >
                  <Icon
                    size={13}
                    className={`shrink-0 ${
                      isActive
                        ? item.iconColor
                        : "text-slate-400 dark:text-slate-500"
                    }`}
                  />
                  <span>{pickLabel(activeLang, item.labelVi, item.labelEn, item.labelZh)}</span>
                </Link>
                <button
                  type="button"
                  aria-haspopup="menu"
                  aria-expanded={isOpen}
                  aria-label={pickLabel(
                    activeLang,
                    `Mở menu con ${item.labelVi}`,
                    `Toggle ${item.labelEn} submenu`,
                    `展开 ${item.labelZh} 子菜单`,
                  )}
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpenMenu((prev) => (prev === menuId ? null : menuId));
                  }}
                  className="pr-1 2xl:pr-1.5 pl-0.5 py-1.5 flex items-center cursor-pointer"
                >
                  <ChevronDown
                    size={12}
                    className={`shrink-0 transition-transform duration-150 ${
                      isOpen ? "rotate-180" : ""
                    } ${
                      isActive
                        ? item.iconColor
                        : "text-slate-400 dark:text-slate-500"
                    }`}
                  />
                </button>
              </div>

              {isOpen && (
                <div
                  className={`absolute ${cfg.alignRight ? "right-0" : "left-0"} top-full pt-2 z-50`}
                >
                  <div
                    role="menu"
                    aria-label={pickLabel(activeLang, cfg.headerVi, cfg.headerEn, cfg.headerZh)}
                    className="w-76 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-900/10 dark:shadow-black/40 p-2 space-y-1"
                  >
                    <Link
                      href={hrefFor(cfg.parentHref)}
                      role="menuitem"
                      onClick={() => setOpenMenu(null)}
                      className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[10px] font-mono uppercase tracking-widest font-bold transition ${cfg.headerColor}`}
                    >
                      <span>
                        {pickLabel(activeLang, cfg.headerVi, cfg.headerEn, cfg.headerZh)}
                      </span>
                      <span>→</span>
                    </Link>
                    {cfg.items.map((sub) => {
                      const SubIcon = sub.icon;
                      const subActive = pathname === sub.href;
                      return (
                        <Link
                          key={sub.id}
                          href={hrefFor(sub.href)}
                          role="menuitem"
                          onClick={() => setOpenMenu(null)}
                          className={`flex items-start gap-2.5 px-2.5 py-2 rounded-xl transition ${
                            subActive
                              ? cfg.subActiveClass
                              : "text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/80"
                          }`}
                        >
                          <div
                            className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                              subActive ? cfg.subIconActive : cfg.subIconIdle
                            }`}
                          >
                            <SubIcon size={14} />
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-bold leading-tight">
                              {pickLabel(activeLang, sub.labelVi, sub.labelEn, sub.labelZh)}
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug mt-0.5">
                              {pickLabel(activeLang, sub.descVi, sub.descEn, sub.descZh)}
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        }

        return (
          <Link
            key={item.id}
            href={hrefFor(item.href)}
            aria-current={isActive ? "page" : undefined}
            title={pickLabel(activeLang, item.labelVi, item.labelEn, item.labelZh)}
            className={`px-1.5 2xl:px-2 py-1.5 rounded-lg text-[11px] 2xl:text-xs font-semibold transition-all duration-150 flex items-center gap-1 2xl:gap-1.5 whitespace-nowrap ${
              isActive
                ? item.activeColor
                : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/60 dark:hover:bg-slate-800/60"
            }`}
          >
            <Icon
              size={13}
              className={`shrink-0 ${
                isActive
                  ? item.iconColor
                  : "text-slate-400 dark:text-slate-500"
              }`}
            />
            <span className={item.id === "home" ? "hidden 2xl:inline" : ""}>
              {pickLabel(activeLang, item.labelVi, item.labelEn, item.labelZh)}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}

export function MobileSiteNavBar({
  languageMode,
}: {
  languageMode?: SupportedLanguage;
}) {
  const rawPathname = usePathname() || "/";
  const pathname = stripLocalePrefix(rawPathname);
  const ctx = useLanguage();
  const activeLang: SupportedLanguage = languageMode ?? ctx.lang;
  const hrefFor = (href: string) => withLocalePrefix(href, activeLang);

  const [mobileMenu, setMobileMenu] = useState<DropdownMenuId | null>(null);

  useEffect(() => {
    setMobileMenu(null);
  }, [rawPathname]);

  const activeMobileCfg = mobileMenu ? DROPDOWN_CONFIGS[mobileMenu] : null;

  return (
    <div className="no-print xl:hidden border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#070B14]/95 backdrop-blur">
      <nav
        aria-label={pickLabel(activeLang, "Điều hướng di động", "Mobile navigation", "移动端导航")}
        className="px-3 py-1.5 flex items-center gap-1.5 overflow-x-auto"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = item.match(pathname);

          if (isDropdownId(item.id)) {
            const menuId = item.id;
            const cfg = DROPDOWN_CONFIGS[menuId];
            const isOpen = mobileMenu === menuId;

            return (
              <div
                key={item.id}
                className={`rounded-lg text-xs font-semibold transition flex items-center whitespace-nowrap shrink-0 ${
                  isActive || isOpen
                    ? cfg.mobileActiveBtn
                    : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-transparent"
                }`}
              >
                <Link
                  href={hrefFor(cfg.parentHref)}
                  onClick={() => setMobileMenu(null)}
                  className="pl-2.5 pr-1 py-1 flex items-center gap-1"
                >
                  <Icon
                    size={13}
                    className={`shrink-0 ${
                      isActive || isOpen
                        ? item.iconColor
                        : "text-slate-400 dark:text-slate-500"
                    }`}
                  />
                  <span>{pickLabel(activeLang, item.labelVi, item.labelEn, item.labelZh)}</span>
                </Link>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-label={pickLabel(
                    activeLang,
                    `Mở menu con ${item.labelVi}`,
                    `Toggle ${item.labelEn} submenu`,
                    `展开 ${item.labelZh} 子菜单`,
                  )}
                  onClick={() => setMobileMenu((prev) => (prev === menuId ? null : menuId))}
                  className="pr-2 pl-0.5 py-1 flex items-center cursor-pointer"
                >
                  <ChevronDown
                    size={12}
                    className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
              </div>
            );
          }

          return (
            <Link
              key={item.id}
              href={hrefFor(item.href)}
              aria-current={isActive ? "page" : undefined}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                isActive
                  ? "bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-transparent"
              }`}
            >
              <Icon
                size={13}
                className={`shrink-0 ${
                  isActive
                    ? item.iconColor
                    : "text-slate-400 dark:text-slate-500"
                }`}
              />
              <span>{pickLabel(activeLang, item.labelVi, item.labelEn, item.labelZh)}</span>
            </Link>
          );
        })}
      </nav>

      {activeMobileCfg && (
        <div className="px-3 pb-2.5 pt-1 border-t border-slate-100 dark:border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 gap-1.5 bg-slate-50/70 dark:bg-slate-950/60">
          {activeMobileCfg.items.map((sub) => {
            const SubIcon = sub.icon;
            const subActive = pathname === sub.href;
            return (
              <Link
                key={sub.id}
                href={hrefFor(sub.href)}
                onClick={() => setMobileMenu(null)}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition ${
                  subActive
                    ? activeMobileCfg.mobileSubActive
                    : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800"
                }`}
              >
                <SubIcon size={14} className="shrink-0" />
                <span>{pickLabel(activeLang, sub.labelVi, sub.labelEn, sub.labelZh)}</span>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

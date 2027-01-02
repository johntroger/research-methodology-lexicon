"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { initDocumentTheme, applyDocumentTheme } from "@/lib/theme-helper";
import BuyMeCoffeeButton from "@/components/BuyMeCoffeeButton";
import CcByLicenseNotice from "@/components/CcByLicenseNotice";
import SiteHeader from "@/components/SiteHeader";
import { useLanguage, type SupportedLanguage } from "@/lib/i18n";
import {
  BookOpen,
  Search,
  ShieldCheck,
  Layers,
  AlertTriangle,
  Quote,
  Globe,
  ArrowRight,
  CheckCircle2,
  Copy,
  Check,
  Compass,
  Trophy,
  Scale,
  Database,
  FlaskConical,
  BookMarked,
  Sparkles,
  FileCode2,
  ExternalLink,
  GraduationCap,
  Wrench,
  ClipboardCheck,
  Sprout,
  Languages,
  TestTubeDiagonal,
} from "lucide-react";

interface SpecimenTerm {
  id: string;
  term: string;
  vietnamese: string;
  chinese: string;
  categoryVi: string;
  categoryEn: string;
  categoryZh: string;
  formula: string;
  definitionVi: string;
  definitionEn: string;
  definitionZh: string;
  benchmarkVi: string;
  benchmarkEn: string;
  benchmarkZh: string;
  pitfallVi: string;
  pitfallEn: string;
  pitfallZh: string;
  debateVi: string;
  debateEn: string;
  debateZh: string;
  seminalCitation: string;
  apaReference: string;
  bibtex: string;
}

const SPECIMEN_TERMS: SpecimenTerm[] = [
  {
    id: "endogeneity",
    term: "Endogeneity",
    vietnamese: "Tính nội sinh (Biến giải thích nội sinh)",
    chinese: "内生性（解释变量内生性）",
    categoryVi: "Kinh tế lượng & Suy luận Nhân quả",
    categoryEn: "Econometrics & Causal Inference",
    categoryZh: "计量经济学与因果推断",
    formula: "Cov(X, u) ≠ 0  ⇒  E(β̂_OLS) ≠ β",
    definitionVi:
      "Vi phạm nghiêm trọng giả định Gauss–Markov xảy ra khi biến giải thích X có tương quan với sai số ngẫu nhiên u trong mô hình hồi quy (do bỏ sót biến quan trọng, đồng thời nhân quả hai chiều, hoặc sai số đo lường), làm ước lượng OLS bị chệch và không nhất quán.",
    definitionEn:
      "A foundational econometric violation occurring when an explanatory variable X is correlated with the structural error term u (due to omitted variables, simultaneity, or measurement error), rendering OLS estimates biased and inconsistent.",
    definitionZh:
      "一种违反 Gauss–Markov 假设的核心计量经济学问题：当解释变量 X 与回归误差项 u 存在相关（通常源于遗漏变量、双向因果或测量误差）时，OLS 估计量将出现偏误且不一致。",
    benchmarkVi:
      "Kiểm định Durbin–Wu–Hausman (p < 0.05 khẳng định có nội sinh). Biến công cụ (IV / 2SLS) phải thỏa mãn đồng thời điều kiện Độ mạnh công cụ (First-stage F > 10 theo Stock & Yogo, 2005 hoặc kiểm định tF F ≥ 104.7 theo Lee et al., 2022) và Ràng buộc loại trừ (Hansen J p > 0.05).",
    benchmarkEn:
      "Diagnosed via Durbin–Wu–Hausman test (p < 0.05). Instrumental variables (2SLS) must satisfy Relevance (first-stage F > 10 per Stock & Yogo, 2005, or tF critical value F ≥ 104.7 per Lee et al., 2022) and the Exclusion Restriction (Hansen J test p > 0.05).",
    benchmarkZh:
      "通过 Durbin–Wu–Hausman 检验诊断（p < 0.05）。工具变量（IV / 2SLS）须同时满足相关性（第一阶段 F > 10，Stock & Yogo, 2005；或 tF 临界值 F ≥ 104.7，Lee et al., 2022）与排他性约束（Hansen J 检验 p > 0.05）。",
    pitfallVi:
      "Sử dụng biến công cụ yếu (Weak instruments) làm sai số chuẩn bị thổi phồng và độ chệch hữu hạn mẫu còn tệ hơn OLS; hoặc ngộ nhận mô hình Fixed Effects khử được cả nội sinh biến thiên theo thời gian.",
    pitfallEn:
      "Employing weak instruments that bias finite-sample estimates toward OLS and distort inference, or assuming panel fixed effects eliminate time-varying omitted variable bias and simultaneity.",
    pitfallZh:
      "使用弱工具变量会导致有限样本偏误向 OLS 靠近并扭曲统计推断；或误以为面板固定效应（Fixed Effects）能够消除随时间变化的遗漏变量偏误和双向因果。",
    debateVi:
      "Cuộc cách mạng độ tin cậy (Credibility Revolution - Angrist & Pischke, 2010) yêu cầu mọi nghiên cứu dữ liệu quan sát phải chỉ rõ chiến lược định danh nhân quả (IV, DID, RDD, SCM) thay vì chỉ chạy hồi quy điều chỉnh biến kiểm soát.",
    debateEn:
      "The Credibility Revolution (Angrist & Pischke, 2010) mandates explicit causal identification strategies (IV, DID, RDD, SCM) over naive covariate-adjusted regressions in observational research.",
    debateZh:
      "可信度革命（Credibility Revolution，Angrist & Pischke, 2010）强调观察性研究必须采用明确的因果识别策略（IV、DID、RDD、SCM），而非仅依赖控制变量回归。",
    seminalCitation: "Theil (1953); Angrist, Imbens, & Rubin (1996); Wooldridge (2010); Lee et al. (2022)",
    apaReference:
      "Angrist, J. D., Imbens, G. W., & Rubin, D. B. (1996). Identification of causal effects using instrumental variables. Journal of the American Statistical Association, 91(434), 444–455. https://doi.org/10.1080/01621459.1996.10476902",
    bibtex: `@article{angrist1996identification,
  title={Identification of causal effects using instrumental variables},
  author={Angrist, Joshua D and Imbens, Guido W and Rubin, Donald B},
  journal={Journal of the American Statistical Association},
  volume={91},
  number={434},
  pages={444--455},
  year={1996},
  doi={10.1080/01621459.1996.10476902}
}`,
  },
  {
    id: "heterotrait-monotrait-ratio-of-correlations-htmt",
    term: "Discriminant Validity (HTMT Ratio)",
    vietnamese: "Độ giá trị phân biệt (Chỉ số tỷ số tương quan HTMT)",
    chinese: "区分效度（HTMT 异质-单质相关比率）",
    categoryVi: "Mô hình SEM & Đo lường Tâm lý học",
    categoryEn: "SEM & Psychometrics",
    categoryZh: "SEM 结构方程与心理测量学",
    formula: "HTMT_ij < 0.85 (strict)  |  95% CI_upper < 0.85 / 0.90",
    definitionVi:
      "Mức độ một khái niệm tiềm ẩn thực sự tách biệt về mặt thực nghiệm so với các khái niệm khác trong mô hình cấu trúc, được đo lường qua tỷ số giữa trung bình các tương quan dị biệt (heterotrait-heteromethod) và trung bình nhân của các tương quan đồng nhất (monotrait-heteromethod).",
    definitionEn:
      "The degree to which a latent construct is empirically distinct from other constructs in a structural model, evaluated via the ratio of between-trait indicator correlations to within-trait indicator correlations (Henseler, Ringle, & Sarstedt, 2015).",
    definitionZh:
      "潜变量在实证层面与其他构念明确区分的程度，通过构念间指标相关性均值与构念内指标相关性均值之比进行评估（Henseler, Ringle, & Sarstedt, 2015）。",
    benchmarkVi:
      "HTMT < 0.85 đối với các khái niệm khác biệt rõ về lý thuyết; HTMT < 0.90 đối với các khái niệm gần nhau. Kiểm định suy diễn Bootstrap một phía (95% one-sided percentile CI) yêu cầu cận trên nằm dưới ngưỡng 0.85 hoặc 0.90 (Franke & Sarstedt, 2019; Hair et al., 2022).",
    benchmarkEn:
      "HTMT < 0.85 for conceptually distinct constructs; HTMT < 0.90 for closely related constructs. In inferential testing, the upper bound of the one-sided 95% percentile bootstrap CI must fall below 0.85 or 0.90 (Franke & Sarstedt, 2019; Hair et al., 2022).",
    benchmarkZh:
      "概念差异明显的构念要求 HTMT < 0.85；相近构念要求 HTMT < 0.90。推断检验中，单侧 95% Bootstrap 百分位置信区间上限须低于 0.85 或 0.90（Franke & Sarstedt, 2019; Hair et al., 2022）。",
    pitfallVi:
      "Chỉ báo cáo tiêu chuẩn Fornell–Larcker (1981) hoặc Cross-loadings mà bỏ qua HTMT — mô phỏng Monte Carlo của Henseler et al. (2015) chỉ ra Fornell–Larcker có độ nhạy rất thấp khi các hệ số tải nhân tố đồng đều.",
    pitfallEn:
      "Relying solely on the traditional Fornell–Larcker criterion or cross-loadings, which exhibit low sensitivity in detecting discriminant validity violations when indicator loadings are homogeneous.",
    pitfallZh:
      "仅报告传统的 Fornell–Larcker 准则或交叉载荷（Cross-loadings）而忽略 HTMT；当指标载荷较为均匀时，前者检测区分效度问题的敏感性显著偏低。",
    debateVi:
      "Sự phát triển của chỉ số HTMT2 (Roemer, Schuberth, & Henseler, 2021) sử dụng trung bình nhân thay cho trung bình cộng để nới lỏng giả định tương đương tau đối với các thang đo congeneric.",
    debateEn:
      "Recent methodological advances introduced HTMT2 (Roemer, Schuberth, & Henseler, 2021) using geometric means to relax the tau-equivalence assumption across congeneric measurement scales.",
    debateZh:
      "近期方法学发展提出了 HTMT2 指标（Roemer, Schuberth, & Henseler, 2021），采用几何均值替代算术均值，以放宽同质测量量表的 tau 等价假设。",
    seminalCitation: "Henseler, Ringle, & Sarstedt (2015); Franke & Sarstedt (2019); Hair et al. (2022)",
    apaReference:
      "Henseler, J., Ringle, C. M., & Sarstedt, M. (2015). A new criterion for assessing discriminant validity in variance-based structural equation modeling. Journal of the Academy of Marketing Science, 43(1), 115–135. https://doi.org/10.1007/s11747-014-0403-8",
    bibtex: `@article{henseler2015new,
  title={A new criterion for assessing discriminant validity in variance-based structural equation modeling},
  author={Henseler, J{\\"o}rg and Ringle, Christian M and Sarstedt, Marko},
  journal={Journal of the Academy of Marketing Science},
  volume={43},
  number={1},
  pages={115--135},
  year={2015},
  doi={10.1007/s11747-014-0403-8}
}`,
  },
  {
    id: "difference-in-differences",
    term: "Difference-in-Differences (DID)",
    vietnamese: "Phương pháp Sai phân kép (Hiệu số trong hiệu số)",
    chinese: "双重差分法（DID）",
    categoryVi: "Thiết kế Bán thực nghiệm & Đánh giá Chính sách",
    categoryEn: "Quasi-Experimental Design & Policy Evaluation",
    categoryZh: "准实验设计与政策评估",
    formula: "τ̂_DID = (Ȳ_T,post − Ȳ_T,pre) − (Ȳ_C,post − Ȳ_C,pre)",
    definitionVi:
      "Phương pháp bán thực nghiệm ước lượng tác động nhân quả của một can thiệp hoặc chính sách bằng cách so sánh sự thay đổi theo thời gian của biến kết quả ở nhóm chịu tác động (Treatment group) với sự thay đổi tương ứng ở nhóm đối chứng (Control group).",
    definitionEn:
      "A quasi-experimental identification strategy that estimates the average treatment effect on the treated (ATT) by comparing pre-to-post outcome changes in an exposed treatment group against contemporaneous changes in an unexposed comparison group.",
    definitionZh:
      "一种准实验因果识别策略，通过比较处理组（Treatment group）干预前后的结果变化与未受干预对照组（Control group）同期变化之差，来估计平均处理效应（ATT）。",
    benchmarkVi:
      "Giả định cốt lõi: Xu hướng song song (Parallel Trends) kèm điều kiện không có tác động đón đầu (No anticipation). Kiểm tra tính hợp lý qua mô hình Event-study, kiểm định độ nhạy Rambachan & Roth (2023), và dùng ước lượng Callaway & Sant'Anna (2021) hoặc Sun & Abraham (2021) khi can thiệp lệch pha (Staggered DID).",
    benchmarkEn:
      "Relies on Parallel Trends and No Anticipation assumptions. Evaluated via dynamic event-study specifications, HonestDiD sensitivity bounds (Rambachan & Roth, 2023), and heterogeneity-robust estimators (Callaway & Sant'Anna, 2021; Sun & Abraham, 2021) under staggered adoption.",
    benchmarkZh:
      "核心假设为平行趋势（Parallel Trends）与无预期效应（No Anticipation）。建议结合动态事件研究（Event-study）、HonestDiD 敏感性分析（Rambachan & Roth, 2023），并在交错实施（Staggered DID）情境下采用 Callaway & Sant'Anna (2021) 或 Sun & Abraham (2021) 稳健估计量。",
    pitfallVi:
      "Ước lượng hồi quy Two-Way Fixed Effects (TWFE) truyền thống khi thời điểm nhận can thiệp khác nhau giữa các đơn vị và hiệu ứng biến thiên theo thời gian — dẫn đến trọng số âm làm đảo dấu ước lượng (Goodman-Bacon, 2021).",
    pitfallEn:
      "Applying conventional Two-Way Fixed Effects (TWFE) under staggered treatment timing with heterogeneous dynamic effects, which introduces forbidden comparisons and negative weights (Goodman-Bacon, 2021).",
    pitfallZh:
      "在交错处理时点且存在异质性动态效应时直接套用传统双向固定效应（TWFE），会产生禁忌比较与负权重问题，甚至导致估计系数符号反转（Goodman-Bacon, 2021）。",
    debateVi:
      "Tranh luận hiện đại trong kinh tế lượng về lực thống kê thấp của kiểm định tiền xu hướng (Pre-trends test - Roth, 2022) và sự chuyển dịch sang phân tích độ nhạy định lượng.",
    debateEn:
      "Modern econometric critiques highlight the low power and conditioning distortions of pre-trend tests (Roth, 2022), advocating formal sensitivity analysis over binary pre-trend pass/fail rules.",
    debateZh:
      "现代计量经济学批评指出事前趋势检验（Pre-trends test）存在统计功效偏低与条件偏误问题（Roth, 2022），学界正转向正式的定量敏感性分析。",
    seminalCitation: "Ashenfelter & Card (1985); Card & Krueger (1994); Callaway & Sant'Anna (2021); Goodman-Bacon (2021)",
    apaReference:
      "Callaway, B., & Sant'Anna, P. H. (2021). Difference-in-differences with multiple time periods. Journal of Econometrics, 225(2), 200–230. https://doi.org/10.1016/j.jeconom.2020.12.001",
    bibtex: `@article{callaway2021difference,
  title={Difference-in-differences with multiple time periods},
  author={Callaway, Brantly and Sant'Anna, Pedro HC},
  journal={Journal of Econometrics},
  volume={225},
  number={2},
  pages={200--230},
  year={2021},
  doi={10.1016/j.jeconom.2020.12.001}
}`,
  },
  {
    id: "gioia-methodology",
    term: "Gioia Methodology",
    vietnamese: "Phương pháp cấu trúc hóa dữ liệu định tính Gioia",
    chinese: "Gioia 质性数据结构方法",
    categoryVi: "Nghiên cứu Định tính & Xây dựng Lý thuyết",
    categoryEn: "Qualitative Inquiry & Theory Building",
    categoryZh: "质性研究与理论构建",
    formula: "1st-Order Concepts (Informant) → 2nd-Order Themes (Theory) → Aggregate Dimensions",
    definitionVi:
      "Hệ phương pháp luận nghiên cứu định tính quy nạp nghiêm cẩn do Dennis Gioia, Kevin Corley và Aimee Hamilton (2013) hệ thống hóa nhằm xây dựng lý thuyết mới từ dữ liệu thực địa, kết hợp tiếng nói nguyên bản của người trong cuộc với sự trừu tượng hóa lý thuyết của nhà nghiên cứu.",
    definitionEn:
      "A systematic inductive approach to qualitative theory building developed by Gioia, Corley, and Hamilton (2013) that balances informant-centric lived meanings with researcher-centric theoretical abstraction through a three-tier data structure.",
    definitionZh:
      "由 Gioia、Corley 与 Hamilton（2013）系统化的归纳式质性理论构建方法，通过三层数据结构平衡受访者原始经验与研究者的理论抽象。",
    benchmarkVi:
      "Bắt buộc trình bày Sơ đồ Cấu trúc Dữ liệu 3 tầng (Data Structure): (1) Khái niệm bậc 1 (1st-order concepts) giữ sát ngôn ngữ người trả lời; (2) Chủ đề bậc 2 (2nd-order themes) ở tầm khái niệm lý thuyết; (3) Chiều kích tổng hợp (Aggregate dimensions), sau đó chuyển hóa thành Mô hình Lý thuyết Động (Dynamic Grounded Theory Model).",
    benchmarkEn:
      "Requires explicit presentation of a three-tier Data Structure (1st-order informant-centric concepts → 2nd-order researcher-centric themes → aggregate dimensions) paired with a dynamic process model showing relational arrows among constructs.",
    benchmarkZh:
      "必须清晰呈现三层数据结构（一阶受访者概念 → 二阶理论主题 → 聚合维度），并辅以展示构念间动态关联箭头的扎根理论过程模型。",
    pitfallVi:
      "Dừng lại ở một sơ đồ Data Structure tĩnh dạng hộp phân loại mà không giải thích các mũi tên cơ chế chuyển động giữa các khái niệm (biến cấu trúc dữ liệu thành mô hình lý thuyết theo phê phán của chính Gioia et al., 2013).",
    pitfallEn:
      "Treating the static three-column Data Structure diagram as the final theory itself, omitting the dynamic relational arrows and process mechanisms that explain how constructs interact over time.",
    pitfallZh:
      "仅停留在静态的三列数据结构图（Data Structure），而忽略展示构念随时间相互作用的动态关系箭头与机制解释。",
    debateVi:
      "Cuộc đối thoại giữa chuẩn mực minh bạch hóa quy nạp của trường phái Gioia/Eisenhardt với trường phái định tính giải thích tự do cảnh báo nguy cơ công thức hóa (boilerplate qualitative research - Pratt, Kaplan, & Whittington, 2020).",
    debateEn:
      "Debate between structured transparency in inductive theory building (Gioia, Eisenhardt) and critiques of mechanistic 'template' qualitative research in management studies (Pratt, Kaplan, & Whittington, 2020).",
    debateZh:
      "学界关注 Gioia/Eisenhardt 结构化透明标准与管理学质性研究“模板化”倾向之间的张力（Pratt, Kaplan, & Whittington, 2020）。",
    seminalCitation: "Gioia, Corley, & Hamilton (2013, Organizational Research Methods)",
    apaReference:
      "Gioia, D. A., Corley, K. G., & Hamilton, A. L. (2013). Seeking qualitative rigor in inductive research: Notes on the Gioia methodology. Organizational Research Methods, 16(1), 15–31. https://doi.org/10.1177/1094428112452151",
    bibtex: `@article{gioia2013seeking,
  title={Seeking qualitative rigor in inductive research: Notes on the Gioia methodology},
  author={Gioia, Dennis A and Corley, Kevin G and Hamilton, Aimee L},
  journal={Organizational Research Methods},
  volume={16},
  number={1},
  pages={15--31},
  year={2013},
  doi={10.1177/1094428112452151}
}`,
  },
];

interface DomainAtlasItem {
  code: string;
  titleVi: string;
  titleEn: string;
  titleZh: string;
  descVi: string;
  descEn: string;
  descZh: string;
  terms: { id: string; label: string }[];
}

const DOMAIN_ATLAS: DomainAtlasItem[] = [
  {
    code: "01",
    titleVi: "Mô hình SEM & Trắc lượng Tâm lý",
    titleEn: "SEM & Psychometrics",
    titleZh: "结构方程模型（SEM）与心理测量学",
    descVi: "CB-SEM, PLS-SEM, CFA, IRT, bất biến đo lường MICOM/MGCFA, độ tin cậy ω và giá trị khái niệm.",
    descEn: "CB-SEM, PLS-SEM, CFA, IRT, measurement invariance (MICOM/MGCFA), McDonald's omega, and construct validity.",
    descZh: "涵盖 CB-SEM、PLS-SEM、CFA、IRT、测量不变性（MICOM/MGCFA）、McDonald's ω 信度与构念效度。",
    terms: [
      { id: "construct-validity", label: "Construct Validity" },
      { id: "heterotrait-monotrait-ratio-of-correlations-htmt", label: "HTMT Ratio" },
      { id: "reflective-vs-formative", label: "Reflective vs. Formative" },
      { id: "mcdonalds-omega-omega-total-hierarchical", label: "McDonald's ω vs. α" },
    ],
  },
  {
    code: "02",
    titleVi: "Kinh tế lượng & Suy luận Nhân quả",
    titleEn: "Econometrics & Causal Inference",
    titleZh: "计量经济学与因果推断",
    descVi: "Nội sinh, biến công cụ 2SLS, System GMM, DID lệch pha, RDD, đối chứng tổng hợp (SCM) và đồ thị DAGs.",
    descEn: "Endogeneity, 2SLS instrumental variables, System GMM, staggered DID, RDD, Synthetic Control, and Pearl's DAGs.",
    descZh: "涵盖内生性、2SLS 工具变量、System GMM、交错 DID、RDD、合成控制法（SCM）与因果 DAG。",
    terms: [
      { id: "endogeneity", label: "Endogeneity" },
      { id: "difference-in-differences", label: "Difference-in-Differences" },
      { id: "regression-discontinuity-design-rdd", label: "Regression Discontinuity" },
      { id: "directed-acyclic-graphs-dags", label: "Causal DAGs" },
    ],
  },
  {
    code: "03",
    titleVi: "Phân tích Trung gian, Điều tiết & Đa cấp",
    titleEn: "Mediation, Moderation & Multilevel Modeling",
    titleZh: "中介、调节与多层次建模",
    descVi: "Conditional Process Analysis (Hayes PROCESS), Floodlight Johnson–Neyman, MSEM 1-1-1 / 2-1-1 và HLM.",
    descEn: "Conditional Process Analysis (Hayes PROCESS), Johnson–Neyman floodlight, multilevel SEM, and HLM.",
    descZh: "涵盖条件过程分析（Hayes PROCESS）、Johnson–Neyman 探测法、多层次 SEM 与 HLM。",
    terms: [
      { id: "mediator", label: "Mediating Variable" },
      { id: "moderator", label: "Moderating Variable" },
      { id: "johnson-neyman-technique", label: "Johnson–Neyman" },
      { id: "1-1-1-multilevel-mediation-model", label: "1-1-1 Multilevel SEM" },
    ],
  },
  {
    code: "04",
    titleVi: "Nghiên cứu Định tính & Xây dựng Lý thuyết",
    titleEn: "Qualitative Inquiry & Theory Building",
    titleZh: "质性研究与理论构建",
    descVi: "Grounded Theory, cấu trúc dữ liệu Gioia, nghiên cứu tình huống Yin/Eisenhardt, phân tích chuyên đề phản tư.",
    descEn: "Grounded Theory, Gioia methodology, Yin/Eisenhardt case study designs, and reflexive thematic analysis.",
    descZh: "涵盖扎根理论（Grounded Theory）、Gioia 方法、Yin/Eisenhardt 案例研究与反思性主题分析。",
    terms: [
      { id: "gioia-methodology", label: "Gioia Methodology" },
      { id: "grounded-theory", label: "Grounded Theory" },
      { id: "thematic-analysis", label: "Thematic Analysis" },
      { id: "data-saturation", label: "Data Saturation" },
    ],
  },
  {
    code: "05",
    titleVi: "Tổng quan Hệ thống, Phân tích Tổng hợp & Thư mục",
    titleEn: "Systematic Reviews, Meta-Analysis & Bibliometrics",
    titleZh: "系统综述、元分析与文献计量",
    descVi: "Chuẩn PRISMA 2020, PRISMA-ScR, dị biệt I² & τ², RoB 2, thiên lệch xuất bản và phân tích đồng trích dẫn.",
    descEn: "PRISMA 2020 guidelines, PRISMA-ScR, heterogeneity (I² & τ²), RoB 2, publication bias, and bibliometric mapping.",
    descZh: "涵盖 PRISMA 2020 规范、PRISMA-ScR、异质性（I² 与 τ²）、RoB 2、发表偏倚与共被引分析。",
    terms: [
      { id: "systematic-literature-review", label: "Systematic Review (PRISMA 2020)" },
      { id: "heterogeneity-in-meta-analysis", label: "Meta-Analytic Heterogeneity" },
      { id: "publication-bias", label: "Publication Bias" },
      { id: "bibliometric-analysis", label: "Bibliometric Analysis" },
    ],
  },
  {
    code: "06",
    titleVi: "Triết học Khoa học, Thiết kế Thực nghiệm & Đạo đức",
    titleEn: "Philosophy of Science, Experimental Design & Ethics",
    titleZh: "科学哲学、实验设计与研究伦理",
    descVi: "Hậu thực chứng, Hiện thực phê phán (Bhaskar), Khả phản nghiệm (Popper), thiết kế đa nhân tố và Khoa học mở.",
    descEn: "Post-positivism, Critical Realism (Bhaskar), Falsificationism (Popper), factorial designs, and Open Science.",
    descZh: "涵盖后实证主义、批判实在论（Bhaskar）、可证伪性（Popper）、析因设计与开放科学。",
    terms: [
      { id: "critical-realism", label: "Critical Realism" },
      { id: "popper-s-falsifiability-criterion", label: "Falsificationism" },
      { id: "factorial-design", label: "Factorial Design" },
      { id: "preregistration", label: "Preregistration & IPA" },
    ],
  },
];

interface LandingHomePageProps {
  initialStats?: {
    termsCount: number;
    acronymsCount: number;
    totalCount: number;
  };
}

export default function LandingHomePage({ initialStats }: LandingHomePageProps) {
  const router = useRouter();
  const { lang, setLanguage, tx, localizePath } = useLanguage();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [heroQuery, setHeroQuery] = useState("");
  const [activeSpecimenId, setActiveSpecimenId] = useState<string>(SPECIMEN_TERMS[0].id);
  const [activeSpecimenTab, setActiveSpecimenTab] = useState<"overview" | "benchmarks" | "citations">("overview");
  const [copiedCite, setCopiedCite] = useState<"apa" | "bibtex" | null>(null);

  const [stats, setStats] = useState(
    initialStats || {
      termsCount: 1647,
      acronymsCount: 148,
      totalCount: 1795,
    },
  );

  // Dictionary only supports VI/EN for now; map ZH -> EN when linking to dictionary
  const dictLangParam = lang === "vi" ? "vi" : "en";
  const numberLocale = lang === "zh" ? "zh-CN" : lang === "en" ? "en-US" : "vi-VN";

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.has("term") || params.has("q")) {
        router.replace(localizePath(`/tra-cuu-tu-dien${window.location.search}`));
        return;
      }
      setIsDarkMode(initDocumentTheme());
    }
  }, [router, localizePath]);

  useEffect(() => {
    if (!initialStats && typeof window !== "undefined") {
      fetch("/data/metadata.json")
        .then((res) => (res.ok ? res.json() : null))
        .then((meta) => {
          const termsLen = Number(meta?.counts?.terms ?? meta?.total_terms) || 1647;
          const acronymsLen = Number(meta?.counts?.acronyms ?? meta?.total_acronyms) || 148;
          setStats({
            termsCount: termsLen,
            acronymsCount: acronymsLen,
            totalCount: termsLen + acronymsLen,
          });
        })
        .catch(() => {
          setStats({ termsCount: 1647, acronymsCount: 148, totalCount: 1795 });
        });
    }
  }, [initialStats]);

  const handleToggleLanguage = (mode: SupportedLanguage) => {
    setLanguage(mode);
  };

  const handleToggleTheme = () => {
    const nextDark = !isDarkMode;
    setIsDarkMode(nextDark);
    applyDocumentTheme(nextDark, nextDark ? "dark" : "light");
  };

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = heroQuery.trim();
    const target = q
      ? `/tra-cuu-tu-dien?q=${encodeURIComponent(q)}&lang=${dictLangParam}`
      : `/tra-cuu-tu-dien?lang=${dictLangParam}`;
    router.push(localizePath(target));
  };

  const activeSpecimen =
    SPECIMEN_TERMS.find((item) => item.id === activeSpecimenId) || SPECIMEN_TERMS[0];

  const handleCopySpecimenCite = (type: "apa" | "bibtex", text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCite(type);
    setTimeout(() => setCopiedCite(null), 2000);
  };

  return (
    <div className={isDarkMode ? "dark w-full min-h-screen" : "w-full min-h-screen"}>
      <div className="w-full min-h-screen bg-slate-50 dark:bg-[#070B14] text-slate-900 dark:text-slate-100 selection:bg-blue-600 selection:text-white transition-colors duration-200">
        {/* 1. UNIFIED SITE HEADER */}
        <SiteHeader
          languageMode={lang}
          onToggleLanguage={handleToggleLanguage}
          isDarkMode={isDarkMode}
          onToggleTheme={handleToggleTheme}
        />

        {/* 2. FULL-SCREEN HERO COCKPIT */}
        <section className="relative px-4 sm:px-8 xl:px-12 pt-8 pb-14 border-b border-slate-200 dark:border-slate-800/80 bg-[radial-gradient(ellipse_80%_70%_at_50%_-20%,rgba(59,130,246,0.12),rgba(255,255,255,0))] dark:bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(30,58,138,0.35),rgba(7,11,20,0))]">
          <div className="w-full">
            {/* Top Stat Banner */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-slate-200/80 dark:border-slate-800/70">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-800/80 text-blue-700 dark:text-blue-300 text-xs font-medium">
                  <ShieldCheck size={14} className="text-blue-600 dark:text-blue-400" />
                  <span>
                    {tx({
                      vi: `${stats.termsCount.toLocaleString("vi-VN")} Thuật ngữ Phương pháp luận · ${stats.acronymsCount.toLocaleString("vi-VN")} Từ viết tắt`,
                      en: `${stats.termsCount.toLocaleString("en-US")} Methodology Terms · ${stats.acronymsCount.toLocaleString("en-US")} Acronyms`,
                      zh: `${stats.termsCount.toLocaleString("zh-CN")} 条研究方法术语 · ${stats.acronymsCount.toLocaleString("zh-CN")} 个常用缩写`,
                    })}
                  </span>
                </span>
                <span className="hidden sm:inline-block text-slate-300 dark:text-slate-600">·</span>
                <span className="text-xs text-slate-600 dark:text-slate-400">
                  {tx({
                    vi: "Đã thẩm định theo chuẩn Tạp chí Q1 & Trích dẫn APA 7th",
                    en: "Updated with Q1 Journal Standards & APA 7th Edition",
                    zh: "依据 Q1 期刊标准与 APA 7th 引用规范持续核验",
                  })}
                </span>
              </div>

              <div className="flex items-center gap-4 text-xs font-mono text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-medium">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse"></span>
                  <span>100% Peer-Reviewed</span>
                </span>
                <span>·</span>
                <span className="text-blue-600 dark:text-blue-400 font-medium">BibTeX / RIS Export</span>
              </div>
            </div>

            {/* Split Screen Hero */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
              {/* Left Column */}
              <div className="xl:col-span-5 space-y-6">
                <div>
                  <h1 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-bold text-slate-900 dark:text-white leading-[1.15] tracking-tight">
                    {tx({
                      vi: "Hệ sinh thái mở về Phương pháp Nghiên cứu Khoa học chuẩn mực quốc tế.",
                      en: "The open ecosystem for scientific research methodology.",
                      zh: "面向国际标准的科学研究方法开放生态系统。",
                    })}
                  </h1>
                  <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    {tx({
                      vi: "Thiết kế chuyên biệt cho Nghiên cứu sinh Tiến sĩ, Học viên Cao học, Giảng viên và Phản biện quốc tế. Tích hợp 6 trụ cột học thuật: Từ điển Thuật ngữ Q1, Thẩm định Tạp chí Scopus/WoS/HĐGSNN, Kho Dữ liệu Mở, Research Lab 6 bước, AI trong Nghiên cứu và 32 Phương pháp Nghiên cứu.",
                      en: "Engineered for doctoral candidates, lecturers, and empirical researchers. Unifying 6 academic pillars: Q1 Methodology Lexicon, Scopus/WoS/ABDC/HDGSNN Journal Verifier, Open Research Datasets, 6-Step Research Lab, AI in Research Hub, and 32 Research Methods.",
                      zh: "专为博士研究生、硕士生、高校教师与国际审稿人打造。一站式整合六大学术支柱：Q1 方法术语词典、Scopus/WoS/ABDC 期刊核验、开放研究数据集、6 步科研实验室、AI 科研中心与 32 种主流研究方法。",
                    })}
                  </p>
                </div>

                {/* Universal Search Console */}
                <form onSubmit={handleHeroSearch} className="pt-1">
                  <div className="p-2.5 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700 shadow-lg shadow-slate-200/70 dark:shadow-2xl focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 transition">
                    <div className="flex items-center gap-3 px-3 py-2">
                      <Search size={20} className="text-blue-600 dark:text-blue-400 shrink-0" />
                      <input
                        type="text"
                        value={heroQuery}
                        onChange={(e) => setHeroQuery(e.target.value)}
                        placeholder={tx({
                          vi: "Nhập thuật ngữ Anh/Việt hoặc viết tắt (VD: Nội sinh, HTMT, DID)...",
                          en: "Search term, acronym, or test (e.g., Endogeneity, HTMT, DID)...",
                          zh: "输入英文术语、缩写或检验名称（如 Endogeneity, HTMT, DID）...",
                        })}
                        className="w-full bg-transparent text-sm sm:text-base text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
                      />
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800/80 px-2">
                      <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono hidden sm:inline">
                        {tx({
                          vi: "Nhấn ",
                          en: "Press ",
                          zh: "快捷键 ",
                        })}
                        <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                          Ctrl + K
                        </kbd>
                        {tx({
                          vi: " ở mọi nơi",
                          en: " anywhere",
                          zh: " 快速检索",
                        })}
                      </span>
                      <button
                        type="submit"
                        className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 dark:hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold transition flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                      >
                        <span>
                          {tx({
                            vi: "Tra cứu ngay",
                            en: "Search Lexicon",
                            zh: "立即检索词典",
                          })}
                        </span>
                        <ArrowRight size={15} />
                      </button>
                    </div>
                  </div>
                </form>

                {/* Direct High-Frequency Jump Tags */}
                <div>
                  <div className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                    <Sparkles size={13} className="text-blue-600 dark:text-blue-400" />
                    <span>
                      {tx({
                        vi: "Mục từ nền tảng tra cứu nhiều nhất",
                        en: "Frequent Foundational Lookups",
                        zh: "高频基础术语快捷入口",
                      })}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: "construct-validity", label: "Construct Validity", tag: "Psychometrics" },
                      { id: "endogeneity", label: "Endogeneity (IV / 2SLS)", tag: "Econometrics" },
                      { id: "heterotrait-monotrait-ratio-of-correlations-htmt", label: "HTMT < 0.85", tag: "PLS-SEM" },
                      { id: "difference-in-differences", label: "Difference-in-Differences", tag: "Quasi-Exp" },
                      { id: "common-method-bias", label: "Common Method Bias (CMB)", tag: "Survey" },
                      { id: "gioia-methodology", label: "Gioia Methodology", tag: "Qualitative" },
                      { id: "critical-realism", label: "Critical Realism (Bhaskar)", tag: "Philosophy" },
                      { id: "systematic-literature-review", label: "PRISMA 2020", tag: "Review" },
                    ].map((pill) => (
                      <Link
                        key={pill.id}
                        href={localizePath(`/tra-cuu-tu-dien?term=${pill.id}&lang=${dictLangParam}`)}
                        className="group px-3 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-slate-900/90 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800 hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950/40 transition flex items-center gap-2 shadow-2xs"
                      >
                        <span>{pill.label}</span>
                        <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">
                          {pill.tag}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Metric Summary Counters */}
                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200/80 dark:border-slate-800/80">
                  <div className="p-4 rounded-xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 shadow-2xs">
                    <div className="font-serif text-2xl sm:text-3xl font-bold text-blue-600 dark:text-blue-400">
                      {stats.termsCount.toLocaleString(numberLocale)}+
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                      {tx({
                        vi: "Thuật ngữ & Viết tắt Q1",
                        en: "Q1 Terms & Acronyms",
                        zh: "Q1 术语与缩写",
                      })}
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 shadow-2xs">
                    <div className="font-serif text-2xl sm:text-3xl font-bold text-emerald-600 dark:text-emerald-400">
                      31.7K+
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                      {tx({
                        vi: "Tạp chí Scopus & WoS",
                        en: "Scopus & WoS Journals",
                        zh: "Scopus/WoS 期刊",
                      })}
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 shadow-2xs">
                    <div className="font-serif text-2xl sm:text-3xl font-bold text-amber-600 dark:text-amber-400">
                      6 {tx({ vi: "Trụ cột", en: "Pillars", zh: "支柱" })}
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                      {tx({
                        vi: "32 PP · 1.000+ Dữ liệu",
                        en: "32 Methods · 1,000+ Data",
                        zh: "32 方法 · 1,000+ 数据",
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Interactive Specimen Workbench */}
              <div id="workbench" className="xl:col-span-7">
                <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-200/70 dark:shadow-2xl overflow-hidden">
                  {/* Specimen Header */}
                  <div className="px-5 py-3.5 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse"></div>
                      <span className="text-xs font-mono font-semibold text-slate-600 dark:text-slate-300">
                        {tx({
                          vi: "INTERACTIVE SPECIMEN WORKBENCH",
                          en: "INTERACTIVE SPECIMEN WORKBENCH",
                          zh: "交互式术语范例工作台",
                        })}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 bg-slate-200/70 dark:bg-slate-900 p-1 rounded-lg border border-slate-200 dark:border-slate-800">
                      {SPECIMEN_TERMS.map((item) => (
                        <button
                          key={item.id}
                          onClick={() => setActiveSpecimenId(item.id)}
                          className={`px-3 py-1 rounded-md text-xs font-medium transition cursor-pointer ${
                            activeSpecimenId === item.id
                              ? "bg-blue-600 text-white font-semibold shadow-xs"
                              : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                          }`}
                        >
                          {item.term.split(" ")[0]}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Active Specimen Title Header */}
                  <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-slate-50 via-white to-blue-50/40 dark:from-slate-900 dark:via-slate-900/90 dark:to-slate-950">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-blue-50 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800/70">
                        {tx({
                          vi: activeSpecimen.categoryVi,
                          en: activeSpecimen.categoryEn,
                          zh: activeSpecimen.categoryZh,
                        })}
                      </span>
                      <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 size={13} />
                        {tx({
                          vi: "Verified Peer-Reviewed Provenance",
                          en: "Verified Peer-Reviewed Provenance",
                          zh: "经同行评审文献核验",
                        })}
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                      <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                        {activeSpecimen.term}
                      </h2>
                      {lang === "vi" && (
                        <span className="text-sm font-medium text-blue-700 dark:text-blue-300">
                          {activeSpecimen.vietnamese}
                        </span>
                      )}
                      {lang === "zh" && (
                        <span className="text-sm font-medium text-blue-700 dark:text-blue-300">
                          {activeSpecimen.chinese}
                        </span>
                      )}
                    </div>

                    <div className="mt-4 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-950 border border-slate-800 font-mono text-xs sm:text-sm text-blue-300 flex items-center justify-between gap-3 overflow-x-auto">
                      <span>{activeSpecimen.formula}</span>
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider shrink-0 font-sans">
                        Formal Logic
                      </span>
                    </div>
                  </div>

                  {/* Specimen Tabs */}
                  <div className="px-6 pt-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 flex items-center gap-6 text-xs font-semibold overflow-x-auto">
                    <button
                      onClick={() => setActiveSpecimenTab("overview")}
                      className={`pb-3 border-b-2 transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                        activeSpecimenTab === "overview"
                          ? "border-blue-600 dark:border-blue-500 text-blue-700 dark:text-blue-400"
                          : "border-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                      }`}
                    >
                      <BookOpen size={14} />
                      <span>
                        {tx({
                          vi: "1. Định nghĩa Học thuật & Tranh luận",
                          en: "1. Academic Definition & Debates",
                          zh: "1. 学术定义与方法论争鸣",
                        })}
                      </span>
                    </button>

                    <button
                      onClick={() => setActiveSpecimenTab("benchmarks")}
                      className={`pb-3 border-b-2 transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                        activeSpecimenTab === "benchmarks"
                          ? "border-emerald-600 dark:border-emerald-500 text-emerald-700 dark:text-emerald-400"
                          : "border-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                      }`}
                    >
                      <Layers size={14} />
                      <span>
                        {tx({
                          vi: "2. Ngưỡng Kiểm định & Cạm bẫy Q1",
                          en: "2. Empirical Cutoffs & Pitfalls",
                          zh: "2. 实证阈值与 Q1 审稿陷阱",
                        })}
                      </span>
                    </button>

                    <button
                      onClick={() => setActiveSpecimenTab("citations")}
                      className={`pb-3 border-b-2 transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                        activeSpecimenTab === "citations"
                          ? "border-amber-600 dark:border-amber-500 text-amber-700 dark:text-amber-400"
                          : "border-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                      }`}
                    >
                      <FileCode2 size={14} />
                      <span>
                        {tx({
                          vi: "3. Trích dẫn Gốc & BibTeX",
                          en: "3. Seminal Citation & BibTeX",
                          zh: "3. 原始引文与 BibTeX",
                        })}
                      </span>
                    </button>
                  </div>

                  {/* Specimen Body */}
                  <div className="p-6 space-y-4 min-h-[300px]">
                    {activeSpecimenTab === "overview" && (
                      <div className="space-y-4">
                        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800/80">
                          <div className="text-xs font-mono text-blue-700 dark:text-blue-400 uppercase tracking-wider mb-1.5 flex items-center gap-1.5 font-semibold">
                            <BookOpen size={13} />
                            <span>
                              {tx({
                                vi: "Định nghĩa Cốt lõi",
                                en: "Scholarly Core Definition",
                                zh: "核心学术定义",
                              })}
                            </span>
                          </div>
                          <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                            {tx({
                              vi: activeSpecimen.definitionVi,
                              en: activeSpecimen.definitionEn,
                              zh: activeSpecimen.definitionZh,
                            })}
                          </p>
                        </div>

                        <div className="p-4 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/20 border border-indigo-200/80 dark:border-indigo-900/40">
                          <div className="text-xs font-mono text-indigo-700 dark:text-indigo-400 uppercase tracking-wider mb-1.5 flex items-center gap-1.5 font-semibold">
                            <Scale size={13} />
                            <span>
                              {tx({
                                vi: "Tranh luận Phương pháp luận & Hệ hình",
                                en: "Methodological & Paradigm Debate",
                                zh: "方法论与范式讨论",
                              })}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                            {tx({
                              vi: activeSpecimen.debateVi,
                              en: activeSpecimen.debateEn,
                              zh: activeSpecimen.debateZh,
                            })}
                          </p>
                        </div>
                      </div>
                    )}

                    {activeSpecimenTab === "benchmarks" && (
                      <div className="space-y-4">
                        <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200/80 dark:border-emerald-900/40">
                          <div className="text-xs font-mono text-emerald-700 dark:text-emerald-400 uppercase tracking-wider mb-1.5 flex items-center gap-1.5 font-semibold">
                            <CheckCircle2 size={13} />
                            <span>
                              {tx({
                                vi: "Ngưỡng Thẩm định Thực nghiệm",
                                en: "Empirical Evaluation Benchmarks",
                                zh: "实证评估参考阈值",
                              })}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-emerald-950 dark:text-emerald-100 leading-relaxed">
                            {tx({
                              vi: activeSpecimen.benchmarkVi,
                              en: activeSpecimen.benchmarkEn,
                              zh: activeSpecimen.benchmarkZh,
                            })}
                          </p>
                        </div>

                        <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900/40">
                          <div className="text-xs font-mono text-amber-700 dark:text-amber-400 uppercase tracking-wider mb-1.5 flex items-center gap-1.5 font-semibold">
                            <AlertTriangle size={13} />
                            <span>
                              {tx({
                                vi: "Cạm bẫy Bị Phản biện Bác bỏ (Desk Reject)",
                                en: "Reviewer Pitfall & Rejection Triggers",
                                zh: "常见审稿陷阱与拒稿风险",
                              })}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-amber-950 dark:text-amber-100 leading-relaxed">
                            {tx({
                              vi: activeSpecimen.pitfallVi,
                              en: activeSpecimen.pitfallEn,
                              zh: activeSpecimen.pitfallZh,
                            })}
                          </p>
                        </div>
                      </div>
                    )}

                    {activeSpecimenTab === "citations" && (
                      <div className="space-y-4">
                        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-mono text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                              <Quote size={13} className="text-blue-600 dark:text-blue-400" />
                              APA 7th Edition Reference
                            </span>
                            <button
                              onClick={() => handleCopySpecimenCite("apa", activeSpecimen.apaReference)}
                              className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 flex items-center gap-1 cursor-pointer"
                            >
                              {copiedCite === "apa" ? <Check size={13} /> : <Copy size={13} />}
                              <span>
                                {copiedCite === "apa"
                                  ? tx({ vi: "Đã chép", en: "Copied", zh: "已复制" })
                                  : tx({ vi: "Chép APA", en: "Copy APA", zh: "复制 APA" })}
                              </span>
                            </button>
                          </div>
                          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-serif italic leading-relaxed">
                            {activeSpecimen.apaReference}
                          </p>
                        </div>

                        <div className="p-4 rounded-xl bg-slate-900 dark:bg-slate-950 border border-slate-800">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-mono text-slate-400">BibTeX Citation Record (.bib)</span>
                            <button
                              onClick={() => handleCopySpecimenCite("bibtex", activeSpecimen.bibtex)}
                              className="text-xs font-mono text-blue-400 hover:text-blue-300 flex items-center gap-1 cursor-pointer"
                            >
                              {copiedCite === "bibtex" ? <Check size={13} /> : <Copy size={13} />}
                              <span>
                                {copiedCite === "bibtex"
                                  ? tx({ vi: "Đã chép", en: "Copied", zh: "已复制" })
                                  : tx({ vi: "Copy BibTeX", en: "Copy BibTeX", zh: "复制 BibTeX" })}
                              </span>
                            </button>
                          </div>
                          <pre className="text-xs font-mono text-slate-200 overflow-x-auto leading-relaxed">
                            {activeSpecimen.bibtex}
                          </pre>
                        </div>
                      </div>
                    )}

                    {/* Specimen Action Bar */}
                    <div className="pt-4 border-t border-slate-200 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-xs">
                      <span className="text-slate-500 dark:text-slate-400 font-mono">
                        Primary Source:{" "}
                        <span className="text-slate-800 dark:text-slate-200 font-medium">
                          {activeSpecimen.seminalCitation}
                        </span>
                      </span>
                      <Link
                        href={localizePath(`/tra-cuu-tu-dien?term=${activeSpecimen.id}&lang=${dictLangParam}`)}
                        className="px-4 py-2 rounded-lg bg-blue-50 dark:bg-blue-600/20 hover:bg-blue-100 dark:hover:bg-blue-600/30 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-500/40 font-semibold transition flex items-center gap-1.5"
                      >
                        <span>
                          {tx({
                            vi: "Mở toàn cảnh trong Từ điển",
                            en: "Examine in Dictionary Workspace",
                            zh: "在词典工作区查看详情（英文）",
                          })}
                        </span>
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2.5. ECOSYSTEM CORE PILLARS */}
        <section id="ecosystem" className="px-4 sm:px-8 xl:px-12 py-12 border-b border-slate-200 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#080C17]">
          <div className="w-full">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-3">
              <div>
                <span className="text-xs font-mono text-indigo-600 dark:text-indigo-400 uppercase tracking-widest block mb-1.5 font-semibold">
                  Integrated Academic Toolkit
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                  {tx({
                    vi: "6 Trụ cột của Hệ sinh thái Nghiên cứu",
                    en: "Six Core Pillars of the Ecosystem",
                    zh: "科学研究生态系统的六大核心支柱",
                  })}
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-xl">
                {tx({
                  vi: "Liên thông trọn vẹn từ từ điển thuật ngữ, thẩm định tạp chí, dữ liệu mở, xưởng tổng quan SLR, AI có trách nhiệm đến phòng lab 32 phương pháp Q1.",
                  en: "Move seamlessly across the methodology lexicon, journal verification, open datasets, 6-step SLR workbench, responsible AI hub, and 32 Q1 methods.",
                  zh: "无缝衔接术语词典、期刊核验、开放数据集、6 步 SLR 实验室、负责任 AI 中心与 32 种 Q1 研究方法。",
                })}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Link
                href={localizePath(`/tra-cuu-tu-dien?lang=${dictLangParam}`)}
                className="group p-6 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-600 shadow-2xs hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/70 border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                      <BookMarked size={20} />
                    </div>
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200/80 dark:border-blue-800">
                      /tra-cuu-tu-dien
                    </span>
                  </div>
                  <h3 className="font-serif font-bold text-xl text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition mb-2">
                    {tx({
                      vi: "Tra cứu Từ điển Thuật ngữ",
                      en: "Methodology Dictionary",
                      zh: "研究方法术语词典",
                    })}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {tx({
                      vi: `${stats.termsCount.toLocaleString("vi-VN")} thuật ngữ & ${stats.acronymsCount.toLocaleString("vi-VN")} từ viết tắt chuẩn Q1 kèm công thức toán học, ngưỡng kiểm định, cảnh báo bẫy phản biện và trích dẫn APA 7th / BibTeX.`,
                      en: `${stats.termsCount.toLocaleString("en-US")} peer-reviewed terms & ${stats.acronymsCount.toLocaleString("en-US")} acronyms with mathematical formulas, Q1 cutoffs, pitfall warnings, and APA 7th / BibTeX.`,
                      zh: `${stats.termsCount.toLocaleString("zh-CN")} 条术语与 ${stats.acronymsCount.toLocaleString("zh-CN")} 个缩写（当前提供英文与越南语版本，简体中文即将推出）。`,
                    })}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs font-semibold text-blue-600 dark:text-blue-400 flex items-center gap-1.5">
                  <span>
                    {tx({
                      vi: "Mở Tra cứu Từ điển",
                      en: "Open Dictionary",
                      zh: "打开词典（英文）",
                    })}
                  </span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>

              <Link
                href={localizePath("/hoc-vien")}
                className="group p-6 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 hover:border-emerald-400 dark:hover:border-emerald-600 shadow-2xs hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                      <GraduationCap size={20} />
                    </div>
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800">
                      /hoc-vien
                    </span>
                  </div>
                  <h3 className="font-serif font-bold text-xl text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition mb-2">
                    {tx({
                      vi: "Học viện Nghiên cứu Khoa học",
                      en: "Research Methodology Academy",
                      zh: "科学研究方法学院",
                    })}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {tx({
                      vi: "Lộ trình 4 cấp độ (Đại học -> Scopus Q1), 6 khóa học mở 24 bài giảng, 16 sách kinh điển, ngân hàng câu hỏi trắc nghiệm & bắt lỗi Reviewer 2, chuyên khảo phương pháp và giải phẫu bài báo Q1.",
                      en: "4-tier learning paths, 6 interactive courses (24 lessons), 16 classic textbooks, diagnostic MCQs & Reviewer-2 flaw spotter, full-text method essays, and Q1 paper anatomy.",
                      zh: "本硕博至 Q1 四阶学习路线、6 门交互课程（24 讲）、16 部经典专著、诊断题库与审稿人挑错实训、方法深度专栏及顶刊论文解剖。",
                    })}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                  <span>
                    {tx({
                      vi: "Vào Học viện Nghiên cứu",
                      en: "Enter Research Academy",
                      zh: "进入科学研究学院",
                    })}
                  </span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>

              <Link
                href={localizePath("/tap-chi")}
                className="group p-6 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-600 shadow-2xs hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-200 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                      <BookOpen size={20} />
                    </div>
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-800">
                      /tap-chi
                    </span>
                  </div>
                  <h3 className="font-serif font-bold text-xl text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition mb-2">
                    {tx({
                      vi: "Thẩm định & Tra cứu Tạp chí",
                      en: "Journal Integrity Verifier",
                      zh: "期刊完整性核验",
                    })}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {tx({
                      vi: "Xác thực phân vị Scopus SJR (Q1–Q4), Web of Science, ABDC, khung điểm HĐGSNN cùng cảnh báo tạp chí bị loại (Discontinued/Delisted) và mạo danh.",
                      en: "Verify Scopus SJR Q1–Q4, Web of Science, ABDC, and Vietnam State Council (HDGSNN) rankings, plus discontinued & hijacked journal alerts.",
                      zh: "核验 Scopus SJR (Q1–Q4)、Web of Science (WoS)、ABDC 分级及剔除/劫持期刊预警名单。",
                    })}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
                  <span>
                    {tx({
                      vi: "Mở Cổng Thẩm định Tạp chí",
                      en: "Verify Journals",
                      zh: "进入期刊核验",
                    })}
                  </span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>

              <Link
                href={localizePath("/data")}
                className="group p-6 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 hover:border-emerald-400 dark:hover:border-emerald-600 shadow-2xs hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                      <Database size={20} />
                    </div>
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800">
                      /data
                    </span>
                  </div>
                  <h3 className="font-serif font-bold text-xl text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition mb-2">
                    {tx({
                      vi: "Kho Dữ liệu Mở Nghiên cứu",
                      en: "Open Research Datasets",
                      zh: "开放研究数据集",
                    })}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {tx({
                      vi: "Danh mục tuyển chọn hơn 1.000+ bộ dữ liệu mở uy tín phục vụ nghiên cứu thực nghiệm Kinh tế, Quản trị, Marketing, Khoa học Xã hội và Việt Nam/ASEAN.",
                      en: "Curated directory of 1,000+ public datasets for Economics, Business, Marketing, Social Sciences, and Vietnam/ASEAN empirical studies.",
                      zh: "精选 1,000+ 个权威公开数据集，覆盖经济、管理、营销、社会科学及越南与东盟实证研究。",
                    })}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                  <span>
                    {tx({
                      vi: "Khám phá Kho Dữ liệu Mở",
                      en: "Explore Datasets",
                      zh: "浏览开放数据集",
                    })}
                  </span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>

              <Link
                href={localizePath("/research-lab")}
                className="group p-6 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 hover:border-purple-400 dark:hover:border-purple-600 shadow-2xs hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-purple-50 dark:bg-purple-950/70 border border-purple-200 dark:border-purple-800 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                      <FlaskConical size={20} />
                    </div>
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200/80 dark:border-purple-800">
                      /research-lab
                    </span>
                  </div>
                  <h3 className="font-serif font-bold text-xl text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition mb-2">
                    {tx({
                      vi: "Research Lab Đa ngành (6 Bước Q1)",
                      en: "Research Lab (6-Step Q1 Workbench)",
                      zh: "多学科科研实验室（6 步 Q1 全流程）",
                    })}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {tx({
                      vi: "Xưởng SLR & Trắc lượng Thư mục 7 khối ngành: PCC/PICO/CIMO/SPIDER/TCCM, Boolean 6 CSDL & Seed Recall, PRISMA 2020 SVG, Screening AI + Cohen's κ, Bibliometrics tức thì & MMAT.",
                      en: "7-domain SLR & Bibliometrics workbench: PCC/PICO/CIMO/SPIDER/TCCM frameworks, 6-DB Boolean & Seed Recall, PRISMA 2020 SVG, TF-IDF Screening + Dual κ, Instant Bibliometrics & MMAT.",
                      zh: "覆盖 7 大学科的系统综述与文献计量工作台：五大研究框架、6 库布尔检索与种子验证、PRISMA 2020 SVG、AI 筛选与双评审 κ、即时计量看板及 MMAT 评估。",
                    })}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs font-semibold text-purple-600 dark:text-purple-400 flex items-center gap-1.5">
                  <span>
                    {tx({
                      vi: "Mở Research Lab",
                      en: "Open Research Lab",
                      zh: "进入科研实验室",
                    })}
                  </span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>

              <Link
                href={localizePath("/ai-nghien-cuu")}
                className="group p-6 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 hover:border-cyan-400 dark:hover:border-cyan-600 shadow-2xs hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-cyan-50 dark:bg-cyan-950/70 border border-cyan-200 dark:border-cyan-800 text-cyan-600 dark:text-cyan-400 flex items-center justify-center">
                      <Sparkles size={20} />
                    </div>
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-cyan-50 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300 border border-cyan-200/80 dark:border-cyan-800">
                      /ai-nghien-cuu
                    </span>
                  </div>
                  <h3 className="font-serif font-bold text-xl text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition mb-2">
                    {tx({
                      vi: "AI trong Nghiên cứu",
                      en: "AI in Research Hub",
                      zh: "AI 科研中心",
                    })}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {tx({
                      vi: "Bản đồ 6 giai đoạn đèn giao thông, 16 công cụ AI thẩm định, 10 prompt chống bịa nguồn, ma trận NXB & trình tạo khai báo AI chuẩn Q1.",
                      en: "6-stage traffic-light workflow, 16 audited AI tools, 10 Q1 prompt templates, publisher policy matrix & APA 7th disclosure builder.",
                      zh: "6 阶段红黄绿灯工作流、16 款核验 AI 工具、10 套防幻觉 Prompt 模板、出版商政策矩阵与 APA 7th AI 披露生成器。",
                    })}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs font-semibold text-cyan-600 dark:text-cyan-400 flex items-center gap-1.5">
                  <span>
                    {tx({
                      vi: "Mở AI trong Nghiên cứu",
                      en: "Open AI Hub",
                      zh: "进入 AI 科研中心",
                    })}
                  </span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>

              <Link
                href={localizePath("/phuong-phap-nghien-cuu")}
                className="group p-6 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 hover:border-amber-400 dark:hover:border-amber-600 shadow-2xs hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-amber-50 dark:bg-amber-950/70 border border-amber-200 dark:border-amber-800 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                      <Compass size={20} />
                    </div>
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200/80 dark:border-amber-800">
                      /phuong-phap-nghien-cuu
                    </span>
                  </div>
                  <h3 className="font-serif font-bold text-xl text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition mb-2">
                    {tx({
                      vi: "Phòng Lab 32 Phương pháp Q1",
                      en: "32 Q1 Research Methods Lab",
                      zh: "32 种 Q1 研究方法实验室",
                    })}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {tx({
                      vi: "Chẩn đoán chọn phương pháp MCDA, tính cỡ mẫu G*Power 3.1 + R/Python, vẽ sơ đồ nhân quả DAG, kiểm toán CSV cục bộ và so sánh trực tiếp 2 phương pháp.",
                      en: "MCDA method diagnostic, G*Power 3.1 & R/Python sample size calculator, causal DAG builder, local CSV profiler, and side-by-side method comparison.",
                      zh: "MCDA 方法诊断、G*Power 3.1 与 R/Python 样本量计算、因果 DAG 绘图、本地 CSV 审计与双方法深度对比。",
                    })}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs font-semibold text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
                  <span>
                    {tx({
                      vi: "Mở Phòng Lab Phương pháp",
                      en: "Open Methods Lab",
                      zh: "进入方法实验室",
                    })}
                  </span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>

              <Link
                href={localizePath("/thi-nghiem")}
                className="group p-6 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 hover:border-teal-400 dark:hover:border-teal-600 shadow-2xs hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-teal-50 dark:bg-teal-950/70 border border-teal-200 dark:border-teal-800 text-teal-600 dark:text-teal-400 flex items-center justify-center">
                      <TestTubeDiagonal size={20} />
                    </div>
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border border-teal-200/80 dark:border-teal-800">
                      /thi-nghiem
                    </span>
                  </div>
                  <h3 className="font-serif font-bold text-xl text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition mb-2">
                    {tx({
                      vi: "Phòng Thí nghiệm Khoa học Xã hội (6 Trạm Q1)",
                      en: "Social Science Experimentation Studio (6-Station Q1)",
                      zh: "社会科学实验研究实战台（6 站全流程）",
                    })}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {tx({
                      vi: "9 ngành KHXH, đóng vai người tham gia phân nhóm mù, sơ đồ Libby Boxes, cỡ mẫu tương tác 16x, Ceteris Paribus, CONSORT-SPI 2018 và đồ thị 2x2 / Floodlight.",
                      en: "9 social-science disciplines, blind participant role-play, Libby Boxes, 16x interaction power, Ceteris Paribus diff, CONSORT-SPI 2018 SVG, and 2x2 / Floodlight plots.",
                      zh: "覆盖 9 大社科学科，集成受试者盲测沙盒、Libby 效度框图、16 倍交互样本量、刺激控制审计、CONSORT-SPI 流程图与 2x2 / 泛光灯分析。",
                    })}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs font-semibold text-teal-600 dark:text-teal-400 flex items-center gap-1.5">
                  <span>
                    {tx({
                      vi: "Mở Phòng Thí nghiệm KHXH",
                      en: "Open Experiment Studio",
                      zh: "进入社会实验实战台",
                    })}
                  </span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* 3. METHODOLOGICAL TAXONOMY ATLAS */}
        <section id="taxonomy" className="px-4 sm:px-8 xl:px-12 py-16 border-b border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#0A0F1D]">
          <div className="w-full">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
              <div>
                <span className="text-xs font-mono text-blue-600 dark:text-blue-400 uppercase tracking-widest block mb-2 font-semibold">
                  Systematic Methodological Classification
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white">
                  {tx({
                    vi: "Bản đồ 6 Phân khu Phương pháp luận Nghiên cứu",
                    en: "Domain Atlas of Research Traditions",
                    zh: "六大研究方法论领域图谱",
                  })}
                </h2>
              </div>
              <Link
                href={localizePath(`/tra-cuu-tu-dien?lang=${dictLangParam}`)}
                className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 flex items-center gap-1.5"
              >
                <span>
                  {tx({
                    vi: `Khám phá toàn bộ ${stats.termsCount.toLocaleString("vi-VN")} thuật ngữ & ${stats.acronymsCount.toLocaleString("vi-VN")} từ viết tắt`,
                    en: `Explore all ${stats.termsCount.toLocaleString("en-US")} terms & ${stats.acronymsCount.toLocaleString("en-US")} acronyms`,
                    zh: `浏览全部 ${stats.termsCount.toLocaleString("zh-CN")} 条术语与 ${stats.acronymsCount.toLocaleString("zh-CN")} 个缩写`,
                  })}
                </span>
                <ArrowRight size={15} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {DOMAIN_ATLAS.map((cluster) => (
                <div
                  key={cluster.code}
                  className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-slate-700 transition flex flex-col justify-between shadow-2xs"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-slate-700">
                        CLUSTER {cluster.code}
                      </span>
                      <Compass size={18} className="text-blue-600 dark:text-blue-400" />
                    </div>
                    <h3 className="font-serif font-bold text-xl text-slate-900 dark:text-white mb-2">
                      {tx({
                        vi: cluster.titleVi,
                        en: cluster.titleEn,
                        zh: cluster.titleZh,
                      })}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                      {tx({
                        vi: cluster.descVi,
                        en: cluster.descEn,
                        zh: cluster.descZh,
                      })}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-200 dark:border-slate-800/80">
                    <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2.5">
                      {tx({
                        vi: "Khái niệm tiêu biểu:",
                        en: "Representative Concepts:",
                        zh: "代表性核心概念：",
                      })}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {cluster.terms.map((tItem) => (
                        <Link
                          key={tItem.id}
                          href={localizePath(`/tra-cuu-tu-dien?term=${tItem.id}&lang=${dictLangParam}`)}
                          className="px-2.5 py-1 rounded-md text-xs font-medium bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-950/40 border border-slate-200 dark:border-slate-800 transition"
                        >
                          {tItem.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. SCHOLARLY INTEGRITY & Q1 STANDARDS */}
        <section id="rigor" className="px-4 sm:px-8 xl:px-12 py-16 border-b border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-[#070B14]">
          <div className="w-full">
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 uppercase tracking-widest block mb-2 font-semibold">
                Scholarly Rigor & Provenance
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white">
                {tx({
                  vi: "4 Trụ cột Thẩm định Học thuật Nghiêm cẩn",
                  en: "Guarantees that set this ecosystem apart",
                  zh: "四大严谨学术核验保障",
                })}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {tx({
                  vi: "Mọi thuật ngữ, ngưỡng kiểm định, xếp hạng tạp chí và hướng dẫn AI trong hệ sinh thái đều được đối chiếu trực tiếp với nguồn sơ cấp nhằm ngăn ngừa sai lệch khái niệm và trích dẫn bịa đặt.",
                  en: "Every definition, statistical cutoff, journal index, and AI workflow in the ecosystem is audited against primary sources to prevent conceptual errors and hallucinated citations.",
                  zh: "生态系统内的每条术语定义、统计阈值、期刊目录与 AI 工作流均对照权威原始文献核验，杜绝概念偏差与虚假引文。",
                })}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex flex-col justify-between shadow-2xs">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800/60 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-5">
                    <BookMarked size={22} />
                  </div>
                  <h3 className="font-serif font-bold text-lg text-slate-900 dark:text-white mb-2">
                    {tx({
                      vi: "100% Truy nguyên Nguồn Gốc",
                      en: "100% Verified Seminal Citations",
                      zh: "100% 原始文献溯源",
                    })}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {tx({
                      vi: "Gắn liền với công trình khai sinh (Cronbach & Meehl, 1955; Pearl, 2009; Hair et al., 2022; Hayes, 2022) kèm DOI hợp lệ.",
                      en: "Direct attribution to founding works (Cronbach & Meehl, Campbell & Stanley, Pearl, Hair, Hayes) with verified DOIs.",
                      zh: "直接关联经典奠基文献（Cronbach & Meehl、Pearl、Hair、Hayes）并附已验证 DOI。",
                    })}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 text-[11px] font-mono text-blue-600 dark:text-blue-400 font-medium">
                  APA 7th · BibTeX · RIS
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex flex-col justify-between shadow-2xs">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950 border border-emerald-200 dark:border-emerald-800/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-5">
                    <Layers size={22} />
                  </div>
                  <h3 className="font-serif font-bold text-lg text-slate-900 dark:text-white mb-2">
                    {tx({
                      vi: "Cập nhật Tiêu chuẩn Q1 Mới nhất",
                      en: "Modern Q1 Statistical Cutoffs",
                      zh: "同步最新 Q1 统计阈值",
                    })}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {tx({
                      vi: "Ngưỡng kiểm định hiện đại: tF F ≥ 104.7 (Lee et al., 2022), khoảng tin cậy HTMT, PLSpredict, và PRISMA 2020.",
                      en: "Modern thresholds: Lee et al. (2022) tF F ≥ 104.7, Franke & Sarstedt (2019) HTMT bootstrap CI, and PRISMA 2020.",
                      zh: "纳入前沿检验标准：tF F ≥ 104.7（Lee et al., 2022）、HTMT Bootstrap CI 与 PRISMA 2020。",
                    })}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-medium">
                  Current Empirical Cutoffs
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex flex-col justify-between shadow-2xs">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950 border border-amber-200 dark:border-amber-800/60 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-5">
                    <AlertTriangle size={22} />
                  </div>
                  <h3 className="font-serif font-bold text-lg text-slate-900 dark:text-white mb-2">
                    {tx({
                      vi: "Cảnh báo Lỗi Phản biện Phổ biến",
                      en: "Reviewer Pitfall Preventions",
                      zh: "常见审稿陷阱预警",
                    })}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {tx({
                      vi: "Chỉ rõ các bẫy tử huyệt: kiểm soát nhầm trung gian trong DAGs, thiên lệch trung gian cắt ngang, hay công cụ yếu.",
                      en: "Identifies critical design flaws: mediator overcontrolling in DAGs, cross-sectional mediation bias, or weak IV instruments.",
                      zh: "直击关键研究设计误区：DAG 中的过度控制、横截面中介偏误与弱工具变量问题。",
                    })}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 text-[11px] font-mono text-amber-600 dark:text-amber-400 font-medium">
                  Desk-Reject Defense
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex flex-col justify-between shadow-2xs">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950 border border-indigo-200 dark:border-indigo-800/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-5">
                    <Globe size={22} />
                  </div>
                  <h3 className="font-serif font-bold text-lg text-slate-900 dark:text-white mb-2">
                    {tx({
                      vi: "Chuẩn hóa Đa ngôn ngữ Học thuật",
                      en: "Pure Multilingual Editions",
                      zh: "多语言学术标准版",
                    })}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {tx({
                      vi: "Chuyển đổi linh hoạt giữa Tiếng Việt (kèm thuật ngữ Anh), Tiếng Anh học thuật thuần túy và Tiếng Trung Giản thể.",
                      en: "Switch seamlessly between Vietnamese, pure Academic English, and Simplified Chinese editions across the ecosystem.",
                      zh: "支持越南语、纯英文学术版与简体中文版自由切换，并严格遵循语言纯净准则。",
                    })}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 text-[11px] font-mono text-indigo-600 dark:text-indigo-400 font-medium">
                  VI · EN · 中文
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4.5. VNECONOMICS ECOSYSTEM SHOWCASE */}
        <section
          id="vneconomics-ecosystem"
          className="px-4 sm:px-8 xl:px-12 py-16 border-b border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#0A0F1D]"
        >
          <div className="w-full">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="max-w-3xl">
                <span className="text-xs font-mono text-blue-600 dark:text-blue-400 uppercase tracking-widest block mb-2 font-semibold">
                  VNEconomics Digital Network
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white">
                  {tx({
                    vi: "Hệ sinh thái Website VNEconomics",
                    en: "The VNEconomics Website Ecosystem",
                    zh: "VNEconomics 开放平台生态矩阵",
                  })}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {tx({
                    vi: "Các nền tảng mở thuộc hệ sinh thái VNEconomics — kết nối tri thức Kinh tế số, Marketing thực chiến, thư viện công cụ AI, khảo thí trực tuyến, luyện thi IELTS và cẩm nang thực tiễn.",
                    en: "Interconnected open platforms within the VNEconomics ecosystem spanning digital economics, practical marketing education, curated AI tools, online assessment, IELTS practice, and urban agriculture.",
                    zh: "VNEconomics 生态旗下的开放平台矩阵，涵盖数字经济、实战营销学习、精选 AI 工具库、在线测评、IELTS 练习与都市园艺指南。",
                  })}
                </p>
              </div>
              <a
                href="https://vneconomics.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 shrink-0"
              >
                <span>
                  {tx({
                    vi: "Ghé cổng chính vneconomics.com",
                    en: "Visit vneconomics.com Hub",
                    zh: "访问 vneconomics.com 主站",
                  })}
                </span>
                <ExternalLink size={15} />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                {
                  href: "https://vneconomics.com/",
                  domain: "vneconomics.com",
                  icon: Globe,
                  accent:
                    "bg-blue-50 dark:bg-blue-950/70 border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400",
                  badgeClass:
                    "bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border-blue-200/80 dark:border-blue-800",
                  hoverBorder: "hover:border-blue-400 dark:hover:border-blue-600",
                  badge: { vi: "Cổng chính", en: "Flagship Hub", zh: "核心主站" },
                  title: { vi: "VNEconomics", en: "VNEconomics", zh: "VNEconomics" },
                  desc: {
                    vi: "Chuyên trang Kinh tế số, Tài sản số, Trí tuệ nhân tạo, Digital Marketing & Nghiên cứu khoa học tại Việt Nam với AI BYOK và Web3 Testnet.",
                    en: "Portal for Digital Economy, Digital Assets, AI, Digital Marketing, and academic research in Vietnam featuring AI BYOK and Web3 Testnet.",
                    zh: "聚焦数字经济、数字资产、AI、数字营销与学术研究的综合平台，支持 AI BYOK 与 Web3 测试网体验。",
                  },
                },
                {
                  href: "https://marketing2student.com/",
                  domain: "marketing2student.com",
                  icon: GraduationCap,
                  accent:
                    "bg-indigo-50 dark:bg-indigo-950/70 border-indigo-200 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400",
                  badgeClass:
                    "bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border-indigo-200/80 dark:border-indigo-800",
                  hoverBorder: "hover:border-indigo-400 dark:hover:border-indigo-600",
                  badge: { vi: "Giáo dục & Marketing", en: "Marketing Lab", zh: "营销教育" },
                  title: { vi: "Marketing2Student", en: "Marketing2Student", zh: "Marketing2Student" },
                  desc: {
                    vi: "Thư viện kiến thức Digital Marketing, AI Marketing, đo lường dữ liệu chuẩn EEAT và Phòng Lab dự án sinh viên thực chiến.",
                    en: "Practical Digital Marketing, AI Marketing, and data analytics knowledge library paired with a hands-on student project lab.",
                    zh: "面向高校学生的数字营销、AI 营销与数据分析实战知识库及项目实训实验室。",
                  },
                },
                {
                  href: "https://store.vneconomics.com/",
                  domain: "store.vneconomics.com",
                  icon: Wrench,
                  accent:
                    "bg-cyan-50 dark:bg-cyan-950/70 border-cyan-200 dark:border-cyan-800 text-cyan-600 dark:text-cyan-400",
                  badgeClass:
                    "bg-cyan-50 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300 border-cyan-200/80 dark:border-cyan-800",
                  hoverBorder: "hover:border-cyan-400 dark:hover:border-cyan-600",
                  badge: { vi: "1.127+ Công cụ AI", en: "1,127+ AI Tools", zh: "1,127+ AI 工具" },
                  title: { vi: "VibeLab Việt", en: "VibeLab Viet", zh: "VibeLab 工具库" },
                  desc: {
                    vi: "Thư viện 1.127+ công cụ số, AI và phần mềm mã nguồn mở có biên tập cho văn phòng, marketing, dữ liệu và nghiên cứu, ghi rõ giấy phép & kho gốc.",
                    en: "Curated directory of 1,127+ AI, open-source, and digital productivity tools for office, marketing, data, and research with verified licenses.",
                    zh: "精选编审 1,127+ 款 AI、开源软件与数字效率工具，覆盖办公、营销、数据与科研场景，标明开源协议与原仓。",
                  },
                },
                {
                  href: "https://staging-store.vneconomics.com/",
                  domain: "staging-store.vneconomics.com",
                  icon: ClipboardCheck,
                  accent:
                    "bg-amber-50 dark:bg-amber-950/70 border-amber-200 dark:border-amber-800 text-amber-600 dark:text-amber-400",
                  badgeClass:
                    "bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200/80 dark:border-amber-800",
                  hoverBorder: "hover:border-amber-400 dark:hover:border-amber-600",
                  badge: { vi: "Khảo thí Trực tuyến", en: "Online Testing", zh: "在线测评" },
                  title: { vi: "VNEconomics Testing", en: "VNEconomics Testing", zh: "VNEconomics 在线测评" },
                  desc: {
                    vi: "Hệ thống kiểm tra và đánh giá học phần trực tuyến thiết kế Mobile-First với 8 lớp bảo vệ chống gian lận cho giảng dạy đại học.",
                    en: "Mobile-first online course examination and assessment platform equipped with 8 layers of anti-cheating protection for higher education.",
                    zh: "面向高校课程考核的移动优先在线测评系统，内置 8 层防作弊安全机制。",
                  },
                },
                {
                  href: "https://ielts-practice-vietnamese.vercel.app",
                  domain: "ielts-practice-vietnamese.vercel.app",
                  icon: Languages,
                  accent:
                    "bg-purple-50 dark:bg-purple-950/70 border-purple-200 dark:border-purple-800 text-purple-600 dark:text-purple-400",
                  badgeClass:
                    "bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border-purple-200/80 dark:border-purple-800",
                  hoverBorder: "hover:border-purple-400 dark:hover:border-purple-600",
                  badge: { vi: "Ngoại ngữ & AI", en: "IELTS & AI", zh: "IELTS 备考" },
                  title: {
                    vi: "IELTS Practice Vietnamese",
                    en: "IELTS Practice Vietnamese",
                    zh: "IELTS Practice Vietnamese",
                  },
                  desc: {
                    vi: "Nền tảng luyện thi IELTS thực hành cục bộ kết hợp động cơ AI đa mô hình hỗ trợ người học Việt Nam rèn kỹ năng học thuật.",
                    en: "Local-first IELTS practice platform powered by a multi-model AI engine tailored for Vietnamese academic English learners.",
                    zh: "面向学术英语学习者的本地化 IELTS 练习平台，集成多模型 AI 引擎辅助备考。",
                  },
                },
                {
                  href: "https://yeutrongcay.com/",
                  domain: "yeutrongcay.com",
                  icon: Sprout,
                  accent:
                    "bg-emerald-50 dark:bg-emerald-950/70 border-emerald-200 dark:border-emerald-800 text-emerald-600 dark:text-emerald-400",
                  badgeClass:
                    "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200/80 dark:border-emerald-800",
                  hoverBorder: "hover:border-emerald-400 dark:hover:border-emerald-600",
                  badge: { vi: "Nông nghiệp Đô thị", en: "Urban Gardening", zh: "都市园艺" },
                  title: { vi: "Yêu Trồng Cây", en: "Yeu Trong Cay", zh: "爱种树指南" },
                  desc: {
                    vi: "Cẩm nang 470+ hồ sơ cây thuốc nam, cây ăn trái, cây cảnh bản địa kèm lịch gieo trồng, giá nông sản và công cụ tính lãi lỗ vụ mùa.",
                    en: "Handbook of 470+ native medicinal, fruit, and ornamental plant profiles with planting calendars, produce prices, and crop profit calculators.",
                    zh: "收录 470+ 种本土药用、果树与观赏植物档案，提供种植日历、农产品行情及免费收支测算工具。",
                  },
                },
              ].map((site) => {
                const SiteIcon = site.icon;
                return (
                  <a
                    key={site.href}
                    href={site.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group p-5 sm:p-6 rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 ${site.hoverBorder} transition shadow-2xs hover:shadow-md flex flex-col justify-between`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <div
                          className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${site.accent}`}
                        >
                          <SiteIcon size={19} />
                        </div>
                        <span
                          className={`text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded-full border ${site.badgeClass}`}
                        >
                          {tx(site.badge)}
                        </span>
                      </div>

                      <h3 className="font-serif font-bold text-lg text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">
                        {tx(site.title)}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {tx(site.desc)}
                      </p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      <span className="truncate">{site.domain}</span>
                      <span className="inline-flex items-center gap-1 font-sans font-semibold text-blue-600 dark:text-blue-400 shrink-0">
                        <span>{tx({ vi: "Truy cập", en: "Visit", zh: "访问" })}</span>
                        <ExternalLink
                          size={12}
                          className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                        />
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. FOOTER */}
        <footer className="px-4 sm:px-8 xl:px-12 py-12 bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800">
          <div className="w-full flex flex-col lg:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-200 dark:border-slate-800">
            <div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                {tx({
                  vi: "Sẵn sàng bắt đầu quy trình nghiên cứu chuẩn Q1?",
                  en: "Ready to launch your Q1 research workflow?",
                  zh: "准备好开启 Q1 标准科研工作流了吗？",
                })}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                {tx({
                  vi: `Từ điển ${stats.termsCount.toLocaleString("vi-VN")}+ thuật ngữ, 31.700+ tạp chí Scopus/WoS, 1.000+ bộ dữ liệu mở, Research Lab và 32 phương pháp Q1.`,
                  en: `${stats.termsCount.toLocaleString("en-US")}+ lexicon terms, 31,700+ Scopus/WoS journals, 1,000+ open datasets, Research Lab, and 32 Q1 methods.`,
                  zh: `一站集成 ${stats.termsCount.toLocaleString("zh-CN")}+ 术语、31,700+ Scopus/WoS 期刊、1,000+ 开放数据集、科研实验室与 32 种 Q1 研究方法。`,
                })}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={localizePath(`/tra-cuu-tu-dien?lang=${dictLangParam}`)}
                className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 dark:hover:bg-blue-500 text-white font-semibold text-sm transition flex items-center gap-2 shadow-md shadow-blue-900/20"
              >
                <BookOpen size={16} />
                <span>
                  {tx({
                    vi: "Mở Tra cứu Từ điển",
                    en: "Open Lexicon",
                    zh: "进入术语词典",
                  })}
                </span>
                <ArrowRight size={16} />
              </Link>
              <Link
                href={localizePath("/phuong-phap-nghien-cuu")}
                className="px-5 py-3 rounded-xl bg-amber-50 dark:bg-amber-950/50 hover:bg-amber-100 dark:hover:bg-amber-900/60 text-amber-800 dark:text-amber-200 border border-amber-200 dark:border-amber-800 text-sm font-semibold transition flex items-center gap-2"
              >
                <Compass size={16} className="text-amber-600 dark:text-amber-400" />
                <span>
                  {tx({
                    vi: "32 Phương pháp Q1",
                    en: "32 Q1 Methods",
                    zh: "32 种研究方法",
                  })}
                </span>
              </Link>
              <Link
                href={localizePath("/hall-of-fame")}
                className="px-5 py-3 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 text-sm font-medium transition flex items-center gap-2"
              >
                <Trophy size={16} className="text-amber-500 dark:text-amber-400" />
                <span>
                  {tx({
                    vi: "Bảng Vinh danh",
                    en: "Hall of Fame",
                    zh: "学者荣誉榜",
                  })}
                </span>
              </Link>
            </div>
          </div>

          <div className="w-full pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
            <div className="space-y-2">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 dark:border-slate-700 flex items-center justify-center p-0.5 shrink-0">
                  <img
                    src="/images/logo.png"
                    alt="VNEconomics Research Methodology Lexicon"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <span className="font-semibold text-slate-800 dark:text-slate-200 block leading-tight">
                    {tx({
                      vi: "Hệ sinh thái Phương pháp Nghiên cứu",
                      en: "Research Methodology Ecosystem",
                      zh: "科学研究方法生态系统",
                    })}
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    © {new Date().getFullYear()} ·{" "}
                    <a
                      href="https://vnresearch-dictionary.vercel.app"
                      className="text-slate-700 dark:text-slate-300 hover:underline"
                    >
                      vnresearch-dictionary.vercel.app
                    </a>
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href={localizePath("/founder")}
                  className="inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400 hover:underline font-medium"
                >
                  <span>
                    {tx({
                      vi: "Admin & Nhà sáng lập: ThS. Trần Thanh Tùng (/founder)",
                      en: "Admin & Founder: Tran Thanh Tung, MBA (/founder)",
                      zh: "管理员与创始人：Tran Thanh Tung, MBA (/founder)",
                    })}
                  </span>
                  <ArrowRight size={12} />
                </Link>
              </div>
              <div className="pt-0.5">
                <BuyMeCoffeeButton languageMode={lang} size="sm" />
              </div>
              <CcByLicenseNotice languageMode={lang} align="left" className="pt-1" />
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              <Link href={localizePath("/")} className="hover:text-slate-900 dark:hover:text-white transition">
                {tx({ vi: "Trang chủ", en: "Home", zh: "首页" })}
              </Link>
              <Link href={localizePath("/tra-cuu-tu-dien")} className="hover:text-slate-900 dark:hover:text-white transition">
                {tx({ vi: "Tra cứu Từ điển", en: "Dictionary", zh: "词典检索" })}
              </Link>
              <Link href={localizePath("/tap-chi")} className="hover:text-slate-900 dark:hover:text-white transition">
                {tx({ vi: "Tra cứu Tạp chí", en: "Journals", zh: "期刊核验" })}
              </Link>
              <Link href={localizePath("/data")} className="hover:text-slate-900 dark:hover:text-white transition">
                {tx({ vi: "Kho Dữ liệu Mở", en: "Open Data", zh: "开放数据" })}
              </Link>
              <Link href={localizePath("/ai-nghien-cuu")} className="hover:text-slate-900 dark:hover:text-white transition">
                {tx({ vi: "AI trong Nghiên cứu", en: "AI Research", zh: "AI 科研" })}
              </Link>
              <Link href={localizePath("/phuong-phap-nghien-cuu")} className="hover:text-slate-900 dark:hover:text-white transition">
                {tx({ vi: "Phương pháp nghiên cứu", en: "Methods", zh: "研究方法" })}
              </Link>
              <Link href={localizePath("/thi-nghiem")} className="hover:text-slate-900 dark:hover:text-white transition">
                {tx({ vi: "Thí nghiệm KHXH", en: "Experiments", zh: "社会实验" })}
              </Link>
              <Link href={localizePath("/founder")} className="hover:text-slate-900 dark:hover:text-white transition">
                {tx({ vi: "Nhà sáng lập", en: "Founder", zh: "创始人" })}
              </Link>
              <Link href={localizePath("/hall-of-fame")} className="hover:text-slate-900 dark:hover:text-white transition">
                {tx({ vi: "Vinh danh Học giả", en: "Hall of Fame", zh: "学者荣誉榜" })}
              </Link>
              <Link href={localizePath("/my-contributions")} className="hover:text-slate-900 dark:hover:text-white transition">
                {tx({ vi: "Đóng góp của tôi", en: "My Contributions", zh: "我的贡献" })}
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

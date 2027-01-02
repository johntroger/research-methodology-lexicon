export type MethodGroupId =
  | "quantitative"
  | "causal"
  | "qualitative"
  | "mixed"
  | "synthesis"
  | "computational";

export type AiShiftLevel = "accelerate" | "augment" | "transform";

export type MethodGoalTag =
  | "explore"
  | "test-model"
  | "causal"
  | "synthesize"
  | "simulate";

export type MethodDataTag =
  | "survey"
  | "text-interview"
  | "panel-secondary"
  | "papers"
  | "network-sim";

export interface MethodWorkflowStep {
  phaseVi: string;
  phaseEn: string;
  traditionalVi: string;
  traditionalEn: string;
  aiAugmentedVi: string;
  aiAugmentedEn: string;
}

export interface ResearchMethodItem {
  slug: string;
  code: string;
  group: MethodGroupId;
  nameVi: string;
  nameEn: string;
  shortName: string;
  aiShiftLevel: AiShiftLevel;
  goalTags: MethodGoalTag[];
  dataTags: MethodDataTag[];
  summaryVi: string;
  summaryEn: string;
  whenToUseVi: string;
  whenToUseEn: string;
  seminalCitations: string[];
  workflowComparison: MethodWorkflowStep[];
  aiBreakthroughVi: string;
  aiBreakthroughEn: string;
  traditionalTools: string[];
  aiTools: string[];
  q1PitfallsVi: string[];
  q1PitfallsEn: string[];
  relatedDictTerms: { id: string; label: string }[];
  relatedAiRoute: { href: string; labelVi: string; labelEn: string };
}

export interface MethodGroupMeta {
  id: MethodGroupId;
  number: string;
  nameVi: string;
  nameEn: string;
  descVi: string;
  descEn: string;
}

export const METHOD_GROUPS: MethodGroupMeta[] = [
  {
    id: "quantitative",
    number: "01",
    nameVi: "Định lượng & Đo lường",
    nameEn: "Quantitative & Psychometrics",
    descVi: "Khảo sát, mô hình cấu trúc SEM, hồi quy đa tầng, phát triển thang đo và dữ liệu bảng.",
    descEn: "Surveys, SEM, multilevel regression, scale psychometrics, and panel/time-series modeling.",
  },
  {
    id: "causal",
    number: "02",
    nameVi: "Suy luận Nhân quả & Thực nghiệm",
    nameEn: "Causal Inference & Experiments",
    descVi: "RCT, DID, RDD, Biến công cụ (2SLS), Đối chứng tổng hợp và ghép cặp xu hướng.",
    descEn: "RCTs, DID, RDD, 2SLS instrumental variables, synthetic control, and matching designs.",
  },
  {
    id: "qualitative",
    number: "03",
    nameVi: "Nghiên cứu Định tính",
    nameEn: "Qualitative Inquiry",
    descVi: "Case Study, Gioia/Grounded Theory, Thematic/Content, Hiện tượng học và Dân tộc học số.",
    descEn: "Case studies, Gioia/Grounded Theory, thematic/content analysis, phenomenology, and netnography.",
  },
  {
    id: "mixed",
    number: "04",
    nameVi: "Hỗn hợp & Nghiên cứu Ứng dụng",
    nameEn: "Mixed & Applied Methods",
    descVi: "Thiết kế hỗn hợp, Action/Design Science Research và phương pháp đồng thuận Delphi.",
    descEn: "Mixed-methods designs, Action/Design Science Research, and Delphi expert consensus.",
  },
  {
    id: "synthesis",
    number: "05",
    nameVi: "Tổng quan & Tổng hợp Tri thức",
    nameEn: "Evidence Synthesis",
    descVi: "SLR (PRISMA 2020), Scoping Review, Meta-Analysis và Trắc lượng thư mục.",
    descEn: "SLR (PRISMA 2020), scoping reviews, meta-analysis, and bibliometric mapping.",
  },
  {
    id: "computational",
    number: "06",
    nameVi: "Tính toán & Mô phỏng Hiện đại",
    nameEn: "Computational & Modern Methods",
    descVi: "NLP/LLM annotation, Phân tích mạng lưới (SNA), Agent-Based Modeling và fsQCA.",
    descEn: "NLP/LLM annotation, social network analysis, agent-based modeling, and fsQCA.",
  },
];

export const AI_SHIFT_LABELS: Record<
  AiShiftLevel,
  { vi: string; en: string; descVi: string; descEn: string }
> = {
  accelerate: {
    vi: "Tăng tốc quy trình",
    en: "Accelerates Workflow",
    descVi: "AI chủ yếu giảm thời gian thao tác lặp lại (viết code, làm sạch, tiền xử lý).",
    descEn: "AI mainly speeds up repetitive coding, cleaning, and preprocessing.",
  },
  augment: {
    vi: "Mở rộng năng lực",
    en: "Augments Capability",
    descVi: "AI mở rộng quy mô dữ liệu, khả năng khám phá mẫu hình và đối chiếu chéo.",
    descEn: "AI expands analytical scale, pattern discovery, and cross-checking.",
  },
  transform: {
    vi: "Tái định hình phương pháp",
    en: "Transforms Paradigm",
    descVi: "AI tạo ra kỹ thuật ước lượng, mô phỏng hoặc quy trình mới chưa từng có trước đây.",
    descEn: "AI unlocks new estimators, simulations, or workflows previously infeasible.",
  },
};

export const RESEARCH_METHODS: ResearchMethodItem[] = [
  // ================= 01. QUANTITATIVE =================
  {
    slug: "survey-research",
    code: "01",
    group: "quantitative",
    nameVi: "Nghiên cứu Khảo sát Định lượng",
    nameEn: "Quantitative Survey Research",
    shortName: "Survey",
    aiShiftLevel: "augment",
    goalTags: ["test-model"],
    dataTags: ["survey"],
    summaryVi:
      "Thu thập dữ liệu có cấu trúc qua bảng hỏi chuẩn hóa trên mẫu đại diện để kiểm định mối quan hệ giữa các khái niệm, thái độ và hành vi.",
    summaryEn:
      "Collects structured responses via standardized questionnaires from representative samples to test relationships among attitudes, perceptions, and behaviors.",
    whenToUseVi:
      "Phù hợp khi cần đo lường các biến tiềm ẩn (niềm tin, ý định, hài lòng) không có sẵn trong dữ liệu thứ cấp và cần khái quát hóa trên mẫu lớn.",
    whenToUseEn:
      "Best when measuring latent psychological constructs (trust, intention, satisfaction) unavailable in archival data and generalizing to a target population.",
    seminalCitations: [
      "Dillman, D. A., Smyth, J. D., & Christian, L. M. (2014). Internet, phone, mail, and mixed-mode surveys: The tailored design method (4th ed.). Wiley.",
      "Groves, R. M., & Lyberg, L. (2010). Total survey error: Past, present, and future. Public Opinion Quarterly, 74(5), 849–879.",
      "Podsakoff, P. M., MacKenzie, S. B., Lee, J.-Y., & Podsakoff, N. P. (2003). Common method biases in behavioral research. Journal of Applied Psychology, 88(5), 879–903.",
      "Meade, A. W., & Craig, S. B. (2012). Identifying careless responses in survey data. Psychological Methods, 17(3), 437–455.",
      "Sarstedt, M., Adler, S. J., Rau, L., & Schmitt, B. (2024). Using large language models to generate silicon samples in consumer and marketing research: Challenges, opportunities, and guidelines. Psychology & Marketing, 41(6), 1254–1270.",
    ],
    workflowComparison: [
      {
        phaseVi: "1. Thiết kế Bảng hỏi & Chuyển ngữ (Back-Translation)",
        phaseEn: "1. Instrument Design & Cross-Cultural Adaptation",
        traditionalVi: "Tự biên dịch thang đo gốc, dịch ngược thủ công và dò lỗi câu chữ bằng mắt thường.",
        traditionalEn: "Manual forward/back-translation and subjective wording reviews.",
        aiAugmentedVi: "Dùng AI kiểm toán 7 lỗi câu chữ (câu hỏi kép, dẫn dắt, phủ định kép, từ mơ hồ), đối chiếu độ tương đương ngữ nghĩa (Beaton et al., 2000) và tạo bản đối sánh song ngữ trước khi hội đồng chuyên gia duyệt.",
        aiAugmentedEn: "AI audits 7 wording flaws (double-barreled, leading, double-negatives, vague quantifiers) and checks cross-cultural semantic drift prior to expert-panel reconciliation.",
      },
      {
        phaseVi: "2. Tiền kiểm định nhận thức (Cognitive Pre-test & Silicon Sampling)",
        phaseEn: "2. Cognitive Pre-Testing & Silicon Sampling",
        traditionalVi: "Phỏng vấn thử (pilot) thủ công với 15–30 người, tốn nhiều tuần và khó phủ hết các phân khúc nhân khẩu học.",
        traditionalEn: "Manual cognitive interviews with 15–30 participants taking weeks with limited demographic coverage.",
        aiAugmentedVi: "Chạy Silicon Sampling (mẫu giả lập đa persona bằng LLM) để phát hiện sớm câu hỏi mơ hồ, hiệu ứng thứ tự và hiểu lầm văn hóa — sau đó vẫn chạy pilot thật trên người trước khi phát chính thức.",
        aiAugmentedEn: "Runs multi-persona LLM silicon-sample pre-tests to spot confusing items and order effects early, followed by a real human pilot before main fielding.",
      },
      {
        phaseVi: "3. Phòng vệ Bot AI & Gian lận Khảo sát Trực tuyến",
        phaseEn: "3. Anti-Bot, LLM-Respondent & Fraud Defense",
        traditionalVi: "Chỉ đặt 1 câu attention check đơn giản (bot LLM hiện đại vượt qua dễ dàng) và kiểm tra trùng IP cơ bản.",
        traditionalEn: "Relied on single basic attention checks (now easily bypassed by LLM survey bots) and basic IP checks.",
        aiAugmentedVi: "Triển khai phòng vệ đa tầng: Honeypot ẩn, tắt dán văn bản (disable paste), câu hỏi mở bối cảnh địa phương, phát hiện văn phong LLM-generated và tốc độ trả lời bất thường (< 2 giây/mục).",
        aiAugmentedEn: "Deploys multi-layered defense: hidden honeypots, paste-blocking, localized open-ended traps, LLM-response fingerprinting, and speeding cutoffs (< 2s/item).",
      },
      {
        phaseVi: "4. Kiểm soát Sai số Phương pháp chung (CMB)",
        phaseEn: "4. Common Method Bias (CMB) Control",
        traditionalVi: "Thu thập 1 đợt cắt ngang duy nhất rồi chỉ chạy Harman's single-factor test (< 50%) — dễ bị Q1 phản biện bác bỏ.",
        traditionalEn: "Single-wave collection relying solely on Harman's single-factor test (< 50%), frequently rejected at Q1.",
        aiAugmentedVi: "Thiết kế đa đợt (time-lagged) hoặc nhúng Marker Variable + dùng script tái lập tự động chạy Full Collinearity VIF (< 3.3) và ULMC/MLMV.",
        aiAugmentedEn: "Designs time-lagged waves or embedded Marker Variables paired with reproducible scripts for Full Collinearity VIF (< 3.3) and ULMC/MLMV.",
      },
      {
        phaseVi: "5. Làm sạch & Chẩn đoán Dữ liệu Đa biến",
        phaseEn: "5. Multivariate Data Cleaning & Diagnostics",
        traditionalVi: "Lọc thủ công trên Excel/SPSS các dòng thiếu dữ liệu và straight-lining cơ bản.",
        traditionalEn: "Manual Excel/SPSS screening for missing values and basic straight-lining.",
        aiAugmentedVi: "Kết hợp chỉ số LongString, Intra-individual Response Variability (IRV), Khoảng cách Mahalanobis D² và thuật toán Isolation Forest để phát hiện mẫu trả lời cẩu thả tinh vi.",
        aiAugmentedEn: "Combines LongString, Intra-individual Response Variability (IRV), Mahalanobis D², and Isolation Forest anomaly detection for rigorous careless-response screening.",
      },
      {
        phaseVi: "6. Mã hóa Câu hỏi mở & Khai báo Minh bạch AI",
        phaseEn: "6. Open-Ended Coding & AAPOR/COPE AI Disclosure",
        traditionalVi: "Đọc tay hàng trăm câu trả lời mở tốn thời gian hoặc bỏ qua hoàn toàn dữ liệu định tính đi kèm.",
        traditionalEn: "Time-consuming manual reading of verbatim comments or discarding open-ended responses altogether.",
        aiAugmentedVi: "LLM tự động phân cụm chủ đề và gán nhãn cảm xúc cho hàng nghìn câu trả lời mở, thẩm định chéo trên tập vàng nhân công (n ≥ 200, κ ≥ 0.80) kèm mục Khai báo AI chuẩn COPE/AAPOR.",
        aiAugmentedEn: "LLM-assisted topic clustering and sentiment coding across thousands of verbatim comments, validated on a human gold standard (n ≥ 200, κ ≥ 0.80) with COPE/AAPOR disclosure.",
      },
    ],
    aiBreakthroughVi:
      "AI tái cấu trúc toàn bộ vòng đời Total Survey Error (TSE): từ kiểm toán câu chữ & tiền kiểm định Silicon Sampling, phòng vệ thế hệ bot LLM mới, làm sạch đa biến bằng Isolation Forest đến mã hóa hàng nghìn câu hỏi mở có kiểm định nhân công.",
    aiBreakthroughEn:
      "AI reshapes the entire Total Survey Error (TSE) lifecycle—from wording audits and silicon-sample pre-testing to defending against LLM survey bots, ML anomaly screening, and validated open-ended coding.",
    traditionalTools: ["Qualtrics", "SurveyMonkey", "SPSS", "R (psych, careless, lavaan)"],
    aiTools: ["Claude / ChatGPT (Item Audit & Silicon Pre-test)", "Python (scikit-learn Isolation Forest)", "Qualtrics Fraud Detection"],
    q1PitfallsVi: [
      "TUYỆT ĐỐI KHÔNG dùng dữ liệu giả lập (Synthetic / Silicon Samples) thay thế hoặc độn thêm vào mẫu người thật trong kiểm định giả thuyết — đây là hành vi bịa đặt dữ liệu gây rút bài.",
      "Chỉ dựa vào 1 câu Attention Check cơ bản không còn đủ vì bot LLM năm 2025–2026 có thể vượt qua dễ dàng; cần kết hợp đa chỉ báo (tốc độ, paste-log, Mahalanobis D², câu mở địa phương).",
      "Bỏ qua kiểm định sai số phương pháp chung nâng cao (Full Collinearity VIF / Marker Variable) và không khai báo minh bạch vai trò AI theo chuẩn COPE/AAPOR.",
    ],
    q1PitfallsEn: [
      "NEVER substitute or pad real human participants with LLM synthetic/silicon responses in empirical hypothesis testing—this constitutes data fabrication.",
      "Basic single attention checks are now easily bypassed by LLM survey bots; deploy multi-indicator screening (speeding, paste detection, Mahalanobis D², localized open text).",
      "Relying solely on Harman's single-factor test for CMB or omitting transparent COPE/AAPOR AI usage disclosure.",
    ],
    relatedDictTerms: [
      { id: "common-method-bias", label: "Common Method Bias" },
      { id: "construct-validity", label: "Construct Validity" },
    ],
    relatedAiRoute: {
      href: "/ai-nghien-cuu/hoach-dinh",
      labelVi: "Hoạch định AI cho đề tài khảo sát",
      labelEn: "Plan AI for survey study",
    },
  },
  {
    slug: "cb-sem-pls-sem",
    code: "02",
    group: "quantitative",
    nameVi: "Mô hình Phương trình Cấu trúc (CB-SEM & PLS-SEM)",
    nameEn: "Structural Equation Modeling (CB-SEM & PLS-SEM)",
    shortName: "CB/PLS-SEM",
    aiShiftLevel: "accelerate",
    goalTags: ["test-model"],
    dataTags: ["survey", "panel-secondary"],
    summaryVi:
      "Ước lượng đồng thời mô hình đo lường (biến tiềm ẩn) và mô hình cấu trúc (các đường dẫn nhân quả phức tạp gồm trung gian và điều tiết).",
    summaryEn:
      "Simultaneously estimates latent measurement models and complex structural path networks including mediation and moderation.",
    whenToUseVi:
      "CB-SEM phù hợp kiểm định lý thuyết khẳng định (model fit); PLS-SEM phù hợp dự báo, mô hình phức tạp nhiều biến tiềm ẩn hoặc dữ liệu không chuẩn.",
    whenToUseEn:
      "Use CB-SEM for theory confirmation and covariance fit; use PLS-SEM for prediction, complex models, formative constructs, or non-normal data.",
    seminalCitations: [
      "Hair, J. F., Hult, G. T. M., Ringle, C. M., & Sarstedt, M. (2022). A primer on partial least squares structural equation modeling (PLS-SEM) (3rd ed.). Sage.",
      "Kline, R. B. (2023). Principles and practice of structural equation modeling (5th ed.). Guilford Press.",
      "Henseler, J., Ringle, C. M., & Sarstedt, M. (2015). A new criterion for assessing discriminant validity in variance-based SEM. JAMS, 43(1), 115–135.",
      "Shmueli, G., Sarstedt, M., Hair, J. F., Cheah, J.-H., Ting, H., Vaithilingam, S., & Ringle, C. M. (2019). Predictive model assessment in PLS-SEM: Guidelines for using PLSpredict. European Journal of Marketing, 53(11), 2322–2347.",
      "Sharma, P. N., Liengaard, B. D., Hair, J. F., Sarstedt, M., & Ringle, C. M. (2023). Predictive model assessment and selection in composite-based modeling using PLS-SEM: Extensions and guidelines for using CVPAT. European Journal of Marketing, 57(6), 1662–1677.",
    ],
    workflowComparison: [
      {
        phaseVi: "1. Chọn CB-SEM vs. PLS-SEM & Đặc tả Reflective/Formative",
        phaseEn: "1. CB-SEM vs. PLS-SEM Selection & Measurement Spec",
        traditionalVi: "Thường chọn theo thói quen phần mềm (AMOS hay SmartPLS) và bỏ qua kiểm định CTA-PLS cho biến bậc cao / formative.",
        traditionalEn: "Often chosen by software habit (AMOS vs. SmartPLS) while skipping empirical CTA-PLS checks.",
        aiAugmentedVi: "Dùng ma trận quyết định chuẩn Hair et al. (2022) & Kline (2023), AI sinh nhanh cú pháp `seminr` / `lavaan` / Mplus kèm kiểm định CTA-PLS và đánh giá trùng lặp biến quan sát.",
        aiAugmentedEn: "Applies Hair et al. (2022)/Kline (2023) decision rules and scaffolds reproducible `seminr`/`lavaan`/Mplus syntax with CTA-PLS diagnostics.",
      },
      {
        phaseVi: "2. Thẩm định Mô hình Đo lường (Outer Model / CFA)",
        phaseEn: "2. Measurement Model & CFA Validation",
        traditionalVi: "Chỉ báo cáo Cronbach's α và Fornell-Larcker; thao tác thủ công chép từng chỉ số sang bảng Word dễ sai số.",
        traditionalEn: "Manually copying Cronbach's α and Fornell-Larcker tables into Word with transcription risk.",
        aiAugmentedVi: "Tự động xuất đầy đủ bảng Loading, CR (ρ_c, ρ_a), AVE, HTMT kèm 95% Bootstrap CI (hoặc CFA CFI/TLI/RMSEA/SRMR) trực tiếp từ R/Python sang Markdown/LaTeX.",
        aiAugmentedEn: "Automatically exports Loadings, CR (ρ_c/ρ_a), AVE, HTMT with 95% bootstrap CIs (or CFA CFI/TLI/RMSEA/SRMR) into publication-ready tables.",
      },
      {
        phaseVi: "3. Ước lượng Cấu trúc, Trung gian & Điều tiết (10.000 Bootstraps)",
        phaseEn: "3. Structural Paths, Mediation & Moderation (10k Bootstraps)",
        traditionalVi: "Chạy 500–1.000 bootstraps mặc định, khó vẽ biểu đồ độ dốc đơn giản (Simple Slopes / Johnson-Neyman) cho biến điều tiết.",
        traditionalEn: "Default 500–1,000 bootstraps with manual plotting for interaction simple slopes.",
        aiAugmentedVi: "Tự động chạy 10.000 mẫu bootstrap (BCa CI), kiểm tra Inner VIF (< 3.3), phân loại trung gian (Zhao et al., 2010) và vẽ biểu đồ tương tác Johnson-Neyman sắc nét.",
        aiAugmentedEn: "Runs 10,000 BCa bootstraps, checks inner VIF (< 3.3), classifies mediation (Zhao et al., 2010), and generates Johnson-Neyman slope plots.",
      },
      {
        phaseVi: "4. Đánh giá Dự báo Ngoài mẫu (PLSpredict & CVPAT)",
        phaseEn: "4. Out-of-Sample Predictive Assessment (PLSpredict & CVPAT)",
        traditionalVi: "Chỉ dừng ở R² trong mẫu (in-sample explanatory power) nên dễ bị phản biện Q1 chê thiếu năng lực dự báo.",
        traditionalEn: "Stopping at in-sample R² without out-of-sample predictive validation.",
        aiAugmentedVi: "Tự động hóa k-fold PLSpredict (so sánh RMSE/MAE với LM benchmark) và kiểm định CVPAT (Sharma et al., 2023) so sánh mô hình lý thuyết với chuẩn IA/LM.",
        aiAugmentedEn: "Automates k-fold PLSpredict (comparing RMSE/MAE against LM benchmarks) and CVPAT (Sharma et al., 2023) model comparisons.",
      },
      {
        phaseVi: "5. Kiểm định Độ bền Bắt buộc (Endogeneity, Nonlinear, FIMIX, MICOM)",
        phaseEn: "5. Mandatory R&R Robustness Suite (Endogeneity, FIMIX, MICOM)",
        traditionalVi: "Thường bị bỏ qua do khó cài đặt (Gaussian Copula, hiệu ứng bậc hai, FIMIX-PLS, bất biến đa nhóm MICOM 3 bước).",
        traditionalEn: "Frequently skipped due to coding friction (Gaussian copula, quadratic terms, FIMIX-PLS, 3-step MICOM).",
        aiAugmentedVi: "Sinh trọn gói mã lệnh kiểm định Gaussian Copula (Park & Gupta, 2012), phi tuyến bậc hai, FIMIX-PLS phát hiện phân khúc ẩn và MICOM 3 bước trước khi chạy MGA.",
        aiAugmentedEn: "Scaffolds complete R scripts for Gaussian Copula endogeneity, quadratic nonlinearity, FIMIX-PLS heterogeneity, and 3-step MICOM prior to MGA.",
      },
      {
        phaseVi: "6. Tích hợp Đa phương pháp (PLS-SEM + NCA / fsQCA) & Khai báo AI",
        phaseEn: "6. Multi-Method Pairing (PLS-SEM + NCA/fsQCA) & AI Disclosure",
        traditionalVi: "Chỉ kết thúc ở đường dẫn tuyến tính đối xứng, chưa chỉ ra yếu tố 'phải có' (must-have) hoặc tổ hợp điều kiện đủ.",
        traditionalEn: "Limited to symmetric net effects without must-have bottlenecks or asymmetric recipes.",
        aiAugmentedVi: "Xuất trực tiếp latent variable scores sang NCA (Richter et al., 2020) và fsQCA để tạo giá trị đóng góp vượt trội, kèm kho lưu trữ mã nguồn tái lập và khai báo AI chuẩn COPE.",
        aiAugmentedEn: "Pipes latent variable scores straight into NCA (Richter et al., 2020) and fsQCA with archived reproducible scripts and COPE-aligned AI disclosure.",
      },
    ],
    aiBreakthroughVi:
      "AI xóa bỏ hoàn toàn rào cản lập trình R (`seminr`/`lavaan`) giúp nhà nghiên cứu chạy trọn bộ kiểm định Q1 mới nhất (HTMT 95% CI, PLSpredict/CVPAT, Gaussian Copula, FIMIX-PLS, MICOM 3 bước và kết hợp NCA/fsQCA) trong một quy trình tái lập duy nhất.",
    aiBreakthroughEn:
      "Eliminates scripting barriers in R (`seminr`/`lavaan`), enabling routine Q1 execution of HTMT CIs, PLSpredict/CVPAT, Gaussian Copula, FIMIX-PLS, 3-step MICOM, and hybrid NCA/fsQCA pipelines.",
    traditionalTools: ["SmartPLS 4", "R (seminr, lavaan, cSEM)", "Mplus", "AMOS"],
    aiTools: ["Claude / ChatGPT (seminr/lavaan/Mplus scripts)", "GitHub Copilot", "R NCA & QCA pipeline"],
    q1PitfallsVi: [
      "TUYỆT ĐỐI KHÔNG dùng AI cắt gọt/thêm bớt mũi tên theo p-value (HARKing / p-hacking) hoặc bỏ biến quan sát tùy tiện không có lý do lý thuyết đo lường.",
      "Không chép diễn giải hệ số do AI viết nếu chưa đối chiếu chính xác từng con số β, t-value, p-value và khoảng tin cậy Bootstrap trong output gốc của phần mềm.",
      "Không suy diễn quan hệ nhân quả tuyệt đối từ mô hình SEM trên dữ liệu khảo sát cắt ngang 1 đợt — phải kiểm định nội sinh (Gaussian Copula) và nêu rõ giới hạn.",
    ],
    q1PitfallsEn: [
      "NEVER use AI to iteratively prune/add structural paths by p-values (HARKing/p-hacking) or drop indicators without theoretical justification.",
      "Always verify every path coefficient, t-value, and bootstrap CI against raw software output before accepting AI-drafted prose.",
      "Do not overclaim causality from cross-sectional SEM—run Gaussian Copula endogeneity checks and calibrate causal wording.",
    ],
    relatedDictTerms: [
      { id: "heterotrait-monotrait-ratio-of-correlations-htmt", label: "HTMT Ratio" },
      { id: "reflective-vs-formative", label: "Reflective vs. Formative" },
    ],
    relatedAiRoute: {
      href: "/ai-nghien-cuu/prompt",
      labelVi: "Lấy prompt viết code SEM",
      labelEn: "Get SEM coding prompt",
    },
  },
  {
    slug: "multivariate-multilevel-regression",
    code: "03",
    group: "quantitative",
    nameVi: "Hồi quy Đa biến & Mô hình Đa tầng (OLS, Logit, HLM)",
    nameEn: "Multivariate & Multilevel Regression (OLS, Logit, HLM)",
    shortName: "Regression/HLM",
    aiShiftLevel: "augment",
    goalTags: ["test-model"],
    dataTags: ["panel-secondary", "survey"],
    summaryVi:
      "Phân tích mối liên hệ tuyến tính/phi tuyến giữa biến phụ thuộc và nhiều biến giải thích, hoặc dữ liệu lồng nhau nhiều cấp (nhân viên trong công ty).",
    summaryEn:
      "Models linear, binary/count, or hierarchically nested relationships (e.g., employees nested within firms or schools).",
    whenToUseVi:
      "Dùng khi biến đo lường quan sát trực tiếp, dữ liệu có cấu trúc lồng cấp (ICC đáng kể) hoặc cần ước lượng xác suất sự kiện (Logit/Probit).",
    whenToUseEn:
      "Ideal when variables are directly observed, data are hierarchically nested (meaningful ICC), or outcomes are binary/ordinal/count.",
    seminalCitations: [
      "Wooldridge, J. M. (2010). Econometric analysis of cross section and panel data (2nd ed.). MIT Press.",
      "Raudenbush, S. W., & Bryk, A. S. (2002). Hierarchical linear models: Applications and data analysis methods (2nd ed.). Sage.",
      "Cinelli, C., Forney, A., & Pearl, J. (2024). A crash course in good and bad controls. Sociological Methods & Research, 53(3), 1071–1104.",
      "Oster, E. (2019). Unobservable selection and coefficient stability: Theory and evidence. Journal of Business & Economic Statistics, 37(2), 187–204.",
      "Enders, C. K., & Tofighi, D. (2007). Centering predictor variables in cross-sectional multilevel models: A new look at an old issue. Psychological Methods, 12(2), 121–138.",
    ],
    workflowComparison: [
      {
        phaseVi: "1. Chọn Mô hình (OLS / Logit / Count / HLM) & Sàng lọc Bad Controls",
        phaseEn: "1. Model Family Selection & Bad-Control Audit",
        traditionalVi: "Chọn biến kiểm soát theo thói quen ('kitchen-sink') hoặc stepwise regression dễ dính Collider và p-hacking.",
        traditionalEn: "Ad-hoc kitchen-sink covariates or stepwise selection vulnerable to colliders and p-hacking.",
        aiAugmentedVi: "Kiểm toán tập biến kiểm soát theo khung Cinelli-Forney-Pearl (2024) + Causal DAG và đối chiếu Double-Selection LASSO để sàng lọc biến kiểm soát cao chiều không gây chệch suy luận.",
        aiAugmentedEn: "Audits controls via Cinelli-Forney-Pearl (2024) Causal DAG rules paired with Double-Selection LASSO for high-dimensional control sets.",
      },
      {
        phaseVi: "2. Chẩn đoán Cấu trúc Lồng cấp (ICC, DEFF) & Quy tắc Centering",
        phaseEn: "2. Multilevel Nesting (ICC/DEFF) & Centering Rules",
        traditionalVi: "Thường chạy OLS bỏ qua phân cụm tổ chức/nhóm, hoặc nhầm lẫn giữa Grand-Mean và Group-Mean Centering trong HLM.",
        traditionalEn: "Running flat OLS on clustered data or misapplying grand-mean vs. group-mean centering in HLM.",
        aiAugmentedVi: "Tự động tính Null Model → ICC(1), DEFF = 1 + (m−1)·ICC để quyết định bắt buộc dùng HLM và áp dụng đúng Group-Mean Centering cho tương tác xuyên tầng (Enders & Tofighi, 2007).",
        aiAugmentedEn: "Automates Null-Model ICC(1) and DEFF diagnostics, enforcing Group-Mean Centering for Level-1 predictors and cross-level interactions (Enders & Tofighi, 2007).",
      },
      {
        phaseVi: "3. Ước lượng Sai số Chuẩn Vững / Cụm & Hiệu ứng Biên (AME)",
        phaseEn: "3. Robust/Clustered SEs & Average Marginal Effects",
        traditionalVi: "Báo cáo sai số chuẩn mặc định (OLS) hoặc chỉ đọc hệ số log-odds thô trong Logit/Probit gây sai lệch so sánh giữa các mô hình.",
        traditionalEn: "Reporting default homoskedastic SEs or raw Logit log-odds that cannot be compared across nested models.",
        aiAugmentedVi: "Tự động sinh script `fixest` / `marginaleffects` / `lme4` tính HC3 / Cluster-Robust SE và quy đổi toàn bộ Logit/Poisson sang Average Marginal Effects (AME) kèm biểu đồ tương tác.",
        aiAugmentedEn: "Scaffolds `fixest`/`marginaleffects`/`lme4` code outputting HC3/cluster-robust SEs, Average Marginal Effects (AME), and interaction margin plots.",
      },
      {
        phaseVi: "4. Kiểm tra Phi tuyến & Tương tác Ẩn bằng Machine Learning (SHAP / GAM)",
        phaseEn: "4. Nonlinearity & Hidden-Interaction Audit (SHAP / GAM)",
        traditionalVi: "Mặc định quan hệ là tuyến tính tuyệt đối, dễ bỏ sót hiệu ứng chữ U hoặc tương tác bất đối xứng.",
        traditionalEn: "Assuming strict linearity and missing U-shaped or asymmetric interaction patterns.",
        aiAugmentedVi: "Chạy song song Random Forest/XGBoost + SHAP Dependence Plots (chỉ dùng làm bước chẩn đoán khám phá) để phát hiện điểm uốn phi tuyến trước khi đặc tả chính thức trong hồi quy giải thích.",
        aiAugmentedEn: "Runs Random Forest/XGBoost + SHAP dependence plots strictly as exploratory diagnostics to detect nonlinearity before parametric specification.",
      },
      {
        phaseVi: "5. Kiểm định Độ bền R&R (Oster Bounds & Specification Curve)",
        phaseEn: "5. R&R Robustness (Oster Bounds & Specification Curve)",
        traditionalVi: "Chỉ chạy 1–2 mô hình phụ thủ công nên dễ bị phản biện số 2 nghi ngờ chọn lọc mô hình (cherry-picking).",
        traditionalEn: "Running 1–2 manual robustness regressions easily criticized as cherry-picking.",
        aiAugmentedVi: "Tự động hóa kiểm định độ nhạy biến bị bỏ sót Oster (2019) δ-bounds / Cinelli-Hazlett `sensemakr` và Multiverse Specification Curve trên toàn bộ lưới kiểm soát hợp lệ.",
        aiAugmentedEn: "Automates Oster (2019) δ-bounds / `sensemakr` sensitivity analyses and multiverse specification curves across valid control sets.",
      },
      {
        phaseVi: "6. Tự động hóa Bảng Chuẩn Q1 (`modelsummary` / `esttab`) & Khai báo AI",
        phaseEn: "6. Automated Publication Tables & AI Disclosure",
        traditionalVi: "Gõ tay hàng trăm hệ số và dấu sao vào Word dẫn đến sai lệch số lẻ giữa văn bản và bảng.",
        traditionalEn: "Manually typing hundreds of coefficients and stars into Word, risking transcription errors.",
        aiAugmentedVi: "Xuất trực tiếp bảng hồi quy nhiều cột (Model 1 → Model 5) chuẩn APA/AER qua `modelsummary`/`etable`/`esttab`, kèm nhật ký tái lập mã nguồn và khai báo AI chuẩn COPE.",
        aiAugmentedEn: "Exports multi-column regression tables directly via `modelsummary`/`etable`/`esttab` with archived scripts and COPE-aligned AI disclosure.",
      },
    ],
    aiBreakthroughVi:
      "AI kết hợp sức mạnh giải thích chặt chẽ của kinh tế lượng (OLS, Logit AME, HLM) với công cụ chẩn đoán học máy (Double-Selection LASSO, SHAP phát hiện phi tuyến, `sensemakr` Oster bounds và Specification Curve) trong một pipeline hoàn toàn tái lập.",
    aiBreakthroughEn:
      "Unites interpretable econometric regression (OLS, Logit AME, HLM) with ML diagnostics (Double-Selection LASSO, SHAP nonlinearity checks, `sensemakr` bounds, and specification curves).",
    traditionalTools: ["R (lme4, fixest, marginaleffects)", "Stata (reghdfe, mixed, margins)", "Python (statsmodels)", "SPSS"],
    aiTools: ["Claude / ChatGPT (R/Stata/modelsummary)", "scikit-learn & SHAP (diagnostics)", "Double-Selection LASSO"],
    q1PitfallsVi: [
      "Đưa biến hậu can thiệp (Mediator) hoặc biến hội tụ (Collider) vào làm biến kiểm soát (Bad Controls) — làm đảo dấu hoặc bóp méo hệ số chính.",
      "Dùng AI chạy hồi quy từng bước (Stepwise) hoặc chọn tập biến kiểm soát chỉ để tối ưu p < 0.05 (p-hacking / Specification Search).",
      "Bỏ qua cấu trúc lồng cấp (ICC ≥ 0.05) khi dùng OLS thường hoặc ngộ nhận độ quan trọng đặc trưng ML (SHAP/Feature Importance) là ước lượng nhân quả.",
    ],
    q1PitfallsEn: [
      "Including post-treatment mediators or colliders as covariates (Bad Controls), severely distorting or flipping causal estimates.",
      "Using AI for automated stepwise selection or p-value-driven specification searching (p-hacking).",
      "Ignoring nested clustering (ICC ≥ 0.05) in flat OLS or mistaking ML SHAP feature importance for causal regression effects.",
    ],
    relatedDictTerms: [{ id: "endogeneity", label: "Endogeneity" }],
    relatedAiRoute: {
      href: "/ai-nghien-cuu/prompt",
      labelVi: "Prompt kiểm lỗi mã hồi quy",
      labelEn: "Regression debug prompt",
    },
  },
  {
    slug: "scale-development-psychometrics",
    code: "04",
    group: "quantitative",
    nameVi: "Phát triển Thang đo & Trắc lượng Tâm lý (EFA, CFA, IRT)",
    nameEn: "Scale Development & Psychometrics (EFA, CFA, IRT)",
    shortName: "Scale Dev / IRT",
    aiShiftLevel: "augment",
    goalTags: ["explore", "test-model"],
    dataTags: ["survey"],
    summaryVi:
      "Quy trình chuẩn hóa xây dựng và thẩm định một thang đo khái niệm mới từ định nghĩa nội dung đến kiểm định độ tin cậy và giá trị hội tụ/phân biệt.",
    summaryEn:
      "Systematic process for creating and validating new measurement instruments from domain definition to reliability and validity testing.",
    whenToUseVi:
      "Cần thiết khi nghiên cứu giới thiệu một khái niệm mới hoặc điều chỉnh sâu thang đo trong bối cảnh văn hóa/ngôn ngữ mới (như Việt Nam).",
    whenToUseEn:
      "Required when introducing a novel construct or substantively adapting a scale across cultural and linguistic contexts.",
    seminalCitations: [
      "DeVellis, R. F., & Thorpe, C. T. (2021). Scale development: Theory and applications (5th ed.). Sage.",
      "MacKenzie, S. B., Podsakoff, P. M., & Podsakoff, N. P. (2011). Construct measurement and validation procedures in MIS and behavioral research. MIS Quarterly, 35(2), 293–334.",
      "Colquitt, J. A., Sabey, T. B., Rodell, J. B., & Hill, E. T. (2019). Content validation guidelines: Evaluation criteria for definitional correspondence and distinctiveness. Journal of Applied Psychology, 104(10), 1243–1265.",
      "Boateng, G. O., Neilands, T. B., Frongillo, E. A., Melgar-Quiñonez, H. R., & Young, S. L. (2018). Best practices for developing and validating scales for health, social, and behavioral research: A primer. Frontiers in Public Health, 6, 149.",
      "Wulff, D. U., & Mata, R. (2025). Semantic embeddings reveal and address taxonomic incommensurability in psychological measurement. Nature Human Behaviour, 9, 944–954.",
    ],
    workflowComparison: [
      {
        phaseVi: "1. Định nghĩa Miền Khái niệm & Sàng lọc Jangle Fallacy (Embeddings)",
        phaseEn: "1. Domain Specification & Embedding Jangle-Fallacy Audit",
        traditionalVi: "Đọc tổng quan thủ công để định nghĩa khái niệm; rất dễ đặt tên mới cho thang đo đã tồn tại (Jangle Fallacy).",
        traditionalEn: "Manual literature scoping prone to overlooking semantically redundant existing scales (Jangle Fallacy).",
        aiAugmentedVi: "Dùng Sentence Transformers Embeddings đo độ tương đồng cosine giữa bộ câu hỏi dự thảo và các khái niệm vệ tinh (orbiting constructs) ngay trên giấy trước khi phát khảo sát (Wulff & Mata, 2025).",
        aiAugmentedEn: "Uses Sentence Transformer embeddings to compute semantic cosine overlap against orbiting scales prior to fielding (Wulff & Mata, 2025).",
      },
      {
        phaseVi: "2. Khởi tạo Item Pool & Thẩm định Nội dung Định lượng (p_sa, c_sv, CVI)",
        phaseEn: "2. Item Pool Generation & Quantitative Content Validation",
        traditionalVi: "Tự viết 30–50 câu hỏi rồi mất nhiều tuần tổng hợp đánh giá CVR/I-CVI thủ công từ hội đồng chuyên gia.",
        traditionalEn: "Manually drafting 30–50 items and spending weeks collating expert I-CVI/CVR spreadsheets.",
        aiAugmentedVi: "Dùng LLM mở rộng biến thể câu chữ trung lập (kèm lọc câu kép/dẫn dắt), sau đó hội đồng chuyên gia người đánh giá định lượng theo khung Colquitt et al. (2019: p_sa, c_sv) và I-CVI/S-CVI tự động.",
        aiAugmentedEn: "LLMs diversify neutral candidate wording while human SMEs score Colquitt et al. (2019) p_sa/c_sv and I-CVI/S-CVI via automated scripts.",
      },
      {
        phaseVi: "3. Phân tích Nhân tố Khám phá (EFA — Sample 1) & Horn's Parallel Analysis",
        phaseEn: "3. Exploratory Factor Analysis (Sample 1) & Parallel Analysis",
        traditionalVi: "Thường dùng sai quy tắc Kaiser Eigenvalue > 1 và xoay trực giao Varimax dù các nhân tố tâm lý có tương quan nhau.",
        traditionalEn: "Relying on outdated Eigenvalue > 1 and orthogonal Varimax rotation despite correlated psychological factors.",
        aiAugmentedVi: "Tự động hóa script R (`psych::fa.parallel`) chạy Horn's Parallel Analysis, KMO/Bartlett, xoay xiên (Oblimin/Promax) và sàng lọc cross-loading trên Mẫu 1 độc lập (n ≥ 200).",
        aiAugmentedEn: "Scripts Horn's Parallel Analysis (`psych::fa.parallel`), KMO/Bartlett, oblique rotation (Oblimin/Promax), and cross-loading screening on independent Sample 1.",
      },
      {
        phaseVi: "4. Phân tích Nhân tố Khẳng định (CFA — Sample 2) & McDonald's ω",
        phaseEn: "4. Confirmatory Factor Analysis (Sample 2) & McDonald's ω",
        traditionalVi: "Chạy CFA trên cùng 1 tập dữ liệu EFA (lỗi overfit kinh điển) và chỉ báo cáo Cronbach's α.",
        traditionalEn: "Running CFA on the same EFA dataset (severe overfitting) and reporting only Cronbach's α.",
        aiAugmentedVi: "Chạy CFA vững (`lavaan` MLR/WLSMV) trên Mẫu 2 độc lập (n ≥ 250–300), báo cáo đồng thời McDonald's ω, CR, AVE, HTMT 95% CI và so sánh mô hình cạnh tranh (1-factor vs. Multi-factor).",
        aiAugmentedEn: "Estimates robust MLR/WLSMV CFA on independent Sample 2 (n ≥ 250–300), reporting McDonald's ω, CR, AVE, HTMT CIs, and nested model comparisons.",
      },
      {
        phaseVi: "5. Trắc lượng Hiện đại (IRT / Graded Response Model) & Rút gọn Thang đo",
        phaseEn: "5. Item Response Theory (GRM / Rasch) & Short-Form Optimization",
        traditionalVi: "Chỉ dựa vào Lý thuyết Trắc nghiệm Cổ điển (CTT) nên không biết từng câu hỏi phân biệt tốt ở mức năng lực nào.",
        traditionalEn: "Relying purely on Classical Test Theory (CTT) without item-level discrimination or difficulty curves.",
        aiAugmentedVi: "Chạy `mirt` Graded Response Model (GRM) vẽ đường cong thông tin mục hỏi (IIC/TIC), kiểm tra Differential Item Functioning (DIF) và tối ưu hóa thang đo rút gọn (Short-Form).",
        aiAugmentedEn: "Fits `mirt` Graded Response Models (GRM) for Item/Test Information Curves, DIF checks, and psychometric short-form optimization.",
      },
      {
        phaseVi: "6. Bất biến Đo lường (Invariance), Giá trị Mạng lưới (Nomological) & Khai báo AI",
        phaseEn: "6. Measurement Invariance, Nomological Validity & AI Disclosure",
        traditionalVi: "Bỏ qua bất biến đo lường đa nhóm và giá trị gia tăng (Incremental Validity) vượt lên thang đo cũ.",
        traditionalEn: "Omitting multigroup invariance and incremental validity over established measures.",
        aiAugmentedVi: "Tự động hóa chuỗi bất biến Configural → Metric → Scalar (ΔCFI ≤ 0.010), kiểm định giá trị gia tăng (ΔR² trên Mẫu 3) và khai báo minh bạch vai trò AI (Item audit / Embeddings — không dùng dữ liệu giả lập).",
        aiAugmentedEn: "Automates Configural → Metric → Scalar invariance (ΔCFI ≤ 0.010), Sample-3 incremental validity (ΔR²), and transparent AI usage disclosure.",
      },
    ],
    aiBreakthroughVi:
      "Kết hợp **Semantic Embeddings** (phát hiện Jangle Fallacy ngay trên giấy) với chuỗi tự động hóa **EFA Parallel Analysis → CFA MLR → IRT Graded Response Model → Measurement Invariance** giúp nâng tầm thang đo lên chuẩn tạp chí Q1 hàng đầu (*JAP, ORM, MISQ*).",
    aiBreakthroughEn:
      "Unites **Semantic Embeddings** (pre-fielding Jangle-fallacy detection) with reproducible **Parallel Analysis → MLR CFA → IRT GRM → Invariance** pipelines targeting top Q1 standards (*JAP, ORM, MISQ*).",
    traditionalTools: ["R (psych, lavaan, mirt, semTools)", "Mplus", "SPSS"],
    aiTools: ["Python (Sentence Transformers / cosine audit)", "Claude / ChatGPT (item & R script audit)"],
    q1PitfallsVi: [
      "TUYỆT ĐỐI KHÔNG chạy EFA và CFA trên cùng một bộ dữ liệu — bắt buộc tách tối thiểu 2–3 mẫu độc lập (EFA, CFA, Nomological/Incremental).",
      "Không thay thế hội đồng chuyên gia người bằng LLM trong bước thẩm định nội dung chính thức (CVI / Colquitt p_sa, c_sv) và không dùng dữ liệu giả lập để ước lượng hệ số tải/IRT.",
      "Không dừng ở Cronbach's Alpha — Q1 yêu cầu McDonald's ω, Horn's Parallel Analysis, HTMT và kiểm định giá trị gia tăng (Incremental Validity) để bác bỏ Jangle Fallacy.",
    ],
    q1PitfallsEn: [
      "NEVER run EFA and CFA on the same sample—always use at least 2–3 independent samples (EFA, CFA, Nomological/Incremental).",
      "Never substitute LLMs for human SMEs in formal content validation (CVI / Colquitt p_sa, c_sv) or use synthetic responses for factor/IRT estimation.",
      "Go beyond Cronbach's α: report McDonald's ω, Horn's Parallel Analysis, HTMT, and Incremental Validity to refute Jangle Fallacy.",
    ],
    relatedDictTerms: [
      { id: "construct-validity", label: "Construct Validity" },
      { id: "mcdonalds-omega-omega-total-hierarchical", label: "McDonald's ω vs. α" },
    ],
    relatedAiRoute: {
      href: "/ai-nghien-cuu/cong-cu",
      labelVi: "Tìm công cụ hỗ trợ đo lường",
      labelEn: "Find psychometric AI tools",
    },
  },
  {
    slug: "panel-time-series",
    code: "05",
    group: "quantitative",
    nameVi: "Dữ liệu Bảng & Chuỗi thời gian (FE/RE, GMM, VAR/ARDL)",
    nameEn: "Panel Data & Time-Series Analysis",
    shortName: "Panel / TS",
    aiShiftLevel: "augment",
    goalTags: ["test-model", "causal"],
    dataTags: ["panel-secondary"],
    summaryVi:
      "Phân tích dữ liệu theo dõi nhiều đơn vị (doanh nghiệp, quốc gia) qua nhiều kỳ thời gian nhằm kiểm soát đặc tính không quan sát bất biến và động lực trễ.",
    summaryEn:
      "Analyzes repeated observations across entities and time to control unobserved heterogeneity and dynamic lag structures.",
    whenToUseVi:
      "Phổ biến nhất trong Tài chính, Kinh tế vĩ mô, Kế toán và Chiến lược khi khai thác dữ liệu báo cáo tài chính/World Bank theo năm hoặc quý.",
    whenToUseEn:
      "Standard in Finance, Macroeconomics, Accounting, and Strategy using firm-year or country-quarter archival panels.",
    seminalCitations: [
      "Arellano, M., & Bond, S. (1991). Some tests of specification for panel data: Monte Carlo evidence and an application to employment equations. Review of Economic Studies, 58(2), 277–297.",
      "Blundell, R., & Bond, S. (1998). Initial conditions and moment restrictions in dynamic panel data models. Journal of Econometrics, 87(1), 115–143.",
      "Roodman, D. (2009). How to do xtabond2: An introduction to difference and system GMM in Stata. The Stata Journal, 9(1), 86–136.",
      "Pesaran, M. H., Shin, Y., & Smith, R. J. (2001). Bounds testing approaches to the analysis of level relationships. Journal of Applied Econometrics, 16(3), 289–326.",
      "Driscoll, J. C., & Kraay, A. C. (1998). Consistent covariance matrix estimation with spatially dependent panel data. Review of Economics and Statistics, 80(4), 549–560.",
    ],
    workflowComparison: [
      {
        phaseVi: "1. Ghép dữ liệu đa nguồn, Winsorize & Kiểm tra Mất cân bằng",
        phaseEn: "1. Multi-Source Panel Merging, Winsorizing & Balance Audit",
        traditionalVi: "Ghép tay nhiều file Excel BCTC / World Bank / ESG rất dễ lệch mã cổ phiếu, lệch năm tài chính và mất dấu mẫu loại.",
        traditionalEn: "Manual Excel merges across financials, ESG, and macro sources prone to ID/year mismatches.",
        aiAugmentedVi: "AI sinh pipeline Python/R tái lập: ghép chuẩn hóa theo `(firm_id, year)`, winsorize 1%–99% (chỉ trên từng cửa sổ nếu dự báo), kiểm tra gap năm và tạo nhật ký lọc mẫu minh bạch.",
        aiAugmentedEn: "AI scripts reproducible Python/R merges by `(firm_id, year)`, 1%–99% winsorizing, gap detection, and transparent sample-attrition logs.",
      },
      {
        phaseVi: "2. Chẩn đoán Cấu trúc Bảng (N vs. T), Pesaran CD & Nghiệm đơn vị",
        phaseEn: "2. Panel Geometry (N vs. T), Pesaran CD & Unit-Root Tests",
        traditionalVi: "Bỏ qua phụ thuộc chéo (Cross-Sectional Dependence) và chạy kiểm định nghiệm đơn vị thế hệ 1 (LLC/IPS) bị sai lệch kích thước kiểm định.",
        traditionalEn: "Ignoring cross-sectional dependence and running first-generation LLC/IPS unit-root tests with size distortion.",
        aiAugmentedVi: "Tự động chọn đúng nhánh mô hình theo tỷ lệ N/T: kiểm định Pesaran CD trước → nếu p < 0.05 dùng nghiệm đơn vị thế hệ 2 (Pesaran CIPS) và đồng liên kết Westerlund.",
        aiAugmentedEn: "Automatically routes by N/T geometry: runs Pesaran CD first -> switches to 2nd-generation Pesaran CIPS unit roots and Westerlund cointegration when CD is present.",
      },
      {
        phaseVi: "3. Lựa chọn Ước lượng Chuẩn (Two-Way FE, Driscoll-Kraay, System GMM, ARDL)",
        phaseEn: "3. Estimator Selection (TWFE, Driscoll-Kraay, System GMM, ARDL)",
        traditionalVi: "Dễ mắc thiên lệch Nickell khi nhét biến trễ L.Y vào Fixed Effects (T ngắn), hoặc chạy System GMM với hàng trăm biến công cụ không `collapse`.",
        traditionalEn: "Falling into Nickell bias by adding L.Y to short-T FE, or running uncollapsed System GMM with instrument proliferation.",
        aiAugmentedVi: "Tự động sinh script `fixest` / `reghdfe` / `xtabond2` có `collapse`, kiểm tra cận kẹp Bond (2002: FE < GMM < OLS), Hansen J ∈ [0.10, 0.90] và Driscoll-Kraay SE cho phụ thuộc chéo.",
        aiAugmentedEn: "Scaffolds `fixest`/`reghdfe`/`xtabond2` with collapsed instruments, Bond (2002) bracket checks, Hansen J in [0.10, 0.90], and Driscoll-Kraay SEs.",
      },
      {
        phaseVi: "4. Khai thác Biến Phi cấu trúc từ BCTC / Tin tức bằng NLP/LLM",
        phaseEn: "4. Extracting Panel Variables from Filings/News via NLP/LLM",
        traditionalVi: "Chỉ dùng các tỷ số tài chính truyền thống (ROA, Tobin's Q, Leverage) sẵn có trên Compustat/FiinPro.",
        traditionalEn: "Restricted to conventional archival ratios (ROA, Tobin's Q, Leverage) from Compustat/Datastream.",
        aiAugmentedVi: "Trích xuất chỉ số mới (AI Exposure, Climate Risk, ESG Tone) từ Báo cáo Thường niên / Earnings Calls bằng LLM (thẩm định trên tập vàng nhân công n ≥ 200) rồi ghép vào dữ liệu bảng theo năm.",
        aiAugmentedEn: "Extracts novel firm-year indicators (AI exposure, climate risk, tone) from 10-Ks/annual reports via human-validated LLMs and merges into the panel.",
      },
      {
        phaseVi: "5. Đối chiếu Dự báo Ngoài mẫu (Rolling / Expanding Window ML)",
        phaseEn: "5. Chronological Out-of-Sample ML Benchmarking",
        traditionalVi: "Chỉ đánh giá độ khớp trong mẫu (R²), hoặc chia ngẫu nhiên train/test gây rò rỉ dữ liệu tương lai (Look-Ahead Bias).",
        traditionalEn: "Relying only on in-sample R² or applying random splits that leak future information.",
        aiAugmentedVi: "Chạy Expanding/Rolling Window Validation đối chiếu kinh tế lượng (FE/AR/VAR) với XGBoost/LightGBM/LSTM bằng Out-of-Sample R² và kiểm định Diebold-Mariano (DM test).",
        aiAugmentedEn: "Runs strict Expanding/Rolling Window CV comparing econometric baselines against XGBoost/LightGBM/LSTM via OOS R² and Diebold-Mariano tests.",
      },
      {
        phaseVi: "6. Bộ Kiểm định Độ bền R&R & Khai báo Minh bạch AI",
        phaseEn: "6. R&R Robustness Suite & Transparent AI Disclosure",
        traditionalVi: "Chép tay bảng hồi quy 5–6 cột sang Word và thiếu kiểm định cụm 2 chiều hay thay thế thước đo.",
        traditionalEn: "Manual table transcription and incomplete alternative-proxy or two-way clustering checks.",
        aiAugmentedVi: "Tự động xuất bảng chuẩn tài chính/kinh tế (`etable`/`esttab`), chạy batch kiểm định trễ L.X, cụm 2 chiều (firm + year), thay thước đo Y và khai báo AI chuẩn COPE.",
        aiAugmentedEn: "Auto-exports journal-grade tables (`etable`/`esttab`), batches lagged-X, two-way clustering, and proxy-swap checks with COPE AI disclosure.",
      },
    ],
    aiBreakthroughVi:
      "AI mở rộng dữ liệu bảng theo 2 trục đột phá: (1) Tạo biến firm-year mới từ văn bản BCTC/ESG bằng LLM được kiểm định nhân công, và (2) Đối chiếu suy diễn kinh tế lượng (FE/System GMM/ARDL) với dự báo phi tuyến ngoài mẫu theo chuẩn Rolling/Expanding Window.",
    aiBreakthroughEn:
      "Expands panel/time-series research along two frontiers: extracting validated firm-year text measures from corporate filings and benchmarking econometric estimators against chronological out-of-sample ML models.",
    traditionalTools: ["Stata (reghdfe, xtabond2, xtscc)", "R (fixest, plm, vars)", "EViews", "Python (linearmodels)"],
    aiTools: ["Python (pandas, scikit-learn, xgboost)", "Claude / ChatGPT (Stata/R scripts)", "LLM 10-K/Annual Report extraction"],
    q1PitfallsVi: [
      "Rò rỉ dữ liệu tương lai (Look-Ahead Bias): TUYỆT ĐỐI KHÔNG dùng `train_test_split` ngẫu nhiên hoặc `KFold(shuffle=True)` trên chuỗi thời gian/dữ liệu bảng — bắt buộc dùng Expanding/Rolling Window.",
      "Thiên lệch Nickell (nhét L.Y vào Fixed Effects khi T ngắn) và lạm phát biến công cụ trong System GMM (quên `collapse` làm Hansen J p = 1.000 giả tạo).",
      "Bỏ qua phụ thuộc chéo (Pesaran CD) trên bảng vĩ mô/ngành hoặc chỉ cluster 1 chiều khi có cú sốc chung theo năm (nên dùng Two-Way Cluster hoặc Driscoll-Kraay SE).",
    ],
    q1PitfallsEn: [
      "Look-ahead leakage: NEVER apply random train/test splits or shuffled K-fold on temporal panels—strictly enforce chronological Expanding/Rolling windows.",
      "Nickell bias (adding L.Y to short-T FE) and System GMM instrument proliferation (omitting `collapse`, producing fake Hansen J p = 1.000).",
      "Ignoring Pesaran cross-sectional dependence or failing to apply two-way clustering / Driscoll-Kraay SEs.",
    ],
    relatedDictTerms: [{ id: "endogeneity", label: "Endogeneity" }],
    relatedAiRoute: {
      href: "/ai-nghien-cuu/hoach-dinh",
      labelVi: "Lập kế hoạch dữ liệu bảng với AI",
      labelEn: "Plan panel data workflow",
    },
  },

  // ================= 02. CAUSAL INFERENCE =================
  {
    slug: "randomized-controlled-trials",
    code: "06",
    group: "causal",
    nameVi: "Thử nghiệm Ngẫu nhiên có Đối chứng (RCT / Lab & Field)",
    nameEn: "Randomized Controlled Trials (RCTs)",
    shortName: "RCT / Exp",
    aiShiftLevel: "augment",
    goalTags: ["causal"],
    dataTags: ["survey", "panel-secondary"],
    summaryVi:
      "Thiết kế có sức thuyết phục cao về suy luận nhân quả: phân bổ ngẫu nhiên đối tượng vào nhóm can thiệp và đối chứng nhằm cô lập tác động thuần của biến X lên Y.",
    summaryEn:
      "One of the strongest designs for causal inference, randomly assigning units to treatment and control groups to isolate pure treatment effects.",
    whenToUseVi:
      "Phù hợp khi nhà nghiên cứu có thể chủ động thiết kế kịch bản/thông điệp can thiệp (A/B test, thí nghiệm hành vi người tiêu dùng, can thiệp chính sách).",
    whenToUseEn:
      "Used when researchers can actively manipulate treatments (consumer vignette experiments, A/B tests, policy field pilots).",
    seminalCitations: [
      "Gerber, A. S., & Green, D. P. (2012). Field experiments: Design, analysis, and interpretation. W. W. Norton.",
      "Shadish, W. R., Cook, T. D., & Campbell, D. T. (2002). Experimental and quasi-experimental designs for generalized causal inference. Houghton Mifflin.",
      "Lin, W. (2013). Agnostic notes on regression adjustments to experimental data: Reexamining Freedman's critique. Annals of Applied Statistics, 7(1), 295–318.",
      "de Quidt, J., Haushofer, J., & Roth, C. (2018). Measuring and bounding experimenter demand. American Economic Review, 108(11), 3266–3302.",
      "Athey, S., & Wager, G. W. (2019). Estimating treatment effects with causal forests. Annals of Statistics, 47(2), 1148–1178.",
    ],
    workflowComparison: [
      {
        phaseVi: "1. Đăng ký trước (Pre-Registration / PAP) & Mô phỏng Power",
        phaseEn: "1. Pre-Registration (OSF / AsPredicted) & Power Simulation",
        traditionalVi: "Chỉ tính cỡ mẫu cơ bản cho hiệu ứng chính, thường bỏ qua tương tác 2×2 (cần mẫu gấp 4 lần) và quên đăng ký trước.",
        traditionalEn: "Basic main-effect G*Power calculation, underpowering 2×2 interactions and omitting pre-analysis plans.",
        aiAugmentedVi: "AI sinh mã `DeclareDesign` mô phỏng Monte Carlo công suất cho hiệu ứng chính, tương tác và CUPED variance reduction, đồng thời xuất khung Pre-Analysis Plan (OSF/AsPredicted).",
        aiAugmentedEn: "Scripts `DeclareDesign` Monte Carlo power simulations for main, interaction, and CUPED-adjusted designs plus OSF/AsPredicted PAP drafts.",
      },
      {
        phaseVi: "2. Thiết kế Kịch bản Kích thích (Stimuli) Cân bằng & Chống Demand Effects",
        phaseEn: "2. Balanced AI-Assisted Stimuli & Demand-Effect Control",
        traditionalVi: "Tự viết kịch bản hoặc tự dựng ảnh quảng cáo dễ bị chênh độ dài, sắc thái cảm xúc hoặc chất lượng thị giác giữa 2 nhóm.",
        traditionalEn: "Manually authored vignettes or mockups often suffer from length, tone, or visual-polish confounds across arms.",
        aiAugmentedVi: "Dùng AI kiểm toán cân bằng độ dài từ, độ dễ đọc và sắc thái giữa Treatment vs. Control; chỉ thay đổi đúng 1 yếu tố can thiệp duy nhất và đặt Manipulation Check SAU biến kết quả Y.",
        aiAugmentedEn: "Uses AI to audit strict word-count, readability, and sentiment parity across arms, isolating a single manipulation factor with post-outcome manipulation checks.",
      },
      {
        phaseVi: "3. Kiểm tra Cân bằng Ngẫu nhiên (SRM / Balance) & Hao hụt Khác biệt",
        phaseEn: "3. Randomization Balance (SRM) & Differential Attrition",
        traditionalVi: "Chỉ chạy vài phép t-test rời rạc từng biến nền, bỏ qua Sample Ratio Mismatch (SRM) và Lee (2009) Attrition Bounds.",
        traditionalEn: "Ad-hoc individual t-tests while overlooking Sample Ratio Mismatch (SRM) and Lee (2009) attrition bounds.",
        aiAugmentedVi: "Tự động hóa kiểm định χ² Sample Ratio Mismatch, Joint F-test cân bằng ngẫu nhiên, Love Plot và tính cận Lee Bounds nếu có hao hụt khác biệt giữa các nhóm.",
        aiAugmentedEn: "Automates χ² Sample Ratio Mismatch, joint orthogonality F-tests, Love Plots, and Lee (2009) bounds whenever differential attrition occurs.",
      },
      {
        phaseVi: "4. Ước lượng ATE Chính xác Cao (Lin 2013 / CUPED) & ITT vs. LATE",
        phaseEn: "4. High-Precision ATE (Lin 2013 / CUPED) & ITT vs. LATE",
        traditionalVi: "Chỉ báo cáo hiệu trung bình thô (t-test) làm lãng phí thông tin tiền thí nghiệm và loại nhầm người không tuân thủ.",
        traditionalEn: "Simple difference-in-means ignoring baseline variance reduction or dropping non-compliers.",
        aiAugmentedVi: "Áp dụng ước lượng `estimatr::lm_lin` (Lin, 2013) / CUPED giúp giảm 20%–50% phương sai (tăng mạnh power), báo cáo song song ITT và 2SLS LATE nếu có không tuân thủ.",
        aiAugmentedEn: "Applies `estimatr::lm_lin` (Lin, 2013) / CUPED to cut variance by 20%–50%, reporting both ITT and IV/2SLS LATE under imperfect compliance.",
      },
      {
        phaseVi: "5. Khám phá Hiệu ứng Dị biệt (HTE / CATE) bằng Honest Causal Forests",
        phaseEn: "5. Heterogeneous Effects (CATE) via Honest Causal Forests",
        traditionalVi: "Tự cắt phân nhóm thủ công (nam/nữ, tuổi, thu nhập) rồi chạy hàng chục hồi quy dễ dính lỗi Multiple Testing / p-hacking.",
        traditionalEn: "Manual subgroup slicing across demographics vulnerable to multiple-testing p-hacking.",
        aiAugmentedVi: "Ứng dụng `grf::causal_forest` (Athey & Wager, 2019) với sample-splitting trung thực, kiểm định `test_calibration` và đường cong RATE/AUTOC để tìm phân khúc phản ứng mạnh nhất.",
        aiAugmentedEn: "Runs honest `grf::causal_forest` with omnibus `test_calibration` and RATE/AUTOC targeting curves to uncover valid CATE without subgroup p-hacking.",
      },
      {
        phaseVi: "6. Hiệu chỉnh Đa kiểm định (Holm / Romano-Wolf) & Khai báo AI",
        phaseEn: "6. Multiple-Testing Correction (Holm / Romano-Wolf) & AI Disclosure",
        traditionalVi: "Báo cáo p-value chưa hiệu chỉnh cho 5–10 biến kết quả cùng lúc và không khai báo công cụ AI tạo kịch bản.",
        traditionalEn: "Reporting unadjusted p-values across multiple outcomes and omitting AI stimuli disclosure.",
        aiAugmentedVi: "Tự động tính p-value hiệu chỉnh Holm-Bonferroni / Romano-Wolf, đính kèm nguyên văn kích thích ở Phụ lục và khai báo minh bạch vai trò AI (stimuli / grf).",
        aiAugmentedEn: "Computes Holm/Romano-Wolf family-wise error adjustments, archives exact stimuli in the Appendix, and discloses AI roles transparently.",
      },
    ],
    aiBreakthroughVi:
      "AI nâng cấp RCT theo 3 mũi nhọn: (1) Thiết kế kịch bản kích thích (stimuli) cân bằng tuyệt đối độ dài/giọng điệu, (2) Giảm mạnh phương sai bằng CUPED/Lin (2013) + mô phỏng `DeclareDesign`, và (3) Khám phá hiệu ứng dị biệt CATE hợp chuẩn bằng **Honest Causal Forests (`grf`)**.",
    aiBreakthroughEn:
      "Elevates RCTs across three fronts: balanced AI-audited stimuli, CUPED/Lin (2013) variance reduction with `DeclareDesign` power simulations, and honest CATE discovery via **Causal Forests (`grf`)**.",
    traditionalTools: ["Qualtrics", "oTree", "R (estimatr, DeclareDesign)", "Stata"],
    aiTools: ["R (grf - Causal Forests)", "Python (EconML / CausalML)", "Claude / ChatGPT (stimuli parity audit)"],
    q1PitfallsVi: [
      "Không đăng ký trước (Pre-Registration trên OSF/AsPredicted) trước khi chạy Causal Forests tìm nhóm hiệu ứng dị biệt (CATE).",
      "Đặt câu hỏi Manipulation Check TRƯỚC biến kết quả chính Y (gây Experimenter Demand Effects) hoặc để kịch bản nhóm xử lý dài/bóng bẩy hơn nhóm đối chứng.",
      "Đưa biến hậu can thiệp (post-treatment) vào hiệu chỉnh hiệp biến Lin/CUPED hoặc tự ý loại người không tuân thủ (phá vỡ tính ngẫu nhiên — bắt buộc báo cáo ITT).",
    ],
    q1PitfallsEn: [
      "Failing to pre-register analyses (OSF/AsPredicted) before exploring CATE heterogeneity with Causal Forests.",
      "Placing manipulation checks BEFORE primary outcome Y (priming demand effects) or allowing length/visual asymmetries across stimuli.",
      "Conditioning on post-treatment variables in CUPED/Lin adjustment or dropping non-compliers instead of reporting ITT.",
    ],
    relatedDictTerms: [{ id: "endogeneity", label: "Endogeneity" }],
    relatedAiRoute: {
      href: "/ai-nghien-cuu/khai-bao",
      labelVi: "Kiểm tra quy định ảnh/kịch bản AI",
      labelEn: "Check AI stimuli policy",
    },
  },
  {
    slug: "difference-in-differences",
    code: "07",
    group: "causal",
    nameVi: "Phương pháp Sai phân kép (DID / Staggered DID)",
    nameEn: "Difference-in-Differences (DID)",
    shortName: "DID",
    aiShiftLevel: "transform",
    goalTags: ["causal"],
    dataTags: ["panel-secondary"],
    summaryVi:
      "Ước lượng tác động nhân quả của chính sách/cú sốc bằng cách so sánh mức thay đổi trước–sau giữa nhóm chịu tác động và nhóm đối chứng.",
    summaryEn:
      "Estimates causal effects of policies or shocks by comparing pre-to-post outcome changes between treated and comparison groups.",
    whenToUseVi:
      "Khi xảy ra một sự kiện/quy định bên ngoài áp dụng cho một nhóm đơn vị tại thời điểm xác định (natural experiment).",
    whenToUseEn:
      "Ideal for natural experiments where a regulation, shock, or adoption occurs for a subset of units at known dates.",
    seminalCitations: [
      "Callaway, B., & Sant'Anna, P. H. (2021). Difference-in-differences with multiple time periods. Journal of Econometrics, 225(2), 200–230.",
      "Sun, L., & Abraham, S. (2021). Estimating dynamic treatment effects in event studies with heterogeneous treatment effects. Journal of Econometrics, 225(2), 175–199.",
      "Goodman-Bacon, A. (2021). Difference-in-differences with variation in treatment timing. Journal of Econometrics, 225(2), 254–277.",
      "Rambachan, A., & Roth, J. (2023). A more credible approach to parallel trends. Review of Economic Studies, 90(5), 2555–2591.",
      "Arkhangelsky, D., Athey, S., Hirshberg, D. A., Imbens, G. W., & Wager, S. (2021). Synthetic difference-in-differences. American Economic Review, 111(12), 4088–4118.",
    ],
    workflowComparison: [
      {
        phaseVi: "1. Kiểm tra Lịch trình Can thiệp & Phân rã Goodman-Bacon",
        phaseEn: "1. Treatment-Timing Rollout & Goodman-Bacon Audit",
        traditionalVi: "Chạy ngay hồi quy TWFE (`Y ~ Treat*Post + FE`) mà không kiểm tra xem chính sách có triển khai lệch pha qua nhiều năm hay không.",
        traditionalEn: "Running standard TWFE (`Y ~ Treat*Post + FE`) without auditing staggered adoption or forbidden comparisons.",
        aiAugmentedVi: "Tự động vẽ biểu đồ lịch trình can thiệp (`panelview`), chạy phân rã Goodman-Bacon định lượng tỷ trọng so sánh 'already-treated vs. newly-treated' để chứng minh cần bỏ TWFE.",
        aiAugmentedEn: "Automates `panelview` treatment-rollout maps and Goodman-Bacon decomposition to quantify forbidden negative-weight comparisons.",
      },
      {
        phaseVi: "2. Chọn Ước lượng Vững Lệch pha (CS-DID, Sun-Abraham, Imputation, SDID)",
        phaseEn: "2. Heterogeneity-Robust Estimators (CS, SA, Imputation, SDID)",
        traditionalVi: "Chỉ dùng 1 mô hình TWFE duy nhất nên dễ bị sai lệch dấu khi hiệu ứng động thay đổi theo thời gian.",
        traditionalEn: "Relying on a single TWFE specification biased under dynamic treatment heterogeneity.",
        aiAugmentedVi: "Sinh trọn gói mã lệnh đối chiếu song song 4 ước lượng chuẩn Q1: Callaway & Sant'Anna (`did`/`csdid`), Sun & Abraham (`fixest::sunab`), Borusyak et al. (`didimputation`) và Synthetic DID (`synthdid`).",
        aiAugmentedEn: "Scaffolds side-by-side scripts across Callaway & Sant'Anna (`did`), Sun & Abraham (`fixest::sunab`), Borusyak et al. (`didimputation`), and Synthetic DID (`synthdid`).",
      },
      {
        phaseVi: "3. Biểu đồ Event-Study Động & Kiểm định Độ nhạy HonestDiD (M̄)",
        phaseEn: "3. Dynamic Event-Study & HonestDiD Sensitivity Bounds (M-bar)",
        traditionalVi: "Chỉ nhìn mắt đồ thị event-study và tuyên bố 'pre-trend p > 0.05 là đạt' (dễ mắc lỗi low-power pre-test bias).",
        traditionalEn: "Eyeballing event-study plots and relying on underpowered binary pre-trend p > 0.05 checks.",
        aiAugmentedVi: "Tự động hóa `HonestDiD` (Rambachan & Roth, 2023) tính giá trị ngưỡng vỡ M̄* (breakdown value) và kiểm tra tác động dự đoán trước (anticipation effects tại t−1).",
        aiAugmentedEn: "Automates `HonestDiD` (Rambachan & Roth, 2023) to report breakdown values M-bar* alongside anticipation checks at t−1.",
      },
      {
        phaseVi: "4. Xu hướng Song song Có điều kiện bằng DoubleML DID (AI/ML)",
        phaseEn: "4. Conditional Parallel Trends via DoubleML DID (AI/ML)",
        traditionalVi: "Chỉ thêm vài biến kiểm soát tuyến tính hoặc PSM-DID truyền thống dễ bị sai dạng hàm và hậu quả Bad Control nếu dùng biến hậu can thiệp.",
        traditionalEn: "Linear covariate controls or basic PSM-DID prone to functional-form misspecification.",
        aiAugmentedVi: "Ứng dụng **Double/Debiased ML DID** (Sant'Anna & Zhao 2020 Doubly-Robust + Chernozhukov et al. 2018) dùng Random Forest/XGBoost + Cross-fitting trên biến tiền xử lý cao chiều.",
        aiAugmentedEn: "Applies **Double/Debiased ML DID** (Doubly-Robust + K-fold cross-fitting via Random Forest/XGBoost) on strictly pre-treatment high-dimensional covariates.",
      },
      {
        phaseVi: "5. Bộ Kiểm định Giả dược (Placebo Suite) & Chống Hiệu ứng Lan tỏa (SUTVA)",
        phaseEn: "5. Placebo Falsification Suite & Spillover (SUTVA) Audits",
        traditionalVi: "Bỏ qua kiểm định giả dược hoặc chỉ chạy 1 năm giả đơn lẻ.",
        traditionalEn: "Omitting falsification checks or running only a single ad-hoc fake-year regression.",
        aiAugmentedVi: "Chạy tự động 500–1.000 lần Permutation In-Space Placebo (vẽ phân phối hệ số giả), In-Time Placebo (lùi năm chính sách t−3), biến kết quả giả và Donut/Buffer-zone kiểm tra SUTVA.",
        aiAugmentedEn: "Automates 500–1,000 in-space permutation placebos, in-time fake-shock checks, unaffected-outcome falsifications, and spillover buffer tests.",
      },
      {
        phaseVi: "6. Xuất Bảng & Biểu đồ Chuẩn Q1 + Khai báo Minh bạch AI",
        phaseEn: "6. Publication-Ready Event-Study Plots & AI Disclosure",
        traditionalVi: "Xuất đồ thị thô khó đọc, thiếu khoảng tin cậy đồng thời (simultaneous confidence bands) và thiếu minh bạch mã nguồn.",
        traditionalEn: "Raw plots lacking uniform confidence bands and reproducible replication packages.",
        aiAugmentedVi: "Tự động xuất đồ thị Event-Study có Uniform 95% CI, bảng so sánh đa ước lượng (`etable`/`esttab`), lưu kho OSF/GitHub và khai báo vai trò AI chuẩn COPE.",
        aiAugmentedEn: "Exports Event-Study plots with uniform 95% CIs, multi-estimator comparison tables, OSF/GitHub replication code, and COPE AI disclosure.",
      },
    ],
    aiBreakthroughVi:
      "AI biến quy trình Staggered DID hiện đại (Goodman-Bacon → CS-DID / Sun-Abraham / SDID → HonestDiD M̄* → DoubleML DID + 500 Permutation Placebos) thành một pipeline tự động tái lập trọn gói chỉ trong vài phút.",
    aiBreakthroughEn:
      "Turns the modern Staggered DID stack (Goodman-Bacon -> CS/SA/SDID -> HonestDiD M-bar* -> DoubleML DID + 500 permutation placebos) into a single reproducible workflow.",
    traditionalTools: ["R (did, fixest, HonestDiD, synthdid)", "Stata (csdid, eventstudyinteract, sdid)"],
    aiTools: ["Python (DoubleML / pyfixest)", "Claude / ChatGPT (HonestDiD & placebo scripts)"],
    q1PitfallsVi: [
      "Vẫn chạy TWFE đơn thuần cho chính sách triển khai lệch pha nhiều năm (staggered adoption) mà không đối chiếu Callaway-Sant'Anna / Sun-Abraham.",
      "Đưa biến kiểm soát thay đổi theo thời gian bị ảnh hưởng bởi chính sách (time-varying bad controls) vào DID — chỉ được dùng biến tiền xử lý cố định (pre-treatment covariates).",
      "Chỉ nhìn mắt biểu đồ pre-trend (p > 0.05) thay vì báo cáo ngưỡng vỡ HonestDiD (M̄*), và quên cluster sai số chuẩn ở đúng cấp ban hành chính sách (treatment assignment level).",
    ],
    q1PitfallsEn: [
      "Relying on naive TWFE under staggered timing without benchmarking against Callaway-Sant'Anna or Sun-Abraham.",
      "Including time-varying covariates affected by the treatment (bad controls)—condition strictly on pre-treatment covariates.",
      "Relying solely on binary pre-trend p > 0.05 instead of HonestDiD breakdown values (M-bar*), or clustering below the policy-assignment level.",
    ],
    relatedDictTerms: [{ id: "difference-in-differences", label: "Difference-in-Differences" }],
    relatedAiRoute: {
      href: "/ai-nghien-cuu/prompt",
      labelVi: "Prompt viết code DID/HonestDiD",
      labelEn: "DID coding prompt",
    },
  },
  {
    slug: "regression-discontinuity-design",
    code: "08",
    group: "causal",
    nameVi: "Thiết kế Gián đoạn Hồi quy (RDD)",
    nameEn: "Regression Discontinuity Design (RDD)",
    shortName: "RDD",
    aiShiftLevel: "augment",
    goalTags: ["causal"],
    dataTags: ["panel-secondary"],
    summaryVi:
      "Khai thác ngưỡng cắt cứng (cutoff) trong chính sách/xếp hạng (ví dụ điểm chuẩn, quy mô vốn) để so sánh các đơn vị nằm ngay sát hai bên ngưỡng.",
    summaryEn:
      "Exploits sharp or fuzzy assignment cutoffs (e.g., score or size thresholds) to compare units just above and just below the boundary.",
    whenToUseVi:
      "Khi quyền hưởng chính sách/tài trợ/nhãn chứng nhận được quyết định bởi một biến chạy liên tục vượt qua ngưỡng xác định.",
    whenToUseEn:
      "Used when treatment assignment jumps discontinuously at a known threshold of a continuous running variable.",
    seminalCitations: [
      "Imbens, G. W., & Lemieux, T. (2008). Regression discontinuity designs: A guide to practice. Journal of Econometrics, 142(2), 615–635.",
      "Cattaneo, M. D., Idrobo, N., & Titiunik, R. (2020). A practical introduction to regression discontinuity designs. Cambridge University Press.",
    ],
    workflowComparison: [
      {
        phaseVi: "Chọn băng thông (Bandwidth) & Biến chạy",
        phaseEn: "Bandwidth & Covariates",
        traditionalVi: "Chọn băng thông thủ công và kiểm tra độ nhạy hạn chế.",
        traditionalEn: "Manual bandwidth guessing with limited covariate adjustment.",
        aiAugmentedVi: "AI hỗ trợ chạy đồng loạt thuật toán MSE-optimal (`rdrobust`), kiểm định thao túng mật độ (`rddensity`) và biểu đồ kiểm tra độ nhạy đa băng thông.",
        aiAugmentedEn: "Automates MSE-optimal bandwidths (`rdrobust`), McCrary/Cattaneo manipulation tests (`rddensity`), and multi-bandwidth curves.",
      },
    ],
    aiBreakthroughVi:
      "Cho phép khai thác dữ liệu văn bản/hình ảnh (qua NLP/Vision) để phát hiện biến chạy hoặc kiểm chứng tính không thao túng tại ngưỡng cắt nhanh chóng hơn.",
    aiBreakthroughEn:
      "NLP and ML tools help construct running variables from text/documents and streamline full Cattaneo-style robustness batteries.",
    traditionalTools: ["R (rdrobust, rddensity)", "Stata (rdrobust)"],
    aiTools: ["Python (causal inference libraries)", "Claude / ChatGPT (robustness scripts)"],
    q1PitfallsVi: [
      "Diễn giải kết quả RDD như tác động toàn cục thay vì tác động cục bộ quanh ngưỡng (LATE).",
      "Quên kiểm tra hành vi thao túng điểm số quanh ngưỡng cắt (manipulation test).",
    ],
    q1PitfallsEn: [
      "Overgeneralizing local cutoff effects (LATE) to units far from the threshold.",
      "Skipping formal density-manipulation tests around the cutoff.",
    ],
    relatedDictTerms: [{ id: "endogeneity", label: "Endogeneity" }],
    relatedAiRoute: {
      href: "/ai-nghien-cuu/hoach-dinh",
      labelVi: "Kiểm tra chiến lược định danh",
      labelEn: "Audit identification strategy",
    },
  },
  {
    slug: "instrumental-variables-2sls",
    code: "09",
    group: "causal",
    nameVi: "Biến Công cụ & Bình phương Nhỏ nhất 2 Giai đoạn (IV / 2SLS)",
    nameEn: "Instrumental Variables (IV / 2SLS)",
    shortName: "IV / 2SLS",
    aiShiftLevel: "transform",
    goalTags: ["causal"],
    dataTags: ["panel-secondary"],
    summaryVi:
      "Khắc phục tính nội sinh (biến bỏ sót, nhân quả hai chiều) bằng biến công cụ Z tương quan mạnh với X nhưng chỉ ảnh hưởng tới Y thông qua X.",
    summaryEn:
      "Resolves endogeneity using an instrument Z correlated with X that satisfies the exclusion restriction with respect to Y.",
    whenToUseVi:
      "Khi nghi ngờ mạnh mẽ Cov(X, u) ≠ 0 và không có thí nghiệm tự nhiên hay dữ liệu ngưỡng cắt rõ ràng.",
    whenToUseEn:
      "Used when strong endogeneity (omitted variables, simultaneity) prevents valid OLS inference and quasi-experimental cutoffs are absent.",
    seminalCitations: [
      "Angrist, J. D., Imbens, G. W., & Rubin, D. B. (1996). Identification of causal effects using instrumental variables. JASA, 91(434), 444–455.",
      "Lee, D. S., McCrary, J., Moreira, M. J., & Porter, J. (2022). Valid t-ratio inference for IV. American Economic Review, 112(10), 3260–3290.",
    ],
    workflowComparison: [
      {
        phaseVi: "Kiểm định độ mạnh công cụ & Loại trừ",
        phaseEn: "Relevance & Exclusion Audits",
        traditionalVi: "Chỉ đối chiếu quy tắc cũ F > 10 (Stock & Yogo, 2005).",
        traditionalEn: "Relying solely on the legacy F > 10 rule of thumb.",
        aiAugmentedVi: "AI hỗ trợ chạy **tF critical value (F ≥ 104.7)**, Anderson-Rubin CI, và **Post-LASSO / DoubleML IV** khi có nhiều biến công cụ tiềm năng.",
        aiAugmentedEn: "Scripts valid **tF inference (F ≥ 104.7)**, Anderson-Rubin CIs, and **Post-LASSO / DoubleML IV** for many-instrument settings.",
      },
    ],
    aiBreakthroughVi:
      "**Double/Debiased ML IV** và thuật toán chọn biến công cụ bằng LASSO giúp xử lý bài toán có nhiều công cụ tiềm năng mà không làm chệch suy diễn hữu hạn mẫu.",
    aiBreakthroughEn:
      "DoubleML IV and Post-LASSO instrument selection handle high-dimensional candidate instruments cleanly without invalidating standard errors.",
    traditionalTools: ["Stata (ivreg2, weakivtest)", "R (fixest, ivmodel)"],
    aiTools: ["Python (DoubleML, EconML)", "Claude (weak-IV diagnostics)"],
    q1PitfallsVi: [
      "Dùng AI để 'đề xuất' biến công cụ mà không chứng minh được tính ngoại sinh (exclusion restriction) bằng lý thuyết kinh tế.",
      "Bỏ qua kiểm định công cụ yếu hiện đại (tF procedure, Lee et al., 2022).",
    ],
    q1PitfallsEn: [
      "Accepting AI-suggested instruments without rigorous theoretical defense of the exclusion restriction.",
      "Ignoring modern weak-IV inference (Lee et al., 2022 tF procedure).",
    ],
    relatedDictTerms: [{ id: "endogeneity", label: "Endogeneity" }],
    relatedAiRoute: {
      href: "/ai-nghien-cuu/prompt",
      labelVi: "Prompt phản biện biến công cụ",
      labelEn: "Stress-test IV prompt",
    },
  },
  {
    slug: "synthetic-control-matching",
    code: "10",
    group: "causal",
    nameVi: "Đối chứng Tổng hợp & Ghép cặp (SCM & PSM)",
    nameEn: "Synthetic Control & Matching (SCM & PSM)",
    shortName: "SCM / PSM",
    aiShiftLevel: "transform",
    goalTags: ["causal"],
    dataTags: ["panel-secondary"],
    summaryVi:
      "Xây dựng nhóm đối chứng phản thực tối ưu (tổ hợp có trọng số của các đơn vị chưa chịu tác động hoặc ghép cặp theo điểm xu hướng) để ước lượng hiệu ứng can thiệp.",
    summaryEn:
      "Constructs credible counterfactuals via weighted combinations of untreated donor units (SCM) or covariate/propensity matching (PSM).",
    whenToUseVi:
      "SCM rất mạnh khi chỉ có 1 hoặc vài đơn vị chịu tác động (tỉnh, quốc gia, tập đoàn lớn); PSM dùng khi có nhiều đơn vị quan sát tương đồng.",
    whenToUseEn:
      "SCM excels with one or a few treated macro units (states, countries, major firms); matching fits large observational cohorts.",
    seminalCitations: [
      "Abadie, A., Diamond, A., & Hainmueller, J. (2010). Synthetic control methods for comparative case studies. JASA, 105(490), 493–505.",
      "Rosenbaum, P. R., & Rubin, D. B. (1983). The central role of the propensity score in observational studies for causal effects. Biometrika, 70(1), 41–55.",
    ],
    workflowComparison: [
      {
        phaseVi: "Xây dựng trọng số phản thực",
        phaseEn: "Counterfactual Weighting",
        traditionalVi: "Tối ưu trọng số lồi cơ bản (SCM gốc) hoặc Logit PSM dễ lệch cân bằng.",
        traditionalEn: "Basic convex optimization (classic SCM) or fragile Logit PSM specifications.",
        aiAugmentedVi: "Mở rộng sang **Synthetic DID**, **Augmented SCM** (Ridge regularization) và ghép cặp bằng ML (GBM/Random Forest propensity scores).",
        aiAugmentedEn: "Enables **Synthetic DID**, **Augmented SCM** (ridge debiasing), and ML-estimated propensity/entropy balancing.",
      },
    ],
    aiBreakthroughVi:
      "**Augmented SCM** và **Synthetic DID** kết hợp thuật toán điều chuẩn (regularization) của học máy giúp giảm sai lệch khi đường khớp trước can thiệp chưa hoàn hảo.",
    aiBreakthroughEn:
      "Regularized Augmented SCM and Synthetic DID improve counterfactual accuracy when exact pre-treatment fit is imperfect.",
    traditionalTools: ["R (Synth, augsynth, synthdid, MatchIt)", "Stata (synth, psmatch2)"],
    aiTools: ["Python (CausalML)", "Claude / ChatGPT (placebo test scripts)"],
    q1PitfallsVi: [
      "Đưa đơn vị có chịu tác động gián tiếp (spillover) vào tập donor pool.",
      "Bỏ qua kiểm định placebo (in-space & in-time placebo tests) trong SCM.",
    ],
    q1PitfallsEn: [
      "Including spillover-affected units inside the donor pool.",
      "Omitting in-space and in-time placebo inference tests in SCM.",
    ],
    relatedDictTerms: [{ id: "difference-in-differences", label: "Difference-in-Differences" }],
    relatedAiRoute: {
      href: "/ai-nghien-cuu/hoach-dinh",
      labelVi: "Hoạch định phân tích phản thực",
      labelEn: "Plan counterfactual study",
    },
  },

  // ================= 03. QUALITATIVE =================
  {
    slug: "case-study-research",
    code: "11",
    group: "qualitative",
    nameVi: "Nghiên cứu Tình huống (Case Study — Yin / Eisenhardt)",
    nameEn: "Case Study Research (Yin / Eisenhardt)",
    shortName: "Case Study",
    aiShiftLevel: "augment",
    goalTags: ["explore"],
    dataTags: ["text-interview"],
    summaryVi:
      "Tìm hiểu sâu một hoặc nhiều trường hợp đương đại trong bối cảnh thực tế thông qua tam giác hóa đa nguồn dữ liệu (phỏng vấn, tài liệu nội bộ, quan sát).",
    summaryEn:
      "In-depth empirical inquiry into contemporary phenomena within real-life contexts using triangulated evidence sources.",
    whenToUseVi:
      "Phù hợp nhất cho câu hỏi 'How?' và 'Why?' về quy trình tổ chức, chiến lược doanh nghiệp hoặc hiện tượng mới ít dữ liệu định lượng.",
    whenToUseEn:
      "Ideal for 'How?' and 'Why?' questions about organizational processes, strategy shifts, or emerging phenomena.",
    seminalCitations: [
      "Yin, R. K. (2018). Case study research and applications: Design and methods (6th ed.). Sage.",
      "Eisenhardt, K. M. (1989). Building theories from case study research. Academy of Management Review, 14(4), 532–550.",
    ],
    workflowComparison: [
      {
        phaseVi: "Tam giác hóa dữ liệu (Triangulation)",
        phaseEn: "Cross-Source Triangulation",
        traditionalVi: "Đọc thủ công hàng trăm trang biên bản, báo cáo và phỏng vấn để dò mâu thuẫn.",
        traditionalEn: "Manually cross-reading archival docs, news, and transcripts for contradictions.",
        aiAugmentedVi: "Dùng công cụ **Source-Grounded RAG** (NotebookLM) để truy vấn chéo trên tập tài liệu đã tải lên, phát hiện ngay điểm khớp/mâu thuẫn giữa phát ngôn và báo cáo.",
        aiAugmentedEn: "Source-grounded RAG (e.g., NotebookLM) cross-examines uploaded archives and anonymized transcripts to surface alignments and contradictions.",
      },
    ],
    aiBreakthroughVi:
      "Tăng tốc vượt trội khả năng **Cross-Case Comparison** (so sánh ma trận giữa 4–10 doanh nghiệp tình huống) nhờ truy xuất bám nguồn gốc có trích dẫn đoạn văn chính xác.",
    aiBreakthroughEn:
      "Source-grounded notebooks accelerate cross-case comparison matrices across 4–10 cases with clickable verbatim citations.",
    traditionalTools: ["NVivo", "ATLAS.ti", "MAXQDA"],
    aiTools: ["NotebookLM (bám nguồn)", "Claude (bảng so sánh case)"],
    q1PitfallsVi: [
      "Tải tài liệu mật của doanh nghiệp khi chưa có thỏa thuận bảo mật (NDA) hoặc chưa ẩn danh.",
      "Trích dẫn tóm tắt AI thay cho bằng chứng nguyên văn (chain of evidence).",
    ],
    q1PitfallsEn: [
      "Uploading confidential company archives without NDA/IRB clearance.",
      "Replacing a transparent chain of evidence with unverified AI summaries.",
    ],
    relatedDictTerms: [{ id: "gioia-methodology", label: "Gioia Methodology" }],
    relatedAiRoute: {
      href: "/ai-nghien-cuu/cam-nang",
      labelVi: "Cẩm nang AI trong định tính",
      labelEn: "Qualitative AI playbook",
    },
  },
  {
    slug: "gioia-grounded-theory",
    code: "12",
    group: "qualitative",
    nameVi: "Lý thuyết Nền & Phương pháp Gioia",
    nameEn: "Grounded Theory & Gioia Methodology",
    shortName: "Gioia / GT",
    aiShiftLevel: "augment",
    goalTags: ["explore"],
    dataTags: ["text-interview"],
    summaryVi:
      "Xây dựng lý thuyết quy nạp nghiêm cẩn từ dữ liệu thực địa thông qua cấu trúc 3 tầng: 1st-Order Concepts → 2nd-Order Themes → Aggregate Dimensions.",
    summaryEn:
      "Inductive theory-building approach bridging informant-centric meanings and theoretical abstraction via a three-tier Data Structure.",
    whenToUseVi:
      "Khi nghiên cứu hướng tới xây dựng mô hình khái niệm/lý thuyết mới (đặc biệt được ưa chuộng tại AMJ, ORM, JBR, Industrial Marketing Management).",
    whenToUseEn:
      "Preferred when developing new grounded process models or theoretical constructs in management and marketing journals.",
    seminalCitations: [
      "Gioia, D. A., Corley, K. G., & Hamilton, A. L. (2013). Seeking qualitative rigor in inductive research: Notes on the Gioia methodology. Organizational Research Methods, 16(1), 15–31.",
      "Strauss, A., & Corbin, J. (1998). Basics of qualitative research (2nd ed.). Sage.",
    ],
    workflowComparison: [
      {
        phaseVi: "Mã hóa bậc 1 (1st-order concepts)",
        phaseEn: "1st-Order Coding",
        traditionalVi: "Đọc từng dòng transcript, ghi chú thủ công hàng trăm mã in-vivo.",
        traditionalEn: "Line-by-line manual open coding creating hundreds of informant labels.",
        aiAugmentedVi: "Dùng LLM làm **'second coder thăm dò'** gợi ý mã in-vivo bám sát câu chữ gốc trên dữ liệu đã ẩn danh, sau khi tác giả đã tự mã hóa 2–3 bản đầu.",
        aiAugmentedEn: "LLM acts as a secondary exploratory coder on de-identified excerpts after human-first manual coding of initial interviews.",
      },
      {
        phaseVi: "Trừu tượng hóa lý thuyết (2nd-order → Model)",
        phaseEn: "Theoretical Abstraction",
        traditionalVi: "Hội thảo nhóm nghiên cứu để vẽ Data Structure và mũi tên cơ chế động.",
        traditionalEn: "Iterative team workshops shaping Data Structure and dynamic process arrows.",
        aiAugmentedVi: "AI giúp kiểm tra độ nhất quán giữa quote ↔ mã ↔ chủ đề, nhưng con người giữ toàn quyền xây dựng đóng góp lý thuyết.",
        aiAugmentedEn: "AI audits quote-to-theme alignment while human authors retain full ownership of theoretical abstraction.",
      },
    ],
    aiBreakthroughVi:
      "Cho phép tạo quy trình kiểm định chéo (human coder vs. AI assistant) rõ ràng giúp tăng độ tin cậy (audit trail) nếu báo cáo minh bạch trong mục Methods.",
    aiBreakthroughEn:
      "Transparent human-vs-LLM coding reconciliation enriches audit trails when rigorously documented in Methods.",
    traditionalTools: ["NVivo", "ATLAS.ti", "MAXQDA"],
    aiTools: ["Claude (Gioia 1st-order prompt)", "NotebookLM"],
    q1PitfallsVi: [
      "Để AI tự gom luôn 2nd-order themes & Aggregate Dimensions làm mất sự nhạy cảm lý thuyết của nhà nghiên cứu.",
      "Không đối chiếu lại xem từng câu quote do AI trích ra có đúng nguyên văn transcript gốc không.",
    ],
    q1PitfallsEn: [
      "Outsourcing theoretical abstraction (2nd-order/aggregate dimensions) to an LLM.",
      "Skipping word-for-word verification of every extracted informant quote.",
    ],
    relatedDictTerms: [{ id: "gioia-methodology", label: "Gioia Methodology" }],
    relatedAiRoute: {
      href: "/ai-nghien-cuu/prompt",
      labelVi: "Lấy prompt mã hóa Gioia",
      labelEn: "Get Gioia coding prompt",
    },
  },
  {
    slug: "thematic-content-analysis",
    code: "13",
    group: "qualitative",
    nameVi: "Phân tích Chủ đề & Nội dung (Thematic / Content Analysis)",
    nameEn: "Thematic & Content Analysis",
    shortName: "Thematic",
    aiShiftLevel: "augment",
    goalTags: ["explore", "synthesize"],
    dataTags: ["text-interview"],
    summaryVi:
      "Nhận diện, mã hóa và diễn giải các chủ đề lặp lại trong dữ liệu văn bản định tính (phỏng vấn, đánh giá khách hàng, báo cáo thường niên, tin tức).",
    summaryEn:
      "Identifies, codes, and interprets recurring themes or manifests/latent patterns inside qualitative textual corpora.",
    whenToUseVi:
      "Rất linh hoạt cho cả nghiên cứu định tính quy nạp (Braun & Clarke) lẫn mã hóa nội dung diễn dịch có codebook rõ ràng.",
    whenToUseEn:
      "Flexible for both inductive reflexive thematic analysis and deductive codebook-driven content analysis.",
    seminalCitations: [
      "Braun, V., & Clarke, V. (2006). Using thematic analysis in psychology. Qualitative Research in Psychology, 3(2), 77–101.",
      "Krippendorff, K. (2018). Content analysis: An introduction to its methodology (4th ed.). Sage.",
    ],
    workflowComparison: [
      {
        phaseVi: "Áp dụng Codebook trên quy mô lớn",
        phaseEn: "Codebook Application",
        traditionalVi: "2 người mã hóa độc lập toàn bộ mẫu và tính Cohen's Kappa / Krippendorff's Alpha.",
        traditionalEn: "Two human coders manually annotate every excerpt to compute inter-coder reliability.",
        aiAugmentedVi: "Huấn luyện/viết prompt theo codebook chuẩn để LLM gắn nhãn sơ bộ trên hàng nghìn đoạn văn, sau đó tính độ đồng thuận với mẫu kiểm định của con người (Gold Standard).",
        aiAugmentedEn: "Codebook-guided LLM coding scales to thousands of excerpts, validated via Krippendorff's α against a human-coded gold sample.",
      },
    ],
    aiBreakthroughVi:
      "Chuyển đổi Content Analysis từ vài chục tài liệu lên **hàng nghìn văn bản** với chi phí thấp, miễn là có tập kiểm định chuẩn (validation set) do con người chấm.",
    aiBreakthroughEn:
      "Scales deductive content coding from dozens to thousands of texts when anchored by a human-validated gold sample.",
    traditionalTools: ["NVivo", "MAXQDA", "Dedoose"],
    aiTools: ["Claude / ChatGPT API (structured coding)", "ATLAS.ti AI"],
    q1PitfallsVi: [
      "Không tính độ đồng thuận (inter-coder reliability) giữa AI và người trên một mẫu ngẫu nhiên.",
      "Bỏ qua tính phản tư (reflexivity) khi làm Reflexive Thematic Analysis theo Braun & Clarke.",
    ],
    q1PitfallsEn: [
      "Reporting LLM-coded frequencies without human-vs-AI reliability statistics.",
      "Treating automated clustering as reflexive thematic interpretation.",
    ],
    relatedDictTerms: [{ id: "gioia-methodology", label: "Gioia Methodology" }],
    relatedAiRoute: {
      href: "/ai-nghien-cuu/cam-nang",
      labelVi: "Đọc hướng dẫn độ tin cậy AI",
      labelEn: "Read AI rigor guide",
    },
  },
  {
    slug: "phenomenology-narrative",
    code: "14",
    group: "qualitative",
    nameVi: "Hiện tượng học & Nghiên cứu Tự sự (Phenomenology / Narrative)",
    nameEn: "Phenomenology & Narrative Inquiry",
    shortName: "Phenomenology",
    aiShiftLevel: "accelerate",
    goalTags: ["explore"],
    dataTags: ["text-interview"],
    summaryVi:
      "Khám phá bản chất trải nghiệm sống (lived experience) và câu chuyện cá nhân sâu sắc của người tham gia về một hiện tượng cụ thể.",
    summaryEn:
      "Explores the deep essence of lived human experiences and personal storytelling surrounding a focal phenomenon.",
    whenToUseVi:
      "Khi nghiên cứu quan tâm tới cảm xúc, bản sắc, tổn thương, ý nghĩa chủ quan (giáo dục, y tế, tâm lý học, khởi nghiệp).",
    whenToUseEn:
      "When subjective meaning, identity, emotion, or life trajectories are central to the research question.",
    seminalCitations: [
      "van Manen, M. (2016). Researching lived experience (2nd ed.). Routledge.",
      "Clandinin, D. J., & Connelly, F. M. (2000). Narrative inquiry. Jossey-Bass.",
    ],
    workflowComparison: [
      {
        phaseVi: "Gỡ băng & Chuẩn bị văn bản",
        phaseEn: "Transcription & Prep",
        traditionalVi: "Nghe lại từng đoạn ghi âm và gõ tay mất nhiều giờ cho 1 giờ phỏng vấn.",
        traditionalEn: "Manual listening and verbatim typing taking 4–6 hours per interview hour.",
        aiAugmentedVi: "AI gỡ băng (Whisper chạy cục bộ) rất nhanh, nhưng nhà nghiên cứu vẫn phải nghe lại để ghi nhận khoảng lặng, tiếng thở dài và sắc thái giọng.",
        aiAugmentedEn: "Local Whisper transcription speeds up drafting, while researchers re-listen to capture pauses, hesitation, and tone.",
      },
    ],
    aiBreakthroughVi:
      "AI là phương pháp bị giới hạn **cao nhất về mặt bản thể luận** ở khâu diễn giải: chủ yếu chỉ nên tăng tốc khâu gỡ băng cục bộ, tuyệt đối giữ nguyên quá trình thấu cảm của con người.",
    aiBreakthroughEn:
      "Interpretation remains deeply human; AI should mainly assist local transcription without flattening emotional nuance.",
    traditionalTools: ["NVivo", "Ghi âm & Nhật ký thực địa"],
    aiTools: ["OpenAI Whisper (local offline)"],
    q1PitfallsVi: [
      "Để AI 'tóm tắt' làm phẳng đi các chi tiết cảm xúc, ẩn dụ và sự ngập ngừng — linh hồn của hiện tượng học.",
      "Đưa lời kể riêng tư nhạy cảm của người tham gia lên AI đám mây.",
    ],
    q1PitfallsEn: [
      "Letting LLM summaries strip away pauses, metaphors, and emotional texture.",
      "Uploading deeply personal narratives to public cloud AI services.",
    ],
    relatedDictTerms: [{ id: "trustworthiness", label: "Trustworthiness" }],
    relatedAiRoute: {
      href: "/ai-nghien-cuu/cam-nang",
      labelVi: "Kiểm tra bảo mật IRB",
      labelEn: "Review IRB privacy rules",
    },
  },
  {
    slug: "ethnography-netnography",
    code: "15",
    group: "qualitative",
    nameVi: "Dân tộc học & Dân tộc học số (Ethnography / Netnography)",
    nameEn: "Ethnography & Netnography",
    shortName: "Netnography",
    aiShiftLevel: "augment",
    goalTags: ["explore"],
    dataTags: ["text-interview", "network-sim"],
    summaryVi:
      "Quan sát tham gia dài hạn trong cộng đồng thực địa (Ethnography) hoặc không gian số/mạng xã hội (Netnography) để giải mã văn hóa và tương tác.",
    summaryEn:
      "Immersive observation of cultural norms and social interactions in physical settings (ethnography) or online communities (netnography).",
    whenToUseVi:
      "Nghiên cứu cộng đồng thương hiệu trực tuyến, hành vi tiêu dùng trên TikTok/Reddit/Facebook Groups hoặc văn hóa doanh nghiệp.",
    whenToUseEn:
      "Examining online brand communities, social-media consumer cultures, or workplace rituals.",
    seminalCitations: [
      "Kozinets, R. V. (2019). Netnography: The essential guide to qualitative social media research (3rd ed.). Sage.",
      "Geertz, C. (1973). The interpretation of cultures. Basic Books.",
    ],
    workflowComparison: [
      {
        phaseVi: "Lọc & Phân loại dữ liệu cộng đồng số",
        phaseEn: "Corpus Filtering",
        traditionalVi: "Đọc thủ công vài trăm bình luận và bài đăng nổi bật.",
        traditionalEn: "Manually curating a few hundred salient threads and comments.",
        aiAugmentedVi: "AI đa phương thức hỗ trợ lọc nhiễu, phân loại chủ đề bình luận, mô tả hình ảnh/meme và tóm tắt xu hướng thảo luận trước khi đọc sâu.",
        aiAugmentedEn: "Multimodal AI filters spam, classifies discussion themes, and interprets memes/images prior to deep human immersion.",
      },
    ],
    aiBreakthroughVi:
      "**AI đa phương thức (Vision + Text)** giúp Netnography lần đầu tiên phân tích được quy mô lớn không chỉ chữ viết mà cả ảnh, meme và video ngắn.",
    aiBreakthroughEn:
      "Multimodal AI extends netnography to large-scale imagery, memes, and short-form video alongside text threads.",
    traditionalTools: ["NVivo", "Nhật ký quan sát", "Python scrapers hợp pháp"],
    aiTools: ["Gemini / Claude (multimodal coding)", "NotebookLM"],
    q1PitfallsVi: [
      "Thu thập dữ liệu cá nhân công khai nhưng trích nguyên văn làm lộ danh tính người dùng (phải ẩn danh/paraphrase).",
      "Mất tính 'nhập cuộc thực địa' (immersion) nếu chỉ chạy tóm tắt bằng máy mà không đọc thảo luận gốc.",
    ],
    q1PitfallsEn: [
      "Quoting social-media usernames verbatim, making participants searchable and identifiable.",
      "Substituting automated summaries for genuine cultural immersion.",
    ],
    relatedDictTerms: [{ id: "informed-consent", label: "Informed Consent" }],
    relatedAiRoute: {
      href: "/ai-nghien-cuu/cong-cu",
      labelVi: "Tìm công cụ đa phương thức",
      labelEn: "Find multimodal AI tools",
    },
  },

  // ================= 04. MIXED & APPLIED =================
  {
    slug: "mixed-methods-research",
    code: "16",
    group: "mixed",
    nameVi: "Nghiên cứu Phương pháp Hỗn hợp (Mixed Methods)",
    nameEn: "Mixed-Methods Research",
    shortName: "Mixed Methods",
    aiShiftLevel: "augment",
    goalTags: ["explore", "test-model"],
    dataTags: ["survey", "text-interview"],
    summaryVi:
      "Tích hợp có chủ đích cả dữ liệu định lượng và định tính (Convergent, Explanatory Sequential, Exploratory Sequential) để mang lại hiểu biết toàn diện hơn từng phương pháp đơn lẻ.",
    summaryEn:
      "Intentionally integrates quantitative and qualitative data (convergent or sequential designs) to generate stronger meta-inferences.",
    whenToUseVi:
      "Khi kết quả định lượng cần giải thích 'tại sao' bằng phỏng vấn sâu, hoặc cần nghiên cứu định tính trước để thiết kế thang đo khảo sát.",
    whenToUseEn:
      "When statistical patterns need qualitative explanation ('why?') or qualitative exploration must inform a survey instrument.",
    seminalCitations: [
      "Creswell, J. W., & Creswell, J. D. (2023). Research design: Qualitative, quantitative, and mixed methods approaches (6th ed.). Sage.",
      "Fetters, M. D., Curry, L. A., & Creswell, J. W. (2013). Achieving integration in mixed methods designs. Health Services Research, 48(6), 2134–2156.",
    ],
    workflowComparison: [
      {
        phaseVi: "Tích hợp dữ liệu (Joint Displays)",
        phaseEn: "Data Integration",
        traditionalVi: "Viết hai phần định lượng và định tính rời rạc, khó kết nối mạch lạc.",
        traditionalEn: "Reporting quant and qual chapters separately with weak synthesis.",
        aiAugmentedVi: "AI hỗ trợ đối chiếu bảng kết quả hồi quy/SEM với trích đoạn phỏng vấn để dựng **Joint Display Matrix** rõ ràng và phát hiện điểm mâu thuẫn (divergence).",
        aiAugmentedEn: "AI aligns quantitative tables with anonymized interview excerpts to scaffold Joint Displays and highlight divergences.",
      },
    ],
    aiBreakthroughVi:
      "Giúp khắc phục điểm yếu lớn nhất của nghiên cứu hỗn hợp là **khâu tích hợp (integration)**, liên kết nhanh hai luồng dữ liệu thành meta-inferences mạch lạc.",
    aiBreakthroughEn:
      "Directly strengthens mixed-methods integration by helping connect statistical results and thematic narratives inside Joint Displays.",
    traditionalTools: ["MAXQDA", "Dedoose", "R / SmartPLS"],
    aiTools: ["Claude / ChatGPT (Joint Display structuring)", "NotebookLM"],
    q1PitfallsVi: [
      "Chạy song song cả khảo sát và phỏng vấn nhưng không tích hợp kết quả ở phần Thảo luận.",
    ],
    q1PitfallsEn: [
      "Presenting parallel quantitative and qualitative findings without true integration.",
    ],
    relatedDictTerms: [{ id: "construct-validity", label: "Construct Validity" }],
    relatedAiRoute: {
      href: "/ai-nghien-cuu/hoach-dinh",
      labelVi: "Lập lộ trình Mixed Methods",
      labelEn: "Plan mixed-methods AI",
    },
  },
  {
    slug: "action-design-science-research",
    code: "17",
    group: "mixed",
    nameVi: "Nghiên cứu Hành động & Thiết kế Khoa học (Action / DSR)",
    nameEn: "Action Research & Design Science Research (DSR)",
    shortName: "Action / DSR",
    aiShiftLevel: "transform",
    goalTags: ["explore", "simulate"],
    dataTags: ["text-interview", "survey"],
    summaryVi:
      "Vừa giải quyết vấn đề thực tiễn trong tổ chức/hệ thống thông tin vừa tạo ra tri thức khoa học thông qua việc thiết kế, thử nghiệm và đánh giá các tạo tác (artifacts).",
    summaryEn:
      "Solves real-world organizational or IS problems while producing scholarly knowledge by building and evaluating iterative artifacts.",
    whenToUseVi:
      "Rất phổ biến trong Hệ thống thông tin quản lý (MISQ, JAIS), Quản trị vận hành và Giáo dục khi xây dựng khung/công cụ/ứng dụng thực tế.",
    whenToUseEn:
      "Widely used in Information Systems, Operations, and Education when designing frameworks, decision tools, or prototypes.",
    seminalCitations: [
      "Hevner, A. R., March, S. T., Park, J., & Ram, S. (2004). Design science in information systems research. MIS Quarterly, 28(1), 75–105.",
      "Peffers, K., Tuunanen, T., Rothenberger, M. A., & Chatterjee, S. (2007). A design science research methodology for information systems research. JMIS, 24(3), 45–77.",
    ],
    workflowComparison: [
      {
        phaseVi: "Xây dựng & Thử nghiệm tạo tác (Artifact)",
        phaseEn: "Build & Evaluate Cycles",
        traditionalVi: "Tốn nhiều tháng để lập trình nguyên mẫu (prototype) và chạy vòng lặp đánh giá.",
        traditionalEn: "Months of engineering to build prototypes for evaluation cycles.",
        aiAugmentedVi: "AI tăng tốc vượt trội khâu tạo nguyên mẫu phần mềm/dashboard/trợ lý và tự động hóa kiểm thử kịch bản người dùng.",
        aiAugmentedEn: "AI dramatically compresses prototype iteration cycles and supports automated usability/edge-case testing.",
      },
    ],
    aiBreakthroughVi:
      "Bản thân các mô hình LLM/Agent trở thành **thành phần cốt lõi của tạo tác (AI-embedded artifact)** mở ra làn sóng đề tài DSR mới trong kinh doanh số.",
    aiBreakthroughEn:
      "LLMs and agent workflows are both a rapid prototyping engine and a new class of publishable DSR artifacts.",
    traditionalTools: ["Figma", "Git / Web stack", "Jira / Evaluation rubrics"],
    aiTools: ["AI Coding Assistants", "Gemini / Claude APIs"],
    q1PitfallsVi: [
      "Chỉ trình bày một sản phẩm phần mềm chạy được mà không rút ra nguyên tắc thiết kế (design principles) có giá trị lý thuyết.",
    ],
    q1PitfallsEn: [
      "Delivering an engineered tool without generalizable design principles or rigorous evaluation.",
    ],
    relatedDictTerms: [{ id: "construct-validity", label: "Construct Validity" }],
    relatedAiRoute: {
      href: "/ai-nghien-cuu/khai-bao",
      labelVi: "Khai báo AI trong tạo tác",
      labelEn: "Disclose AI-built artifacts",
    },
  },
  {
    slug: "delphi-expert-consensus",
    code: "18",
    group: "mixed",
    nameVi: "Phương pháp Delphi & Đồng thuận Chuyên gia",
    nameEn: "Delphi Expert Consensus Method",
    shortName: "Delphi",
    aiShiftLevel: "accelerate",
    goalTags: ["explore", "synthesize"],
    dataTags: ["survey", "text-interview"],
    summaryVi:
      "Thu thập và hội tụ ý kiến chuyên gia ẩn danh qua nhiều vòng phản hồi có kiểm soát (Round 1 → 2 → 3) để dự báo xu hướng hoặc xây bộ tiêu chí đánh giá.",
    summaryEn:
      "Structured multi-round anonymous expert consultation that converges toward consensus on forecasts, priorities, or evaluation criteria.",
    whenToUseVi:
      "Khi chủ đề còn rất mới, chưa có dữ liệu lịch sử định lượng đầy đủ và cần tổng hợp trí tuệ của hội đồng 10–30 chuyên gia.",
    whenToUseEn:
      "Ideal for emerging domains lacking archival data where structured expert judgment is the strongest available evidence.",
    seminalCitations: [
      "Dalkey, N., & Helmer, O. (1963). An experimental application of the Delphi method to the use of experts. Management Science, 9(3), 458–467.",
      "Okoli, C., & Pawlowski, S. D. (2004). The Delphi method as a research tool. Information & Management, 42(1), 15–29.",
    ],
    workflowComparison: [
      {
        phaseVi: "Tổng hợp ý kiến giữa các vòng",
        phaseEn: "Between-Round Synthesis",
        traditionalVi: "Gom và phân loại hàng trăm nhận định tự do của chuyên gia bằng tay giữa Round 1 và 2.",
        traditionalEn: "Manually clustering free-text comments between rounds.",
        aiAugmentedVi: "AI rút ngắn thời gian tổng hợp nhận xét Round 1 thành bảng hỏi Round 2 và tự tính chỉ số đồng thuận (IQR, Kendall's W, CVI).",
        aiAugmentedEn: "AI speeds up Round 1 comment synthesis and calculates IQR/Kendall's W consensus metrics instantly.",
      },
    ],
    aiBreakthroughVi:
      "Giảm mạnh thời gian chờ giữa các vòng khảo sát (từ 3 tuần xuống vài ngày), giúp hạn chế tỷ lệ chuyên gia bỏ cuộc (panel attrition).",
    aiBreakthroughEn:
      "Faster between-round turnarounds substantially reduce expert panel dropout across Delphi waves.",
    traditionalTools: ["Qualtrics", "Excel / R (irr)"],
    aiTools: ["Claude / ChatGPT (synthesis)", "Python (consensus metrics)"],
    q1PitfallsVi: [
      "Thay thế chuyên gia người thật bằng các 'persona AI' rồi gọi đó là kết quả Delphi.",
    ],
    q1PitfallsEn: [
      "Simulating experts with LLM personas and presenting the output as empirical consensus.",
    ],
    relatedDictTerms: [{ id: "trustworthiness", label: "Trustworthiness" }],
    relatedAiRoute: {
      href: "/ai-nghien-cuu/khai-bao",
      labelVi: "Quy tắc đạo đức dùng AI",
      labelEn: "Ethical AI disclosure",
    },
  },

  // ================= 05. EVIDENCE SYNTHESIS =================
  {
    slug: "systematic-literature-review",
    code: "19",
    group: "synthesis",
    nameVi: "Tổng quan Hệ thống (SLR — PRISMA 2020 / SPAR-4-SLR)",
    nameEn: "Systematic Literature Review (SLR)",
    shortName: "SLR / PRISMA",
    aiShiftLevel: "transform",
    goalTags: ["synthesize"],
    dataTags: ["papers"],
    summaryVi:
      "Tổng hợp toàn diện, minh bạch và tái lập được toàn bộ bằng chứng khoa học cho một câu hỏi cụ thể theo quy trình nghiêm ngặt (PRISMA 2020, SPAR-4-SLR).",
    summaryEn:
      "Transparent, reproducible synthesis of all qualifying empirical evidence for a defined question under PRISMA 2020 or SPAR-4-SLR protocols.",
    whenToUseVi:
      "Khi muốn xác lập bức tranh tri thức chuẩn mực, chỉ ra khoảng trống nghiên cứu có bằng chứng và đề xuất chương trình nghiên cứu tương lai (TCCM).",
    whenToUseEn:
      "Used to establish authoritative state-of-knowledge reviews, grounded research gaps, and future agendas (e.g., TCCM).",
    seminalCitations: [
      "Page, M. J., et al. (2021). The PRISMA 2020 statement: An updated guideline for reporting systematic reviews. BMJ, 372, n71.",
      "Paul, J., Lim, W. M., O'Cass, A., Hao, A. W., & Bresciani, S. (2021). Scientific procedures and rationales for systematic literature reviews (SPAR-4-SLR). IJCS, 45(4), O1–O16.",
    ],
    workflowComparison: [
      {
        phaseVi: "Thiết kế chuỗi Boolean & Sàng lọc",
        phaseEn: "Search & Screening",
        traditionalVi: "Đọc tay 100% tiêu đề/tóm tắt của 2.000–5.000 bài báo trong nhiều tháng.",
        traditionalEn: "Manually screening 100% of 2,000–5,000 titles and abstracts over months.",
        aiAugmentedVi: "**Active Learning Screening (ASReview LAB)** ưu tiên xếp bài liên quan nhất lên đầu, giúp rút ngắn 70–90% công sức lọc mà vẫn do người bấm quyết định.",
        aiAugmentedEn: "**ASReview LAB active learning** ranks likely-relevant records first, cutting screening burden dramatically with human decisions.",
      },
      {
        phaseVi: "Trích xuất dữ liệu (Extraction)",
        phaseEn: "Data Extraction",
        traditionalVi: "Nhập tay từng cột tác giả, năm, cỡ mẫu, phương pháp vào Excel.",
        traditionalEn: "Manual spreadsheet entry for every article attribute.",
        aiAugmentedVi: "Dùng **Elicit / NotebookLM** khởi tạo bảng trích xuất từ PDF thật, sau đó kiểm chứng thủ công từng con số.",
        aiAugmentedEn: "Elicit and NotebookLM bootstrap structured extraction tables directly from verified PDFs for human auditing.",
      },
    ],
    aiBreakthroughVi:
      "Sự kết hợp giữa **ASReview (cục bộ, mã nguồn mở)** và **PRISMA-S** tái định hình tốc độ làm SLR ở tạp chí Q1 mà vẫn bảo toàn khả năng tái lập.",
    aiBreakthroughEn:
      "Open-source active learning (ASReview) paired with PRISMA-S transforms review throughput while preserving reproducibility.",
    traditionalTools: ["Scopus", "Web of Science", "Covidence", "Rayyan", "Zotero"],
    aiTools: ["ASReview LAB", "Elicit", "NotebookLM", "Scite.ai"],
    q1PitfallsVi: [
      "Thay thế tìm kiếm Scopus/WoS bằng câu trả lời của Perplexity/ChatGPT.",
      "Không nêu rõ quy tắc dừng (stopping criterion) khi dùng sàng lọc học máy.",
    ],
    q1PitfallsEn: [
      "Replacing systematic database searches with chatbot answers.",
      "Omitting pre-specified stopping rules for active-learning screening.",
    ],
    relatedDictTerms: [{ id: "systematic-literature-review", label: "PRISMA 2020" }],
    relatedAiRoute: {
      href: "/research-lab/boolean",
      labelVi: "Thực hành chuỗi Boolean",
      labelEn: "Practice Boolean strings",
    },
  },
  {
    slug: "scoping-review",
    code: "20",
    group: "synthesis",
    nameVi: "Tổng quan Phạm vi (Scoping Review — JBI PCC)",
    nameEn: "Scoping Review (JBI PCC)",
    shortName: "Scoping Review",
    aiShiftLevel: "augment",
    goalTags: ["synthesize", "explore"],
    dataTags: ["papers"],
    summaryVi:
      "Khám phá độ rộng của một lĩnh vực nghiên cứu mới/phức tạp, làm rõ định nghĩa khái niệm và lập bản đồ các dạng bằng chứng hiện có theo khung JBI PCC.",
    summaryEn:
      "Maps the breadth of an emerging field, clarifies key concepts, and catalogs available evidence types under the JBI PCC framework.",
    whenToUseVi:
      "Khi chủ đề quá mới hoặc đa ngành khiến câu hỏi chưa đủ hẹp để làm Meta-Analysis hay SLR truyền thống.",
    whenToUseEn:
      "When a topic is broad, emerging, or heterogeneous and unsuitable for narrow effect-size pooling.",
    seminalCitations: [
      "Arksey, H., & O'Malley, L. (2005). Scoping studies: Towards a methodological framework. Int. J. Social Research Methodology, 8(1), 19–32.",
      "Tricco, A. C., et al. (2018). PRISMA extension for scoping reviews (PRISMA-ScR). Annals of Internal Medicine, 169(7), 467–473.",
    ],
    workflowComparison: [
      {
        phaseVi: "Xây khung PCC & Quét tài liệu",
        phaseEn: "PCC Framing & Mapping",
        traditionalVi: "Lập từ khóa và lần ngược trích dẫn thủ công.",
        traditionalEn: "Manual keyword brainstorming and citation snowballing.",
        aiAugmentedVi: "Dùng AI phân rã PCC/từ đồng nghĩa kết hợp **Connected Papers / ResearchRabbit** để quét nhanh các nhánh nghiên cứu liên ngành.",
        aiAugmentedEn: "AI expands PCC synonyms paired with Connected Papers / ResearchRabbit to map cross-disciplinary clusters.",
      },
    ],
    aiBreakthroughVi:
      "Bản đồ trích dẫn trực quan (Citation Mapping) kết hợp AI mở rộng từ khóa giúp giảm thiểu bỏ sót nhánh nghiên cứu quan trọng ngoài ngành gốc.",
    aiBreakthroughEn:
      "Citation-mapping graphs plus AI synonym expansion reduce blind spots across interdisciplinary domains.",
    traditionalTools: ["JBI Manual", "Scopus / WoS", "Zotero"],
    aiTools: ["ResearchRabbit", "Connected Papers", "Litmaps", "ASReview LAB"],
    q1PitfallsVi: [
      "Không phân biệt rõ mục tiêu của Scoping Review (lập bản đồ) với SLR (đánh giá chất lượng/tác động).",
    ],
    q1PitfallsEn: [
      "Conflating scoping-review mapping objectives with systematic-review effectiveness synthesis.",
    ],
    relatedDictTerms: [{ id: "systematic-literature-review", label: "Systematic Review" }],
    relatedAiRoute: {
      href: "/research-lab/frameworks",
      labelVi: "Thực hành Frameworks Lab",
      labelEn: "Open Frameworks Lab",
    },
  },
  {
    slug: "meta-analysis",
    code: "21",
    group: "synthesis",
    nameVi: "Phân tích Tổng hợp Định lượng (Meta-Analysis)",
    nameEn: "Meta-Analysis",
    shortName: "Meta-Analysis",
    aiShiftLevel: "augment",
    goalTags: ["synthesize", "test-model"],
    dataTags: ["papers", "panel-secondary"],
    summaryVi:
      "Gộp thống kê các hệ số kích thước tác động (effect sizes: r, d, OR, β) từ hàng chục/hàng trăm nghiên cứu độc lập để ước lượng hiệu ứng tổng thể và kiểm định thiên lệch xuất bản.",
    summaryEn:
      "Statistically pools effect sizes (r, d, OR, β) across independent primary studies to estimate overall effects and publication bias.",
    whenToUseVi:
      "Khi đã có đủ lượng nghiên cứu thực nghiệm (thường ≥ 15–30 bài) báo cáo cùng một mối quan hệ nhưng kết quả còn trái chiều.",
    whenToUseEn:
      "When sufficient empirical studies (typically ≥ 15–30) report comparable effect sizes with mixed conclusions.",
    seminalCitations: [
      "Borenstein, M., Hedges, L. V., Higgins, J. P. T., & Rothstein, H. R. (2021). Introduction to meta-analysis (2nd ed.). Wiley.",
      "Hunter, J. E., & Schmidt, F. L. (2014). Methods of meta-analysis (3rd ed.). Sage.",
    ],
    workflowComparison: [
      {
        phaseVi: "Trích xuất ma trận tương quan & Moderator",
        phaseEn: "Effect-Size Extraction",
        traditionalVi: "Mở từng PDF dò ma trận tương quan và chép tay rất dễ sai dấu.",
        traditionalEn: "Manually copying correlation matrices and sample sizes from PDFs.",
        aiAugmentedVi: "AI hỗ trợ định vị đúng bảng kết quả trong PDF và viết script kiểm tra bất nhất số học, quy đổi chỉ số (t, F, p → r) tự động.",
        aiAugmentedEn: "AI locates target tables, flags arithmetic mismatches, and scripts conversions (t, F, p → r) in R.",
      },
    ],
    aiBreakthroughVi:
      "Giảm mạnh lỗi nhập liệu thủ công và hỗ trợ **Living Meta-Analysis** (tự động cập nhật khi có bài báo mới) qua script R (`metafor`).",
    aiBreakthroughEn:
      "Reduces manual extraction errors and enables reproducible R (`metafor`) living meta-analyses.",
    traditionalTools: ["R (metafor, psychmeta)", "CMA (Comprehensive Meta-Analysis)"],
    aiTools: ["Elicit (table extraction)", "Claude (conversion scripts)"],
    q1PitfallsVi: [
      "Gộp hệ số β chuẩn hóa và chưa chuẩn hóa sai quy tắc, hoặc quên kiểm tra publication bias (funnel plot, Egger's test).",
    ],
    q1PitfallsEn: [
      "Mixing incompatible effect-size metrics or omitting publication-bias checks (Egger's test, funnel plots).",
    ],
    relatedDictTerms: [{ id: "publication-bias", label: "Publication Bias" }],
    relatedAiRoute: {
      href: "/ai-nghien-cuu/cong-cu",
      labelVi: "Tìm công cụ trích xuất PDF",
      labelEn: "Find PDF extraction tools",
    },
  },
  {
    slug: "bibliometric-analysis",
    code: "22",
    group: "synthesis",
    nameVi: "Trắc lượng Thư mục (Bibliometric Analysis)",
    nameEn: "Bibliometric Analysis",
    shortName: "Bibliometrics",
    aiShiftLevel: "augment",
    goalTags: ["synthesize"],
    dataTags: ["papers", "network-sim"],
    summaryVi:
      "Phân tích định lượng dữ liệu thư mục lớn (đồng trích dẫn, đồng từ khóa, mạng lưới tác giả/quốc gia) để vẽ bản đồ cấu trúc tri thức của một lĩnh vực.",
    summaryEn:
      "Quantitative mapping of large bibliographic metadata corpora (co-citation, co-word, collaboration networks) to chart a field's intellectual structure.",
    whenToUseVi:
      "Khi phạm vi nghiên cứu rất rộng (500–10.000+ bài) và mục tiêu là nhận diện cụm chủ đề, tác giả/tạp chí nòng cốt và xu hướng tiến hóa theo thời gian.",
    whenToUseEn:
      "When corpora are too large (500–10,000+ records) for manual review and the goal is structural/trend mapping.",
    seminalCitations: [
      "Donthu, N., Kumar, S., Mukherjee, D., Pandey, N., & Lim, W. M. (2021). How to conduct a bibliometric analysis: An overview and guidelines. Journal of Business Research, 133, 285–296.",
      "Aria, M., & Cuccurullo, M. (2017). bibliometrix: An R-tool for comprehensive science mapping analysis. Journal of Informetrics, 11(4), 959–975.",
    ],
    workflowComparison: [
      {
        phaseVi: "Làm sạch từ khóa & Đặt tên cụm",
        phaseEn: "Thesaurus & Cluster Naming",
        traditionalVi: "Gộp thủ công 'AI', 'Artificial Intelligence', 'A.I.' và đọc tiêu đề để đặt tên cụm.",
        traditionalEn: "Manual thesaurus merging and reading titles to label clusters.",
        aiAugmentedVi: "AI tự sinh file thesaurus đồng nghĩa cho VOSviewer và kết hợp **Topic Modeling / LLM** đọc abstract của từng cụm để đặt nhãn chính xác hơn.",
        aiAugmentedEn: "AI drafts VOSviewer thesaurus files and pairs Topic Modeling/LLMs to synthesize cluster themes from abstracts.",
      },
    ],
    aiBreakthroughVi:
      "Nâng cấp Bibliometrics từ 'vẽ mạng lưới từ khóa đẹp' lên **diễn giải chiều sâu nội dung** của từng cụm nhờ kết hợp NLP/BERTopic.",
    aiBreakthroughEn:
      "Moves bibliometrics beyond descriptive keyword maps into deeper semantic cluster interpretation via BERTopic/NLP.",
    traditionalTools: ["VOSviewer", "R (bibliometrix)", "CiteSpace", "Gephi"],
    aiTools: ["Python (BERTopic)", "Litmaps", "Connected Papers"],
    q1PitfallsVi: [
      "Chỉ chụp hình mạng lưới VOSviewer mô tả số bài/quốc gia mà thiếu phân tích lý thuyết và định hướng nghiên cứu mới (desk reject rất cao).",
    ],
    q1PitfallsEn: [
      "Submitting purely descriptive 'who published most' bibliometric counts without theoretical synthesis.",
    ],
    relatedDictTerms: [{ id: "systematic-literature-review", label: "Systematic Review" }],
    relatedAiRoute: {
      href: "/research-lab/data-prisma",
      labelVi: "Thực hành Data & PRISMA Lab",
      labelEn: "Open Data & PRISMA Lab",
    },
  },

  // ================= 06. COMPUTATIONAL & MODERN =================
  {
    slug: "computational-text-nlp",
    code: "23",
    group: "computational",
    nameVi: "Phân tích Văn bản Tự động (NLP, Topic Modeling & LLM-as-a-Judge)",
    nameEn: "Computational Text Analysis (NLP & LLM Annotation)",
    shortName: "NLP / LLM Text",
    aiShiftLevel: "transform",
    goalTags: ["explore", "test-model", "synthesize"],
    dataTags: ["text-interview", "panel-secondary"],
    summaryVi:
      "Biến dữ liệu văn bản phi cấu trúc quy mô lớn (báo cáo thường niên, review, mạng xã hội, phát biểu CEO) thành biến định lượng có thể đưa vào mô hình kinh tế lượng.",
    summaryEn:
      "Transforms large unstructured text corpora (filings, reviews, social posts, earnings calls) into structured quantitative variables.",
    whenToUseVi:
      "Khi cần đo lường cảm xúc, chủ đề, giọng điệu lãnh đạo, tính mơ hồ hay chiến lược từ hàng nghìn đến hàng triệu văn bản.",
    whenToUseEn:
      "Ideal when operationalizing sentiment, strategic frames, uncertainty, or discourse across thousands to millions of documents.",
    seminalCitations: [
      "Gentzkow, M., Kelly, B., & Taddy, M. (2019). Text as data. Journal of Economic Literature, 57(3), 535–574.",
      "Gilardi, F., Alizadeh, M., & Kubli, M. (2023). ChatGPT outperforms crowd workers for text-annotation tasks. PNAS, 120(30), e2305016120.",
    ],
    workflowComparison: [
      {
        phaseVi: "Biểu diễn & Gắn nhãn văn bản",
        phaseEn: "Representation & Labeling",
        traditionalVi: "Đếm từ bằng từ điển cố định (LIWC, Loughran–McDonald) hoặc thuê sinh viên gắn nhãn (crowdsourcing).",
        traditionalEn: "Static bag-of-words dictionaries (LIWC, Loughran–McDonald) or crowd-worker annotation.",
        aiAugmentedVi: "**BERTopic, Embeddings & Zero-shot/Few-shot LLM Annotation** hiểu ngữ cảnh, phủ định và mỉa mai chính xác hơn từ điển tĩnh.",
        aiAugmentedEn: "**BERTopic, dense embeddings, and zero/few-shot LLM annotation** capture context, negation, and nuance far beyond word counts.",
      },
    ],
    aiBreakthroughVi:
      "Đây là phương pháp bị **AI tái định hình sâu sắc nhất**: cho phép gán nhãn văn bản chuẩn học thuật với chi phí rất nhỏ và độ chính xác cao khi có bước hiệu chuẩn bằng người (human calibration).",
    aiBreakthroughEn:
      "Arguably the most transformed method: structured LLM annotation scales text-as-data dramatically once calibrated against human labels.",
    traditionalTools: ["R (quanteda, stm)", "LIWC", "Python (NLTK)"],
    aiTools: ["Python (BERTopic, Transformers)", "Gemini / Claude API"],
    q1PitfallsVi: [
      "Dùng mô hình LLM để gán nhãn mà không kiểm định F1 / Krippendorff's α trên mẫu vàng do con người chấm độc lập.",
      "Không kiểm soát độ nhạy với prompt (prompt sensitivity) và khả năng tái lập (temperature = 0, ghi rõ phiên bản model).",
    ],
    q1PitfallsEn: [
      "Skipping F1 / Krippendorff's α validation against an independent human-labeled gold set.",
      "Omitting model version, temperature, and prompt-sensitivity checks.",
    ],
    relatedDictTerms: [{ id: "construct-validity", label: "Construct Validity" }],
    relatedAiRoute: {
      href: "/ai-nghien-cuu/prompt",
      labelVi: "Thiết kế prompt gắn nhãn",
      labelEn: "Design annotation prompt",
    },
  },
  {
    slug: "social-network-analysis",
    code: "24",
    group: "computational",
    nameVi: "Phân tích Mạng lưới Xã hội (SNA)",
    nameEn: "Social Network Analysis (SNA)",
    shortName: "SNA",
    aiShiftLevel: "augment",
    goalTags: ["explore", "test-model"],
    dataTags: ["network-sim", "panel-secondary"],
    summaryVi:
      "Mô hình hóa mối quan hệ giữa các thực thể (cá nhân, hội đồng quản trị, doanh nghiệp, quốc gia) bằng lý thuyết đồ thị để đo lường quyền lực trung tâm, lỗ hổng cấu trúc và lan truyền.",
    summaryEn:
      "Uses graph theory to model relationships among actors (boards, firms, researchers) and quantify centrality, brokerage, and contagion.",
    whenToUseVi:
      "Khi kết quả không chỉ phụ thuộc vào thuộc tính riêng của chủ thể mà phụ thuộc mạnh vào vị trí và cấu trúc kết nối của họ.",
    whenToUseEn:
      "When outcomes depend on relational position, structural holes, and network contagion rather than isolated attributes.",
    seminalCitations: [
      "Wasserman, S., & Faust, K. (1994). Social network analysis: Methods and applications. Cambridge University Press.",
      "Granovetter, M. (1973). The strength of weak ties. American Journal of Sociology, 78(6), 1360–1380.",
    ],
    workflowComparison: [
      {
        phaseVi: "Trích xuất cạnh (Edges) & Dự báo liên kết",
        phaseEn: "Graph Extraction & Link Prediction",
        traditionalVi: "Lập ma trận kề thủ công từ khảo sát/báo cáo thường niên.",
        traditionalEn: "Manually encoding adjacency matrices from surveys or disclosures.",
        aiAugmentedVi: "Dùng NLP/NER trích xuất tự động mạng lưới đối tác từ tin tức/báo cáo và áp dụng **Graph Neural Networks (GNN)** dự báo liên kết mới.",
        aiAugmentedEn: "NLP/NER extracts inter-firm edges automatically from filings, while **GNNs** predict emerging links and diffusion.",
      },
    ],
    aiBreakthroughVi:
      "Kết hợp **NLP trích xuất thực thể (NER)** với **GNN** giúp dựng được các mạng lưới doanh nghiệp/chuỗi cung ứng động theo thời gian thực.",
    aiBreakthroughEn:
      "Pairing NER relation extraction with GNNs enables dynamic, large-scale supply-chain and interlocking-board networks.",
    traditionalTools: ["Gephi", "R (igraph, statnet)", "UCINET"],
    aiTools: ["Python (NetworkX, PyTorch Geometric)", "LLM NER extraction"],
    q1PitfallsVi: [
      "Quên rằng các nút trong mạng lưới không độc lập nhau (vi phạm giả định i.i.d. nếu chạy OLS thường thay vì ERGM/QAP).",
    ],
    q1PitfallsEn: [
      "Running naive OLS on interdependent network ties instead of ERGM or QAP permutation tests.",
    ],
    relatedDictTerms: [{ id: "endogeneity", label: "Endogeneity" }],
    relatedAiRoute: {
      href: "/ai-nghien-cuu/cong-cu",
      labelVi: "Tìm công cụ hỗ trợ code",
      labelEn: "Find coding AI tools",
    },
  },
  {
    slug: "agent-based-modeling",
    code: "25",
    group: "computational",
    nameVi: "Mô phỏng Dựa trên Tác tử (Agent-Based Modeling — ABM)",
    nameEn: "Agent-Based Modeling (ABM)",
    shortName: "ABM",
    aiShiftLevel: "transform",
    goalTags: ["simulate", "explore"],
    dataTags: ["network-sim"],
    summaryVi:
      "Xây dựng môi trường mô phỏng gồm nhiều tác tử tự chủ tương tác theo luật để quan sát các hiện tượng vĩ mô nổi sinh (emergent behavior) khó kiểm nghiệm ngoài đời.",
    summaryEn:
      "Simulates autonomous interacting agents to study emergent macro-level dynamics that are costly or impossible to test directly.",
    whenToUseVi:
      "Khi nghiên cứu lan truyền tin giả, khủng hoảng ngân hàng, biến đổi khí hậu hoặc thích ứng thị trường theo thời gian.",
    whenToUseEn:
      "Ideal for contagion, market dynamics, bank runs, or policy diffusion under complex adaptive feedback.",
    seminalCitations: [
      "Epstein, J. M., & Axtell, R. (1996). Growing artificial societies. MIT Press.",
      "Park, J. S., O'Brien, J. C., Cai, C. J., Morris, M. R., Liang, P., & Bernstein, M. S. (2023). Generative agents: Interactive simulacra of human behavior. UIST '23.",
    ],
    workflowComparison: [
      {
        phaseVi: "Thiết lập hành vi tác tử",
        phaseEn: "Agent Decision Rules",
        traditionalVi: "Lập trình các luật cứng `if-else` hoặc hàm lợi ích toán học đơn giản.",
        traditionalEn: "Hard-coded `if-else` heuristics or simplified utility equations.",
        aiAugmentedVi: "**Generative Agents (LLM-powered ABM)** cho phép tác tử có trí nhớ, lập kế hoạch và giao tiếp bằng ngôn ngữ tự nhiên sát hành vi xã hội hơn.",
        aiAugmentedEn: "**Generative Agents** endow simulated actors with memory, reflection, and natural-language social interaction.",
      },
    ],
    aiBreakthroughVi:
      "Bước nhảy vọt từ tác tử cơ học (`if-else`) lên **Generative Agents** (Park et al., 2023) mở ra biên giới mới cho mô phỏng kinh tế học hành vi và xã hội học.",
    aiBreakthroughEn:
      "Generative Agents push ABM beyond rigid math rules toward believable memory-driven behavioral simulations.",
    traditionalTools: ["NetLogo", "Python (Mesa)", "AnyLogic"],
    aiTools: ["Python (Mesa + LLM APIs)", "Agent frameworks"],
    q1PitfallsVi: [
      "Không hiệu chuẩn (calibrate) mô phỏng với dữ liệu thực tế mà coi kết quả mô phỏng như bằng chứng thực nghiệm khẳng định.",
    ],
    q1PitfallsEn: [
      "Presenting uncalibrated LLM-agent simulations as proof of real-world human behavior.",
    ],
    relatedDictTerms: [{ id: "construct-validity", label: "Construct Validity" }],
    relatedAiRoute: {
      href: "/ai-nghien-cuu/hoach-dinh",
      labelVi: "Thiết kế quy trình mô phỏng",
      labelEn: "Design simulation workflow",
    },
  },
  {
    slug: "fsqca-configurational",
    code: "26",
    group: "computational",
    nameVi: "Phân tích So sánh Định tính Mờ (fsQCA)",
    nameEn: "Fuzzy-Set Qualitative Comparative Analysis (fsQCA)",
    shortName: "fsQCA",
    aiShiftLevel: "accelerate",
    goalTags: ["explore", "test-model"],
    dataTags: ["survey", "panel-secondary", "text-interview"],
    summaryVi:
      "Phương pháp cấu hình (configurational) xác định các tổ hợp điều kiện đủ và cần (nhân quả bất đối xứng & equifinality) dẫn đến cùng một kết quả.",
    summaryEn:
      "Configurational set-theoretic method identifying necessary and sufficient combinations of conditions producing an outcome (asymmetry and equifinality).",
    whenToUseVi:
      "Rất được ưa chuộng trong Marketing (JBR) và Quản trị chiến lược khi muốn tìm 'nhiều con đường khác nhau dẫn đến thành công', đặc biệt hiệu quả với mẫu vừa/nhỏ (N = 15–150+) hoặc kết hợp sau PLS-SEM.",
    whenToUseEn:
      "Popular in Marketing and Strategy for revealing multiple sufficient recipes for an outcome, standalone or paired with PLS-SEM.",
    seminalCitations: [
      "Ragin, C. C. (2008). Redesigning social inquiry: Fuzzy sets and beyond. University of Chicago Press.",
      "Pappas, I. O., & Woodside, A. G. (2021). Fuzzy-set qualitative comparative analysis (fsQCA): Guidelines for research practice in Information Systems and marketing. IJIM, 58, 102310.",
    ],
    workflowComparison: [
      {
        phaseVi: "Hiệu chuẩn & Diễn giải cấu hình",
        phaseEn: "Calibration & Recipe Naming",
        traditionalVi: "Hiệu chuẩn thủ công trong phần mềm fsQCA cũ và khó giải thích nhiều đường cấu hình.",
        traditionalEn: "Manual calibration in legacy GUI software and tedious solution interpretation.",
        aiAugmentedVi: "AI tự viết script R (`QCA`, `SetMethods`) chạy trọn bộ phân tích cần/đủ, độ nhạy ngưỡng hiệu chuẩn (calibration sensitivity) và kiểm tra dự báo NCA.",
        aiAugmentedEn: "AI scripts R (`QCA`, `SetMethods`) pipelines covering necessity, sufficiency, calibration sensitivity, and complementary NCA.",
      },
    ],
    aiBreakthroughVi:
      "Hỗ trợ kết hợp mượt mà quy trình hiện đại **PLS-SEM + NCA + fsQCA** trên cùng một kịch bản tái lập và diễn giải rõ các 'recipe' cấu hình.",
    aiBreakthroughEn:
      "Streamlines modern hybrid **PLS-SEM + NCA + fsQCA** pipelines with reproducible calibration sensitivity checks.",
    traditionalTools: ["fsQCA 4.0", "R (QCA, SetMethods, NCA)"],
    aiTools: ["Claude / ChatGPT (R QCA scripting)"],
    q1PitfallsVi: [
      "Đặt ngưỡng hiệu chuẩn (full membership / crossover / full non-membership) tùy tiện không có lý do lý thuyết hoặc phân vị.",
      "Bỏ qua kiểm tra mẫu phản biện/phân tích ngược (negation of outcome) trong fsQCA.",
    ],
    q1PitfallsEn: [
      "Choosing arbitrary calibration anchors without theoretical or empirical justification.",
      "Skipping asymmetric negation tests (~Outcome) and predictive validity checks.",
    ],
    relatedDictTerms: [{ id: "heterotrait-monotrait-ratio-of-correlations-htmt", label: "HTMT Ratio" }],
    relatedAiRoute: {
      href: "/ai-nghien-cuu/prompt",
      labelVi: "Prompt viết code R fsQCA",
      labelEn: "Get fsQCA R prompt",
    },
  },
  {
    slug: "necessary-condition-analysis",
    code: "27",
    group: "computational",
    nameVi: "Phân tích Điều kiện Cần (NCA)",
    nameEn: "Necessary Condition Analysis (NCA)",
    shortName: "NCA",
    aiShiftLevel: "augment",
    goalTags: ["test-model", "explore"],
    dataTags: ["survey", "panel-secondary"],
    summaryVi:
      "Xác định các yếu tố bắt buộc phải có ('must-have') để đạt được mức kết quả mục tiêu, vượt qua giới hạn logic trung bình cộng bù trừ của hồi quy và SEM.",
    summaryEn:
      "Identifies must-have bottleneck conditions required to achieve target outcome levels, complementing average-effect sufficiency logic in regression and SEM.",
    whenToUseVi:
      "Lý tưởng khi kết hợp với PLS-SEM (Richter et al., 2020) hoặc fsQCA để phân biệt yếu tố 'có thì tốt hơn' (should-have) với yếu tố 'thiếu là thất bại' (must-have).",
    whenToUseEn:
      "Ideal alongside PLS-SEM (Richter et al., 2020) or fsQCA to separate 'should-have' determinants from non-compensatory 'must-have' bottlenecks.",
    seminalCitations: [
      "Dul, J. (2016). Necessary condition analysis (NCA): Logic and methodology of 'necessary but not sufficient' causality. Organizational Research Methods, 19(1), 10–52.",
      "Richter, N. F., Schubring, S., Hauff, S., Ringle, C. M., & Sarstedt, M. (2020). When predictors of outcomes are necessary: Guidelines for the combined use of PLS-SEM and NCA. Industrial Management & Data Systems, 120(12), 2243–2267.",
    ],
    workflowComparison: [
      {
        phaseVi: "Ước lượng đường trần (Ceiling Line)",
        phaseEn: "Ceiling Line Estimation",
        traditionalVi: "Chạy thủ công gói NCA trong R để vẽ biểu đồ phân tán và đường trần CE-FDH / CR-FDH.",
        traditionalEn: "Manual scripting in R's NCA package to fit CE-FDH and CR-FDH ceiling lines.",
        aiAugmentedVi: "AI sinh script tái lập kết hợp điểm biến tiềm ẩn từ PLS-SEM (seminr) sang NCA kèm kiểm định hoán vị 10.000 lần và kiểm tra ngoại lai đường trần.",
        aiAugmentedEn: "AI pipelines latent variable scores from PLS-SEM directly into NCA with 10,000-permutation tests and ceiling-outlier diagnostics.",
      },
      {
        phaseVi: "Diễn giải Bảng cổ chai (Bottleneck)",
        phaseEn: "Bottleneck Table Interpretation",
        traditionalVi: "Đọc thủ công từng mức ngưỡng 10%–100% và viết hàm ý quản trị.",
        traditionalEn: "Manually translating percentile bottleneck thresholds into managerial rules.",
        aiAugmentedVi: "Tự động chuyển hóa bảng Bottleneck thành lộ trình ưu tiên đầu tư nguồn lực theo từng nấc mục tiêu KPI.",
        aiAugmentedEn: "Translates bottleneck tables into phased resource-allocation roadmaps tied to target outcome tiers.",
      },
    ],
    aiBreakthroughVi:
      "Tự động hóa trọn gói quy trình **PLS-SEM + NCA** (trích latent scores, chạy permutation p-value, lọc ceiling outliers và tạo bảng Bottleneck chuẩn tạp chí Q1).",
    aiBreakthroughEn:
      "Automates end-to-end **PLS-SEM + NCA** workflows including permutation testing, ceiling-outlier checks, and publication-ready bottleneck tables.",
    traditionalTools: ["R (NCA)", "SmartPLS 4"],
    aiTools: ["Claude / ChatGPT (R NCA + seminr pipeline)"],
    q1PitfallsVi: [
      "Chỉ báo cáo effect size d mà quên kiểm định ý nghĩa thống kê bằng permutation test (10.000 mẫu, p < 0.05).",
      "Không kiểm tra ngoại lai ở góc trên bên trái (ceiling zone) làm thổi phồng hoặc bóp méo hiệu ứng d.",
    ],
    q1PitfallsEn: [
      "Reporting effect size d without running the permutation significance test (10,000 resamples, p < 0.05).",
      "Ignoring single outliers in the upper-left empty space that artificially inflate or collapse ceiling effect sizes.",
    ],
    relatedDictTerms: [
      { id: "necessary-condition-analysis", label: "NCA" },
      { id: "effect-size-d-in-nca", label: "NCA Effect Size (d)" },
    ],
    relatedAiRoute: {
      href: "/ai-nghien-cuu/prompt",
      labelVi: "Prompt viết script PLS-SEM + NCA",
      labelEn: "Get PLS-SEM + NCA prompt",
    },
  },
  {
    slug: "double-causal-ml",
    code: "28",
    group: "causal",
    nameVi: "Học máy Nhân quả & Double ML (DML / Causal Forests)",
    nameEn: "Causal Machine Learning & Double ML (DML / Causal Forests)",
    shortName: "DoubleML",
    aiShiftLevel: "transform",
    goalTags: ["causal", "test-model"],
    dataTags: ["panel-secondary", "survey"],
    summaryVi:
      "Kết hợp suy luận nhân quả kinh tế lượng với thuật toán học máy (Random Forests, Gradient Boosting, Lasso) để kiểm soát hàng trăm biến nhiễu phi tuyến và ước lượng hiệu ứng bất đồng nhất CATE.",
    summaryEn:
      "Combines econometric causal inference with machine learning (Random Forests, GBM, Lasso) to control high-dimensional nonlinear confounders and estimate heterogeneous treatment effects (CATE).",
    whenToUseVi:
      "Khi có rất nhiều biến kiểm soát (high-dimensional controls), mối quan hệ phi tuyến phức tạp, hoặc cần khám phá chính sách/can thiệp tác động mạnh nhất lên phân khúc nào (CATE).",
    whenToUseEn:
      "Use when facing high-dimensional nonlinear confounders or when targeting heterogeneous treatment effects (CATE) across subgroups in large observational or experimental datasets.",
    seminalCitations: [
      "Chernozhukov, V., Chetverikov, D., Demirer, M., Duflo, E., Hansen, C., Newey, W., & Robins, J. (2018). Double/debiased machine learning for treatment and structural parameters. The Econometrics Journal, 21(1), C1–C68.",
      "Wager, S., & Athey, S. (2018). Estimation and inference of heterogeneous treatment effects using random forests. Journal of the American Statistical Association, 113(523), 1228–1242.",
    ],
    workflowComparison: [
      {
        phaseVi: "Khử nhiễu & Cross-fitting",
        phaseEn: "Orthogonalization & Cross-Fitting",
        traditionalVi: "Tự chọn biến kiểm soát thủ công theo cảm tính và giả định quan hệ tuyến tính trong OLS.",
        traditionalEn: "Ad-hoc linear covariate selection prone to functional-form misspecification.",
        aiAugmentedVi: "Dùng Neyman orthogonalization + K-fold cross-fitting (`DoubleML` / `EconML`) để loại thiên lệch regularization và suy luận khoảng tin cậy chuẩn.",
        aiAugmentedEn: "Applies Neyman orthogonalization with K-fold cross-fitting (`DoubleML`/`EconML`) to achieve root-N valid inference despite ML nuisance estimators.",
      },
      {
        phaseVi: "Phân tích hiệu ứng dị biệt (CATE)",
        phaseEn: "Heterogeneous Effects (CATE)",
        traditionalVi: "Tự cắt phân nhóm thủ công (subgroup analysis) dễ dính lỗi p-hacking.",
        traditionalEn: "Manual subgroup slicing vulnerable to multiple-testing and p-hacking.",
        aiAugmentedVi: "Dùng Honest Causal Forests (`grf`) kèm kiểm định calibration / AUTOC để phát hiện chính xác phân khúc hưởng lợi cao nhất.",
        aiAugmentedEn: "Honest Causal Forests (`grf`) with omnibus calibration and TOC/AUTOC tests uncover valid treatment heterogeneity.",
      },
    ],
    aiBreakthroughVi:
      "Bản thân phương pháp là bước nhảy vọt giao thoa AI × Kinh tế lượng: vừa giữ chuẩn suy luận nhân quả không chệch, vừa tận dụng sức mạnh học phi tuyến của Machine Learning.",
    aiBreakthroughEn:
      "Inherently fuses ML predictive power with econometric causal identification, enabling unbiased ATE/CATE inference in high-dimensional settings.",
    traditionalTools: ["R (grf, DoubleML)", "Python (EconML, DoubleML, DoWhy)"],
    aiTools: ["Causal Forests (grf)", "EconML / DoubleML", "Claude / ChatGPT (pipeline audit)"],
    q1PitfallsVi: [
      "ML KHÔNG thể tự giải quyết biến nhiễu không quan sát được (unobserved confounding) — vẫn bắt buộc phải có chiến lược định danh (CIA, IV, hoặc RCT).",
      "Bỏ qua cross-fitting khiến sai số chuẩn bị bóp méo do overfitting của mô hình nuisance.",
    ],
    q1PitfallsEn: [
      "ML cannot fix unobserved confounding—identification still rests on unconfoundedness, IV, or randomization.",
      "Omitting cross-fitting induces regularization and overfitting bias in treatment effect standard errors.",
    ],
    relatedDictTerms: [
      { id: "double-machine-learning", label: "Double Machine Learning" },
      { id: "causal-forest", label: "Causal Forest" },
    ],
    relatedAiRoute: {
      href: "/ai-nghien-cuu/hoach-dinh",
      labelVi: "Hoạch định nghiên cứu Causal ML",
      labelEn: "Plan Causal ML study",
    },
  },
  {
    slug: "discrete-choice-conjoint",
    code: "29",
    group: "causal",
    nameVi: "Thí nghiệm Lựa chọn Rời rạc & Conjoint (DCE / CBC)",
    nameEn: "Discrete Choice Experiments & Conjoint Analysis (DCE / CBC)",
    shortName: "DCE / Conjoint",
    aiShiftLevel: "augment",
    goalTags: ["causal", "test-model"],
    dataTags: ["survey"],
    summaryVi:
      "Đặt người tham gia vào chuỗi tình huống lựa chọn đa thuộc tính (choice sets) dựa trên Lý thuyết Hữu dụng Ngẫu nhiên để đo lường tầm quan trọng thuộc tính và Mức sẵn lòng chi trả (WTP).",
    summaryEn:
      "Presents respondents with multi-attribute choice tasks grounded in Random Utility Theory to estimate causal part-worth utilities, attribute importance, and Willingness to Pay (WTP).",
    whenToUseVi:
      "Cực mạnh trong Marketing, Kinh tế hành vi, Chính sách công và Y tế khi cần đo sự đánh đổi (trade-off) giữa giá, nhãn sinh thái, thương hiệu hoặc gói chính sách chưa xuất hiện trên thị trường.",
    whenToUseEn:
      "Ideal in marketing, behavioral economics, public policy, and health economics for quantifying attribute trade-offs and WTP for novel products or policies.",
    seminalCitations: [
      "McFadden, D. (1974). Conditional logit analysis of qualitative choice behavior. In P. Zarembka (Ed.), Frontiers in Econometrics (pp. 105–142). Academic Press.",
      "Train, K. E. (2009). Discrete choice methods with simulation (2nd ed.). Cambridge University Press.",
    ],
    workflowComparison: [
      {
        phaseVi: "Thiết kế ma trận D-efficient",
        phaseEn: "D-Efficient Design",
        traditionalVi: "Thiết kế thủ công dễ bị trùng tổ hợp chi phối (dominant alternatives) hoặc quá nhiều choice tasks.",
        traditionalEn: "Manual choice-set construction risks dominant alternatives and respondent fatigue.",
        aiAugmentedVi: "Dùng thuật toán tối ưu D-error (`idefix`, `Ngene`) và AI kiểm thử độ dễ hiểu của thẻ lựa chọn (choice cards) trước khi chạy pilot.",
        aiAugmentedEn: "Bayesian D-efficient optimization (`idefix`/`Ngene`) combined with AI cognitive-load auditing of choice cards prior to piloting.",
      },
      {
        phaseVi: "Ước lượng Mixed Logit & WTP",
        phaseEn: "Mixed Logit & WTP Estimation",
        traditionalVi: "Chạy Conditional Logit cơ bản (dễ vi phạm giả định IIA).",
        traditionalEn: "Basic Conditional Logit prone to IIA violations.",
        aiAugmentedVi: "Tự động sinh script `apollo` / `mlogit` chạy Mixed Logit (WTP-space), Latent Class Logit và mô phỏng thị phần kịch bản.",
        aiAugmentedEn: "Reproducible `apollo`/`mlogit` scripts estimating WTP-space Mixed Logit, Latent Class Logit, and market-share simulations.",
      },
    ],
    aiBreakthroughVi:
      "Rút ngắn thiết kế thí nghiệm D-efficient, tự động hóa kiểm tra giả định IIA, ước lượng Mixed Logit trong không gian WTP và mô phỏng thị phần tương tác.",
    aiBreakthroughEn:
      "Accelerates D-efficient choice-set construction, WTP-space Mixed Logit estimation, and counterfactual market-share simulation.",
    traditionalTools: ["R (apollo, mlogit, idefix)", "Sawtooth Software", "Ngene", "Stata (mixlogit)"],
    aiTools: ["Claude / ChatGPT (apollo & idefix scripts)", "Python (Biogeme)"],
    q1PitfallsVi: [
      "Đưa quá 6–7 thuộc tính hoặc >12 câu hỏi lựa chọn gây mệt mỏi nhận thức (attribute non-attendance).",
      "Không có phương án 'Không chọn' (opt-out) và không dùng cheap-talk script để giảm thiên lệch giả định (hypothetical bias).",
    ],
    q1PitfallsEn: [
      "Exceeding 6–7 attributes or 12 choice tasks triggers cognitive fatigue and attribute non-attendance.",
      "Omitting an opt-out option or cheap-talk script inflates willingness-to-pay via hypothetical bias.",
    ],
    relatedDictTerms: [
      { id: "discrete-choice-experiment-dce", label: "Discrete Choice Experiment (DCE)" },
      { id: "conjoint-analysis", label: "Conjoint Analysis" },
    ],
    relatedAiRoute: {
      href: "/ai-nghien-cuu/prompt",
      labelVi: "Prompt thiết kế kịch bản DCE",
      labelEn: "Get DCE design prompt",
    },
  },
  {
    slug: "latent-class-profile-analysis",
    code: "30",
    group: "quantitative",
    nameVi: "Phân tích Lớp Ẩn & Hồ sơ Ẩn (LCA / LPA / FIMIX-PLS)",
    nameEn: "Latent Class & Latent Profile Analysis (LCA / LPA / FIMIX-PLS)",
    shortName: "LCA / LPA",
    aiShiftLevel: "accelerate",
    goalTags: ["explore", "test-model"],
    dataTags: ["survey", "panel-secondary"],
    summaryVi:
      "Phương pháp hướng con người (person-centered) giúp phát hiện các phân khúc ẩn đồng nhất bên trong dữ liệu mà phân tích hướng biến số (variable-centered) truyền thống bỏ qua.",
    summaryEn:
      "Person-centered finite mixture modeling that uncovers unobserved homogeneous subpopulations hidden within aggregate variable-centered analyses.",
    whenToUseVi:
      "Khi nghi ngờ tồn tại nhiều nhóm khách hàng/nhân viên có cấu trúc hành vi khác biệt rõ rệt, hoặc cần kiểm chứng tính bất đồng nhất ẩn (unobserved heterogeneity) trong SEM bằng FIMIX-PLS.",
    whenToUseEn:
      "Use when theoretical or empirical heterogeneity suggests distinct latent consumer/employee profiles, or to audit unobserved heterogeneity in SEM via FIMIX-PLS.",
    seminalCitations: [
      "Nylund, K. L., Asparouhov, T., & Muthén, B. O. (2007). Deciding on the number of classes in latent class analysis and growth mixture modeling: A Monte Carlo simulation study. Structural Equation Modeling, 14(4), 535–569.",
      "Spurk, D., Hirschi, A., Wang, M., Valero, D., & Kauffeld, S. (2020). Latent profile analysis: A review and 'how to' guide of its application within vocational behavior research. Journal of Vocational Behavior, 120, 103445.",
    ],
    workflowComparison: [
      {
        phaseVi: "Chọn số lượng lớp tối ưu (K)",
        phaseEn: "Class Enumeration",
        traditionalVi: "Chạy lặp thủ công từng mô hình K = 1..6 trong Mplus và chép tay bảng AIC/BIC/BLRT.",
        traditionalEn: "Manually running sequential K = 1..6 Mplus models and transcribing fit indices.",
        aiAugmentedVi: "AI sinh script `tidyLPA` / `MplusAutomation` tự chạy K = 1..7, tổng hợp bảng AIC, BIC, SABIC, Entropy, LMR/BLRT và vẽ biểu đồ profile tự động.",
        aiAugmentedEn: "Automates K = 1..7 enumeration via `tidyLPA`/`MplusAutomation`, tabulating BIC, SABIC, Entropy, and BLRT with profile plots.",
      },
      {
        phaseVi: "Liên kết biến tiền đề & kết quả",
        phaseEn: "Antecedents & Distal Outcomes",
        traditionalVi: "Gán cứng nhãn lớp (hard classify-analyze) rồi chạy ANOVA làm lệch sai số chuẩn.",
        traditionalEn: "Naive hard classify-analyze causing classification-error bias.",
        aiAugmentedVi: "Triển khai đúng quy trình 3 bước hiện đại (R3STEP cho biến tiền đề, BCH cho biến kết quả) để bảo toàn bất định phân loại.",
        aiAugmentedEn: "Implements bias-adjusted 3-step procedures (R3STEP for predictors, BCH for distal outcomes) preserving classification uncertainty.",
      },
    ],
    aiBreakthroughVi:
      "Tự động hóa trọn gói bảng so sánh mô hình K-lớp, kiểm tra hội tụ đa điểm khởi tạo (random starts) và sinh trực quan hóa biểu đồ hồ sơ chuẩn tạp chí.",
    aiBreakthroughEn:
      "Streamlines multi-class model enumeration, multi-start convergence checks, and publication-grade latent profile visualization.",
    traditionalTools: ["Mplus", "R (tidyLPA, poLCA, mclust)", "SmartPLS 4 (FIMIX-PLS)"],
    aiTools: ["Claude / ChatGPT (MplusAutomation & tidyLPA scripts)"],
    q1PitfallsVi: [
      "Chỉ dựa vào Entropy cao mà bỏ qua BIC/SABIC, kiểm định BLRT và tính diễn giải lý thuyết của lớp nhỏ (< 5% mẫu).",
      "Gán cứng phân loại (modal assignment) rồi chạy hồi quy thông thường thay vì dùng phương pháp R3STEP / BCH.",
    ],
    q1PitfallsEn: [
      "Selecting class count on Entropy alone while ignoring BIC/SABIC, BLRT, and small spurious classes (< 5% of sample).",
      "Using naive modal class assignment in downstream regressions instead of bias-adjusted R3STEP or BCH.",
    ],
    relatedDictTerms: [
      { id: "latent-class-analysis-lca", label: "LCA" },
      { id: "latent-profile-analysis-lpa", label: "LPA" },
      { id: "fimix-pls", label: "FIMIX-PLS" },
    ],
    relatedAiRoute: {
      href: "/ai-nghien-cuu/prompt",
      labelVi: "Prompt chạy LPA / FIMIX-PLS",
      labelEn: "Get LPA / FIMIX-PLS prompt",
    },
  },
  {
    slug: "bayesian-modeling",
    code: "31",
    group: "quantitative",
    nameVi: "Mô hình hóa & Suy luận Bayes (Bayesian Inference / MCMC)",
    nameEn: "Bayesian Modeling & Inference (MCMC / Stan)",
    shortName: "Bayesian",
    aiShiftLevel: "augment",
    goalTags: ["test-model", "simulate"],
    dataTags: ["survey", "panel-secondary"],
    summaryVi:
      "Cập nhật niềm tin tiên nghiệm (prior) bằng dữ liệu thực nghiệm (likelihood) để thu được phân phối hậu nghiệm (posterior) trực quan và khoảng tin cậy Bayes (Credible Interval), khắc phục hạn chế của p-value truyền thống.",
    summaryEn:
      "Updates prior knowledge with observed likelihood to yield full posterior distributions and intuitive Credible Intervals, overcoming null-hypothesis p-value limitations.",
    whenToUseVi:
      "Rất hiệu quả khi cỡ mẫu vừa/nhỏ, mô hình phân cấp phức tạp khó hội tụ bằng ML, cần lượng hóa trực tiếp bằng chứng ủng hộ giả thuyết không ($BF_{01}$), hoặc muốn tích hợp tri thức từ các nghiên cứu trước.",
    whenToUseEn:
      "Ideal for complex hierarchical models, small-to-moderate samples, quantifying evidence for null hypotheses (Bayes Factors), or formally incorporating prior meta-analytic knowledge.",
    seminalCitations: [
      "Gelman, A., Carlin, J. B., Stern, H. S., Dunson, D. B., Vehtari, A., & Rubin, D. B. (2013). Bayesian data analysis (3rd ed.). Chapman and Hall/CRC.",
      "McElreath, R. (2020). Statistical rethinking: A Bayesian course with examples in R and Stan (2nd ed.). CRC Press.",
    ],
    workflowComparison: [
      {
        phaseVi: "Đặc tả Prior & lấy mẫu MCMC",
        phaseEn: "Prior Specification & MCMC",
        traditionalVi: "Viết mã Stan/JAGS phức tạp và mất nhiều giờ tinh chỉnh divergent transitions.",
        traditionalEn: "Hand-coding low-level Stan/JAGS models and debugging divergent transitions.",
        aiAugmentedVi: "AI sinh nhanh mã `brms` (R) / `PyMC` (Python) kèm prior predictive checks, R-hat, ESS và posterior predictive checks tự động.",
        aiAugmentedEn: "Generates clean `brms`/`PyMC` code with automated prior/posterior predictive checks, R-hat, and ESS diagnostics.",
      },
      {
        phaseVi: "Kiểm tra độ nhạy Prior",
        phaseEn: "Prior Sensitivity Analysis",
        traditionalVi: "Thường chỉ chạy một bộ prior mặc định nên dễ bị phản biện chất vấn tính chủ quan.",
        traditionalEn: "Single default prior run easily criticized as subjective.",
        aiAugmentedVi: "Tự động chạy lưới so sánh giữa weakly informative, skeptical và informative priors kèm LOO-CV.",
        aiAugmentedEn: "Runs systematic prior-sensitivity grids (weakly informative vs. skeptical) alongside LOO-CV model comparison.",
      },
    ],
    aiBreakthroughVi:
      "Xóa rào cản kỹ thuật khi chuyển từ Frequentist sang Bayesian (`brms`/`PyMC`), tự động chẩn đoán hội tụ MCMC và kiểm tra độ nhạy prior chuẩn WAMBS.",
    aiBreakthroughEn:
      "Lowers technical barriers to `brms`/`PyMC` Bayesian workflows with automated MCMC diagnostics and WAMBS prior-sensitivity reporting.",
    traditionalTools: ["R (brms, rstan, blavaan)", "Python (PyMC, Stan)", "JASP"],
    aiTools: ["Claude / ChatGPT (brms & PyMC diagnostics)"],
    q1PitfallsVi: [
      "Dùng flat prior mù quáng dẫn đến kết quả vô lý hoặc không chạy prior predictive checks.",
      "Bỏ qua chẩn đoán hội tụ MCMC (R-hat <= 1.01, Bulk/Tail ESS >= 400, không có divergent transitions).",
    ],
    q1PitfallsEn: [
      "Using default flat priors without prior predictive checks or theoretical justification.",
      "Omitting MCMC convergence checks (R-hat <= 1.01, Bulk/Tail ESS >= 400, zero divergent transitions).",
    ],
    relatedDictTerms: [
      { id: "bayesian-inference-paradigm", label: "Bayesian Inference" },
      { id: "bayesian-credible-interval", label: "Credible Interval" },
    ],
    relatedAiRoute: {
      href: "/ai-nghien-cuu/prompt",
      labelVi: "Prompt viết mã brms / PyMC",
      labelEn: "Get brms / PyMC prompt",
    },
  },
  {
    slug: "q-methodology",
    code: "32",
    group: "mixed",
    nameVi: "Phương pháp Q (Q-Methodology)",
    nameEn: "Q-Methodology (Systematic Study of Subjectivity)",
    shortName: "Q-Method",
    aiShiftLevel: "augment",
    goalTags: ["explore", "test-model"],
    dataTags: ["text-interview", "survey"],
    summaryVi:
      "Kết hợp định tính và phân tích nhân tố đảo (by-person factor analysis) qua kỹ thuật sắp xếp thẻ Q-sort để nhận diện có hệ thống các luồng quan điểm chủ quan trong một cộng đồng chuyên môn hoặc nhóm bên liên quan.",
    summaryEn:
      "Bridges qualitative nuance and inverted (by-person) factor analysis via Q-sorting to systematically uncover shared subjective viewpoints among stakeholders.",
    whenToUseVi:
      "Xuất sắc khi muốn hiểu sâu các luồng quan điểm trái chiều về chính sách, đạo đức AI, bền vững hay văn hóa tổ chức trên mẫu P-set tinh gọn (25–50 người) có cấu trúc chặt chẽ.",
    whenToUseEn:
      "Excels at mapping contested stakeholder perspectives on policy, AI ethics, sustainability, or organizational change with purposive samples of 25–50 participants.",
    seminalCitations: [
      "Watts, S., & Stenner, P. (2012). Doing Q methodological research: Theory, method and interpretation. Sage.",
      "Brown, S. R. (1980). Political subjectivity: Applications of Q methodology in political science. Yale University Press.",
    ],
    workflowComparison: [
      {
        phaseVi: "Tinh lọc Concourse → Q-set",
        phaseEn: "Concourse to Q-Set Sampling",
        traditionalVi: "Tự đọc hàng trăm trích dẫn và rút gọn thủ công xuống 40–50 phát biểu dễ mất cân bằng chiều.",
        traditionalEn: "Manual statement pruning risking unbalanced coverage of viewpoints.",
        aiAugmentedVi: "Dùng AI nhóm chủ đề từ kho concourse, phát hiện phát biểu trùng lặp/đa nghĩa và cân bằng ma trận thiết kế Fisher block.",
        aiAugmentedEn: "AI clusters concourse statements, flags redundant/double-barreled items, and verifies balanced Fisher-block coverage.",
      },
      {
        phaseVi: "Phân tích nhân tố đảo & diễn giải",
        phaseEn: "By-Person Factor Analysis",
        traditionalVi: "Chạy PQMethod / KADE rồi đối chiếu thủ công Z-score với phỏng vấn sau Q-sort.",
        traditionalEn: "Running KADE/qmethod and manually cross-referencing factor arrays with post-sort interviews.",
        aiAugmentedVi: "Chạy `qmethod` (R) / KADE và dùng AI đối chiếu nhanh distinguishing statements với trích dẫn phỏng vấn sau sắp xếp (với kiểm duyệt của nhà nghiên cứu).",
        aiAugmentedEn: "Combines R `qmethod`/KADE factor arrays with AI-assisted cross-indexing of post-sort interview rationales under researcher control.",
      },
    ],
    aiBreakthroughVi:
      "Tăng độ bao quát và cân bằng khi rút trích Q-set từ concourse lớn, đồng thời hỗ trợ liên kết mảng Z-score với lời giải thích định tính sau Q-sort.",
    aiBreakthroughEn:
      "Strengthens Q-set concourse balance and streamlines holistic factor interpretation linking Z-scores with post-sort qualitative quotes.",
    traditionalTools: ["KADE", "PQMethod", "R (qmethod)", "EQ Web Sort"],
    aiTools: ["Claude / ChatGPT (concourse balancing & R qmethod)"],
    q1PitfallsVi: [
      "Suy diễn tỷ lệ % người thuộc mỗi nhân tố ra tổng thể dân số (Q-Methodology khám phá cấu trúc quan điểm, không đo tỷ lệ dân số).",
      "Thiếu phỏng vấn giải thích ngay sau khi xếp các thẻ ở hai cực (+4 / -4) làm diễn giải nhân tố bị hời hợt.",
    ],
    q1PitfallsEn: [
      "Claiming factor proportions generalize to population prevalence (Q-methodology maps viewpoint structures, not population frequencies).",
      "Skipping post-sort interviews explaining extreme rankings (+4 / -4), weakening qualitative factor interpretation.",
    ],
    relatedDictTerms: [
      { id: "q-methodology", label: "Q-Methodology" },
      { id: "pragmatism", label: "Pragmatism" },
    ],
    relatedAiRoute: {
      href: "/ai-nghien-cuu/prompt",
      labelVi: "Prompt xây dựng Q-set cân bằng",
      labelEn: "Get Q-set design prompt",
    },
  },
];

export function getMethodBySlug(slug: string): ResearchMethodItem | undefined {
  return RESEARCH_METHODS.find((m) => m.slug === slug);
}

export function getAdjacentMethods(slug: string): {
  prev: ResearchMethodItem | null;
  next: ResearchMethodItem | null;
} {
  const idx = RESEARCH_METHODS.findIndex((m) => m.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? RESEARCH_METHODS[idx - 1] : null,
    next: idx < RESEARCH_METHODS.length - 1 ? RESEARCH_METHODS[idx + 1] : null,
  };
}

export function getRelatedMethods(method: ResearchMethodItem): ResearchMethodItem[] {
  return RESEARCH_METHODS.filter(
    (m) => m.group === method.group && m.slug !== method.slug
  );
}

export type AiPreference = "low" | "balanced" | "high";

export function recommendMethods(
  goal: MethodGoalTag,
  dataType: MethodDataTag,
  aiPref: AiPreference
): (ResearchMethodItem & { matchScore: number })[] {
  return RESEARCH_METHODS.map((m) => {
    let score = 40;
    if (m.goalTags.includes(goal)) score += 32;
    if (m.dataTags.includes(dataType)) score += 22;

    if (aiPref === "low") {
      score += m.aiShiftLevel === "accelerate" ? 10 : m.aiShiftLevel === "augment" ? 4 : -4;
    } else if (aiPref === "balanced") {
      score += m.aiShiftLevel === "augment" ? 10 : 5;
    } else {
      score += m.aiShiftLevel === "transform" ? 12 : m.aiShiftLevel === "augment" ? 6 : -4;
    }

    return { ...m, matchScore: Math.min(99, Math.max(45, score)) };
  })
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 3);
}

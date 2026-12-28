import {
  RESEARCH_METHODS,
  ResearchMethodItem,
  MethodGoalTag,
  MethodDataTag,
  AiPreference,
} from "@/lib/research-methods-data";

export interface MethodEnrichment {
  sampleAndDataVi: string;
  sampleAndDataEn: string;
  benchmarksVi: string[];
  benchmarksEn: string[];
  exampleStudyVi: string;
  exampleStudyEn: string;
  sampleTopicVi: string;
  sampleTopicEn: string;
  aiPromptTemplateVi: string;
  aiPromptTemplateEn: string;
  reportingChecklistVi: string[];
  reportingChecklistEn: string[];
}

export const METHOD_ENRICHMENTS: Record<string, MethodEnrichment> = {
  "survey-research": {
    sampleAndDataVi:
      "Thường tối thiểu n ≥ 200–400 (tùy số tham số và công suất thống kê ≥ 0.80 qua G*Power). Ưu tiên thu thập đa đợt (time-lagged) hoặc đa nguồn để giảm thiên lệch phương pháp chung (CMB).",
    sampleAndDataEn:
      "Typically n ≥ 200–400 (powered at ≥ 0.80 via G*Power). Prefer time-lagged or multi-source waves to mitigate common method bias (CMB).",
    benchmarksVi: [
      "Tỷ lệ phản hồi (response rate) & kiểm tra thiên lệch không phản hồi (early vs. late wave).",
      "Kiểm tra câu hỏi bẫy chú ý (attention checks), thời gian điền & straight-lining.",
      "Độ tin cậy thang đo: CR / McDonald's ω ≥ 0.70; CMB marker variable hoặc Harman's test.",
    ],
    benchmarksEn: [
      "Response rate reporting and non-response bias test (early vs. late wave).",
      "Attention checks, minimum completion duration, and straight-lining screening.",
      "Scale reliability CR / ω ≥ 0.70; procedural and statistical CMB checks.",
    ],
    exampleStudyVi:
      "Khảo sát 450 người tiêu dùng Gen Z về hành vi mua mỹ phẩm xanh; dùng LLM làm bước pre-test phát hiện 3 câu hỏi mơ hồ và Python Isolation Forest lọc 27 phiếu nghi bot trước khi chạy PLS-SEM.",
    exampleStudyEn:
      "Survey of 450 Gen Z eco-cosmetic shoppers; pre-tested items with LLM wording checks and filtered 27 suspected bot responses with Python anomaly detection prior to PLS-SEM.",
    sampleTopicVi: "Tác động của Greenwashing đến niềm tin thương hiệu xanh và ý định mua lại của Gen Z",
    sampleTopicEn: "Impact of greenwashing on Gen Z green brand trust and repurchase intention",
    aiPromptTemplateVi: `Bạn là chuyên gia thiết kế bảng hỏi khảo sát học thuật. Đề tài: [ĐỀ TÀI].\nHãy kiểm tra các rủi ro dẫn dắt (leading), đa nghĩa (double-barreled) cho bộ câu hỏi khảo sát dự kiến của tôi và đề xuất 3 câu hỏi kiểm tra chú ý (attention check) tự nhiên. KHÔNG bịa trích dẫn hay thang đo gốc.`,
    aiPromptTemplateEn: `You are a survey methodology specialist. Topic: [ĐỀ TÀI].\nAudit my draft questionnaire for leading or double-barreled phrasing and propose 3 natural attention-check items. Do NOT fabricate citations or original scale items.`,
    reportingChecklistVi: [
      "Mô tả rõ khung chọn mẫu (sampling frame), phương thức thu thập, động lực khuyến khích (incentive) và thời gian chạy khảo sát.",
      "Báo cáo phễu sàng lọc dữ liệu: tổng truy cập, phiếu hoàn tất, phiếu bị loại (bot/LLM, speeders < 2s/item, straight-lining, sai IRI) và n cuối cùng.",
      "Trình bày quy trình dịch ngược (back-translation) và phỏng vấn nhận thức / pilot trước khi khảo sát chính thức.",
      "Đính kèm đầy đủ nguồn thang đo gốc và bảng kiểm định không phản hồi (non-response bias: early vs. late wave).",
      "Báo cáo cả biện pháp thủ tục lẫn thống kê cho CMB (Full Collinearity VIF < 3.3 hoặc Marker Variable, không chỉ dừng ở Harman).",
      "Khai báo minh bạch vai trò AI (pre-test câu chữ, script làm sạch, mã hóa câu hỏi mở kèm κ/F1 thẩm định nhân công) và xác nhận 100% dữ liệu thực nghiệm từ người thật.",
    ],
    reportingChecklistEn: [
      "Report sampling frame, recruitment channel, participant incentives, and exact fielding dates.",
      "Document full data-hygiene funnel: total clicks, completed surveys, screened-out cases (bots/LLMs, speeders < 2s/item, straight-liners, failed IRIs), and final n.",
      "Detail forward/back-translation and cognitive pre-testing/piloting prior to main launch.",
      "Cite original adapted scales and report non-response bias checks (early vs. late wave).",
      "Combine procedural and statistical CMB remedies (Full Collinearity VIF < 3.3 or Marker Variable, beyond Harman alone).",
      "Disclose AI roles transparently (wording audit, cleaning scripts, validated open-ended coding with human κ/F1) and attest 100% real human empirical responses.",
    ],
  },
  "cb-sem-pls-sem": {
    sampleAndDataVi:
      "PLS-SEM: Dùng phương pháp inverse square root (Kock & Hadaya, 2018), thường n ≥ 160–250 cho hệ số đường dẫn ~0.15–0.20. CB-SEM: Tối thiểu 5–10 quan sát mỗi tham số tự do (thường n ≥ 250–300).",
    sampleAndDataEn:
      "PLS-SEM: Inverse square root rule (Kock & Hadaya, 2018), typically n ≥ 160–250 for paths ~0.15–0.20. CB-SEM: 5–10 cases per free parameter (often n ≥ 250–300).",
    benchmarksVi: [
      "Đo lường phản ánh (Reflective): Loading ≥ 0.708; CR/ω ≥ 0.70; AVE ≥ 0.50; HTMT < 0.85 (hoặc < 0.90) & 95% CI_upper < 0.85/0.90.",
      "Cấu trúc: VIF < 3.3; Bootstrap 5.000–10.000 mẫu; f² (0.02/0.15/0.35); PLSpredict Q²_predict > 0.",
      "CB-SEM: CFI/TLI ≥ 0.95 (hoặc ≥ 0.90), RMSEA ≤ 0.06–0.08, SRMR ≤ 0.08.",
    ],
    benchmarksEn: [
      "Reflective outer model: Loading ≥ 0.708; CR/ω ≥ 0.70; AVE ≥ 0.50; HTMT < 0.85/0.90 with 95% CI upper bound below threshold.",
      "Structural model: VIF < 3.3; 5,000–10,000 bootstraps; f² (0.02/0.15/0.35); PLSpredict Q²_predict > 0.",
      "CB-SEM fit: CFI/TLI ≥ 0.95 (≥ 0.90 acceptable), RMSEA ≤ 0.06–0.08, SRMR ≤ 0.08.",
    ],
    exampleStudyVi:
      "Nghiên cứu trải nghiệm ứng dụng ngân hàng số (n = 385) dùng R (`seminr`) để chạy PLS-SEM, kiểm định bất biến đo lường MICOM giữa 2 nhóm tuổi, kiểm tra Gaussian Copula nội sinh và PLSpredict out-of-sample.",
    exampleStudyEn:
      "Digital banking experience study (n = 385) scripted in R (`seminr`) running PLS-SEM, MICOM invariance across age groups, Gaussian copula endogeneity checks, and PLSpredict.",
    sampleTopicVi: "Vai trò của cá nhân hóa AI đến sự hài lòng và gắn bó ứng dụng thương mại điện tử",
    sampleTopicEn: "Role of AI personalization in e-commerce app satisfaction and retention",
    aiPromptTemplateVi: `Hãy viết script R (gói seminr hoặc lavaan) cho mô hình SEM về đề tài: [ĐỀ TÀI].\nChỉ dựa trên tên biến tôi cung cấp, xuất mã nguồn chạy được gồm: đánh giá mô hình đo lường (CR, AVE, HTMT 95% CI), bootstrapping 10.000 mẫu và kiểm định đa cộng tuyến VIF.`,
    aiPromptTemplateEn: `Write reproducible R code (seminr or lavaan) for an SEM model on: [ĐỀ TÀI].\nUse variable names only; include measurement evaluation (CR, AVE, HTMT 95% CI), 10,000-sample bootstrapping, and VIF diagnostics.`,
    reportingChecklistVi: [
      "Lập luận rõ lý do chọn PLS-SEM hay CB-SEM và bản chất đo lường Reflective (Mode A) vs. Formative (Mode B / CTA-PLS).",
      "Báo cáo đầy đủ Outer Loadings (≥ 0.708), CR (ρ_c / ρ_a ∈ [0.70, 0.95]), AVE (≥ 0.50) và HTMT kèm khoảng tin cậy Bootstrap 95%.",
      "Báo cáo Inner VIF (< 3.3), 10.000 mẫu Bootstrap (BCa 95% CI), hiệu ứng f² và phân loại trung gian/điều tiết chuẩn.",
      "Trình bày đánh giá dự báo ngoài mẫu (PLSpredict so với LM benchmark và CVPAT; hoặc CFI/TLI/RMSEA/SRMR với CB-SEM).",
      "Bổ sung bộ kiểm định độ bền R&R: Gaussian Copula (nội sinh), phi tuyến bậc hai, FIMIX-PLS (bất đồng nhất ẩn) và MICOM 3 bước nếu chạy MGA.",
      "Ghi rõ phần mềm, phiên bản, cấu hình thuật toán và khai báo minh bạch vai trò AI (viết script / xuất bảng, không chỉnh mô hình theo p-value).",
    ],
    reportingChecklistEn: [
      "Justify PLS-SEM vs. CB-SEM selection and reflective (Mode A) vs. formative (Mode B / CTA-PLS) specification.",
      "Report outer loadings (≥ 0.708), CR (ρ_c/ρ_a in [0.70, 0.95]), AVE (≥ 0.50), and HTMT alongside 95% bootstrap CIs.",
      "Report inner VIF (< 3.3), 10,000 BCa bootstraps, f² effect sizes, and formal mediation/moderation classification.",
      "Provide out-of-sample prediction (PLSpredict vs. LM benchmark and CVPAT; or CFI/TLI/RMSEA/SRMR for CB-SEM).",
      "Include R&R robustness checks: Gaussian Copula endogeneity, quadratic nonlinearity, FIMIX-PLS heterogeneity, and 3-step MICOM before MGA.",
      "State exact software version, algorithm settings, and transparent AI disclosure (scripting/table formatting only—no HARKing).",
    ],
  },
  "multivariate-multilevel-regression": {
    sampleAndDataVi:
      "Hồi quy đa biến: tối thiểu n ≥ 104 + k (kiểm định hệ số riêng) hoặc theo G*Power. Mô hình đa tầng (HLM): nên có ≥ 20–30 cụm bậc 2 (tổ chức/lớp/tỉnh) với ICC(1) > 0.05 để sai số chuẩn đáng tin.",
    sampleAndDataEn:
      "OLS/Logit: minimum n ≥ 104 + k or G*Power target. Multilevel (HLM): ≥ 20–30 level-2 clusters (firms/teams) with meaningful ICC(1) > 0.05.",
    benchmarksVi: [
      "Đa cộng tuyến: VIF < 5 (khắt khe < 3.3); kiểm tra phương sai thay đổi (Breusch-Pagan / White).",
      "Dùng sai số chuẩn vững (robust SE) hoặc gom cụm (clustered SE) đúng cấp lấy mẫu.",
      "HLM: Báo cáo ICC(1), ICC(2), r_wg và so sánh độ khớp AIC/BIC/-2LL giữa các mô hình.",
    ],
    benchmarksEn: [
      "VIF < 5 (strict < 3.3); heteroskedasticity test (Breusch-Pagan/White).",
      "Use robust or cluster-robust SEs matching sampling/treatment level.",
      "HLM: Report ICC(1), ICC(2), r_wg, and model comparison (AIC/BIC).",
    ],
    exampleStudyVi:
      "Nghiên cứu gắn kết nhân viên (1.240 nhân viên trong 42 chi nhánh) dùng HLM kết hợp LASSO kiểm tra độ ổn định của các biến kiểm soát và xuất bảng tự động bằng `modelsummary`.",
    exampleStudyEn:
      "Employee engagement study (1,240 staff across 42 branches) using HLM with LASSO covariate-stability checks and automated `modelsummary` tables.",
    sampleTopicVi: "Ảnh hưởng của lãnh đạo chuyển đổi cấp phòng ban đến hành vi sáng tạo của nhân viên",
    sampleTopicEn: "Effect of team-level transformational leadership on employee innovative behavior",
    aiPromptTemplateVi: `Bạn là chuyên gia kinh tế lượng. Với đề tài: [ĐỀ TÀI], hãy viết mã R/Stata chạy mô hình hồi quy (hoặc đa tầng lme4) kèm kiểm tra VIF, ICC, sai số chuẩn cụm và xuất bảng chuẩn Q1. Không dán dữ liệu cá nhân thật.`,
    aiPromptTemplateEn: `As an econometrician, write R/Stata code for [ĐỀ TÀI] (OLS/Logit/lme4) including VIF, ICC, clustered SEs, and publication-ready table export. Schema only.`,
    reportingChecklistVi: [
      "Biện minh lý thuyết cho từng biến kiểm soát (dùng Causal DAG để xác nhận không dính Bad Controls / Collider).",
      "Báo cáo VIF (< 5; chặt < 3.3), kiểm định phương sai thay đổi và sử dụng sai số chuẩn vững HC3 hoặc Cluster-Robust SE đúng cấp lấy mẫu.",
      "Với mô hình phi tuyến (Logit/Probit/Poisson): báo cáo Average Marginal Effects (AME) kèm 95% CI song song với hệ số gốc/OR/IRR.",
      "Với HLM đa tầng: báo cáo Null-model ICC(1), DEFF, số lượng cụm bậc 2 (≥ 30), quy tắc centering (Group-mean vs. Grand-mean) và so sánh deviance/AIC/BIC.",
      "Bổ sung kiểm định độ bền R&R: Oster (2019) δ-bounds / `sensemakr` hoặc Specification Curve trên các đặc tả kiểm soát hợp lệ.",
      "Khai báo minh bạch vai trò AI (viết script tái lập `fixest`/`lme4`/`modelsummary`, chẩn đoán phi tuyến SHAP; cam kết không stepwise p-hacking).",
    ],
    reportingChecklistEn: [
      "Theoretically justify every control variable (using a Causal DAG to rule out bad controls/colliders).",
      "Report VIF (< 5; strict < 3.3), heteroskedasticity diagnostics, and HC3 or cluster-robust SEs matching sampling/treatment level.",
      "For nonlinear models (Logit/Probit/Count): report Average Marginal Effects (AME) with 95% CIs alongside raw log-odds/OR/IRR.",
      "For multilevel HLM: report Null-model ICC(1), DEFF, level-2 cluster count (≥ 30), centering rule (Group vs. Grand), and AIC/BIC/deviance tests.",
      "Add R&R robustness checks: Oster (2019) δ-bounds / `sensemakr` or Specification Curve across valid control sets.",
      "Disclose AI roles transparently (reproducible `fixest`/`lme4`/`modelsummary` scripting and exploratory SHAP diagnostics—no stepwise p-hacking).",
    ],
  },
  "scale-development-psychometrics": {
    sampleAndDataVi:
      "Nên tách tối thiểu 2–3 mẫu độc lập: (1) Pilot/EFA (n ≥ 150–250), (2) CFA khẳng định (n ≥ 250–350), (3) Kiểm định nomological validity. Đánh giá chuyên gia nội dung: 5–10 chuyên gia.",
    sampleAndDataEn:
      "Use 2–3 independent samples: (1) Pilot/EFA (n ≥ 150–250), (2) Confirmatory CFA (n ≥ 250–350), and (3) Nomological validity. Expert panel: 5–10 judges.",
    benchmarksVi: [
      "Nội dung: I-CVI ≥ 0.78; S-CVI/Ave ≥ 0.90; Fleiss' / Cohen's Kappa ≥ 0.70.",
      "EFA: KMO ≥ 0.70, Bartlett p < 0.05, factor loading ≥ 0.50, không cross-loading > 0.30.",
      "CFA/IRT: CFI ≥ 0.95, RMSEA ≤ 0.06, CR/ω ≥ 0.70, AVE ≥ 0.50, HTMT < 0.85.",
    ],
    benchmarksEn: [
      "Content validity: I-CVI ≥ 0.78, S-CVI/Ave ≥ 0.90, Kappa ≥ 0.70.",
      "EFA: KMO ≥ 0.70, Bartlett p < 0.05, loadings ≥ 0.50, low cross-loadings.",
      "CFA/IRT: CFI ≥ 0.95, RMSEA ≤ 0.06, CR/ω ≥ 0.70, AVE ≥ 0.50, HTMT < 0.85.",
    ],
    exampleStudyVi:
      "Phát triển thang đo 'AI Anxiety trong công việc': dùng Sentence Transformers kiểm tra trước tương đồng ngữ nghĩa giữa 28 item dự thảo để loại 6 item trùng với lo âu công nghệ chung trước khi lấy mẫu chuyên gia.",
    exampleStudyEn:
      "Developing a Workplace AI Anxiety scale: Sentence Transformers screened 28 draft items to prune 6 items overlapping general tech anxiety prior to expert Q-sorting.",
    sampleTopicVi: "Xây dựng và thẩm định thang đo Mức độ hoài nghi nội dung do AI tạo ra (AI Content Skepticism)",
    sampleTopicEn: "Development and validation of an AI Content Skepticism scale",
    aiPromptTemplateVi: `Tôi đang phát triển thang đo cho khái niệm thuộc đề tài: [ĐỀ TÀI].\nHãy đề xuất 10 câu hỏi Likert 5 mức độ (tránh từ mơ hồ, phủ định kép) và chỉ ra 2 khái niệm gần nghĩa dễ gây trùng lặp (jangle fallacy) cần kiểm định phân biệt.`,
    aiPromptTemplateEn: `I am developing a measurement scale for: [ĐỀ TÀI].\nDraft 10 clear 5-point Likert items (no double-negatives) and flag 2 adjacent constructs posing jangle-fallacy overlap risks.`,
    reportingChecklistVi: [
      "Trình bày rõ định nghĩa miền khái niệm, số chiều lý thuyết và đối chiếu bằng chứng bác bỏ Jangle Fallacy (gồm Embedding/Orbiting Constructs).",
      "Báo cáo thẩm định nội dung định lượng từ hội đồng chuyên gia người (I-CVI ≥ 0.78, S-CVI/Ave ≥ 0.90; hoặc Colquitt p_sa ≥ 0.82, c_sv ≥ 0.61).",
      "Tách biệt hoàn toàn Mẫu 1 (EFA + Horn's Parallel Analysis, xoay xiên Oblimin/Promax) và Mẫu 2 (CFA MLR/WLSMV, McDonald's ω, AVE, HTMT).",
      "Bổ sung kiểm định IRT (Graded Response Model: độ phân biệt a, độ khó b, đường cong thông tin) và Bất biến đo lường đa nhóm (Configural → Metric → Scalar: ΔCFI ≤ 0.010).",
      "Chứng minh giá trị mạng lưới (Nomological) và giá trị gia tăng (Incremental Validity ΔR²) vượt trên các thang đo cũ.",
      "Khai báo minh bạch vai trò AI (mở rộng câu chữ sơ thảo, sàng lọc ngữ nghĩa Embedding; xác nhận 100% chuyên gia và mẫu thực nghiệm là người thật).",
    ],
    reportingChecklistEn: [
      "Specify construct domain, dimensionality, and evidence refuting Jangle Fallacy (including semantic/orbiting construct checks).",
      "Report quantitative human content validation (I-CVI ≥ 0.78, S-CVI/Ave ≥ 0.90; or Colquitt p_sa ≥ 0.82, c_sv ≥ 0.61).",
      "Strictly separate independent Sample 1 (EFA + Horn's Parallel Analysis, oblique rotation) and Sample 2 (MLR/WLSMV CFA, McDonald's ω, AVE, HTMT).",
      "Include IRT diagnostics (Graded Response Model a/b parameters) and multigroup measurement invariance (Configural → Metric → Scalar: ΔCFI ≤ 0.010).",
      "Establish nomological and incremental validity (ΔR²) above established adjacent scales.",
      "Disclose AI roles transparently (draft item phrasing/embedding overlap checks only—100% real human SMEs and empirical samples).",
    ],
  },
  "panel-time-series": {
    sampleAndDataVi:
      "Panel vi mô (nhiều N, T ngắn 5–15 năm): FE/RE hoặc System GMM. Macro/Chuỗi thời gian (T dài ≥ 30–50 kỳ): kiểm định nghiệm đơn vị (ADF/PP), đồng liên kết (ARDL/Johansen) trước khi ước lượng.",
    sampleAndDataEn:
      "Micro panels (large N, short T = 5–15): FE/RE or System GMM. Time series (T ≥ 30–50): test unit roots (ADF/PP) and cointegration before modeling.",
    benchmarksVi: [
      "Fixed vs. Random Effects: Kiểm định Hausman (p < 0.05 ưu tiên FE).",
      "System GMM: AR(1) p < 0.05, AR(2) p > 0.05, Hansen J p ∈ [0.10, 0.90], số biến công cụ ≤ số nhóm N.",
      "Chuỗi thời gian: Kiểm tra ổn định nghiệm đơn vị, độ trễ tối ưu AIC/BIC và tự tương quan phần dư.",
    ],
    benchmarksEn: [
      "Hausman test guides FE vs. RE (p < 0.05 favors FE).",
      "System GMM: AR(1) p < 0.05, AR(2) p > 0.05, Hansen J p in [0.10, 0.90], instruments ≤ groups.",
      "Time series: unit-root stationarity, optimal lag selection, and residual autocorrelation tests.",
    ],
    exampleStudyVi:
      "Nghiên cứu 320 doanh nghiệp niêm yết ASEAN (2015–2025): dùng Python ghép báo cáo tài chính & điểm ESG, sau đó đối chiếu FE/System GMM với XGBoost dự báo hiệu quả ROA out-of-sample.",
    exampleStudyEn:
      "320 ASEAN listed firms (2015–2025): Python merged financials and ESG scores, benchmarking FE/System GMM against out-of-sample XGBoost ROA forecasting.",
    sampleTopicVi: "Tác động của chuyển đổi số đến khả năng sinh lời của các ngân hàng thương mại Việt Nam (2014–2025)",
    sampleTopicEn: "Digital transformation and profitability of Vietnamese commercial banks (2014–2025)",
    aiPromptTemplateVi: `Tôi chạy mô hình dữ liệu bảng/chuỗi thời gian cho đề tài: [ĐỀ TÀI].\nHãy viết script Stata/R thực hiện: winsorize 1%–99%, thống kê mô tả, kiểm định nghiệm đơn vị/Hausman, hồi quy FE với sai số chuẩn cụm theo doanh nghiệp.`,
    aiPromptTemplateEn: `Write Stata/R code for a panel/time-series study on: [ĐỀ TÀI], including 1%–99% winsorizing, summary stats, Hausman/unit-root checks, and firm-clustered FE regression.`,
    reportingChecklistVi: [
      "Mô tả rõ cấu trúc bảng (số cá thể N, số kỳ T, cân bằng/mất cân bằng) và quy tắc xử lý ngoại lai (winsorize 1%–99%).",
      "Báo cáo kiểm định Pesaran CD (phụ thuộc chéo), Wooldridge (tự tương quan), phương sai thay đổi và lựa chọn sai số chuẩn tương ứng (Two-Way Cluster / Driscoll-Kraay).",
      "Nếu có biến trễ Y_{t-1} với T ngắn: giải thích tránh Nickell Bias và báo cáo đủ System GMM (AR(1) p < 0.05, AR(2) p > 0.05, Hansen J ∈ [0.10, 0.90], số công cụ ≤ N, khoảng kẹp Bond).",
      "Với bảng vĩ mô / chuỗi thời gian (T dài): báo cáo kiểm định nghiệm đơn vị thế hệ 2 (CIPS), độ trễ tối ưu AIC/BIC và đồng liên kết (ARDL Bounds / Westerlund).",
      "Nếu kết hợp AI/ML dự báo: dùng Rolling/Expanding Window (tuyệt đối không random split) kèm Out-of-Sample R² và kiểm định Diebold-Mariano.",
      "Khai báo minh bạch vai trò AI (làm sạch/ghép bảng, trích xuất biến văn bản BCTC kèm tập vàng kiểm định nhân công, hoặc dự báo ML bổ trợ).",
    ],
    reportingChecklistEn: [
      "Document panel dimensions (N, T, balanced vs. unbalanced) and winsorizing thresholds (1%–99%).",
      "Report Pesaran CD, Wooldridge serial correlation, heteroskedasticity, and matching SEs (Two-Way Cluster or Driscoll-Kraay).",
      "For short-T dynamic panels: address Nickell bias and report full System GMM diagnostics (AR(1) p < 0.05, AR(2) p > 0.05, Hansen J in [0.10, 0.90], instruments ≤ N, Bond bracket).",
      "For long-T macro panels/time series: report 2nd-generation unit roots (CIPS), optimal lags, and cointegration (ARDL Bounds / Westerlund).",
      "For ML/AI forecasting: enforce chronological Rolling/Expanding windows (never random splits) with OOS R² and Diebold-Mariano tests.",
      "Disclose AI roles transparently (wrangling scripts, human-validated filing-text variables, or ML forecasting benchmarks).",
    ],
  },
  "randomized-controlled-trials": {
    sampleAndDataVi:
      "Tính cỡ mẫu trước qua G*Power hoặc DeclareDesign (power ≥ 0.80, α = 0.05). Thí nghiệm kịch bản (vignette) thường n ≥ 50–100 người/nhóm (tổng 150–400+ cho thiết kế 2×2).",
    sampleAndDataEn:
      "Pre-compute sample size via G*Power or DeclareDesign (power ≥ 0.80, α = 0.05). Vignette experiments typically recruit 50–100 participants per cell.",
    benchmarksVi: [
      "Kiểm tra cân bằng ngẫu nhiên (balance table) & manipulation check (p < 0.05).",
      "Báo cáo ATE, khoảng tin cậy 95%, và độ tuân thủ (ITT vs. TOT nếu có không tuân thủ).",
      "Nếu dùng Causal Forests: pre-registration & kiểm định omnibus heterogeneity.",
    ],
    benchmarksEn: [
      "Balance checks across arms and manipulation check (p < 0.05).",
      "Report ATE, 95% CIs, and ITT vs. TOT when compliance is imperfect.",
      "Pre-register subgroups/analyses before running Causal Forests.",
    ],
    exampleStudyVi:
      "Thí nghiệm 2×2 (n = 480) kiểm tra nhãn 'Nội dung tạo bởi AI' trong quảng cáo; dùng `grf` Causal Forests phát hiện hiệu ứng giảm niềm tin mạnh nhất ở nhóm người tiêu dùng lớn tuổi.",
    exampleStudyEn:
      "2×2 experiment (n = 480) testing AI-disclosure ad labels; `grf` Causal Forests revealed trust penalties were concentrated among older consumers.",
    sampleTopicVi: "Hiệu ứng của nhãn minh bạch 'Có sử dụng AI' trong quảng cáo đến ý định nhấp chuột",
    sampleTopicEn: "Effect of 'AI-generated' disclosure labels in digital ads on click-through intention",
    aiPromptTemplateVi: `Tôi thiết kế thí nghiệm RCT cho đề tài: [ĐỀ TÀI].\nHãy gợi ý kịch bản 2 nhóm (Treatment vs. Control) cân bằng về độ dài và giọng văn, 2 câu hỏi manipulation check và cấu trúc pre-registration ngắn gọn.`,
    aiPromptTemplateEn: `Design a balanced 2-arm RCT vignette (Treatment vs. Control) for: [ĐỀ TÀI], including 2 manipulation checks and a concise pre-registration checklist.`,
    reportingChecklistVi: [
      "Ghi rõ mã đăng ký trước (OSF / AsPredicted / AEA RCT Registry) và đính kèm nguyên văn kịch bản kích thích (stimuli) ở Phụ lục.",
      "Báo cáo kiểm tra cân bằng ngẫu nhiên (Balance Table + Joint F-test), Sample Ratio Mismatch (χ²) và tỷ lệ rời bỏ khác biệt (Differential Attrition / Lee Bounds).",
      "Đặt Manipulation Check SAU biến kết quả chính Y để tránh Experimenter Demand Effects và báo cáo tỷ lệ đạt.",
      "Báo cáo cả hiệu trung bình thô lẫn ước lượng hiệu chỉnh tiền xử lý Lin (2013) / CUPED (chỉ dùng biến tiền thí nghiệm) với HC2/HC3 SE.",
      "Báo cáo ITT (và 2SLS LATE nếu không tuân thủ hoàn toàn), hiệu chỉnh đa kiểm định (Holm / Romano-Wolf) nếu có nhiều biến kết quả.",
      "Nếu chạy Causal Forests (CATE): báo cáo `test_calibration` và khai báo minh bạch mọi vai trò hỗ trợ của AI (tạo/cân bằng kịch bản, script `grf`).",
    ],
    reportingChecklistEn: [
      "Provide pre-registration ID (OSF/AsPredicted/AEA RCT Registry) and include verbatim experimental stimuli in the Appendix.",
      "Report randomization balance table (joint F-test), Sample Ratio Mismatch (χ²), and differential attrition checks (Lee bounds if needed).",
      "Place manipulation checks AFTER primary outcome Y to prevent experimenter demand effects and report pass rates.",
      "Report both unadjusted difference-in-means and Lin (2013)/CUPED pre-treatment adjusted ATE with HC2/HC3 SEs.",
      "Report ITT (plus 2SLS LATE under partial compliance) and Holm/Romano-Wolf adjustments across multiple outcomes.",
      "For Causal Forests CATE: report omnibus calibration tests and transparently disclose AI roles (stimuli balancing, `grf` scripting).",
    ],
  },
  "difference-in-differences": {
    sampleAndDataVi:
      "Dữ liệu bảng có ít nhất 2–3 kỳ trước can thiệp (pre-periods) và 1–2+ kỳ sau can thiệp (post-periods) cho cả nhóm xử lý và đối chứng.",
    sampleAndDataEn:
      "Panel data containing multiple pre-treatment periods (ideally ≥ 3) and post-treatment periods for both treated and untreated cohorts.",
    benchmarksVi: [
      "Dùng ước lượng vững với lệch pha: Callaway & Sant'Anna (2021) hoặc Sun & Abraham (2021).",
      "Kiểm định xu hướng song song động (Event-study plot) & HonestDiD sensitivity bounds.",
      "Placebo tests (giả lập thời điểm can thiệp giả hoặc biến kết quả giả).",
    ],
    benchmarksEn: [
      "Heterogeneity-robust estimators: Callaway & Sant'Anna (2021) or Sun & Abraham (2021).",
      "Dynamic event-study plots paired with HonestDiD sensitivity bounds.",
      "Falsification/placebo checks (fake timing or unaffected outcome).",
    ],
    exampleStudyVi:
      "Đánh giá tác động của quy định bắt buộc công bố ESG theo từng năm tại 4 nước ASEAN: dùng R `did` + `HonestDiD` và đối chiếu với DoubleML DID để kiểm soát đặc trưng ngành phi tuyến.",
    exampleStudyEn:
      "Evaluated staggered ESG disclosure mandates across ASEAN using R `did` + `HonestDiD`, cross-checked against DoubleML DID for nonlinear industry controls.",
    sampleTopicVi: "Tác động của chính sách thuế xanh/công bố ESG đến chi phí vốn của doanh nghiệp niêm yết",
    sampleTopicEn: "Impact of mandatory ESG disclosure policy on listed firms' cost of capital",
    aiPromptTemplateVi: `Tôi dùng phương pháp Sai phân kép (Staggered DID) cho đề tài: [ĐỀ TÀI].\nHãy viết mã R dùng gói did (Callaway & Sant'Anna) và HonestDiD, đồng thời liệt kê 3 kiểm định giả mạo (placebo tests) cần chạy.`,
    aiPromptTemplateEn: `Write R code using the did (Callaway & Sant'Anna) and HonestDiD packages for a staggered DID study on: [ĐỀ TÀI], plus 3 placebo robustness checks.`,
    reportingChecklistVi: [
      "Báo cáo đầy đủ bảng phân bố thời điểm can thiệp (treatment rollout) và phân rã Goodman-Bacon khi dùng mẫu đối chứng lệch pha.",
      "Sử dụng bộ ước lượng chống thiên lệch staggered (Callaway & Sant'Anna, Sun & Abraham, Borusyak et al. hoặc SDID) thay vì chỉ báo cáo TWFE đơn thuần.",
      "Hiển thị đầy đủ đồ thị Event-Study kèm khoảng tin cậy 95% (simultaneous bands), đồng thời báo cáo ngưỡng phá vỡ HonestDiD (M-bar* theo Rambachan & Roth, 2023).",
      "Kiểm soát biến đồng biến đo chặt trước can thiệp (tránh bad controls) và cluster sai số chuẩn tại cấp độ triển khai chính sách (hoặc Wild Cluster Bootstrap khi số cụm < 30).",
      "Thực hiện kiểm định giả dược (500+ permutation/random-timing placebos), kiểm chứng giả định no-anticipation và thảo luận giới hạn tràn lan (SUTVA).",
      "Công bố minh bạch vai trò của AI/LLM (code scaffolding, trích xuất tín hiệu văn bản/vệ tinh) và khẳng định mọi thông số ước lượng đều tái lập trực tiếp từ script R/Stata/Python.",
    ],
    reportingChecklistEn: [
      "Report the full treatment rollout distribution and Goodman-Bacon decomposition when adoption timing is staggered.",
      "Use heterogeneity-robust staggered estimators (Callaway & Sant'Anna, Sun & Abraham, Borusyak et al., or SDID) rather than naive TWFE alone.",
      "Display complete event-study plots with 95% simultaneous confidence bands alongside HonestDiD sensitivity breakdown values (M-bar* per Rambachan & Roth, 2023).",
      "Restrict covariates to strictly pre-treatment baselines (avoiding bad controls) and cluster standard errors at the policy-assignment level (or use Wild Cluster Bootstrap when clusters < 30).",
      "Run falsification and placebo tests (500+ random-timing/in-space permutations), evaluate no-anticipation, and discuss spillover/SUTVA boundaries.",
      "Disclose AI/LLM assistance transparently (code scaffolding, satellite/text feature extraction) while confirming all reported ATT estimates are reproduced from verified R/Stata/Python scripts.",
    ],
  },
  "regression-discontinuity-design": {
    sampleAndDataVi:
      "Cần mật độ quan sát đủ dày ngay quanh ngưỡng cắt (thường vài trăm quan sát trong băng thông tối ưu h). Hỗ trợ cả Sharp RDD và Fuzzy RDD.",
    sampleAndDataEn:
      "Requires dense observations near the cutoff (typically hundreds within the optimal bandwidth). Supports sharp and fuzzy RDD.",
    benchmarksVi: [
      "Ước lượng đa thức cục bộ (local linear) với băng thông MSE-optimal (`rdrobust`).",
      "Kiểm định thao túng mật độ biến chạy Cattaneo/McCrary (`rddensity` p > 0.05).",
      "Kiểm tra tính liên tục của các biến nền (covariate balance at cutoff) và đa băng thông (0.5h, h, 1.5h).",
    ],
    benchmarksEn: [
      "Local linear estimation with MSE-optimal bandwidth (`rdrobust`).",
      "Density manipulation test (`rddensity`, p > 0.05).",
      "Covariate continuity at the cutoff and bandwidth-sensitivity plots.",
    ],
    exampleStudyVi:
      "Khai thác ngưỡng điểm đánh giá tín nhiệm doanh nghiệp vừa và nhỏ để nhận gói tín dụng xanh ưu đãi, kiểm chứng toàn bộ bằng `rdrobust` và `rddensity`.",
    exampleStudyEn:
      "Exploited an SME credit-score eligibility cutoff for subsidized green loans using `rdrobust` and `rddensity`.",
    sampleTopicVi: "Tác động của chứng nhận doanh nghiệp xanh vượt ngưỡng điểm đánh giá đến doanh thu xuất khẩu",
    sampleTopicEn: "Effect of crossing a green-certification score threshold on export revenue",
    aiPromptTemplateVi: `Tôi thiết kế Sharp/Fuzzy RDD cho đề tài: [ĐỀ TÀI].\nHãy viết mã R dùng rdrobust và rddensity kèm kiểm định donut-hole và vẽ đồ thị độ nhạy theo nhiều mức băng thông.`,
    aiPromptTemplateEn: `Write R code using rdrobust and rddensity for an RDD study on: [ĐỀ TÀI], including donut-hole checks and multi-bandwidth sensitivity plots.`,
    reportingChecklistVi: [
      "Khẳng định rõ kết quả là tác động cục bộ tại ngưỡng cắt (LATE) và phân biệt Sharp vs. Fuzzy RDD.",
      "Đính kèm biểu đồ RD plot phân nhóm và kiểm định mật độ thao túng CJM (`rddensity`, p >= 0.10).",
      "Ước lượng Local Linear (p = 1) với băng thông MSE-optimal và khoảng tin cậy Robust Bias-Corrected (`rdrobust`).",
      "Chứng minh tính liên tục của các biến nền tiền can thiệp và chạy Donut-hole + Placebo cutoffs.",
      "Kiểm định độ nhạy trên lưới băng thông (0.5h–1.5h), p = 2 và nhân uniform vs. triangular.",
      "Công bố minh bạch vai trò của AI (chỉ hỗ trợ script độ nhạy/đồ thị; mọi ước lượng chạy độc lập trên R/Stata).",
    ],
    reportingChecklistEn: [
      "Frame estimates explicitly as cutoff-local LATE and clarify Sharp vs. Fuzzy assignment.",
      "Display binned RD plots alongside formal CJM density-manipulation tests (`rddensity`, p >= 0.10).",
      "Report local linear (p = 1) MSE-optimal estimates with Robust Bias-Corrected CIs (`rdrobust`).",
      "Verify pre-treatment covariate continuity and report Donut-hole plus placebo cutoff tests.",
      "Present bandwidth-grid sensitivity (0.5h–1.5h), quadratic (p = 2), and kernel robustness.",
      "Disclose AI assistance transparently (sensitivity code/plot formatting only; all estimates reproduced in R/Stata).",
    ],
  },
  "instrumental-variables-2sls": {
    sampleAndDataVi:
      "Cần dữ liệu quan sát có biến công cụ Z đáng tin cậy về mặt kinh tế. Quy mô mẫu lớn giúp giảm độ chệch hữu hạn mẫu (finite-sample bias) của 2SLS.",
    sampleAndDataEn:
      "Requires observational data with theoretically defensible instrument(s) Z and sufficient n to limit finite-sample bias.",
    benchmarksVi: [
      "Độ mạnh công cụ: Kiểm định tF F ≥ 104.7 (Lee et al., 2022) hoặc Anderson-Rubin CI (bắt buộc nếu F yếu).",
      "Over-identification (nếu >1 công cụ): Hansen J p > 0.05.",
      "Kiểm định nội sinh: Durbin–Wu–Hausman p < 0.05.",
    ],
    benchmarksEn: [
      "Instrument strength: tF critical value F ≥ 104.7 (Lee et al., 2022) or Anderson-Rubin CIs.",
      "Over-identification (when over-identified): Hansen J p > 0.05.",
      "Endogeneity test: Durbin–Wu–Hausman p < 0.05.",
    ],
    exampleStudyVi:
      "Ước lượng tác động đầu tư R&D đến năng suất doanh nghiệp dùng biến công cụ thuế ưu đãi vùng kèm kiểm định tF và đối chiếu DoubleML IV.",
    exampleStudyEn:
      "Estimated R&D effects on firm productivity using regional tax-incentive instruments, reporting tF inference and DoubleML IV checks.",
    sampleTopicVi: "Tác động nhân quả của chi tiêu chuyển đổi số đến năng suất lao động doanh nghiệp",
    sampleTopicEn: "Causal effect of digital-transformation spending on firm labor productivity",
    aiPromptTemplateVi: `Tôi đang cân nhắc biến công cụ (IV / 2SLS) cho đề tài: [ĐỀ TÀI].\nHãy đóng vai phản biện kinh tế lượng chất vấn trực tiếp ràng buộc loại trừ (exclusion restriction) của biến công cụ và liệt kê các kiểm định công cụ yếu hiện đại cần báo cáo.`,
    aiPromptTemplateEn: `Act as an econometric reviewer critiquing the exclusion restriction of an IV/2SLS design for: [ĐỀ TÀI], and list modern weak-IV diagnostics to report.`,
    reportingChecklistVi: [
      "Báo cáo đầy đủ bảng OLS, Reduced-Form, First-Stage và 2SLS kèm Olea-Pflueger Effective F.",
      "Bắt buộc bổ sung khoảng tin cậy vững với công cụ yếu Anderson-Rubin (AR) hoặc tF (Lee et al., 2022).",
      "Biện luận sâu sắc Exclusion Restriction kèm kiểm định Conley Plausibly Exogenous hoặc Zero-First-Stage.",
      "Với Shift-Share (Bartik) IV: báo cáo Rotemberg weights và sai số chuẩn AKM; với Judge IV: dùng UJIVE.",
      "Đặc tả nhóm Compliers và giải trình hợp lý độ chênh giữa hệ số 2SLS (LATE) và OLS.",
      "Công bố minh bạch vai trò hỗ trợ của AI và khẳng định không dùng AI để tìm kiếm/đào IV (IV fishing).",
    ],
    reportingChecklistEn: [
      "Report OLS, Reduced-Form, First-Stage, and 2SLS side-by-side with Olea-Pflueger Effective F.",
      "Include weak-IV-robust Anderson-Rubin (AR) or tF-adjusted confidence intervals (Lee et al., 2022).",
      "Defend the exclusion restriction with Conley Plausibly Exogenous bounds or Zero-First-Stage placebos.",
      "For Shift-Share IV report Rotemberg weights and AKM SEs; for Examiner IV use UJIVE.",
      "Characterize compliers and explain economic divergence between 2SLS (LATE) and OLS.",
      "Disclose AI code-scaffolding transparently and confirm no automated IV fishing was performed.",
    ],
  },
  "synthetic-control-matching": {
    sampleAndDataVi:
      "SCM: Thường 1–5 đơn vị xử lý và 15–40+ đơn vị đối chứng (donor pool) với ≥ 6–10 kỳ trước can thiệp. PSM: Cần vùng hỗ trợ chung (common support) rộng.",
    sampleAndDataEn:
      "SCM: 1–5 treated units with 15–40+ donor units and ≥ 6–10 pre-periods. PSM: Strong common support overlap.",
    benchmarksVi: [
      "SCM: RMSPE trước can thiệp rất nhỏ; p-value từ in-space & in-time placebo tests.",
      "Matching/PSM: Cân bằng biến nền chuẩn hóa |SMD| < 0.10 sau ghép cặp.",
      "Ưu tiên Augmented SCM / Synthetic DID hoặc Entropy Balancing khi dữ liệu trước chưa khớp hoàn hảo.",
    ],
    benchmarksEn: [
      "SCM: Tight pre-treatment RMSPE and permutation p-values from placebo tests.",
      "Matching: Standardized mean differences |SMD| < 0.10 post-matching.",
      "Prefer Augmented SCM, Synthetic DID, or entropy balancing for imperfect pre-fit.",
    ],
    exampleStudyVi:
      "Đánh giá hiệu quả chính sách phát triển du lịch xanh tại một tỉnh trọng điểm bằng Augmented SCM (`augsynth`) so với 25 tỉnh donor.",
    exampleStudyEn:
      "Evaluated a provincial green-tourism initiative using Augmented SCM (`augsynth`) against 25 untreated donor provinces.",
    sampleTopicVi: "Đánh giá tác động của chính sách thí điểm đô thị thông minh đến thu hút FDI cấp tỉnh",
    sampleTopicEn: "Impact of a smart-city pilot policy on provincial FDI inflows",
    aiPromptTemplateVi: `Tôi dùng Đối chứng tổng hợp (SCM/SDID) hoặc PSM cho đề tài: [ĐỀ TÀI].\nHãy viết mã R (augsynth / synthdid / MatchIt) kèm kiểm tra SMD < 0.10 và đồ thị placebo tests.`,
    aiPromptTemplateEn: `Write R code (augsynth / synthdid / MatchIt) for: [ĐỀ TÀI], including |SMD| < 0.10 balance checks and placebo test plots.`,
    reportingChecklistVi: [
      "Công bố đầy đủ tiêu chí lọc donor pool, bảng trọng số W* và lý do loại trừ đơn vị bị spillover (SUTVA).",
      "Trình bày biểu đồ đường thực tế vs. đường tổng hợp, Pre-RMSPE và p-value từ In-Space & In-Time Placebos.",
      "Thực hiện Leave-One-Out donor sensitivity và đối chiếu thêm Augmented SCM hoặc Synthetic DID.",
      "Với dữ liệu vi mô (CEM / Entropy Balancing / PSM): báo cáo Love Plot với toàn bộ |SMD| < 0.10.",
      "Chỉ ghép cặp trên biến tiền can thiệp và bổ sung phân tích độ nhạy biến ẩn (Rosenbaum / Sensemakr).",
      "Công bố minh bạch vai trò hỗ trợ của AI (code/biểu đồ) và xác nhận tối ưu hóa trọng số chạy trên R/Stata.",
    ],
    reportingChecklistEn: [
      "Publish donor-pool eligibility rules, donor weights W*, and spillover (SUTVA) exclusions.",
      "Show actual vs. synthetic trajectories, pre-RMSPE, and in-space / in-time placebo p-values.",
      "Report Leave-One-Out donor sensitivity and cross-check with Augmented SCM or Synthetic DID.",
      "For micro matching (CEM / Entropy Balancing / PSM), include a Love Plot with all |SMD| < 0.10.",
      "Match strictly on pre-treatment covariates and run unobserved-confounding sensitivity (Rosenbaum / Sensemakr).",
      "Disclose AI code/plot assistance transparently and confirm all optimization ran reproducibly in R/Stata.",
    ],
  },
  "case-study-research": {
    sampleAndDataVi:
      "Single-case (tình huống điển hình/hiếm) hoặc Multiple-case (thường 4–10 tình huống theo logic tái lập — replication logic, Eisenhardt, 1989). Mỗi case nên có nhiều nguồn tam giác hóa.",
    sampleAndDataEn:
      "Single extreme/revelatory case or 4–10 multiple cases following replication logic (Eisenhardt, 1989), triangulated across archives and interviews.",
    benchmarksVi: [
      "Thiết lập Case Study Protocol và chuỗi bằng chứng (chain of evidence).",
      "Kiểm định 4 tiêu chí Yin: Construct, Internal, External validity và Reliability.",
      "Bảng so sánh chéo (cross-case matrix) kết nối trực tiếp quote gốc.",
    ],
    benchmarksEn: [
      "Documented case study protocol and unbroken chain of evidence.",
      "Four Yin quality tests: construct, internal, external validity, and reliability.",
      "Cross-case display matrix anchored in verbatim primary evidence.",
    ],
    exampleStudyVi:
      "Nghiên cứu 6 doanh nghiệp sản xuất Việt Nam chuyển đổi xanh; dùng NotebookLM đối chiếu báo cáo bền vững công khai với phỏng vấn ban lãnh đạo (đã ẩn danh).",
    exampleStudyEn:
      "Multiple-case study of 6 manufacturing firms pivoting to green operations; NotebookLM triangulated public sustainability reports with de-identified executive interviews.",
    sampleTopicVi: "Cách các doanh nghiệp SME Việt Nam ứng biến chuỗi cung ứng khi áp dụng tiêu chuẩn carbon EU",
    sampleTopicEn: "How Vietnamese SMEs adapt supply chains under EU carbon compliance rules",
    aiPromptTemplateVi: `Tôi thực hiện multiple-case study cho đề tài: [ĐỀ TÀI].\nHãy đề xuất Case Study Protocol ngắn gọn, 4 tiêu chí chọn case theo logic tái lập (replication logic) và khung bảng so sánh chéo (cross-case matrix).`,
    aiPromptTemplateEn: `Draft a concise case-study protocol for: [ĐỀ TÀI], including 4 replication-logic selection criteria and a cross-case comparison matrix template.`,
    reportingChecklistVi: [
      "Giải thích rõ tiêu chí chọn mẫu có mục đích (theoretical sampling).",
      "Lập bảng tổng hợp nguồn dữ liệu (số cuộc phỏng vấn, độ dài, tài liệu lưu trữ).",
      "Xác nhận ẩn danh doanh nghiệp/nhân vật theo cam kết bảo mật.",
    ],
    reportingChecklistEn: [
      "Explain theoretical/purposive case selection logic.",
      "Summarize data inventory (interviews, durations, archival sources).",
      "Verify anonymization and NDA compliance before publishing quotes.",
    ],
  },
  "gioia-grounded-theory": {
    sampleAndDataVi:
      "Thường 15–35+ phỏng vấn sâu (hoặc tới khi đạt bão hòa lý thuyết — theoretical saturation), ưu tiên kết hợp quan sát thực địa và dữ liệu thứ cấp.",
    sampleAndDataEn:
      "Typically 15–35+ in-depth interviews until theoretical saturation, paired with observational or archival data.",
    benchmarksVi: [
      "Bắt buộc có Sơ đồ Data Structure 3 tầng (1st-order → 2nd-order → Aggregate Dimensions).",
      "Bắt buộc chuyển hóa thành Mô hình Lý thuyết Động (Dynamic Grounded Model) có mũi tên cơ chế.",
      "Đính kèm bảng chứng cứ (Power Quotes & Proof Quotes) truy nguyên được.",
    ],
    benchmarksEn: [
      "Three-tier Data Structure diagram (1st-order, 2nd-order, aggregate dimensions).",
      "Dynamic Grounded Theory Model showing process arrows (not just static boxes).",
      "Traceable table of power quotes and proof quotes.",
    ],
    exampleStudyVi:
      "Phỏng vấn 28 nhân viên ngân hàng về thích ứng với GenAI: tác giả tự mã hóa 4 bản đầu, sau đó dùng Claude đối chiếu gợi ý 1st-order trên transcript ẩn danh và tự xây 2nd-order themes.",
    exampleStudyEn:
      "28 bank-employee interviews on GenAI adaptation: authors manually coded 4 transcripts first, used Claude as a 1st-order sanity check on anonymized text, and led all theoretical abstraction.",
    sampleTopicVi: "Cơ chế thích ứng nghề nghiệp của nhân viên ngân hàng trước làn sóng Generative AI",
    sampleTopicEn: "How bank employees renegotiate professional identity under generative AI adoption",
    aiPromptTemplateVi: `Đóng vai trợ lý mã hóa sơ bộ theo phương pháp Gioia (2013) cho đề tài: [ĐỀ TÀI].\nChỉ dựa trên đoạn phỏng vấn ĐÃ ẨN DANH tôi cung cấp, gợi ý 1st-order concepts giữ sát ngôn ngữ người trả lời kèm trích dẫn nguyên văn.`,
    aiPromptTemplateEn: `Assist preliminary Gioia (2013) 1st-order coding for: [ĐỀ TÀI].\nUse only the DE-IDENTIFIED excerpt I provide and attach exact verbatim informant quotes.`,
    reportingChecklistVi: [
      "Mô tả rõ quy trình đạt bão hòa lý thuyết (theoretical saturation).",
      "Chứng minh người nghiên cứu thực hiện trừu tượng hóa 2nd-order & mô hình động.",
      "Ghi minh bạch vai trò hỗ trợ của AI (nếu có) trong mục Methods.",
    ],
    reportingChecklistEn: [
      "Document evidence of theoretical saturation.",
      "Clarify human ownership of 2nd-order themes and dynamic process modeling.",
      "Transparently disclose any AI coding assistance in Methods.",
    ],
  },
  "thematic-content-analysis": {
    sampleAndDataVi:
      "Phỏng vấn định tính: 12–30 người. Phân tích nội dung (reviews/bài báo): từ vài trăm đến hàng nghìn văn bản, cần tách tập mẫu vàng (10–20%) do người chấm độc lập.",
    sampleAndDataEn:
      "Interview thematic analysis: 12–30 participants. Content analysis: hundreds to thousands of texts with a human-coded validation set (10–20%).",
    benchmarksVi: [
      "Content Analysis: Cohen's Kappa hoặc Krippendorff's α ≥ 0.80 (tối thiểu ≥ 0.67 cho mã thăm dò).",
      "Thematic Analysis: Minh bạch quy trình 6 bước Braun & Clarke (2006) và reflexivity.",
    ],
    benchmarksEn: [
      "Content analysis: Cohen's Kappa / Krippendorff's α ≥ 0.80 (≥ 0.67 tentative).",
      "Thematic analysis: document Braun & Clarke (2006) 6-phase workflow and reflexivity.",
    ],
    exampleStudyVi:
      "Phân tích 3.500 đánh giá khách hàng về app giao đồ ăn: 2 nhà nghiên cứu chấm chuẩn 350 dòng (Gold Set), chạy LLM gắn nhãn toàn bộ và báo cáo Krippendorff's α = 0.84.",
    exampleStudyEn:
      "Analyzed 3,500 food-delivery app reviews: humans coded a 350-item gold set, scaled labeling via LLM, and achieved Krippendorff's α = 0.84.",
    sampleTopicVi: "Phân tích chủ đề các rào cản khiến người dùng từ bỏ ứng dụng tài chính cá nhân",
    sampleTopicEn: "Thematic analysis of user abandonment drivers in personal-finance apps",
    aiPromptTemplateVi: `Tôi xây dựng Codebook phân tích nội dung cho đề tài: [ĐỀ TÀI].\nHãy đề xuất 5 mã chính gồm: Tên mã, Định nghĩa rõ ràng, Tiêu chí bao gồm/loại trừ và 1 ví dụ giả định để kiểm thử độ đồng thuận coder.`,
    aiPromptTemplateEn: `Draft a deductive content-analysis codebook for: [ĐỀ TÀI], with 5 codes including definition, inclusion/exclusion rules, and an illustrative anchor example.`,
    reportingChecklistVi: [
      "Đính kèm Codebook đầy đủ tiêu chí bao gồm/loại trừ.",
      "Báo cáo hệ số đồng thuận giữa người và AI (nếu dùng AI gắn nhãn).",
      "Không nhầm lẫn tần suất từ với chiều sâu chủ đề lý thuyết.",
    ],
    reportingChecklistEn: [
      "Provide the full codebook with inclusion/exclusion rules.",
      "Report human-vs-AI reliability statistics on a held-out sample.",
      "Distinguish word frequencies from substantive interpretive themes.",
    ],
  },
  "phenomenology-narrative": {
    sampleAndDataVi:
      "Cỡ mẫu nhỏ nhưng rất sâu: thường 5–12 người (IPA/Hiện tượng học) hoặc 2–6 câu chuyện đời sống chuyên sâu (Narrative Inquiry).",
    sampleAndDataEn:
      "Small, deeply engaged samples: typically 5–12 participants (phenomenology/IPA) or 2–6 rich longitudinal narratives.",
    benchmarksVi: [
      "Đảm bảo 4 tiêu chí Trustworthiness (Lincoln & Guba, 1985): Credibility, Transferability, Dependability, Confirmability.",
      "Ghi nhận bracketing/reflexivity và kiểm tra thành viên (member checking).",
    ],
    benchmarksEn: [
      "Lincoln & Guba (1985) trustworthiness: credibility, transferability, dependability, confirmability.",
      "Explicit bracketing/reflexivity notes and member checking.",
    ],
    exampleStudyVi:
      "Phỏng vấn sâu 8 nhà sáng lập khởi nghiệp vượt qua phá sản: dùng Whisper chạy cục bộ trên máy tính cá nhân để gỡ băng bảo mật, toàn bộ phân tích cảm xúc do tác giả tự thực hiện.",
    exampleStudyEn:
      "In-depth interviews with 8 founders recovering from venture failure: offline local Whisper assisted transcription while researchers conducted all interpretive reading.",
    sampleTopicVi: "Trải nghiệm sống của giảng viên trẻ khi chuyển đổi sang giảng dạy trong kỷ nguyên AI",
    sampleTopicEn: "Lived experience of early-career lecturers teaching in the generative AI era",
    aiPromptTemplateVi: `Tôi chuẩn bị phỏng vấn sâu hiện tượng học về đề tài: [ĐỀ TÀI].\nHãy gợi ý 6 câu hỏi mở (không dẫn dắt) tập trung vào cảm xúc và trải nghiệm cụ thể của người tham gia. KHÔNG phân tích thay người tham gia.`,
    aiPromptTemplateEn: `Draft 6 open-ended, non-leading phenomenological interview prompts exploring lived experiences for: [ĐỀ TÀI].`,
    reportingChecklistVi: [
      "Trình bày rõ vị thế (positionality) và quá trình phản tư của nhà nghiên cứu.",
      "Xác nhận không đưa ghi âm/lời kể riêng tư lên dịch vụ AI đám mây.",
    ],
    reportingChecklistEn: [
      "Include researcher positionality and reflexivity notes.",
      "Confirm private audio/transcripts stayed offline or IRB-approved.",
    ],
  },
  "ethnography-netnography": {
    sampleAndDataVi:
      "Ethnography: hàng tháng quan sát thực địa. Netnography: lựa chọn cộng đồng sôi động, hàng trăm–nghìn bài đăng cùng phỏng vấn ngắn thành viên cốt lõi.",
    sampleAndDataEn:
      "Ethnography: prolonged field immersion. Netnography: active online communities with rich threads plus member interviews.",
    benchmarksVi: [
      "Thực hành đạo đức nghiên cứu số (Kozinets, 2019): ẩn danh hóa/diễn giải lại để tránh truy ngược trên Google.",
      "Nhật ký thực địa (immersion journal) ghi lại quyết định thu thập và diễn giải.",
    ],
    benchmarksEn: [
      "Kozinets (2019) netnographic ethics: anonymize/cloak quotes against searchability.",
      "Maintain an immersion journal tracking curation and interpretation.",
    ],
    exampleStudyVi:
      "Netnography trên cộng đồng đánh giá mỹ phẩm thuần chay Reddit & TikTok: AI đa phương thức hỗ trợ phân loại 800 video/ảnh ngắn thành nhóm chủ đề trước khi tác giả xem kỹ 100 mẫu điển hình.",
    exampleStudyEn:
      "Netnography of vegan beauty communities: multimodal AI grouped 800 short posts/images into thematic buckets before deep manual immersion in 100 core threads.",
    sampleTopicVi: "Văn hóa chia sẻ và phản ứng chống tiêu dùng quá mức (de-influencing) trên TikTok",
    sampleTopicEn: "Cultural norms and anti-consumption 'de-influencing' rituals on TikTok",
    aiPromptTemplateVi: `Tôi thiết kế nghiên cứu Netnography về đề tài: [ĐỀ TÀI].\nHãy đề xuất 4 tiêu chí chọn cộng đồng trực tuyến, quy tắc ẩn danh trích dẫn mạng xã hội và cấu trúc nhật ký quan sát.`,
    aiPromptTemplateEn: `Outline a netnography protocol for: [ĐỀ TÀI], including 4 community-selection criteria, quote-cloaking ethics, and an immersion-journal structure.`,
    reportingChecklistVi: [
      "Ẩn tên tài khoản, avatar và biến đổi nhẹ trích dẫn nhạy cảm để tránh tìm kiếm ngược.",
      "Nêu rõ thời gian quan sát và tiêu chí lọc bỏ spam/seeding.",
    ],
    reportingChecklistEn: [
      "Cloak usernames and verify sensitive quotes are not search-engine traceable.",
      "Report immersion dates and spam/astroturfing filtering rules.",
    ],
  },
  "mixed-methods-research": {
    sampleAndDataVi:
      "Kết hợp mẫu định lượng (thường n ≥ 200+) và mẫu định tính có mục đích (n = 10–25) lấy từ chính nhóm ngoại lai hoặc điển hình của pha định lượng.",
    sampleAndDataEn:
      "Combines a powered quantitative sample (n ≥ 200+) with a purposive qualitative subsample (n = 10–25) drawn from key quant profiles.",
    benchmarksVi: [
      "Xác định rõ thiết kế (Convergent / Explanatory Sequential / Exploratory Sequential).",
      "Bắt buộc có bảng tích hợp **Joint Display** trình bày điểm hội tụ, bổ sung hoặc mâu thuẫn.",
    ],
    benchmarksEn: [
      "Explicitly name the core design (Convergent / Explanatory / Exploratory Sequential).",
      "Include an integrated **Joint Display** surfacing convergence, expansion, or divergence.",
    ],
    exampleStudyVi:
      "Thiết kế tuần tự giải thích (PLS-SEM n = 350 → phỏng vấn 16 khách hàng bất ngờ): dùng AI dựng khung Joint Display nối hệ số âm không như kỳ vọng với lý do tâm lý gốc.",
    exampleStudyEn:
      "Explanatory sequential design (PLS-SEM n = 350 → 16 follow-up interviews): AI scaffolded a Joint Display explaining unexpected negative paths via verbatim insights.",
    sampleTopicVi: "Giải mã nghịch lý giữa ý định và hành vi mua hàng bền vững bằng thiết kế tuần tự giải thích",
    sampleTopicEn: "Unpacking the green attitude–behavior gap via an explanatory sequential design",
    aiPromptTemplateVi: `Tôi làm thiết kế hỗn hợp (Mixed Methods) cho đề tài: [ĐỀ TÀI].\nHãy đề xuất cấu trúc Joint Display Matrix để nối kết kết quả định lượng (hệ số/nhóm) với trích đoạn định tính và cách diễn giải meta-inference.`,
    aiPromptTemplateEn: `Design a Mixed-Methods Joint Display template for: [ĐỀ TÀI] connecting statistical findings, anonymized quotes, and meta-inferences.`,
    reportingChecklistVi: [
      "Trình bày sơ đồ quy trình (procedural diagram) thể hiện điểm kết nối (mixing point).",
      "Giải thích cả các phát hiện mâu thuẫn giữa định lượng và định tính.",
    ],
    reportingChecklistEn: [
      "Provide a procedural diagram showing exact integration points.",
      "Address divergences honestly rather than forcing false consensus.",
    ],
  },
  "action-design-science-research": {
    sampleAndDataVi:
      "1–3 vòng lặp thiết kế–đánh giá (design-evaluate cycles) kèm đánh giá thực tế với nhóm người dùng mục tiêu (thường n = 15–50+ hoặc case tổ chức thật).",
    sampleAndDataEn:
      "1–3 iterative build-evaluate cycles validated with real stakeholders or target users (often 15–50+ testers or field pilots).",
    benchmarksVi: [
      "Tuân thủ 6 bước Peffers et al. (2007): Problem → Objectives → Design → Demonstration → Evaluation → Communication.",
      "Rút ra được nguyên tắc thiết kế (design principles / CIMO logic) có thể chuyển giao.",
    ],
    benchmarksEn: [
      "Follow Peffers et al. (2007) 6-phase DSRM cycle.",
      "Distill transferable design principles (e.g., CIMO logic).",
    ],
    exampleStudyVi:
      "Xây dựng trợ lý kiểm tra tính hợp lệ trích dẫn cho sinh viên đại học, thử nghiệm A/B trên 60 sinh viên và rút ra 4 nguyên tắc thiết kế hệ thống AI minh bạch.",
    exampleStudyEn:
      "Built an AI citation-audit assistant, evaluated it with 60 undergraduates, and formalized 4 transferable design principles.",
    sampleTopicVi: "Thiết kế và đánh giá trợ lý AI hỗ trợ sàng lọc tài liệu tuân thủ PRISMA 2020",
    sampleTopicEn: "Designing and evaluating an AI-assisted PRISMA 2020 screening workbench",
    aiPromptTemplateVi: `Tôi thực hiện Design Science Research (DSR) cho đề tài: [ĐỀ TÀI].\nHãy đề xuất 6 bước theo Peffers et al. (2007), tiêu chí đánh giá tạo tác (utility, usability, rigor) và 3 nguyên tắc thiết kế dạng CIMO.`,
    aiPromptTemplateEn: `Outline a Peffers et al. (2007) DSRM plan for: [ĐỀ TÀI], including evaluation metrics and 3 CIMO-formatted design principles.`,
    reportingChecklistVi: [
      "Nêu rõ khoảng trống tri thức thực tiễn và đóng góp lý thuyết (design knowledge).",
      "Báo cáo cả vòng lặp thất bại hoặc tinh chỉnh quan trọng của tạo tác.",
    ],
    reportingChecklistEn: [
      "Articulate both practical problem relevance and theoretical design knowledge.",
      "Document evaluation metrics and major iteration pivots.",
    ],
  },
  "delphi-expert-consensus": {
    sampleAndDataVi:
      "Hội đồng từ 10–30 chuyên gia đồng nhất chuyên môn (hoặc 30–60 nếu đa ngành), chạy tối thiểu 2–3 vòng ẩn danh.",
    sampleAndDataEn:
      "Panel of 10–30 domain experts (30–60 cross-disciplinary) across 2–3 anonymous feedback rounds.",
    benchmarksVi: [
      "Ngưỡng đồng thuận rõ ràng trước khi chạy: IQR ≤ 1.0 (thang 5), ≥ 75–80% đồng ý, Kendall's W ≥ 0.70.",
      "Báo cáo tỷ lệ giữ chân chuyên gia (retention rate) qua từng vòng.",
    ],
    benchmarksEn: [
      "Pre-defined consensus thresholds: IQR ≤ 1.0 (5-pt), ≥ 75–80% agreement, Kendall's W ≥ 0.70.",
      "Report panel retention rates across every round.",
    ],
    exampleStudyVi:
      "3 vòng Delphi với 22 tổng biên tập và giảng viên nhằm thống nhất 18 tiêu chí khai báo sử dụng AI trong luận văn đại học Việt Nam.",
    exampleStudyEn:
      "3-round Delphi with 22 editors and faculty establishing 18 AI-disclosure criteria for graduate theses.",
    sampleTopicVi: "Xây dựng bộ tiêu chí đánh giá liêm chính AI cho luận văn thạc sĩ khối ngành kinh tế",
    sampleTopicEn: "Building an expert-validated AI integrity rubric for economics theses",
    aiPromptTemplateVi: `Tôi thiết kế nghiên cứu Delphi cho đề tài: [ĐỀ TÀI].\nHãy đề xuất tiêu chí chọn hội đồng chuyên gia, cấu trúc câu hỏi mở Round 1 và ngưỡng đồng thuận thống kê cho Round 2–3.`,
    aiPromptTemplateEn: `Design a 3-round Delphi protocol for: [ĐỀ TÀI], including panel criteria, Round 1 prompts, and statistical consensus thresholds.`,
    reportingChecklistVi: [
      "Nêu rõ tiêu chí chứng minh tư cách chuyên gia (năm kinh nghiệm, công bố, vị trí).",
      "Xác nhận 100% đáp án đến từ chuyên gia người thật, không giả lập bằng LLM.",
    ],
    reportingChecklistEn: [
      "Document concrete expert-qualification criteria.",
      "Confirm all panel responses came from real human experts (no LLM personas).",
    ],
  },
  "systematic-literature-review": {
    sampleAndDataVi:
      "Tìm kiếm tối thiểu 2 cơ sở dữ liệu chuẩn (Scopus + WoS); mẫu cuối sau sàng lọc thường 40–150+ bài tùy phạm vi.",
    sampleAndDataEn:
      "Search ≥ 2 authoritative databases (e.g., Scopus + WoS); final synthesis typically spans 40–150+ included studies.",
    benchmarksVi: [
      "Bắt buộc sơ đồ luồng PRISMA 2020 (hoặc SPAR-4-SLR) và nhật ký tìm kiếm PRISMA-S.",
      "Đánh giá chất lượng bài báo gốc (quality appraisal) và báo cáo tiêu chí bao gồm/loại trừ rõ.",
    ],
    benchmarksEn: [
      "Full PRISMA 2020 flow diagram (or SPAR-4-SLR) and PRISMA-S search log.",
      "Explicit inclusion/exclusion criteria and quality-appraisal protocol.",
    ],
    exampleStudyVi:
      "SLR 3.200 bản ghi Scopus/WoS về Live-stream Commerce: dùng ASReview LAB cục bộ sàng lọc đạt quy tắc dừng 100 bài liên tiếp không liên quan, giữ lại 86 bài tổng hợp theo khung TCCM.",
    exampleStudyEn:
      "SLR of 3,200 Scopus/WoS records on live-stream commerce: local ASReview LAB prioritized screening until 100 consecutive exclusions, synthesizing 86 papers via TCCM.",
    sampleTopicVi: "Tổng quan hệ thống các yếu tố thúc đẩy mua sắm bốc đồng trong Live-stream Commerce (2020–2026)",
    sampleTopicEn: "Systematic review of impulse buying drivers in live-stream commerce (2020–2026)",
    aiPromptTemplateVi: `Tôi làm SLR theo PRISMA 2020 cho đề tài: [ĐỀ TÀI].\nHãy đề xuất bảng tiêu chí Bao gồm/Loại trừ (IC/EC) sắc nét và khung mã hóa trích xuất theo TCCM (Theory, Context, Characteristics, Methodology).`,
    aiPromptTemplateEn: `Build crisp PRISMA 2020 inclusion/exclusion criteria and a TCCM extraction sheet for an SLR on: [ĐỀ TÀI].`,
    reportingChecklistVi: [
      "Ghi chính xác ngày chạy, chuỗi Boolean nguyên văn và bộ lọc của từng CSDL.",
      "Nếu dùng ASReview/AI, công bố phiên bản phần mềm, thuật toán và quy tắc dừng.",
      "Chốt kết quả bằng chương trình nghiên cứu tương lai rõ ràng (research agenda).",
    ],
    reportingChecklistEn: [
      "Publish exact search date, verbatim Boolean strings, and database filters.",
      "If using ASReview, disclose version, model, and stopping rule.",
      "Deliver a theory-driven future research agenda.",
    ],
  },
  "scoping-review": {
    sampleAndDataVi:
      "Rộng hơn SLR; tìm kiếm trên 2–3 nguồn (gồm cả grey literature nếu phù hợp) và lập bản đồ bằng khung JBI PCC.",
    sampleAndDataEn:
      "Broader than SLR; searches 2–3 sources (optionally grey literature) guided by the JBI PCC framework.",
    benchmarksVi: [
      "Tuân thủ PRISMA-ScR checklist (Tricco et al., 2018).",
      "Xác định rõ Population – Concept – Context và đăng ký protocol trước nếu có thể (OSF).",
    ],
    benchmarksEn: [
      "Report against the PRISMA-ScR checklist (Tricco et al., 2018).",
      "Define Population–Concept–Context clearly and consider OSF protocol registration.",
    ],
    exampleStudyVi:
      "Scoping Review lập bản đồ ứng dụng AI tạo sinh trong giáo dục đại học: dùng ResearchRabbit mở rộng nhánh liên ngành và bảng tổng hợp theo loại phương pháp.",
    exampleStudyEn:
      "Scoping review mapping generative AI in higher education using ResearchRabbit snowballing and a method-type evidence chart.",
    sampleTopicVi: "Tổng quan phạm vi ứng dụng AI tạo sinh trong giảng dạy phương pháp nghiên cứu đại học",
    sampleTopicEn: "Scoping review of generative AI in teaching university research methods",
    aiPromptTemplateVi: `Áp dụng khung JBI PCC cho đề tài Scoping Review: [ĐỀ TÀI].\nHãy tách rõ Population, Concept, Context và gợi ý 6 từ khóa tiếng Anh đồng nghĩa cho mỗi thành phần. Không bịa trích dẫn.`,
    aiPromptTemplateEn: `Apply the JBI PCC framework to: [ĐỀ TÀI], listing 6 scholarly English keyword synonyms per element. Do not invent citations.`,
    reportingChecklistVi: [
      "Đính kèm bảng PRISMA-ScR checklist trong tài liệu bổ sung.",
      "Phân biệt rõ tổng quan lập bản đồ (không chấm điểm chất lượng bắt buộc) với SLR.",
    ],
    reportingChecklistEn: [
      "Attach the completed PRISMA-ScR checklist.",
      "Keep objectives focused on mapping breadth and concept boundaries.",
    ],
  },
  "meta-analysis": {
    sampleAndDataVi:
      "Thường cần k ≥ 15–30 nghiên cứu độc lập (hoặc nhiều cặp biến) để ước lượng hiệu ứng tổng hợp và hồi quy điều tiết (meta-regression) ổn định.",
    sampleAndDataEn:
      "Typically k ≥ 15–30 independent studies for stable pooled effects and moderator meta-regression.",
    benchmarksVi: [
      "Báo cáo mô hình Random-Effects (ưu tiên hơn Fixed-Effect), Q-statistic, I² và τ².",
      "Kiểm tra thiên lệch xuất bản: Funnel plot, Egger's regression test, Trim-and-fill hoặc PET-PEESE.",
    ],
    benchmarksEn: [
      "Random-effects pooling reporting Q, I², and τ² heterogeneity metrics.",
      "Publication-bias checks: funnel plot, Egger's test, trim-and-fill or PET-PEESE.",
    ],
    exampleStudyVi:
      "Meta-Analysis 48 bài báo về mối liên hệ giữa lãnh đạo đạo đức và hiệu suất nhân viên: viết script R (`metafor`) tự động chuyển đổi t/F/p sang r và chạy Egger's test.",
    exampleStudyEn:
      "Meta-analysis of 48 studies on ethical leadership and performance using R `metafor` for effect-size conversion and Egger's bias testing.",
    sampleTopicVi: "Phân tích tổng hợp mối quan hệ giữa Marketing xanh và ý định mua hàng của người tiêu dùng",
    sampleTopicEn: "Meta-analysis of the relationship between green marketing and purchase intention",
    aiPromptTemplateVi: `Tôi chạy Meta-Analysis bằng R (gói metafor) cho đề tài: [ĐỀ TÀI].\nHãy viết mã R quy đổi tương quan Fisher's z, ước lượng random-effects, vẽ forest plot, funnel plot và chạy kiểm định Egger's test.`,
    aiPromptTemplateEn: `Write R code (metafor) for a meta-analysis on: [ĐỀ TÀI] covering Fisher's z transform, random-effects pooling, forest/funnel plots, and Egger's test.`,
    reportingChecklistVi: [
      "Ghi rõ quy tắc xử lý mẫu trùng (dependent effect sizes) và dữ liệu thiếu.",
      "Đính kèm bảng mã hóa toàn bộ k nghiên cứu sơ cấp.",
    ],
    reportingChecklistEn: [
      "State handling of dependent effect sizes and missing correlations.",
      "Provide the full coded primary-study table as supplementary material.",
    ],
  },
  "bibliometric-analysis": {
    sampleAndDataVi:
      "Thường 500–10.000+ bản ghi metadata từ Scopus hoặc Web of Science (ít khi trộn 2 nguồn nếu không xử lý trùng lặp chặt bằng R).",
    sampleAndDataEn:
      "Typically 500–10,000+ bibliographic records from Scopus or Web of Science (deduplicate rigorously if merging).",
    benchmarksVi: [
      "Tuân thủ hướng dẫn Donthu et al. (2021): Performance analysis + Science mapping.",
      "Bắt buộc có tệp Thesaurus làm sạch từ khóa đồng nghĩa trước khi chạy VOSviewer/bibliometrix.",
    ],
    benchmarksEn: [
      "Follow Donthu et al. (2021): combine performance metrics and science mapping.",
      "Document thesaurus synonym merging prior to VOSviewer/bibliometrix clustering.",
    ],
    exampleStudyVi:
      "Trắc lượng 2.400 bài Scopus về Sustainable Finance (2015–2026): ghép VOSviewer với BERTopic đọc abstract từng cụm để đặt tên và viết hàm ý lý thuyết.",
    exampleStudyEn:
      "Mapped 2,400 Scopus articles on sustainable finance, combining VOSviewer with BERTopic abstract synthesis to name clusters rigorously.",
    sampleTopicVi: "Bản đồ tri thức nghiên cứu về Tài chính bền vững và ESG trong giai đoạn 2015–2026",
    sampleTopicEn: "Intellectual mapping of sustainable finance and ESG research (2015–2026)",
    aiPromptTemplateVi: `Tôi làm Bibliometric Analysis cho đề tài: [ĐỀ TÀI].\nHãy đề xuất quy tắc làm sạch từ khóa (thesaurus) thường gặp và 4 góc độ bình luận vượt trên mô tả số lượng để bài không bị desk-reject.`,
    aiPromptTemplateEn: `For a bibliometric study on [ĐỀ TÀI], propose common thesaurus-merging rules and 4 substantive analytical angles beyond descriptive counts.`,
    reportingChecklistVi: [
      "Công bố chuỗi truy vấn gốc, ngày trích xuất và số bản ghi loại bỏ từng bước.",
      "Chuyển hóa các cụm bản đồ thành định hướng nghiên cứu cụ thể (future directions).",
    ],
    reportingChecklistEn: [
      "Publish exact query strings, export date, and record-filtering counts.",
      "Translate visual clusters into concrete future research questions.",
    ],
  },
  "computational-text-nlp": {
    sampleAndDataVi:
      "Từ vài nghìn đến hàng triệu văn bản (báo cáo thường niên, review, earnings calls) kèm tập mẫu vàng (Gold Set) tối thiểu 200–500 văn bản do người gắn nhãn.",
    sampleAndDataEn:
      "Thousands to millions of texts paired with a human-annotated gold validation set (often 200–500+ items).",
    benchmarksVi: [
      "Độ chính xác phân loại LLM/ML: Macro-F1, Precision/Recall & Krippendorff's α so với Gold Set.",
      "Kiểm soát tái lập: ghi rõ tên model, phiên bản, temperature = 0 và kiểm tra độ nhạy prompt.",
    ],
    benchmarksEn: [
      "Report macro-F1, precision/recall, and Krippendorff's α against human gold labels.",
      "Record model ID, version, temperature = 0, and prompt-sensitivity checks.",
    ],
    exampleStudyVi:
      "Đo lường chỉ số 'Climate Washing Tone' từ 1.800 báo cáo thường niên: dùng FinBERT/LLM API gán nhãn từng đoạn văn, xác thực đạt F1 = 0.86 trên 300 đoạn do 2 chuyên viên chấm chéo.",
    exampleStudyEn:
      "Constructed a climate-washing index across 1,800 annual reports using LLM annotation validated at F1 = 0.86 against 300 dual-coded excerpts.",
    sampleTopicVi: "Đo lường mức độ cam kết xanh thực chất từ báo cáo thường niên bằng NLP & LLM",
    sampleTopicEn: "Measuring substantive green commitment in annual reports via NLP and LLMs",
    aiPromptTemplateVi: `Tôi muốn biến văn bản phi cấu trúc thành biến định lượng cho đề tài: [ĐỀ TÀI].\nHãy đề xuất rubric gắn nhãn 3 mức (0/1/2), cách lấy mẫu vàng kiểm định F1 và lưu ý tái lập phiên bản mô hình.`,
    aiPromptTemplateEn: `Design a 3-level annotation rubric (0/1/2) for text-as-data on: [ĐỀ TÀI], plus a gold-set F1 validation and reproducibility plan.`,
    reportingChecklistVi: [
      "Công khai prompt gắn nhãn nguyên văn trong Phụ lục (Appendix).",
      "Báo cáo bảng ma trận nhầm lẫn (confusion matrix) trên mẫu vàng độc lập.",
    ],
    reportingChecklistEn: [
      "Publish exact annotation prompts verbatim in the Appendix.",
      "Include confusion matrix metrics on an independent human-coded sample.",
    ],
  },
  "social-network-analysis": {
    sampleAndDataVi:
      "Xác định rõ biên mạng lưới (network boundary), tập nút (nodes) và quy tắc định nghĩa cạnh (directed/undirected, weighted).",
    sampleAndDataEn:
      "Clearly specify network boundaries, node definitions, and directed/weighted edge rules.",
    benchmarksVi: [
      "Báo cáo chỉ số trung tâm (degree, betweenness, eigenvector), mật độ và tính cộng đồng (modularity).",
      "Dùng ERGM / QAP permutation tests khi kiểm định giả thuyết để xử lý phụ thuộc giữa các nút.",
    ],
    benchmarksEn: [
      "Report centrality (degree, betweenness, eigenvector), density, and modularity.",
      "Use ERGM or QAP permutation tests instead of naive i.i.d. OLS.",
    ],
    exampleStudyVi:
      "Mạng lưới đồng thành viên HĐQT và chuỗi cung ứng của 400 doanh nghiệp: dùng NLP trích xuất quan hệ đối tác từ công bố thông tin và phân tích vai trò cầu nối (brokerage).",
    exampleStudyEn:
      "Mapped board interlocks and supply ties across 400 firms using NER relation extraction and brokerage centrality.",
    sampleTopicVi: "Vai trò vị trí trung tâm mạng lưới chuỗi cung ứng đối với khả năng chống chịu khủng hoảng",
    sampleTopicEn: "Supply-chain network centrality and firm resilience during disruptions",
    aiPromptTemplateVi: `Tôi thiết kế nghiên cứu Phân tích Mạng lưới (SNA) cho đề tài: [ĐỀ TÀI].\nHãy đề xuất cách định nghĩa Node/Edge, 3 chỉ số mạng lưới phù hợp giả thuyết và lưu ý chạy ERGM/QAP bằng R hoặc Python.`,
    aiPromptTemplateEn: `Outline a Social Network Analysis design for: [ĐỀ TÀI], defining nodes/edges, 3 relevant metrics, and ERGM/QAP testing in R/Python.`,
    reportingChecklistVi: [
      "Giải thích rõ tác động của dữ liệu cạnh bị thiếu (missing ties) đến chỉ số trung tâm.",
      "Không chạy kiểm định t-test/OLS thông thường trên ma trận kề phụ thuộc nhau.",
    ],
    reportingChecklistEn: [
      "Address sensitivity to missing network ties.",
      "Use permutation-based inference (QAP/ERGM) rather than naive OLS.",
    ],
  },
  "agent-based-modeling": {
    sampleAndDataVi:
      "Thiết kế hàng trăm–nghìn tác tử qua nhiều lần chạy ngẫu nhiên (Monte Carlo runs ≥ 30–100 seeds) để đánh giá phân phối kết quả ổn định.",
    sampleAndDataEn:
      "Hundreds to thousands of agents simulated across ≥ 30–100 Monte Carlo random seeds for distributional stability.",
    benchmarksVi: [
      "Báo cáo mô hình theo chuẩn ODD Protocol (Grimm et al., 2020).",
      "Thực hiện hiệu chuẩn (calibration) và phân tích độ nhạy tham số (sensitivity analysis).",
    ],
    benchmarksEn: [
      "Document architecture using the ODD Protocol (Grimm et al., 2020).",
      "Perform empirical calibration and global parameter-sensitivity sweeps.",
    ],
    exampleStudyVi:
      "Mô phỏng lan truyền tin giả tài chính giữa 500 tác tử người dùng mạng xã hội có tích hợp bộ nhớ LLM (Generative Agents) để kiểm thử cơ chế dán nhãn cảnh báo.",
    exampleStudyEn:
      "Simulated financial misinformation diffusion among 500 memory-enabled LLM agents to stress-test platform warning labels.",
    sampleTopicVi: "Mô phỏng lan truyền hoảng loạn rút tiền ngân hàng trên mạng xã hội bằng Generative Agents",
    sampleTopicEn: "Simulating social-media bank-run contagion with generative agents",
    aiPromptTemplateVi: `Tôi thiết kế mô phỏng Agent-Based Modeling (ABM) cho đề tài: [ĐỀ TÀI].\nHãy phác thảo chuẩn ODD ngắn gọn (Mục tiêu, Thực thể/Biến trạng thái, Quy tắc tương tác) và 2 chỉ số vĩ mô cần theo dõi.`,
    aiPromptTemplateEn: `Draft a concise ODD protocol for an ABM study on: [ĐỀ TÀI] (Purpose, Entities/State variables, Interaction rules, Macro metrics).`,
    reportingChecklistVi: [
      "Ghi rõ random seeds và công khai mã nguồn mô phỏng (GitHub/Zenodo).",
      "Không khẳng định mô phỏng LLM thay thế bằng chứng thực nghiệm ngoài đời.",
    ],
    reportingChecklistEn: [
      "Fix/report random seeds and archive replication code.",
      "Frame simulations as theoretical exploration unless empirically validated.",
    ],
  },
  "fsqca-configurational": {
    sampleAndDataVi:
      "Linh hoạt từ mẫu nhỏ (N = 15–50) đến mẫu khảo sát lớn (N = 200–500+, đặc biệt khi kết hợp sau PLS-SEM).",
    sampleAndDataEn:
      "Flexible from small-N (15–50 cases) to large surveys (200–500+), especially paired with PLS-SEM.",
    benchmarksVi: [
      "Điều kiện cần (Necessity): Consistency ≥ 0.90 & Coverage ≥ 0.50.",
      "Điều kiện đủ (Sufficiency): Raw Consistency ≥ 0.80, PRI Consistency ≥ 0.70, frequency threshold hợp lý.",
      "Kiểm tra cấu hình phủ định (~Outcome) và độ nhạy ngưỡng hiệu chuẩn.",
    ],
    benchmarksEn: [
      "Necessity: consistency ≥ 0.90 and coverage ≥ 0.50.",
      "Sufficiency: raw consistency ≥ 0.80, PRI ≥ 0.70, justified frequency cutoff.",
      "Run asymmetric negation (~Outcome) and calibration-sensitivity checks.",
    ],
    exampleStudyVi:
      "Nghiên cứu 340 khách hàng mua sắm trực tuyến: chạy PLS-SEM xác định hiệu ứng ròng, tiếp theo chạy NCA và fsQCA trên R để tìm ra 3 tổ hợp điều kiện đủ dẫn tới lòng trung thành cao.",
    exampleStudyEn:
      "Survey of 340 online shoppers combining PLS-SEM net effects with NCA and R-based fsQCA to reveal 3 sufficient loyalty recipes.",
    sampleTopicVi: "Các tổ hợp điều kiện dẫn đến lòng trung thành cao với thương hiệu nội địa (PLS-SEM + fsQCA)",
    sampleTopicEn: "Configurational pathways to high loyalty for domestic brands (PLS-SEM + fsQCA)",
    aiPromptTemplateVi: `Tôi dùng fsQCA (gói QCA/SetMethods trong R) cho đề tài: [ĐỀ TÀI].\nHãy viết script R hoàn chỉnh gồm: hiệu chuẩn phân vị, kiểm tra điều kiện cần, bảng chân lý (truth table), giải pháp trung gian (intermediate) và kiểm tra phủ định.`,
    aiPromptTemplateEn: `Write R code (QCA/SetMethods) for an fsQCA study on: [ĐỀ TÀI] covering calibration, necessity, truth table, intermediate solution, and negation tests.`,
    reportingChecklistVi: [
      "Báo cáo rõ 3 mốc neo hiệu chuẩn (0.95 / 0.50 / 0.05 hoặc neo lý thuyết).",
      "Trình bày bảng cấu hình dạng Fiss (● / ⊗) kèm Raw/Unique Coverage & Overall Consistency.",
    ],
    reportingChecklistEn: [
      "Report all three calibration anchors transparently.",
      "Present Fiss configuration tables (● / ⊗) with coverage and consistency.",
    ],
  },
  "necessary-condition-analysis": {
    sampleAndDataVi:
      "Dùng trực tiếp điểm biến tiềm ẩn chuẩn hóa từ PLS-SEM (n ≥ 150–300) hoặc dữ liệu định lượng/nhị phân có thang đo rõ ràng. Chạy kiểm định hoán vị (permutation test) tối thiểu 10.000 lần.",
    sampleAndDataEn:
      "Uses standardized latent scores from PLS-SEM (n ≥ 150–300) or continuous/ordinal archival data, evaluated with at least 10,000 permutation resamples.",
    benchmarksVi: [
      "Effect size d: 0 < d < 0.10 (nhỏ), 0.10 ≤ d < 0.30 (trung bình), 0.30 ≤ d < 0.50 (lớn), d ≥ 0.50 (rất lớn) kèm p < 0.05 (Dul, 2016).",
      "Báo cáo song song cả hai đường trần CE-FDH (bậc thang) và CR-FDH (tuyến tính) cùng độ chính xác đường trần (ceiling accuracy ≥ 95%).",
      "Trình bày Bảng Cổ chai (Bottleneck Table) tại các mốc 0%–100% kết quả mục tiêu.",
    ],
    benchmarksEn: [
      "Effect size d: 0 < d < 0.10 (small), 0.10 ≤ d < 0.30 (medium), 0.30 ≤ d < 0.50 (large), d ≥ 0.50 (very large) with permutation p < 0.05 (Dul, 2016).",
      "Report both CE-FDH and CR-FDH ceiling lines alongside ceiling accuracy (≥ 95%).",
      "Include a Bottleneck Table across 0%–100% target outcome levels.",
    ],
    exampleStudyVi:
      "Nghiên cứu 360 doanh nghiệp SME: PLS-SEM cho thấy Năng lực số và Văn hóa đổi mới đều có β dương, nhưng NCA chỉ ra chỉ Năng lực số là điều kiện cần bắt buộc (d = 0.24, p < 0.001) để đạt mức chuyển đổi số ≥ 70%.",
    exampleStudyEn:
      "Study of 360 SMEs: PLS-SEM showed positive β for both Digital Capability and Innovation Culture, yet NCA proved only Digital Capability is a must-have bottleneck (d = 0.24, p < 0.001) for achieving ≥ 70% digital maturity.",
    sampleTopicVi: "Xác định các điều kiện cần (must-have) để doanh nghiệp SME chuyển đổi số thành công (PLS-SEM + NCA)",
    sampleTopicEn: "Identifying must-have necessary conditions for SME digital transformation success (PLS-SEM + NCA)",
    aiPromptTemplateVi: `Tôi kết hợp PLS-SEM và Necessary Condition Analysis (NCA) cho đề tài: [ĐỀ TÀI].\nHãy viết script R dùng gói NCA trên file latent_scores.csv để ước lượng CE-FDH, CR-FDH, kiểm định hoán vị 10.000 lần và xuất Bottleneck Table.`,
    aiPromptTemplateEn: `Write an R script using the NCA package on latent_scores.csv for [ĐỀ TÀI], estimating CE-FDH and CR-FDH ceilings, 10,000 permutation tests, and a Bottleneck Table.`,
    reportingChecklistVi: [
      "Giải thích rõ bản chất logic điều kiện cần (in kind & in degree) so với logic hiệu ứng trung bình.",
      "Báo cáo d (CE-FDH & CR-FDH), p-value hoán vị 10.000 lần và kiểm tra ngoại lai vùng trần.",
      "Đính kèm Bảng Bottleneck và đối chiếu kết quả giữa PLS-SEM và NCA (ma trận 4 ô của Richter et al., 2020).",
    ],
    reportingChecklistEn: [
      "Clearly distinguish necessary-condition logic from average-effect sufficiency logic.",
      "Report CE-FDH & CR-FDH effect sizes d, 10,000-resample permutation p-values, and ceiling-outlier checks.",
      "Present the Bottleneck Table and Richter et al. (2020) combined PLS-SEM/NCA interpretation matrix.",
    ],
  },
  "double-causal-ml": {
    sampleAndDataVi:
      "Phù hợp dữ liệu quan sát hoặc thí nghiệm quy mô vừa–lớn (n ≥ 1.000–50.000+) với số lượng lớn biến kiểm soát (p từ 20 đến hàng trăm biến) để khai thác lợi thế học phi tuyến và cross-fitting.",
    sampleAndDataEn:
      "Best suited to medium-to-large observational or experimental datasets (n ≥ 1,000–50,000+) with high-dimensional covariates (20 to hundreds of features) for cross-fitted ML nuisance estimation.",
    benchmarksVi: [
      "Dùng K-fold cross-fitting (K = 5 hoặc 10) với Neyman-orthogonal score (PLR / IRM / PLIV).",
      "Kiểm tra độ ổn định ATE giữa ít nhất 3 thuật toán nuisance (Lasso, Random Forest, XGBoost).",
      "Với CATE (Causal Forests): báo cáo kiểm định omnibus calibration (best linear projection) và đường cong RATE/AUTOC.",
    ],
    benchmarksEn: [
      "Use K-fold cross-fitting (K = 5 or 10) with Neyman-orthogonal scores (PLR/IRM/PLIV).",
      "Verify ATE stability across at least 3 nuisance learners (Lasso, Random Forest, XGBoost).",
      "For Causal Forests CATE: report omnibus calibration tests and RATE/AUTOC targeting curves.",
    ],
    exampleStudyVi:
      "Dữ liệu 18.500 khách hàng ngân hàng: dùng DoubleML (XGBoost + Random Forest) ước lượng tác động nhân quả của gói tư vấn tài chính AI, sau đó dùng `grf` Causal Forests xác định phân khúc có CATE cao gấp 2.4 lần trung bình.",
    exampleStudyEn:
      "Panel of 18,500 retail banking clients: DoubleML (XGBoost & Random Forest) estimated the causal ATE of AI financial advisory, and `grf` Causal Forests pinpointed a segment with 2.4x higher CATE.",
    sampleTopicVi: "Ước lượng hiệu ứng nhân quả dị biệt (CATE) của trợ lý tư vấn AI lên hành vi đầu tư cá nhân bằng DoubleML",
    sampleTopicEn: "Estimating heterogeneous causal effects (CATE) of AI robo-advisors on retail investment behavior via DoubleML",
    aiPromptTemplateVi: `Tôi ứng dụng Double Machine Learning (DoubleML) / Causal Forests cho đề tài: [ĐỀ TÀI].\nHãy viết mã Python (doubleml/econml) hoặc R (grf) có K-fold cross-fitting, so sánh 3 learners (Lasso, RF, XGBoost) và kiểm tra overlap (propensity score).`,
    aiPromptTemplateEn: `Write reproducible Python (doubleml/econml) or R (grf) code for [ĐỀ TÀI] with 5-fold cross-fitting, 3 nuisance learners (Lasso, RF, XGBoost), and propensity overlap diagnostics.`,
    reportingChecklistVi: [
      "Trình bày rõ giả định định danh nhân quả (CIA / Unconfoundedness hoặc IV) tách biệt với thuật toán ML.",
      "Báo cáo kiểm tra common support / overlap của propensity score và độ nhạy biến nhiễu ẩn (Cinelli & Hazlett).",
      "Công bố số fold cross-fitting, hyperparameters và tính nhất quán qua các learner khác nhau.",
    ],
    reportingChecklistEn: [
      "Explicitly state causal identification assumptions (CIA/unconfoundedness or IV) separate from ML learners.",
      "Report propensity overlap checks and unobserved-confounding sensitivity bounds.",
      "Document cross-fitting folds, learner tuning, and stability across nuisance models.",
    ],
  },
  "discrete-choice-conjoint": {
    sampleAndDataVi:
      "Thường n ≥ 250–600 người tham gia (mỗi người làm 8–12 choice tasks → 2.000–7.200 quan sát lựa chọn). Kiểm tra quy tắc Orme: n ≥ 500·c / (t·a) hoặc D-efficient sample calculation (de Bekker-Grob et al., 2015).",
    sampleAndDataEn:
      "Typically n ≥ 250–600 respondents completing 8–12 choice tasks each (2,000–7,200 choice observations), verified via Orme's rule n ≥ 500·c/(t·a) or de Bekker-Grob et al. (2015) power calculation.",
    benchmarksVi: [
      "Thiết kế D-efficient (Bayesian priors từ pilot n = 30–50); tránh phương án chi phối hoàn toàn.",
      "Ước lượng Mixed Logit (500–1.000 Halton/Sobol draws) hoặc WTP-space; so sánh AIC/BIC/McFadden R² với MNL.",
      "Báo cáo khoảng tin cậy 95% của WTP (Krinsky-Robb hoặc Delta method) và tỷ lệ chọn phương án opt-out.",
    ],
    benchmarksEn: [
      "Bayesian D-efficient design informed by a pilot (n = 30–50) with dominance checks.",
      "Estimate Mixed Logit (500–1,000 Halton/Sobol draws) or WTP-space models; compare AIC/BIC/McFadden R² against MNL.",
      "Report 95% WTP CIs (Krinsky-Robb or Delta method) and opt-out selection rates.",
    ],
    exampleStudyVi:
      "Thí nghiệm lựa chọn rời rạc trên 420 người tiêu dùng Việt Nam (10 choice sets × 3 phương án + opt-out) ước lượng bằng R `apollo` Mixed Logit cho thấy người mua sẵn sàng trả thêm 14% cho chứng nhận carbon trung tính được kiểm toán độc lập.",
    exampleStudyEn:
      "DCE with 420 consumers (10 choice sets × 3 profiles + opt-out) estimated via R `apollo` Mixed Logit revealed a 14% price premium WTP for independently audited carbon-neutral labels.",
    sampleTopicVi: "Đo lường mức sẵn lòng chi trả (WTP) của người tiêu dùng đối với bao bì trung hòa carbon qua Thí nghiệm Lựa chọn Rời rạc",
    sampleTopicEn: "Measuring consumer willingness to pay (WTP) for carbon-neutral packaging via a Discrete Choice Experiment",
    aiPromptTemplateVi: `Tôi thiết kế Discrete Choice Experiment (DCE) cho đề tài: [ĐỀ TÀI].\nHãy đề xuất bảng 4–5 thuộc tính và mức độ (attributes & levels) hợp lý, kịch bản cheap-talk giảm thiên lệch giả định và mã R (apollo) ước lượng Mixed Logit.`,
    aiPromptTemplateEn: `Design a 4–5 attribute DCE table (attributes & levels) for [ĐỀ TÀI], draft a short cheap-talk script to mitigate hypothetical bias, and provide R apollo Mixed Logit starter code.`,
    reportingChecklistVi: [
      "Trình bày đầy đủ bảng thuộc tính/mức độ, nguồn định tính chọn thuộc tính và 1 thẻ lựa chọn mẫu (sample choice card).",
      "Nêu rõ phương pháp tối ưu thiết kế (D-error), số block, số task/người và có phương án opt-out.",
      "Báo cáo kiểm tra lựa chọn chi phối (dominance test), thời gian trả lời và số lượng Halton/Sobol draws.",
    ],
    reportingChecklistEn: [
      "Present the full attributes/levels table, formative justification, and an illustrative choice card.",
      "Document experimental design optimality (D-error), blocking, tasks per respondent, and opt-out framing.",
      "Report dominance checks, straight-lining/speeders, and simulation draws used in Mixed Logit.",
    ],
  },
  "latent-class-profile-analysis": {
    sampleAndDataVi:
      "Nên có n ≥ 300–500 (để đạt lực thống kê cho kiểm định BLRT và phát hiện lớp nhỏ ≥ 5% mẫu; Spurk et al., 2020). Với FIMIX-PLS: sử dụng ngay tập mẫu PLS-SEM (n ≥ 200+).",
    sampleAndDataEn:
      "Recommended n ≥ 300–500 for adequate BLRT power and stable small-class recovery (≥ 5% class share; Spurk et al., 2020). For FIMIX-PLS, apply directly to PLS-SEM samples (n ≥ 200+).",
    benchmarksVi: [
      "So sánh liên tiếp K = 1..6 lớp theo BIC, SABIC, AIC, Entropy (≥ 0.80 lý tưởng), LMR-LRT & BLRT (p < 0.05).",
      "Không chấp nhận lớp quá nhỏ (< 5% mẫu hoặc < 25 quan sát) thiếu ý nghĩa lý thuyết.",
      "Dùng quy trình 3 bước chỉnh sai số phân loại (R3STEP cho biến tiền đề, BCH cho biến kết quả).",
    ],
    benchmarksEn: [
      "Compare K = 1..6 classes via BIC, SABIC, AIC, Entropy (≥ 0.80 ideal), LMR-LRT, and BLRT (p < 0.05).",
      "Avoid spurious tiny classes (< 5% of sample or < 25 cases) lacking theoretical meaning.",
      "Use bias-adjusted 3-step methods (R3STEP for predictors, BCH for distal outcomes).",
    ],
    exampleStudyVi:
      "Phân tích hồ sơ ẩn (LPA) trên 540 nhân viên tri thức bằng Mplus/tidyLPA nhận diện 4 hồ sơ tương tác AI ('Người tiên phong', 'Người thận trọng', 'Người phụ thuộc', 'Người kháng cự') khác biệt có ý nghĩa về kiệt sức công việc (BCH χ² = 34.2, p < 0.001).",
    exampleStudyEn:
      "LPA of 540 knowledge workers in Mplus/tidyLPA uncovered 4 AI-engagement profiles differing significantly in job burnout (BCH χ² = 34.2, p < 0.001).",
    sampleTopicVi: "Nhận diện các hồ sơ ẩn (Latent Profiles) về mức độ chấp nhận và lo âu AI của nhân viên văn phòng",
    sampleTopicEn: "Identifying latent profiles of workplace AI adoption and AI anxiety among knowledge workers",
    aiPromptTemplateVi: `Tôi thực hiện Latent Profile Analysis (LPA) cho đề tài: [ĐỀ TÀI].\nHãy viết mã R (tidyLPA / mclust) chạy mô hình từ 1 đến 6 hồ sơ, xuất bảng chỉ số BIC/SABIC/Entropy/BLRT và vẽ biểu đồ hồ sơ chuẩn hóa.`,
    aiPromptTemplateEn: `Write R code (tidyLPA/mclust) for an LPA study on [ĐỀ TÀI] enumerating 1 to 6 profiles, tabulating BIC/SABIC/Entropy/BLRT, and plotting standardized profile means.`,
    reportingChecklistVi: [
      "Báo cáo đầy đủ bảng so sánh chỉ số khớp từ K = 1 đến K_max kèm tỷ lệ % mẫu ở lớp nhỏ nhất.",
      "Ghi rõ cấu trúc hiệp phương sai giữa các lớp (varying/equal variances & covariances) và số điểm khởi tạo ngẫu nhiên.",
      "Trình bày biểu đồ hồ sơ (profile plot) kèm kiểm định hậu nghiệm R3STEP / BCH.",
    ],
    reportingChecklistEn: [
      "Present full model-fit comparison table from K = 1 to K_max including smallest class share.",
      "Specify variance-covariance parameterization and number of random starts used to avoid local maxima.",
      "Include a clear profile plot and bias-adjusted R3STEP/BCH auxiliary tests.",
    ],
  },
  "bayesian-modeling": {
    sampleAndDataVi:
      "Linh hoạt từ mẫu nhỏ (n = 30–100 khi có informative prior có cơ sở lý thuyết) đến dữ liệu đa tầng lớn (n = 1.000–50.000+). Chạy tối thiểu 4 chuỗi MCMC độc lập.",
    sampleAndDataEn:
      "Flexible from small samples (n = 30–100 with theoretically justified priors) to large hierarchical datasets (n = 1,000–50,000+), estimated with at least 4 independent MCMC chains.",
    benchmarksVi: [
      "Hội tụ MCMC: R-hat ≤ 1.01, Bulk ESS & Tail ESS ≥ 400, 0 divergent transitions.",
      "Báo cáo Posterior Mean/Median, 95% Credible Interval (ETI hoặc HDI), Probability of Direction (pd) và Bayes Factor / ROPE.",
      "Thực hiện Prior Predictive Check, Posterior Predictive Check (PPC) và so sánh mô hình bằng LOO-CV / WAIC.",
    ],
    benchmarksEn: [
      "MCMC convergence: R-hat ≤ 1.01, Bulk & Tail ESS ≥ 400, zero divergent transitions.",
      "Report posterior mean/median, 95% Credible Intervals (ETI/HDI), probability of direction (pd), and Bayes Factor/ROPE.",
      "Conduct prior predictive checks, posterior predictive checks (PPC), and LOO-CV/WAIC model comparisons.",
    ],
    exampleStudyVi:
      "Phân tích dữ liệu 48 dự án khởi nghiệp sáng tạo (mẫu nhỏ, phân cấp theo ngành): dùng R `brms` với weakly informative priors xác nhận tác động dương của cố vấn đa ngành (95% CrI [0.12, 0.54], pd = 99.4%) và kiểm chứng ổn định qua 3 kịch bản prior.",
    exampleStudyEn:
      "Small-sample hierarchical study of 48 startups using R `brms` with weakly informative priors confirmed a positive mentoring effect (95% CrI [0.12, 0.54], pd = 99.4%) robust across 3 prior sensitivity specifications.",
    sampleTopicVi: "Ước lượng Bayes đa tầng về tác động của vốn xã hội đến khả năng gọi vốn của startup giai đoạn sớm",
    sampleTopicEn: "Bayesian hierarchical modeling of social capital effects on early-stage startup fundraising",
    aiPromptTemplateVi: `Tôi dùng hồi quy Bayes đa tầng (R brms hoặc Python PyMC) cho đề tài: [ĐỀ TÀI].\nHãy viết mã mẫu có weakly informative priors, 4 chuỗi MCMC, kiểm tra R-hat/ESS, posterior predictive check và phân tích độ nhạy prior (WAMBS).`,
    aiPromptTemplateEn: `Write R (brms) or Python (PyMC) code for a Bayesian model on [ĐỀ TÀI] with weakly informative priors, 4 chains, R-hat/ESS checks, PPC, and prior sensitivity analysis.`,
    reportingChecklistVi: [
      "Khai báo tường minh phân phối prior cho mọi tham số và lý do chọn (weakly informative vs. informative).",
      "Báo cáo đầy đủ số chuỗi, warmup, iterations, R-hat, ESS và kiểm tra không có divergent transitions.",
      "Trình bày kiểm định độ nhạy prior (prior sensitivity) và diễn giải đúng nghĩa Credible Interval.",
    ],
    reportingChecklistEn: [
      "Explicitly specify and justify all parameter priors.",
      "Report chains, warmup, iterations, R-hat, ESS, and zero divergent transitions.",
      "Include prior sensitivity checks and interpret Credible Intervals accurately.",
    ],
  },
  "q-methodology": {
    sampleAndDataVi:
      "Q-set gồm 30–60 phát biểu cân bằng (thường 40–48). Mẫu người tham gia (P-set) có chủ đích gồm 25–50 người đại diện đa dạng góc nhìn (tỷ lệ phổ biến P-set nhỏ hơn hoặc bằng Q-set).",
    sampleAndDataEn:
      "Balanced Q-set of 30–60 statements (commonly 40–48) sorted by a purposive P-set of 25–50 diverse participants (often keeping P-set smaller than or comparable to Q-set).",
    benchmarksVi: [
      "Eigenvalue ≥ 1.00; mỗi nhân tố có ≥ 2–3 Q-sort tải thuần túy vượt ngưỡng 2.58 / √(N_items) ở p < 0.01.",
      "Tổng phương sai giải thích thường ≥ 35–40%; báo cáo đầy đủ bảng Z-score, Factor Arrays và Distinguishing / Consensus statements.",
      "Bắt buộc có dữ liệu phỏng vấn giải thích sau Q-sort để diễn giải ý nghĩa từng nhân tố.",
    ],
    benchmarksEn: [
      "Eigenvalue ≥ 1.00; at least 2–3 pure-loading Q-sorts per factor exceeding 2.58 / √(N_items) at p < 0.01.",
      "Cumulative explained variance typically ≥ 35–40%; report Z-scores, factor arrays, and distinguishing/consensus statements.",
      "Pair quantitative factor arrays with post-sort qualitative interview rationales.",
    ],
    exampleStudyVi:
      "Nghiên cứu 36 giảng viên và nhà quản lý đại học sắp xếp 42 phát biểu về chính sách AI trong học thuật trên lưới -4 đến +4: phân tích KADE/R `qmethod` phát hiện 3 luồng quan điểm rõ rệt ('Thúc đẩy tích hợp', 'Quản trị rủi ro đạo đức', 'Bảo vệ kỹ năng nền tảng').",
    exampleStudyEn:
      "36 university faculty and administrators sorted 42 statements on academic AI policy onto a -4 to +4 grid; KADE/R `qmethod` uncovered 3 distinct viewpoints ('Proactive Integration', 'Ethical Governance', 'Foundational Skill Protection').",
    sampleTopicVi: "Khám phá các luồng quan điểm chủ quan của giảng viên đại học về chính sách sử dụng AI trong đánh giá học phần",
    sampleTopicEn: "Mapping university faculty viewpoints on AI assessment policies using Q-Methodology",
    aiPromptTemplateVi: `Tôi thực hiện Q-Methodology cho đề tài: [ĐỀ TÀI].\nHãy giúp tôi xây dựng khung concourse gồm 4 chiều lý thuyết, đề xuất 24 phát biểu Q-set cân bằng (ngắn gọn, rõ ý, tránh phủ định kép) và thiết kế lưới Q-sort phân phối chuẩn cưỡng bức.`,
    aiPromptTemplateEn: `Help structure a 4-dimension concourse for a Q-Methodology study on [ĐỀ TÀI], draft 24 concise balanced Q-set statements (avoiding double negatives), and propose a forced quasi-normal Q-sort grid.`,
    reportingChecklistVi: [
      "Mô tả rõ nguồn xây dựng Concourse, quy trình rút gọn xuống Q-set và đính kèm toàn bộ danh sách phát biểu.",
      "Báo cáo phương pháp trích nhân tố (Centroid/PCA), xoay (Varimax/Judgmental), tiêu chí giữ nhân tố và ma trận tải nhân tố.",
      "Nhấn mạnh phạm vi khái quát hóa lý thuyết (không suy diễn % dân số) và trích dẫn lời phỏng vấn sau Q-sort.",
    ],
    reportingChecklistEn: [
      "Document concourse sources, Q-set sampling logic, and include the complete statement list.",
      "Report extraction method (Centroid/PCA), rotation (Varimax/judgmental), retention criteria, and factor-loading matrix.",
      "Clarify theoretical generalization scope (avoid population prevalence claims) and weave in post-sort quotes.",
    ],
  },
};

export function getMethodEnrichment(slug: string): MethodEnrichment {
  return (
    METHOD_ENRICHMENTS[slug] ??
    METHOD_ENRICHMENTS["survey-research"]
  );
}

const KEYWORD_BOOSTS: { keywords: string[]; slugs: string[]; boost: number }[] = [
  {
    keywords: ["khảo sát", "survey", "bảng hỏi", "likert", "questionnaire"],
    slugs: ["survey-research", "cb-sem-pls-sem", "scale-development-psychometrics"],
    boost: 22,
  },
  {
    keywords: ["sem", "pls", "cb-sem", "smartpls", "htmt", "tiềm ẩn", "latent", "trung gian", "điều tiết"],
    slugs: ["cb-sem-pls-sem", "fsqca-configurational"],
    boost: 28,
  },
  {
    keywords: ["thang đo", "scale", "efa", "cfa", "irt", "đo lường", "psychometric"],
    slugs: ["scale-development-psychometrics", "cb-sem-pls-sem"],
    boost: 30,
  },
  {
    keywords: ["did", "sai phân", "chính sách", "policy", "luật", "công bố bắt buộc", "natural experiment"],
    slugs: ["difference-in-differences", "synthetic-control-matching"],
    boost: 32,
  },
  {
    keywords: ["rdd", "ngưỡng", "cutoff", "gián đoạn", "threshold"],
    slugs: ["regression-discontinuity-design"],
    boost: 34,
  },
  {
    keywords: ["nội sinh", "endogeneity", "iv", "2sls", "biến công cụ", "instrument"],
    slugs: ["instrumental-variables-2sls", "panel-time-series"],
    boost: 32,
  },
  {
    keywords: ["panel", "bảng", "chuỗi thời gian", "time series", "gmm", "esg", "ngân hàng", "bctc", "tài chính"],
    slugs: ["panel-time-series", "difference-in-differences"],
    boost: 24,
  },
  {
    keywords: ["thí nghiệm", "experiment", "rct", "a/b", "vignette", "ngẫu nhiên"],
    slugs: ["randomized-controlled-trials"],
    boost: 32,
  },
  {
    keywords: ["phỏng vấn", "interview", "định tính", "qualitative", "gioia", "grounded"],
    slugs: ["gioia-grounded-theory", "case-study-research", "thematic-content-analysis"],
    boost: 26,
  },
  {
    keywords: ["case study", "tình huống", "yin", "eisenhardt"],
    slugs: ["case-study-research"],
    boost: 32,
  },
  {
    keywords: ["netnography", "tiktok", "reddit", "cộng đồng", "dân tộc học"],
    slugs: ["ethnography-netnography"],
    boost: 32,
  },
  {
    keywords: ["slr", "tổng quan", "prisma", "scoping", "systematic review", "review"],
    slugs: ["systematic-literature-review", "scoping-review", "bibliometric-analysis"],
    boost: 28,
  },
  {
    keywords: ["meta", "gộp hệ số", "effect size"],
    slugs: ["meta-analysis"],
    boost: 34,
  },
  {
    keywords: ["bibliometric", "trắc lượng", "vosviewer", "bản đồ tri thức"],
    slugs: ["bibliometric-analysis"],
    boost: 34,
  },
  {
    keywords: ["nlp", "văn bản", "text", "topic", "bertopic", "sentiment", "cảm xúc", "bình luận"],
    slugs: ["computational-text-nlp", "thematic-content-analysis"],
    boost: 30,
  },
  {
    keywords: ["mạng lưới", "network", "sna", "chuỗi cung ứng", "supply chain"],
    slugs: ["social-network-analysis"],
    boost: 32,
  },
  {
    keywords: ["mô phỏng", "simulation", "abm", "agent", "tác tử"],
    slugs: ["agent-based-modeling"],
    boost: 34,
  },
  {
    keywords: ["fsqca", "qca", "cấu hình", "tổ hợp"],
    slugs: ["fsqca-configurational"],
    boost: 34,
  },
  {
    keywords: ["nca", "điều kiện cần", "necessary condition", "bottleneck", "must-have"],
    slugs: ["necessary-condition-analysis", "cb-sem-pls-sem"],
    boost: 36,
  },
  {
    keywords: ["doubleml", "causal forest", "cate", "causal ml", "dị biệt", "heterogeneous", "double machine learning"],
    slugs: ["double-causal-ml", "randomized-controlled-trials"],
    boost: 36,
  },
  {
    keywords: ["conjoint", "dce", "lựa chọn rời rạc", "wtp", "sẵn lòng chi trả", "choice experiment", "thuộc tính"],
    slugs: ["discrete-choice-conjoint"],
    boost: 36,
  },
  {
    keywords: ["lca", "lpa", "lớp ẩn", "hồ sơ ẩn", "fimix", "phân khúc ẩn", "latent profile", "latent class"],
    slugs: ["latent-class-profile-analysis"],
    boost: 36,
  },
  {
    keywords: ["bayes", "bayesian", "mcmc", "stan", "brms", "prior", "posterior", "credible interval"],
    slugs: ["bayesian-modeling"],
    boost: 36,
  },
  {
    keywords: ["q-method", "q-sort", "phương pháp q", "chủ quan", "concourse", "quan điểm"],
    slugs: ["q-methodology"],
    boost: 34,
  },
  {
    keywords: ["delphi", "chuyên gia", "đồng thuận", "tiêu chí"],
    slugs: ["delphi-expert-consensus"],
    boost: 30,
  },
  {
    keywords: ["hỗn hợp", "mixed", "tuần tự"],
    slugs: ["mixed-methods-research"],
    boost: 30,
  },
  {
    keywords: ["dsr", "design science", "nguyên mẫu", "prototype", "ứng dụng", "hệ thống"],
    slugs: ["action-design-science-research"],
    boost: 28,
  },
];

export function scoreMethodsFromText(
  userText: string,
  goal: MethodGoalTag,
  dataType: MethodDataTag,
  aiPref: AiPreference
): (ResearchMethodItem & { matchScore: number; matchedKeywords: string[] })[] {
  const lower = userText.trim().toLowerCase();

  return RESEARCH_METHODS.map((m) => {
    let score = 38;
    const matchedKeywords: string[] = [];

    if (m.goalTags.includes(goal)) score += 24;
    if (m.dataTags.includes(dataType)) score += 18;

    if (aiPref === "low") {
      score += m.aiShiftLevel === "accelerate" ? 8 : m.aiShiftLevel === "augment" ? 3 : -4;
    } else if (aiPref === "balanced") {
      score += m.aiShiftLevel === "augment" ? 8 : 4;
    } else {
      score += m.aiShiftLevel === "transform" ? 10 : m.aiShiftLevel === "augment" ? 5 : -4;
    }

    if (lower) {
      for (const rule of KEYWORD_BOOSTS) {
        if (rule.slugs.includes(m.slug)) {
          const hit = rule.keywords.find((kw) => lower.includes(kw));
          if (hit) {
            score += rule.boost;
            matchedKeywords.push(hit);
          }
        }
      }
      if (
        lower.includes(m.shortName.toLowerCase()) ||
        lower.includes(m.nameVi.toLowerCase())
      ) {
        score += 20;
      }
    }

    return {
      ...m,
      matchScore: Math.min(99, Math.max(42, score)),
      matchedKeywords: Array.from(new Set(matchedKeywords)),
    };
  })
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 3);
}

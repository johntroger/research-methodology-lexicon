import { tx, type SupportedLanguage } from "@/lib/i18n";
import type { ReviewerDefenseCard } from "@/lib/methodology-studio-data";
import { getMethodAiStudio } from "@/lib/ai-studios";
import { pickLang } from "@/lib/method-ai-studio-types";

export type JournalStyleId = "management-apa" | "econ-finance" | "is-misq" | "prisma-synthesis";

export const JOURNAL_STYLE_OPTIONS: {
  id: JournalStyleId;
  labelVi: string;
  labelEn: string;
  labelZh: string;
  tag: string;
}[] = [
  {
    id: "management-apa",
    labelVi: "Quản trị / Marketing (AMJ, JAP, JBR — APA 7)",
    labelEn: "Management / Marketing (AMJ, JAP, JBR — APA 7)",
    labelZh: "管理与营销期刊 (AMJ, JAP, JBR — APA 7)",
    tag: "APA 7",
  },
  {
    id: "econ-finance",
    labelVi: "Kinh tế / Tài chính (AER, JFE, MS — Identification)",
    labelEn: "Economics / Finance (AER, JFE, MS — Identification)",
    labelZh: "经济与金融顶刊 (AER, JFE, MS — 因果识别)",
    tag: "Econ/Fin",
  },
  {
    id: "is-misq",
    labelVi: "Hệ thống Thông tin (MISQ, ISR — Rigor & Artifact)",
    labelEn: "Information Systems (MISQ, ISR — Rigor & Artifact)",
    labelZh: "信息系统顶刊 (MISQ, ISR — 严谨与人工制品)",
    tag: "IS/MISQ",
  },
  {
    id: "prisma-synthesis",
    labelVi: "Tổng hợp Bằng chứng (PRISMA 2020 / Meta-Analysis)",
    labelEn: "Evidence Synthesis (PRISMA 2020 / Meta-Analysis)",
    labelZh: "证据综合与元分析 (PRISMA 2020)",
    tag: "PRISMA",
  },
];

/** 6 additional modern Q1 & AI-era Reviewer-2 Defense Cards */
export const EXTRA_REVIEWER_DEFENSE_CARDS: ReviewerDefenseCard[] = [
  {
    id: "weak-iv-exclusion",
    category: "endogeneity",
    dictSlug: "weak-instruments-problem",
    critiqueVi:
      "\"Biến công cụ (IV) của tác giả có thể quá yếu (F chỉ quanh 10) và vi phạm ràng buộc loại trừ (Exclusion Restriction) qua kênh gián tiếp.\"",
    critiqueEn:
      "\"Your instrumental variable appears weak (F near 10) and could plausibly violate the exclusion restriction via indirect channels.\"",
    critiqueZh:
      "“作者的工具变量可能偏弱（F 值接近 10），且存在通过间接渠道违背排他性约束的风险。”",
    technicalFixVi:
      "Báo cáo Olea-Pflueger Effective F, bổ sung khoảng tin cậy Anderson-Rubin (AR) miễn nhiễm Weak-IV (Lee et al., 2022), và chạy Conley et al. (2012) Plausibly Exogenous bounds cùng Zero-First-Stage Placebo.",
    technicalFixEn:
      "Report Olea-Pflueger Effective F, add weak-IV-robust Anderson-Rubin (AR) confidence intervals (Lee et al., 2022), and run Conley et al. (2012) plausibly exogenous bounds plus a Zero-First-Stage placebo.",
    technicalFixZh:
      "报告 Olea-Pflueger 有效 F 值，补充对弱工具完全稳健的 Anderson-Rubin (AR) 置信区间 (Lee 等, 2022)，并执行 Conley (2012) 近似外生边界与零一阶段安慰剂检验。",
    rebuttalTemplateVi:
      "Chúng tôi trân trọng góp ý sâu sắc của Phản biện về độ mạnh biến công cụ và giả định loại trừ. Trong bản chỉnh sửa (Bảng X, Mục 4.3), chúng tôi đã bổ sung: (1) khoảng tin cậy Anderson-Rubin (AR) vững trước biến công cụ yếu theo Lee et al. (2022), khẳng định tác động nhân quả vẫn có ý nghĩa (p < .01); và (2) phân tích biên Conley et al. (2012) cùng mẫu đối chứng Zero-First-Stage cho thấy kết quả giữ nguyên dấu và ý nghĩa ngay cả khi cho phép vi phạm nhẹ giả định loại trừ.",
    rebuttalTemplateEn:
      "We thank the Reviewer for this constructive critique regarding instrument strength and exclusion. In the revised manuscript (Table X, Section 4.3), we now report: (1) weak-IV-robust Anderson-Rubin (AR) confidence sets per Lee et al. (2022), confirming statistical significance (p < .01); and (2) Conley et al. (2012) plausibly exogenous bounds alongside a Zero-First-Stage placebo check showing our LATE estimate remains robust under moderate exclusion deviations.",
    rebuttalTemplateZh:
      "感谢审稿人对工具变量强度与排他性约束的深刻指正。我们在修改稿（表 X，第 4.3 节）中补充了：(1) 依据 Lee 等 (2022) 计算的弱工具稳健 Anderson-Rubin (AR) 置信集，结果仍在 1% 水平显著；(2) Conley 等 (2012) 近似外生敏感性边界与零一阶段安慰剂检验，证实即便允许轻度排他性偏离，核心因果结论依然稳健。",
  },
  {
    id: "bad-controls-dag",
    category: "endogeneity",
    dictSlug: "bad-controls-causal-inference",
    critiqueVi:
      "\"Mô hình hồi quy thiếu quá nhiều biến kiểm soát (hoặc ngược lại: đưa biến trung gian/hậu can thiệp vào gây Bad Control Bias).\"",
    critiqueEn:
      "\"Your regression either omits key controls or inadvertently includes post-treatment variables, inducing collider/overcontrol bias.\"",
    critiqueZh:
      "“回归模型控制变量设定缺乏依据，可能遗漏混杂或误纳入事后变量引发不良控制偏误。”",
    technicalFixVi:
      "Trình bày Sơ đồ Nhân quả (Causal DAG) xác định rõ Minimal Adjustment Set theo Cinelli, Forney & Pearl (2024), chỉ kiểm soát biến tiền can thiệp, và chạy bảng tiến triển từng bước (stepwise pre-treatment controls + Oster delta).",
    technicalFixEn:
      "Include an explicit Causal DAG defining the Minimal Adjustment Set per Cinelli, Forney & Pearl (2024), restrict controls strictly to pre-treatment covariates, and report progressive specifications plus Oster's delta.",
    technicalFixZh:
      "绘制因果有向无环图 (DAG) 依据 Cinelli, Forney & Pearl (2024) 明确最小充分调整集，严格限定仅控制事前协变量，并报告递进控制表与 Oster delta。",
    rebuttalTemplateVi:
      "Cảm ơn Phản biện đã nêu vấn đề lựa chọn biến kiểm soát. Theo khung Causal DAG (Cinelli, Forney & Pearl, 2024) bổ sung tại Hình X, chúng tôi phân tách chặt biến nhiễu tiền can thiệp (đưa vào mô hình chính) và biến trung gian/va chạm hậu can thiệp (chủ động loại trừ để tránh overcontrol/collider bias). Đồng thời, Bảng Phụ lục A2 trình bày đầy đủ ước lượng từ không kiểm soát đến đầy đủ kiểm soát tiền can thiệp kèm hệ số Oster delta > 2.0.",
    rebuttalTemplateEn:
      "We appreciate the Reviewer's careful scrutiny of our control-variable strategy. Following Cinelli, Forney, and Pearl (2024), we added an explicit Causal DAG (Figure X) distinguishing strictly pre-treatment confounders (included in our Minimal Adjustment Set) from post-treatment mediators and colliders (deliberately excluded to avoid bad-control bias). Online Appendix Table A2 confirms coefficient stability across progressive specifications with Oster's delta > 2.0.",
    rebuttalTemplateZh:
      "感谢审稿人对控制变量选择的严谨建议。遵循 Cinelli, Forney & Pearl (2024)，我们在图 X 补充了因果图 (DAG)，严格区分事前混杂变量（纳入最小充分调整集）与事后中介/对撞变量（主动排除以避免过度控制与对撞偏误），并在附录表 A2 报告递进回归与 Oster delta > 2.0 的稳健证据。",
  },
  {
    id: "llm-annotation-dsl",
    category: "ai-ethics",
    dictSlug: "design-based-supervised-learning-dsl",
    critiqueVi:
      "\"Tác giả dùng LLM gán nhãn văn bản rồi đưa thẳng vào hồi quy — sai số phân loại của AI sẽ làm chệch hệ số và p-value!\"",
    critiqueEn:
      "\"Plugging raw LLM text classifications directly into downstream regressions introduces systematic misclassification bias and invalid p-values.\"",
    critiqueZh:
      "“直接将 LLM 文本分类标签代入下游回归会引入系统性错分偏误并使 p 值失效。”",
    technicalFixVi:
      "Lấy mẫu xác suất 300–500 văn bản cho 2 chuyên gia gắn nhãn độc lập (báo cáo Macro-F1 & Krippendorff α), sau đó chạy ước lượng khử thiên lệch Design-Based Supervised Learning (`dsl` — Egami et al., 2024) kèm kiểm định độ nhạy prompt.",
    technicalFixEn:
      "Draw a probability-sampled gold standard (300-500 docs) double-coded by humans (reporting Macro-F1 & Krippendorff α), re-estimate via Design-Based Supervised Learning (`dsl`, Egami et al., 2024), and run prompt-sensitivity checks.",
    technicalFixZh:
      "采用概率抽样构建 300-500 条双人金标准集（报告 Macro-F1 与 Krippendorff α），采用基于设计的监督学习 (`dsl`, Egami 等, 2024) 重新估计，并补充提示词敏感性检验。",
    rebuttalTemplateVi:
      "Chúng tôi hoàn toàn đồng tình với quan ngại sắc bén của Phản biện về sai số đo lường từ nhãn LLM. Để giải quyết triệt để, chúng tôi đã: (1) xây dựng tập chuẩn vàng lấy mẫu xác suất (n = 400) do 2 chuyên gia mã hóa độc lập (Krippendorff's α = 0.87, Macro-F1 = 0.86); và (2) tái ước lượng toàn bộ mô hình chính bằng phương pháp Design-Based Supervised Learning (`dsl`, Egami et al., 2024) tại Bảng X, khẳng định hệ số và khoảng tin cậy giữ nguyên ý nghĩa sau khi khử thiên lệch.",
    rebuttalTemplateEn:
      "We fully agree with the Reviewer regarding misclassification bias from LLM surrogate labels. To address this rigorously, we: (1) constructed a probability-sampled, dual-human gold standard (n = 400; Krippendorff's α = 0.87, Macro-F1 = 0.86); and (2) re-estimated our main regressions using Design-Based Supervised Learning (`dsl`, Egami et al., 2024) in Table X, confirming unbiased point estimates and valid confidence intervals.",
    rebuttalTemplateZh:
      "完全赞同审稿人关于 LLM 代理标签错分偏误的重要指出。为此我们：(1) 概率抽样构建了 n=400 的双人独立标注金标准（Krippendorff α = 0.87，Macro-F1 = 0.86）；(2) 在表 X 中采用 Egami 等 (2024) 的基于设计的监督学习 (`dsl`) 重新估计主模型，证实去偏后的系数与置信区间完全稳健。",
  },
  {
    id: "causal-ml-overfitting",
    category: "endogeneity",
    dictSlug: "neyman-orthogonality-cross-fitting",
    critiqueVi:
      "\"Kết quả Học máy Nhân quả (DML / Causal Forest) có thể chỉ là overfitting hoặc phân khúc dị biệt CATE ngẫu nhiên không có thật.\"",
    critiqueEn:
      "\"Your Causal ML / Causal Forest subgroup findings could reflect nuisance overfitting or spurious heterogeneity.\"",
    critiqueZh:
      "“双重机器学习或因果森林的异质性结论可能源于干扰模型过拟合或虚假分群。”",
    technicalFixVi:
      "Báo cáo repeated 5-fold cross-fitting trên >= 3 họ thuật toán (Lasso, RF, XGBoost), kiểm định Omnibus `test_calibration()` & RATE/AUTOC p < 0.05 (grf), và kiểm định độ nhạy biến bỏ sót DML (Chernozhukov et al., 2022).",
    technicalFixEn:
      "Report repeated 5-fold cross-fitting across >= 3 nuisance learners (Lasso, RF, Boosting), formal `test_calibration()` & RATE/AUTOC p < 0.05, and Chernozhukov et al. (2022) DML omitted-variable sensitivity.",
    technicalFixZh:
      "报告 3 类以上学习器的重复 5 折交叉拟合结果、正式 `test_calibration()` 与 RATE/AUTOC 显著性检验 (p < 0.05)，以及 Chernozhukov 等 (2022) 遗漏变量敏感性边界。",
    rebuttalTemplateVi:
      "Cảm ơn Phản biện đã yêu cầu kiểm chứng chặt nguy cơ overfitting. Trong Mục 4.4 và Bảng X, chúng tôi đã: (1) đối chiếu lặp 5-fold cross-fitting trên 3 thuật toán độc lập (ElasticNet, Random Forest, LightGBM) cho kết quả ATE hội tụ sát nhau; (2) xác nhận dị biệt CATE có ý nghĩa thống kê chính thức qua `test_calibration` và RATE/AUTOC (p < .01); và (3) công bố out-of-fold RMSE/AUC cùng DML sensitivity bounds.",
    rebuttalTemplateEn:
      "We thank the Reviewer for probing potential ML overfitting. In Section 4.4 and Table X, we now: (1) benchmark repeated 5-fold cross-fitting across three distinct learners (ElasticNet, Random Forest, LightGBM) yielding virtually identical ATEs; (2) verify true CATE heterogeneity formally via `test_calibration()` and RATE/AUTOC (p < .01); and (3) report full out-of-fold nuisance fit and DML omitted-variable sensitivity bounds.",
    rebuttalTemplateZh:
      "感谢审稿人对机器学习过拟合的审慎提醒。我们在第 4.4 节与表 X 补充了：(1) ElasticNet、随机森林与 LightGBM 三类学习器的重复 5 折交叉拟合对比，ATE 高度一致；(2) `test_calibration()` 与 RATE/AUTOC (p < .01) 正式验证异质性真实存在；(3) 完整折外拟合指标与 DML 遗漏变量敏感性边界。",
  },
  {
    id: "fsqca-nca-robustness",
    category: "sample",
    dictSlug: "consistency-benchmark-in-fsqca",
    critiqueVi:
      "\"Cấu hình fsQCA / ngưỡng NCA có thể rất nhạy cảm với việc chọn mốc hiệu chuẩn (calibration) hoặc 1–2 điểm ngoại lai góc trần.\"",
    critiqueEn:
      "\"Your fsQCA recipes or NCA ceiling thresholds may be fragile to calibration anchor choices or a few upper-left outliers.\"",
    critiqueZh:
      "“fsQCA 组态解或 NCA 上限瓶颈可能对校准锚点设定或个别左上角离群点极为敏感。”",
    technicalFixVi:
      "Chạy lưới kiểm định độ bền mốc calibration (+/-10%), lọc PRI >= 0.70, phân tích bất đối xứng ~Y, Holdout Predictive Validity (50/50) cho fsQCA; và 10,000 hoán vị + `nca_outliers()` cho NCA.",
    technicalFixEn:
      "Run calibration anchor sweeps (+/-10%), enforce PRI >= 0.70, report ~Y asymmetry and 50/50 holdout predictive validity for fsQCA; run 10,000 permutations plus `nca_outliers()` for NCA.",
    technicalFixZh:
      "对 fsQCA 补充锚点 +/-10% 敏感性、PRI >= 0.70、非高结果 ~Y 与 50/50 留出预测效度；对 NCA 报告 10,000 次置换 p 值与 `nca_outliers()` 诊断。",
    rebuttalTemplateVi:
      "Chúng tôi trân trọng nhận xét của Phản biện về độ bền cấu hình. Tại Phụ lục B, chúng tôi đã bổ sung: (1) kiểm định độ nhạy khi dịch chuyển mốc hiệu chuẩn (+/-10%) và nâng ngưỡng consistency lên 0.85 (PRI >= 0.75), giữ nguyên các điều kiện lõi; (2) kiểm định Holdout Predictive Validity 50/50 (Pappas & Woodside, 2021); và (3) kiểm định 10,000 hoán vị cùng `nca_outliers()` xác nhận hiệu ứng điều kiện cần d >= 0.10 (p < .01) không bị chi phối bởi ngoại lai.",
    rebuttalTemplateEn:
      "We thank the Reviewer for highlighting configurational sensitivity. In Appendix B, we now report: (1) calibration-anchor (+/-10%) and consistency (0.85; PRI >= 0.75) robustness sweeps preserving all core conditions; (2) 50/50 holdout Predictive Validity (Pappas & Woodside, 2021); and (3) 10,000-permutation NCA tests plus `nca_outliers()` diagnostics confirming necessity effects (d >= 0.10, p < .01) are not driven by anomalous points.",
    rebuttalTemplateZh:
      "感谢审稿人对组态稳健性的关注。我们在附录 B 补充了：(1) 校准锚点 +/-10% 与一致性 0.85（PRI >= 0.75）敏感性检验，核心条件保持不变；(2) 50/50 留出样本预测效度检验；(3) NCA 万次置换检验与 `nca_outliers()` 诊断，证实必要条件效应（d >= 0.10, p < .01）不受异常点驱动。",
  },
  {
    id: "external-validity-scope",
    category: "sample",
    dictSlug: "external-validity",
    critiqueVi:
      "\"Mẫu nghiên cứu chỉ giới hạn trong 1 quốc gia / 1 ngành — khả năng khái quát hóa (External Validity) quá hẹp!\"",
    critiqueEn:
      "\"Your sample is drawn from a single country or industry, severely limiting external validity and generalizability.\"",
    critiqueZh:
      "“样本局限于单一国家或单一行业，研究的外部效度与可推广性过于有限。”",
    technicalFixVi:
      "Chuyển trọng tâm lập luận sang tính đặc thù lý thuyết của bối cảnh (context-specific theoretical boundary), kiểm định bất biến đo lường / dị biệt theo phân tầng nội mẫu (multi-group MGA / heterogeneity), và viết mục Limitations minh bạch đề xuất replication.",
    technicalFixEn:
      "Reframe the setting as a theoretically strategic testbed (boundary conditions), run within-sample subgroup invariance/heterogeneity checks (e.g., firm size, region), and clearly bound claims in Limitations.",
    technicalFixZh:
      "将研究情境重新界定为具有理论边界意义的“关键检验场”，补充样本内跨区域/规模子群组不变性检验，并在局限章节清晰界定推广边界。",
    rebuttalTemplateVi:
      "Cảm ơn Phản biện đã lưu ý về phạm vi khái quát hóa. Trong Mục 3.1 và 5.3, chúng tôi đã làm rõ lý do bối cảnh nghiên cứu đóng vai trò 'phép thử lý thuyết chiến lược' (strategic research site) giúp cô lập cơ chế cốt lõi mà không bị nhiễu thể chế đa quốc gia. Ngoài ra, chúng tôi bổ sung phân tích đa nhóm theo quy mô/khu vực (Bảng X) xác nhận tính nhất quán nội bộ và cập nhật mục Giới hạn để nêu rõ điều kiện biên cho các nghiên cứu tái lập tương lai.",
    rebuttalTemplateEn:
      "We appreciate the Reviewer's point on external validity. In Sections 3.1 and 5.3, we now explicitly articulate why our empirical setting serves as a theoretically strategic research site that holds macro-institutional confounders constant. We also added multi-group subgroup checks (Table X) confirming cross-segment stability and bounded our generalizability claims transparently in the Limitations section.",
    rebuttalTemplateZh:
      "感谢审稿人对外部效度的提醒。我们在第 3.1 与 5.3 节阐明了该情境作为“战略性理论检验场”（控制跨国宏观制度噪声）的独特价值，补充了按规模/区域划分的多群组稳健性检验（表 X），并在局限章节清晰界定了未来跨国复现的理论边界。",
  },
];

/** Append tailored disclosure (from our 32 AI Studios) + Replication & Ethics blocks + LaTeX conversion */
export function enhanceSection3Draft(params: {
  baseMarkdown: string;
  lang: SupportedLanguage;
  primarySlug: string;
  journalStyle: JournalStyleId;
  sampleContext: string;
  softwareStack: string;
  includeReplication: boolean;
  includeEthics: boolean;
  includeAiDisclosure: boolean;
}): { markdown: string; latex: string; wordCount: number } {
  const {
    baseMarkdown,
    lang,
    primarySlug,
    journalStyle,
    sampleContext,
    softwareStack,
    includeReplication,
    includeEthics,
    includeAiDisclosure,
  } = params;

  const extraBlocks: string[] = [];

  // Context & Software header note
  if (sampleContext.trim() || softwareStack.trim()) {
    extraBlocks.push(
      tx(lang, {
        vi: `### 3.0. Bối cảnh Dữ liệu & Hệ thống Phần mềm (${journalStyle})\n- **Mẫu & Bối cảnh:** ${sampleContext.trim() || "[Điền quy mô mẫu, thời gian & bối cảnh thu thập]"}\n- **Phần mềm & Gói phân tích:** ${softwareStack.trim() || "[Điền phiên bản R / Stata / Python / SmartPLS]"}`,
        en: `### 3.0. Empirical Context & Software Environment (${journalStyle})\n- **Sample & Setting:** ${sampleContext.trim() || "[Insert sample size, time frame, and empirical context]"}\n- **Software & Packages:** ${softwareStack.trim() || "[Insert exact R / Stata / Python / SmartPLS versions]"}`,
        zh: `### 3.0. 实证情境与软件环境 (${journalStyle})\n- **样本与情境：** ${sampleContext.trim() || "[填入样本量、时间跨度与调研背景]"}\n- **软件与工具包：** ${softwareStack.trim() || "[填入 R / Stata / Python / SmartPLS 精确版本]"}`,
      })
    );
  }

  // Method-specific AI Disclosure from our flagship 32 studios
  const studio = getMethodAiStudio(primarySlug);
  if (includeAiDisclosure && studio) {
    extraBlocks.push(
      tx(lang, {
        vi: `### 3.5b. Tuyên bố Minh bạch AI Đặc thù theo Phương pháp\n${pickLang(lang, studio.disclosureTemplate)}`,
        en: `### 3.5b. Method-Specific AI Transparency Statement\n${pickLang(lang, studio.disclosureTemplate)}`,
        zh: `### 3.5b. 针对本方法的专项 AI 透明披露声明\n${pickLang(lang, studio.disclosureTemplate)}`,
      })
    );
  }

  if (includeEthics) {
    extraBlocks.push(
      tx(lang, {
        vi: `### 3.6. Đạo đức Nghiên cứu (IRB) & Tiền đăng ký (Preregistration)\nQuy trình thu thập dữ liệu tuân thủ chuẩn đạo đức nghiên cứu khoa học (đồng thuận tự nguyện, ẩn danh hóa cục bộ toàn bộ định danh cá nhân/tổ chức trước khi phân tích). Giao thức nghiên cứu và kế hoạch phân tích chính được lưu trữ tiền đăng ký tại [OSF / AsPredicted URL].`,
        en: `### 3.6. Research Ethics (IRB) & Preregistration\nAll data collection adhered to institutional ethics standards (informed consent and local de-identification of all personal/organizational identifiers prior to analysis). The study design and primary analysis plan were preregistered at [OSF / AsPredicted URL].`,
        zh: `### 3.6. 研究伦理 (IRB) 与预注册声明\n本研究严格遵循学术伦理规范（知情同意，分析前于本地彻底去标识化处理所有个人与机构信息）。研究设计与主分析计划已预注册于 [OSF / AsPredicted 链接]。`,
      })
    );
  }

  if (includeReplication) {
    extraBlocks.push(
      tx(lang, {
        vi: `### 3.7. Tính sẵn sàng Dữ liệu & Gói Tái lập (Open Science Replication Package)\nToàn bộ mã nguồn phân tích (R / Stata / Python), từ điển biến, hạt giống ngẫu nhiên cố định (random seeds) và dữ liệu đã ẩn danh hóa được lưu trữ công khai tại [OSF / GitHub DOI] nhằm đảm bảo khả năng tái lập 100%.`,
        en: `### 3.7. Data Availability & Replication Package\nAll reproducible analysis scripts (R / Stata / Python), variable codebooks, fixed random seeds, and anonymized datasets are archived publicly at [OSF / GitHub DOI] to ensure full computational reproducibility.`,
        zh: `### 3.7. 数据可得性与复现包声明\n全部可复现分析脚本（R / Stata / Python）、变量字典、固定随机种子与脱敏数据均已公开归档至 [OSF / GitHub DOI]，支持 100% 独立复现。`,
      })
    );
  }

  const markdown = [baseMarkdown, ...extraBlocks].join("\n\n");

  // Clean Markdown -> LaTeX conversion for journal manuscripts
  const latex = markdown
    .split("\n")
    .map((line) => {
      if (line.startsWith("# ")) return `\\section{${line.slice(2).trim()}}`;
      if (line.startsWith("## ")) return `\\subsection{${line.slice(3).trim()}}`;
      if (line.startsWith("### ")) return `\\subsubsection{${line.slice(4).trim()}}`;
      if (line.startsWith("- ")) return `  \\item ${line.slice(2).trim()}`;
      return line;
    })
    .join("\n")
    .replace(/\*\*([^*]+)\*\*/g, "\\textbf{$1}")
    .replace(/`([^`]+)`/g, "\\texttt{$1}");

  const wordCount = markdown.trim().split(/\s+/).filter(Boolean).length;

  return { markdown, latex, wordCount };
}

export interface ResponseLetterEntry {
  id: string;
  comment: string;
  response: string;
  location: string;
}

export function buildResponseLetterMarkdown(
  lang: SupportedLanguage,
  manuscriptTitle: string,
  entries: ResponseLetterEntry[]
): string {
  const title =
    manuscriptTitle.trim() ||
    tx(lang, {
      vi: "[Tên bản thảo của bạn]",
      en: "[Your Manuscript Title]",
      zh: "[您的论文标题]",
    });

  if (lang === "en") {
    return [
      `# Point-by-Point Response to Reviewers`,
      `**Manuscript:** ${title}`,
      "",
      `Dear Editor and Reviewers,`,
      "",
      `We sincerely thank you for your thoughtful, constructive feedback on our manuscript. We have carefully addressed every methodological comment below and highlighted all revisions in the updated manuscript.`,
      "",
      `| # | Reviewer Comment | Authors' Response & Technical Remediation | Revised Location |`,
      `|---|---|---|---|`,
      ...entries.map(
        (e, i) =>
          `| R2.${i + 1} | ${e.comment.replace(/\n/g, " ")} | ${e.response.replace(/\n/g, " ")} | ${e.location} |`
      ),
      "",
      `We hope these rigorous revisions satisfactorily resolve all concerns and thank you again for helping strengthen the manuscript.`,
      "",
      `Sincerely,`,
      `The Authors`,
    ].join("\n");
  }

  if (lang === "zh") {
    return [
      `# 审稿意见逐条回复信 (Point-by-Point Response)`,
      `**稿件标题：** ${title}`,
      "",
      `尊敬的主编与各位审稿专家：`,
      "",
      `衷心感谢您对本稿件提出的宝贵而富有建设性的审稿意见。我们已针对每一项方法学质疑补充了严格的技术检验并在修改稿中标红修订，逐条回复如下：`,
      "",
      `| 编号 | 审稿专家意见 | 作者技术补救与回复 | 修改稿位置 |`,
      `|---|---|---|---|`,
      ...entries.map(
        (e, i) =>
          `| R2.${i + 1} | ${e.comment.replace(/\n/g, " ")} | ${e.response.replace(/\n/g, " ")} | ${e.location} |`
      ),
      "",
      `再次感谢您的细致审阅与专业指导！`,
      "",
      `此致`,
      `全体作者敬上`,
    ].join("\n");
  }

  return [
    `# Thư Phản hồi Chi tiết Ý kiến Phản biện (Point-by-Point R&R Letter)`,
    `**Bản thảo:** ${title}`,
    "",
    `Kính gửi Ban Biên tập và Quý Phản biện,`,
    "",
    `Nhóm tác giả chân thành cảm ơn những góp ý sâu sắc và mang tính xây dựng cao cho bản thảo. Chúng tôi đã bổ sung đầy đủ các kiểm định kỹ thuật và đánh dấu rõ mọi chỉnh sửa trong bản thảo mới theo bảng đối chiếu dưới đây:`,
    "",
    `| Mã | Ý kiến Phản biện | Phản hồi & Bổ sung Kỹ thuật của Tác giả | Vị trí chỉnh sửa |`,
    `|---|---|---|---|`,
    ...entries.map(
      (e, i) =>
        `| R2.${i + 1} | ${e.comment.replace(/\n/g, " ")} | ${e.response.replace(/\n/g, " ")} | ${e.location} |`
    ),
    "",
    `Một lần nữa trân trọng cảm ơn Quý Phản biện đã giúp nâng cao chất lượng học thuật của nghiên cứu.`,
    "",
    `Trân trọng,`,
    `Nhóm tác giả`,
  ].join("\n");
}

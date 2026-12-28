/* ==========================================================================
 * 1. STIMULI PARITY AUDITOR & CUPED / LIN (2013) VARIANCE REDUCTION ENGINE
 * ========================================================================== */

export interface StimuliParityResult {
  treatWords: number;
  ctrlWords: number;
  diffPct: number;
  status: "pass" | "borderline" | "fail";
  verdictVi: string;
  verdictEn: string;
  verdictZh: string;
}

export function auditStimuliParity(treatText: string, ctrlText: string): StimuliParityResult {
  const countUnits = (s: string) => {
    const t = s.trim();
    if (!t) return 0;
    return /[\u4e00-\u9fff]/.test(t)
      ? t.replace(/\s+/g, "").length
      : t.split(/\s+/).filter(Boolean).length;
  };
  const treatWords = countUnits(treatText);
  const ctrlWords = countUnits(ctrlText);
  const avg = Math.max(1, (treatWords + ctrlWords) / 2);
  const diffPct = Number(((Math.abs(treatWords - ctrlWords) / avg) * 100).toFixed(1));
  const status: StimuliParityResult["status"] =
    diffPct <= 10 ? "pass" : diffPct <= 20 ? "borderline" : "fail";

  return {
    treatWords,
    ctrlWords,
    diffPct,
    status,
    verdictVi:
      status === "pass"
        ? `Cân bằng tốt (chênh lệch ${diffPct}% ≤ 10%): Giảm thiểu nhiễu độ dài và tải nhận thức giữa 2 nhóm.`
        : status === "borderline"
          ? `Ranh giới (chênh lệch ${diffPct}%): Nên cân chỉnh số từ 2 kịch bản sát nhau hơn (< 10%).`
          : `CẢNH BÁO NHIỄU KÍCH THÍCH (chênh lệch ${diffPct}% > 20%): Sự khác biệt độ dài có thể gây nhiễu kết quả hoặc lộ ý đồ (Experimenter Demand)!`,
    verdictEn:
      status === "pass"
        ? `Well-balanced (${diffPct}% length gap ≤ 10%): Minimizes cognitive-load confounds across arms.`
        : status === "borderline"
          ? `Borderline (${diffPct}% gap): Tighten word-count parity below 10%.`
          : `STIMULI CONFOUND ALERT (${diffPct}% gap > 20%): Asymmetric length may confound treatment or prime Experimenter Demand!`,
    verdictZh:
      status === "pass"
        ? `刺激材料长度均衡（差异 ${diffPct}% ≤ 10%），有效降低认知负荷混杂。`
        : status === "borderline"
          ? `临界区间（差异 ${diffPct}%），建议进一步对齐两组字数至 10% 以内。`
          : `刺激混杂预警（差异 ${diffPct}% > 20%）：字数严重不对称可能诱发实验者需求效应！`,
  };
}

export function computeCupedSavings(rawN: number, prePostR: number) {
  const r = Math.max(0, Math.min(0.92, prePostR));
  const varReductionPct = Number((r * r * 100).toFixed(1));
  const cupedN = Math.max(20, Math.ceil(rawN * (1 - r * r)));
  const savedN = Math.max(0, rawN - cupedN);
  return { varReductionPct, cupedN, savedN };
}

/* ==========================================================================
 * 2. LIVE RCT QUALITY AUDITOR (SRM χ², ATTRITION, BALANCE, MANIPULATION, GRF)
 * ========================================================================== */

export interface RctAuditInput {
  nTreat: number;
  nControl: number;
  attritionTreatPct: number;
  attritionControlPct: number;
  balanceJointP: number;
  manipulationPassPct: number;
  grfCalibrationP: number;
}

export const DEFAULT_RCT_AUDIT: RctAuditInput = {
  nTreat: 204,
  nControl: 196,
  attritionTreatPct: 8.5,
  attritionControlPct: 7.2,
  balanceJointP: 0.42,
  manipulationPassPct: 88,
  grfCalibrationP: 0.018,
};

export interface RctAuditRow {
  id: string;
  metric: string;
  value: string;
  status: "pass" | "borderline" | "fail";
  benchmark: string;
  noteVi: string;
  noteEn: string;
  noteZh: string;
  dictSlug: string;
}

/** Approximate 1-df chi-square p-value using complementary error function */
function chiSq1DfPValue(chi2: number): number {
  const z = Math.sqrt(Math.max(0, chi2));
  const t = 1 / (1 + 0.3275911 * (z / Math.SQRT2));
  const poly =
    ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t;
  return Math.max(0.0001, Math.min(1, poly * Math.exp(-(z * z) / 2)));
}

export function auditRctDiagnostics(d: RctAuditInput): RctAuditRow[] {
  const total = Math.max(2, d.nTreat + d.nControl);
  const expected = total / 2;
  const srmChi2 = ((d.nTreat - expected) ** 2) / expected + ((d.nControl - expected) ** 2) / expected;
  const srmP = chiSq1DfPValue(srmChi2);
  const attrDiff = Math.abs(d.attritionTreatPct - d.attritionControlPct);

  return [
    {
      id: "srm",
      metric: "Sample Ratio Mismatch (SRM)",
      value: `${d.nTreat} vs. ${d.nControl} (χ² = ${srmChi2.toFixed(2)}, p = ${srmP.toFixed(3)})`,
      status: srmP >= 0.05 ? "pass" : srmP >= 0.01 ? "borderline" : "fail",
      benchmark: "p ≥ 0.05 (khớp tỷ lệ phân bổ ngẫu nhiên 50:50)",
      noteVi: srmP >= 0.05 ? "Phân bổ ngẫu nhiên đúng tỷ lệ, không có lỗi kỹ thuật chia nhóm." : "CẢNH BÁO SRM (p < 0.01): Lỗi kỹ thuật phân nhóm hoặc rớt mẫu lệch cực mạnh — cần kiểm tra lại log Qualtrics/A-B platform!",
      noteEn: srmP >= 0.05 ? "Allocation matches 50:50 randomization cleanly." : "SRM ALERT (p < 0.01): Possible randomization bug or severe differential dropout—audit assignment logs!",
      noteZh: srmP >= 0.05 ? "样本分组比例与 50:50 随机分配一致。" : "SRM 异常预警（p < 0.01）：存在随机化技术故障或严重单侧流失！",
      dictSlug: "randomized-controlled-trial",
    },
    {
      id: "attrition",
      metric: "Differential Attrition Gap",
      value: `${attrDiff.toFixed(1)} pp (${d.attritionTreatPct}% vs. ${d.attritionControlPct}%)`,
      status: attrDiff <= 3 ? "pass" : attrDiff <= 6 ? "borderline" : "fail",
      benchmark: "Chênh lệch rời bỏ ≤ 3 điểm % (nếu > 5 pp cần Lee 2009 Bounds)",
      noteVi: attrDiff <= 3 ? "Tỷ lệ rời bỏ cân bằng giữa 2 nhóm, ít nguy cơ Attrition Bias." : "Chênh lệch hao hụt cao — BẮT BUỘC báo cáo Lee (2009) Bounds để khóa cận ATE.",
      noteEn: attrDiff <= 3 ? "Balanced attrition across arms with low attrition-bias risk." : "Elevated differential attrition—report Lee (2009) trimming bounds.",
      noteZh: attrDiff <= 3 ? "两组流失率均衡，流失偏误风险低。" : "差异化流失偏高，须补充报告 Lee (2009) 边界估计。",
      dictSlug: "attrition-bias",
    },
    {
      id: "balance",
      metric: "Joint Balance F-Test p",
      value: `p = ${d.balanceJointP.toFixed(3)}`,
      status: d.balanceJointP >= 0.1 ? "pass" : d.balanceJointP >= 0.05 ? "borderline" : "fail",
      benchmark: "p ≥ 0.10 (biến nền cân bằng giữa Treatment & Control)",
      noteVi: d.balanceJointP >= 0.1 ? "Các biến nền cân bằng tốt — chứng minh ngẫu nhiên hóa thành công." : "Có mất cân bằng nền — sử dụng Lin (2013) covariate adjustment với các biến tiền xử lý đã đăng ký trước.",
      noteEn: d.balanceJointP >= 0.1 ? "Baseline covariates balanced across arms." : "Baseline imbalance detected—apply Lin (2013) pre-treatment covariate adjustment.",
      noteZh: d.balanceJointP >= 0.1 ? "基线协变量组间均衡，随机化良好。" : "存在基线不均衡，建议采用事前协变量的 Lin (2013) 回归调整。",
      dictSlug: "covariate-balance-diagnostics-table",
    },
    {
      id: "manip",
      metric: "Manipulation Check Pass Rate",
      value: `${d.manipulationPassPct}%`,
      status: d.manipulationPassPct >= 80 ? "pass" : d.manipulationPassPct >= 65 ? "borderline" : "fail",
      benchmark: "≥ 80% (nhưng KHÔNG tự ý xóa người rớt khỏi mẫu chính ITT!)",
      noteVi: d.manipulationPassPct >= 80 ? "Can thiệp kích thích hoạt động rõ nét. Nhớ giữ mẫu đầy đủ cho ITT và chỉ loại ở bước kiểm tra độ nhạy." : "Tỷ lệ nhận diện can thiệp thấp (< 65%) — cần tăng cường độ rõ của kịch bản kích thích (stimuli).",
      noteEn: d.manipulationPassPct >= 80 ? "Manipulation worked strongly. Keep full sample for ITT and run exclusion only as sensitivity." : "Weak manipulation check (< 65%)—strengthen experimental stimuli salience.",
      noteZh: d.manipulationPassPct >= 80 ? "实验操纵有效。主回归保留全样本报告 ITT，剔除检验仅作稳健性附报。" : "操纵检验通过率偏低（< 65%），需增强刺激材料显著度。",
      dictSlug: "manipulation-check-measure",
    },
    {
      id: "grf",
      metric: "Causal Forest Omnibus Calibration p",
      value: `p = ${d.grfCalibrationP.toFixed(3)}`,
      status: d.grfCalibrationP < 0.05 ? "pass" : "borderline",
      benchmark: "p < 0.05 (differential_forest_prediction xác nhận có dị biệt CATE thật)",
      noteVi: d.grfCalibrationP < 0.05 ? "Xác nhận có hiệu ứng dị biệt CATE có ý nghĩa thống kê — hợp lệ để phân tích nhóm hưởng lợi cao nhất." : "p ≥ 0.05: Chưa có đủ bằng chứng về hiệu ứng dị biệt CATE — chỉ nên kết luận ở mức ATE trung bình.",
      noteEn: d.grfCalibrationP < 0.05 ? "Statistically significant CATE heterogeneity confirmed—valid to interpret subgroup targeting." : "p ≥ 0.05: Insufficient evidence of CATE heterogeneity—focus conclusions on ATE.",
      noteZh: d.grfCalibrationP < 0.05 ? "确认存在统计显著的异质性处理效应（CATE），可进一步刻画高收益细分群体。" : "p ≥ 0.05：暂不足以证明存在显著异质性，结论应聚焦平均处理效应 ATE。",
      dictSlug: "causal-forest",
    },
  ];
}

/* ==========================================================================
 * 3. AI GOVERNANCE FOR RCT & 6-STAGE AI PROMPT KIT
 * ========================================================================== */

export const RCT_AI_GOVERNANCE = [
  {
    zone: "green" as const,
    taskVi: "Cân bằng độ dài/giọng điệu kịch bản (Stimuli Parity), mô phỏng Power (`DeclareDesign`) & ước lượng Lin/CUPED",
    taskEn: "Balancing vignette length/tone, `DeclareDesign` Monte Carlo power & Lin (2013)/CUPED estimation",
    taskZh: "对齐实验组/对照组刺激材料长度与语调、DeclareDesign 功效仿真与 Lin/CUPED 估计",
    ruleVi: "Khuyến khích mạnh — giảm nhiễu kích thích và tăng mạnh công suất thống kê mà giữ nguyên 100% tính ngẫu nhiên.",
    ruleEn: "Strongly encouraged—eliminates stimuli confounds and boosts precision while preserving unbiased randomization.",
    ruleZh: "强烈推荐——消除刺激材料混杂并在严格无偏前提下大幅提升统计功效。",
  },
  {
    zone: "yellow" as const,
    taskVi: "Dùng AI tạo hình ảnh/giao diện quảng cáo thử nghiệm & chạy Causal Forests (`grf`) khám phá CATE",
    taskEn: "AI-generated visual stimuli/mockups & Honest Causal Forests (`grf`) CATE discovery",
    taskZh: "利用 AI 生成实验图片/广告原型及运行诚实因果森林（grf）探索 CATE",
    ruleVi: "Bắt buộc kiểm tra tương đương thị giác/manipulation check, đăng ký trước (OSF) và báo cáo `test_calibration`.",
    ruleEn: "Requires visual-parity checks, pre-registration (OSF/AsPredicted), and omnibus `test_calibration` reporting.",
    ruleZh: "必须通过视觉对等与操纵检验，完成事前预注册并汇报 omnibus 校准检验。",
  },
  {
    zone: "red" as const,
    taskVi: "Thay người tham gia thật bằng 'Silicon Subjects' (LLM giả lập) để báo cáo ATE thực nghiệm hoặc HARKing phân nhóm",
    taskEn: "Running empirical RCTs on 'Silicon Subjects' (LLM personas) instead of humans, or post-hoc subgroup HARKing",
    taskZh: "用“硅基受试者（LLM 模拟人）”替代真实人类报告实证 ATE，或事后猎取显著子组（HARKing）",
    ruleVi: "CẤM TUYỆT ĐỐI — chỉ được dùng LLM để tiền kiểm định câu chữ kịch bản, KHÔNG bao giờ thay người thật trong kiểm định giả thuyết.",
    ruleEn: "STRICTLY PROHIBITED—LLM personas may only pre-test wording clarity, never substitute for human experimental subjects.",
    ruleZh: "严禁使用——LLM 画像仅可作措辞预测试，绝对不可替代真实人类受试者。",
  },
];

export const RCT_AI_PROMPT_KIT = [
  {
    id: "rct-p1",
    stepVi: "1. Thiết kế Kịch bản Cân bằng 2 Nhóm (Anti-EDE)",
    stepEn: "1. Balanced 2-Arm Vignette Design (Anti-EDE)",
    stepZh: "1. 均衡两组实验刺激材料设计（防 EDE）",
    promptVi: `Bạn là chuyên gia thiết kế thí nghiệm hành vi. Đề tài: [TOPIC].
Hãy soạn 2 kịch bản (Treatment vs. Control) cho thiết kế Between-Subjects đảm bảo: (1) Độ dài chênh lệch < 5% (cùng ~90–110 từ); (2) Giọng văn trung lập hoàn toàn giống nhau, CHỈ thay đổi duy nhất 1 biến thao tác cốt lõi; (3) Đề xuất 2 câu Manipulation Check đặt SAU biến kết quả chính Y để chống Experimenter Demand Effects.`,
    promptEn: `Act as a behavioral experimentalist. Topic: [TOPIC].
Draft 2 between-subjects vignettes (Treatment vs. Control) enforcing: (1) < 5% word-count gap (~90–110 words each); (2) identical neutral tone manipulating ONLY the single focal factor; (3) 2 manipulation checks placed AFTER primary outcome Y to prevent experimenter demand effects.`,
    promptZh: `请以行为实验设计专家身份针对课题“[TOPIC]”设计两组被试间实验情景（处理组 vs 对照组），严格要求：（1）两组字数差异 < 5%；（2）语调与结构完全一致，仅改变唯一核心操纵因素；（3）附 2 道后置于主因变量 Y 之后的操纵检验题以防 EDE。`,
  },
  {
    id: "rct-p2",
    stepVi: "2. Khung Đăng ký trước Pre-Analysis Plan (OSF)",
    stepEn: "2. OSF / AsPredicted Pre-Analysis Plan (PAP)",
    stepZh: "2. OSF / AsPredicted 事前预注册方案 (PAP)",
    promptVi: `Tạo khung Pre-Analysis Plan (chuẩn AsPredicted 8 mục / OSF) cho thí nghiệm RCT về đề tài [TOPIC]: nêu rõ giả thuyết chính, biến kết quả sơ cấp/thứ cấp, phương trình ước lượng Lin (2013) với tập hiệp biến tiền xử lý cố định, quy tắc lọc attention check và kế hoạch hiệu chỉnh đa kiểm định Holm.`,
    promptEn: `Draft an 8-item AsPredicted/OSF Pre-Analysis Plan for an RCT on [TOPIC]: primary/secondary outcomes, Lin (2013) pre-treatment covariate specification, objective attention-check exclusion rules, and Holm multiple-testing adjustment.`,
    promptZh: `请为课题“[TOPIC]”的 RCT 实验起草 8 项 AsPredicted/OSF 预注册方案（PAP）：明确主/次因变量、事前协变量清单与 Lin (2013) 估计式、客观注意力题剔除规则及 Holm 多重检验校正计划。`,
  },
  {
    id: "rct-p3",
    stepVi: "3. Script R: Balance, SRM, Lin (2013) & Lee Bounds",
    stepEn: "3. R Script: Balance, SRM, Lin (2013) & Lee Bounds",
    stepZh: "3. R 脚本：平衡检验、SRM、Lin 估计与 Lee 边界",
    promptVi: `Viết script R tái lập (estimatr, cobalt, tidyverse) cho dữ liệu thí nghiệm rct_data.csv của đề tài [TOPIC]: (1) Kiểm định Sample Ratio Mismatch χ² và Balance Table + Joint F-test; (2) Ước lượng ATE bằng lm_lin(outcome ~ treat, covariates = ~ pre_y + age + gender) với HC2 SE; (3) So sánh độ chính xác trước và sau hiệu chỉnh CUPED/Lin.`,
    promptEn: `Write reproducible R code (estimatr, cobalt, tidyverse) for rct_data.csv on [TOPIC]: (1) χ² Sample Ratio Mismatch and covariate balance table + joint F-test; (2) Lin (2013) ATE via lm_lin with HC2 SEs; (3) SE reduction comparison vs. unadjusted difference-in-means.`,
    promptZh: `请为实验数据 rct_data.csv（课题：[TOPIC]）编写 R（estimatr、cobalt）脚本：（1）SRM 卡方检验与协变量平衡表；（2）使用 lm_lin 与 HC2 稳健标准误估计 Lin (2013) ATE；（3）对比调整前后标准误缩减幅度。`,
  },
  {
    id: "rct-p4",
    stepVi: "4. Script R: Honest Causal Forests (`grf`) tìm CATE",
    stepEn: "4. R Script: Honest Causal Forests (`grf`) for CATE",
    stepZh: "4. R 脚本：诚实因果森林（grf）异质性 CATE",
    promptVi: `Viết script R (gói grf) cho thí nghiệm RCT về đề tài [TOPIC] để ước lượng hiệu ứng dị biệt CATE: huấn luyện causal_forest(X, Y, W, num.trees = 4000, honesty = TRUE), chạy average_treatment_effect(), test_calibration() (omnibus heterogeneity test), best_linear_projection() và variable_importance().`,
    promptEn: `Write R code (grf package) for an RCT on [TOPIC] estimating CATE: fit causal_forest(X, Y, W, num.trees = 4000, honesty = TRUE), run average_treatment_effect(), test_calibration(), best_linear_projection(), and variable_importance().`,
    promptZh: `请使用 R（grf 包）为课题“[TOPIC]”的 RCT 数据编写诚实因果森林脚本：拟合 causal_forest（num.trees = 4000, honesty = TRUE），依次输出 ATE、omnibus test_calibration 检验、最佳线性投影与特征重要性。`,
  },
  {
    id: "rct-p5",
    stepVi: "5. Xử lý Không tuân thủ (ITT vs. 2SLS LATE)",
    stepEn: "5. Partial Compliance: ITT vs. 2SLS LATE",
    stepZh: "5. 不完全依从处理：ITT 与 2SLS LATE",
    promptVi: `Trong thí nghiệm thực địa (Field RCT) về đề tài [TOPIC], có ~25% nhóm xử lý không tuân thủ can thiệp. Hãy viết mã R (estimatr::iv_robust) và giải thích cách báo cáo song song Intent-to-Treat (ITT) và Local Average Treatment Effect (LATE/CACE dùng phân nhóm ngẫu nhiên Z làm biến công cụ cho mức tiếp nhận D).`,
    promptEn: `In a field RCT on [TOPIC] with ~25% non-compliance in the treatment arm, write R code (estimatr::iv_robust) and a concise reporting guide pairing Intent-to-Treat (ITT) with 2SLS LATE/CACE (using random assignment Z as an instrument for take-up D).`,
    promptZh: `针对课题“[TOPIC]”现场实验存在约 25% 不依从的情形，请编写 R（estimatr::iv_robust）代码并说明如何同步汇报意向性治疗效应（ITT）与以随机分组 Z 为工具变量的 2SLS LATE。`,
  },
  {
    id: "rct-p6",
    stepVi: "6. Mẫu Khai báo AI (OSF / COPE / Experimental)",
    stepEn: "6. COPE / OSF AI Disclosure for RCT Papers",
    stepZh: "6. 实验研究 AI 合规披露模板（COPE / OSF）",
    promptVi: `MẪU KHAI BÁO SỬ DỤNG AI CHO THỬ NGHIỆM RCT — Đề tài: [TOPIC]
"Thí nghiệm được đăng ký trước tại [OSF / AsPredicted #...] và toàn bộ 100% người tham gia (N = [...]) đều là người thật. Nhóm tác giả chỉ sử dụng [Tên mô hình AI, phiên bản, tháng/năm] để kiểm toán cân bằng độ dài/sắc thái kịch bản kích thích (và hỗ trợ viết script phân tích tái lập R estimatr/grf). Mọi kích thích thí nghiệm đều được kiểm định manipulation check và đính kèm nguyên văn tại Phụ lục."`,
    promptEn: `AI DISCLOSURE TEMPLATE FOR RCT STUDIES — Topic: [TOPIC]
"This experiment was pre-registered at [OSF / AsPredicted #...] and 100% of participants (N = [...]) were real human subjects. [Model Name, Version, Month/Year] was used strictly to audit stimuli word-count/tone parity and scaffold reproducible R (estimatr/grf) scripts. All stimuli passed manipulation checks and are reproduced verbatim in the Appendix."`,
    promptZh: `随机对照实验人工智能使用披露模板 — 课题：[TOPIC]
“本实验已在 [OSF / AsPredicted 编号] 完成事前预注册，全部受试者（N = [...]）100% 为真实人类。作者仅有限使用 [AI 模型名称、版本号、年月] 核查刺激材料字数与语调均衡度，并辅助编写可复现 R（estimatr/grf）脚本。全部实验刺激材料均通过操纵检验并附于附录。”`,
  },
];

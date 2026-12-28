/* ==========================================================================
 * 1. MODERN DID ESTIMATOR ROUTER & MULTI-LANGUAGE SYNTAX SCAFFOLDER
 * ========================================================================== */

export interface DidDesignInput {
  timing: "canonical-2x2" | "staggered" | "continuous-dose";
  hasNeverTreated: boolean;
  fewTreatedUnits: boolean;
  highDimCovariates: boolean;
  prePeriods: number;
}

export interface DidDesignOutput {
  estimator: string;
  twfeDanger: boolean;
  rationaleVi: string;
  rationaleEn: string;
  rationaleZh: string;
  controlGroupVi: string;
  controlGroupEn: string;
  controlGroupZh: string;
}

export function routeDidEstimator(inp: DidDesignInput): DidDesignOutput {
  if (inp.fewTreatedUnits && inp.prePeriods >= 5) {
    return {
      estimator: "Synthetic DID (Arkhangelsky et al., 2021 — SDID)",
      twfeDanger: inp.timing === "staggered",
      rationaleVi: `Có ít đơn vị xử lý nhưng đủ kỳ tiền can thiệp (${inp.prePeriods} kỳ): Synthetic DID (SDID) gán trọng số kép cho cả đơn vị và thời gian, vững hơn cả DID lẫn Synthetic Control thuần túy.`,
      rationaleEn: `Few treated units with ${inp.prePeriods} pre-periods: Synthetic DID (SDID) applies doubly-robust unit and time weights, outperforming standalone DID and SCM.`,
      rationaleZh: `处理单元较少但事前周期充足（${inp.prePeriods} 期）：推荐合成双重差分（SDID），兼具个体权重与时间权重双重稳健性。`,
      controlGroupVi: "Tập hợp đơn vị chưa bao giờ chịu tác động (Donor Pool) có trọng số tối ưu ω.",
      controlGroupEn: "Weighted donor pool of never-treated units with optimal unit weights ω.",
      controlGroupZh: "采用最优权重 ω 构建永未处理对照池（Donor Pool）。",
    };
  }

  if (inp.timing === "continuous-dose") {
    return {
      estimator: "Continuous-Treatment DID (Callaway, Goodman-Bacon & Sant'Anna, 2024)",
      twfeDanger: true,
      rationaleVi: "Can thiệp có cường độ liên tục (dose/intensity): TWFE tuyến tính truyền thống dễ chệch nặng do selection-into-dose — cần ước lượng theo Callaway, Goodman-Bacon & Sant'Anna (2024) và kiểm tra Strong Parallel Trends.",
      rationaleEn: "Continuous treatment intensity: standard linear TWFE is vulnerable to selection-into-dose bias—apply Callaway, Goodman-Bacon & Sant'Anna (2024) and verify Strong Parallel Trends.",
      rationaleZh: "连续强度处理：传统线性 TWFE 易受剂量选择偏误干扰，建议遵循 Callaway, Goodman-Bacon & Sant'Anna (2024) 框架并检验强平行趋势。",
      controlGroupVi: "Nhóm liều lượng = 0 (nếu có) kết hợp so sánh liều cao vs. liều thấp.",
      controlGroupEn: "Zero-dose comparison units (when available) plus dose-response gradient checks.",
      controlGroupZh: "零剂量对照组（如有）并辅以剂量反应梯度检验。",
    };
  }

  if (inp.timing === "staggered") {
    const est = inp.highDimCovariates
      ? "Callaway & Sant'Anna (DR / DoubleML DID) + Sun & Abraham"
      : "Callaway & Sant'Anna (2021) + Sun & Abraham (2021) + HonestDiD";
    return {
      estimator: est,
      twfeDanger: true,
      rationaleVi: `Chính sách triển khai lệch pha (Staggered Adoption): CẢNH BÁO TRỌNG SỐ ÂM TWFE! Bắt buộc dùng Callaway & Sant'Anna (2021) hoặc Sun & Abraham (2021), đối chiếu Goodman-Bacon và kiểm định độ nhạy HonestDiD.${inp.highDimCovariates ? " Kết hợp DoubleML / Doubly-Robust cho biến tiền xử lý cao chiều." : ""}`,
      rationaleEn: `Staggered rollout: TWFE NEGATIVE-WEIGHT WARNING! Use Callaway & Sant'Anna (2021) or Sun & Abraham (2021), report Goodman-Bacon weights, and run HonestDiD.${inp.highDimCovariates ? " Pair with DoubleML / Doubly-Robust adjustment for high-dimensional pre-treatment covariates." : ""}`,
      rationaleZh: `多期交错实施：传统 TWFE 存在负权重偏误！必须采用 Callaway & Sant'Anna (2021) 或 Sun & Abraham (2021)，并汇报 Goodman-Bacon 分解与 HonestDiD 敏感性边界。`,
      controlGroupVi: inp.hasNeverTreated
        ? "Chạy cả hai nhóm đối chứng: Never-Treated (chính) và Not-Yet-Treated (độ bền)."
        : "Không có nhóm Never-Treated → BẮT BUỘC dùng nhóm Not-Yet-Treated (cắt trước kỳ cuối cùng khi toàn bộ mẫu đã bị tác động).",
      controlGroupEn: inp.hasNeverTreated
        ? "Report both Never-Treated (baseline) and Not-Yet-Treated (robustness)."
        : "No never-treated units -> MUST use Not-Yet-Treated controls (dropping periods once all units are treated).",
      controlGroupZh: inp.hasNeverTreated
        ? "同时报告永未处理组（主回归）与尚未处理组（稳健性）。"
        : "无永未处理组时必须采用尚未处理组（Not-Yet-Treated）作为对照。",
    };
  }

  return {
    estimator: inp.highDimCovariates
      ? "Doubly-Robust / DoubleML Canonical DID (Sant'Anna & Zhao, 2020)"
      : "Canonical 2×2 / Multi-Period Event-Study DID + HonestDiD",
    twfeDanger: false,
    rationaleVi: `Chính sách áp dụng đồng loạt 1 thời điểm (Non-staggered): TWFE không bị lỗi trọng số âm lệch pha, nhưng vẫn bắt buộc vẽ Event-Study động (${inp.prePeriods} kỳ trước) và chạy HonestDiD.`,
    rationaleEn: `Simultaneous single-date rollout: TWFE is free of staggered negative weights, yet still requires full dynamic Event-Study leads (${inp.prePeriods} pre-periods) and HonestDiD sensitivity bounds.`,
    rationaleZh: `单一时点同步政策冲击：TWFE 不受交错负权重污染，但仍须呈现完整动态事件研究图与 HonestDiD 敏感性边界。`,
    controlGroupVi: "Nhóm đối chứng không chịu tác động (Untreated Control) + biến tiền xử lý cố định.",
    controlGroupEn: "Untreated comparison group conditioned strictly on pre-treatment covariates.",
    controlGroupZh: "未受政策影响的对照组，并严格控制事前固定协变量。",
  };
}

export function buildDidSyntax(params: {
  dv: string;
  idCol: string;
  timeCol: string;
  firstTreatCol: string;
  hasNeverTreated: boolean;
  lang: "r" | "stata" | "python";
}): string {
  const y = params.dv.trim().replace(/[^A-Za-z0-9_]/g, "") || "cost_of_capital";
  const id = params.idCol.trim().replace(/[^A-Za-z0-9_]/g, "") || "firm_id";
  const t = params.timeCol.trim().replace(/[^A-Za-z0-9_]/g, "") || "year";
  const g = params.firstTreatCol.trim().replace(/[^A-Za-z0-9_]/g, "") || "first_treat_year";
  const ctrl = params.hasNeverTreated ? "nevertreated" : "notyettreated";

  if (params.lang === "r") {
    return `# Complete Modern Staggered DID + HonestDiD Pipeline in R
library(did); library(fixest); library(HonestDiD)
df <- read.csv("panel_policy.csv")

# 1. Callaway & Sant'Anna (2021) Doubly-Robust ATT(g,t)
cs <- att_gt(yname = "${y}", tname = "${t}", idname = "${id}",
             gname = "${g}", xformla = ~ pre_size + pre_lev,
             data = df, control_group = "${ctrl}", est_method = "dr")
es <- aggte(cs, type = "dynamic")
summary(es); ggdid(es)

# 2. Sun & Abraham (2021) Event-Study Benchmark (fixest)
sa <- feols(${y} ~ sunab(${g}, ${t}) + pre_size + pre_lev | ${id} + ${t},
            cluster = ~${id}, data = df)
iplot(sa)

# 3. Rambachan & Roth (2023) HonestDiD Breakdown Sensitivity
betahat <- es$att.egt; sigma <- es$V_analytical
# Set numPrePeriods / numPostPeriods to match your dynamic event-study
# createSensitivityResults_relativeMagnitudes(betahat, sigma, numPrePeriods = 3, numPostPeriods = 4)`;
  }

  if (params.lang === "stata") {
    return `* Modern Staggered DID, Bacon Decomposition & Event-Study in Stata
import delimited "panel_policy.csv", clear
xtset ${id} ${t}

* 1. Goodman-Bacon Decomposition (verify negative weights)
bacondecomp ${y} treat_post, ddetail

* 2. Callaway & Sant'Anna (2021) Doubly-Robust Staggered DID
csdid ${y} pre_size pre_lev, ivar(${id}) time(${t}) gvar(${g}) ${params.hasNeverTreated ? "method(dripw)" : "notyet method(dripw)"}
estat simple
estat event
csdid_plot`;
  }

  return `# Python (pyfixest + DoubleML DID Prep)
import pandas as pd, pyfixest as pf

df = pd.read_csv("panel_policy.csv")
# Sun-Abraham style interaction-weighted event study in pyfixest
fit = pf.event_study(
    data=df, yname="${y}", idname="${id}", tname="${t}", gname="${g}",
    estimator="saturated", vcov={"CRV1": "${id}"}
)
fit.summary()`;
}

/* ==========================================================================
 * 2. LIVE DID & HONESTDID CREDIBILITY AUDITOR
 * ========================================================================== */

export interface DidAuditInput {
  preTrendJointP: number;
  honestMbarBreakdown: number;
  baconForbiddenWeightPct: number;
  placeboInTimeP: number;
  clustersCount: number;
  anticipationLead1P: number;
}

export const DEFAULT_DID_AUDIT: DidAuditInput = {
  preTrendJointP: 0.48,
  honestMbarBreakdown: 1.25,
  baconForbiddenWeightPct: 28,
  placeboInTimeP: 0.62,
  clustersCount: 48,
  anticipationLead1P: 0.39,
};

export interface DidAuditRow {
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

export function auditDidCredibility(d: DidAuditInput): DidAuditRow[] {
  return [
    {
      id: "pretrend",
      metric: "Pre-Trend Joint F-Test p",
      value: `p = ${d.preTrendJointP.toFixed(3)}`,
      status: d.preTrendJointP >= 0.1 ? "pass" : "fail",
      benchmark: "p ≥ 0.10 (nhưng PHẢI đi kèm HonestDiD M̄*)",
      noteVi: d.preTrendJointP >= 0.1 ? "Không bác bỏ xu hướng song song trước can thiệp; kết hợp kiểm định độ nhạy HonestDiD." : "CẢNH BÁO: Pre-trends khác 0 có ý nghĩa — cân nhắc Synthetic DID, điều kiện hóa biến tiền xử lý (DR-DID) hoặc kiểm tra anticipation.",
      noteEn: d.preTrendJointP >= 0.1 ? "Pre-trends indistinguishable from zero; pair with HonestDiD sensitivity." : "FAIL: Significant pre-trends—consider Synthetic DID, Doubly-Robust covariates, or anticipation shifts.",
      noteZh: d.preTrendJointP >= 0.1 ? "事前平行趋势联合检验未拒绝零假设，请搭配 HonestDiD 敏感性报告。" : "预警：事前趋势显著偏离零，建议采用合成 DID 或双重稳健协变量调整。",
      dictSlug: "parallel-trends-assumption-verification",
    },
    {
      id: "honestdid",
      metric: "HonestDiD Breakdown (M̄*)",
      value: `M̄* = ${d.honestMbarBreakdown.toFixed(2)}`,
      status: d.honestMbarBreakdown >= 1.0 ? "pass" : d.honestMbarBreakdown >= 0.5 ? "borderline" : "fail",
      benchmark: "M̄* ≥ 1.0 (vững ngay cả khi vi phạm sau = 100% dao động trước)",
      noteVi: d.honestMbarBreakdown >= 1.0 ? "Rất thuyết phục (M̄* ≥ 1.0): Kết quả vượt qua kiểm định độ nhạy Rambachan & Roth (2023)." : d.honestMbarBreakdown >= 0.5 ? "Độ bền trung bình (0.5 ≤ M̄* < 1.0): Trình bày rõ giới hạn trong Thảo luận." : "Mỏng manh (M̄* < 0.5): Hiệu ứng mất ý nghĩa ngay cả với vi phạm xu hướng song song nhỏ.",
      noteEn: d.honestMbarBreakdown >= 1.0 ? "Highly credible (M-bar* ≥ 1.0) under Rambachan & Roth (2023) bounds." : d.honestMbarBreakdown >= 0.5 ? "Moderate robustness (0.5 ≤ M-bar* < 1.0)—discuss transparently." : "Fragile (M-bar* < 0.5): significance collapses under minor trend deviations.",
      noteZh: d.honestMbarBreakdown >= 1.0 ? "稳健性极强（M̄* ≥ 1.0），通过 Rambachan & Roth (2023) 敏感性检验。" : d.honestMbarBreakdown >= 0.5 ? "中等稳健性，建议在稳健性章节透明讨论边界。" : "较为脆弱（M̄* < 0.5），轻微趋势偏离即可令结果不再显著。",
      dictSlug: "honestdid-parallel-trends-sensitivity",
    },
    {
      id: "bacon",
      metric: "Bacon Forbidden Weight (%)",
      value: `${d.baconForbiddenWeightPct}%`,
      status: d.baconForbiddenWeightPct <= 5 ? "pass" : "borderline",
      benchmark: "Nếu > 5% trọng số 'Already-Treated' → BẮT BUỘC bỏ TWFE",
      noteVi: d.baconForbiddenWeightPct <= 5 ? "Tỷ trọng so sánh cấm rất nhỏ; TWFE và CS-DID sẽ gần nhau." : `Có tới ${d.baconForbiddenWeightPct}% trọng số so sánh cấm (Already-Treated vs. Newly-Treated) → BẮT BUỘC dùng Callaway-Sant'Anna / Sun-Abraham làm ước lượng chính!`,
      noteEn: d.baconForbiddenWeightPct <= 5 ? "Negligible forbidden comparison weight." : `${d.baconForbiddenWeightPct}% forbidden comparison weight -> MUST use Callaway-Sant'Anna or Sun-Abraham as main estimator!`,
      noteZh: d.baconForbiddenWeightPct <= 5 ? "禁忌对照组权重极低。" : `禁忌权重高达 ${d.baconForbiddenWeightPct}%，主回归必须弃用 TWFE 并改用 Callaway-Sant'Anna / Sun-Abraham！`,
      dictSlug: "goodman-bacon-decomposition",
    },
    {
      id: "placebo",
      metric: "In-Time Placebo (Fake Shock) p",
      value: `p = ${d.placeboInTimeP.toFixed(3)}`,
      status: d.placeboInTimeP >= 0.1 ? "pass" : "fail",
      benchmark: "p ≥ 0.10 (không có hiệu ứng giả khi lùi năm chính sách)",
      noteVi: d.placeboInTimeP >= 0.1 ? "Đạt kiểm định giả dược thời gian." : "KHÔNG ĐẠT: Xuất hiện hiệu ứng giả trước chính sách — rà soát sự kiện nhiễu đồng thời.",
      noteEn: d.placeboInTimeP >= 0.1 ? "Passes in-time placebo falsification." : "FAIL: Spurious pre-policy effect detected—check confounding concurrent shocks.",
      noteZh: d.placeboInTimeP >= 0.1 ? "通过时间安慰剂证伪检验。" : "不达标：政策前出现虚假效应，须排查同期混淆事件。",
      dictSlug: "difference-in-differences",
    },
    {
      id: "clusters",
      metric: "Policy-Level Clusters (G)",
      value: `G = ${d.clustersCount} clusters`,
      status: d.clustersCount >= 40 ? "pass" : d.clustersCount >= 20 ? "borderline" : "fail",
      benchmark: "≥ 40 cụm ở cấp ban hành chính sách (nếu < 30 dùng Wild Cluster Bootstrap)",
      noteVi: d.clustersCount >= 40 ? "Đủ số cụm cho sai số chuẩn cluster tiệm cận chuẩn." : "Số cụm ít (< 40): BẮT BUỘC dùng Wild Cluster Bootstrap (`fwildclusterboot` / `boottest`) hoặc Randomization Inference.",
      noteEn: d.clustersCount >= 40 ? "Adequate cluster count for asymptotic cluster-robust SEs." : "Few clusters (< 40): MUST use Wild Cluster Bootstrap (`fwildclusterboot`/`boottest`) or Randomization Inference.",
      noteZh: d.clustersCount >= 40 ? "政策层级群组数充足，满足渐近聚类标准误要求。" : "群组数偏少（< 40）：必须使用 Wild Cluster Bootstrap 或随机化推断。",
      dictSlug: "cluster-robust-standard-errors",
    },
  ];
}

/* ==========================================================================
 * 3. AI GOVERNANCE FOR DID & 6-STAGE AI PROMPT KIT
 * ========================================================================== */

export const DID_AI_GOVERNANCE = [
  {
    zone: "green" as const,
    taskVi: "Sinh script `did`/`fixest::sunab`/`HonestDiD`/`synthdid`, phân rã Goodman-Bacon & 500 Permutation Placebos",
    taskEn: "Scripting `did`/`fixest::sunab`/`HonestDiD`/`synthdid`, Bacon decomposition & 500 permutation placebos",
    taskZh: "编写 did / sunab / HonestDiD / synthdid 脚本、Bacon 分解与 500 次置换安慰剂",
    ruleVi: "Khuyến khích tối đa — giúp đáp ứng trọn vẹn chuẩn phản biện kinh tế lượng DID hiện đại.",
    ruleEn: "Strongly encouraged—streamlines full compliance with modern Q1 DID standards.",
    ruleZh: "强烈推荐——一站式落实顶刊最新交错 DID 稳健性套件。",
  },
  {
    zone: "yellow" as const,
    taskVi: "Ứng dụng DoubleML DID (Random Forest/XGBoost) cho biến tiền xử lý cao chiều & trích xuất ngày chính sách bằng LLM",
    taskEn: "DoubleML DID for high-dimensional pre-treatment covariates & LLM policy-date extraction",
    taskZh: "应用 DoubleML DID 控制高维事前特征，或用 LLM 梳理各地区政策落地年份",
    ruleVi: "Bắt buộc kiểm tra thủ công 100% mốc thời gian chính sách từ văn bản pháp luật gốc và chỉ đưa biến tiền xử lý vào DoubleML.",
    ruleEn: "Verify 100% of policy rollout dates against primary legal texts and feed strictly pre-treatment covariates into DoubleML.",
    ruleZh: "所有政策落地年份必须 100% 核对原始法规文件，DoubleML 仅纳入严格事前变量。",
  },
  {
    zone: "red" as const,
    taskVi: "Dùng AI tự chọn tập biến kiểm soát hậu can thiệp hoặc cắt bỏ các năm pre-trend bị lệch để 'làm đẹp' biểu đồ Event-Study",
    taskEn: "Dropping inconvenient pre-trend periods or adding post-treatment covariates to force flat pre-trends",
    taskZh: "为“美化”事件研究图而刻意截断事前偏离年份，或纳入受政策影响的时变控制变量",
    ruleVi: "CẤM TUYỆT ĐỐI — hành vi thao túng định danh nhân quả; nếu pre-trend không phẳng, phải dùng HonestDiD hoặc Synthetic DID minh bạch.",
    ruleEn: "STRICTLY PROHIBITED—manipulates identification; when pre-trends are imperfect, transparently use HonestDiD or Synthetic DID.",
    ruleZh: "严禁使用——属于操纵因果识别；若平行趋势不完美，须透明报告 HonestDiD 或改用合成 DID。",
  },
];

export const DID_AI_PROMPT_KIT = [
  {
    id: "did-p1",
    stepVi: "1. Bộ 4 Ước lượng Staggered DID (R / Stata)",
    stepEn: "1. 4-Estimator Staggered DID Comparison",
    stepZh: "1. 四大交错 DID 估计量对比脚本",
    promptVi: `Viết script R tái lập cho đề tài [TOPIC] so sánh song song 4 ước lượng DID trên cùng 1 bảng tổng hợp và 1 biểu đồ Event-Study chung: (1) TWFE đối chiếu, (2) Callaway & Sant'Anna (did::att_gt, dr), (3) Sun & Abraham (fixest::sunab), và (4) Borusyak et al. (didimputation). Cluster sai số chuẩn ở cấp ban hành chính sách.`,
    promptEn: `Write a reproducible R script for [TOPIC] benchmarking 4 DID estimators in one table and one overlaid Event-Study figure: (1) baseline TWFE, (2) Callaway & Sant'Anna (did::att_gt, dr), (3) Sun & Abraham (fixest::sunab), and (4) Borusyak et al. (didimputation), clustered at the policy level.`,
    promptZh: `请为课题“[TOPIC]”编写可复现 R 脚本，在同一对比表与叠加事件研究图中并列输出 4 种估计量：（1）TWFE 基准；（2）Callaway & Sant'Anna；（3）Sun & Abraham；（4）Borusyak 等插补法，并在政策层级聚类标准误。`,
  },
  {
    id: "did-p2",
    stepVi: "2. Script HonestDiD tính Ngưỡng vỡ M̄*",
    stepEn: "2. HonestDiD Breakdown Value (M-bar*) Script",
    stepZh: "2. HonestDiD 平行趋势崩塌阈值脚本",
    promptVi: `Viết script R kết nối đầu ra của fixest::sunab hoặc did::aggte sang gói HonestDiD (Rambachan & Roth, 2023) cho đề tài [TOPIC], chạy lưới Mbar = seq(0, 2, by = 0.25), vẽ sensitivity plot và viết 1 đoạn diễn giải chuẩn tạp chí Q1 cho giá trị breakdown M̄*.`,
    promptEn: `Write R code piping fixest::sunab or did::aggte outputs into HonestDiD (Rambachan & Roth, 2023) for [TOPIC] across Mbar = seq(0, 2, by = 0.25), plotting sensitivity bounds and drafting a Q1 interpretation of the breakdown value M-bar*.`,
    promptZh: `请编写 R 脚本将 fixest::sunab 或 did::aggte 输出接入 HonestDiD（Rambachan & Roth, 2023），在 Mbar = 0..2 网格上绘制敏感性区间图并起草 Q1 级崩塌值 M̄* 解读段落。`,
  },
  {
    id: "did-p3",
    stepVi: "3. Synthetic DID (SDID — Arkhangelsky 2021)",
    stepEn: "3. Synthetic DID (SDID) Robustness Script",
    stepZh: "3. 合成双重差分（SDID）稳健性脚本",
    promptVi: `Viết script R (gói synthdid) hoặc Stata (sdid) cho đề tài [TOPIC] ước lượng Synthetic Difference-in-Differences (SDID), so sánh với DID và Synthetic Control thuần túy, tính sai số chuẩn placebo/bootstrap và vẽ biểu đồ trọng số đơn vị ω + trọng số thời gian λ.`,
    promptEn: `Write R (synthdid) or Stata (sdid) code for [TOPIC] estimating Synthetic DID (SDID), benchmarking against standard DID and SCM, computing placebo/bootstrap SEs, and plotting unit (ω) and time (λ) weights.`,
    promptZh: `请针对课题“[TOPIC]”编写 R（synthdid）或 Stata（sdid）合成双重差分脚本，对比普通 DID 与 SCM，计算安慰剂/自助标准误并绘制个体与时间权重图。`,
  },
  {
    id: "did-p4",
    stepVi: "4. DoubleML DID (Biến tiền xử lý cao chiều)",
    stepEn: "4. DoubleML DID (High-Dimensional Covariates)",
    stepZh: "4. DoubleML DID（高维事前协变量）",
    promptVi: `Viết script Python (gói doubleml — DoubleMLDID / DoubleMLDIDCS) cho đề tài [TOPIC] sử dụng Random Forest & XGBoost với 5-fold cross-fitting trên tập biến tiền xử lý cố định (pre-treatment covariates) nhằm tăng tính thuyết phục cho giả định xu hướng song song có điều kiện.`,
    promptEn: `Write Python code (doubleml: DoubleMLDID) for [TOPIC] using 5-fold cross-fitted Random Forest and XGBoost learners on strictly pre-treatment covariates to strengthen conditional parallel trends.`,
    promptZh: `请使用 Python（doubleml 的 DoubleMLDID）为课题“[TOPIC]”编写 5 折交叉拟合脚本，结合随机森林与 XGBoost 在严格事前高维特征下增强条件平行趋势假设。`,
  },
  {
    id: "did-p5",
    stepVi: "5. 500 Permutation In-Space & In-Time Placebos",
    stepEn: "5. 500 In-Space Permutation & In-Time Placebos",
    stepZh: "5. 500 次空间置换与时间安慰剂检验",
    promptVi: `Viết script R/Stata chạy 500 lần Permutation In-Space Placebo (gán ngẫu nhiên nhóm xử lý giả) cho đề tài [TOPIC], vẽ biểu đồ mật độ phân phối 500 hệ số giả so với đường dọc hệ số thật (kèm empirical p-value) và chạy thêm In-Time Placebo lùi chính sách 3 năm.`,
    promptEn: `Write R/Stata code running 500 in-space permutation placebos (random fake treatment assignment) for [TOPIC], plotting the placebo coefficient density against the true ATT line with empirical p-value, plus an in-time t−3 fake-policy check.`,
    promptZh: `请编写 R/Stata 脚本针对课题“[TOPIC]”运行 500 次空间置换安慰剂（随机虚构处理组），绘制 500 个虚构系数核密度图并与真实 ATT 竖线对比，附带政策前移 3 年的时间安慰剂检验。`,
  },
  {
    id: "did-p6",
    stepVi: "6. Mẫu Khai báo AI (COPE / Econometrics)",
    stepEn: "6. COPE AI Disclosure for DID Papers",
    stepZh: "6. DID 因果研究 AI 合规披露模板",
    promptVi: `MẪU KHAI BÁO SỬ DỤNG AI CHO NGHIÊN CỨU DID — Đề tài: [TOPIC]
"Toàn bộ dữ liệu bảng và mốc thời gian chính sách đều được đối chiếu trực tiếp từ văn bản pháp luật và cơ sở dữ liệu gốc. Các ước lượng Staggered DID (Callaway-Sant'Anna, Sun-Abraham, Synthetic DID) và kiểm định độ nhạy HonestDiD được chạy trực tiếp bằng [R / Stata phiên bản ...]. Nhóm tác giả chỉ sử dụng [Tên mô hình AI, phiên bản, tháng/năm] để hỗ trợ viết khung mã lệnh tái lập cho chuỗi kiểm định độ bền và vòng lặp giả dược; mọi hệ số và lập luận định danh nhân quả đều do nhóm tác giả thẩm định hoàn toàn."`,
    promptEn: `AI DISCLOSURE TEMPLATE FOR DID STUDIES — Topic: [TOPIC]
"All panel records and policy rollout dates were verified directly against primary legal and archival sources. Staggered DID estimators (Callaway-Sant'Anna, Sun-Abraham, Synthetic DID) and HonestDiD bounds were executed directly in [R / Stata v...]. [Model Name, Version, Month/Year] was used strictly to scaffold reproducible robustness and placebo-permutation scripts; all identification assumptions and reported estimates were independently verified by the authors."`,
    promptZh: `双重差分研究人工智能使用披露模板 — 课题：[TOPIC]
“本研究全部面板数据与政策实施时间均直接核对原始法规与权威档案库，交错 DID 估计量（Callaway-Sant'Anna、Sun-Abraham、Synthetic DID）与 HonestDiD 敏感性检验均在 [R / Stata 版本] 中直接运行。作者仅有限使用 [AI 模型名称、版本号、年月] 辅助编写稳健性与安慰剂置换脚本，全部因果识别论证与估计结果均经作者独立核验。”`,
  },
];

/* ==========================================================================
 * 1. PANEL GEOMETRY ROUTER (N vs. T) & MULTI-LANGUAGE SYNTAX SCAFFOLDER
 * ========================================================================== */

export interface PanelGeometryInput {
  entitiesN: number;
  periodsT: number;
  isDynamic: boolean; // lagged Y_{t-1}
  hasCrossSectionalDep: boolean; // Pesaran CD p < 0.05
  mixedStationarity: boolean; // I(0) and I(1)
}

export interface PanelGeometryOutput {
  estimator: string;
  nickellWarning: boolean;
  rationaleVi: string;
  rationaleEn: string;
  rationaleZh: string;
  seSpecVi: string;
  seSpecEn: string;
  seSpecZh: string;
}

export function routePanelEstimator(inp: PanelGeometryInput): PanelGeometryOutput {
  const N = Math.max(1, inp.entitiesN);
  const T = Math.max(2, inp.periodsT);
  const nickellWarning = N > 1 && T < 18 && inp.isDynamic;

  if (N === 1) {
    const est = inp.mixedStationarity ? "ARDL Bounds Test (Pesaran et al., 2001)" : "VAR / VECM & Granger Causality";
    return {
      estimator: est,
      nickellWarning: false,
      rationaleVi: `Chuỗi thời gian đơn lẻ (N = 1, T = ${T}): Kiểm định nghiệm đơn vị ADF/PP/KPSS trước. ${inp.mixedStationarity ? "Hỗn hợp I(0)/I(1) → dùng ARDL Bounds Test." : "Cùng bậc tích hợp → dùng VAR (nếu I(0)) hoặc VECM (nếu I(1) có đồng liên kết)."}`,
      rationaleEn: `Pure time series (N = 1, T = ${T}): Run ADF/PP/KPSS unit-root checks first. ${inp.mixedStationarity ? "Mixed I(0)/I(1) -> ARDL Bounds Testing." : "Uniform order -> VAR (I(0)) or VECM (cointegrated I(1))."}`,
      rationaleZh: `单一时间序列（N = 1, T = ${T}）：先执行 ADF/PP/KPSS 单位根检验。${inp.mixedStationarity ? "混合 I(0)/I(1) 选用 ARDL 边限协整检验。" : "同阶平稳或协整采用 VAR / VECM。"}`,
      seSpecVi: "Dùng Newey-West HAC standard errors để chống tự tương quan và phương sai thay đổi.",
      seSpecEn: "Use Newey-West HAC standard errors for autocorrelation and heteroskedasticity.",
      seSpecZh: "采用 Newey-West HAC 稳健标准误处理自相关与异方差。",
    };
  }

  if (T >= 20 && N <= 50) {
    const est = inp.hasCrossSectionalDep ? "CS-ARDL / Common Correlated Effects (CCEMG)" : "Panel ARDL (PMG / MG)";
    return {
      estimator: est,
      nickellWarning: false,
      rationaleVi: `Bảng vĩ mô T dài (N = ${N}, T = ${T}): Bắt buộc kiểm định nghiệm đơn vị thế hệ 2 (Pesaran CIPS) và đồng liên kết Westerlund. ${inp.hasCrossSectionalDep ? "Có phụ thuộc chéo mạnh → dùng CS-ARDL / CCEMG." : "Dùng Panel ARDL (PMG/MG) tách tác động ngắn hạn và dài hạn."}`,
      rationaleEn: `Macro long-T panel (N = ${N}, T = ${T}): Run 2nd-generation Pesaran CIPS unit-root and Westerlund cointegration tests. ${inp.hasCrossSectionalDep ? "Cross-sectional dependence present -> CS-ARDL / CCEMG." : "Use Panel ARDL (PMG/MG) to separate short- and long-run dynamics."}`,
      rationaleZh: `宏观长时序面板（N = ${N}, T = ${T}）：须执行二阶单位根（Pesaran CIPS）与 Westerlund 协整检验，采用 ${est} 区分长短期动态。`,
      seSpecVi: "Driscoll-Kraay SE hoặc ước lượng nhân tố chung CCEMG/CS-ARDL.",
      seSpecEn: "Driscoll-Kraay SEs or common-factor CCEMG/CS-ARDL estimation.",
      seSpecZh: "采用 Driscoll-Kraay 标准误或共同因子 CS-ARDL 估计。",
    };
  }

  if (inp.isDynamic) {
    return {
      estimator: "Two-Step System GMM (Collapsed Instruments)",
      nickellWarning: true,
      rationaleVi: `Bảng vi mô động (N = ${N} lớn, T = ${T} ngắn, có biến trễ L.Y): Nếu chạy Fixed Effects thường sẽ dính Thiên lệch Nickell O(1/T)! Dùng Two-Step System GMM với ma trận công cụ thu gọn (collapse) và kiểm tra cận kẹp Bond (2002).`,
      rationaleEn: `Short-T dynamic micro-panel (N = ${N}, T = ${T}, lagged L.Y): Standard Fixed Effects suffers from Nickell bias O(1/T)! Use Two-Step System GMM with collapsed instruments and Bond (2002) bracket verification.`,
      rationaleZh: `短 T 动态微观面板（N = ${N}, T = ${T}，含滞后因变量）：普通固定效应存在 Nickell 偏误！须改用折叠工具变量的两步 System GMM，并核对 Bond (2002) 区间。`,
      seSpecVi: "Windmeijer (2005) finite-sample corrected robust SEs (`twostep robust` trong xtabond2).",
      seSpecEn: "Windmeijer (2005) finite-sample corrected robust SEs (`twostep robust` in xtabond2).",
      seSpecZh: "采用 Windmeijer (2005) 有限样本校正稳健标准误（xtabond2 twostep robust）。",
    };
  }

  return {
    estimator: inp.hasCrossSectionalDep
      ? "Two-Way Fixed Effects + Driscoll-Kraay SE"
      : "Two-Way Fixed Effects + Two-Way Clustered SE",
    nickellWarning: false,
    rationaleVi: `Bảng vi mô tĩnh (N = ${N}, T = ${T}): Dùng Two-Way Fixed Effects (kiểm soát cố định cá thể + năm) sau kiểm định Hausman. ${inp.hasCrossSectionalDep ? "Do có phụ thuộc chéo (Pesaran CD p < 0.05), dùng Driscoll-Kraay SE." : "Dùng sai số chuẩn cụm 2 chiều (firm + year)."}`,
    rationaleEn: `Static micro-panel (N = ${N}, T = ${T}): Estimate Two-Way Fixed Effects (entity + year FE) following Hausman checks. ${inp.hasCrossSectionalDep ? "Apply Driscoll-Kraay SEs for cross-sectional dependence." : "Apply two-way clustered SEs (entity + year)."}`,
    rationaleZh: `静态微观面板（N = ${N}, T = ${T}）：经 Hausman 检验后采用双向固定效应（个体 + 年份），并配合${inp.hasCrossSectionalDep ? "Driscoll-Kraay 标准误" : "双向聚类稳健标准误"}。`,
    seSpecVi: inp.hasCrossSectionalDep
      ? "Driscoll-Kraay SE (`xtscc` trong Stata hoặc `vcov = 'DK'` trong R fixest)."
      : "Two-Way Clustered SE theo cá thể và thời gian (`cluster = ~firm_id + year`).",
    seSpecEn: inp.hasCrossSectionalDep
      ? "Driscoll-Kraay SEs (`xtscc` in Stata or `vcov = 'DK'` in R fixest)."
      : "Two-way clustered SEs by entity and time (`cluster = ~firm_id + year`).",
    seSpecZh: inp.hasCrossSectionalDep
      ? "Driscoll-Kraay 标准误（Stata xtscc 或 R fixest vcov = 'DK'）。"
      : "按个体与年份双向聚类标准误（cluster = ~firm_id + year）。",
  };
}

export function buildPanelTsSyntax(params: {
  dv: string;
  x1: string;
  idCol: string;
  timeCol: string;
  isDynamic: boolean;
  hasCd: boolean;
  lang: "stata" | "r" | "python";
}): string {
  const y = params.dv.trim().replace(/[^A-Za-z0-9_]/g, "") || "roa";
  const x = params.x1.trim().replace(/[^A-Za-z0-9_]/g, "") || "esg_score";
  const id = params.idCol.trim().replace(/[^A-Za-z0-9_]/g, "") || "firm_id";
  const t = params.timeCol.trim().replace(/[^A-Za-z0-9_]/g, "") || "year";

  if (params.lang === "stata") {
    if (params.isDynamic) {
      return `* Two-Step System GMM with Collapsed Instruments & Bond (2002) Bracket (Stata)
import delimited "panel_data.csv", clear
xtset ${id} ${t}
winsor2 ${y} ${x} size lev, cuts(1 99) replace

* 1. Bond (2002) Bracket Bounds (FE lower bound vs. OLS upper bound)
reg ${y} L.${y} ${x} size lev i.${t}, vce(cluster ${id})
reghdfe ${y} L.${y} ${x} size lev, absorb(${id} ${t}) vce(cluster ${id})

* 2. Two-Step System GMM (Windmeijer robust SE, collapsed to prevent instrument proliferation)
xtabond2 ${y} L.${y} ${x} size lev i.${t}, ///
  gmm(L.${y} ${x}, lag(2 4) collapse) ///
  iv(size lev i.${t}) twostep robust small`;
    }
    return `* Two-Way Fixed Effects with ${params.hasCd ? "Driscoll-Kraay" : "Two-Way Clustered"} SE (Stata)
import delimited "panel_data.csv", clear
xtset ${id} ${t}
winsor2 ${y} ${x} size lev, cuts(1 99) replace

${
  params.hasCd
    ? `xtscc ${y} ${x} size lev i.${t}, fe lag(2) // Driscoll-Kraay SE for Cross-Sectional Dependence`
    : `reghdfe ${y} ${x} size lev, absorb(${id} ${t}) vce(cluster ${id} ${t})`
}
xtcd2 ${y} ${x} // Pesaran CD check`;
  }

  if (params.lang === "r") {
    return `# Two-Way Fixed Effects & ${params.hasCd ? "Driscoll-Kraay" : "Two-Way Clustered"} SE in R (fixest)
library(fixest); library(DescTools)
df <- read.csv("panel_data.csv")
df$${y}_w <- Winsorize(df$${y}, probs = c(0.01, 0.99), na.rm = TRUE)

m_fe <- feols(${y}_w ~ ${x} + size + lev | ${id} + ${t},
              data = df,
              ${params.hasCd ? `vcov = "DK", panel.id = ~${id} + ${t}` : `cluster = ~${id} + ${t}`})
etable(m_fe, se.below = TRUE)`;
  }

  return `# Chronological Expanding-Window Out-of-Sample Benchmark (Zero Look-Ahead Leakage)
import pandas as pd, numpy as np
from sklearn.ensemble import GradientBoostingRegressor
from sklearn.metrics import mean_squared_error

df = pd.read_csv("panel_data.csv").sort_values(["${t}", "${id}"])
years = sorted(df["${t}"].unique())
preds, actuals = [], []

# Expanding window: train strictly on past years < yr, predict yr
for yr in years[5:]:
    train = df[df["${t}"] < yr]
    test = df[df["${t}"] == yr]
    X_tr, y_tr = train[["${x}", "size", "lev"]], train["${y}"]
    X_te, y_te = test[["${x}", "size", "lev"]], test["${y}"]
    mod = GradientBoostingRegressor(max_depth=3, random_state=42).fit(X_tr, y_tr)
    preds.extend(mod.predict(X_te))
    actuals.extend(y_te)

print("Chronological OOS RMSE:", round(np.sqrt(mean_squared_error(actuals, preds)), 4))`;
}

/* ==========================================================================
 * 2. LIVE SYSTEM GMM & PANEL DIAGNOSTICS AUDITOR
 * ========================================================================== */

export interface GmmPanelDiagInput {
  ar1P: number;
  ar2P: number;
  hansenP: number;
  instrumentsJ: number;
  groupsN: number;
  feLagBeta: number;
  gmmLagBeta: number;
  olsLagBeta: number;
  pesaranCdP: number;
}

export const DEFAULT_GMM_DIAG: GmmPanelDiagInput = {
  ar1P: 0.008,
  ar2P: 0.34,
  hansenP: 0.28,
  instrumentsJ: 24,
  groupsN: 120,
  feLagBeta: 0.38,
  gmmLagBeta: 0.54,
  olsLagBeta: 0.67,
  pesaranCdP: 0.012,
};

export interface PanelAuditRow {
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

export function auditPanelGmm(d: GmmPanelDiagInput): PanelAuditRow[] {
  const inBondBracket = d.gmmLagBeta >= d.feLagBeta && d.gmmLagBeta <= d.olsLagBeta;
  return [
    {
      id: "ar1",
      metric: "Arellano-Bond AR(1) p",
      value: d.ar1P.toFixed(3),
      status: d.ar1P < 0.05 ? "pass" : "borderline",
      benchmark: "p < 0.05 (kỳ vọng có tự tương quan bậc 1 ở sai phân)",
      noteVi: d.ar1P < 0.05 ? "Đạt chuẩn: tồn tại tự tương quan bậc 1 ở phương trình sai phân." : "Cảnh báo: AR(1) p ≥ 0.05 — kiểm tra lại độ trễ biến phụ thuộc.",
      noteEn: d.ar1P < 0.05 ? "Expected first-order differenced autocorrelation confirmed." : "Warning: AR(1) p ≥ 0.05—review dynamic lag structure.",
      noteZh: d.ar1P < 0.05 ? "达标：差分方程存在预期的一阶自相关。" : "预警：AR(1) p ≥ 0.05，请复核滞后阶设定。",
      dictSlug: "arellano-bond-test-for-autocorrelation",
    },
    {
      id: "ar2",
      metric: "Arellano-Bond AR(2) p",
      value: d.ar2P.toFixed(3),
      status: d.ar2P > 0.1 ? "pass" : d.ar2P > 0.05 ? "borderline" : "fail",
      benchmark: "p > 0.05 (lý tưởng > 0.10: không tự tương quan bậc 2)",
      noteVi: d.ar2P > 0.1 ? "Đạt chuẩn: sai số gốc không tự tương quan, biến trễ bậc 2 hợp lệ." : "KHÔNG ĐẠT: AR(2) có ý nghĩa — phải lùi biến công cụ sang lag(3 .) trở đi!",
      noteEn: d.ar2P > 0.1 ? "No second-order serial correlation; lag-2 instruments are valid." : "FAIL: Significant AR(2) invalidates lag-2 instruments—start instruments at lag(3 .).",
      noteZh: d.ar2P > 0.1 ? "达标：无二阶自相关，滞后二期工具变量有效。" : "不达标：存在二阶自相关，工具变量须推迟至 lag(3 .) 以上！",
      dictSlug: "arellano-bond-test-for-autocorrelation",
    },
    {
      id: "hansen",
      metric: "Hansen J Overid p",
      value: d.hansenP.toFixed(3),
      status: d.hansenP >= 0.1 && d.hansenP <= 0.9 ? "pass" : d.hansenP > 0.9 ? "fail" : "fail",
      benchmark: "0.10 ≤ p ≤ 0.90 (p > 0.90–1.00 cảnh báo quá nhiều công cụ!)",
      noteVi:
        d.hansenP >= 0.1 && d.hansenP <= 0.9
          ? "Đạt vùng vàng Roodman (2009): biến công cụ ngoại sinh và không bị lạm phát."
          : d.hansenP > 0.9
            ? "CẢNH BÁO ĐỎ: Hansen J > 0.90 là dấu hiệu kinh điển của lạm phát biến công cụ — BẮT BUỘC dùng `collapse`!"
            : "KHÔNG ĐẠT: p < 0.10 bác bỏ tính ngoại sinh của tập biến công cụ.",
      noteEn:
        d.hansenP >= 0.1 && d.hansenP <= 0.9
          ? "Inside Roodman's (2009) golden zone: valid exogeneity without proliferation."
          : d.hansenP > 0.9
            ? "RED FLAG: Hansen J > 0.90 signals instrument proliferation—apply `collapse` immediately!"
            : "FAIL: p < 0.10 rejects instrument exogeneity.",
      noteZh:
        d.hansenP >= 0.1 && d.hansenP <= 0.9
          ? "处于 Roodman (2009) 黄金区间：工具变量外生且未过度膨胀。"
          : d.hansenP > 0.9
            ? "红灯预警：Hansen J > 0.90 属典型工具变量过多失真，必须开启 collapse！"
            : "不达标：p < 0.10 拒绝工具变量外生性假设。",
      dictSlug: "hansen-j-test",
    },
    {
      id: "instr",
      metric: "Instruments vs. Groups",
      value: `${d.instrumentsJ} instr. / ${d.groupsN} groups`,
      status: d.instrumentsJ <= d.groupsN * 0.6 ? "pass" : d.instrumentsJ <= d.groupsN ? "borderline" : "fail",
      benchmark: "Số công cụ j ≤ Số nhóm N (lý tưởng j < 0.5·N)",
      noteVi: d.instrumentsJ <= d.groupsN ? "Số biến công cụ nằm trong giới hạn an toàn (< số nhóm N)." : "KHÔNG ĐẠT: Số công cụ vượt quá số nhóm N gây suy biến ma trận trọng số!",
      noteEn: d.instrumentsJ <= d.groupsN ? "Instrument count safely below number of groups N." : "FAIL: Instrument count exceeds groups N—collapse instrument matrix!",
      noteZh: d.instrumentsJ <= d.groupsN ? "工具变量数量低于个体数 N，处于安全区间。" : "不达标：工具变量数超过个体数 N，请立即缩减滞后阶并折叠矩阵。",
      dictSlug: "blundell-bond-system-gmm",
    },
    {
      id: "bond",
      metric: "Bond (2002) Bracket",
      value: `FE ${d.feLagBeta} ≤ GMM ${d.gmmLagBeta} ≤ OLS ${d.olsLagBeta}`,
      status: inBondBracket ? "pass" : "fail",
      benchmark: "β_FE (cận dưới) ≤ β_GMM ≤ β_OLS (cận trên)",
      noteVi: inBondBracket ? "Đạt chuẩn Bond (2002): Hệ số L.Y của System GMM nằm đúng giữa FE và OLS." : "CẢNH BÁO: β_GMM nằm ngoài khoảng [FE, OLS] — kiểm tra lại biến công cụ yếu hoặc sai đặc tả.",
      noteEn: inBondBracket ? "Passes Bond (2002): System GMM lagged coefficient sits properly between FE and OLS." : "WARNING: GMM estimate falls outside [FE, OLS]—audit weak instruments or specification.",
      noteZh: inBondBracket ? "通过 Bond (2002) 区间检验：System GMM 系数合理落于 FE 与 OLS 之间。" : "预警：GMM 系数超出 [FE, OLS] 区间，请排查弱工具变量或模型设定。",
      dictSlug: "nickell-bias-dynamic-panel",
    },
    {
      id: "cd",
      metric: "Pesaran CD Test p",
      value: d.pesaranCdP.toFixed(3),
      status: d.pesaranCdP >= 0.05 ? "pass" : "borderline",
      benchmark: "Nếu p < 0.05 → Dùng Driscoll-Kraay SE & Nghiệm đơn vị CIPS",
      noteVi: d.pesaranCdP >= 0.05 ? "Không phát hiện phụ thuộc chéo mạnh giữa các cá thể." : "Có phụ thuộc chéo (p < 0.05): Nên dùng Driscoll-Kraay SE hoặc Year FE + Two-Way Cluster.",
      noteEn: d.pesaranCdP >= 0.05 ? "No strong cross-sectional dependence detected." : "Cross-sectional dependence present (p < 0.05): apply Driscoll-Kraay SEs or Year FE + Two-Way Clustering.",
      noteZh: d.pesaranCdP >= 0.05 ? "未检测到显著截面相关性。" : "存在显著截面相关性（p < 0.05）：请采用 Driscoll-Kraay 标准误或年份固定效应 + 双向聚类。",
      dictSlug: "pesaran-cross-sectional-dependence-test-cd-test",
    },
  ];
}

/* ==========================================================================
 * 3. AI GOVERNANCE FOR PANEL & TIME-SERIES
 * ========================================================================== */

export const PANEL_AI_GOVERNANCE = [
  {
    zone: "green" as const,
    taskVi: "Tự động hóa ghép bảng đa nguồn, Winsorize, xuất bảng `etable`/`esttab` & Expanding-Window ML benchmark",
    taskEn: "Reproducible panel merging, winsorizing, `etable`/`esttab` exports & Expanding-Window ML forecasting",
    taskZh: "自动化多源面板合并、缩尾、自动制表与扩展窗口机器学习样本外预测对比",
    ruleVi: "Khuyến khích mạnh — giảm lỗi lệch mã doanh nghiệp/năm và cung cấp bằng chứng dự báo ngoài mẫu chặt chẽ.",
    ruleEn: "Strongly encouraged—prevents merge bugs and delivers leak-free out-of-sample forecast validation.",
    ruleZh: "强烈推荐——杜绝合并错位并建立无泄漏的样本外预测基准。",
  },
  {
    zone: "yellow" as const,
    taskVi: "Dùng LLM trích xuất biến bảng mới từ Báo cáo Thường niên / Earnings Calls (AI Exposure, ESG Tone)",
    taskEn: "Extracting novel firm-year panel indicators from 10-Ks / annual reports via LLMs",
    taskZh: "利用 LLM 从年报 / 业绩电话会提取新型企业年度面板指标（如 AI 暴露度、ESG 语调）",
    ruleVi: "Hợp lệ chuẩn Q1 khi thẩm định trên tập vàng nhân công (n ≥ 200, Macro-F1 / κ ≥ 0.80) và khóa model version.",
    ruleEn: "Q1-valid when audited against a random human gold standard (n ≥ 200, κ ≥ 0.80) with pinned model versions.",
    ruleZh: "须在随机人工黄金验证集（n ≥ 200，κ ≥ 0.80）上校验并锁定模型版本与温度参数。",
  },
  {
    zone: "red" as const,
    taskVi: "Chia ngẫu nhiên train/test trên chuỗi thời gian (Look-Ahead Bias) hoặc bịa dữ liệu điền khuyết (LLM imputation)",
    taskEn: "Random train/test splits on temporal panels (look-ahead bias) or LLM-fabricated panel imputation",
    taskZh: "对时间序列使用随机拆分（未来信息泄漏）或用 LLM 编造缺失财务面板数据",
    ruleVi: "CẤM TUYỆT ĐỐI — tạo R² ảo do rò rỉ tương lai và phá hủy tính trung thực của dữ liệu tài chính/vĩ mô.",
    ruleEn: "STRICTLY PROHIBITED—leaks future regimes into training and corrupts archival financial/macro integrity.",
    ruleZh: "严禁使用——导致未来信息泄漏产生虚假高精度并破坏档案数据真实性。",
  },
];

/* ==========================================================================
 * 4. 6-STAGE AI PROMPT KIT FOR PANEL & TIME-SERIES
 * ========================================================================== */

export const PANEL_AI_PROMPT_KIT = [
  {
    id: "pan-p1",
    stepVi: "1. Pipeline Python/R Ghép Bảng & Winsorize",
    stepEn: "1. Panel Merge & Winsorize Pipeline",
    stepZh: "1. 多源面板清洗合并与缩尾脚本",
    promptVi: `Viết script Python (pandas) tái lập để ghép 2 file dữ liệu bảng (financials.csv và esg_scores.csv) theo khóa (firm_id, year) cho đề tài [TOPIC]: kiểm tra trùng khóa, thống kê tỷ lệ unbalanced panel, winsorize 1%–99% các biến liên tục và in bảng phễu loại quan sát theo từng bước.`,
    promptEn: `Write a reproducible Python (pandas) pipeline merging financials.csv and esg_scores.csv by (firm_id, year) for [TOPIC]: check duplicate keys, report unbalanced panel coverage, winsorize continuous ratios at 1%–99%, and print a step-by-step sample selection funnel.`,
    promptZh: `请为课题“[TOPIC]”编写可复现 Python（pandas）脚本，按 (firm_id, year) 合并财务与 ESG 面板数据：核查重复主键、汇报非平衡结构、对连续变量执行 1%–99% 缩尾并打印样本筛选漏斗表。`,
  },
  {
    id: "pan-p2",
    stepVi: "2. Chẩn đoán Pesaran CD, CIPS & Hausman",
    stepEn: "2. Pesaran CD, CIPS & Hausman Diagnostics",
    stepZh: "2. Pesaran CD、二阶单位根与 Hausman 检验",
    promptVi: `Viết script Stata (xtcd2, xtcips, xtserial, hausman) hoặc R (plm, fixest) cho đề tài [TOPIC] để thực hiện lần lượt: (1) Kiểm định Hausman chọn FE vs. RE; (2) Kiểm định phụ thuộc chéo Pesaran CD; (3) Kiểm định tự tương quan Wooldridge; và (4) Hồi quy Two-Way FE với sai số chuẩn Driscoll-Kraay và Two-Way Cluster.`,
    promptEn: `Write Stata (xtcd2, xtcips, xtserial, hausman) or R (plm, fixest) diagnostics for [TOPIC]: (1) Hausman FE vs. RE; (2) Pesaran CD cross-sectional dependence; (3) Wooldridge serial correlation; and (4) Two-Way FE with Driscoll-Kraay and two-way clustered SEs.`,
    promptZh: `请针对课题“[TOPIC]”编写 Stata 或 R 面板诊断脚本，依次完成：（1）Hausman 检验；（2）Pesaran CD 截面相关检验；（3）Wooldridge 序列相关检验；（4）双向固定效应配合 Driscoll-Kraay 与双向聚类标准误估计。`,
  },
  {
    id: "pan-p3",
    stepVi: "3. Script System GMM Chuẩn Roodman (2009)",
    stepEn: "3. Roodman-Compliant System GMM Script",
    stepZh: "3. 符合 Roodman (2009) 规范的 System GMM 脚本",
    promptVi: `Viết script Stata (xtabond2) cho mô hình bảng động của đề tài [TOPIC] khắc phục Thiên lệch Nickell: (1) Chạy Pooled OLS và FE trước để lập khoảng kẹp Bond (2002); (2) Chạy Two-Step System GMM với tùy chọn collapse, twostep robust small để giữ số công cụ < số nhóm N; (3) Trích xuất AR(1), AR(2), Hansen J và Difference-in-Hansen.`,
    promptEn: `Write a Stata (xtabond2) dynamic panel script for [TOPIC] avoiding Nickell bias: (1) estimate Pooled OLS and FE to establish the Bond (2002) bracket; (2) run Two-Step System GMM with collapse, twostep robust small keeping instruments < groups N; (3) extract AR(1), AR(2), and Hansen J.`,
    promptZh: `请编写 Stata（xtabond2）动态面板脚本应对课题“[TOPIC]”的 Nickell 偏误：（1）先估计 OLS 与 FE 确定 Bond (2002) 区间；（2）运行带 collapse 与 twostep robust small 的两步 System GMM 确保工具变量数 < 个体数；（3）输出 AR(1)、AR(2) 与 Hansen J 检验。`,
  },
  {
    id: "pan-p4",
    stepVi: "4. Trích xuất Biến Văn bản BCTC bằng LLM",
    stepEn: "4. LLM Corporate Filing Indicator Extraction",
    stepZh: "4. LLM 年报文本面板指标抽取",
    promptVi: `Tôi muốn tạo biến firm-year mới từ Báo cáo Thường niên cho đề tài [TOPIC]. Hãy thiết kế bộ quy tắc chấm điểm (rubric 0–3), JSON schema đầu ra chặt chẽ (temperature = 0) và quy trình kiểm định tập vàng nhân công n = 200 (Cohen's κ ≥ 0.80) trước khi ghép biến văn bản này vào hồi quy Fixed Effects.`,
    promptEn: `Help me construct a validated firm-year text variable from annual reports for [TOPIC]: design a 0–3 scoring rubric, strict JSON schema (temperature = 0), and an n = 200 human gold-standard audit protocol (κ ≥ 0.80) prior to merging into Fixed Effects regressions.`,
    promptZh: `我希望从上市公司年报构建课题“[TOPIC]”的企业年度文本变量。请设计 0–3 分评分细则、严格 JSON 输出结构（temperature = 0）及接入固定效应回归前的 n = 200 人工黄金集验证流程（κ ≥ 0.80）。`,
  },
  {
    id: "pan-p5",
    stepVi: "5. Expanding / Rolling Window ML + Diebold-Mariano",
    stepEn: "5. Expanding/Rolling ML + Diebold-Mariano Test",
    stepZh: "5. 扩展/滚动窗口 ML 预测与 DM 检验",
    promptVi: `Viết script Python đối chiếu dự báo ngoài mẫu giữa mô hình Panel FE / AR(1) và XGBoost cho đề tài [TOPIC] sử dụng Expanding Window theo đúng trật tự năm (không rò rỉ tương lai), tính Out-of-Sample R² và kiểm định Diebold-Mariano (DM test) so sánh sai số dự báo.`,
    promptEn: `Write a Python script benchmarking Panel FE / AR(1) against XGBoost for [TOPIC] using strict chronological Expanding Window CV (zero look-ahead leakage), computing Out-of-Sample R² and a Diebold-Mariano forecast accuracy test.`,
    promptZh: `请编写 Python 脚本，采用严格时间序扩展窗口（零未来泄漏）对比面板 FE / AR(1) 与 XGBoost 对课题“[TOPIC]”的样本外预测精度，并计算样本外 R² 与 Diebold-Mariano 检验。`,
  },
  {
    id: "pan-p6",
    stepVi: "6. Mẫu Khai báo AI (COPE / Finance & Econ)",
    stepEn: "6. COPE AI Disclosure for Panel/TS Papers",
    stepZh: "6. 面板与时序研究 AI 合规披露模板",
    promptVi: `MẪU KHAI BÁO SỬ DỤNG AI CHO NGHIÊN CỨU DỮ LIỆU BẢNG / CHUỖI THỜI GIAN — Đề tài: [TOPIC]
"Toàn bộ dữ liệu tài chính/vĩ mô đều được trích xuất từ nguồn lưu trữ chính thức [Compustat / FiinPro / World Bank] và ước lượng trực tiếp bằng [Stata / R fixest / EViews]. Nhóm tác giả chỉ sử dụng [Tên mô hình AI, phiên bản, tháng/năm] ở phạm vi hỗ trợ viết mã làm sạch/ghép bảng tái lập và thiết lập quy trình kiểm chứng ngoài mẫu Expanding Window (không có rò rỉ tương lai). Toàn bộ hệ số hồi quy, kiểm định AR(2)/Hansen J và diễn giải kinh tế đều do nhóm tác giả kiểm duyệt độc lập."`,
    promptEn: `AI DISCLOSURE TEMPLATE FOR PANEL & TIME-SERIES STUDIES — Topic: [TOPIC]
"All archival financial/macro data were sourced directly from official databases ([Compustat / Datastream / World Bank]) and estimated in [Stata / R fixest / EViews]. [Model Name, Version, Month/Year] was used strictly to scaffold reproducible data-merging scripts and chronological Expanding-Window forecasting checks (zero look-ahead leakage). All econometric coefficients, AR(2)/Hansen J diagnostics, and economic interpretations were independently verified by the authors."`,
    promptZh: `面板与时间序列研究人工智能披露声明模板 — 课题：[TOPIC]
“本研究全部财务与宏观数据均直接提取自权威数据库（[Compustat / Wind / World Bank]），并在 [Stata / R fixest / EViews] 中完成参数估计。作者仅有限使用 [AI 模型名称、版本号、年月] 辅助编写可复现数据合并脚本与严格时间序扩展窗口预测校验（零未来信息泄漏）。全部计量估计结果与检验统计量均经作者独立核验。”`,
  },
];

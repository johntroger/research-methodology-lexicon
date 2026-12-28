import { tx, type SupportedLanguage } from "@/lib/i18n";
import type { CsvProfileResult } from "@/lib/research-methods-algorithms";

export interface ExtraSampleCsv {
  id: string;
  filename: string;
  labelVi: string;
  labelEn: string;
  labelZh: string;
  csv: string;
}

export const EXTRA_SAMPLE_CSVS: ExtraSampleCsv[] = [
  {
    id: "staggered-did",
    filename: "staggered_did_esg.csv",
    labelVi: "Mẫu 4: Staggered DID (Chính sách ESG)",
    labelEn: "Sample 4: Staggered DID Policy Panel",
    labelZh: "示例 4：交错 DID 政策面板数据",
    csv: [
      "firm_id,year,first_treat,treated,cost_of_capital,firm_size,leverage,roa",
      "F01,2018,2021,0,8.4,11.2,0.45,0.08",
      "F01,2019,2021,0,8.2,11.3,0.44,0.09",
      "F01,2020,2021,0,8.1,11.4,0.43,0.09",
      "F01,2021,2021,1,7.3,11.5,0.42,0.11",
      "F01,2022,2021,1,6.9,11.6,0.41,0.12",
      "F02,2018,2022,0,9.1,10.5,0.52,0.06",
      "F02,2019,2022,0,9.0,10.6,0.51,0.06",
      "F02,2020,2022,0,8.9,10.7,0.50,0.07",
      "F02,2021,2022,0,8.8,10.8,0.49,0.07",
      "F02,2022,2022,1,7.8,10.9,0.48,0.09",
      "F03,2018,0,0,8.6,10.8,0.47,0.07",
      "F03,2019,0,0,8.5,10.9,0.46,0.08",
      "F03,2020,0,0,8.6,10.9,0.47,0.07",
      "F03,2021,0,0,8.5,11.0,0.46,0.08",
      "F03,2022,0,0,8.4,11.1,0.45,0.08",
      "F04,2018,0,0,9.3,10.1,0.55,0.05",
      "F04,2019,0,0,9.2,10.2,0.54,0.05",
      "F04,2020,0,0,9.1,10.2,0.53,0.06",
      "F04,2021,0,0,9.2,10.3,0.54,0.05",
      "F04,2022,0,0,9.1,10.4,0.53,0.06",
    ].join("\n"),
  },
  {
    id: "dirty-survey-bots",
    filename: "dirty_survey_audit_demo.csv",
    labelVi: "Mẫu 5: Khảo sát Nhiễu (Bots, Trùng lặp, CMB)",
    labelEn: "Sample 5: Dirty Survey (Bots, Duplicates, CMB)",
    labelZh: "示例 5：含水军/重复/CMB 噪声问卷",
    csv: [
      "resp_id,ai_trust1,ai_trust2,ai_trust3,usefulness1,usefulness2,usefulness3,intent1,intent2,constant_col",
      "R01,5,5,4,5,5,4,5,4,1",
      "R02,4,4,5,4,5,4,4,5,1",
      "R03,2,3,2,2,2,3,2,2,1",
      "R04,5,5,5,5,5,5,5,5,1",
      "R05,4,4,4,4,4,4,4,4,1",
      "R06,3,4,3,3,4,3,3,4,1",
      "R07,1,2,1,2,1,2,1,2,1",
      "R08,5,4,5,5,4,5,5,4,1",
      "R08,5,4,5,5,4,5,5,4,1",
      "R09,3,3,3,3,3,3,3,3,1",
      "R10,4,5,,4,5,4,5,4,1",
      "R11,2,2,3,2,3,2,2,3,1",
      "R12,5,5,5,5,5,5,5,5,1",
      "R13,4,3,4,4,3,4,4,3,1",
      "R14,2,1,2,1,2,1,2,1,1",
      "R15,5,5,4,4,5,4,5,5,1",
    ].join("\n"),
  },
];

export interface ForensicCheckItem {
  id: string;
  labelVi: string;
  labelEn: string;
  labelZh: string;
  status: "pass" | "warn" | "fail";
  value: string;
  noteVi: string;
  noteEn: string;
  noteZh: string;
}

export interface CsvForensicAudit {
  readinessScore: number;
  grade: "A" | "B" | "C" | "D";
  duplicateRowCount: number;
  constantColumns: string[];
  harmanFirstFactorPct: number | null;
  vifByColumn: Record<string, number>;
  maxVif: number | null;
  histogramsByColumn: Record<string, number[]>;
  checks: ForensicCheckItem[];
}

export interface CleaningOptions {
  dropDuplicates: boolean;
  dropStraightliners: boolean;
  winsorizeOutliers: boolean;
  dropConstantCols: boolean;
}

/** Parse raw CSV/TSV (supports comma, semicolon, or tab pasted from Excel) */
export function normalizeToCsv(rawText: string): string {
  const trimmed = rawText.trim();
  if (!trimmed) return "";
  const firstLine = trimmed.split(/\r?\n/)[0] ?? "";
  // Auto-detect tab-separated (pasted from Excel/Sheets) or semicolon-separated
  if (firstLine.includes("\t") && !firstLine.includes(",")) {
    return trimmed
      .split(/\r?\n/)
      .map((line) => line.split("\t").map((cell) => cell.trim()).join(","))
      .join("\n");
  }
  if (firstLine.includes(";") && !firstLine.includes(",")) {
    return trimmed
      .split(/\r?\n/)
      .map((line) => line.split(";").map((cell) => cell.trim()).join(","))
      .join("\n");
  }
  return trimmed;
}

function parseRowsSimple(csvText: string): { headers: string[]; rows: string[][] } {
  const lines = csvText
    .trim()
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length < 2) return { headers: [], rows: [] };
  const headers = lines[0].split(",").map((h) => h.trim().replace(/^"|"$/g, ""));
  const rows = lines.slice(1).map((line) =>
    line.split(",").map((c) => c.trim().replace(/^"|"$/g, ""))
  );
  return { headers, rows };
}

/** Invert an m x m symmetric correlation matrix (with tiny ridge) to obtain exact VIF = diag(R^-1) */
function computeExactVifs(labels: string[], corrMatrix: number[][]): Record<string, number> {
  const m = labels.length;
  if (m < 2 || corrMatrix.length !== m) return {};
  // Build augmented [R + 1e-4*I | I]
  const aug: number[][] = Array.from({ length: m }, (_, i) => [
    ...corrMatrix[i].map((v, j) => (i === j ? v + 1e-4 : v)),
    ...Array.from({ length: m }, (_, j) => (i === j ? 1 : 0)),
  ]);

  for (let col = 0; col < m; col++) {
    let pivot = col;
    for (let r = col + 1; r < m; r++) {
      if (Math.abs(aug[r][col]) > Math.abs(aug[pivot][col])) pivot = r;
    }
    [aug[col], aug[pivot]] = [aug[pivot], aug[col]];
    const diag = aug[col][col];
    if (Math.abs(diag) < 1e-9) return {};
    for (let c = 0; c < 2 * m; c++) aug[col][c] /= diag;
    for (let r = 0; r < m; r++) {
      if (r === col) continue;
      const factor = aug[r][col];
      for (let c = 0; c < 2 * m; c++) aug[r][c] -= factor * aug[col][c];
    }
  }

  const out: Record<string, number> = {};
  for (let i = 0; i < m; i++) {
    const vif = Math.max(1, Math.min(99.9, aug[i][m + i]));
    out[labels[i]] = Number(vif.toFixed(2));
  }
  return out;
}

/** Estimate Harman's Single-Factor % Variance via Power Iteration on the correlation matrix */
function computeHarmanFirstFactorPct(corrMatrix: number[][]): number | null {
  const m = corrMatrix.length;
  if (m < 3) return null;
  let v = new Array(m).fill(1 / Math.sqrt(m));
  let lambda = 1;
  for (let iter = 0; iter < 40; iter++) {
    const next = new Array(m).fill(0);
    for (let i = 0; i < m; i++) {
      let s = 0;
      for (let j = 0; j < m; j++) s += corrMatrix[i][j] * v[j];
      next[i] = s;
    }
    const norm = Math.hypot(...next) || 1;
    lambda = norm;
    v = next.map((x) => x / norm);
  }
  const pct = (lambda / m) * 100;
  return Number(Math.min(100, Math.max(0, pct)).toFixed(1));
}

/** Build 8-bin histogram counts for sparklines on every numeric column */
function computeHistograms(headers: string[], rows: string[][]): Record<string, number[]> {
  const result: Record<string, number[]> = {};
  for (let c = 0; c < headers.length; c++) {
    const vals: number[] = [];
    for (const r of rows) {
      const raw = r[c];
      if (raw !== undefined && raw !== "") {
        const num = Number(raw);
        if (Number.isFinite(num)) vals.push(num);
      }
    }
    if (vals.length < 4) continue;
    const min = Math.min(...vals);
    const max = Math.max(...vals);
    if (max === min) {
      result[headers[c]] = [0, 0, 0, vals.length, 0, 0, 0, 0];
      continue;
    }
    const bins = new Array(8).fill(0);
    for (const v of vals) {
      const idx = Math.min(7, Math.floor(((v - min) / (max - min)) * 8));
      bins[idx]++;
    }
    result[headers[c]] = bins;
  }
  return result;
}

export function runForensicCsvAudit(
  rawCsv: string,
  profile: CsvProfileResult
): CsvForensicAudit {
  const { headers, rows } = parseRowsSimple(rawCsv);

  // 1. Exact duplicate rows
  const seen = new Set<string>();
  let duplicateRowCount = 0;
  for (const r of rows) {
    const key = r.join("||");
    if (seen.has(key)) duplicateRowCount++;
    else seen.add(key);
  }

  // 2. Constant (zero-variance) columns
  const constantColumns: string[] = [];
  for (let c = 0; c < headers.length; c++) {
    const uniq = new Set<string>();
    for (const r of rows) {
      const cell = r[c];
      if (cell !== undefined && cell !== "") uniq.add(cell);
    }
    if (uniq.size <= 1) constantColumns.push(headers[c]);
  }

  // 3. Exact VIFs & Harman Single-Factor CMB
  const vifByColumn = computeExactVifs(
    profile.correlationMatrix.labels,
    profile.correlationMatrix.values
  );
  const vifVals = Object.values(vifByColumn);
  const maxVif = vifVals.length > 0 ? Math.max(...vifVals) : null;
  const harmanFirstFactorPct =
    profile.likertCount >= 3
      ? computeHarmanFirstFactorPct(profile.correlationMatrix.values)
      : null;

  // 4. Mini histograms
  const histogramsByColumn = computeHistograms(headers, rows);

  // 5. 6-Check Q1 Scorecard
  const maxMissing = Math.max(0, ...profile.columns.map((c) => c.missingPct));
  const missingStatus: "pass" | "warn" | "fail" =
    maxMissing <= 5 ? "pass" : maxMissing <= 15 ? "warn" : "fail";

  const vifStatus: "pass" | "warn" | "fail" =
    maxVif === null || maxVif < 3.3 ? "pass" : maxVif < 5.0 ? "warn" : "fail";

  const harmanStatus: "pass" | "warn" | "fail" =
    harmanFirstFactorPct === null || harmanFirstFactorPct < 45
      ? "pass"
      : harmanFirstFactorPct < 50
        ? "warn"
        : "fail";

  const botIssuePct =
    profile.rowCount > 0
      ? Number(
          (((profile.straightLiningCount + duplicateRowCount) / profile.rowCount) * 100).toFixed(1)
        )
      : 0;
  const hygieneStatus: "pass" | "warn" | "fail" =
    botIssuePct <= 5 && constantColumns.length === 0
      ? "pass"
      : botIssuePct <= 15
        ? "warn"
        : "fail";

  const nonNormalStatus: "pass" | "warn" | "fail" =
    profile.nonNormalCols.length === 0
      ? "pass"
      : profile.nonNormalCols.length <= 2
        ? "warn"
        : "fail";

  const outlierPct =
    profile.rowCount > 0
      ? Number(((profile.outlierCount / profile.rowCount) * 100).toFixed(1))
      : 0;
  const outlierStatus: "pass" | "warn" | "fail" =
    outlierPct <= 3 ? "pass" : outlierPct <= 8 ? "warn" : "fail";

  const checks: ForensicCheckItem[] = [
    {
      id: "missing",
      labelVi: "Dữ liệu khuyết (Missingness)",
      labelEn: "Missing Data Rate",
      labelZh: "数据缺失率",
      status: missingStatus,
      value: `Max ${maxMissing}%`,
      noteVi:
        missingStatus === "pass"
          ? "Sạch (≤ 5%): đủ chuẩn phân tích trực tiếp hoặc FIML."
          : "Cần kiểm tra cơ chế MCAR/MAR (Little's Test) và dùng Multiple Imputation / FIML.",
      noteEn:
        missingStatus === "pass"
          ? "Clean (≤ 5%): safe for standard or FIML estimation."
          : "Audit MCAR/MAR (Little's test) and apply FIML or Multiple Imputation (MICE).",
      noteZh:
        missingStatus === "pass"
          ? "缺失极低（≤ 5%），可直接建模或用 FIML。"
          : "须检验 MCAR/MAR 并采用多重插补 (MICE) 或 FIML。",
    },
    {
      id: "vif",
      labelVi: "Đa cộng tuyến thực (Exact VIF)",
      labelEn: "Exact Multicollinearity (VIF)",
      labelZh: "精确多重共线性 (VIF)",
      status: vifStatus,
      value: maxVif !== null ? `Max ${maxVif}` : "N/A",
      noteVi:
        vifStatus === "pass"
          ? "Đạt chuẩn Kock (2015) / Hair (< 3.3): không có dấu hiệu đa cộng tuyến hoặc CMB cấu trúc."
          : "Cảnh báo VIF cao (≥ 3.3 / ≥ 5.0): cân nhắc gộp biến, PLS-SEM hoặc Ridge/Lasso.",
      noteEn:
        vifStatus === "pass"
          ? "Passes strict Kock (2015) threshold (< 3.3): clean discriminant/collinearity profile."
          : "Elevated VIF (≥ 3.3 / ≥ 5.0): inspect redundant predictors or use regularized/composite models.",
      noteZh:
        vifStatus === "pass"
          ? "满足 Kock (2015) 严格阈值（< 3.3），无共线性风险。"
          : "VIF 偏高（≥ 3.3 / ≥ 5.0）：需排查冗余变量或改用正则化/复合模型。",
    },
    {
      id: "harman",
      labelVi: "Harman Single-Factor (CMB Proxy)",
      labelEn: "Harman's Single-Factor (CMB)",
      labelZh: "Harman 单因子检验 (CMB)",
      status: harmanStatus,
      value: harmanFirstFactorPct !== null ? `${harmanFirstFactorPct}%` : "N/A",
      noteVi:
        harmanStatus === "pass"
          ? "Yếu tố thứ nhất < 45% phương sai — nên bổ sung thêm Marker Variable / Full Collinearity VIF."
          : "CẢNH BÁO CMB (≥ 50%): yếu tố đơn chiếm đa số phương sai — bắt buộc kiểm định Marker Variable!",
      noteEn:
        harmanStatus === "pass"
          ? "First factor < 45% variance; still pair with a marker variable or full-collinearity VIF for Q1."
          : "CMB ALERT (≥ 50%): single factor dominates variance — run ULMC / Marker Variable test!",
      noteZh:
        harmanStatus === "pass"
          ? "首因子解释方差 < 45%；Q1 审稿建议再配合标记变量法。"
          : "严重 CMB 预警（≥ 50%）：单因子主导方差，必须执行标记变量或 ULMC 检验！",
    },
    {
      id: "hygiene",
      labelVi: "Vệ sinh Mẫu (Straightliners, Trùng lặp, Hằng số)",
      labelEn: "Sample Hygiene (Bots, Duplicates, Constants)",
      labelZh: "样本清洁度（敷衍/重复/常数列）",
      status: hygieneStatus,
      value: `${profile.straightLiningCount} SL · ${duplicateRowCount} Dup · ${constantColumns.length} Const`,
      noteVi:
        hygieneStatus === "pass"
          ? "Dữ liệu sạch, không có dòng trùng lặp bất thường hay cột hằng số."
          : "Phát hiện phiếu trả lời rập khuôn / trùng lặp / cột hằng số — dùng Bộ Làm sạch 1 Chạm bên dưới!",
      noteEn:
        hygieneStatus === "pass"
          ? "Clean sample with minimal careless responses and zero constant columns."
          : "Detected straightliners, duplicates, or constant columns — use the 1-Click Cleaner below!",
      noteZh:
        hygieneStatus === "pass"
          ? "样本干净，无异常重复行或零方差常数列。"
          : "检出敷衍作答、重复行或常数列，可使用下方一键清洗工具！",
    },
    {
      id: "normality",
      labelVi: "Phân phối Chuẩn (Skewness / Kurtosis)",
      labelEn: "Distributional Normality",
      labelZh: "正态分布诊断（偏度/峰度）",
      status: nonNormalStatus,
      value: `${profile.nonNormalCols.length} non-normal`,
      noteVi:
        nonNormalStatus === "pass"
          ? "Toàn bộ biến số nằm trong ngưỡng |Skew| ≤ 2 & |Kurt| ≤ 7."
          : "Có biến lệch chuẩn nặng — ưu tiên Bootstrap SE, MLR (CB-SEM), PLS-SEM hoặc kiểm định phi tham số.",
      noteEn:
        nonNormalStatus === "pass"
          ? "All numeric variables within |Skew| ≤ 2 and |Kurt| ≤ 7."
          : "Severe non-normality detected — prefer Bootstrapping, MLR, PLS-SEM, or non-parametric tests.",
      noteZh:
        nonNormalStatus === "pass"
          ? "全部数值列均满足 |Skew| ≤ 2 与 |Kurt| ≤ 7。"
          : "存在显著非正态列 — 建议采用 Bootstrap、MLR、PLS-SEM 或非参数检验。",
    },
    {
      id: "outliers",
      labelVi: "Giá trị Ngoại lai (|Z| > 3.29)",
      labelEn: "Extreme Outliers (|Z| > 3.29)",
      labelZh: "极端离群值 (|Z| > 3.29)",
      status: outlierStatus,
      value: `${profile.outlierCount} (${outlierPct}%)`,
      noteVi:
        outlierStatus === "pass"
          ? "Tỷ lệ ngoại lai thấp (≤ 3%): ổn định cho ước lượng chính."
          : "Tỷ lệ ngoại lai đáng kể: cân nhắc Winsorize 1%/99% và báo cáo độ nhạy giữ vs. loại ngoại lai.",
      noteEn:
        outlierStatus === "pass"
          ? "Low extreme-outlier rate (≤ 3%): stable for primary estimation."
          : "Elevated outliers: consider 1%/99% winsorization and report with/without sensitivity.",
      noteZh:
        outlierStatus === "pass"
          ? "极端离群比例低（≤ 3%），主估计稳健。"
          : "离群值较多：建议 1%/99% 缩尾处理并报告剔除前后敏感性。",
    },
  ];

  // Score calculation (100 max)
  let score = 100;
  for (const c of checks) {
    if (c.status === "warn") score -= 10;
    if (c.status === "fail") score -= 22;
  }
  score = Math.max(20, Math.min(100, score));
  const grade: "A" | "B" | "C" | "D" =
    score >= 88 ? "A" : score >= 74 ? "B" : score >= 58 ? "C" : "D";

  return {
    readinessScore: score,
    grade,
    duplicateRowCount,
    constantColumns,
    harmanFirstFactorPct,
    vifByColumn,
    maxVif,
    histogramsByColumn,
    checks,
  };
}

/** Browser-local reproducible CSV cleaner */
export function cleanCsvLocally(
  rawCsv: string,
  profile: CsvProfileResult,
  forensic: CsvForensicAudit,
  opts: CleaningOptions
): {
  cleanedCsv: string;
  removedRows: number;
  removedCols: number;
  winsorizedCells: number;
} {
  const { headers, rows } = parseRowsSimple(rawCsv);
  if (headers.length === 0) {
    return { cleanedCsv: rawCsv, removedRows: 0, removedCols: 0, winsorizedCells: 0 };
  }

  // 1. Columns to keep
  const dropColSet = new Set(opts.dropConstantCols ? forensic.constantColumns : []);
  const keepIndices = headers
    .map((h, i) => ({ h, i }))
    .filter((x) => !dropColSet.has(x.h))
    .map((x) => x.i);
  const keptHeaders = keepIndices.map((i) => headers[i]);

  // Identify Likert column indices in original headers for straightlining check
  const likertIndices = profile.columns
    .map((c, idx) => (c.kind === "likert" ? idx : -1))
    .filter((i) => i >= 0);

  // 2. Row filtering
  const seen = new Set<string>();
  const keptRows: string[][] = [];
  for (const row of rows) {
    if (opts.dropDuplicates) {
      const key = row.join("||");
      if (seen.has(key)) continue;
      seen.add(key);
    }
    if (opts.dropStraightliners && likertIndices.length >= 4) {
      const vals = likertIndices
        .map((i) => row[i])
        .filter((v) => v !== undefined && v !== "");
      if (vals.length >= 4 && new Set(vals).size === 1) continue;
    }
    keptRows.push(keepIndices.map((i) => row[i] ?? ""));
  }

  // 3. Optional Winsorization (|Z| > 3.29 clipped to Mean +/- 3.29*SD)
  let winsorizedCells = 0;
  if (opts.winsorizeOutliers && keptRows.length >= 5) {
    for (let c = 0; c < keptHeaders.length; c++) {
      const colInfo = profile.columns.find((col) => col.name === keptHeaders[c]);
      if (!colInfo || colInfo.mean === null || colInfo.sd === null || colInfo.sd === 0) continue;
      if (colInfo.kind !== "numeric") continue;
      const lo = colInfo.mean - 3.29 * colInfo.sd;
      const hi = colInfo.mean + 3.29 * colInfo.sd;
      for (const r of keptRows) {
        const num = Number(r[c]);
        if (r[c] !== "" && Number.isFinite(num)) {
          if (num < lo) {
            r[c] = lo.toFixed(3);
            winsorizedCells++;
          } else if (num > hi) {
            r[c] = hi.toFixed(3);
            winsorizedCells++;
          }
        }
      }
    }
  }

  const cleanedCsv = [
    keptHeaders.join(","),
    ...keptRows.map((r) => r.join(",")),
  ].join("\n");

  return {
    cleanedCsv,
    removedRows: rows.length - keptRows.length,
    removedCols: headers.length - keptHeaders.length,
    winsorizedCells,
  };
}

/** Generate copy-ready Q1 Data Screening paragraph + Zero-PII AI Audit Prompt */
export function buildCsvProseAndPrompt(
  lang: SupportedLanguage,
  profile: CsvProfileResult,
  forensic: CsvForensicAudit
): { screeningProse: string; aiAuditPrompt: string } {
  const maxMissing = Math.max(0, ...profile.columns.map((c) => c.missingPct));
  const vifText = forensic.maxVif !== null ? `${forensic.maxVif}` : "N/A";
  const harmanText =
    forensic.harmanFirstFactorPct !== null ? `${forensic.harmanFirstFactorPct}%` : "N/A";
  const alphaText =
    profile.cronbachAlpha !== null ? profile.cronbachAlpha.toFixed(3) : "N/A";

  const screeningProse =
    lang === "en"
      ? `Prior to primary estimation, we conducted a comprehensive data-screening audit on ${profile.filename} (N = ${profile.rowCount}, ${profile.colCount} variables). Maximum item-level missingness was ${maxMissing}%. We screened for exact duplicates (${forensic.duplicateRowCount} rows), zero-variance straight-lining responses (${profile.straightLiningCount} rows; ${profile.straightLiningPct}%), and extreme univariate outliers (|Z| > 3.29: ${profile.outlierCount} rows). Multicollinearity diagnostics yielded a maximum VIF of ${vifText}${forensic.harmanFirstFactorPct !== null ? `, and Harman's single-factor test accounted for ${harmanText} of total variance (Cronbach's α = ${alphaText})` : ""}. Overall data readiness scored ${forensic.readinessScore}/100 (Grade ${forensic.grade}).`
      : lang === "zh"
        ? `在正式估计之前，我们对数据集 ${profile.filename}（N = ${profile.rowCount}，共 ${profile.colCount} 个变量）执行了系统数据体检。单列最高缺失率为 ${maxMissing}%；共筛查出完全重复行 ${forensic.duplicateRowCount} 条、零方差敷衍作答 ${profile.straightLiningCount} 条（${profile.straightLiningPct}%）以及极端离群观测 ${profile.outlierCount} 条（|Z| > 3.29）。精确多重共线性最大 VIF 为 ${vifText}${forensic.harmanFirstFactorPct !== null ? `，Harman 单因子首因子方差解释率为 ${harmanText}（Cronbach's α = ${alphaText}）` : ""}，数据就绪综合评分为 ${forensic.readinessScore}/100（${forensic.grade} 级）。`
        : `Trước khi ước lượng mô hình chính, chúng tôi đã thực hiện kiểm toán sàng lọc dữ liệu toàn diện cho tệp ${profile.filename} (N = ${profile.rowCount}, ${profile.colCount} biến). Tỷ lệ khuyết tối đa ở từng biến là ${maxMissing}%. Quy trình rà soát ghi nhận ${forensic.duplicateRowCount} dòng trùng lặp tuyệt đối, ${profile.straightLiningCount} phiếu trả lời rập khuôn (${profile.straightLiningPct}%) và ${profile.outlierCount} quan sát ngoại lai cực đoan (|Z| > 3.29). Kiểm định đa cộng tuyến cho giá trị VIF tối đa là ${vifText}${forensic.harmanFirstFactorPct !== null ? `, kiểm định Harman đơn nhân tố giải thích ${harmanText} tổng phương sai (Cronbach's α = ${alphaText})` : ""}. Điểm sẵn sàng dữ liệu tổng hợp đạt ${forensic.readinessScore}/100 (Hạng ${forensic.grade}).`;

  const metaSummary = [
    `File: ${profile.filename} | N = ${profile.rowCount} | Columns = ${profile.colCount}`,
    `Structure: ${profile.isPanel ? "Panel Data" : profile.likertCount >= 4 ? `Survey (${profile.likertCount} Likert cols)` : "Cross-Sectional"}`,
    `Max Missing: ${maxMissing}% | Duplicates: ${forensic.duplicateRowCount} | Straightliners: ${profile.straightLiningCount} (${profile.straightLiningPct}%) | Outliers: ${profile.outlierCount}`,
    `Max VIF: ${vifText} | Harman 1st Factor: ${harmanText} | Cronbach Alpha: ${alphaText} | Non-normal cols: ${profile.nonNormalCols.join(", ") || "None"}`,
    `Columns: ${profile.columns.map((c) => `${c.name}(${c.kind})`).join(", ")}`,
  ].join("\n");

  const aiAuditPrompt = tx(lang, {
    vi: `Đóng vai chuyên gia phương pháp luận Q1 thẩm định hồ sơ siêu dữ liệu (KHÔNG chứa dữ liệu thô/PII) sau đây:\n${metaSummary}\nHãy tư vấn 4 điểm: (1) Chiến lược xử lý dữ liệu khuyết, ngoại lai và straightliners chuẩn Q1; (2) Phương pháp ước lượng chính phù hợp nhất và 2 kiểm định độ bền R&R bắt buộc; (3) Cách xử lý nếu VIF hoặc Harman CMB cao; (4) Viết khung code R/Python sạch cho bước tiền xử lý.`,
    en: `Act as a Q1 methodology reviewer auditing this zero-PII dataset metadata profile:\n${metaSummary}\nAdvise on 4 items: (1) Q1-compliant handling of missingness, outliers, and straightliners; (2) optimal primary estimator plus 2 mandatory R&R robustness checks; (3) remedies for any elevated VIF or Harman CMB; (4) a clean R/Python preprocessing script.`,
    zh: `请扮演 Q1 方法论审稿人审查以下脱敏元数据画像（不含原始行与隐私信息）：\n${metaSummary}\n请提供 4 项建议：(1) 缺失值、离群值与敷衍样本的 Q1 合规清洗方案；(2) 最优主估计方法与 2 项必配 R&R 稳健性检验；(3) 针对高 VIF 或 Harman CMB 的补救策略；(4) 规范的 R/Python 预处理脚本。`,
  });

  return { screeningProse, aiAuditPrompt };
}

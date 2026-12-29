import type { SupportedLanguage } from "@/lib/i18n";
import type {
  AssignmentStructure,
  ExpTriText,
  InteractionPattern,
  SocialExperimentPreset,
} from "@/lib/social-experiment-presets";
import type { CustomCausalModel } from "@/lib/causal-arc-engine";

function pickTri(lang: SupportedLanguage, t: ExpTriText): string {
  if (lang === "zh") return t.zh;
  if (lang === "en") return t.en;
  return t.vi;
}

export type FactorialTopologyId = "1x2" | "1x3" | "2x2" | "2x3";
export type PreregTemplateId = "aspredicted" | "osf" | "aea-egap";

export interface TopologyMeta {
  id: FactorialTopologyId;
  cells: number;
  label: ExpTriText;
  description: ExpTriText;
  cellCodes: string[];
}

export const FACTORIAL_TOPOLOGIES: TopologyMeta[] = [
  {
    id: "1x2",
    cells: 2,
    label: {
      vi: "2 Nhóm Cơ bản (1×2 RCT)",
      en: "2-Group RCT (1×2)",
      zh: "双组基准随机实验 (1×2)",
    },
    description: {
      vi: "So sánh trực tiếp Đối chứng (Control) vs. Điều trị (Treatment) để xác lập hiệu ứng chính tối ưu lực thống kê.",
      en: "Direct Control vs. Treatment comparison maximizing statistical power for a primary main effect.",
      zh: "对照组与干预组直接对比，以最小样本量实现最高主效应统计功效。",
    },
    cellCodes: ["A0", "A1"],
  },
  {
    id: "1x3",
    cells: 3,
    label: {
      vi: "3 Nhánh So sánh (1×3 Multi-Arm)",
      en: "3-Arm Design (1×3)",
      zh: "三臂多组对比 (1×3)",
    },
    description: {
      vi: "Thường dùng để tách cơ chế (Control vs. Treatment 1 vs. Active Control / Placebo) với hiệu chỉnh so sánh bội Holm-Bonferroni.",
      en: "Separates mechanisms (Control vs. Treatment vs. Active Placebo) with Holm-Bonferroni multiplicity adjustment.",
      zh: "常用于剥离机制（空白对照 vs. 核心干预 vs. 积极安慰剂对照），需进行多重比较校正。",
    },
    cellCodes: ["A0", "A1", "A2"],
  },
  {
    id: "2x2",
    cells: 4,
    label: {
      vi: "Giai thừa 2×2 Chuẩn Q1",
      en: "2×2 Factorial (Q1 Standard)",
      zh: "2×2 因子设计（Q1 黄金标准）",
    },
    description: {
      vi: "Kiểm định đồng thời 2 hiệu ứng chính và tương tác điều tiết biên (Attenuation hoặc Cross-over).",
      en: "Simultaneously tests two main effects and their boundary interaction (Attenuation or Cross-over).",
      zh: "同时检验两项主效应及交互边界条件（衰减型或交叉反转交互）。",
    },
    cellCodes: ["A0B0", "A1B0", "A0B1", "A1B1"],
  },
  {
    id: "2x3",
    cells: 6,
    label: {
      vi: "Giai thừa Mở rộng 2×3 (6 Ô)",
      en: "2×3 Factorial (6 Cells)",
      zh: "2×3 扩展因子设计（6 单元）",
    },
    description: {
      vi: "Kiểm định hiệu ứng phi tuyến (Thấp / Trung bình / Cao) hoặc bổ sung nhóm Đối chứng trung tính bên cạnh 2×2.",
      en: "Tests non-linear dose-response (Low / Medium / High) or adds a neutral baseline arm to a 2×2 core.",
      zh: "检验非线性剂量效应（低 / 中 / 高）或在 2×2 核心基础上增设中性基准组。",
    },
    cellCodes: ["A0B0", "A1B0", "A0B1", "A1B1", "A0B2", "A1B2"],
  },
];

/* =========================================================================
   1. WILLIAMS BALANCED LATIN SQUARE GENERATOR (WITHIN-SUBJECTS COUNTERBALANCING)
   ========================================================================= */

export function generateWilliamsLatinSquare(labels: string[]): string[][] {
  const k = labels.length;
  if (k <= 1) return [labels];

  // Standard Williams (1949) balanced Latin square construction
  const buildRow = (start: number): number[] => {
    const row: number[] = [];
    let j = 0;
    let h = 0;
    for (let i = 0; i < k; i++) {
      let val: number;
      if (i < 2 || i % 2 !== 0) {
        val = j++;
      } else {
        val = k - h - 1;
        h++;
      }
      row.push((val + start) % k);
    }
    return row;
  };

  const rows: number[][] = [];
  for (let r = 0; r < k; r++) {
    rows.push(buildRow(r));
  }
  // If k is odd, Williams design requires reversing each row (total 2k sequences) for first-order carryover balance
  if (k % 2 !== 0) {
    for (let r = 0; r < k; r++) {
      rows.push([...rows[r]].reverse());
    }
  }
  return rows.map((seq) => seq.map((idx) => labels[idx]));
}

/* =========================================================================
   2. POWER CURVE SERIES FOR INTERACTIVE SVG CHART (1x vs. 4x vs. 16x)
   ========================================================================= */

function stdNormCdfLocal(z: number): number {
  const sign = z < 0 ? -1 : 1;
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * x);
  const erf =
    1 -
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t -
      0.284496736) *
      t +
      0.254829592) *
      t) *
      Math.exp(-x * x);
  return 0.5 * (1 + sign * erf);
}

export interface PowerCurvePoint {
  cellN: number;
  powerMain: number;
  powerCrossover: number;
  powerAttenuation: number;
}

export function computePowerCurveSeries(params: {
  effectSizeD: number;
  alpha: number;
  effectiveVarianceFactor: number;
}): PowerCurvePoint[] {
  const zAlpha = params.alpha <= 0.01 ? 2.576 : params.alpha <= 0.05 ? 1.96 : 1.645;
  const d = Math.max(params.effectSizeD, 0.08);
  const sigmaEff = Math.sqrt(Math.max(params.effectiveVarianceFactor, 0.1));

  const powerAt = (ncp: number) =>
    stdNormCdfLocal(ncp - zAlpha) + stdNormCdfLocal(-ncp - zAlpha);

  const pts: PowerCurvePoint[] = [];
  for (let n = 20; n <= 360; n += 10) {
    // 1x Pooled Main Effect, 4x Knockout (Simonsohn 2014), 16x Partial 50% Attenuation (Gelman 2018)
    const ncpMain = (d * Math.sqrt(n)) / sigmaEff;
    const ncpFourX = (d * Math.sqrt(n)) / (2 * sigmaEff);
    const ncpSixteenX = (d * Math.sqrt(n)) / (4 * sigmaEff);
    pts.push({
      cellN: n,
      powerMain: powerAt(ncpMain),
      powerCrossover: powerAt(ncpFourX),
      powerAttenuation: powerAt(ncpSixteenX),
    });
  }
  return pts;
}

/* =========================================================================
   3. DETERMINISTIC SEEDED BLOCK RANDOMIZATION SCHEDULE GENERATOR (.CSV)
   ========================================================================= */

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface RandomizedParticipantRow {
  participantId: string;
  stratum: string;
  blockNumber: number;
  assignedCell: string;
  sequenceOrder?: string;
}

export interface RandomizationScheduleResult {
  seed: number;
  rows: RandomizedParticipantRow[];
  cellCounts: Record<string, number>;
  csvContent: string;
}

export function generateSeededRandomizationSchedule(params: {
  seed: number;
  cellCodes: string[];
  totalParticipants: number;
  stratified: boolean;
  structure: AssignmentStructure;
}): RandomizationScheduleResult {
  const rng = mulberry32(Math.abs(Math.round(params.seed)) || 20261229);
  const codes = params.cellCodes.length > 0 ? params.cellCodes : ["A0B0", "A1B0", "A0B1", "A1B1"];
  const totalN = Math.min(Math.max(Math.round(params.totalParticipants), codes.length), 2400);

  const latinRows =
    params.structure === "within" ? generateWilliamsLatinSquare(codes) : [];

  const rows: RandomizedParticipantRow[] = [];
  const cellCounts: Record<string, number> = {};
  for (const c of codes) cellCounts[c] = 0;

  const strata = params.stratified ? ["Stratum_1_LowBase", "Stratum_2_HighBase"] : ["All_Sample"];
  const blockSize = codes.length * 2; // Permuted block size = 2x number of arms

  let pIdx = 1;
  let blockNo = 1;

  while (pIdx <= totalN) {
    for (const stratum of strata) {
      if (pIdx > totalN) break;
      // Create balanced block of arms (2 copies per arm) and Fisher-Yates shuffle
      const pool: string[] = [];
      const copies = Math.max(1, Math.floor(blockSize / codes.length));
      for (let c = 0; c < copies; c++) {
        for (const code of codes) pool.push(code);
      }
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        const tmp = pool[i];
        pool[i] = pool[j];
        pool[j] = tmp;
      }

      for (const assignedCell of pool) {
        if (pIdx > totalN) break;
        const pid = `P${String(pIdx).padStart(4, "0")}`;
        const seqOrder =
          params.structure === "within" && latinRows.length > 0
            ? latinRows[(pIdx - 1) % latinRows.length].join(" -> ")
            : undefined;
        rows.push({
          participantId: pid,
          stratum,
          blockNumber: blockNo,
          assignedCell:
            params.structure === "within" ? `Seq_${((pIdx - 1) % latinRows.length) + 1}` : assignedCell,
          sequenceOrder: seqOrder,
        });
        if (params.structure !== "within") {
          cellCounts[assignedCell] = (cellCounts[assignedCell] || 0) + 1;
        } else {
          for (const c of codes) cellCounts[c] = (cellCounts[c] || 0) + 1;
        }
        pIdx++;
      }
      blockNo++;
    }
  }

  const header =
    params.structure === "within"
      ? "participant_id,stratum,block_number,sequence_id,presentation_order,random_seed"
      : "participant_id,stratum,block_number,assigned_cell,random_seed";
  const csvLines = [
    header,
    ...rows.map((r) =>
      params.structure === "within"
        ? `${r.participantId},${r.stratum},${r.blockNumber},${r.assignedCell},"${r.sequenceOrder || ""}",${params.seed}`
        : `${r.participantId},${r.stratum},${r.blockNumber},${r.assignedCell},${params.seed}`,
    ),
  ];

  return {
    seed: params.seed,
    rows,
    cellCounts,
    csvContent: csvLines.join("\n"),
  };
}

/* =========================================================================
   4. FIELDING RECRUITMENT & BUDGET ESTIMATOR
   ========================================================================= */

export interface BudgetEstimateResult {
  analyticTotalN: number;
  grossRecruitN: number;
  bufferParticipants: number;
  estimatedCostUsd: number;
  estimatedCostVnd: number;
}

export function calculateFieldingBudget(params: {
  analyticTotalN: number;
  attritionBufferPct: number;
  costPerParticipantUsd: number;
}): BudgetEstimateResult {
  const analyticTotalN = Math.max(20, Math.round(params.analyticTotalN));
  const bufRate = Math.min(Math.max(params.attritionBufferPct, 0), 50) / 100;
  const grossRecruitN = Math.ceil(analyticTotalN / Math.max(0.4, 1 - bufRate));
  const bufferParticipants = grossRecruitN - analyticTotalN;
  const estimatedCostUsd = Number(
    (grossRecruitN * Math.max(params.costPerParticipantUsd, 0)).toFixed(2),
  );
  const estimatedCostVnd = Math.round(estimatedCostUsd * 25500);
  return {
    analyticTotalN,
    grossRecruitN,
    bufferParticipants,
    estimatedCostUsd,
    estimatedCostVnd,
  };
}

/* =========================================================================
   5. TRILINGUAL PREREGISTRATION BUILDER (ASPREDICTED | OSF | AEA-EGAP PAP)
   ========================================================================= */

export function buildPreregistrationProtocol(params: {
  template: PreregTemplateId;
  lang: SupportedLanguage;
  preset: SocialExperimentPreset;
  customModel: CustomCausalModel;
  topology: TopologyMeta;
  structure: AssignmentStructure;
  interactionPattern: InteractionPattern;
  cellN: number;
  grossRecruitN: number;
  randomSeed: number;
  cupedR2: number;
  includesBehavioralDv: boolean;
}): string {
  const {
    template,
    lang,
    preset,
    customModel,
    topology,
    structure,
    cellN,
    grossRecruitN,
    randomSeed,
    cupedR2,
  } = params;
  const analyticN = structure === "within" ? cellN : cellN * topology.cells;

  if (template === "aea-egap") {
    if (lang === "en") {
      return `# AEA RCT Registry / EGAP Pre-Analysis Plan (PAP)
**Project Title**: ${customModel.title}
**Randomization Seed**: ${randomSeed} (Permuted-block stratified allocation)

## 1. Causal Estimand & Identification
- **Design**: ${topology.id} (${topology.cells} cells) | Structure: ${structure}
- **Focal Treatment (A)**: ${customModel.factorAName} (${customModel.factorALow} vs. ${customModel.factorAHigh})
- **Moderator (B)**: ${customModel.factorBName} (${customModel.factorBLow} vs. ${customModel.factorBHigh})
- **Primary Estimand**: Intention-to-Treat (ITT) Average Treatment Effect & Conditional Interaction Contrast.

## 2. Primary Outcomes & Multiple Hypothesis Testing
- **Primary DV (Y)**: ${customModel.outcomeYName} (${customModel.outcomeYOp})
- ${params.includesBehavioralDv ? `**Behavioral Consequential Outcome**: ${pickTri(lang, preset.outcomeY.behavioralAddOn)}` : "**Behavioral Add-on**: None selected"}
- **Multiplicity Control**: Holm-Bonferroni step-down adjusted p-values across secondary contrasts.

## 3. Estimation Equation & Variance Reduction
- OLS regression with HC3 heteroskedasticity-robust SEs (or cluster-robust SEs for field/audit units):
  \`Y_i = b0 + b1*A_i + b2*B_i + b3*(A_i*B_i) + gamma*X_centered_i + delta*(A_i*X_centered_i) + e_i\` (Lin, 2013; anticipated CUPED R2 = ${(cupedR2 * 100).toFixed(0)}%).

## 4. Attrition, Non-Compliance & Sample Size
- **Analytic Target N**: ${analyticN} (${cellN}/cell); **Gross Recruitment N**: ${grossRecruitN} (accounting for pre-randomization IMC & attrition buffer).
- **Attrition Protocol**: Chi-square arm-balance test + Lee (2009) nonparametric trimming bounds if differential attrition p < 0.10. Post-treatment manipulation-check failures are RETAINED in primary ITT.`;
    }
    if (lang === "zh") {
      return `# AEA RCT Registry / EGAP 预分析计划 (Pre-Analysis Plan, PAP)
**项目标题**：${customModel.title}
**随机化复现种子 (Seed)**：${randomSeed}（分层区组置换随机分配）

## 1. 因果估计量与识别策略
- **实验拓扑**：${topology.id}（共 ${topology.cells} 组）| 分配结构：${structure}
- **核心处理因子 (A)**：${customModel.factorAName}（${customModel.factorALow} vs. ${customModel.factorAHigh}）
- **调节因子 (B)**：${customModel.factorBName}（${customModel.factorBLow} vs. ${customModel.factorBHigh}）
- **主估计量**：意向性平均因果效应（ITT ATE）及条件交互对比项。

## 2. 核心结果指标与多重检验校正
- **主因变量 (Y)**：${customModel.outcomeYName}（${customModel.outcomeYOp}）
- ${params.includesBehavioralDv ? `**激励相容真实行为指标**：${pickTri(lang, preset.outcomeY.behavioralAddOn)}` : "**真实行为指标**：未启用"}
- **多重比较控制**：对次要简单效应采用 Holm-Bonferroni 校正 p 值。

## 3. 计量回归方程与 CUPED 方差缩减
- 采用 HC3 异方差稳健标准误（或现场实验聚类稳健标准误）与 Lin (2013) 中心化基线协变量交互项（预期 CUPED R2 = ${(cupedR2 * 100).toFixed(0)}%）：
  \`Y_i = b0 + b1*A_i + b2*B_i + b3*(A_i*B_i) + gamma*X_c + delta*(A_i*X_c) + e_i\`

## 4. 样本量、流失边界与依从性处理
- **目标有效分析样本**：N = ${analyticN}（每组 ${cellN}）；**毛招募规模**：${grossRecruitN}（含随机化前 IMC 筛查缓冲）。
- **流失审计**：报告组间流失卡方检验；若差异化流失 p < 0.10，补充 Lee (2009) 非参数修剪边界；主 ITT 绝不事后删去未通过操纵检验样本。`;
    }
    return `# Kế hoạch Tiền phân tích Chuẩn AEA RCT Registry / EGAP (Pre-Analysis Plan - PAP)
**Tên dự án**: ${customModel.title}
**Mã hạt giống ngẫu nhiên (Random Seed)**: ${randomSeed} (Phân bổ khối hoán vị phân tầng)

## 1. Tham số Nhân quả & Định danh
- **Cấu trúc ma trận**: ${topology.id} (${topology.cells} ô) | Phân bổ: ${structure}
- **Biến can thiệp chính (A)**: ${customModel.factorAName} (${customModel.factorALow} vs. ${customModel.factorAHigh})
- **Biến điều tiết (B)**: ${customModel.factorBName} (${customModel.factorBLow} vs. ${customModel.factorBHigh})
- **Ước lượng mục tiêu**: Intention-to-Treat (ITT) ATE và hệ số tương tác có điều kiện.

## 2. Biến Kết quả & Kiểm soát So sánh Bội
- **Biến kết quả chính (Y)**: ${customModel.outcomeYName} (${customModel.outcomeYOp})
- ${params.includesBehavioralDv ? `**Biến hành vi tương thích khuyến khích**: ${pickTri(lang, preset.outcomeY.behavioralAddOn)}` : "**Biến hành vi thực**: Chưa bật"}
- **Kiểm soát so sánh bội**: Hiệu chỉnh Holm-Bonferroni cho các phép đối chiếu phụ.

## 3. Phương trình Ước lượng & Giảm Phương sai CUPED
- Hồi quy OLS với sai số chuẩn vững HC3 (hoặc Cluster-Robust SE nếu thí nghiệm hiện trường) kết hợp hiệp phương sai chuẩn hóa Lin (2013) (dự kiến CUPED R2 = ${(cupedR2 * 100).toFixed(0)}%):
  \`Y_i = b0 + b1*A_i + b2*B_i + b3*(A_i*B_i) + gamma*X_c + delta*(A_i*X_c) + e_i\`

## 4. Cỡ mẫu, Hao hụt & Không Tuân thủ
- **Mẫu phân tích mục tiêu**: N = ${analyticN} (${cellN}/ô); **Quy mô tuyển mộ gộp**: ${grossRecruitN} (đã tính dự phòng sàng lọc IMC trước ngẫu nhiên).
- **Xử lý hao hụt**: Kiểm định Chi-square hao hụt giữa các nhánh + cận biên Lee (2009) Bounds nếu p < 0.10; giữ nguyên 100% mẫu đã phân ngẫu nhiên trong phân tích ITT chính.`;
  }

  if (template === "osf") {
    if (lang === "en") {
      return `# OSF Comprehensive Experimental Preregistration
**Title**: ${customModel.title}
**Research Question**: ${customModel.researchQuestion}
**Theory**: ${customModel.theory}

### Study Design
- **Topology & Assignment**: ${topology.id} (${topology.cells} conditions), ${structure} design.
- **Randomization Procedure**: Permuted-block randomization with reproducible seed \`${randomSeed}\`.
- **Blinding**: Double-blind online/lab delivery; condition labels hidden from participants until exit debriefing.

### Sampling Plan & Power Justification
- **Target Analytic N**: ${analyticN} (${cellN} per cell) | **Gross Recruitment N**: ${grossRecruitN}.
- **Power Rationale**: Calibrated for ${params.interactionPattern} interaction variance (Simonsohn, 2014) with alpha = 0.05 (two-sided) and CUPED covariate R2 = ${(cupedR2 * 100).toFixed(0)}%.

### Variables & Exclusions
- **Manipulated Factors**: A = ${customModel.factorAName}; B = ${customModel.factorBName}.
- **Mediator (M)**: ${customModel.mediatorName} | **Outcome (Y)**: ${customModel.outcomeYName}.
- **Exclusion Rule**: Only pre-randomization IMC attention-check failures are excluded; post-treatment manipulation-check failures remain in the ITT sample (Aronow et al., 2019).`;
    }
    if (lang === "zh") {
      return `# OSF 开放科学框架完整实验预注册方案
**研究标题**：${customModel.title}
**研究问题**：${customModel.researchQuestion}
**理论基础**：${customModel.theory}

### 实验设计结构
- **拓扑与分组**：${topology.id}（${topology.cells} 组），${structure} 设计。
- **随机化程序**：可复现置换区组随机化，随机种子 \`${randomSeed}\`。
- **盲法设置**：受试者双盲分配，直至结束解盲页才揭晓分组条件。

### 抽样计划与功效论证
- **目标有效样本量**：N = ${analyticN}（每组 ${cellN}）| **毛招募人数**：${grossRecruitN}。
- **功效依据**：针对 ${params.interactionPattern} 交互形态（Simonsohn, 2014），双侧 alpha = 0.05，并结合 CUPED 协变量 R2 = ${(cupedR2 * 100).toFixed(0)}%。

### 变量定义与样本剔除规范
- **操纵因子**：A = ${customModel.factorAName}；B = ${customModel.factorBName}。
- **中介变量 (M)**：${customModel.mediatorName} | **因变量 (Y)**：${customModel.outcomeYName}。
- **剔除准则**：仅剔除随机分配前未通过 IMC 注意力核验者；随机化后操纵检验失败者一律保留于主 ITT 分析（Aronow et al., 2019）。`;
    }
    return `# Hồ sơ Tiền đăng ký Toàn diện Chuẩn OSF (Open Science Framework)
**Tên đề tài**: ${customModel.title}
**Câu hỏi nghiên cứu**: ${customModel.researchQuestion}
**Lý thuyết nền**: ${customModel.theory}

### Thiết kế Thực nghiệm
- **Ma trận & Phân bổ**: ${topology.id} (${topology.cells} ô điều kiện), cấu trúc ${structure}.
- **Quy trình ngẫu nhiên hóa**: Phân bổ khối hoán vị có mã hạt giống tái lập \`${randomSeed}\`.
- **Cơ chế che mù**: Che mù hoàn toàn nhãn điều kiện với người tham gia cho tới trang Giải mật (Debriefing).

### Kế hoạch Chọn mẫu & Lực Thống kê
- **Cỡ mẫu phân tích mục tiêu**: N = ${analyticN} (${cellN}/ô) | **Tuyển mộ gộp dự phòng**: ${grossRecruitN}.
- **Cơ sở lực thống kê**: Hiệu chỉnh cho hình dạng tương tác ${params.interactionPattern} (Simonsohn, 2014), alpha = 0.05 (2 phía) và hiệp phương sai CUPED R2 = ${(cupedR2 * 100).toFixed(0)}%.

### Biến số & Quy tắc Loại mẫu
- **Biến thao túng**: A = ${customModel.factorAName}; B = ${customModel.factorBName}.
- **Trung gian (M)**: ${customModel.mediatorName} | **Kết quả (Y)**: ${customModel.outcomeYName}.
- **Quy tắc loại mẫu**: Chỉ loại người trượt IMC TRƯỚC khi phân ngẫu nhiên; giữ nguyên người trượt Manipulation Check trong phân tích chính ITT (Aronow et al., 2019).`;
  }

  // Default: AsPredicted 8-item standard
  if (lang === "en") {
    return `# AsPredicted.org 8-Question Preregistration Protocol
**Title**: ${customModel.title}

1. **Data Collection**: No data have been collected yet.
2. **Hypothesis**: We test a ${topology.id} design crossing ${customModel.factorAName} (${customModel.factorALow} vs. ${customModel.factorAHigh}) and ${customModel.factorBName} (${customModel.factorBLow} vs. ${customModel.factorBHigh}) on ${customModel.outcomeYName} via ${customModel.mediatorName}.
3. **Dependent Variable(s)**: ${customModel.outcomeYOp}.${params.includesBehavioralDv ? ` Behavioral DV: ${pickTri(lang, preset.outcomeY.behavioralAddOn)}` : ""}
4. **Conditions & Randomization**: ${topology.cells} cells (${topology.cellCodes.join(", ")}), ${structure} assignment with reproducible seed \`${randomSeed}\`.
5. **Analyses**: Type-III ANOVA & HC3 robust OLS (with Lin 2013 centered baseline covariate, R2 = ${(cupedR2 * 100).toFixed(0)}%), followed by Holm-adjusted simple-effects contrasts and attrition chi-square balance check.
6. **Outliers & Exclusions**: Pre-randomization IMC failures are screened out before allocation. Post-randomization manipulation-check failures remain in the primary ITT model (Aronow et al., 2019).
7. **Sample Size**: Analytic N = ${analyticN} (${cellN}/cell); Gross Recruitment N = ${grossRecruitN}.
8. **Secondary / Exploratory**: Johnson-Neyman Floodlight analysis across ${pickTri(lang, preset.continuousModeratorName)}.`;
  }

  if (lang === "zh") {
    return `# AsPredicted.org 标准八项预注册方案
**标题**：${customModel.title}

1. **数据收集状态**：尚未收集任何正式数据。
2. **核心假设**：检验 ${topology.id} 设计下 ${customModel.factorAName}（${customModel.factorALow} vs. ${customModel.factorAHigh}）与 ${customModel.factorBName}（${customModel.factorBLow} vs. ${customModel.factorBHigh}）通过 ${customModel.mediatorName} 对 ${customModel.outcomeYName} 的交互因果效应。
3. **因变量**：${customModel.outcomeYOp}。${params.includesBehavioralDv ? `真实行为指标：${pickTri(lang, preset.outcomeY.behavioralAddOn)}` : ""}
4. **实验组与随机化**：共 ${topology.cells} 组（${topology.cellCodes.join(", ")}），采用 ${structure} 分配，随机复现种子 \`${randomSeed}\`。
5. **统计分析**：Type-III 方差分析与 HC3 稳健回归（含 CUPED 协变量 R2 = ${(cupedR2 * 100).toFixed(0)}%），辅以简单效应分解与流失卡方检验。
6. **剔除规则**：随机化前 IMC 筛查剔除敷衍作答；随机化后操纵检验失败者保留于主 ITT 分析（Aronow et al., 2019）。
7. **样本量**：有效分析样本 N = ${analyticN}（每组 ${cellN}）；毛招募规模 N = ${grossRecruitN}。
8. **探索性分析**：基于 ${pickTri(lang, preset.continuousModeratorName)} 开展 Johnson-Neyman 泛光灯检验。`;
  }

  return `# Hồ sơ Tiền đăng ký 8 Câu hỏi Chuẩn AsPredicted.org
**Tên đề tài**: ${customModel.title}

1. **Trạng thái dữ liệu**: Chưa thu thập dữ liệu chính thức tại thời điểm tiền đăng ký.
2. **Giả thuyết**: Kiểm định thiết kế ${topology.id} giữa ${customModel.factorAName} (${customModel.factorALow} vs. ${customModel.factorAHigh}) và ${customModel.factorBName} (${customModel.factorBLow} vs. ${customModel.factorBHigh}) lên ${customModel.outcomeYName} thông qua cơ chế ${customModel.mediatorName}.
3. **Biến phụ thuộc (DVs)**: ${customModel.outcomeYOp}.${params.includesBehavioralDv ? ` Biến hành vi thực: ${pickTri(lang, preset.outcomeY.behavioralAddOn)}` : ""}
4. **Số ô điều kiện & Ngẫu nhiên hóa**: ${topology.cells} ô (${topology.cellCodes.join(", ")}), cấu trúc ${structure}, hạt giống tái lập \`${randomSeed}\`.
5. **Phân tích chính**: ANOVA Type-III & OLS sai số chuẩn vững HC3 (kèm hiệp phương sai CUPED Lin 2013, R2 = ${(cupedR2 * 100).toFixed(0)}%), phân rã Simple Effects và kiểm định Chi-square hao hụt.
6. **Quy tắc loại mẫu**: Chỉ sàng lọc IMC TRƯỚC khi phân ngẫu nhiên; giữ nguyên người trượt Manipulation Check trong phân tích chính ITT (Aronow et al., 2019).
7. **Cỡ mẫu**: Mẫu phân tích N = ${analyticN} (${cellN}/ô); Tuyển mộ gộp N = ${grossRecruitN}.
8. **Phân tích bổ trợ**: Phân tích Floodlight Johnson-Neyman theo biến ${pickTri(lang, preset.continuousModeratorName)}.`;
}

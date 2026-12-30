import type { SupportedLanguage } from "@/lib/i18n";
import type { AcademyParadigm, TriText } from "./academy-types-roadmap.ts";
import type { QuizDifficulty } from "./academy-practice-data.ts";

/** Mulberry32 deterministic PRNG so seeded problems reproduce cleanly across reloads. */
export function rngFromSeed(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function randomSeed(): number {
  return Math.floor(Math.random() * 0xffffffff);
}

const pickInt = (rand: () => number, min: number, max: number) =>
  min + Math.floor(rand() * (max - min + 1));

const roundTo = (v: number, d: number) => {
  const f = 10 ** d;
  return Math.round(v * f) / f;
};

export interface BuiltResearchProblem {
  templateId: string;
  seed: number;
  paradigm: AcademyParadigm;
  difficulty: QuizDifficulty;
  title: string;
  prompt: string;
  answer: number;
  decimals: number;
  unit: string;
  hint: string;
  steps: string[];
  trap: string;
  dictionarySlug: string;
  labHref: string;
}

export interface ResearchProblemTemplate {
  id: string;
  paradigm: AcademyParadigm;
  difficulty: QuizDifficulty;
  title: TriText;
  dictionarySlug: string;
  labHref: string;
  build: (seed: number, lang: SupportedLanguage) => Omit<
    BuiltResearchProblem,
    "templateId" | "seed" | "paradigm" | "difficulty" | "title" | "dictionarySlug" | "labHref"
  >;
}

const pickTri = (lang: SupportedLanguage, t: TriText): string =>
  lang === "zh" ? t.zh : lang === "en" ? t.en : t.vi;

export const RESEARCH_PROBLEM_TEMPLATES: ResearchProblemTemplate[] = [
  {
    id: "prob-ave-3items",
    paradigm: "quantitative",
    difficulty: "foundation",
    title: {
      vi: "Tính Giá trị Hội tụ AVE từ Hệ số tải chuẩn hóa",
      en: "Compute Average Variance Extracted (AVE) from Standardized Loadings",
      zh: "根据标准化因子载荷计算平均提取方差 (AVE)",
    },
    dictionarySlug: "average-variance-extracted-ave",
    labHref: "/phuong-phap-nghien-cuu/kiem-toan-csv",
    build: (seed, lang) => {
      const r = rngFromSeed(seed);
      const l1 = roundTo(pickInt(r, 68, 86) / 100, 2);
      const l2 = roundTo(pickInt(r, 70, 88) / 100, 2);
      const l3 = roundTo(pickInt(r, 66, 85) / 100, 2);
      const s1 = roundTo(l1 * l1, 4);
      const s2 = roundTo(l2 * l2, 4);
      const s3 = roundTo(l3 * l3, 4);
      const ave = roundTo((s1 + s2 + s3) / 3, 3);
      return {
        prompt: pickTri(lang, {
          vi: `Một thang đo phản xạ (reflective construct) gồm 3 biến quan sát có hệ số tải ngoài chuẩn hóa (standardized outer loadings) lần lượt là λ1 = ${l1}, λ2 = ${l2}, và λ3 = ${l3}. Hãy tính chỉ số AVE của nhân tố này (làm tròn 3 chữ số thập phân).`,
          en: `A reflective construct has 3 indicators with standardized outer loadings λ1 = ${l1}, λ2 = ${l2}, and λ3 = ${l3}. Calculate the construct's Average Variance Extracted (AVE), rounded to 3 decimal places.`,
          zh: `某反映型构念包含 3 个观测题项，其标准化因子载荷分别为 λ1 = ${l1}、λ2 = ${l2} 与 λ3 = ${l3}。请计算该构念的平均提取方差 (AVE)，保留 3 位小数。`,
        }),
        answer: ave,
        decimals: 3,
        unit: "",
        hint: pickTri(lang, {
          vi: "Công thức: AVE = (λ1² + λ2² + λ3²) / k, với k = 3 là số biến quan sát.",
          en: "Formula: AVE = (λ1^2 + λ2^2 + λ3^2) / k, where k = 3 indicators.",
          zh: "公式：AVE = (λ1² + λ2² + λ3²) / k，其中 k = 3 为题项数。",
        }),
        steps: [
          `λ1² = ${l1}² = ${s1}; λ2² = ${l2}² = ${s2}; λ3² = ${l3}² = ${s3}`,
          `Σλi² = ${roundTo(s1 + s2 + s3, 4)}`,
          `AVE = ${roundTo(s1 + s2 + s3, 4)} / 3 = ${ave}`,
        ],
        trap: pickTri(lang, {
          vi: "Lỗi phổ biến: lấy trung bình cộng của λ thay vì bình phương từng λ rồi mới chia trung bình. Theo Fornell & Larcker (1981), AVE ≥ 0.50 mới đạt giá trị hội tụ.",
          en: "Common trap: averaging raw loadings instead of squared loadings. Per Fornell & Larcker (1981), AVE >= 0.50 is required for convergent validity.",
          zh: "常见误区：直接对载荷求平均而忘记先平方。按 Fornell & Larcker (1981) 标准，AVE >= 0.50 才满足聚敛效度。",
        }),
      };
    },
  },
  {
    id: "prob-cr-3items",
    paradigm: "quantitative",
    difficulty: "intermediate",
    title: {
      vi: "Tính Độ tin cậy Tổng hợp (Composite Reliability - CR)",
      en: "Compute Composite Reliability (CR) from Standardized Loadings",
      zh: "根据标准化载荷计算组合信度 (CR)",
    },
    dictionarySlug: "composite-reliability-cr",
    labHref: "/phuong-phap-nghien-cuu/kiem-toan-csv",
    build: (seed, lang) => {
      const r = rngFromSeed(seed);
      const l1 = roundTo(pickInt(r, 70, 88) / 100, 2);
      const l2 = roundTo(pickInt(r, 68, 86) / 100, 2);
      const l3 = roundTo(pickInt(r, 72, 90) / 100, 2);
      const sumL = roundTo(l1 + l2 + l3, 4);
      const sumL2 = roundTo(sumL * sumL, 4);
      const err = roundTo((1 - l1 * l1) + (1 - l2 * l2) + (1 - l3 * l3), 4);
      const cr = roundTo(sumL2 / (sumL2 + err), 3);
      return {
        prompt: pickTri(lang, {
          vi: `Một nhân tố tiềm ẩn trong CFA/SEM có 3 biến quan sát với hệ số tải chuẩn hóa λ1 = ${l1}, λ2 = ${l2}, λ3 = ${l3} (phương sai sai số chuẩn hóa θi = 1 − λi²). Hãy tính Độ tin cậy Tổng hợp CR (làm tròn 3 chữ số thập phân).`,
          en: `A latent construct in CFA/SEM has 3 standardized loadings λ1 = ${l1}, λ2 = ${l2}, λ3 = ${l3} (standardized error variances θi = 1 - λi^2). Calculate Composite Reliability (CR), rounded to 3 decimal places.`,
          zh: `某潜在构念包含 3 个标准化因子载荷 λ1 = ${l1}、λ2 = ${l2}、λ3 = ${l3}（标准化误差方差 θi = 1 - λi²）。请计算组合信度 CR（保留 3 位小数）。`,
        }),
        answer: cr,
        decimals: 3,
        unit: "",
        hint: pickTri(lang, {
          vi: "Công thức: CR = (Σλi)² / [ (Σλi)² + Σ(1 − λi²) ].",
          en: "Formula: CR = (sum λi)^2 / [ (sum λi)^2 + sum(1 - λi^2) ].",
          zh: "公式：CR = (Σλi)² / [ (Σλi)² + Σ(1 - λi²) ]。",
        }),
        steps: [
          `Σλi = ${l1} + ${l2} + ${l3} = ${sumL} => (Σλi)² = ${sumL2}`,
          `Σ(1 − λi²) = ${err}`,
          `CR = ${sumL2} / (${sumL2} + ${err}) = ${cr}`,
        ],
        trap: pickTri(lang, {
          vi: "Lỗi hay mắc: dùng Σ(λi²) thay vì (Σλi)² ở tử số, hoặc quên rằng CR > 0.95 lại cảnh báo trùng lặp câu hỏi (redundancy).",
          en: "Common trap: putting sum(λi^2) instead of (sum λi)^2 in the numerator, or forgetting that CR > 0.95 signals item redundancy.",
          zh: "常见误区：分子误用 Σ(λi²) 而非 (Σλi)²；同时需警惕 CR > 0.95 可能意味着题项语义冗余。",
        }),
      };
    },
  },
  {
    id: "prob-vif-from-r2",
    paradigm: "quantitative",
    difficulty: "foundation",
    title: {
      vi: "Tính Hệ số Phóng đại Phương sai (VIF) từ R² phụ trợ",
      en: "Compute Variance Inflation Factor (VIF) from Auxiliary R-Squared",
      zh: "根据辅助回归 R² 计算方差膨胀因子 (VIF)",
    },
    dictionarySlug: "multicollinearity-vif",
    labHref: "/phuong-phap-nghien-cuu/kiem-toan-csv",
    build: (seed, lang) => {
      const r = rngFromSeed(seed);
      const r2 = roundTo(pickInt(r, 45, 84) / 100, 2);
      const tol = roundTo(1 - r2, 2);
      const vif = roundTo(1 / tol, 2);
      return {
        prompt: pickTri(lang, {
          vi: `Khi hồi quy biến độc lập X1 theo tất cả các biến độc lập còn lại trong mô hình OLS, hệ số xác định phụ trợ đạt R²_aux = ${r2}. Hãy tính hệ số VIF của X1 (làm tròn 2 chữ số thập phân).`,
          en: `Regressing predictor X1 on all other predictors in an OLS model yields an auxiliary R^2 of ${r2}. Calculate the Variance Inflation Factor (VIF) for X1, rounded to 2 decimal places.`,
          zh: `在 OLS 模型中，将自变量 X1 对其余所有自变量进行辅助回归，得到辅助决定系数 R²_aux = ${r2}。请计算 X1 的方差膨胀因子 (VIF)，保留 2 位小数。`,
        }),
        answer: vif,
        decimals: 2,
        unit: "",
        hint: pickTri(lang, {
          vi: "Công thức: Tolerance = 1 − R²_aux; VIF = 1 / (1 − R²_aux).",
          en: "Formula: Tolerance = 1 - R^2_aux; VIF = 1 / (1 - R^2_aux).",
          zh: "公式：容忍度 Tolerance = 1 - R²_aux；VIF = 1 / (1 - R²_aux)。",
        }),
        steps: [
          `Tolerance = 1 − ${r2} = ${tol}`,
          `VIF = 1 / ${tol} = ${vif}`,
        ],
        trap: pickTri(lang, {
          vi: "Lưu ý: Với PLS-SEM (Hair et al., 2022), VIF lý tưởng < 3.0 (tối đa < 5.0); còn kiểm tra Common Method Bias theo Kock (2015) dùng ngưỡng Full Collinearity VIF ≤ 3.3.",
          en: "Note: In PLS-SEM (Hair et al., 2022), ideal VIF < 3.0 (strict < 5.0); for Kock (2015) Common Method Bias check, Full Collinearity VIF <= 3.3 is used.",
          zh: "提示：在 PLS-SEM（Hair et al., 2022）中理想 VIF < 3.0；若按 Kock (2015) 检验共同方法偏差，全共线性 VIF 阈值应 <= 3.3。",
        }),
      };
    },
  },
  {
    id: "prob-did-2x2",
    paradigm: "causal",
    difficulty: "foundation",
    title: {
      vi: "Ước lượng Hiệu ứng Nhân quả DID 2×2 (Difference-in-Differences)",
      en: "Compute 2x2 Difference-in-Differences (DID) Causal Treatment Effect",
      zh: "计算 2×2 双重差分 (DID) 因果处理效应",
    },
    dictionarySlug: "difference-in-differences",
    labHref: "/phuong-phap-nghien-cuu/so-do-dag",
    build: (seed, lang) => {
      const r = rngFromSeed(seed);
      const tPre = pickInt(r, 40, 75);
      const cPre = pickInt(r, 35, 70);
      const commonTrend = pickInt(r, 4, 12);
      const trueTau = pickInt(r, 5, 18);
      const cPost = cPre + commonTrend;
      const tPost = tPre + commonTrend + trueTau;
      return {
        prompt: pickTri(lang, {
          vi: `Một chính sách thuế xanh được áp dụng cho Nhóm Can thiệp (Treated). Điểm năng suất trung bình trước và sau chính sách: Nhóm Can thiệp tăng từ ${tPre} lên ${tPost}; Nhóm Đối chứng (Control) tăng từ ${cPre} lên ${cPost}. Giả sử giả định Xu hướng Song song (Parallel Trends) thỏa mãn, hãy tính ước lượng DID (τ_DID).`,
          en: `A green-tax policy is rolled out to a Treated group. Mean productivity moves from ${tPre} (pre) to ${tPost} (post) in the Treated group, and from ${cPre} (pre) to ${cPost} (post) in the Control group. Assuming Parallel Trends holds, compute the 2x2 DID estimate.`,
          zh: `某绿色税收政策在干预组实施。政策前后平均生产率：干预组由 ${tPre} 升至 ${tPost}，对照组由 ${cPre} 升至 ${cPost}。假定平行趋势假设成立，请计算 2×2 双重差分估计值 (DID)。`,
        }),
        answer: trueTau,
        decimals: 1,
        unit: "",
        hint: pickTri(lang, {
          vi: "Công thức: τ_DID = (Y_T,Post − Y_T,Pre) − (Y_C,Post − Y_C,Pre).",
          en: "Formula: DID = (Y_T,Post - Y_T,Pre) - (Y_C,Post - Y_C,Pre).",
          zh: "公式：DID = (干预组后 - 干预组前) - (对照组后 - 对照组前)。",
        }),
        steps: [
          `ΔTreated = ${tPost} − ${tPre} = ${tPost - tPre}`,
          `ΔControl = ${cPost} − ${cPre} = ${cPost - cPre}`,
          `τ_DID = ${tPost - tPre} − ${cPost - cPre} = ${trueTau}`,
        ],
        trap: pickTri(lang, {
          vi: "Lỗi chí mạng: chỉ lấy Trước–Sau của nhóm Can thiệp (${tPost - tPre}) mà không trừ đi xu hướng chung của nhóm Đối chứng (${cPost - cPre}), làm thổi phồng tác động chính sách.",
          en: "Fatal trap: taking only the Treated before-after difference without subtracting the Control group's secular trend, which severely biases the policy effect.",
          zh: "致命误区：仅计算干预组前后差值而未减去对照组的自然时间趋势，会导致政策效应被严重高估。",
        }),
      };
    },
  },
  {
    id: "prob-cohens-d",
    paradigm: "quantitative",
    difficulty: "foundation",
    title: {
      vi: "Tính Cỡ hiệu ứng Chuẩn hóa Cohen's d cho Thí nghiệm 2 Nhóm",
      en: "Compute Standardized Effect Size (Cohen's d) for Two-Group Experiment",
      zh: "计算两组实验的标准化效应量 Cohen's d",
    },
    dictionarySlug: "cohens-d",
    labHref: "/thi-nghiem/phan-tich-tuong-tac",
    build: (seed, lang) => {
      const r = rngFromSeed(seed);
      const mCtrl = roundTo(pickInt(r, 32, 46) / 10, 1);
      const diff = roundTo(pickInt(r, 4, 14) / 10, 1);
      const mTreat = roundTo(mCtrl + diff, 1);
      const sdPool = roundTo(pickInt(r, 10, 18) / 10, 1);
      const d = roundTo(diff / sdPool, 2);
      return {
        prompt: pickTri(lang, {
          vi: `Trong một thí nghiệm hành vi ngẫu nhiên hai nhóm (n1 = n2 = 120), điểm ý định mua trung bình của nhóm Can thiệp là M1 = ${mTreat}, nhóm Đối chứng là M0 = ${mCtrl}, với độ lệch chuẩn gộp SD_pooled = ${sdPool}. Hãy tính cỡ hiệu ứng Cohen's d (làm tròn 2 chữ số thập phân).`,
          en: `In a randomized two-group behavioral experiment (n1 = n2 = 120), purchase intention averages M1 = ${mTreat} (Treatment) vs. M0 = ${mCtrl} (Control), with pooled SD = ${sdPool}. Compute Cohen's d, rounded to 2 decimal places.`,
          zh: `在一项随机双组行为实验中（n1 = n2 = 120），实验组购买意愿均值为 M1 = ${mTreat}，对照组为 M0 = ${mCtrl}，合并标准差 SD_pooled = ${sdPool}。请计算 Cohen's d（保留 2 位小数）。`,
        }),
        answer: d,
        decimals: 2,
        unit: "",
        hint: pickTri(lang, {
          vi: "Công thức: Cohen's d = (M1 − M0) / SD_pooled.",
          en: "Formula: Cohen's d = (M1 - M0) / SD_pooled.",
          zh: "公式：Cohen's d = (M1 - M0) / SD_pooled。",
        }),
        steps: [
          `M1 − M0 = ${mTreat} − ${mCtrl} = ${diff}`,
          `d = ${diff} / ${sdPool} = ${d}`,
        ],
        trap: pickTri(lang, {
          vi: "Chuẩn APA 7th bắt buộc báo cáo Effect Size (d, ηp², f²) kèm khoảng tin cậy 95% chứ không chỉ báo cáo mỗi p-value.",
          en: "APA 7th JARS mandates reporting effect sizes (d, partial eta-squared, f^2) alongside 95% CIs rather than p-values alone.",
          zh: "APA 7th 规范要求必须同时报告效应量（d、ηp²、f²）及其 95% 置信区间，不能只汇报 p 值。",
        }),
      };
    },
  },
  {
    id: "prob-interaction-16x",
    paradigm: "causal",
    difficulty: "doctoral-q1",
    title: {
      vi: "Tính Cỡ mẫu Tương tác 2×2 (Quy tắc 4× Crossover & 16× Attenuation)",
      en: "2x2 Factorial Interaction Sample Size (4x Crossover & 16x Attenuation Rule)",
      zh: "2×2 因子交互效应样本量计算（4 倍交叉与 16 倍衰减法则）",
    },
    dictionarySlug: "sample-size-determination-via-power-analysis",
    labHref: "/thi-nghiem/ma-tran-thiet-ke",
    build: (seed, lang) => {
      const r = rngFromSeed(seed);
      const isAttenuation = pickInt(r, 0, 1) === 1;
      const baseCellN = pickInt(r, 35, 65);
      const mult = isAttenuation ? 16 : 4;
      const totalPerCell = baseCellN * mult;
      const totalN = totalPerCell * 4;
      return {
        prompt: pickTri(lang, {
          vi: `Một thí nghiệm cơ bản 2 nhóm cần n = ${baseCellN} người/nhóm (tổng ${baseCellN * 2} người) để đạt Power 80% cho hiệu ứng chính. Nếu bạn mở rộng thành thiết kế giai thừa 2×2 giữa các nhóm (4 ô) để kiểm định hiệu ứng tương tác dạng ${isAttenuation ? "suy giảm một phần 50% (Partial Attenuation — quy tắc 16× của Gelman 2018)" : "triệt tiêu hoàn toàn / đảo chiều (Knockout / Crossover — quy tắc 4× của Simonsohn 2014)"}, hãy tính TỔNG cỡ mẫu N toàn thí nghiệm (cả 4 ô)?`,
          en: `A baseline two-group experiment requires n = ${baseCellN} per cell for 80% power on a main effect. Expanding to a 2x2 between-subjects factorial design (4 cells) to test a ${isAttenuation ? "50% partial attenuation interaction (Gelman 2018 16x rule per cell)" : "knockout / crossover interaction (Simonsohn 2014 4x rule per cell)"}, what is the TOTAL required sample size N across all 4 cells?`,
          zh: `某双组主效应实验需每组 n = ${baseCellN} 人以达到 80% 统计功效。若扩展为 2×2 组间因子设计（共 4 个实验单元）以检验${isAttenuation ? "50% 部分衰减交互效应（Gelman 2018 单组 16 倍法则）" : "完全抵消/交叉交互效应（Simonsohn 2014 单组 4 倍法则）"}，全实验 4 个单元总共需要多少样本量 N？`,
        }),
        answer: totalN,
        decimals: 0,
        unit: pickTri(lang, { vi: "người", en: "participants", zh: "人" }),
        hint: pickTri(lang, {
          vi: `Cỡ mẫu mỗi ô = n_gốc × ${mult}; Tổng N (4 ô) = 4 × Cỡ mẫu mỗi ô.`,
          en: `Per-cell N = base_n * ${mult}; Total N (4 cells) = 4 * Per-cell N.`,
          zh: `单单元样本量 = 基础单组 n × ${mult}；总样本量 N = 4 × 单单元样本量。`,
        }),
        steps: [
          `Per-cell N = ${baseCellN} × ${mult} = ${totalPerCell}`,
          `Total N (4 cells) = ${totalPerCell} × 4 = ${totalN}`,
        ],
        trap: pickTri(lang, {
          vi: "Rất nhiều nghiên cứu sinh chỉ lấy cỡ mẫu của 1 hiệu ứng chính rồi chia làm 4 ô — dẫn đến thí nghiệm thiếu công suất trầm trọng (< 15% power) và bị Reviewer 2 từ chối ngay.",
          en: "Many researchers power a 2x2 study using a 2-group main-effect formula and split N across 4 cells, leaving interaction power below 15%.",
          zh: "常见硬伤：直接套用双组主效应公式估算样本量再均分给 4 个单元，导致交互项统计功效跌破 15%。",
        }),
      };
    },
  },
  {
    id: "prob-cochran-n",
    paradigm: "quantitative",
    difficulty: "intermediate",
    title: {
      vi: "Tính Cỡ mẫu Tối thiểu theo Công thức Cochran (Tổng thể Chưa biết Quy mô)",
      en: "Minimum Sample Size via Cochran's Formula (Unknown Population)",
      zh: "未知总体规模下的 Cochran 最小样本量公式计算",
    },
    dictionarySlug: "sample-size-determination-via-power-analysis",
    labHref: "/phuong-phap-nghien-cuu/tinh-co-mau",
    build: (seed, lang) => {
      const r = rngFromSeed(seed);
      const ePct = pickInt(r, 4, 6); // 4%, 5%, 6%
      const e = ePct / 100;
      const p = pickInt(r, 0, 1) === 0 ? 0.5 : 0.4;
      const z = 1.96;
      const rawN = (z * z * p * (1 - p)) / (e * e);
      const n = Math.ceil(rawN);
      return {
        prompt: pickTri(lang, {
          vi: `Khảo sát một tổng thể lớn chưa biết quy mô với độ tin cậy 95% (Z = 1.96), tỷ lệ ước lượng p = ${p}, và sai số cho phép e = ${ePct}% (${e}). Theo công thức Cochran, cỡ mẫu tối thiểu n (làm tròn lên số nguyên) là bao nhiêu?`,
          en: `Surveying a large unknown population at 95% confidence (Z = 1.96), estimated proportion p = ${p}, and margin of error e = ${ePct}% (${e}). Using Cochran's formula, what is the minimum sample size n (rounded up to an integer)?`,
          zh: `对未知规模的总体进行抽样调查，置信水平 95%（Z = 1.96），估计比例 p = ${p}，允许抽样误差 e = ${ePct}%（${e}）。按 Cochran 公式，最小样本量 n（向上取整）是多少？`,
        }),
        answer: n,
        decimals: 0,
        unit: pickTri(lang, { vi: "phiếu", en: "respondents", zh: "份" }),
        hint: pickTri(lang, {
          vi: "Công thức Cochran: n = Z² · p · (1 − p) / e².",
          en: "Cochran's formula: n = Z^2 * p * (1 - p) / e^2.",
          zh: "Cochran 公式：n = Z² · p · (1 - p) / e²。",
        }),
        steps: [
          `Z² = 1.96² = 3.8416; p(1 − p) = ${roundTo(p * (1 - p), 4)}`,
          `e² = ${e}² = ${roundTo(e * e, 6)}`,
          `n = (3.8416 × ${roundTo(p * (1 - p), 4)}) / ${roundTo(e * e, 6)} = ${roundTo(rawN, 2)} => ${n}`,
        ],
        trap: pickTri(lang, {
          vi: "Công thức Cochran chỉ dùng cho ước lượng tỷ lệ mô tả; nếu kiểm định mô hình hồi quy / SEM / thí nghiệm, bạn phải dùng Power Analysis (G*Power).",
          en: "Cochran's formula applies only to descriptive proportions; for regression, SEM, or factorial experiments, a-priori Power Analysis (G*Power) is required.",
          zh: "Cochran 公式仅适用于描述性比例估计；若用于回归、SEM 或实验假设检验，必须采用事前功效分析（G*Power）。",
        }),
      };
    },
  },
  {
    id: "prob-spearman-brown",
    paradigm: "quantitative",
    difficulty: "intermediate",
    title: {
      vi: "Tính Độ tin cậy Phân nửa (Spearman-Brown Prophecy Formula)",
      en: "Split-Half Reliability via Spearman-Brown Prophecy Formula",
      zh: "使用 Spearman-Brown 预测公式计算折半信度",
    },
    dictionarySlug: "cronbachs-alpha",
    labHref: "/phuong-phap-nghien-cuu/kiem-toan-csv",
    build: (seed, lang) => {
      const r = rngFromSeed(seed);
      const rHalf = roundTo(pickInt(r, 55, 82) / 100, 2);
      const rSb = roundTo((2 * rHalf) / (1 + rHalf), 3);
      return {
        prompt: pickTri(lang, {
          vi: `Một thang đo 2 biến quan sát (2-item scale) có hệ số tương quan Pearson giữa hai câu hỏi là r = ${rHalf}. Theo khuyến nghị của Eisinga et al. (2013), hãy tính hệ số tin cậy Spearman-Brown r_SB thay cho Cronbach's Alpha (làm tròn 3 chữ số thập phân).`,
          en: `A 2-item scale exhibits a Pearson correlation of r = ${rHalf} between its two items. Following Eisinga et al. (2013), compute the Spearman-Brown reliability coefficient r_SB instead of Cronbach's alpha (round to 3 decimal places).`,
          zh: `某双题项量表（2-item scale）两题项间的皮尔逊相关系数为 r = ${rHalf}。依据 Eisinga 等（2013）建议，请计算 Spearman-Brown 信度系数 r_SB（保留 3 位小数）。`,
        }),
        answer: rSb,
        decimals: 3,
        unit: "",
        hint: pickTri(lang, {
          vi: "Công thức Spearman-Brown cho k = 2: r_SB = (2 · r) / (1 + r).",
          en: "Spearman-Brown formula (k = 2): r_SB = (2 * r) / (1 + r).",
          zh: "Spearman-Brown 公式（k = 2）：r_SB = (2 · r) / (1 + r)。",
        }),
        steps: [
          `2 · r = 2 × ${rHalf} = ${roundTo(2 * rHalf, 4)}`,
          `1 + r = ${roundTo(1 + rHalf, 4)}`,
          `r_SB = ${roundTo(2 * rHalf, 4)} / ${roundTo(1 + rHalf, 4)} = ${rSb}`,
        ],
        trap: pickTri(lang, {
          vi: "Với thang đo chỉ có 2 biến quan sát, Cronbach's Alpha thường đánh giá thấp độ tin cậy thực; tạp chí Q1 khuyến nghị báo cáo hệ số Spearman-Brown.",
          en: "For 2-item scales, Cronbach's alpha underestimates reliability unless items are strictly tau-equivalent; Q1 journals prefer Spearman-Brown.",
          zh: "对于仅含 2 个题项的量表，Cronbach's Alpha 常低估真实信度，Q1 期刊更推荐报告 Spearman-Brown 系数。",
        }),
      };
    },
  },
];

export function buildResearchProblem(
  templateId: string,
  seed: number,
  lang: SupportedLanguage,
): BuiltResearchProblem | null {
  const tpl = RESEARCH_PROBLEM_TEMPLATES.find((t) => t.id === templateId);
  if (!tpl) return null;
  const built = tpl.build(seed, lang);
  return {
    templateId: tpl.id,
    seed,
    paradigm: tpl.paradigm,
    difficulty: tpl.difficulty,
    title: pickTri(lang, tpl.title),
    dictionarySlug: tpl.dictionarySlug,
    labHref: tpl.labHref,
    ...built,
  };
}

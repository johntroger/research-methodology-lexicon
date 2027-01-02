/* ==========================================================================
 * 1. CONTENT VALIDITY (I-CVI, CVR, COLQUITT p_sa & c_sv) & JANGLE CHECK
 * ========================================================================== */

export interface ContentValInput {
  expertsN: number;
  relevantCount: number; // for I-CVI & Lawshe CVR
  judgesN: number; // for Colquitt Q-sort (e.g. 30)
  correctAssignNc: number;
  highestWrongNo: number;
}

export interface ContentValOutput {
  icvi: number;
  cvr: number;
  psa: number;
  csv: number;
  icviPass: boolean;
  colquittGradeVi: string;
  colquittGradeEn: string;
  colquittGradeZh: string;
}

export function computeContentValidity(inp: ContentValInput): ContentValOutput {
  const N = Math.max(3, inp.expertsN);
  const ne = Math.max(0, Math.min(N, inp.relevantCount));
  const icvi = Number((ne / N).toFixed(3));
  const cvr = Number(((ne - N / 2) / (N / 2)).toFixed(3));

  const J = Math.max(5, inp.judgesN);
  const nc = Math.max(0, Math.min(J, inp.correctAssignNc));
  const no = Math.max(0, Math.min(J - nc, inp.highestWrongNo));
  const psa = Number((nc / J).toFixed(3));
  const csv = Number(((nc - no) / J).toFixed(3));

  let colquittGradeVi = "Yếu — Cần viết lại câu hỏi";
  let colquittGradeEn = "Weak — Revise or drop item";
  let colquittGradeZh = "偏弱 — 建议重写或剔除题项";

  if (psa >= 0.91 && csv >= 0.81) {
    colquittGradeVi = "Rất mạnh (Very Strong — Chuẩn Colquitt et al., 2019)";
    colquittGradeEn = "Very Strong (Colquitt et al., 2019 benchmark)";
    colquittGradeZh = "极强（Very Strong — Colquitt et al., 2019 最高基准）";
  } else if (psa >= 0.82 && csv >= 0.61) {
    colquittGradeVi = "Mạnh (Strong — Đạt chuẩn Q1)";
    colquittGradeEn = "Strong (Meets Q1 standard)";
    colquittGradeZh = "强（Strong — 符合 Q1 标准）";
  } else if (psa >= 0.72 && csv >= 0.41) {
    colquittGradeVi = "Trung bình (Moderate — Nên tinh chỉnh câu chữ)";
    colquittGradeEn = "Moderate — Consider tightening wording";
    colquittGradeZh = "中等（Moderate — 建议微调措辞）";
  }

  return {
    icvi,
    cvr,
    psa,
    csv,
    icviPass: icvi >= 0.78,
    colquittGradeVi,
    colquittGradeEn,
    colquittGradeZh,
  };
}

export function computeLexicalJangleOverlap(newScaleText: string, orbitingScaleText: string): number {
  const tokenize = (s: string) =>
    new Set(
      s
        .toLowerCase()
        .replace(/[^a-z0-9\u00c0-\u1ef9\u4e00-\u9fff\s]/g, " ")
        .split(/\s+/)
        .filter((w) => w.length >= 3)
    );
  const a = tokenize(newScaleText);
  const b = tokenize(orbitingScaleText);
  if (a.size === 0 || b.size === 0) return 0;
  let inter = 0;
  for (const w of a) if (b.has(w)) inter++;
  const union = new Set([...a, ...b]).size;
  return Number(((inter / Math.max(1, union)) * 100).toFixed(1));
}

export const PYTHON_EMBEDDING_JANGLE_CODE = `# Pre-Fielding Jangle-Fallacy Audit via Sentence Transformers (Python)
from sentence_transformers import SentenceTransformer, util
import numpy as np

model = SentenceTransformer("paraphrase-multilingual-MiniLM-L12-v2")
new_items = [
    "I doubt the accuracy of AI-generated product reviews.",
    "I verify information before trusting AI-created content."
]
orbiting_items = [
    "I am generally skeptical of online advertising claims.",
    "I rarely trust promotional messages on social media."
]
emb_new = model.encode(new_items, convert_to_tensor=True)
emb_orb = model.encode(orbiting_items, convert_to_tensor=True)
within_sim = util.cos_sim(emb_new, emb_new).mean().item()
cross_sim = util.cos_sim(emb_new, emb_orb).mean().item()
print(f"Within-construct cosine: {within_sim:.3f} | Cross-construct cosine: {cross_sim:.3f}")`;

/* ==========================================================================
 * 2. LIVE PSYCHOMETRIC AUDITOR (EFA / CFA / IRT / INVARIANCE)
 * ========================================================================== */

export interface PsychometricInput {
  kmo: number;
  minEfaLoading: number;
  cfaCfi: number;
  cfaRmsea: number;
  omega: number;
  ave: number;
  htmt: number;
  deltaCfiInvariance: number;
  irtDiscrimA: number;
}

export const DEFAULT_PSYCHOMETRIC_INPUT: PsychometricInput = {
  kmo: 0.86,
  minEfaLoading: 0.64,
  cfaCfi: 0.962,
  cfaRmsea: 0.052,
  omega: 0.87,
  ave: 0.61,
  htmt: 0.78,
  deltaCfiInvariance: 0.006,
  irtDiscrimA: 1.45,
};

export interface PsychometricAuditRow {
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

export function auditPsychometrics(p: PsychometricInput): PsychometricAuditRow[] {
  return [
    {
      id: "kmo",
      metric: "EFA KMO",
      value: p.kmo.toFixed(2),
      status: p.kmo >= 0.8 ? "pass" : p.kmo >= 0.7 ? "borderline" : "fail",
      benchmark: "≥ 0.80 (Tốt) / ≥ 0.70 (Chấp nhận)",
      noteVi: p.kmo >= 0.8 ? "Độ tương thích mẫu tuyệt vời cho phân tích nhân tố." : p.kmo >= 0.7 ? "Chấp nhận được; kết hợp kiểm định Bartlett p < .05." : "KHÔNG ĐẠT: Dữ liệu chưa phù hợp chạy EFA.",
      noteEn: p.kmo >= 0.8 ? "Meritorious sampling adequacy for EFA." : p.kmo >= 0.7 ? "Acceptable; verify Bartlett's test p < .05." : "FAIL: Inadequate correlation structure for EFA.",
      noteZh: p.kmo >= 0.8 ? "抽样适度优良，适合开展探索性因子分析。" : p.kmo >= 0.7 ? "尚可接受，须配合 Bartlett 球形检验 p < .05。" : "不达标：数据不适宜运行 EFA。",
      dictSlug: "kaiser-meyer-olkin-kmo",
    },
    {
      id: "efa-load",
      metric: "Min EFA Loading",
      value: p.minEfaLoading.toFixed(2),
      status: p.minEfaLoading >= 0.5 ? "pass" : p.minEfaLoading >= 0.4 ? "borderline" : "fail",
      benchmark: "≥ 0.50 (không cross-loading > 0.30)",
      noteVi: p.minEfaLoading >= 0.5 ? "Đạt ngưỡng tải nhân tố EFA chuẩn Q1." : "Cân nhắc loại mục hỏi tải yếu hoặc kiểm tra cross-loading.",
      noteEn: p.minEfaLoading >= 0.5 ? "Strong EFA primary loading." : "Consider pruning weak or cross-loading items.",
      noteZh: p.minEfaLoading >= 0.5 ? "EFA 主载荷达标。" : "建议排查低载荷或高交叉载荷题项。",
      dictSlug: "exploratory-factor-analysis",
    },
    {
      id: "cfa-fit",
      metric: "CFA Fit (CFI / RMSEA)",
      value: `CFI ${p.cfaCfi.toFixed(3)} · RMSEA ${p.cfaRmsea.toFixed(3)}`,
      status: p.cfaCfi >= 0.95 && p.cfaRmsea <= 0.06 ? "pass" : p.cfaCfi >= 0.9 && p.cfaRmsea <= 0.08 ? "borderline" : "fail",
      benchmark: "CFI ≥ 0.95 · RMSEA ≤ 0.06 (Mẫu 2 độc lập)",
      noteVi: p.cfaCfi >= 0.95 && p.cfaRmsea <= 0.06 ? "Mô hình CFA khớp xuất sắc trên mẫu độc lập." : "Kiểm tra lại cấu trúc nhân tố trên Mẫu 2 (không nối sai số tùy tiện).",
      noteEn: p.cfaCfi >= 0.95 && p.cfaRmsea <= 0.06 ? "Excellent independent-sample CFA fit." : "Review factor structure on Sample 2 without ad-hoc error covariances.",
      noteZh: p.cfaCfi >= 0.95 && p.cfaRmsea <= 0.06 ? "独立样本 CFA 拟合优良。" : "请复查独立样本 CFA 因子结构，切勿盲目添加误差协方差。",
      dictSlug: "confirmatory-factor-analysis",
    },
    {
      id: "omega",
      metric: "McDonald's Omega (ω)",
      value: p.omega.toFixed(2),
      status: p.omega >= 0.7 && p.omega <= 0.95 ? "pass" : "fail",
      benchmark: "0.70 – 0.95 (Ưu tiên hơn Cronbach's α)",
      noteVi: p.omega >= 0.7 && p.omega <= 0.95 ? "Độ tin cậy nhất quán nội tại tối ưu (không cần giả định tau-equivalence)." : "Kiểm tra lại độ tin cậy (< 0.70) hoặc trùng lặp câu hỏi (> 0.95).",
      noteEn: p.omega >= 0.7 && p.omega <= 0.95 ? "Optimal reliability without tau-equivalence assumptions." : "Check low reliability (< 0.70) or item redundancy (> 0.95).",
      noteZh: p.omega >= 0.7 && p.omega <= 0.95 ? "内部一致性信度理想（无需等值载荷假设）。" : "请检查信度偏低（< 0.70）或题项语义冗余（> 0.95）。",
      dictSlug: "mcdonalds-omega-omega-total-hierarchical",
    },
    {
      id: "invariance",
      metric: "Invariance ΔCFI",
      value: `ΔCFI = ${p.deltaCfiInvariance.toFixed(3)}`,
      status: p.deltaCfiInvariance <= 0.01 ? "pass" : "fail",
      benchmark: "ΔCFI ≤ 0.010 (Chen, 2007: Configural → Metric → Scalar)",
      noteVi: p.deltaCfiInvariance <= 0.01 ? "Đạt chuẩn bất biến đo lường đa nhóm (cho phép so sánh trung bình/đường dẫn)." : "Vi phạm bất biến đo lường — kiểm tra Partial Invariance để xác định mục hỏi bị DIF.",
      noteEn: p.deltaCfiInvariance <= 0.01 ? "Measurement invariance supported per Chen (2007)." : "Invariance violated—test partial invariance to locate DIF items.",
      noteZh: p.deltaCfiInvariance <= 0.01 ? "满足跨群组测量不变性（Chen, 2007）。" : "未通过测量不变性，请排查存在 DIF 的题项并检验部分不变性。",
      dictSlug: "measurement-invariance",
    },
    {
      id: "irt",
      metric: "IRT Discrimination (a)",
      value: `a = ${p.irtDiscrimA.toFixed(2)}`,
      status: p.irtDiscrimA >= 0.65 && p.irtDiscrimA <= 3.5 ? "pass" : "borderline",
      benchmark: "a ∈ [0.65, 3.50] (Baker, 2001: Moderate–Very High)",
      noteVi: p.irtDiscrimA >= 0.65 && p.irtDiscrimA <= 3.5 ? "Khả năng phân biệt của mục hỏi theo GRM ở mức tốt–cao." : "a < 0.65 phân biệt yếu (nên loại khi rút gọn thang đo); a > 3.5 cảnh báo lặp ý.",
      noteEn: p.irtDiscrimA >= 0.65 && p.irtDiscrimA <= 3.5 ? "Good-to-high GRM item discrimination (Baker, 2001)." : "a < 0.65 indicates weak discrimination; a > 3.5 flags local dependence.",
      noteZh: p.irtDiscrimA >= 0.65 && p.irtDiscrimA <= 3.5 ? "IRT 区分度参数处于优良区间（Baker, 2001）。" : "a < 0.65 区分力偏弱，a > 3.5 提示可能存在局部依赖。",
      dictSlug: "graded-response-model-grm",
    },
  ];
}

/* ==========================================================================
 * 3. 3-SAMPLE ROADMAP & AI GOVERNANCE FOR SCALE DEVELOPMENT
 * ========================================================================== */

export const SCALE_AI_GOVERNANCE = [
  {
    zone: "green" as const,
    taskVi: "Mở rộng diễn đạt câu hỏi sơ thảo, kiểm tra độ dễ đọc & chạy Embedding cosine lọc Jangle Fallacy",
    taskEn: "Drafting candidate wording variants, readability checks & Embedding Jangle-fallacy screening",
    taskZh: "拓展初稿题项表述、可读性检查与 Sentence Embeddings 排查 Jangle 谬误",
    ruleVi: "Khuyến khích mạnh — giúp sàng lọc câu hỏi trùng lặp ngữ nghĩa ngay trước khi thu dữ liệu.",
    ruleEn: "Strongly encouraged—identifies semantic redundancy prior to costly human data collection.",
    ruleZh: "强烈推荐——在正式调研前低成本识别语义重叠与构念混淆。",
  },
  {
    zone: "yellow" as const,
    taskVi: "Dùng AI mô phỏng Cognitive Pre-test (Silicon Personas) & viết script `psych`/`lavaan`/`mirt`",
    taskEn: "Simulated cognitive wording pre-tests & scripting `psych`/`lavaan`/`mirt` pipelines",
    taskZh: "利用 AI 模拟认知预测试并编写 psych / lavaan / mirt 检验脚本",
    ruleVi: "Chỉ làm bước tiền kiểm định; vẫn BẮT BUỘC có hội đồng chuyên gia người và phỏng vấn thử người thật.",
    ruleEn: "Pilot aid only—human SMEs and real human cognitive debriefing remain mandatory.",
    ruleZh: "仅作前置辅助，正式内容效度评估与试测仍必须由真实人类专家和受访者完成。",
  },
  {
    zone: "red" as const,
    taskVi: "Thay hội đồng chuyên gia bằng LLM để tính CVI / p_sa hoặc dùng dữ liệu giả lập chạy EFA / CFA / IRT",
    taskEn: "Using LLMs to replace human SMEs for CVI/p_sa or using synthetic samples for EFA/CFA/IRT",
    taskZh: "用 LLM 替代人类专家计算 CVI/p_sa 或用合成数据估计 EFA / CFA / IRT 参数",
    ruleVi: "CẤM TUYỆT ĐỐI — làm sai lệch cấu trúc nhân tố thực tế và vi phạm đạo đức khoa học nghiêm trọng.",
    ruleEn: "STRICTLY PROHIBITED—distorts empirical factor structures and constitutes data fabrication.",
    ruleZh: "严禁使用——会严重扭曲真实因子结构并构成学术数据造假。",
  },
];

/* ==========================================================================
 * 4. 6-STAGE AI PROMPT KIT FOR SCALE DEVELOPMENT & IRT
 * ========================================================================== */

export const SCALE_AI_PROMPT_KIT = [
  {
    id: "sc-p1",
    stepVi: "1. Khởi tạo Item Pool & Chống Jangle Fallacy",
    stepEn: "1. Item Pool & Anti-Jangle Audit",
    stepZh: "1. 初始题项池生成与防 Jangle 审计",
    promptVi: `Bạn là chuyên gia trắc lượng tâm lý theo DeVellis & Thorpe (2021) và MacKenzie et al. (2011). Đề tài: [TOPIC].
Dựa trên định nghĩa khái niệm tôi cung cấp, hãy: (1) Đề xuất 12 câu hỏi Likert 5 mức độ rõ nghĩa, đơn ý, dưới 16 từ, không phủ định kép; (2) Chỉ ra 2–3 khái niệm vệ tinh (orbiting constructs) dễ gây Jangle Fallacy cần đưa vào kiểm định phân biệt nội dung theo Colquitt et al. (2019). KHÔNG bịa thang đo hay trích dẫn cũ.`,
    promptEn: `Act as a psychometrician following DeVellis & Thorpe (2021) and MacKenzie et al. (2011). Topic: [TOPIC].
Based on my construct definition: (1) draft 12 concise, single-focus 5-point Likert items (< 16 words, no double negatives); (2) identify 2–3 orbiting constructs posing Jangle-fallacy overlap risks for Colquitt et al. (2019) content validation. Never fabricate citations.`,
    promptZh: `请以遵循 DeVellis & Thorpe (2021) 的心理测量专家身份工作。研究课题：[TOPIC]。
依据我提供的构念定义：（1）草拟 12 道简明单一的 5 点 Likert 备选题项（无双重否定）；（2）指出 2–3 个易引发 Jangle 谬误的邻近构念（Orbiting Constructs），以便开展 Colquitt 等（2019）内容效度检验。严禁虚构文献。`,
  },
  {
    id: "sc-p2",
    stepVi: "2. Script Python Embedding Kiểm tra Trùng lặp Ngữ nghĩa",
    stepEn: "2. Python Embedding Overlap Script",
    stepZh: "2. Python 语义嵌入重叠检验脚本",
    promptVi: `Viết script Python dùng sentence-transformers cho đề tài [TOPIC] để: (1) Tính ma trận tương đồng cosine giữa các item dự thảo của thang đo mới và 2 thang đo vệ tinh; (2) Xuất biểu đồ heatmap phát hiện sớm các item có cross-construct cosine > within-construct cosine trước khi thu thập dữ liệu.`,
    promptEn: `Write a Python script using sentence-transformers for [TOPIC] to compute the cosine similarity matrix between my draft scale items and 2 orbiting scales, plotting a heatmap that flags any item whose cross-construct similarity approaches within-construct similarity.`,
    promptZh: `请针对课题“[TOPIC]”编写基于 sentence-transformers 的 Python 脚本，计算新量表题项与 2 个邻近量表的余弦相似度矩阵并绘制热力图，提前标出跨构念相似度过高的题项。`,
  },
  {
    id: "sc-p3",
    stepVi: "3. Script R: EFA Parallel Analysis (Mẫu 1)",
    stepEn: "3. R Script: EFA & Parallel Analysis (Sample 1)",
    stepZh: "3. R 脚本：平行分析与斜交 EFA（样本 1）",
    promptVi: `Viết script R tái lập (gói psych) cho Mẫu 1 (sample1_efa.csv) của đề tài [TOPIC] gồm: KMO, Bartlett, Horn's Parallel Analysis (fa.parallel), EFA Maximum Likelihood / Principal Axis với xoay xiên Oblimin, tự động lọc mục hỏi có loading < 0.50 hoặc cross-loading > 0.30, và tính McDonald's Omega.`,
    promptEn: `Write a reproducible R script (psych package) for Sample 1 (sample1_efa.csv) on [TOPIC]: KMO, Bartlett's test, Horn's Parallel Analysis, oblique Oblimin EFA, automated flagging of loadings < 0.50 or cross-loadings > 0.30, and McDonald's Omega.`,
    promptZh: `请为课题“[TOPIC]”的探索样本 1（sample1_efa.csv）编写 R（psych）脚本：执行 KMO、Bartlett、Horn 平行分析、Oblimin 斜交 EFA，自动标记载荷 < 0.50 或交叉载荷 > 0.30 的题项并计算 McDonald's ω。`,
  },
  {
    id: "sc-p4",
    stepVi: "4. Script R: CFA MLR & Bất biến Đo lường (Mẫu 2)",
    stepEn: "4. R Script: MLR CFA & Invariance (Sample 2)",
    stepZh: "4. R 脚本：稳健 CFA 与跨群组不变性（样本 2）",
    promptVi: `Viết script R (lavaan + semTools) cho Mẫu 2 độc lập (sample2_cfa.csv) của đề tài [TOPIC] gồm: (1) CFA ước lượng MLR; (2) So sánh mô hình 1 nhân tố vs. đa nhân tố (lavTestLRT); (3) Tính CR, McDonald's ω, AVE, HTMT; (4) Kiểm định Bất biến đo lường đa nhóm Configural → Metric → Scalar kèm ΔCFI và ΔRMSEA.`,
    promptEn: `Write R code (lavaan + semTools) for independent Sample 2 (sample2_cfa.csv) on [TOPIC]: (1) robust MLR CFA; (2) 1-factor vs. multi-factor nested LRT; (3) CR, ω, AVE, HTMT; and (4) Configural → Metric → Scalar multigroup invariance reporting ΔCFI and ΔRMSEA.`,
    promptZh: `请为独立验证样本 2（sample2_cfa.csv）编写 R（lavaan + semTools）脚本：（1）稳健 MLR CFA；（2）单因子与多因子嵌套卡方对比；（3）CR、ω、AVE 与 HTMT；（4）形态 → 度量 → 标量跨群组测量不变性（报告 ΔCFI 与 ΔRMSEA）。`,
  },
  {
    id: "sc-p5",
    stepVi: "5. Script R: IRT Graded Response Model (`mirt`)",
    stepEn: "5. R Script: IRT Graded Response Model (`mirt`)",
    stepZh: "5. R 脚本：IRT 等级反应模型（mirt）",
    promptVi: `Viết script R (gói mirt) chạy mô hình Graded Response Model (GRM) cho thang đo Likert của đề tài [TOPIC], xuất bảng tham số độ phân biệt (a) và độ khó ngưỡng (b1..b4), vẽ Item Characteristic Curves (ICC), Test Information Curve (TIC) và kiểm tra DIF giữa hai nhóm giới tính/độ tuổi.`,
    promptEn: `Write R code (mirt package) fitting a Graded Response Model (GRM) for [TOPIC], exporting discrimination (a) and threshold (b1..b4) parameters, plotting Item Characteristic and Test Information Curves, and checking DIF across demographic groups.`,
    promptZh: `请使用 R（mirt 包）针对课题“[TOPIC]”的 Likert 量表拟合等级反应模型（GRM），输出区分度 a 与难度阈值 b1..b4、绘制项目特征曲线（ICC）与测验信息函数（TIC），并执行跨群组 DIF 检验。`,
  },
  {
    id: "sc-p6",
    stepVi: "6. Mẫu Khai báo AI cho Bài báo Phát triển Thang đo",
    stepEn: "6. COPE / APA AI Disclosure for Scale Papers",
    stepZh: "6. 量表开发论文 AI 合规披露模板",
    promptVi: `MẪU KHAI BÁO SỬ DỤNG AI CHO NGHIÊN CỨU PHÁT TRIỂN THANG ĐO — Đề tài: [TOPIC]
"Trong giai đoạn xây dựng bộ mục hỏi sơ thảo, nhóm tác giả sử dụng [Tên mô hình AI, phiên bản, tháng/năm] để kiểm tra độ rõ ngôn từ và dùng mô hình Sentence Embeddings cục bộ để sàng lọc sơ bộ nguy cơ trùng lặp ngữ nghĩa (Jangle Fallacy). Toàn bộ quy trình thẩm định nội dung định lượng (CVI / Colquitt p_sa, c_sv) đều do hội đồng chuyên gia người thực hiện độc lập, và 100% dữ liệu thực nghiệm của các mẫu EFA, CFA, IRT và Nomological đều thu thập từ người tham gia thật."`,
    promptEn: `AI DISCLOSURE TEMPLATE FOR SCALE DEVELOPMENT — Topic: [TOPIC]
"During initial item-pool refinement, the authors used [Model Name, Version, Month/Year] for wording clarity audits and local Sentence Embeddings to pre-screen semantic overlap (Jangle Fallacy). All formal content validation (CVI / Colquitt p_sa, c_sv) was performed independently by human subject-matter experts, and 100% of empirical data across EFA, CFA, IRT, and nomological samples were collected from real human participants."`,
    promptZh: `量表开发研究人工智能使用披露模板 — 课题：[TOPIC]
“在初始题项池草拟阶段，作者仅有限使用 [AI 模型名称、版本号、年月] 进行措辞清晰度审查，并采用本地语义嵌入模型预筛构念重叠（Jangle 谬误）。全部正式内容效度评定（CVI / Colquitt p_sa、c_sv）均由真实人类专家独立完成，EFA、CFA、IRT 与法理效度验证所需的全部实证数据 100% 采集自真实受访者。”`,
  },
];

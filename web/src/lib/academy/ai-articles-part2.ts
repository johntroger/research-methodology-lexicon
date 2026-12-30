import type { AiResearchArticle } from "./ai-articles-types.ts";

/**
 * Categories 04, 05, 06 (6 Pillar Monographs):
 * - 04: Qualitative Inquiry & LLM-as-a-Coder Validation (2 articles)
 * - 05: Quantitative Analysis, Reproducible Code & Silicon Sampling (2 articles)
 * - 06: Peer Review Red-Teaming, AI Detectors & Q1 Publishing (2 articles)
 */
export const AI_ARTICLES_PART_2: AiResearchArticle[] = [
  /* ----------------------------------------------------------------------- */
  /* ART 07 — Category 04: Qualitative & LLM-as-a-Coder                      */
  /* ----------------------------------------------------------------------- */
  {
    id: "ai-art-07",
    slug: "llm-as-a-coder-ma-hoa-dinh-tinh-va-krippendorff-alpha",
    category: "ai-qualitative-coding",
    paradigm: "qualitative",
    level: "phd",
    readingTimeMin: 11,
    publishedAt: "2026-12-26",
    updatedAt: "2026-12-30",
    title: {
      vi: "LLM-as-a-Coder trong Mã hóa Định tính & Phân tích Nội dung: Thiết kế Codebook, Few-Shot & Kiểm định Độ tin cậy (κ, α)",
      en: "LLM-as-a-Coder for Qualitative & Content Analysis: Codebook Design, Few-Shot Anchoring & Inter-Coder Reliability (κ, α)",
      zh: "质性与内容分析中的 LLM-as-a-Coder：编码手册设计、少样本锚定与编码员间信度（κ, α）验证",
    },
    abstractSummary: {
      vi: "Hướng dẫn quy trình sử dụng LLM như một mã hóa viên thứ hai (Second Coder) trong phân tích nội dung và mã hóa suy diễn, cách đo độ đồng thuận giữa Người và AI bằng Cohen's Kappa và Krippendorff's Alpha (α ≥ 0.80), và giới hạn trong nghiên cứu quy nạp sâu (Gioia).",
      en: "Shows how to deploy LLMs as an audited second coder in deductive content analysis, validate human-LLM agreement via Cohen's kappa and Krippendorff's alpha (alpha >= 0.80), and respect inductive qualitative boundaries.",
      zh: "系统介绍在演绎式内容分析中将 LLM 作为辅助第二编码员的规范流程，如何采用 Cohen's Kappa 与 Krippendorff's Alpha（α ≥ 0.80）检验人机一致性，并界定其在深度归纳质性研究中的适用边界。",
    },
    directAnswer: {
      vi: "LLM có thể đạt độ đồng thuận tương đương hoặc vượt trợ lý nghiên cứu con người trong mã hóa suy diễn (deductive coding) khi có Sổ tay mã hóa (Codebook) tường minh (Gilardi et al., 2023, PNAS). Để được tạp chí Q1 chấp nhận, tác giả bắt buộc phải (1) để con người mã hóa độc lập một tập vàng (Gold-Standard Set, tối thiểu 10–20% mẫu), (2) báo cáo Cohen's κ hoặc Krippendorff's α ≥ 0.80 giữa Người và LLM, và (3) tự giải quyết toàn bộ trường hợp bất đồng.",
      en: "With an explicit codebook, LLMs can match or surpass crowd coders in deductive text annotation (Gilardi et al., 2023, PNAS). Q1 acceptance requires three safeguards: (1) an independently human-coded gold-standard subset (10–20% of corpus), (2) reported human-LLM Cohen's kappa or Krippendorff's alpha >= 0.80, and (3) human adjudication of disagreements.",
      zh: "在具备清晰编码手册的演绎式文本标注中，大语言模型的一致性可媲美甚至超过人工众包编码员（Gilardi et al., 2023, PNAS）。要通过 Q1 审稿，须满足三项硬要求：（1）独立人工标注 10%–20% 黄金验证集；（2）报告人机 Cohen's κ 或 Krippendorff's α ≥ 0.80；（3）由人类研究者仲裁全部编码分歧。",
    },
    executiveTakeaways: [
      {
        vi: "Phân biệt rõ: LLM rất mạnh ở Mã hóa Suy diễn có Codebook sẵn (Deductive Content Analysis), nhưng KHÔNG thể thay thế trực giác diễn giải của con người trong Mã hóa Quy nạp sâu kiểu Gioia hay Dân tộc học.",
        en: "LLMs excel at deductive codebook annotation, but cannot replace human interpretive reflexivity in deep inductive Gioia or ethnographic fieldwork.",
        zh: "须严格区分：LLM 擅长基于既定编码手册的演绎标注，但无法替代人类在 Gioia 归纳扎根或民族志田野中的深度阐释反思。",
      },
      {
        vi: "Krippendorff's α là chỉ số ưu tiên hàng đầu vì xử lý được nhiều mã hóa viên (Người 1 + Người 2 + LLM), dữ liệu thiếu và cả thang đo định danh/thứ bậc.",
        en: "Krippendorff's alpha is preferred because it accommodates multiple coders (Human 1 + Human 2 + LLM), missing entries, and nominal/ordinal scales.",
        zh: "Krippendorff's α 为首选信度指标，因其同时兼容多位编码员（人 1 + 人 2 + LLM）、缺失值以及定类/定序量表。",
      },
    ],
    comparisonTable: {
      caption: {
        vi: "Bảng 1. Ngưỡng Kiểm định Độ tin cậy Mã hóa Người – LLM (Inter-Coder Reliability Benchmarks)",
        en: "Table 1. Human-LLM Inter-Coder Reliability Thresholds for Q1 Journals",
        zh: "表 1. Q1 期刊人机编码员间信度（ICR）核心判定阈值",
      },
      headers: [
        { vi: "Chỉ số", en: "Metric", zh: "信度指标" },
        { vi: "Ngưỡng chấp nhận tạm (Khám phá)", en: "Tentative / Exploratory", zh: "探索性可接受阈值" },
        { vi: "Ngưỡng chuẩn Q1 (Kết luận)", en: "Q1 Confirmatory Standard", zh: "Q1 正式发表标准" },
      ],
      rows: [
        [
          { vi: "Krippendorff's Alpha (α)", en: "Krippendorff's Alpha (alpha)", zh: "克里彭多夫信度 Krippendorff's α" },
          { vi: "0.67 ≤ α < 0.80", en: "0.67 <= alpha < 0.80", zh: "区间 0.67 ≤ α < 0.80" },
          { vi: "α ≥ 0.80 (Krippendorff, 2004)", en: "alpha >= 0.80 (Krippendorff, 2004)", zh: "标准 α ≥ 0.80（Krippendorff, 2004）" },
        ],
        [
          { vi: "Cohen's Kappa (κ)", en: "Cohen's Kappa (kappa)", zh: "科恩卡帕系数 Cohen's κ" },
          { vi: "0.61 – 0.80 (Substantial)", en: "0.61 – 0.80 (Substantial)", zh: "0.61 – 0.80（高度一致）" },
          { vi: "κ ≥ 0.81 (Almost Perfect)", en: "kappa >= 0.81 (Almost Perfect)", zh: "κ ≥ 0.81（近乎完全一致）" },
        ],
        [
          { vi: "Độ ổn định lặp lại của LLM (Test-Retest)", en: "LLM Intra-Coder Stability", zh: "LLM 内部重测稳定性" },
          { vi: "Chạy 2 lần độc lập ở Temp = 0", en: "2 independent runs at Temp = 0", zh: "Temp = 0 下独立运行 2 次" },
          { vi: "Độ trùng khớp ≥ 95% giữa các lần chạy", en: ">= 95% agreement across repeated runs", zh: "多次运行间一致率 ≥ 95%" },
        ],
      ],
    },
    sections: [
      {
        id: "four-stage-llm-coding",
        heading: {
          vi: "1. Quy trình Mã hóa Người – LLM 4 Bước Đạt Chuẩn Bình duyệt",
          en: "1. Four-Stage Human-LLM Coding Pipeline That Survives Peer Review",
          zh: "1. 经得起顶刊盲审的四步人机协同编码流程",
        },
        leadAnswer: {
          vi: "Quy trình 4 bước gồm: (1) Hai tác giả con người xây Codebook và tự mã hóa 15–20% tập dữ liệu để tạo Tập Vàng (Gold Standard); (2) Chạy LLM trên Tập Vàng với Prompt chứa định nghĩa & ví dụ biên; (3) Tính Krippendorff's α và phân tích Ma trận nhầm lẫn (Confusion Matrix) để hiệu chỉnh Codebook; (4) Chỉ khi α ≥ 0.80 mới triển khai LLM trên phần còn lại kèm kiểm tra ngẫu nhiên 10%.",
          en: "Follow four stages: (1) two humans author the codebook and annotate 15–20% as a Gold Standard; (2) run the LLM on that subset; (3) compute Krippendorff's alpha and inspect the confusion matrix to refine rules; and (4) scale to the full corpus only once alpha >= 0.80, auditing a random 10% slice.",
          zh: "严格执行四步流程：（1）两位人类研究者制定编码手册并独立标注 15%–20% 构建黄金集；（2）在黄金集上试跑 LLM；（3）计算 Krippendorff's α 并审查混淆矩阵以修订规则；（4）仅当 α ≥ 0.80 时才推广至全量数据，并随机抽检 10%。",
        },
        paragraphs: [
          {
            vi: "Không bao giờ dùng LLM tự gán nhãn rồi lại dùng chính LLM đó chấm độ tin cậy của mình — đó là sai lầm vòng tròn (circular validation). Điểm chuẩn bắt buộc phải là sự đồng thuận với mã hóa viên con người độc lập.",
            en: "Never ask the same LLM to self-verify its own labels (circular validation). Reliability must always be benchmarked against independent human ground truth.",
            zh: "绝不能让同一个大语言模型自查自身编码结果（循环验证）；信度基准必须始终锚定于独立的人类真值标注。",
          },
        ],
      },
    ],
    samplePrompt: {
      title: {
        vi: "Prompt Mã hóa Định tính Suy diễn kèm Trích xuất Đoạn bằng chứng (Audit-Ready)",
        en: "Audit-Ready Deductive Qualitative Coding Prompt",
        zh: "可审计的演绎式质性编码提示词模板",
      },
      modelParams: "Temperature: 0.0 | Validation: Gold Standard n >= 100 | Metric: Krippendorff's alpha",
      promptText: {
        vi: "Áp dụng Sổ tay mã hóa sau cho đoạn phỏng vấn [TEXT]. Chỉ gán các mã trong danh sách: [CODE_A: Định nghĩa + tiêu chí loại trừ], [CODE_B: Định nghĩa + tiêu chí loại trừ]. Trả về JSON: {segment_id, assigned_codes: [], verbatim_anchor: 'trích nguyên văn từ [TEXT]', boundary_note: 'nếu nằm ranh giới'}. Không tự tạo mã mới ngoài danh sách.",
        en: "Apply the following codebook to interview excerpt [TEXT]. Assign ONLY from: [CODE_A: definition + exclusion], [CODE_B: definition + exclusion]. Output JSON: {segment_id, assigned_codes: [], verbatim_anchor: 'exact quote from [TEXT]', boundary_note: 'if ambiguous'}. Do not invent codes outside the codebook.",
        zh: "请对访谈片段 [TEXT] 应用以下编码手册，仅限从既定列表中赋码：[CODE_A：定义与排除标准]、[CODE_B：定义与排除标准]。输出 JSON：{segment_id, assigned_codes: [], verbatim_anchor: '原文摘录', boundary_note: '边界存疑说明'}，严禁自造列表外编码。",
      },
      hitlCheck: {
        vi: "Xuất toàn bộ bảng mã hóa của Người và LLM sang R (`irr::kripp.alpha`) hoặc Python để tính chính xác Krippendorff's α và báo cáo trong mục Methods.",
        en: "Export human and LLM label matrices to R (`irr::kripp.alpha`) or Python to compute exact Krippendorff's alpha for the Methods section.",
        zh: "将人工与 LLM 编码矩阵导出至 R（`irr::kripp.alpha`）或 Python 计算精确 Krippendorff's α 并写入方法章节。",
      },
    },
    checklist: [
      {
        vi: "Đã tách riêng Tập Vàng (Gold Standard) do con người mã hóa độc lập trước khi chạy LLM.",
        en: "Independent human-coded Gold Standard established prior to LLM annotation.",
        zh: "在运行 LLM 前已建立独立人工标注的黄金验证集。",
      },
      {
        vi: "Báo cáo đầy đủ Cohen's κ hoặc Krippendorff's α kèm khoảng tin cậy 95% trong mục Methods.",
        en: "Reported human-LLM Cohen's kappa or Krippendorff's alpha with 95% CI in Methods.",
        zh: "在方法部分完整报告人机 Cohen's κ 或 Krippendorff's α 及其 95% 置信区间。",
      },
      {
        vi: "Phân tích lỗi hệ thống (Confusion Matrix) xem LLM có thiên lệch với nhóm thiểu số hoặc sắc thái mỉa mai không.",
        en: "Inspected confusion matrix for systematic LLM bias on sarcasm or minority subgroups.",
        zh: "已审查混淆矩阵，排查 LLM 对反讽语境或少数群体的系统性偏差。",
      },
    ],
    faq: [
      {
        q: {
          vi: "Có thể dùng LLM làm mã hóa viên duy nhất mà không cần người chấm đối chiếu không?",
          en: "Can an LLM serve as the sole coder without human reliability verification?",
          zh: "能否完全由 LLM 充当唯一编码员而省略人工信度核验？",
        },
        a: {
          vi: "Không. Hầu hết tạp chí Q1 sẽ yêu cầu sửa lớn hoặc từ chối ngay nếu không có kiểm định độ đồng thuận với người chấm độc lập trên tập kiểm chứng.",
          en: "No. Nearly all Q1 journals reject or require major revision if LLM annotations lack validation against an independent human-coded subset.",
          zh: "不可以。绝大多数 Q1 期刊若未见到独立人工验证集的一致性报告，将直接要求大修或拒稿。",
        },
      },
      {
        q: {
          vi: "Tỷ lệ phần trăm trùng khớp (Percent Agreement) có thay thế được Krippendorff's α không?",
          en: "Can raw Percent Agreement replace Cohen's kappa or Krippendorff's alpha?",
          zh: "原始一致率（Percent Agreement）能替代 Cohen's κ 或 Krippendorff's α 吗？",
        },
        a: {
          vi: "Không, vì Percent Agreement không hiệu chỉnh xác suất trùng khớp ngẫu nhiên (chance agreement), đặc biệt sai lệch nặng khi một nhãn chiếm 80–90% dữ liệu.",
          en: "No—raw percent agreement ignores chance agreement and severely inflates reliability on imbalanced categories.",
          zh: "不能。原始一致率未校正随机巧合概率，在类别不平衡数据中会严重高估信度。",
        },
      },
      {
        q: {
          vi: "LLM-as-a-Judge trong đánh giá định lượng câu trả lời mở có rủi ro thiên kiến nào?",
          en: "What biases affect LLM-as-a-Judge when scoring open-ended responses?",
          zh: "用 LLM-as-a-Judge 评估开放题答案时有哪些典型偏见？",
        },
        a: {
          vi: "Hai thiên kiến phổ biến nhất là Thiên kiến độ dài (Verbosity Bias — chấm điểm cao hơn cho câu dài) và Thiên kiến vị trí (Position Bias — ưu tiên phương án đứng đầu khi so sánh cặp). Cần đảo thứ tự ngẫu nhiên (position swapping) để khử nhiễu.",
          en: "Verbosity bias (favoring longer answers) and position bias (favoring the first option in pairwise comparison). Always randomize presentation order.",
          zh: "最常见的是“冗长偏见”（偏好更长文本）与“位置偏见”（成对比较时偏好首项），须通过随机调换展示顺序来消除。",
        },
      },
    ],
    keyReferences: [
      {
        apa: "Gilardi, F., Alizadeh, M., & Kubli, M. (2023). ChatGPT outperforms crowd workers for text-annotation tasks. Proceedings of the National Academy of Sciences, 120(30), e2305016120.",
        url: "https://doi.org/10.1073/pnas.2305016120",
      },
      {
        apa: "Krippendorff, K. (2004). Reliability in content analysis: Some common misconceptions and recommendations. Human Communication Research, 30(3), 411–433.",
        url: "https://doi.org/10.1111/j.1468-2958.2004.tb00738.x",
      },
    ],
    dictionarySlugs: [
      "llm-as-a-judge",
      "krippendorffs-alpha",
      "cohens-kappa-coefficient",
      "inter-coder-agreement-rate-benchmark",
    ],
    actionLabHref: "/phuong-phap-nghien-cuu/chon-kiem-dinh",
    actionLabLabel: {
      vi: "Tra cứu Kiểm định Độ tin cậy tại Cây Quyết định",
      en: "Inspect Reliability Tests in Decision Tree",
      zh: "前往统计检验决策树查询信度检验",
    },
  },

  /* ----------------------------------------------------------------------- */
  /* ART 08 — Category 04: Qualitative & LLM-as-a-Coder                      */
  /* ----------------------------------------------------------------------- */
  {
    id: "ai-art-08",
    slug: "ai-trong-nghien-cuu-dinh-tinh-gioia-va-phien-am-phong-van",
    category: "ai-qualitative-coding",
    paradigm: "qualitative",
    level: "masters",
    readingTimeMin: 9,
    publishedAt: "2026-12-27",
    updatedAt: "2026-12-30",
    title: {
      vi: "Ứng dụng AI trong Nghiên cứu Định tính Gioia & Phân tích Chủ đề: Phiên âm, Sàng lọc Mệnh đề Bậc 1 và Bảo toàn Tính Phản tư",
      en: "Using AI Responsibly in Gioia & Thematic Qualitative Research: Transcription, First-Order Screening & Preserving Reflexivity",
      zh: "AI 辅助 Gioia 归纳与主题质性研究：访谈转录、一阶概念初筛与保持研究者反思性",
    },
    abstractSummary: {
      vi: "Phân tích ranh giới nhận thức luận khi đưa AI vào nghiên cứu định tính diễn giải (Interpretivism): cách dùng Whisper phiên âm ngoại tuyến, đối chiếu bảng dữ liệu 3 bậc (1st-order -> 2nd-order -> Aggregate Dimensions) mà không đánh mất giọng nói người trong cuộc.",
      en: "Examines epistemological boundaries when using AI in interpretive qualitative work: offline Whisper transcription, guarding informant voices across Gioia 1st-to-2nd order coding, and documenting reflexivity.",
      zh: "从认识论高度探讨阐释型质性研究中引入 AI 的边界：离线 Whisper 转录、在 Gioia 三阶编码中守住受访者原声，以及规范记录反思性日志。",
    },
    directAnswer: {
      vi: "Trong nghiên cứu định tính diễn giải (Gioia, Grounded Theory, Thematic Analysis), AI chỉ nên đóng vai trò hỗ trợ cơ học — phiên âm ngoại tuyến (Whisper), tìm nhanh đoạn trích dẫn đối lập (negative case search) và kiểm tra tính nhất quán bảng dữ liệu. Quá trình trừu tượng hóa từ Khái niệm bậc 1 (lời người phỏng vấn) lên Chủ đề bậc 2 và Chiều lý thuyết tổng hợp bắt buộc do nhà nghiên cứu con người trực tiếp thực hiện để bảo toàn tính phản tư (Reflexivity).",
      en: "In interpretive qualitative designs (Gioia, Grounded Theory, Reflexive Thematic Analysis), AI should stay strictly mechanical—offline Whisper transcription, negative-case retrieval, and quote-table auditing. Abstracting 1st-order informant terms into 2nd-order theoretical themes must remain human-led to preserve researcher reflexivity.",
      zh: "在阐释型质性研究（Gioia、扎根理论、反思性主题分析）中，AI 仅宜承担机械性辅助——如离线 Whisper 转录、反例片段检索与引文表核对；从受访者一阶原话抽象至二阶理论主题的过程必须由人类研究者主导，以保全反思性（Reflexivity）。",
    },
    executiveTakeaways: [
      {
        vi: "Phiên âm phỏng vấn bằng Whisper chạy cục bộ (offline) vừa đạt độ chính xác cao cho tiếng Việt/Anh/Trung vừa đảm bảo 100% bảo mật dữ liệu IRB.",
        en: "Running open-source Whisper locally provides accurate multilingual transcription while keeping IRB audio 100% offline.",
        zh: "本地离线部署开源 Whisper 模型既能实现高精度多语种访谈转录，又可确保 IRB 录音 100% 不外泄。",
      },
      {
        vi: "Dùng AI để 'tìm bằng chứng phản bác' (Deviant / Negative Case Analysis) trong 200 trang biên bản giúp tăng độ tin cậy (Trustworthiness) theo chuẩn Lincoln & Guba.",
        en: "Using AI to search 200 pages of transcripts for deviant/negative cases strengthens trustworthiness under Lincoln & Guba criteria.",
        zh: "利用 AI 在数百页访谈记录中定向检索反常案例（Negative Cases），可显著增强林肯与古巴标准下的研究可信度。",
      },
    ],
    comparisonTable: {
      caption: {
        vi: "Bảng 1. Ranh giới Sử dụng AI trong Chuỗi Phân tích Định tính Chuẩn Gioia",
        en: "Table 1. Responsible AI Boundaries Across the Gioia Qualitative Workflow",
        zh: "表 1. Gioia 质性分析流程中的 AI 合规使用边界",
      },
      headers: [
        { vi: "Bước phân tích", en: "Qualitative Step", zh: "质性分析步骤" },
        { vi: "AI nên làm", en: "Appropriate AI Assistance", zh: "推荐 AI 辅助" },
        { vi: "Con người bắt buộc làm chủ", en: "Human Researcher Ownership", zh: "人类研究者主导职责" },
      ],
      rows: [
        [
          { vi: "Phiên âm & làm sạch", en: "Transcription & Cleaning", zh: "录音转录与清洗" },
          { vi: "Whisper chạy cục bộ tạo bản nháp có timestamp", en: "Local Whisper draft with timestamps", zh: "本地 Whisper 生成带时间戳初稿" },
          { vi: "Nghe lại sửa thuật ngữ chuyên ngành & xóa định danh", en: "Verify domain jargon & remove identifiers", zh: "回听校对专业术语并完成去标识化" },
        ],
        [
          { vi: "Mã hóa Bậc 1 & Bậc 2", en: "1st & 2nd-Order Coding", zh: "一阶与二阶编码" },
          { vi: "Tìm đoạn tương đồng hoặc bằng chứng phản bác", en: "Retrieve similar passages or negative cases", zh: "检索相似语段或反例证据" },
          { vi: "Đặt tên khái niệm giữ nguyên giọng điệu thực địa", en: "Name constructs preserving informant voice", zh: "凝练概念命名并忠实保留田野语境" },
        ],
        [
          { vi: "Kiến tạo Lý thuyết", en: "Theory Building", zh: "理论建构" },
          { vi: "Kiểm tra tính nhất quán giữa bảng trích dẫn và sơ đồ", en: "Audit alignment between proof quotes & model", zh: "核查证据引文表与理论模型图的一致性" },
          { vi: "Xây dựng cơ chế động & đối thoại với lý thuyết nền", en: "Craft dynamic process model & theory contribution", zh: "构建动态过程模型并与经典理论展开对话" },
        ],
      ],
    },
    sections: [
      {
        id: "preserving-epistemological-integrity",
        heading: {
          vi: "1. Vì sao không nên giao cho LLM 'tự nghĩ ra chủ đề' trong Phân tích Định tính?",
          en: "1. Why Outsourcing Theme Generation to LLMs Undermines Qualitative Rigor",
          zh: "1. 为何不能让大语言模型在质性研究中“自动生成主题”？",
        },
        leadAnswer: {
          vi: "LLM có xu hướng làm phẳng sắc thái địa phương và quy mọi cuộc phỏng vấn về các chủ đề sáo rỗng phổ biến trên Internet (homogenization bias). Trong khi đó, giá trị cốt lõi của nghiên cứu định tính Q1 nằm ở việc phát hiện những mâu thuẫn tinh tế, khoảng lặng và bối cảnh đặc thù chỉ người trực tiếp đi thực địa mới nắm bắt được.",
          en: "LLMs flatten local nuance into generic textbook themes (homogenization bias), whereas Q1 qualitative papers succeed by surfacing subtle tensions, silences, and contextual surprises observed in fieldwork.",
          zh: "大模型倾向于将丰富的本土细节抹平为千篇一律的泛化标签（同质化偏见），而 Q1 质性论文的真正价值在于捕捉田野现场的微妙张力、沉默与意外发现。",
        },
        paragraphs: [
          {
            vi: "Theo Braun & Clarke (2022) về Phân tích Chủ đề Phản tư (Reflexive Thematic Analysis), chủ đề nghiên cứu không 'nằm sẵn trong dữ liệu để máy đào lên', mà được đồng kiến tạo từ sự tương tác sâu giữa nhà nghiên cứu, dữ liệu và khung lý thuyết.",
            en: "As Braun and Clarke (2022) emphasize in Reflexive Thematic Analysis, themes do not passively 'emerge' for a machine to extract; they are actively constructed through researcher-data-theory engagement.",
            zh: "正如 Braun 与 Clarke（2022）在反思性主题分析中所强调的，主题并非被动潜伏在文本中等待机器挖掘，而是研究者与数据、理论深度互动的产物。",
          },
        ],
      },
    ],
    samplePrompt: {
      title: {
        vi: "Prompt Tìm Bằng chứng Phản bác (Negative Case Audit) trên Biên bản Đã Khử Định danh",
        en: "Negative / Deviant Case Retrieval Prompt on De-Identified Transcripts",
        zh: "基于去标识化访谈记录的反常案例（Negative Case）定向检索提示词",
      },
      modelParams: "Mode: Offline Local LLM or ZDR Enterprise API | Temperature: 0.1",
      promptText: {
        vi: "Giả thuyết sơ bộ từ thực địa của tôi là: '[MÔ TẢ MẪU HÌNH CHÍNH]'. Hãy đọc toàn bộ biên bản đã khử định danh đính kèm và CHỈ liệt kê các đoạn trích dẫn nguyên văn (kèm mã người trả lời `[Pxx]`) đi NGƯỢC LẠI, đặt ngoại lệ, hoặc làm phức tạp hóa giả thuyết trên. Không tóm tắt chung chung.",
        en: "My preliminary fieldwork pattern is: '[DESCRIBE EMERGING THEME]'. Inspect the de-identified transcript and list ONLY verbatim quotes (with `[Pxx]` IDs) that contradict, qualify, or complicate this pattern. Do not produce generic summaries.",
        zh: "我的初步田野发现为：“[描述初步主题]”。请审阅附带的去标识化访谈记录，仅列出与该发现相矛盾、构成例外或使其复杂化的受访者原句摘录（附 `[Pxx]` 编号），不要做泛泛总结。",
      },
      hitlCheck: {
        vi: "Đọc lại ngữ cảnh đầy đủ trước và sau mỗi đoạn phản bác trong biên bản gốc để kiểm tra xem đó là ngoại lệ lý thuyết hay do hiểu nhầm câu hỏi phỏng vấn.",
        en: "Re-read surrounding paragraphs of every retrieved quote in the original transcript to distinguish genuine theoretical boundary conditions from interview misunderstandings.",
        zh: "回到原始记录通读每条反例原句的上下文，甄别其究竟是理论边界条件还是访谈提问误解。",
      },
    },
    checklist: [
      {
        vi: "Đã chạy phiên âm cục bộ (hoặc xóa toàn bộ danh tính) trước khi phân tích văn bản.",
        en: "Audio transcribed locally or fully de-identified before any text analysis.",
        zh: "已在本地完成录音转录或彻底去标识化后再行文本处理。",
      },
      {
        vi: "Tất cả Khái niệm Bậc 1 và Chủ đề Bậc 2 đều có chuỗi trích dẫn nguyên văn đối chiếu được.",
        en: "Every 1st-order concept and 2nd-order theme links back to verified informant quotes.",
        zh: "所有一阶概念与二阶主题均对应可核查的受访者原话。",
      },
      {
        vi: "Đã thực hiện kiểm tra Bằng chứng Phản bác (Negative Case Analysis) và ghi nhật ký phản tư.",
        en: "Negative case analysis conducted and reflexivity memo documented.",
        zh: "已完成反常案例检验并留存研究者反思备忘录。",
      },
    ],
    faq: [
      {
        q: {
          vi: "Phần mềm phân tích định tính (NVivo, ATLAS.ti, MAXQDA) hiện đã tích hợp AI — có hợp lệ không?",
          en: "Are built-in AI features in NVivo, ATLAS.ti, and MAXQDA accepted by Q1 journals?",
          zh: "NVivo、ATLAS.ti、MAXQDA 内置的 AI 编码功能被 Q1 期刊认可吗？",
        },
        a: {
          vi: "Hợp lệ nếu bạn tuân thủ 2 điều kiện: (1) cấu hình tuân thủ quyền riêng tư IRB và (2) coi gợi ý mã của AI là bước nháp, báo cáo rõ quy trình con người rà soát lại toàn bộ cây mã hóa.",
          en: "Yes, provided you satisfy IRB privacy requirements and treat AI code suggestions strictly as drafts fully audited by human researchers.",
          zh: "只要满足两项前提即合规：（1）符合 IRB 隐私合规配置；（2）将 AI 生成编码视为初稿，并在文中写明人工全面复审编码树的流程。",
        },
      },
      {
        q: {
          vi: "Có nên dùng AI dịch toàn bộ biên bản phỏng vấn tiếng Việt sang tiếng Anh rồi mới mã hóa?",
          en: "Should I machine-translate non-English transcripts into English before coding?",
          zh: "是否应该先用 AI 将非英语访谈记录全部翻译成英文再进行编码？",
        },
        a: {
          vi: "Không nên. Chuẩn định tính khuyến nghị mã hóa trực tiếp trên ngôn ngữ gốc của người tham gia để giữ trọn ẩn dụ văn hóa, và chỉ dịch (kèm back-translation kiểm chứng) các đoạn trích dẫn đưa vào bài báo.",
          en: "Avoid doing so. Qualitative best practice recommends coding in the original informant language to preserve cultural idioms, translating only selected proof quotes with back-translation checks.",
          zh: "不建议。质性研究规范推荐在受访者母语文本上直接编码以保留文化隐喻，仅对拟选入论文的证据引文进行翻译并实施回译校对。",
        },
      },
      {
        q: {
          vi: "Làm sao chứng minh tính phản tư (Reflexivity) khi có dùng công cụ AI hỗ trợ?",
          en: "How do I demonstrate reflexivity when using AI support tools?",
          zh: "使用 AI 辅助工具时如何向审稿人展现研究者的反思性？",
        },
        a: {
          vi: "Trình bày ngắn gọn trong mục Methods/Trustworthiness: AI chỉ hỗ trợ tổ chức dữ liệu và tìm bằng chứng đối lập, còn tác giả tự lập sổ nhật ký phân tích (analytical memos) và thảo luận chéo giữa các đồng tác giả.",
          en: "Document in Methods/Trustworthiness that AI handled data organization and deviant-case retrieval while authors authored analytical memos and peer-debriefed every theme.",
          zh: "在方法与可信度章节中说明：AI 仅承担语料整理与反例检索，而分析备忘录撰写与主题同行研讨均由人类作者团队独立完成。",
        },
      },
    ],
    keyReferences: [
      {
        apa: "Gioia, D. A., Corley, K. G., & Hamilton, A. L. (2013). Seeking qualitative rigor in inductive research: Notes on the Gioia methodology. Organizational Research Methods, 16(1), 15–31.",
        url: "https://doi.org/10.1177/1094428112452151",
      },
      {
        apa: "Braun, V., & Clarke, V. (2022). Thematic analysis: A practical guide. SAGE Publications.",
      },
    ],
    dictionarySlugs: [
      "human-in-the-loop-ai",
      "institutional-review-board-ethical-approval",
      "algorithmic-bias-in-research",
      "ai-disclosure-statement",
    ],
    actionLabHref: "/hoc-vien/giai-phau-q1",
    actionLabLabel: {
      vi: "Xem Giải phẫu X-Ray Bài báo Định tính Gioia Q1",
      en: "Inspect Q1 Gioia Paper X-Ray Anatomy",
      zh: "前往 Q1 顶刊解剖台查看 Gioia 质性范式",
    },
  },

  /* ----------------------------------------------------------------------- */
  /* ART 09 — Category 05: Quant, Code & Synthetic Data                      */
  /* ----------------------------------------------------------------------- */
  {
    id: "ai-art-09",
    slug: "silicon-sampling-dap-vien-ao-co-thay-the-khao-sat-nguoi-that",
    category: "ai-quantitative-code",
    paradigm: "causal",
    level: "phd",
    readingTimeMin: 11,
    publishedAt: "2026-12-28",
    updatedAt: "2026-12-30",
    title: {
      vi: "Silicon Sampling (Đáp viên Ảo bằng LLM): Khi nào Hợp lệ cho Pilot Thí nghiệm và Khi nào Bị Từ chối Thẳng (Desk-Reject)?",
      en: "Silicon Sampling (LLM Synthetic Respondents): Valid Use Cases for Experimental Piloting vs. Desk-Reject Boundaries",
      zh: "硅基抽样（Silicon Sampling / LLM 虚拟受访者）：实验预测试的合规边界与直接拒稿红线",
    },
    abstractSummary: {
      vi: "Đánh giá toàn diện bằng chứng thực nghiệm về Silicon Sampling (Argyle et al., 2023; Sarstedt et al., 2024): phân tích 3 lỗi chí mạng (thu hẹp phương sai, thiên kiến WEIRD, mất tính ngẫu nhiên hành vi) và khung sử dụng hợp lệ cho bước Pilot.",
      en: "Evaluates empirical evidence on Silicon Sampling (Argyle et al., 2023; Sarstedt et al., 2024): dissecting variance collapse, WEIRD bias, and valid pilot-testing boundaries.",
      zh: "全面评估硅基抽样（Argyle et al., 2023; Sarstedt et al., 2024）的实证证据，剖析方差坍塌、WEIRD 文化偏见三大硬伤，并界定预实验阶段的合规边界。",
    },
    directAnswer: {
      vi: "Silicon Sampling (dùng LLM đóng vai người trả lời khảo sát hoặc thí nghiệm) TUYỆT ĐỐI KHÔNG thể thay thế dữ liệu người thật trong các kiểm định giả thuyết thực nghiệm chính thức trên tạp chí Q1 (Sarstedt et al., 2024). Tuy nhiên, nó hợp lệ và hữu ích như một công cụ tiền kiểm (Pre-testing / Pilot) để dò lỗi diễn đạt bảng hỏi, kiểm tra sắc thái kịch bản thí nghiệm và ước lượng kịch bản giả lập — với điều kiện khai báo rõ ràng và luôn kiểm chứng cuối cùng trên mẫu người thật.",
      en: "Silicon Sampling (LLM-simulated survey/experiment respondents) CANNOT replace human participants for confirmatory hypothesis testing in Q1 journals (Sarstedt et al., 2024). Its legitimate role is restricted to pre-testing—auditing questionnaire wording, stress-testing experimental stimuli, or theoretical simulations—always disclosed transparently and validated with real human data.",
      zh: "硅基抽样（用 LLM 模拟问卷或实验受访者）绝对不能替代真实人类样本用于 Q1 期刊的验证性假设检验（Sarstedt et al., 2024）。其合规定位仅限于预测试（Pre-testing）——用于排查问卷措辞歧义、压力测试实验刺激材料或理论仿真，且必须透明披露并最终以真实人类数据验证。",
    },
    executiveTakeaways: [
      {
        vi: "Ba sai lệch chí mạng của Đáp viên Ảo: (1) Sụp đổ phương sai (Variance Collapse — câu trả lời quá đồng nhất làm sai lệch sai số chuẩn & p-value); (2) Thiên kiến phương Tây WEIRD; (3) Thiên kiến chiều lòng (Sycophancy / Social Desirability).",
        en: "Three fatal flaws of synthetic respondents: (1) Variance Collapse (artificially shrinking SEs and inflating p-values), (2) WEIRD cultural bias, and (3) Sycophancy/social desirability distortion.",
        zh: "虚拟受访者存在三大致命偏差：（1）方差坍塌（人为压低标准误导致假显著）；（2）WEIRD 西方文化偏见；（3）迎合偏差与社会期许失真。",
      },
      {
        vi: "Mọi hành vi trà trộn dữ liệu sinh từ AI vào tập mẫu khảo sát người thật mà không khai báo bị xếp vào tội Ngụy tạo dữ liệu (Data Fabrication) dẫn tới rút bài vĩnh viễn.",
        en: "Mixing undisclosed AI-generated rows into human survey datasets constitutes Data Fabrication and triggers permanent retraction.",
        zh: "将未披露的 AI 生成数据混入真实人类问卷样本属于严重的“数据伪造（Data Fabrication）”，将导致永久撤稿。",
      },
    ],
    comparisonTable: {
      caption: {
        vi: "Bảng 1. Đánh giá Tính Hợp lệ của Silicon Sampling theo Từng Giai đoạn Nghiên cứu",
        en: "Table 1. Validity Matrix for Silicon Sampling Across Research Stages",
        zh: "表 1. 硅基抽样在科研各阶段的效度与合规矩阵",
      },
      headers: [
        { vi: "Mục đích sử dụng", en: "Use Case", zh: "应用场景" },
        { vi: "Trạng thái chuẩn Q1", en: "Q1 Editorial Standing", zh: "Q1 期刊合规状态" },
        { vi: "Lý do Phương pháp luận", en: "Methodological Rationale", zh: "方法学依据" },
      ],
      rows: [
        [
          { vi: "Kiểm tra lỗi diễn đạt bảng hỏi (Cognitive Pre-test)", en: "Questionnaire wording & ambiguity check", zh: "问卷措辞歧义排查" },
          { vi: "Hợp lệ (Bổ trợ)", en: "Permitted (Supplementary)", zh: "合规（辅助工具）" },
          { vi: "Phát hiện nhanh câu hỏi hai nghĩa trước khi pilot người thật", en: "Catches double-barreled items before human piloting", zh: "在真人预测试前快速发现双重提问等硬伤" },
        ],
        [
          { vi: "Thử nghiệm sơ bộ kích thích thí nghiệm 2×2", en: "Early 2x2 stimulus manipulation check", zh: "2×2 实验刺激材料初测" },
          { vi: "Hợp lệ có điều kiện (Khai báo + xác thực người thật)", en: "Conditional (Disclose + human replication)", zh: "有条件允许（披露 + 真人验证）" },
          { vi: "Ước lượng hướng thao túng nhưng không thay thế kiểm định chính", en: "Screens manipulation direction; cannot replace human main study", zh: "可用于筛选操纵方向，但不可替代真人主实验" },
        ],
        [
          { vi: "Chạy SEM / Hồi quy báo cáo kết quả chính thức", en: "Main SEM / Regression hypothesis testing", zh: "作为正式样本运行 SEM / 回归检验" },
          { vi: "Cấm tuyệt đối (Desk-Reject / Fabrication)", en: "Strictly Prohibited (Fabrication)", zh: "绝对禁止（数据伪造）" },
          { vi: "Sụp đổ phương sai & không phản ánh hành vi thực ngoài đời", en: "Severe variance collapse & zero real-world external validity", zh: "严重方差坍塌且缺乏真实世界外部效度" },
        ],
      ],
    },
    sections: [
      {
        id: "variance-collapse-and-weird-bias",
        heading: {
          vi: "1. Vì sao Dữ liệu Tổng hợp làm hỏng mọi kiểm định p-value và SEM?",
          en: "1. Why Synthetic Respondents Break p-Values and Structural Equation Models",
          zh: "1. 为何合成受访者数据会彻底破坏 p 值与结构方程模型？",
        },
        leadAnswer: {
          vi: "LLM được huấn luyện để sinh câu trả lời 'trung bình hợp lý nhất', do đó phân phối điểm Likert của đáp viên ảo co cụm rất hẹp quanh giá trị trung bình (Variance Collapse). Khi phương sai mẫu bị thu hẹp giả tạo, sai số chuẩn giảm mạnh và hệ số tương quan bị thổi phồng, tạo ra các giá trị p < 0.001 hoàn toàn ảo.",
          en: "LLMs optimize for modal, prototypical responses, causing synthetic Likert distributions to collapse tightly around means (Variance Collapse). Artificially compressed variance shrinks standard errors and inflates correlations, manufacturing illusory p < 0.001 significance.",
          zh: "大模型倾向于输出“最典型、最稳妥”的均值化回答，导致虚拟受访者的李克特量表分布高度集中（方差坍塌）。人为压缩的方差会压低标准误并夸大相关系数，制造虚假的 p < 0.001 显著性。",
        },
        paragraphs: [
          {
            vi: "Ngoài ra, Sarstedt et al. (2024, Journal of Marketing) chỉ ra rằng đáp viên ảo phản ánh nặng nề định kiến khuôn mẫu (stereotypes) của dữ liệu huấn luyện tiếng Anh phương Tây, nên không thể đại diện cho hành vi tiêu dùng hay văn hóa tổ chức tại các thị trường mới nổi như Việt Nam hay châu Á.",
            en: "Furthermore, Sarstedt et al. (2024) demonstrate that LLM personas reproduce Western English-corpus stereotypes rather than authentic behavioral heterogeneity in emerging Asian or local institutional markets.",
            zh: "此外，Sarstedt 等（2024）指出，LLM 虚拟画像高度固化了西方英语语料的刻板印象，无法真实反映亚洲或新兴市场受访者的行为异质性。",
          },
        ],
      },
    ],
    samplePrompt: {
      title: {
        vi: "Prompt Tiền kiểm Bảng hỏi (Cognitive Pre-testing — Hợp lệ trước khi khảo sát thật)",
        en: "Legitimate Pre-Testing Prompt: Auditing Questionnaire Ambiguity",
        zh: "合规预测试提示词：排查调查问卷措辞歧义与引导性偏误",
      },
      modelParams: "Purpose: Instrument Audit ONLY (Zero Synthetic Data Generation) | Temperature: 0.2",
      promptText: {
        vi: "Đóng vai chuyên gia đo lường tâm lý học (Psychometrician). Rà soát 12 câu hỏi thang đo Likert dưới đây và chỉ ra: (1) Câu hỏi hai vế (double-barreled), (2) Từ ngữ dẫn dắt gây thiên kiến xã hội, (3) Thuật ngữ khó hiểu với người trả lời phổ thông, và (4) Đề xuất sửa ngắn gọn giữ nguyên nghĩa gốc của biến tiềm ẩn. KHÔNG tạo dữ liệu trả lời giả.",
        en: "Act as a psychometrician auditing the 12 Likert items below. Flag: (1) double-barreled wording, (2) leading/socially desirable phrasing, (3) jargon unclear to lay respondents, and (4) concise revisions preserving construct meaning. DO NOT generate synthetic respondent answers.",
        zh: "请你作为心理测量学专家审校以下 12 道李克特量表题项，指出：（1）双重提问题项；（2）诱导性或社会期许措辞；（3）普通受访者难以理解的术语；（4）保持原构念含义的精炼修改建议。严禁生成任何虚拟受访者作答数据。",
      },
      hitlCheck: {
        vi: "Sau khi chỉnh sửa câu chữ, bắt buộc chạy Pilot trên n ≥ 30 người thật để đo Cronbach's Alpha và phỏng vấn ngắn kiểm tra độ rõ ràng.",
        en: "After refining wording, run a real human pilot (n >= 30) to verify comprehension and baseline reliability.",
        zh: "修订措辞后，务必在 n ≥ 30 名真实受访者中开展预调查，核验理解度与基础信度。",
      },
    },
    checklist: [
      {
        vi: "100% dữ liệu kiểm định giả thuyết chính thức được thu thập từ người tham gia thật (hoặc dữ liệu thứ cấp có nguồn xác thực).",
        en: "100% of confirmatory hypothesis-testing data comes from real human participants or verified archival datasets.",
        zh: "100% 的正式假设检验数据源自真实人类受访者或权威二手数据库。",
      },
      {
        vi: "Nếu có dùng Silicon Sampling ở bước Pilot, đã khai báo rõ ràng và tách biệt hoàn toàn khỏi mẫu chính thức.",
        en: "Any pilot Silicon Sampling is transparently disclosed and strictly isolated from the main empirical sample.",
        zh: "若预测试阶段使用了硅基抽样，已透明披露并与正式实证样本彻底隔离。",
      },
      {
        vi: "Đã cài câu hỏi kiểm tra chú ý & chống bot AI (Attention Checks + Open-ended screening) khi khảo sát trực tuyến.",
        en: "Online human surveys include attention checks and bot/LLM-respondent screening.",
        zh: "在线真人问卷已嵌入注意力检验题与防 AI 自动填答排查机制。",
      },
    ],
    faq: [
      {
        q: {
          vi: "Có tạp chí nào hiện chấp nhận nghiên cứu hoàn toàn bằng Silicon Sampling không?",
          en: "Do any journals accept papers based purely on Silicon Sampling?",
          zh: "目前有期刊接受完全基于硅基抽样的论文吗？",
        },
        a: {
          vi: "Chỉ những bài báo chuyên về phương pháp luận (methodological benchmarks) hoặc mô phỏng tác nhân (Agent-Based Modeling) nơi đối tượng nghiên cứu chính là bản thân hành vi của LLM — và luôn phải nêu rõ ngay trên tiêu đề là 'LLM Simulation'.",
          en: "Only methodological benchmark or Agent-Based Modeling papers explicitly studying LLM behavior itself—clearly labeled as simulations rather than human empirical findings.",
          zh: "仅有明确以 LLM 行为本身为研究对象的方法学基准测试或基于主体的仿真（ABM）论文例外，且必须在标题中明确标注为模拟研究。",
        },
      },
      {
        q: {
          vi: "Làm sao phát hiện người trả lời khảo sát trực tuyến dùng ChatGPT điền hộ phiếu?",
          en: "How can researchers detect online survey respondents using ChatGPT to fill out answers?",
          zh: "在线问卷调查中如何识别受访者使用 ChatGPT 代填？",
        },
        a: {
          vi: "Kết hợp 3 chốt kiểm soát: ghi nhận thời gian điền phiếu bất thường, theo dõi thao tác dán văn bản (copy-paste tracking) ở câu hỏi mở, và kiểm tra mẫu trả lời thẳng hàng (straightlining) tại Lab Kiểm toán CSV.",
          en: "Combine three checks: completion-time cutoffs, copy-paste detection on open-ended probes, and straightlining diagnostics in our CSV Forensic Lab.",
          zh: "结合三道防线：异常作答时长筛查、开放题复制粘贴监测以及在本站 CSV 法医审计实验室排查直线敷衍作答。",
        },
      },
      {
        q: {
          vi: "Silicon Sampling có dùng để ước lượng cỡ mẫu (Power Analysis) được không?",
          en: "Can Silicon Sampling replace G*Power for a-priori sample size calculation?",
          zh: "能用硅基抽样替代 G*Power 做事前样本量估算吗？",
        },
        a: {
          vi: "Không nên, vì cỡ hiệu ứng từ đáp viên ảo thường bị phóng đại do phương sai quá nhỏ. Hãy dùng cỡ hiệu ứng từ phân tích gộp (meta-analysis) trước đó hoặc máy tính Power Analysis chuẩn.",
          en: "No—synthetic respondents inflate effect sizes via variance collapse. Base a-priori power calculations on prior meta-analyses or conservative smallest effect sizes of interest.",
          zh: "不宜替代，因为虚拟样本方差过小会夸大效应量。应依据既有元分析效应量或保守最小关注效应量执行标准功效分析。",
        },
      },
    ],
    keyReferences: [
      {
        apa: "Argyle, L. P., Busby, E. C., Fulda, N., Gubler, J. R., Rytting, C., & Wingate, D. (2023). Out of one, many: Using language models to simulate human samples. Political Analysis, 31(3), 337–351.",
        url: "https://doi.org/10.1017/pan.2023.2",
      },
      {
        apa: "Sarstedt, M., Adler, S. J., Ringle, C. M., Cho, G., Diamantopoulos, A., Hwang, H., & Liengaard, B. D. (2024). Same same but different: Using generative AI to generate synthetic data in consumer research. Psychology & Marketing, 41(9), 2088–2105.",
        url: "https://doi.org/10.1002/mar.22029",
      },
    ],
    dictionarySlugs: [
      "silicon-sampling-synthetic-respondents",
      "algorithmic-bias-in-research",
      "preregistration",
      "confirmation-bias-in-scientific-inquiry",
    ],
    actionLabHref: "/thi-nghiem",
    actionLabLabel: {
      vi: "Thiết kế Thí nghiệm Người thật Chuẩn Q1 tại /thi-nghiem",
      en: "Design Q1 Human Experiments in Experiment Studio",
      zh: "前往社会科学实验工作室设计合规真人实验",
    },
  },

  /* ----------------------------------------------------------------------- */
  /* ART 10 — Category 05: Quant, Code & Synthetic Data                      */
  /* ----------------------------------------------------------------------- */
  {
    id: "ai-art-10",
    slug: "ai-ho-tro-lap-trinh-r-python-stata-va-tai-lap-khoa-hoc",
    category: "ai-quantitative-code",
    paradigm: "quantitative",
    level: "masters",
    readingTimeMin: 10,
    publishedAt: "2026-12-28",
    updatedAt: "2026-12-30",
    title: {
      vi: "Dùng AI Viết & Kiểm toán Mã R / Python / Stata (SEM, DID, RDD): Quy trình Đảm bảo Tái lập 100% (Reproducible Workflow)",
      en: "AI-Assisted Coding in R, Python & Stata (SEM, DID, RDD): A 100% Reproducible & Auditable Econometric Workflow",
      zh: "AI 辅助 R / Python / Stata 实证编程（SEM、DID、RDD）：确保 100% 可复现的计量审计规程",
    },
    abstractSummary: {
      vi: "Hướng dẫn tận dụng LLM để tăng tốc viết mã phân tích thống kê bằng R (`lavaan`, `fixest`), Python (`statsmodels`, `pyfixest`) và Stata mà không dính lỗi hàm bịa (hallucinated packages), sai tham số mặc định hay rò rỉ dữ liệu.",
      en: "How to accelerate R (`lavaan`, `fixest`), Python (`statsmodels`), and Stata coding with LLMs while eliminating hallucinated packages, silent default-option bugs, and non-reproducible scripts.",
      zh: "详解如何借助大模型加速 R（`lavaan`、`fixest`）、Python 与 Stata 实证代码开发，同时规避虚构函数包、隐蔽默认参数陷阱及不可复现脚本问题。",
    },
    directAnswer: {
      vi: "Dùng AI hỗ trợ viết mã R, Python hoặc Stata là một trong những ứng dụng hợp lệ và hiệu quả nhất trong nghiên cứu định lượng — với điều kiện tác giả áp dụng 4 chốt kiểm toán: (1) Không bao giờ tải dữ liệu thô nhạy cảm lên LLM (chỉ gửi cấu trúc cột `str(df)`); (2) Chạy kiểm thử trên dữ liệu mô phỏng biết trước đáp án (Unit Test); (3) Kiểm tra thủ công các tham số mặc định quan trọng (cluster SE, estimator ML/WLSMV, xử lý missing); (4) Khóa `set.seed()` và phiên bản gói trong Replication Package.",
      en: "AI-assisted coding in R, Python, or Stata is among the highest-leverage legitimate uses of LLMs in quantitative research—provided you enforce four safeguards: (1) share only schema metadata (`str(df)`), never sensitive raw data; (2) validate scripts on synthetic data with known ground-truth parameters; (3) audit silent defaults (clustered SEs, WLSMV vs. ML, missing-data handling); and (4) lock `set.seed()` and package versions.",
      zh: "用 AI 辅助编写 R、Python 或 Stata 代码是定量研究中最具杠杆效应的合规用法，前提是落实四道审计防线：（1）仅提供数据结构摘要（`str(df)`），不上传敏感原始数据；（2）用已知真值的仿真数据对代码做单元测试；（3）逐项核查默认参数（聚类标准误、ML/WLSMV、缺失值处理）；（4）锁定随机种子 `set.seed()` 与依赖包版本。",
    },
    executiveTakeaways: [
      {
        vi: "Lỗi nguy hiểm nhất của AI khi viết code thống kê không phải là lỗi cú pháp (vì máy sẽ báo đỏ ngay), mà là code CHẠY MƯỢT NHƯNG SAI NGẦM GIẢ ĐỊNH (vd: quên cluster sai số chuẩn theo doanh nghiệp hoặc dùng TWFE cũ cho Staggered DID).",
        en: "The deadliest AI coding bug is not a syntax error (which crashes loudly), but silent statistical misspecification—such as omitting firm-clustered SEs or using biased TWFE on staggered DID.",
        zh: "AI 编程最致命的隐患不是报错的语法错误，而是“顺利运行却暗藏方法设定错误”——如漏加企业层面聚类标准误或在交错 DID 中误用传统 TWFE。",
      },
      {
        vi: "Luôn chạy kiểm thử Recovery Test (sinh dữ liệu giả với hệ số β_true = 0.50 rồi chạy code AI viết xem có ước lượng lại đúng 0.50 không).",
        en: "Always run a parameter-recovery test on simulated data (e.g., true beta = 0.50) to verify the AI-generated script recovers the exact target estimand.",
        zh: "务必执行参数还原测试（用真值 β = 0.50 构造仿真数据，验证 AI 编写的脚本能否准确还原该系数）。",
      },
    ],
    comparisonTable: {
      caption: {
        vi: "Bảng 1. Các Lỗi Ngầm Phổ biến khi Dùng AI Viết Code Thống kê & Cách Kiểm toán",
        en: "Table 1. Common Silent Bugs in AI-Generated Statistical Code & Audit Remedies",
        zh: "表 1. AI 生成实证统计代码中的常见隐蔽错误与审计对策",
      },
      headers: [
        { vi: "Phương pháp", en: "Method", zh: "实证方法" },
        { vi: "Lỗi ngầm AI hay mắc", en: "Typical Silent AI Bug", zh: "AI 常见隐蔽错误" },
        { vi: "Chốt kiểm toán bắt buộc", en: "Mandatory Verification Check", zh: "强制核查项" },
      ],
      rows: [
        [
          { vi: "CB-SEM (`lavaan`)", en: "CB-SEM (`lavaan`)", zh: "协方差结构方程 CB-SEM（`lavaan`）" },
          { vi: "Dùng mặc định `ML` cho dữ liệu Likert lệch nặng thay vì `MLR` / `WLSMV`", en: "Defaults to `ML` on skewed ordinal items instead of `MLR` / `WLSMV`", zh: "在偏态定序量表上默认使用 `ML` 而非 `MLR`/`WLSMV`" },
          { vi: "Kiểm tra `estimator = 'MLR'`, `missing = 'fiml'`", en: "Verify `estimator = 'MLR'`, `missing = 'fiml'`", zh: "显式核验 `estimator = 'MLR'` 与 `missing = 'fiml'`" },
        ],
        [
          { vi: "Staggered DID (`fixest` / `did`)", en: "Staggered DID (`fixest` / `did`)", zh: "交错 DID（`fixest` / `did`）" },
          { vi: "Chạy TWFE cổ điển bỏ qua trọng số âm khi hiệu ứng dị biệt theo thời gian", en: "Runs naive TWFE ignoring negative-weight bias under staggered rollout", zh: "套用传统 TWFE 忽略交错处理下的负权重偏差" },
          { vi: "Kiểm tra Sun & Abraham (`sunab`) hoặc Callaway & Sant'Anna (`att_gt`)", en: "Verify `sunab()` or `did::att_gt()` implementation", zh: "核验 `sunab()` 或 Callaway & Sant'Anna（`att_gt`）" },
        ],
        [
          { vi: "Panel FE (`feols` / `xtreg`)", en: "Panel FE (`feols` / `xtreg`)", zh: "面板固定效应（`feols` / `xtreg`）" },
          { vi: "Bỏ sót `cluster = ~firm_id` khiến sai số chuẩn bị thu hẹp giả tạo", en: "Omits `cluster = ~firm_id`, artificially shrinking SEs", zh: "遗漏 `cluster = ~firm_id` 导致标准误被人为低估" },
          { vi: "Kiểm tra rõ cấp độ cluster khớp với cấp độ can thiệp", en: "Match cluster level strictly to treatment assignment level", zh: "确保聚类层级与政策干预分配层级严格一致" },
        ],
      ],
    },
    sections: [
      {
        id: "reproducible-replication-package",
        heading: {
          vi: "1. Đóng gói Replication Package Chuẩn Q1 (AEA / OSF) khi Có AI Hỗ trợ",
          en: "1. Packaging a Q1-Ready Replication Archive (AEA / OSF Standard)",
          zh: "1. 面向 Q1 期刊（AEA / OSF 标准）打包可复现代码归档",
        },
        leadAnswer: {
          vi: "Một gói mã tái lập chuẩn tạp chí kinh tế/quản trị Q1 phải chạy mượt từ đầu đến cuối chỉ bằng 1 file điều phối (`00_master.R` hoặc `run_all.py`) mà không cần chỉnh đường dẫn thủ công, kèm tệp `README.md`, tệp khóa phiên bản (`renv.lock` / `requirements.txt`) và `set.seed()` cố định cho mọi phép Bootstrap.",
          en: "A Q1-ready replication package executes end-to-end from a single master script (`00_master.R` or `run_all.py`) with relative paths, a clear `README.md`, locked dependencies (`renv.lock` / `requirements.txt`), and explicit `set.seed()` for all bootstraps.",
          zh: "符合 Q1 规范的可复现代码包应通过单一主控脚本（`00_master.R` 或 `run_all.py`）使用相对路径一键跑通，附带 `README.md`、依赖锁文件（`renv.lock` / `requirements.txt`）及所有 Bootstrap 的固定随机种子。",
        },
        paragraphs: [
          {
            vi: "Khi nộp bài, bạn không nên để nguyên các đoạn chú thích dài dòng do AI sinh ra mà không hiểu rõ. Hãy yêu cầu AI viết kèm các câu lệnh `stopifnot()` / `assert` kiểm tra số quan sát trước và sau khi ghép bảng (`merge`/`join`) để phát hiện sớm lỗi nhân đôi dòng (many-to-many join).",
            en: "Strip verbose boilerplate AI comments and instead add `stopifnot()` / `assert` checks verifying row counts before and after joins to catch silent many-to-many duplications.",
            zh: "清理冗长的 AI 模板注释，转而添加 `stopifnot()` / `assert` 断言语句，在数据合并前后核验样本行数，杜绝静默的多对多重复行错误。",
          },
        ],
      },
    ],
    samplePrompt: {
      title: {
        vi: "Prompt Yêu cầu AI Viết Mã R/Stata Kèm Kiểm thử Tự động (Defensive Coding)",
        en: "Defensive Reproducible R/Stata Coding Prompt",
        zh: "防御式可复现 R / Stata 计量编程提示词",
      },
      modelParams: "Input: Column schema ONLY (no raw rows) | Temperature: 0.0",
      promptText: {
        vi: "Cấu trúc bảng dữ liệu của tôi gồm các cột: [firm_id, year, treat_year, y_roa, size, lev]. Viết mã R dùng gói `fixest` ước lượng Staggered DID theo Sun & Abraham (2021) với sai số chuẩn cluster theo `firm_id`. Yêu cầu bắt buộc: (1) Ghi rõ `set.seed(2026)`, (2) Thêm lệnh `stopifnot()` kiểm tra không trùng cặp `(firm_id, year)`, (3) Viết kèm 15 dòng kiểm thử trên dữ liệu mô phỏng với hiệu ứng thật τ = 0.05 để xác minh code ước lượng đúng.",
        en: "My panel schema has columns: [firm_id, year, treat_year, y_roa, size, lev]. Write an R script using `fixest::sunab()` for Sun & Abraham (2021) staggered DID clustered by `firm_id`. Mandatory: (1) explicit `set.seed(2026)`, (2) `stopifnot()` asserting unique `(firm_id, year)` keys, and (3) a 15-line simulated-data recovery test with true tau = 0.05.",
        zh: "我的面板数据结构包含字段：[firm_id, year, treat_year, y_roa, size, lev]。请用 R 的 `fixest::sunab()` 编写 Sun & Abraham（2021）交错 DID 脚本并按 `firm_id` 聚类标准误。强制要求：（1）写明 `set.seed(2026)`；（2）用 `stopifnot()` 断言 `(firm_id, year)` 无重复；（3）附带 15 行真值 τ = 0.05 的仿真数据参数还原测试。",
      },
      hitlCheck: {
        vi: "Chạy đoạn kiểm thử mô phỏng trước, đối chiếu phiên bản gói trong `sessionInfo()`, rồi mới chạy trên tập dữ liệu thực tế.",
        en: "Execute the simulated recovery test first, log `sessionInfo()`, and only then run on your empirical dataset.",
        zh: "先跑通仿真参数还原测试并记录 `sessionInfo()`，确认无误后再运行真实实证数据。",
      },
    },
    checklist: [
      {
        vi: "Chỉ chia sẻ tên cột & kiểu dữ liệu với AI; không tải tệp CSV chứa dữ liệu mật lên LLM công cộng.",
        en: "Shared only schema metadata with AI; never uploaded confidential CSV datasets.",
        zh: "仅向 AI 提供字段结构，未上传涉密原始 CSV 数据集。",
      },
      {
        vi: "Đã chạy kiểm thử khôi phục tham số trên dữ liệu mô phỏng và kiểm tra lại mọi tham số mặc định.",
        en: "Executed parameter-recovery test and audited all estimator defaults (SE clustering, missing handling).",
        zh: "已通过仿真参数还原测试并核查所有估计量默认参数。",
      },
      {
        vi: "Khóa `set.seed()` và lưu `sessionInfo()` / `requirements.txt` trong gói tái lập.",
        en: "Locked `set.seed()` and archived `sessionInfo()` / `requirements.txt`.",
        zh: "已锁定随机种子并归档运行环境依赖清单。",
      },
    ],
    faq: [
      {
        q: {
          vi: "Có cần khai báo AI Disclosure nếu chỉ dùng AI sửa lỗi cú pháp R/Python?",
          en: "Should I disclose using AI to debug R or Python analysis code?",
          zh: "仅用 AI 调试 R 或 Python 统计代码需要披露吗？",
        },
        a: {
          vi: "Một câu khai báo minh bạch ngắn gọn trong mục Methods/Acknowledgements (vd: 'LLM was used to assist R syntax debugging; all scripts were audited and executed independently by the authors') là thực hành tốt nhất theo chuẩn Open Science.",
          en: "A concise sentence in Methods or Acknowledgements ('LLM assisted R syntax debugging; all scripts were independently audited and executed by the authors') is Open Science best practice.",
          zh: "按照开放科学最佳实践，在方法或致谢部分加一句简短说明（“使用 LLM 辅助 R 代码语法排错，全部脚本均由作者独立审校并运行”）即可。",
        },
      },
      {
        q: {
          vi: "Có nên dùng Code Interpreter của AI chạy thẳng số liệu để lấy bảng kết quả đưa vào bài báo không?",
          en: "Should I paste statistical tables directly from an AI Code Interpreter into my manuscript?",
          zh: "可以直接把 AI 代码解释器跑出的统计表格粘贴进论文吗？",
        },
        a: {
          vi: "Không nên dùng trực tiếp làm bản cuối. Hãy tải mã nguồn về chạy trên môi trường R/Python/Stata cục bộ có kiểm soát phiên bản gói để đảm bảo sau 2 năm khi Reviewer yêu cầu chạy lại vẫn ra đúng đến chữ số thập phân thứ 3.",
          en: "Never rely on ephemeral cloud sandboxes for final tables. Download and re-run the script in a version-locked local R/Python/Stata environment so results reproduce identically during R&R.",
          zh: "不建议直接作为终稿表格。应将脚本下载至锁定依赖版本的本地 R/Python/Stata 环境重新运行，确保返修阶段复现结果精确到小数点后三位。",
        },
      },
      {
        q: {
          vi: "Làm sao xử lý khi AI gợi ý một hàm hoặc tham số không tồn tại trong gói R?",
          en: "How do I handle AI-hallucinated functions or arguments in R/Python packages?",
          zh: "AI 在 R/Python 代码中编造不存在的函数或参数怎么办？",
        },
        a: {
          vi: "Luôn kiểm tra tài liệu chính thức bằng `?ten_ham` trong R hoặc `help()` trong Python; dán đúng phần Usage từ tài liệu chính thức vào prompt để AI sửa lại theo đúng phiên bản gói bạn đang cài.",
          en: "Inspect live docs via `?fn` in R or `help()` in Python and paste the official Usage signature into the prompt so the LLM writes against your exact installed version.",
          zh: "在 R 中运行 `?函数名` 或在 Python 中运行 `help()` 查看当前安装版本的官方文档，并将真实函数签名贴入提示词供模型修正。",
        },
      },
    ],
    keyReferences: [
      {
        apa: "Nosek, B. A., Alter, G., Banks, G. C., Borsboom, D., Bowman, S. D., Breckler, S. J., ... & Yarkoni, T. (2015). Promoting an open research culture (TOP Guidelines). Science, 348(6242), 1422–1425.",
        url: "https://doi.org/10.1126/science.aab2374",
      },
      {
        apa: "Sun, L., & Abraham, S. (2021). Estimating dynamic treatment effects in event studies with heterogeneous treatment effects. Journal of Econometrics, 225(2), 175–199.",
        url: "https://doi.org/10.1016/j.jeconom.2020.09.006",
      },
    ],
    dictionarySlugs: [
      "reproducible-research-workflow",
      "preregistered-analysis-plan-pap",
      "large-language-models-in-research",
      "open-science-badges",
    ],
    actionLabHref: "/phuong-phap-nghien-cuu/kiem-toan-csv",
    actionLabLabel: {
      vi: "Kiểm toán Dữ liệu Trước Phân tích tại Lab CSV",
      en: "Audit Your Dataset in CSV Forensic Lab",
      zh: "前往 CSV 数据法医审计实验室核验数据",
    },
  },

  /* ----------------------------------------------------------------------- */
  /* ART 11 — Category 06: Peer Review & AI Detectors                        */
  /* ----------------------------------------------------------------------- */
  {
    id: "ai-art-11",
    slug: "dung-ai-mo-phong-phan-bien-reviewer-2-va-soan-rebuttal",
    category: "ai-publishing-review",
    paradigm: "publishing",
    level: "q1-scholar",
    readingTimeMin: 10,
    publishedAt: "2026-12-29",
    updatedAt: "2026-12-30",
    title: {
      vi: "Dùng AI Mô phỏng Phản biện Khó tính (Red-Team Reviewer 2) & Nâng cấp Thư Giải trình R&R Không Mất Giọng Học thuật",
      en: "Red-Team Reviewer-2 Simulation with LLMs & Polishing R&R Response Letters Without Losing Authorial Voice",
      zh: "用 AI 模拟严苛红队审稿人（Reviewer 2）及打磨 R&R 回复信而不失学者本色",
    },
    abstractSummary: {
      vi: "Hướng dẫn thiết kế phiên 'Red-Teaming' trước khi nộp bản thảo để AI chỉ ra lỗ hổng logic, thiếu kiểm định độ vững và lệch mục tiêu tạp chí; đồng thời trình bày cách dùng AI biên tập giọng điệu cầu thị cho Thư Giải trình (Rebuttal Letter) chuẩn Q1.",
      en: "A structured pre-submission Red-Teaming workflow using LLMs to expose logic gaps and missing robustness checks, plus ethical guidelines for polishing Major Revision rebuttal letters.",
      zh: "介绍投稿前利用大模型开展红队压力测试（Red-Teaming）以提前暴露逻辑漏洞与稳健性短板，并提供合规润色大修回复信的实操策略。",
    },
    directAnswer: {
      vi: "Dùng LLM làm 'Phản biện Red-Team' trên chính bản thảo CỦA BẠN trước khi nộp (hoặc biên tập giọng điệu nhã nhặn cho thư giải trình R&R) hoàn toàn hợp lệ và mang lại hiệu quả vượt trội trong việc phát hiện lỗi cấu trúc sớm. Tuy nhiên, để tránh lời khen sáo rỗng (sycophancy), bạn phải ép mô hình chấm điểm theo Rubric cụ thể (Nội sinh, CMB, Đóng góp lý thuyết, JARS-Quant) và không bao giờ để AI tự bịa thêm kết quả thực nghiệm trong thư trả lời phản biện.",
      en: "Using an LLM to red-team your OWN pre-submission manuscript—or to soften defensive tone in an R&R response letter—is fully ethical and highly effective. To defeat LLM sycophancy, force scoring against an explicit methodological rubric (endogeneity, CMB, theoretical hook, JARS-Quant) and never let AI invent new empirical claims in your rebuttal.",
      zh: "在投稿前用大模型对自己的手稿进行“红队审稿”或在返修时优化回复信的礼貌语气完全合规且高效。为破除大模型的迎合夸赞倾向，须强制其按显性方法论量表（内生性、CMB、理论贡献、JARS-Quant）逐项挑刺，且严禁让 AI 在回复信中虚构新的实证结果。",
    },
    executiveTakeaways: [
      {
        vi: "Nếu chỉ hỏi 'Bài này hay không?', LLM sẽ khen lịch sự; hãy hỏi 'Nếu bạn là Phó Tổng biên tập tạp chí Q1 đang phải loại 85% bản thảo, hãy liệt kê 5 lý do chí mạng nhất để Desk-Reject bài này'.",
        en: "Asking 'Is my paper good?' triggers sycophantic praise; instead prompt: 'As an Associate Editor rejecting 85% of submissions, list the 5 strongest methodological reasons to desk-reject this manuscript.'",
        zh: "切忌问“这篇文章写得怎么样”（会触发空洞夸赞），应问“作为拒稿率 85% 的 Q1 副主编，请列出直接初审拒稿的 5 个最致命方法学硬伤”。",
      },
      {
        vi: "Cảnh báo bảo mật: Chỉ Red-Team bản thảo CỦA CHÍNH BẠN (không bao giờ tải thư phản biện chứa thông tin mật của tạp chí nếu NXB cấm, hãy tóm tắt lại ý chính của phản biện trước khi nhờ biên tập giọng văn).",
        en: "Confidentiality check: Red-team only your own manuscript; summarize reviewer comments in your own words rather than pasting confidential editorial letters verbatim if journal policy restricts it.",
        zh: "保密核查：仅对本人手稿做红队测试；若期刊禁止上传审稿意见原文，应先自行概括审稿要点再请 AI 润色回复语气。",
      },
    ],
    comparisonTable: {
      caption: {
        vi: "Bảng 1. 4 Góc soi Red-Team Hiệu quả nhất Trước Khi Nộp Bản thảo Q1",
        en: "Table 1. Four High-Impact Pre-Submission Red-Teaming Lenses",
        zh: "表 1. 投稿前最有效的四大红队模拟审稿视角",
      },
      headers: [
        { vi: "Góc soi Red-Team", en: "Red-Team Lens", zh: "红队审查视角" },
        { vi: "Lỗi thường phát hiện được", en: "Defects Commonly Caught", zh: "常能提前捕获的隐患" },
        { vi: "Hành động khắc phục của Tác giả", en: "Author Remediation Action", zh: "作者修正行动" },
      ],
      rows: [
        [
          { vi: "1. Mở bài & Khoảng trống", en: "1. Hook & Theoretical Gap", zh: "1. 引言与理论空白" },
          { vi: "Lập luận 'chưa ai làm ở nước X', thiếu căng thẳng lý thuyết", en: "'Never tested in country X' gap, weak theoretical hook", zh: "停留在地域填补空白，缺乏理论张力" },
          { vi: "Viết lại 3 trang đầu theo cấu trúc Hook–Tension–Contribution", en: "Rewrite intro around Hook–Tension–Contribution", zh: "按“切入—张力—贡献”重构前三页" },
        ],
        [
          { vi: "2. Thiết kế & Nội sinh", en: "2. Identification & Endogeneity", zh: "2. 因果识别与内生性" },
          { vi: "Bỏ sót biến gây nhiễu, khẳng định nhân quả từ dữ liệu cắt ngang", en: "Omitted confounders, causal verbs from cross-sectional survey", zh: "遗漏混杂变量、横截面数据误用因果动词" },
          { vi: "Hạ giọng ngôn ngữ tương quan hoặc bổ sung IV/DID/Robustness", en: "Calibrate correlational language or add IV/DID/Robustness", zh: "校准相关性表述或补充 IV/DID/稳健性检验" },
        ],
        [
          { vi: "3. Khớp Số liệu & Bảng", en: "3. Internal Consistency", zh: "3. 图表与正文一致性" },
          { vi: "Số N, hệ số β hoặc p-value trong chữ lệch so với Bảng kết quả", en: "Mismatched N, beta, or p-values between prose and tables", zh: "正文叙述的 N、β 或 p 值与结果表不一致" },
          { vi: "Đối chiếu thủ công 100% số liệu & chạy kiểm tra Statcheck", en: "Audit 100% of numbers manually & run Statcheck", zh: "100% 人工核对数字并运行 Statcheck" },
        ],
        [
          { vi: "4. Giọng điệu Thư R&R", en: "4. R&R Tone Calibration", zh: "4. 返修回复信语气校准" },
          { vi: "Lời giải trình mang tính phòng thủ, tranh cãi tay đôi với Reviewer", en: "Defensive or confrontational wording toward reviewers", zh: "措辞具防御性或与审稿人正面争辩" },
          { vi: "Chuyển sang cấu trúc: Cảm ơn -> Đồng thuận/Làm rõ -> Chỉ đúng trang đã sửa", en: "Reframe as: Thank -> Clarify -> Point to exact revised page/line", zh: "改为“致谢 -> 坦诚回应 -> 标明修改页码行号”三步法" },
        ],
      ],
    },
    sections: [
      {
        id: "anti-sycophancy-red-teaming",
        heading: {
          vi: "1. Khử Thiên kiến Chiều lòng (Sycophancy) khi Mô phỏng Phản biện",
          en: "1. Defeating LLM Sycophancy in Pre-Submission Peer Review",
          zh: "1. 模拟审稿中如何消除大模型的“迎合赞美偏差”？",
        },
        leadAnswer: {
          vi: "Hầu hết các LLM thương mại được tinh chỉnh bằng RLHF để làm hài lòng người dùng nên có xu hướng khen ngợi bản thảo. Để biến LLM thành một Reviewer 2 thực thụ, bạn phải thiết lập ngữ cảnh phản biện đối kháng (Adversarial Framing) và cấm mô hình viết đoạn khen xã giao.",
          en: "RLHF-tuned consumer LLMs default to polite encouragement. To turn an LLM into an incisive Reviewer 2, apply explicit adversarial framing and ban generic praise.",
          zh: "经过 RLHF 对齐的消费级大模型默认倾向于礼貌夸赞。要让其成为犀利的 2 号审稿人，必须设定对抗式审稿语境并明确禁止客套表扬。",
        },
        paragraphs: [
          {
            vi: "Lưu ý quan trọng: AI không thể thay thế phản biện từ đồng nghiệp chuyên ngành (friendly review) vì nó không nắm được lịch sử tranh luận ngầm mới nhất của từng tạp chí. Hãy coi AI Red-Team là vòng lọc kỹ thuật số 0 trước khi gửi đồng nghiệp đọc góp ý.",
            en: "Remember that AI Red-Teaming is a 'Round 0' technical stress-test—not a replacement for friendly reviews from domain scholars who know a target journal's live editorial debates.",
            zh: "请牢记：AI 红队模拟只是“第 0 轮”技术压力测试，不能替代熟悉目标期刊最新学术对话脉络的同行预审。",
          },
        ],
      },
    ],
    samplePrompt: {
      title: {
        vi: "Prompt Mô phỏng Phản biện Khó tính (Adversarial Reviewer-2 Rubric)",
        en: "Adversarial Q1 Reviewer-2 Red-Teaming Prompt",
        zh: "Q1 顶刊对抗式 2 号审稿人红队压力测试提示词",
      },
      modelParams: "Temperature: 0.2 | Input: Your own Abstract + Intro + Methods | Ban generic praise",
      promptText: {
        vi: "Đóng vai Phản biện viên nghiêm khắc nhất (Reviewer 2) của một tạp chí Scopus Q1. KHÔNG viết lời khen xã giao. Đọc phần Mở bài & Phương pháp của tôi và xuất báo cáo gồm 4 mục: (1) 3 lỗ hổng lý thuyết/khoảng trống dễ bị Desk-Reject nhất; (2) 3 mối đe dọa nội sinh / đo lường / CMB chưa được kiểm soát; (3) Danh sách câu khẳng định đang vượt quá phạm vi dữ liệu cho phép (overclaiming); (4) Đề xuất 3 kiểm định độ vững (robustness checks) cụ thể để nâng tầm bản thảo.",
        en: "Act as a rigorous Reviewer 2 for a Scopus Q1 journal. Skip all polite praise. Audit my attached Introduction and Methods across 4 blocks: (1) 3 theoretical/gap weaknesses risking desk rejection; (2) 3 uncontrolled endogeneity, measurement, or CMB threats; (3) exact sentences exhibiting causal overclaiming; and (4) 3 concrete robustness checks to strengthen the paper.",
        zh: "请你扮演 Scopus Q1 期刊最严苛的 2 号审稿人，省略所有客套夸奖。请从四大维度审查我附带的引言与方法部分：（1）最易触发初审拒稿的 3 个理论或空白硬伤；（2）3 项未充分控制的内生性、测量或 CMB 威胁；（3）存在过度因果推断（overclaiming）的具体原句；（4）可显著提升稿件严谨度的 3 项稳健性检验建议。",
      },
      hitlCheck: {
        vi: "Tự phân loại từng góp ý của AI thành 3 nhóm: Đúng cần sửa ngay / Đúng nhưng ngoài phạm vi (đưa vào Limitations) / AI hiểu nhầm (bỏ qua).",
        en: "Triage every AI critique into three buckets: Valid & Fix Now / Valid Boundary (move to Limitations) / Misunderstanding (discard).",
        zh: "将 AI 提出的每条意见分为三类：确属硬伤立即修改 / 合理边界写入局限 / 模型误判直接忽略。",
      },
    },
    checklist: [
      {
        vi: "Đã loại bỏ toàn bộ từ ngữ khẳng định nhân quả quá đà (overclaiming) nếu thiết kế là khảo sát cắt ngang.",
        en: "Eliminated causal overclaiming language wherever the design is cross-sectional.",
        zh: "横截面设计中已彻底清除过度因果断言措辞。",
      },
      {
        vi: "Thư giải trình R&R trả lời từng điểm một (Point-by-Point), trích dẫn đúng số trang/dòng đã chỉnh sửa.",
        en: "R&R letter answers point-by-point with exact revised page/line references.",
        zh: "返修回复信逐条回应并精确标明修改后的页码与行号。",
      },
      {
        vi: "Không đưa thêm trích dẫn mới do AI tự gợi ý vào thư R&R mà chưa tự đọc PDF gốc.",
        en: "Zero unverified AI-suggested citations inserted into the rebuttal letter.",
        zh: "回复信中未加入任何未经本人精读原 PDF 的 AI 推荐文献。",
      },
    ],
    faq: [
      {
        q: {
          vi: "Tôi có thể dùng AI để soạn toàn bộ thư trả lời phản biện (Rebuttal Letter) không?",
          en: "Can I let AI draft my entire R&R Rebuttal Letter?",
          zh: "可以让 AI 代写整封审稿回复信（Rebuttal Letter）吗？",
        },
        a: {
          vi: "Không nên giao phần nội dung học thuật cho AI. Tác giả phải tự đưa ra lập luận phương pháp và kết quả chạy lại mô hình; AI chỉ nên giúp kiểm tra xem giọng văn có bị gay gắt hay thiếu rõ ràng không.",
          en: "Never outsource scientific arguments to AI. Authors must supply the exact analytical reasoning and new empirical results; use AI strictly to polish clarity and diplomatic tone.",
          zh: "切勿外包学术论证。作者必须亲自撰写方法论回应与补充实证结果，仅用 AI 校对表达清晰度与礼貌语气。",
        },
      },
      {
        q: {
          vi: "Một bài báo tốt có nên áp dụng 100% lời khuyên của AI Red-Team không?",
          en: "Should authors implement 100% of an AI Red-Team's suggestions?",
          zh: "作者应该 100% 采纳 AI 红队模拟的所有修改建议吗？",
        },
        a: {
          vi: "Không. LLM đôi khi đề xuất các kiểm định không khả thi hoặc lạc khỏi khung lý thuyết gốc. Giá trị của Red-Teaming nằm ở việc buộc tác giả suy nghĩ phản biện lại chính bài viết của mình.",
          en: "No. LLMs occasionally suggest infeasible tests or off-paradigm additions. Red-teaming works best as a cognitive mirror prompting authors to stress-test their own logic.",
          zh: "不需要。大模型有时会提出不可行或偏离理论范式的建议。红队测试的核心价值在于促使作者以审稿视角反向检验自身逻辑。",
        },
      },
      {
        q: {
          vi: "Làm sao giữ giọng văn học thuật tự nhiên khi nhờ AI biên tập lại câu tiếng Anh?",
          en: "How do I preserve natural scholarly voice when polishing English prose with AI?",
          zh: "用 AI 润色英文学术表达时如何避免出现浓重的“AI 腔”？",
        },
        a: {
          vi: "Yêu cầu AI chỉ sửa lỗi ngữ pháp & độ mạch lạc (minimal edit), cấm dùng các từ sáo rỗng đặc trưng của AI (như 'delve into', 'tapestry', 'pivotal landscape', 'underscores the paramount importance') và luôn đối chiếu diff từng câu.",
          en: "Request minimal grammar/clarity edits, explicitly ban stereotypical LLM cliches ('delve into', 'tapestry', 'pivotal landscape'), and review sentence-level diffs manually.",
          zh: "指令要求“最小幅度修改”（仅修正语法与流畅度），明确禁用典型 AI 套词（如 delve into、tapestry、pivotal landscape），并逐句对比修订差异。",
        },
      },
    ],
    keyReferences: [
      {
        apa: "Liang, W., Zhang, Y., Cao, H., Wang, B., Ding, D. Y., Yang, X., ... & Zou, J. (2024). Can large language models provide useful feedback on research papers? A large-scale empirical analysis. NEJM AI, 1(8), AIoa2400196.",
        url: "https://doi.org/10.1056/AIoa2400196",
      },
    ],
    dictionarySlugs: [
      "llm-as-a-judge",
      "ai-disclosure-statement",
      "human-in-the-loop-ai",
      "citation-misattribution-faithfulness",
    ],
    actionLabHref: "/phuong-phap-nghien-cuu/soan-phuong-phap",
    actionLabLabel: {
      vi: "Luyện Phản biện R2 tại Studio Soạn Phương pháp",
      en: "Practice Reviewer-2 Defense in Methods Studio",
      zh: "前往方法写作与 R2 答辩工作室实战演练",
    },
  },

  /* ----------------------------------------------------------------------- */
  /* ART 12 — Category 06: Peer Review & AI Detectors                        */
  /* ----------------------------------------------------------------------- */
  {
    id: "ai-art-12",
    slug: "phat-hien-van-ban-ai-va-sai-so-duong-tinh-gia-o-tac-gia-esl",
    category: "ai-publishing-review",
    paradigm: "publishing",
    level: "undergrad",
    readingTimeMin: 9,
    publishedAt: "2026-12-29",
    updatedAt: "2026-12-30",
    title: {
      vi: "Bộ dò Văn bản AI (AI Detectors) & Sai số Dương tính Giả với Tác giả Không phải Bản ngữ (ESL): Cách Bảo vệ Bản thảo Minh bạch",
      en: "AI Text Detectors & False-Positive Bias Against Non-Native English (ESL) Scholars: How to Protect Your Manuscript",
      zh: "AI 文本检测器对非英语母语（ESL）学者的假阳性偏见及透明自证指南",
    },
    abstractSummary: {
      vi: "Phân tích nghiên cứu của Liang et al. (2023, Patterns) chứng minh các bộ dò văn bản AI gắn cờ nhầm tới 61% bài viết tiếng Anh của tác giả không phải bản ngữ (ESL), đồng thời cung cấp bộ 4 bằng chứng quy trình (Version History & Audit Trail) giúp sinh viên và học giả tự bảo vệ mình trước hội đồng và ban biên tập.",
      en: "Reviews Liang et al. (2023, Patterns) showing widespread AI-detector false positives against non-native English writers, paired with a 4-layer Version-History defense protocol for scholars.",
      zh: "解读 Liang 等（2023, Patterns）揭示 AI 检测器对非英语母语作者高达 61% 误报率的实证研究，并提供四重版本轨迹自证策略，助力师生从容应对审稿与学位审查。",
    },
    directAnswer: {
      vi: "Các bộ dò văn bản AI (Turnitin AI, GPTZero, Originality.ai) dựa vào độ hỗn loạn (perplexity) và độ biến thiên câu (burstiness) nên thường xuyên gắn cờ nhầm các văn bản học thuật viết chuẩn mực của tác giả không phải bản ngữ (ESL) — tỷ lệ dương tính giả lên tới 61,3% trong thử nghiệm của Liang et al. (2023, Patterns). Do đó, cách bảo vệ bền vững nhất không phải là chạy các công cụ 'làm mờ AI', mà là lưu dấu vết soạn thảo tự nhiên (Google Docs/Word Track Changes, Git/Overleaf history, dữ liệu gốc và khai báo AI minh bạch).",
      en: "AI text detectors rely on low perplexity and uniform burstiness, causing severe false-positive bias against non-native English (ESL) writers—flagging up to 61.3% of authentic ESL essays in Liang et al. (2023, Patterns). Rather than using sketchy 'AI humanizers,' scholars should maintain verifiable drafting trails (Google Docs/Word version history, Git/Overleaf logs, raw data, and transparent AI disclosure).",
      zh: "AI 文本检测器依赖困惑度（perplexity）与句式突发性（burstiness），极易将非英语母语（ESL）学者工整规范的学术写作误判为 AI 生成——Liang 等（2023, Patterns）实测误报率高达 61.3%。最可靠的应对之道绝非使用劣质“降 AI 工具”，而是留存完整的写作演进轨迹（Google Docs/Word 版本历史、Git/Overleaf 提交记录、原始数据及透明 AI 披露）。",
    },
    executiveTakeaways: [
      {
        vi: "Các trường đại học hàng đầu (Vanderbilt, Northwestern, MIT) đã ngừng dựa đơn độc vào điểm số AI Detector làm bằng chứng kỷ luật vì sai số dương tính giả cao ở sinh viên quốc tế.",
        en: "Leading universities have cautioned against treating AI-detector percentages as standalone misconduct evidence due to high ESL false-positive rates.",
        zh: "多所世界顶尖高校已明确警示不得将 AI 检测百分比作为学术不端认定的单一证据，因其对国际学生存在显著误报偏见。",
      },
      {
        vi: "Tuyệt đối tránh các công cụ 'AI Humanizer' trôi nổi: chúng thường làm méo thuật ngữ khoa học, chèn từ đồng nghĩa ngô nghê và phá hỏng logic học thuật của bài báo.",
        en: "Avoid commercial 'AI Humanizer' spinners: they corrupt technical terminology, distort statistical claims, and degrade scholarly readability.",
        zh: "切勿使用市面上的“AI 降重/人性化改写器”，此类工具常篡改专业术语、扭曲统计含义并破坏学术行文逻辑。",
      },
    ],
    comparisonTable: {
      caption: {
        vi: "Bảng 1. 4 Lớp Bằng chứng Bảo vệ Quyền Tác giả Minh bạch Trước Nghi vấn AI Detector",
        en: "Table 1. Four-Layer Authorship Provenance Protocol Against False-Positive AI Flags",
        zh: "表 1. 应对 AI 检测假阳性误报的四层原创举证体系",
      },
      headers: [
        { vi: "Lớp Bằng chứng", en: "Provenance Layer", zh: "举证层级" },
        { vi: "Cách lưu trữ thực tế", en: "How to Maintain It", zh: "日常留存方式" },
        { vi: "Giá trị giải trình trước Hội đồng / NXB", en: "Evidentiary Value", zh: "对答辩委员会 / 主编的证明力" },
      ],
      rows: [
        [
          { vi: "1. Lịch sử phiên bản (Drafting Trail)", en: "1. Drafting Version History", zh: "1. 写作版本演进轨迹" },
          { vi: "Soạn trên Google Docs / Word OneDrive / Overleaf Git", en: "Draft in Google Docs, Word OneDrive, or Overleaf Git", zh: "在 Google Docs、Word 云端或 Overleaf Git 中写作" },
          { vi: "Chứng minh quá trình viết tăng dần qua nhiều ngày/tuần", en: "Demonstrates organic multi-week iterative writing", zh: "直观证明跨越多周的渐进式思考与修改过程" },
        ],
        [
          { vi: "2. Sổ tay & Thư viện Trích dẫn", en: "2. Reference & Reading Notes", zh: "2. 文献库与精读笔记" },
          { vi: "Thư mục Zotero + Ghi chú đọc sách/PDF gốc", en: "Zotero library + annotated primary PDFs & notes", zh: "Zotero 文献库及带批注的原始 PDF 与阅读笔记" },
          { vi: "Xác nhận tác giả đã đọc thật nguồn gốc trích dẫn", en: "Proves direct engagement with cited literature", zh: "证实作者切实研读过每条核心引文" },
        ],
        [
          { vi: "3. Mã phân tích & Dữ liệu thô", en: "3. Raw Data & Code Logs", zh: "3. 原始数据与代码日志" },
          { vi: "Tệp R/Python/Stata + dữ liệu thô có dấu thời gian", en: "Timestamped R/Python/Stata scripts & raw datasets", zh: "带时间戳的原始数据与可复现统计脚本" },
          { vi: "Chứng minh 100% kết quả thực nghiệm tự thực hiện", en: "Verifies 100% genuine empirical execution", zh: "证明 100% 实证结果由作者独立运行产出" },
        ],
        [
          { vi: "4. Khai báo AI Minh bạch", en: "4. Transparent AI Disclosure", zh: "4. 透明 AI 披露声明" },
          { vi: "Ghi rõ nếu có dùng AI chỉnh ngữ pháp tiếng Anh", en: "Explicitly disclose any English copy-editing use", zh: "若使用 AI 润色英语语法，在文中如实披露" },
          { vi: "Loại bỏ nghi ngờ che giấu ngay từ vòng sơ loại", en: "Pre-empts concealment concerns at editorial triage", zh: "在初审阶段即主动化解隐瞒质疑" },
        ],
      ],
    },
    sections: [
      {
        id: "why-esl-flagged",
        heading: {
          vi: "1. Cơ chế gây Sai số Dương tính Giả ở Tác giả Tiếng Anh Không phải Bản ngữ",
          en: "1. Why AI Detectors Disproportionately Flag Non-Native English Writers",
          zh: "1. 为何 AI 检测器对非英语母语学者的误报率显著偏高？",
        },
        leadAnswer: {
          vi: "Học giả không phải bản ngữ (ESL) thường sử dụng vốn từ vựng học thuật tiêu chuẩn và cấu trúc câu rõ ràng, ít thành ngữ hiếm — dẫn đến chỉ số Perplexity (độ bất ngờ của từ tiếp theo) thấp hơn người bản ngữ. Vì bộ dò AI đánh đồng 'Perplexity thấp = AI viết', các bài viết ESL chất lượng cao bị gắn cờ nhầm hàng loạt.",
          en: "Non-native English scholars rely on clean, standardized academic vocabulary and clear syntactic patterns with lower next-token perplexity. Because AI detectors equate low perplexity with machine generation, well-written ESL prose is disproportionately misclassified.",
          zh: "非英语母语学者往往习惯使用规范的学术高频词与清晰句式，其文本困惑度（Perplexity）天然低于母语者。由于检测器将“低困惑度”等同于“机器生成”，工整的 ESL 学术文章极易遭到误伤。",
        },
        paragraphs: [
          {
            vi: "Nếu khóa luận hoặc bản thảo của bạn bị gắn cờ AI bất công, hãy giữ bình tĩnh và phản hồi chuyên nghiệp: (1) Trích dẫn nghiên cứu của Liang et al. (2023, Patterns) về thiên kiến ESL; (2) Gửi kèm liên kết lịch sử phiên bản Google Docs/Overleaf và gói dữ liệu/mã gốc; (3) Sẵn sàng trình bày trực tiếp nội dung và lập luận trước hội đồng.",
            en: "If your work receives a false-positive flag, respond calmly with evidence: (1) cite Liang et al. (2023, Patterns) on ESL detector bias; (2) share your timestamped version history and raw analysis scripts; and (3) offer an oral walkthrough of your methodology.",
            zh: "若论文遭遇不公的 AI 误报，请冷静举证应对：（1）引用 Liang 等（2023, Patterns）关于 ESL 误报偏见的实证结论；（2）提交带时间戳的云端版本历史与原始分析脚本；（3）主动提议就研究方法与核心论证进行口头质询答辩。",
          },
        ],
      },
    ],
    samplePrompt: {
      title: {
        vi: "Mẫu Thư Giải trình Minh bạch khi Bản thảo bị AI Detector Gắn cờ Dương tính Giả",
        en: "Professional Provenance Response Template for False-Positive AI Flags",
        zh: "遭遇 AI 检测假阳性误报时的专业举证说明模板",
      },
      modelParams: "Usage: Editorial / Thesis Committee Inquiry | Attach: Version History + Raw Scripts",
      promptText: {
        vi: "Kính gửi Ban Biên tập / Hội đồng: Tôi xin xác nhận toàn bộ thiết kế nghiên cứu, thu thập dữ liệu, phân tích thống kê và lập luận trong bản thảo đều do tác giả tự thực hiện. Là tác giả không sử dụng tiếng Anh như tiếng mẹ đẻ (ESL), văn phong chuẩn hóa của tôi có thể gây ra sai số dương tính giả trên công cụ dò AI (Liang et al., 2023, Patterns). Đính kèm là (1) Lịch sử phiên bản soạn thảo theo ngày, (2) Bộ mã R/Stata và dữ liệu phân tích gốc, và (3) Tuyên bố khai báo minh bạch phạm vi biên tập ngôn ngữ (nếu có).",
        en: "Dear Editor / Committee: I confirm that all research design, data collection, statistical analysis, and scholarly arguments in this manuscript are my original work. As a non-native English (ESL) writer, standardized academic phrasing can trigger false positives on automated AI detectors (Liang et al., 2023, Patterns). Attached for full transparency are: (1) timestamped drafting version history, (2) reproducible analysis code and raw data logs, and (3) our explicit language-editing disclosure statement.",
        zh: "尊敬的主编/答辩委员会：特此确认本文的全部研究设计、数据采集、统计分析与学术论证均由本人独立完成。作为非英语母语（ESL）作者，规范化的学术表达易触发自动化 AI 检测器的假阳性误报（Liang et al., 2023, Patterns）。为充分自证，随函附上：（1）带时间戳的云端写作版本历史；（2）可复现分析代码与原始数据日志；（3）透明的语言润色披露声明。",
      },
      hitlCheck: {
        vi: "Luôn bật lưu lịch sử phiên bản tự động ngay từ ngày đầu mở file bản thảo để sẵn sàng bằng chứng khi cần.",
        en: "Enable automatic cloud version history from Day 1 of drafting so provenance evidence is always ready.",
        zh: "自建档动笔第一天起即开启云端自动版本历史，确保随时可提供完整原创轨迹。",
      },
    },
    checklist: [
      {
        vi: "Soạn thảo bản thảo trên nền tảng có lưu lịch sử phiên bản tự động (Google Docs / OneDrive / Overleaf).",
        en: "Drafting conducted on a platform with automatic timestamped version history.",
        zh: "在具备自动时间戳版本历史的平台上撰写论文。",
      },
      {
        vi: "Không sử dụng các công cụ 'AI Humanizer / Spinner' làm sai lệch thuật ngữ chuyên ngành.",
        en: "Zero use of 'AI humanizer' spinners that distort scholarly terminology.",
        zh: "未使用任何扭曲专业术语的“AI 降重/改写器”。",
      },
      {
        vi: "Đã đính kèm AI Disclosure minh bạch nếu có dùng công cụ hỗ trợ chỉnh ngữ pháp tiếng Anh.",
        en: "Transparent AI disclosure attached whenever AI assisted English copy-editing.",
        zh: "若使用 AI 辅助英语语法校对，已附透明披露声明。",
      },
    ],
    faq: [
      {
        q: {
          vi: "Turnitin AI báo 25% có nghĩa là tôi đã đạo văn 25% không?",
          en: "Does a 25% Turnitin AI score mean 25% of my paper is plagiarized?",
          zh: "Turnitin 显示 25% AI 率是否意味着论文抄袭了 25%？",
        },
        a: {
          vi: "Không. Điểm số AI Detector chỉ là ước lượng xác suất thống kê về phong cách diễn đạt, KHÔNG phải bằng chứng đạo văn hay gian lận, và bản thân Turnitin cũng cảnh báo không được dùng con số này để kết luận kỷ luật mà không có bằng chứng khác.",
          en: "No. An AI score is only a probabilistic style estimate, not proof of plagiarism or misconduct—even Turnitin cautions against using it as standalone disciplinary evidence.",
          zh: "不是。AI 检测分值仅是对行文风格的概率估计，并非抄袭或作弊实证；Turnitin 官方亦明确提醒不得将其作为单一处分依据。",
        },
      },
      {
        q: {
          vi: "Dùng Grammarly sửa lỗi ngữ pháp có làm tăng điểm AI Detector không?",
          en: "Can Grammarly's rewrite suggestions raise AI-detector scores?",
          zh: "使用 Grammarly 改写润色会推高 AI 检测分值吗？",
        },
        a: {
          vi: "Có thể, đặc biệt với tính năng viết lại cả câu (Grammarly Generative AI) vì nó chuẩn hóa cấu trúc câu làm giảm Perplexity. Vì vậy hãy ưu tiên sửa lỗi ngữ pháp cục bộ và giữ bản nháp trước khi chỉnh sửa.",
          en: "Yes—especially full-sentence generative rewrites, which lower perplexity. Stick to targeted grammar fixes and keep pre-edit drafts.",
          zh: "可能会，尤其是整句生成式改写功能会降低困惑度。建议仅做局部语法纠错并留存润色前的初稿版本。",
        },
      },
      {
        q: {
          vi: "Tạp chí Q1 có tự động loại bài chỉ vì điểm AI Detector cao không?",
          en: "Do Q1 journals automatically reject papers based solely on AI-detector scores?",
          zh: "Q1 期刊会仅凭 AI 检测分值偏高就自动拒稿吗？",
        },
        a: {
          vi: "Các nhà xuất bản lớn (Elsevier, Springer Nature, COPE) nhấn mạnh biên tập viên đánh giá dựa trên tính xác thực dữ liệu, độ khớp trích dẫn và đóng góp khoa học chứ không dựa mù quáng vào AI Detectors.",
          en: "Major publishers (Elsevier, Springer Nature, COPE) instruct editors to evaluate data integrity, citation validity, and scientific contribution rather than relying blindly on AI detectors.",
          zh: "各大主流出版商（Elsevier、Springer Nature、COPE）均指导编辑依据数据真实性、引文核验与学术贡献作出判断，而非盲从 AI 检测分值。",
        },
      },
    ],
    keyReferences: [
      {
        apa: "Liang, W., Yuksekgonul, M., Mao, Y., Wu, E., & Zou, J. (2023). GPT detectors are biased against non-native English writers. Patterns, 4(7), 100779.",
        url: "https://doi.org/10.1016/j.patter.2023.100779",
      },
      {
        apa: "Weber-Wulff, D., Anohina-Naumeca, A., Bjelobaba, S., Foltýnek, T., Guerrero-Dib, J., Popoola, O., ... & Waddington, L. (2023). Testing of detection tools for AI-generated text. International Journal for Educational Integrity, 19(1), 26.",
        url: "https://doi.org/10.1007/s40979-023-00146-z",
      },
    ],
    dictionarySlugs: [
      "algorithmic-bias-in-research",
      "ai-disclosure-statement",
      "text-recycling-self-plagiarism",
      "ai-governance-research",
    ],
    actionLabHref: "/ai-nghien-cuu/cam-nang",
    actionLabLabel: {
      vi: "Đọc Cẩm nang Đạo đức AI tại /ai-nghien-cuu/cam-nang",
      en: "Read AI Research Ethics Playbook at /ai-nghien-cuu/cam-nang",
      zh: "前往 AI 科研伦理手册查看更多合规指南",
    },
  },
];

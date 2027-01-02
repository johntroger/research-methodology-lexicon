import type { MethodAiStudioConfig } from "@/lib/method-ai-studio-types";

export const MIXED_CONSENSUS_AI_STUDIOS: Record<string, MethodAiStudioConfig> = {
  "mixed-methods-research": {
    methodSlug: "mixed-methods-research",
    accent: "teal",
    eyebrow: {
      vi: "Trạm Nâng cấp Chuyên sâu: Nghiên cứu Hỗn hợp (Mixed Methods) trong Kỷ nguyên AI",
      en: "Flagship Upgrade: Mixed Methods Research (Creswell / Fetters) in the AI Era",
      zh: "旗舰专项升级：AI 时代的混合方法研究 (Mixed Methods) 实验室",
    },
    heading: {
      vi: "4 Công cụ Thực chiến: Định tuyến Thiết kế & Joint Display · Kiểm toán GRAMMS & Tích hợp · Ranh giới AI · Prompt 6 Bước",
      en: "4 Applied Modules: Mixed Design Router · GRAMMS & Joint-Display Auditor · AI Rules · 6-Stage Prompts",
      zh: "4 大实战模块：混合设计选型 · GRAMMS 与联合展示审计 · AI 合规边界 · 6 步 Prompt",
    },
    headerGlossary: [
      { slug: "mixed-methods-research", label: "Mixed Methods ↗" },
      { slug: "joint-display", label: "Joint Display ↗" },
      { slug: "explanatory-sequential-design", label: "QUAN → qual ↗" },
      { slug: "exploratory-sequential-design", label: "QUAL → quan ↗" },
    ],
    tabLabels: {
      router: { vi: "1. Chọn Thiết kế & Khung Joint Display", en: "1. Mixed Design & Joint Display", zh: "1. 混合设计与联合展示" },
      auditor: { vi: "2. Kiểm toán Tích hợp & GRAMMS", en: "2. Integration & GRAMMS Auditor", zh: "2. 整合度与 GRAMMS 审计" },
      governance: { vi: "3. Ranh giới AI (Đỏ/Vàng/Xanh)", en: "3. AI Governance Rules", zh: "3. AI 合规边界" },
      prompts: { vi: "4. Bộ Prompt 6 Giai đoạn", en: "4. 6-Stage AI Prompts", zh: "4. 6 步 AI 提示词" },
    },
    defaultTopic: {
      vi: "Cơ chế chấp nhận và kháng cự ngầm đối với hệ thống chấm điểm tín dụng AI trong các ngân hàng thương mại",
      en: "Adoption drivers and covert frontline workarounds toward AI credit-scoring systems in commercial banks",
      zh: "商业银行一线员工对 AI 信贷评分系统的采纳动因与隐性规避行为（混合方法）",
    },
    auditReportPrefix: "mixed-methods-audit",
    auditReportTitle: {
      vi: "Báo cáo Kiểm toán Nghiên cứu Hỗn hợp Chuẩn JMMR / GRAMMS (Q1)",
      en: "Q1 Mixed Methods Integration & GRAMMS Audit",
      zh: "Q1 混合方法整合度与 GRAMMS 审计报告",
    },
    routerScenarios: [
      {
        id: "explanatory-seq",
        label: { vi: "Explanatory Sequential (QUAN → qual)", en: "Explanatory Sequential (QUAN → qual)", zh: "解释性顺序设计 (QUAN → qual)" },
        summary: {
          vi: "Chạy khảo sát/kinh tế lượng trước để đo quy mô hiệu ứng, sau đó phỏng vấn nhóm ngoại lệ hoặc phân tầng để giải thích 'tại sao'.",
          en: "Run quantitative survey/econometrics first, then purposively sample outliers or extreme quantiles to explain surprising mechanisms.",
          zh: "先开展定量调查或计量分析测度效应，再按极端分位数目的性抽样访谈以解释深层机制。",
        },
        recommendedEstimator: {
          vi: "Creswell & Plano Clark QUAN → qual + Connecting Sampling Frame + Explanatory Joint Display",
          en: "QUAN → qual + Quantitatively Driven Purposive Sampling + Explanatory Joint Display",
          zh: "QUAN → qual + 定量驱动的目的性连接抽样 + 解释性联合展示表",
        },
        robustnessPair: {
          vi: "Báo cáo rõ 4 kết cục Meta-Inference (Confirmation, Expansion, Discordance, Silence) theo Fetters et al. (2013)",
          en: "Classify every Meta-Inference explicitly as Confirmation, Expansion, or Discordance (Fetters et al., 2013)",
          zh: "按 Fetters 等 (2013) 明确标注每项元推论属于一致、拓展还是分歧",
        },
        rationale: {
          vi: "Tạp chí Q1 (MISQ, JMMR, AMJ) đánh giá Mixed Methods dựa trên 'giá trị cộng hưởng 1 + 1 = 3' từ tích hợp thực chất chứ không phải ghép 2 bài riêng rẽ.",
          en: "Top journals judge mixed methods on genuine '1 + 1 = 3' meta-inference synergy rather than two parallel disconnected studies.",
          zh: "顶刊评判混合方法的核心在于“1+1=3”的元推论整合价值，而非两篇拼凑的独立论文。",
        },
        pitfallWarning: {
          vi: "Tách riêng Chương 4A (định lượng) và 4B (định tính) mà không có Bảng Joint Display đối chiếu từng phát hiện song song.",
          en: "Reporting QUAN and QUAL in isolated silos with zero side-by-side Joint Display integration.",
          zh: "将定量与定性完全割裂汇报，缺乏逐项对照的联合展示表 (Joint Display)。",
        },
        glossaryLinks: [
          { slug: "explanatory-sequential-design", label: "QUAN → qual ↗" },
          { slug: "joint-display", label: "Joint Display ↗" },
        ],
        codeSnippets: [
          {
            id: "template",
            label: "Joint Display Table (JMMR Standard)",
            code: `# EXPLANATORY SEQUENTIAL JOINT DISPLAY: [TOPIC]
| Construct / Path | QUAN Finding (Beta, p, R2) | QUAL Mechanism (Verbatim Quote) | Meta-Inference (Fit) |
|---|---|---|---|
| AI Trust -> Usage | Beta = 0.42*** (p < .001) | "We trust the score on routine loans..." | CONFIRMATION |
| Override Rate | High variance in SME loans | "AI misses local collateral nuance..." | EXPANSION |
| Experience x AI | Negative moderation (-0.18*) | Senior officers build shadow Excel sheets | DISCORDANCE -> New Theory |`,
          },
        ],
      },
      {
        id: "exploratory-seq",
        label: { vi: "Exploratory Sequential (QUAL → quan)", en: "Exploratory Sequential (QUAL → quan)", zh: "探索性顺序设计 (QUAL → quan)" },
        summary: {
          vi: "Khám phá khái niệm mới bằng định tính trước để xây dựng thang đo/mô hình, rồi kiểm định đại trà bằng định lượng.",
          en: "Explore an emergent phenomenon qualitatively first to build a new instrument or taxonomy, then validate quantitatively.",
          zh: "先用质性研究探索新兴构念并开发量表/模型，再通过大样本定量验证。",
        },
        recommendedEstimator: {
          vi: "QUAL (Gioia/TA) → Building Integration (Item Generation) → quan (EFA/CFA/SEM Validation)",
          en: "QUAL (Gioia/TA) → Instrument-Building Joint Display → quan (EFA/CFA/SEM)",
          zh: "QUAL（Gioia/TA）→ 量表构建连接表 → quan（EFA/CFA/SEM 验证）",
        },
        robustnessPair: {
          vi: "Bảng ánh xạ trực tiếp từ 1st-Order Quote -> Survey Item -> CFA Factor Loading",
          en: "Explicit mapping table from QUAL Verbatim Quote -> Survey Item -> CFA Loading",
          zh: "建立质性原话 -> 问卷题项 -> CFA 因子载荷的完整映射表",
        },
        rationale: {
          vi: "Đảm bảo nội dung thang đo bám rễ sâu vào ngôn ngữ thực tiễn (ecological validity) thay vì dịch máy móc thang đo nước ngoài lỗi thời.",
          en: "Anchors new survey items in authentic field language rather than stretching outdated legacy scales.",
          zh: "使新开发题项深植于真实情境语境，避免生搬硬套过时量表。",
        },
        pitfallWarning: {
          vi: "Dùng chung cùng một mẫu người phỏng vấn nhỏ cho cả giai đoạn định tính lẫn định lượng kiểm định (làm phồng giả tạo độ tin cậy).",
          en: "Reusing the exact same qualitative interviewees in the quantitative validation sample.",
          zh: "将同一批质性受访者直接混入定量验证样本，造成信效度虚高。",
        },
        glossaryLinks: [
          { slug: "exploratory-sequential-design", label: "QUAL → quan ↗" },
          { slug: "pragmatism", label: "Pragmatism ↗" },
        ],
        codeSnippets: [
          {
            id: "template",
            label: "Instrument-Building Joint Display",
            code: `# EXPLORATORY INSTRUMENT-BUILDING JOINT DISPLAY: [TOPIC]
| Emergent QUAL Theme | Verbatim Quote | Drafted Survey Item | CFA Loading | AVE / CR |
|---|---|---|---|---|
| Shadow Workarounds | "I keep my own backup score" | "I maintain parallel manual checks..." | 0.84 | 0.68 / 0.89 |`,
          },
        ],
      },
      {
        id: "convergent-parallel",
        label: { vi: "Convergent Parallel (QUAN + QUAL Đồng thời)", en: "Convergent Parallel (QUAN + QUAL)", zh: "收敛并行设计 (QUAN + QUAL)" },
        summary: {
          vi: "Thu thập đồng thời cả dữ liệu định lượng và định tính trên cùng hiện tượng rồi hợp nhất (Merging) để đối chiếu đa chiều.",
          en: "Collect QUAN and QUAL simultaneously on the same phenomenon, then merge via side-by-side comparison to detect convergence and discordance.",
          zh: "同步采集定量与定性数据，通过合并比对检验结果趋同与分歧。",
        },
        recommendedEstimator: {
          vi: "Convergent Design (QUAN + QUAL) + Parallel Construct Mapping + Discordance Resolution Protocol",
          en: "Convergent Design (QUAN + QUAL) + Parallel Construct Mapping + Discordance Analysis",
          zh: "收敛并行设计 + 平行构念映射 + 分歧结果深度解析协议",
        },
        robustnessPair: {
          vi: "Chủ động khai thác mâu thuẫn (Discordance) như phát hiện lý thuyết đắt giá nhất thay vì cố giấu đi",
          en: "Treat QUAN-QUAL discordance as a prized theoretical discovery rather than a methodological failure",
          zh: "将定量与定性结果的“分歧 (Discordance)”作为高价值理论突破口深度剖析",
        },
        rationale: {
          vi: "Rút ngắn thời gian thu thập thực địa mà vẫn đảm bảo hai góc nhìn độc lập bổ sung cho nhau.",
          en: "Compresses fieldwork timelines while capturing complementary breadth and depth simultaneously.",
          zh: "缩短田野周期，同时捕获广度统计规律与深度情境意义。",
        },
        pitfallWarning: {
          vi: "Đo lường hai khái niệm khác hẳn nhau ở nhánh QUAN và QUAL khiến không thể hợp nhất (Apples-to-Oranges mismatch).",
          en: "Measuring completely different constructs in QUAN vs. QUAL strands, making merging impossible.",
          zh: "定量与定性分支测量了互不对应的构念，导致后期无法真正整合。",
        },
        glossaryLinks: [
          { slug: "convergent-parallel-design", label: "Convergent ↗" },
          { slug: "joint-display", label: "Joint Display ↗" },
        ],
        codeSnippets: [
          {
            id: "template",
            label: "Convergent Merging Checklist",
            code: `# CONVERGENT PARALLEL MERGING AUDIT: [TOPIC]
1. Construct Alignment: Confirm every QUAN construct has a matching QUAL interview domain.
2. Independent Analysis: Analyze QUAN and QUAL independently before merging.
3. Side-by-Side Joint Display: Pair statistical distributions with thematic quotes.
4. Discordance Protocol: Document why QUAN and QUAL diverged (measurement vs. hidden moderator).`,
          },
        ],
      },
    ],
    auditorFields: [
      {
        id: "joint_display",
        kind: "boolean",
        label: { vi: "Đã có Bảng/Đồ thị Joint Display tích hợp trực tiếp QUAN ↔ QUAL", en: "Joint Display Table/Figure Integrating QUAN & QUAL Included", zh: "已包含直接整合定量与定性的联合展示表 (Joint Display)" },
        defaultValue: true,
        benchmarkLabel: "Mandatory (JMMR / MISQ)",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Cách trình bày tốt cho Mixed Methods: phản biện nhìn thấy ngay điểm hội tụ và mở rộng giữa 2 nhánh.", en: "Strong choice for JMMR/MISQ: makes cross-strand integration immediately visible.", zh: "符合顶刊期望：审稿人一目了然跨分支整合价值。" } }
            : { status: "fail", note: { vi: "Thiếu Joint Display: bài viết dễ bị chê là ghép cơ học hai nghiên cứu rời rạc.", en: "Missing Joint Display: reviewers will criticize the paper as two siloed studies.", zh: "缺少联合展示表：极易被批评为两项割裂研究的机械拼接。" } },
      },
      {
        id: "meta_inference",
        kind: "boolean",
        label: { vi: "Có lập luận Meta-Inference rõ ràng (Confirmation / Expansion / Discordance)", en: "Explicit Meta-Inferences Reported (Confirm/Expand/Discord)", zh: "已明确阐述元推论（一致/拓展/分歧）" },
        defaultValue: true,
        benchmarkLabel: "Required (Venkatesh et al., 2013)",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Đạt chuẩn MISQ (Venkatesh et al., 2013): tạo ra tri thức vượt trội hơn từng phương pháp đơn lẻ.", en: "Meets Venkatesh et al. (2013) MISQ standard for substantive meta-inferences.", zh: "符合 Venkatesh 等 (2013) MISQ 元推论质量标准。" } }
            : { status: "fail", note: { vi: "Chưa tổng hợp được Meta-Inference: cần viết riêng mục Discussion đối chiếu tích hợp.", en: "Missing meta-inferences: add a dedicated integrated synthesis section.", zh: "缺乏元推论整合：须补充专门的跨方法综合讨论。" } },
      },
      {
        id: "integration_points",
        kind: "number",
        label: { vi: "Số tầng tích hợp (Design / Methods / Interpretation & Reporting)", en: "Number of Integration Levels Achieved (1–3)", zh: "实现的整合层级数（设计/方法/阐释 1-3 层）" },
        min: 1,
        max: 3,
        step: 1,
        defaultValue: 3,
        benchmarkLabel: ">= 2 (ideal 3 levels)",
        evaluate: (v) =>
          v >= 3
            ? { status: "pass", note: { vi: "Tích hợp toàn diện 3 tầng (Fetters et al., 2013): chuẩn cao nhất của Mixed Methods Q1.", en: "Full 3-level integration (Design, Methods, Reporting) per Fetters et al. (2013).", zh: "实现设计、方法与报告三层全面整合，达到最高 Q1 标杆。" } }
            : v === 2
              ? { status: "warn", note: { vi: "Tích hợp 2 tầng: ổn định, nhưng bổ sung thêm tích hợp ở cấp độ chọn mẫu (connecting) sẽ chặt chẽ hơn.", en: "Two-level integration: solid, adding sampling-level connecting strengthens rigor.", zh: "两层整合尚可，补充抽样层连接将更具说服力。" } }
              : { status: "fail", note: { vi: "Chỉ tích hợp 1 tầng ở phần kết luận: chưa đủ chuẩn Mixed Methods Q1.", en: "Discussion-only integration is insufficient for Q1 mixed-methods journals.", zh: "仅在结论段口头整合，未达 Q1 混合方法标准。" } },
      },
      {
        id: "gramms_done",
        kind: "boolean",
        label: { vi: "Đã rà soát đủ 6 tiêu chí báo cáo GRAMMS & Sơ đồ Procedural Diagram", en: "GRAMMS 6-Item Checklist & Procedural Diagram Included", zh: "已核验 GRAMMS 6 项清单并附流程图" },
        defaultValue: true,
        benchmarkLabel: "Q1 Reporting Standard",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Đảm bảo minh bạch trình tự, trọng số ưu tiên (QUAN/QUAL) và thời điểm tích hợp.", en: "Clear procedural transparency on sequence, priority, and points of interface.", zh: "清晰透明呈现先后顺序、主次权重与整合节点。" } }
            : { status: "warn", note: { vi: "Nên bổ sung Hình Procedural Diagram (mũi tên trình tự QUAN/QUAL) giúp Reviewer nắm bắt thiết kế trong 10 giây.", en: "Add a Procedural Diagram so reviewers grasp sequence and integration instantly.", zh: "建议补充程序流程图，让审稿人一眼看清混合设计脉络。" } },
      },
    ],
    governanceRules: [
      { zone: "red", title: { vi: "Cấm dùng AI bịa đoạn phỏng vấn để khớp với kết quả định lượng", en: "No AI-Fabricated Quotes to Match QUAN Findings", zh: "严禁用 AI 编造访谈原话以迎合定量结果" }, detail: { vi: "Mâu thuẫn (discordance) thật sự giữa QUAN và QUAL là quý giá; bịa trích dẫn để ép khớp là gian lận học thuật.", en: "Genuine QUAN-QUAL discordance is scientifically valuable; fabricating confirming quotes is misconduct.", zh: "定量与定性的真实分歧极具理论价值，伪造印证引文属于学术不端。" } },
      { zone: "red", title: { vi: "Cấm bỏ qua tiêu chuẩn riêng của từng nhánh QUAN hoặc QUAL", en: "No Diluting Single-Strand Rigor", zh: "严禁降低任一分支的方法严谨性" }, detail: { vi: "Mixed Methods không cho phép làm sơ sài định lượng hay phỏng vấn vài người cho có lệ.", en: "Each strand must independently meet its own Q1 methodological standards.", zh: "混合方法绝不意味着可以敷衍定量样本或草率访谈。" } },
      { zone: "red", title: { vi: "Cấm tải dữ liệu định danh người tham gia lên AI đám mây", en: "No Uploading Identifiable Mixed Datasets to Cloud AI", zh: "严禁上传未脱敏混合数据至云端 AI" }, detail: { vi: "Kết nối mã ID giữa khảo sát và phỏng vấn càng làm tăng nguy cơ lộ danh tính nếu không ẩn danh cục bộ.", en: "Cross-linked survey-interview IDs heighten re-identification risks; scrub locally first.", zh: "问卷与访谈交叉匹配 ID 会显著增加重识别风险，须本地脱敏。" } },
      { zone: "yellow", title: { vi: "Hỗ trợ xây dựng Ma trận Joint Display ban đầu", en: "Joint Display Matrix Structuring", zh: "联合展示矩阵结构起草" }, detail: { vi: "AI giúp sắp xếp bố cục cột QUAN/QUAL/Meta-Inference, nhưng tác giả phải tự đối chiếu số liệu và trích dẫn gốc.", en: "AI can draft Joint Display layouts while authors verify every coefficient and verbatim quote.", zh: "AI 可辅助设计联合展示表结构，作者须逐项核对系数与原话。" } },
      { zone: "yellow", title: { vi: "Chẩn đoán nguyên nhân Discordance giữa 2 nhánh", en: "Discordance Hypothesis Brainstorming", zh: "跨分支分歧原因头脑风暴" }, detail: { vi: "Khi QUAN và QUAL cho kết quả trái ngược, dùng AI gợi ý các cơ chế điều tiết hoặc sai số đo lường để kiểm tra tiếp.", en: "When QUAN and QUAL conflict, brainstorm hidden moderators or measurement gaps to test empirically.", zh: "当定量与定性冲突时，借助 AI 提出潜在调节变量或测量误差假说供验证。" } },
      { zone: "yellow", title: { vi: "Hỗ trợ chọn mẫu nối tiếp từ phần dư định lượng (Outlier Sampling)", en: "Quantitative-Residual Outlier Selection Script", zh: "基于定量残差的极端样本筛选脚本" }, detail: { vi: "Viết script R/Python xác định các đối tượng có phần dư lớn nhất để mời phỏng vấn sâu ở pha 2.", en: "Use AI-scaffolded R/Python scripts to flag high-residual cases for Phase-2 explanatory interviews.", zh: "生成脚本筛选定量回归大残差样本作为第二阶段深度访谈对象。" } },
      { zone: "green", title: { vi: "Vẽ sơ đồ Procedural Diagram (Mermaid / SVG)", en: "Procedural Diagram Generation", zh: "混合设计程序流程图绘制" }, detail: { vi: "Tạo nhanh sơ đồ mũi tên QUAN → qual kèm cỡ mẫu, công cụ và điểm tích hợp chuẩn Creswell.", en: "Generate crisp Creswell-style procedural flowcharts showing phases, samples, and integration points.", zh: "快速生成符合 Creswell 规范的阶段、样本与整合节点流程图。" } },
      { zone: "green", title: { vi: "Rà soát Checklist GRAMMS & Venkatesh (2013)", en: "GRAMMS & Venkatesh Rigor Audit", zh: "GRAMMS 与 Venkatesh 质量自查" }, detail: { vi: "Kiểm tra đầy đủ lý do chọn Mixed Methods, trình tự, ưu tiên và giá trị cộng hưởng trước khi nộp bài.", en: "Audit rationale, sequence, priority, and meta-inference reporting before submission.", zh: "投稿前逐项核对混合理由、顺序、权重与元推论报告。" } },
      { zone: "green", title: { vi: "Soạn câu hỏi nghiên cứu tích hợp (Integrated Mixed RQ)", en: "Integrated Mixed-Methods RQ Drafting", zh: "整合型混合研究问题拟定" }, detail: { vi: "Đảm bảo bài báo có đủ RQ định lượng, RQ định tính và ít nhất 1 RQ tích hợp (hybrid RQ).", en: "Ensure the paper specifies QUAN RQs, QUAL RQs, and at least one explicit integrated mixed RQ.", zh: "确保论文包含定量、定性及至少一个显性整合型研究问题。" } },
    ],
    disclosureTemplate: {
      vi: "Nghiên cứu hỗn hợp này tuân thủ khung tích hợp Fetters et al. (2013) và chuẩn báo cáo GRAMMS. AI chỉ được dùng hỗ trợ viết script chọn mẫu phân tầng/ngoại lệ và định dạng bảng Joint Display; toàn bộ phân tích định lượng, mã hóa định tính và tổng hợp Meta-Inference do nhóm tác giả thực hiện độc lập.",
      en: "This mixed-methods study followed Fetters et al. (2013) and GRAMMS reporting standards. AI tools were restricted to outlier-sampling scripts and Joint Display formatting; all quantitative modeling, qualitative coding, and meta-inferences were conducted independently by the authors.",
      zh: "本混合方法研究遵循 Fetters 等 (2013) 整合框架与 GRAMMS 报告规范。AI 仅用于辅助编写极端抽样脚本与联合展示表排版；全部定量建模、定性编码与元推论整合均由作者独立完成。",
    },
    promptKit: [
      { id: "s1", stageNum: "Stage 01", title: { vi: "Chọn Kiến trúc Thiết kế & Lý do 1 + 1 = 3", en: "Design Choice & 1+1=3 Rationale", zh: "混合架构选型与 1+1=3 理由" }, goal: { vi: "Chứng minh vì sao một phương pháp đơn lẻ không đủ giải quyết vấn đề", en: "Justify why neither QUAN nor QUAL alone suffices", zh: "论证为何单一方法无法独立解答问题" }, prompt: { vi: "Cho đề tài [TOPIC], hãy so sánh 3 thiết kế (Explanatory Sequential, Exploratory Sequential, Convergent Parallel), chọn 1 thiết kế tối ưu và viết đoạn lập luận 'Why Mixed Methods?' (150 từ) chuẩn JMMR/MISQ.", en: "For [TOPIC], compare Explanatory Sequential, Exploratory Sequential, and Convergent Parallel designs, pick the optimal fit, and draft a 150-word JMMR/MISQ 'Why Mixed Methods?' justification.", zh: "针对 [TOPIC]，对比三种核心混合设计并选定最优方案，起草一段 150 字的 JMMR/MISQ 级“为何采用混合方法”论证。" } },
      { id: "s2", stageNum: "Stage 02", title: { vi: "Vẽ Sơ đồ Procedural Diagram & Bộ Câu hỏi Tích hợp", en: "Procedural Diagram & Integrated RQs", zh: "程序流程图与整合研究问题" }, goal: { vi: "Xây dựng sơ đồ quy trình và bộ 3 câu hỏi QUAN / QUAL / Integrated", en: "Build a Creswell procedural diagram and 3-part RQ set", zh: "构建 Creswell 流程图与三层研究问题" }, prompt: { vi: "Viết sơ đồ Mermaid Procedural Diagram cho đề tài [TOPIC] thể hiện rõ pha 1, điểm tích hợp kết nối mẫu (connecting), pha 2 và điểm hợp nhất (merging), kèm bộ 3 câu hỏi: RQ1 (QUAN), RQ2 (QUAL) và RQ3 (Integrated Mixed RQ).", en: "Create a Mermaid Procedural Diagram for [TOPIC] showing Phase 1, sampling connection, Phase 2, and merging, plus RQ1 (QUAN), RQ2 (QUAL), and RQ3 (Integrated Mixed RQ).", zh: "请用 Mermaid 为 [TOPIC] 绘制程序流程图（标明阶段 1、连接抽样、阶段 2 与合并整合），并拟定定量、定性与整合型三类研究问题。" } },
      { id: "s3", stageNum: "Stage 03", title: { vi: "Thiết kế Điểm Tích hợp Chọn mẫu (Connecting Sampling)", en: "Connecting Sampling Protocol", zh: "跨阶段连接抽样方案" }, goal: { vi: "Kết nối chặt chẽ kết quả pha 1 với tiêu chí chọn mẫu pha 2", en: "Link Phase-1 statistics directly to Phase-2 purposive sampling", zh: "将第一阶段统计结果直接转化为第二阶段抽样规则" }, prompt: { vi: "Thiết kế quy trình chọn mẫu nối tiếp (Connecting) cho đề tài [TOPIC]: cách chọn nhóm ngoại lệ (high/low residuals hoặc extreme quartiles) từ dữ liệu định lượng pha 1 để phỏng vấn sâu pha 2 nhằm giải mã cơ chế.", en: "Design a Connecting sampling protocol for [TOPIC]: how to select extreme residuals or contrasting subgroups from Phase-1 quantitative data for Phase-2 explanatory interviews.", zh: "请为 [TOPIC] 设计连接抽样方案：如何依据第一阶段定量残差或极端分组挑选第二阶段深度访谈对象。" } },
      { id: "s4", stageNum: "Stage 04", title: { vi: "Xây dựng Bảng Joint Display Chuẩn JMMR / MISQ", en: "Q1 Joint Display Table Builder", zh: "Q1 级联合展示表构建" }, goal: { vi: "Đối chiếu trực tiếp chỉ số định lượng, trích dẫn định tính và Meta-Inference", en: "Align quantitative metrics, verbatim quotes, and meta-inferences", zh: "逐行对齐统计指标、访谈原话与元推论" }, prompt: { vi: "Thiết kế cấu trúc bảng Joint Display gồm 5 cột cho đề tài [TOPIC] (Khái niệm, Kết quả QUAN, Cơ chế QUAL + Quote, Trạng thái Fit: Confirmation/Expansion/Discordance, và Đóng góp Lý thuyết mới).", en: "Build a 5-column Joint Display template for [TOPIC] (Construct, QUAN Metric, QUAL Mechanism + Quote, Fit Status: Confirmation/Expansion/Discordance, and Meta-Inference).", zh: "请为 [TOPIC] 构建 5 列联合展示表模板（构念、定量指标、定性机制与原话、契合类型、元推论贡献）。" } },
      { id: "s5", stageNum: "Stage 05", title: { vi: "Khai thác Kết quả Mâu thuẫn (Discordance) thành Lý thuyết", en: "Turning Discordance into Theory", zh: "将跨分支分歧转化为理论突破" }, goal: { vi: "Biến sự khác biệt giữa QUAN và QUAL thành điểm sáng học thuật", en: "Convert QUAN-QUAL divergence into a novel theoretical insight", zh: "把定量与定性分歧升华为核心理论洞见" }, prompt: { vi: "Giả sử nhánh QUAN và QUAL trong đề tài [TOPIC] cho kết quả trái chiều ở một giả thuyết quan trọng. Hãy đề xuất 4 cách giải mã khoa học (điều tiết ẩn, sai lệch đo lường, độ trễ thời gian, hành vi đối phó ngầm) và cách viết mục Meta-Inference thuyết phục.", en: "Suppose QUAN and QUAL diverge on a core hypothesis in [TOPIC]. Propose 4 rigorous explanations (hidden moderator, measurement gap, temporal lag, covert workaround) and how to frame the Meta-Inference.", zh: "假设 [TOPIC] 的定量与定性在核心假设上出现分歧，请提出 4 种严谨解释路径（隐性调节、测量偏差、时滞、隐性规避）并指导撰写元推论。" } },
      { id: "s6", stageNum: "Stage 06", title: { vi: "Phản biện Reviewer 2 Chuẩn MISQ / JMMR", en: "Reviewer-2 Mixed Methods Audit", zh: "顶刊审稿人 2 号混合方法质询" }, goal: { vi: "Kiểm tra trước 5 lỗi kinh điển về tích hợp, GRAMMS và độ chặt từng nhánh", en: "Pre-empt top 5 mixed-methods rejection triggers", zh: "提前应对混合方法 5 大拒稿高危点" }, prompt: { vi: "Đóng vai Reviewer 2 của MISQ/JMMR thẩm định bản thảo Mixed Methods về [TOPIC]. Nêu 5 câu hỏi hóc búa nhất về độ tích hợp thực chất, tính nhất quán triết học (Pragmatism), cỡ mẫu từng nhánh và cách phản hồi.", en: "Act as an MISQ/JMMR Reviewer 2 auditing a Mixed Methods manuscript on [TOPIC]. Pose 5 tough critiques on substantive integration, pragmatic coherence, single-strand rigor, and meta-inferences.", zh: "请扮演 MISQ/JMMR 2 号审稿人评审 [TOPIC] 混合方法稿件，针对实质整合度、实用主义一致性、单分支严谨性与元推论提出 5 个尖锐质疑及回应策略。" } },
    ],
  },

  "action-design-science-research": {
    methodSlug: "action-design-science-research",
    accent: "teal",
    eyebrow: {
      vi: "Trạm Nâng cấp Chuyên sâu: Nghiên cứu Khoa học Thiết kế & Hành động (DSR / ADR) trong Kỷ nguyên AI",
      en: "Flagship Upgrade: Design Science & Action Design Research (DSR / ADR) in the AI Era",
      zh: "旗舰专项升级：AI 时代的设计科学研究与行动设计研究 (DSR / ADR) 实验室",
    },
    heading: {
      vi: "4 Công cụ Thực chiến: Định tuyến DSR/ADR & Nguyên lý Thiết kế · Kiểm toán Hevner/FEDS · Ranh giới AI · Prompt 6 Bước",
      en: "4 Applied Modules: DSR/ADR Router · Hevner/FEDS Auditor · AI Rules · 6-Stage Prompts",
      zh: "4 大实战模块：DSR/ADR 选型 · Hevner/FEDS 审计 · AI 合规边界 · 6 步 Prompt",
    },
    headerGlossary: [
      { slug: "design-science-research-dsr", label: "DSR ↗" },
      { slug: "action-research", label: "Action Research ↗" },
      { slug: "pragmatism", label: "Pragmatism ↗" },
      { slug: "triangulation", label: "Evaluation Triang. ↗" },
    ],
    tabLabels: {
      router: { vi: "1. Chọn DSR / ADR & Khung Design Principles", en: "1. DSR / ADR Router & Principles", zh: "1. DSR/ADR 选型与设计原则" },
      auditor: { vi: "2. Kiểm toán Hevner & Đánh giá FEDS", en: "2. Hevner & FEDS Auditor", zh: "2. Hevner 与 FEDS 审计" },
      governance: { vi: "3. Ranh giới AI (Đỏ/Vàng/Xanh)", en: "3. AI Governance Rules", zh: "3. AI 合规边界" },
      prompts: { vi: "4. Bộ Prompt 6 Giai đoạn", en: "4. 6-Stage AI Prompts", zh: "4. 6 步 AI 提示词" },
    },
    defaultTopic: {
      vi: "Thiết kế và đánh giá hệ thống AI hỗ trợ ra quyết định có giải thích (Explainable AI) cho quản trị rủi ro chuỗi cung ứng SME",
      en: "Designing and evaluating an Explainable AI decision-support artifact for SME supply-chain risk governance",
      zh: "面向中小企业供应链风险治理的可解释 AI 决策支持人工制品设计与评估 (DSR/ADR)",
    },
    auditReportPrefix: "dsr-adr-audit",
    auditReportTitle: {
      vi: "Báo cáo Kiểm toán Khoa học Thiết kế (Hevner / Peffers / Sein ADR / Venable FEDS)",
      en: "Q1 Design Science & Action Design Research Rigor Audit",
      zh: "Q1 设计科学与行动设计研究严谨性审计报告",
    },
    routerScenarios: [
      {
        id: "peffers-dsr",
        label: { vi: "Design Science Research (Hevner / Peffers — Tạo Tạo tác IT/AI)", en: "Design Science Research (Hevner / Peffers)", zh: "设计科学研究 (Hevner / Peffers)" },
        summary: {
          vi: "Xây dựng một tạo tác (artifact: thuật toán, mô hình, hệ thống AI, framework) giải quyết bài toán thực tiễn mới và khái quát hóa thành Design Theory.",
          en: "Build an innovative IT/AI artifact (algorithm, system, framework) solving an important problem and formalize nascent Design Theory.",
          zh: "构建创新型 IT/AI 人工制品解决重要现实问题，并提炼出可推广的设计理论与设计原则。",
        },
        recommendedEstimator: {
          vi: "Peffers et al. (2007) 6-Step DSRM + Gregor et al. (2020) Design Principles + Venable FEDS Evaluation",
          en: "Peffers (2007) 6-Step DSRM + Gregor et al. (2020) Design Principles + FEDS Evaluation",
          zh: "Peffers 六步 DSRM + Gregor (2020) 设计原则架构 + Venable FEDS 评估框架",
        },
        robustnessPair: {
          vi: "Đánh giá 2 tầng: Artificial Evaluation (Benchmark/Simulation) + Naturalistic Evaluation (Field Trial với người dùng thật)",
          en: "Dual-tier evaluation: Artificial (benchmark/ablation) + Naturalistic (live user field trial)",
          zh: "双层评估：人工仿真基准测试（消融实验）+ 真实用户现场评估",
        },
        rationale: {
          vi: "Tạp chí Q1 (MISQ, ISR, JMIS, EJIS) bác ngay các bài DSR chỉ dừng ở \"xây phần mềm chạy được\" mà thiếu Kernel Theory và Design Principles có thể tái sử dụng cho cả lớp bài toán (class of problems).",
          en: "Top IS journals reject pure 'software build' papers that lack grounding in Kernel Theory and reusable Design Principles for a class of problems.",
          zh: "信息系统顶刊直接拒稿“仅做成系统”的工程报告，要求必须扎根核心理论并提炼面向同类问题的可复用设计原则。",
        },
        pitfallWarning: {
          vi: "Chỉ đánh giá hiệu năng kỹ thuật (accuracy/F1) mà không kiểm định tính hữu ích thực tế (utility) với người dùng tổ chức.",
          en: "Evaluating only technical metrics (accuracy/latency) without testing real organizational utility with human users.",
          zh: "仅报告算法准确率而缺乏真实组织场景下的人类效用评估。",
        },
        glossaryLinks: [
          { slug: "design-science-research-dsr", label: "DSR ↗" },
          { slug: "pragmatism", label: "Pragmatism ↗" },
        ],
        codeSnippets: [
          {
            id: "template",
            label: "Gregor (2020) Design Principle Schema",
            code: `# GREGOR, KRUSE & SEIDEL (2020) DESIGN PRINCIPLE TEMPLATE: [TOPIC]
DP1 [Name]: For [Implementer / AI Designer] to achieve [Aim: calibrated human trust]
  for [User: SME risk managers] in [Context: volatile supply chains],
  employ [Mechanism: counterfactual explanation + confidence bounds]
  because [Kernel Theory Rationale: reduces automation bias per Cognitive Load Theory].

# Evaluation Matrix (Venable FEDS):
- Formative / Artificial: Ablation benchmark (N = 500 scenarios, latency & accuracy)
- Summative / Naturalistic: Randomized field trial with N = 45 real managers (Decision quality + TAM/Trust).`,
          },
        ],
      },
      {
        id: "sein-adr",
        label: { vi: "Action Design Research (Sein et al., 2011 — Đồng kiến tạo trong Tổ chức)", en: "Action Design Research (Sein et al., 2011 — BIE Cycles)", zh: "行动设计研究 (Sein ADR — 组织内迭代共创)" },
        summary: {
          vi: "Tạo tác IT/AI được đồng thiết kế, thử nghiệm và tinh chỉnh liên tục qua nhiều vòng Building–Intervention–Evaluation (BIE) ngay trong tổ chức thực tế.",
          en: "IT/AI artifact co-shaped directly inside a host organization through iterative Building–Intervention–Evaluation (BIE) cycles.",
          zh: "在真实宿主组织内通过多轮“构建-干预-评估 (BIE)”循环与实践者共同塑造人工制品。",
        },
        recommendedEstimator: {
          vi: "Sein et al. (2011) 4-Stage ADR (Problem Formulation -> BIE Cycles -> Reflection & Learning -> Formalization of Learning)",
          en: "Sein et al. (2011) 4-Stage ADR + Multi-Cycle BIE Log + Formalized Design Principles",
          zh: "Sein 四阶段 ADR + 多轮 BIE 迭代日志 + 正式化设计原则提炼",
        },
        robustnessPair: {
          vi: "Ghi nhật ký tiến hóa tạo tác (Alpha -> Beta -> Production) và chứng minh tính khái quát hóa từ 1 tổ chức sang cả lớp vấn đề",
          en: "Document artifact evolution (Alpha -> Beta -> Live) and abstract from local instance to a general class of problems",
          zh: "记录人工制品从 Alpha 到上线的演进日志，并从个案抽象至同类问题通用原则",
        },
        rationale: {
          vi: "ADR khắc phục khoảng cách giữa thiết kế phòng lab và thực tế tổ chức vì tạo tác phản ánh trực tiếp xung đột quy trình và phản hồi người dùng qua từng chu kỳ.",
          en: "ADR bridges lab-vs-field gaps because the artifact evolves directly in response to real organizational friction across BIE cycles.",
          zh: "ADR 通过现场迭代直接吸收组织摩擦与用户反馈，弥合实验室原型与组织落地的鸿沟。",
        },
        pitfallWarning: {
          vi: "Biến thành dự án tư vấn IT cho 1 công ty duy nhất mà không trừu tượng hóa được tri thức thiết kế mang tính khoa học.",
          en: "Devolving into single-firm IT consulting without formalizing generalizable design knowledge.",
          zh: "沦为单一企业的 IT 咨询项目，未能抽象出普适设计科学知识。",
        },
        glossaryLinks: [
          { slug: "action-research", label: "Action Research ↗" },
          { slug: "design-science-research-dsr", label: "DSR ↗" },
        ],
        codeSnippets: [
          {
            id: "template",
            label: "ADR BIE Cycle Log",
            code: `# SEIN ET AL. (2011) ADR BIE CYCLE LOG: [TOPIC]
- BIE Cycle 1 (Alpha Prototype): Built from Kernel Theory -> Tested with 6 domain experts -> Friction identified
- BIE Cycle 2 (Beta Field Pilot): Redesigned UI/logic -> Deployed in 2 business units (4 weeks) -> Quantitative KPIs + Interviews
- BIE Cycle 3 (Refined Artifact): Stabilized -> Formalized 4 Design Principles for the broader class of problems.`,
          },
        ],
      },
    ],
    auditorFields: [
      {
        id: "bie_cycles",
        kind: "number",
        label: { vi: "Số vòng lặp Thiết kế–Đánh giá (Build–Evaluate / BIE Cycles)", en: "Number of Iterative Build–Evaluate (BIE) Cycles", zh: "构建-评估 (BIE) 迭代循环轮次" },
        min: 1,
        max: 5,
        step: 1,
        defaultValue: 3,
        benchmarkLabel: ">= 2–3 cycles",
        evaluate: (v) =>
          v >= 2
            ? { status: "pass", note: { vi: "Đạt chuẩn vòng lặp tiến hóa tạo tác: chứng minh thiết kế trưởng thành qua bằng chứng thực nghiệm.", en: "Strong iterative rigor: demonstrates evidence-driven artifact refinement.", zh: "迭代扎实：充分展示人工制品基于实证反馈的演进成熟过程。" } }
            : { status: "fail", note: { vi: "Chỉ có 1 vòng thiết kế–đánh giá duy nhất: khó thuyết phục hội đồng phản biện DSR/ADR Q1.", en: "Single build-evaluate pass: rarely passes Q1 DSR/ADR scrutiny.", zh: "仅有一轮单次构建评估：难以通过 Q1 设计科学审稿。" } },
      },
      {
        id: "kernel_theory",
        kind: "boolean",
        label: { vi: "Có nền tảng Lý thuyết Lõi (Kernel Theory) & Design Principles chuẩn Gregor (2020)", en: "Grounded in Kernel Theory & Formal Design Principles (Gregor 2020)", zh: "扎根核心理论并提炼规范设计原则 (Gregor 2020)" },
        defaultValue: true,
        benchmarkLabel: "Mandatory (MISQ / ISR)",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Phân biệt rõ đóng góp khoa học thiết kế với báo cáo kỹ thuật phần mềm thông thường.", en: "Clearly elevates the artifact from engineering software to publishable Design Theory.", zh: "成功将工程系统升华为可发表的设计科学理论贡献。" } }
            : { status: "fail", note: { vi: "Thiếu Kernel Theory / Design Principles: nguy cơ desk-reject rất cao ở tạp chí IS/Quản trị.", en: "Missing Kernel Theory / Design Principles risks immediate desk rejection.", zh: "缺少核心理论与设计原则极易被顶刊直接退稿。" } },
      },
      {
        id: "naturalistic_eval",
        kind: "boolean",
        label: { vi: "Có Đánh giá Tự nhiên (Naturalistic Field/User Evaluation) ngoài Benchmark kỹ thuật", en: "Naturalistic Human/Organizational Evaluation Conducted (FEDS)", zh: "已开展真实用户/组织现场评估（不仅限技术基准）" },
        defaultValue: true,
        benchmarkLabel: "Required for Q1 Utility",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Đạt chuẩn Venable FEDS: chứng minh cả hiệu năng kỹ thuật lẫn giá trị hữu ích trong tổ chức thật.", en: "Meets Venable FEDS: proves both technical soundness and real-world organizational utility.", zh: "符合 FEDS 标准：同时验证技术可行性与真实组织效用。" } }
            : { status: "warn", note: { vi: "Mới chỉ có đánh giá giả lập (Artificial): cần bổ sung thử nghiệm người dùng thật hoặc thí nghiệm hành vi.", en: "Artificial evaluation only: add a realistic user experiment or field pilot.", zh: "目前仅为仿真评估：建议补充真实用户实验或现场试点。" } },
      },
      {
        id: "baseline_comp",
        kind: "boolean",
        label: { vi: "Đã so sánh Tạo tác mới với Baseline hiện hữu (Ablation / SOTA Benchmark)", en: "Benchmarked Against Status-Quo Baseline / Ablation", zh: "已与现有基线方案或消融版本对比评估" },
        defaultValue: true,
        benchmarkLabel: "Required (Hevner Guideline 3)",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Chứng minh rõ giá trị gia tăng (delta utility) của từng thành phần thiết kế.", en: "Demonstrates incremental utility of each architectural design choice.", zh: "清晰量化每项设计特征带来的增量效用。" } }
            : { status: "fail", note: { vi: "Chưa có đối chứng baseline: không chứng minh được tạo tác mới tốt hơn cách làm hiện tại.", en: "No baseline comparison: cannot prove the artifact outperforms existing practice.", zh: "缺少基线对比：无法证明新人工制品优于现有方案。" } },
      },
    ],
    governanceRules: [
      { zone: "red", title: { vi: "Cấm coi việc gói 1 prompt LLM đơn giản là Tạo tác DSR mới", en: "No Passing Off a Thin LLM Prompt Wrapper as a Novel DSR Artifact", zh: "严禁将简单大模型套壳冒充创新 DSR 人工制品" }, detail: { vi: "Tạo tác AI chuẩn Q1 phải có kiến trúc thiết kế mới, cơ chế kiểm soát rủi ro và liên kết rõ với Kernel Theory.", en: "Publishable AI artifacts require genuine architectural innovation, guardrails, and Kernel Theory grounding.", zh: "Q1 级 AI 人工制品必须具备实质架构创新、风控机制与理论支撑。" } },
      { zone: "red", title: { vi: "Cấm chỉ dùng người dùng ảo AI để đánh giá Summative Utility", en: "No Replacing Real Human Field Evaluation with AI Personas", zh: "严禁用 AI 虚拟用户替代真实组织终结性评估" }, detail: { vi: "Thử nghiệm người dùng ảo chỉ dùng ở pha Formative rất sớm; đánh giá Summative bắt buộc có người dùng thật.", en: "Simulated personas cannot substitute for real human stakeholders in summative utility evaluation.", zh: "虚拟用户仅可用于早期探索，终结性效用评估必须有真实人类参与。" } },
      { zone: "red", title: { vi: "Cấm ngụy tạo log thử nghiệm hoặc bỏ qua ca thất bại của hệ thống", en: "No Hiding Artifact Failure Modes or Edge Cases", zh: "严禁隐瞒人工制品失败案例与边界缺陷" }, detail: { vi: "Ghi nhận trung thực lỗi của tạo tác qua các chu kỳ BIE là nền tảng để rút ra Design Principles sắc bén.", en: "Honest reporting of BIE failures and limitations is essential to credible design theorizing.", zh: "如实记录各轮 BIE 失败与局限是提炼扎实设计原则的前提。" } },
      { zone: "yellow", title: { vi: "Dùng AI tăng tốc dựng nguyên mẫu Alpha/Beta (Rapid Prototyping)", en: "AI-Accelerated Alpha/Beta Prototyping", zh: "借助 AI 加速 Alpha/Beta 原型开发" }, detail: { vi: "Hoàn toàn hợp lệ để dựng nhanh giao diện/code mẫu, nhưng tác giả phải kiểm toán bảo mật, logic và kiến trúc thiết kế.", en: "Legitimate for rapid prototyping, provided authors audit architecture, security, and design fidelity.", zh: "可用于快速搭建原型，但作者必须全面审计架构逻辑与安全性。" } },
      { zone: "yellow", title: { vi: "Mô phỏng Stress-Test ở pha Artificial Evaluation", en: "AI-Assisted Artificial Stress-Testing", zh: "人工评估阶段的 AI 压力测试" }, detail: { vi: "Dùng AI sinh hàng trăm kịch bản biên (edge-case scenarios) kiểm thử độ bền trước khi đưa ra thực địa.", en: "Generate adversarial edge-case scenarios to stress-test artifact robustness before field rollout.", zh: "生成对抗性边界场景测试系统鲁棒性，再投入现场试点。" } },
      { zone: "yellow", title: { vi: "Chuẩn hóa cấu trúc Design Principles (Gregor et al., 2020)", en: "Design Principle Formalization Audit", zh: "设计原则规范化核查" }, detail: { vi: "Nhờ AI rà soát xem từng Design Principle đã đủ 5 thành phần (Aim, Context, Mechanism, Implementer, Rationale) chưa.", en: "Audit each Design Principle against Gregor et al.'s (2020) 5 structural components.", zh: "对照 Gregor (2020) 五要素核查每条设计原则的完整性。" } },
      { zone: "green", title: { vi: "Tài liệu hóa kiến trúc hệ thống & sơ đồ DSRM/ADR", en: "Architecture & DSRM/ADR Diagramming", zh: "系统架构与 DSRM/ADR 流程图绘制" }, detail: { vi: "Vẽ sơ đồ kiến trúc tạo tác, luồng BIE cycles và chiến lược đánh giá FEDS rõ nét.", en: "Create clear artifact architecture blueprints, BIE timelines, and FEDS evaluation maps.", zh: "绘制清晰的人工制品架构图、BIE 时间轴与 FEDS 评估矩阵。" } },
      { zone: "green", title: { vi: "Xây dựng bộ tiêu chí đo lường đánh giá (Evaluation Rubric)", en: "Evaluation Metric & Instrument Structuring", zh: "多维评估指标体系构建" }, detail: { vi: "Ánh xạ từng yêu cầu thiết kế (Meta-Requirement) sang chỉ tiêu đo lường định lượng và định tính tương ứng.", en: "Map every meta-requirement directly to quantitative KPIs and qualitative interview metrics.", zh: "将每项元需求一一映射至定量 KPI 与定性访谈评估项。" } },
      { zone: "green", title: { vi: "Kiểm tra 7 nguyên tắc Hevner (2004) & Ma trận Đóng góp Gregor-Hevner (2013)", en: "Hevner (2004) & Contribution Matrix Audit", zh: "Hevner 七原则与贡献矩阵自查" }, detail: { vi: "Định vị rõ đóng góp thuộc nhóm Improvement, Invention hay Exaptation trước khi nộp bài.", en: "Classify knowledge contribution (Improvement, Invention, Exaptation) cleanly before submission.", zh: "精准定位知识贡献类型（改进、发明或外推适应）。" } },
    ],
    disclosureTemplate: {
      vi: "Nghiên cứu Khoa học Thiết kế / ADR này sử dụng công cụ AI hỗ trợ lập trình nguyên mẫu (prototyping) và tạo kịch bản kiểm thử biên ở giai đoạn Artificial Evaluation. Toàn bộ thiết kế kiến trúc dựa trên Kernel Theory, các vòng đánh giá thực địa với người dùng thật và việc khái quát hóa Design Principles do nhóm tác giả thực hiện độc lập.",
      en: "This DSR / ADR study used AI tools to accelerate prototype coding and edge-case scenario testing during artificial evaluation. All Kernel-Theory grounding, naturalistic field evaluations with human users, and formalization of Design Principles were executed independently by the authors.",
      zh: "本 DSR/ADR 研究借助 AI 工具加速原型开发及人工评估阶段的边界测试。全部核心理论锚定、真实用户现场评估及设计原则形式化提炼均由作者独立完成。",
    },
    promptKit: [
      { id: "s1", stageNum: "Stage 01", title: { vi: "Định vị Đóng góp (Gregor & Hevner) & Kernel Theory", en: "Contribution Matrix & Kernel Theory", zh: "知识贡献定位与核心理论锚定" }, goal: { vi: "Xác định bài toán thuộc Improvement/Invention/Exaptation và chọn lý thuyết lõi", en: "Position DSR contribution and anchor in Kernel Theory", zh: "定位 DSR 贡献象限并绑定核心理论" }, prompt: { vi: "Cho dự án DSR/ADR về [TOPIC], hãy: (1) Định vị đóng góp trong ma trận Gregor & Hevner (2013) (Improvement vs. Exaptation vs. Invention); (2) Đề xuất 2 Kernel Theories vững chắc làm nền cho thiết kế tạo tác; (3) Nêu rõ 'Class of Problems' mà tạo tác giải quyết.", en: "For a DSR/ADR project on [TOPIC]: (1) position the contribution in Gregor & Hevner's (2013) matrix; (2) propose 2 rigorous Kernel Theories; (3) define the broader 'Class of Problems' addressed.", zh: "请为 [TOPIC] 的 DSR/ADR 研究：(1) 在 Gregor & Hevner (2013) 矩阵中定位贡献；(2) 推荐 2 个扎实的核心理论；(3) 界定所解决的“同类问题”。" } },
      { id: "s2", stageNum: "Stage 02", title: { vi: "Ánh xạ Meta-Requirements -> Design Principles (Gregor 2020)", en: "Meta-Requirements to Design Principles", zh: "元需求至设计原则映射" }, goal: { vi: "Chuyển hóa nhu cầu thực tiễn và lý thuyết thành bộ Design Principles sắc nét", en: "Formalize 4 reusable Design Principles per Gregor et al. (2020)", zh: "按 Gregor (2020) 提炼 4 条可复用设计原则" }, prompt: { vi: "Xây dựng bảng ánh xạ cho đề tài [TOPIC] gồm 4 dòng: Vấn đề thực tiễn -> Kernel Theory -> Meta-Requirement (MR1–MR4) -> Design Principle (DP1–DP4 theo chuẩn cấu trúc Gregor et al., 2020) -> Tính năng tạo tác (Design Features).", en: "Build a 4-row DSR mapping table for [TOPIC]: Field Problem -> Kernel Theory -> Meta-Requirement (MR1-4) -> Design Principle (DP1-4 per Gregor et al., 2020) -> Concrete Design Features.", zh: "请为 [TOPIC] 构建 4 行映射表：现实痛点 -> 核心理论 -> 元需求 (MR1-4) -> 规范设计原则 (DP1-4, Gregor 2020) -> 具体人工制品功能特征。" } },
      { id: "s3", stageNum: "Stage 03", title: { vi: "Lập Kế hoạch 3 Vòng BIE (Build–Intervention–Evaluation)", en: "3-Cycle BIE Evolution Plan", zh: "三轮 BIE 迭代演进计划" }, goal: { vi: "Thiết kế lộ trình tiến hóa tạo tác từ Alpha -> Beta -> Triển khai thực địa", en: "Plan structured Alpha, Beta, and Field BIE iterations", zh: "规划 Alpha、Beta 至现场部署的迭代路径" }, prompt: { vi: "Thiết kế lộ trình 3 vòng BIE (Build–Intervention–Evaluation) cho tạo tác [TOPIC]: mục tiêu từng vòng, đối tượng tham gia đồng thiết kế, cơ chế thu thập phản hồi và tiêu chí nâng cấp sang vòng tiếp theo.", en: "Design a 3-cycle BIE roadmap for [TOPIC]: specify each cycle's build scope, practitioner co-designers, feedback metrics, and exit criteria.", zh: "请为 [TOPIC] 设计三轮 BIE 迭代路线图：明确每轮构建范围、实践者共创角色、反馈指标与晋级标准。" } },
      { id: "s4", stageNum: "Stage 04", title: { vi: "Thiết kế Chiến lược Đánh giá FEDS (Artificial + Naturalistic)", en: "Venable FEDS Evaluation Strategy", zh: "Venable FEDS 双层评估方案" }, goal: { vi: "Kết hợp đánh giá kỹ thuật (ablation/benchmark) và đánh giá người dùng thật", en: "Combine technical benchmarks with live naturalistic user trials", zh: "融合技术基准消融与真实用户现场评估" }, prompt: { vi: "Thiết kế chiến lược đánh giá 2 tầng theo khung Venable et al. (2016) FEDS cho đề tài [TOPIC]: (1) Formative/Artificial evaluation (so sánh baseline & ablation), và (2) Summative/Naturalistic evaluation (thí nghiệm hoặc thử nghiệm thực địa với người dùng thật).", en: "Design a dual-tier Venable et al. (2016) FEDS evaluation plan for [TOPIC]: (1) Formative/Artificial benchmarking & ablation, and (2) Summative/Naturalistic field or lab evaluation with real users.", zh: "请按 Venable 等 (2016) FEDS 框架为 [TOPIC] 设计双层评估方案：(1) 形成性/人工基准与消融测试；(2) 终结性/真实用户现场或实验评估。" } },
      { id: "s5", stageNum: "Stage 05", title: { vi: "Viết Cấu trúc Bài báo DSR Chuẩn Gregor & Hevner (2013)", en: "Q1 DSR Manuscript Structure", zh: "Gregor & Hevner 顶刊论文架构" }, goal: { vi: "Sắp xếp bố cục 7 phần cân bằng giữa Thiết kế, Đánh giá và Đóng góp Lý thuyết", en: "Balance artifact build, evaluation, and design theory cleanly", zh: "平衡人工制品构建、评估与设计理论贡献篇幅" }, prompt: { vi: "Lập dàn ý chi tiết bài báo DSR/ADR chuẩn MISQ/ISR (Gregor & Hevner, 2013) cho đề tài [TOPIC], phân bổ tỷ lệ từ khóa hợp lý giữa Problem Relevance, Artifact Description, Evaluation và Theoretical Contribution.", en: "Outline a MISQ/ISR-style DSR/ADR manuscript (Gregor & Hevner, 2013) for [TOPIC], with word-budget allocation across Problem Relevance, Artifact Design, Evaluation, and Design Theory.", zh: "请按 Gregor & Hevner (2013) 规范为 [TOPIC] 规划 MISQ/ISR 风格论文大纲，合理分配问题相关性、设计描述、评估与理论贡献篇幅。" } },
      { id: "s6", stageNum: "Stage 06", title: { vi: "Phản biện Reviewer 2 Chuẩn MISQ / JMIS / EJIS", en: "Reviewer-2 DSR/ADR Audit", zh: "IS 顶刊审稿人 2 号质询" }, goal: { vi: "Phòng thủ trước 5 chỉ trích quen thuộc nhất về DSR", en: "Pre-empt the top 5 Q1 DSR rejection critiques", zh: "提前应对设计科学 5 大常见拒稿理由" }, prompt: { vi: "Đóng vai Reviewer 2 khó tính của MISQ/JMIS thẩm định bài DSR/ADR về [TOPIC]. Đặt 5 câu hỏi sắc bén nhất (chỉ là kỹ thuật thiếu lý thuyết, đánh giá thiếu baseline, tạo tác quá đặc thù khó khái quát, hộp đen AI) và cách trả lời.", en: "Act as a strict MISQ/JMIS Reviewer 2 auditing a DSR/ADR paper on [TOPIC]. Pose 5 sharp critiques (pure engineering without theory, weak baseline, low generalizability, AI black box) with concrete fixes.", zh: "请扮演 MISQ/JMIS 2 号审稿人评审 [TOPIC] 稿件，针对偏工程缺理论、基线薄弱、难以推广与 AI 黑箱提出 5 个尖锐质疑及改进方案。" } },
    ],
  },

  "delphi-expert-consensus": {
    methodSlug: "delphi-expert-consensus",
    accent: "teal",
    eyebrow: {
      vi: "Trạm Nâng cấp Chuyên sâu: Phương pháp Đồng thuận Chuyên gia (Delphi / e-Delphi) trong Kỷ nguyên AI",
      en: "Flagship Upgrade: Delphi Expert Consensus (e-Delphi / Real-Time) in the AI Era",
      zh: "旗舰专项升级：AI 时代的德尔菲专家共识法 (Delphi / e-Delphi) 实验室",
    },
    heading: {
      vi: "4 Công cụ Thực chiến: Định tuyến Delphi & Sinh Code IQR/Kendall · Kiểm toán Đồng thuận · Ranh giới AI · Prompt 6 Bước",
      en: "4 Applied Modules: Delphi Router & IQR/Kendall Code · Consensus Auditor · AI Rules · 6-Stage Prompts",
      zh: "4 大实战模块：德尔菲选型与代码 · 共识度审计 · AI 合规边界 · 6 步 Prompt",
    },
    headerGlossary: [
      { slug: "delphi-technique", label: "Delphi Technique ↗" },
      { slug: "delphi-consensus-criteria", label: "Consensus Criteria ↗" },
      { slug: "modified-delphi-method-e-delphi", label: "e-Delphi ↗" },
      { slug: "kendalls-tau-tau-b-tau-c", label: "Kendall's W / Tau ↗" },
    ],
    tabLabels: {
      router: { vi: "1. Chọn Biến thể Delphi & Sinh Code", en: "1. Delphi Router & Code", zh: "1. 德尔菲选型与代码" },
      auditor: { vi: "2. Kiểm toán Hội đồng, IQR & Ổn định", en: "2. Panel & Consensus Auditor", zh: "2. 专家组与共识审计" },
      governance: { vi: "3. Ranh giới AI (Đỏ/Vàng/Xanh)", en: "3. AI Governance Rules", zh: "3. AI 合规边界" },
      prompts: { vi: "4. Bộ Prompt 6 Giai đoạn", en: "4. 6-Stage AI Prompts", zh: "4. 6 步 AI 提示词" },
    },
    defaultTopic: {
      vi: "Xây dựng bộ tiêu chí kiểm toán quản trị AI có trách nhiệm (Responsible AI Governance) cho các bệnh viện và tổ chức tài chính",
      en: "Establishing a consensus Responsible AI Governance audit framework for healthcare and financial institutions",
      zh: "构建医疗与金融机构负责任 AI 治理审计指标体系（德尔菲专家共识法）",
    },
    auditReportPrefix: "delphi-consensus-audit",
    auditReportTitle: {
      vi: "Báo cáo Kiểm toán Phương pháp Delphi Chuẩn CREDES / ACCORD (Q1)",
      en: "Q1 Delphi Expert Consensus Rigor Audit (CREDES / ACCORD)",
      zh: "Q1 德尔菲专家共识法严谨性审计报告 (CREDES / ACCORD)",
    },
    routerScenarios: [
      {
        id: "modified-edelphi",
        label: { vi: "Modified e-Delphi (3 Vòng — Chuẩn Q1 Phổ biến nhất)", en: "Modified e-Delphi (3-Round Q1 Standard)", zh: "改良电子德尔菲 (3 轮 Q1 主流标准)" },
        summary: {
          vi: "Vòng 1 khởi tạo từ tổng quan tài liệu + câu hỏi mở bổ sung của chuyên gia; Vòng 2–3 chấm điểm Likert + phản hồi ẩn danh (Median, IQR, bình luận).",
          en: "Round 1 seeds items from SLR + open expert additions; Rounds 2-3 iterate Likert ratings with anonymized controlled feedback (Median, IQR, rationales).",
          zh: "第 1 轮基于系统综述初拟指标并开放专家增补；第 2-3 轮采用李克特评分与匿名受控反馈（中位数、IQR 与理由汇总）。",
        },
        recommendedEstimator: {
          vi: "3-Round Modified e-Delphi + Pre-Specified Consensus Rules (Median >= 4/5, IQR <= 1.0, >= 75% Agreement) + Stability Check",
          en: "3-Round Modified e-Delphi + A Priori Consensus (Median >= 4/5, IQR <= 1.0, >= 75% Agree) + Round Stability",
          zh: "三轮改良 e-Delphi + 事前设定共识标准（中位数 >= 4/5、IQR <= 1.0、同意率 >= 75%）+ 轮间稳定性检验",
        },
        robustnessPair: {
          vi: "Kiểm định ổn định giữa các vòng (Wilcoxon signed-rank p > 0.05 hoặc < 15% thay đổi điểm) + Hệ số Kendall's W cho bài toán xếp hạng",
          en: "Inter-round stability check (Wilcoxon p > 0.05 or < 15% rating shift) + Kendall's W for ranking tasks",
          zh: "轮间稳定性检验（Wilcoxon p > 0.05 或变动率 < 15%）+ 排序任务报告 Kendall's W",
        },
        rationale: {
          vi: "Von der Gracht (2012, TFSC) nhấn mạnh: chỉ báo cáo đồng thuận là chưa đủ, bắt buộc phải công bố tiêu chí dừng (stopping criterion) và tính ổn định (stability) giữa các vòng trước khi bắt đầu.",
          en: "Von der Gracht (2012, TFSC) stresses that consensus thresholds and inter-round stability stopping rules must be defined a priori.",
          zh: "Von der Gracht (2012, TFSC) 指出，必须事前明确定义共识阈值与轮间稳定性终止准则，不可事后随意截断。",
        },
        pitfallWarning: {
          vi: "Báo cáo Mean/SD cho thang Likert thứ bậc thay vì Median/IQR, hoặc không kiểm soát tỷ lệ bỏ cuộc (attrition > 30%) giữa các vòng.",
          en: "Reporting Mean/SD alone on skewed ordinal scales instead of Median/IQR, or ignoring > 30% panel attrition.",
          zh: "对偏态顺序李克特数据仅报告均值/标准差而非中位数/IQR，或忽略超过 30% 的专家流失。",
        },
        glossaryLinks: [
          { slug: "modified-delphi-method-e-delphi", label: "e-Delphi ↗" },
          { slug: "delphi-consensus-criteria", label: "Consensus ↗" },
        ],
        codeSnippets: [
          {
            id: "r",
            label: "R (Consensus IQR + Kendall W + Stability)",
            code: `# Q1 Delphi Consensus & Stability Pipeline
library(dplyr)
library(irr)

# 1. Per-item consensus metrics (5-point Likert: 4 or 5 = Agree)
delphi_summary <- df_r3 %>%
  group_by(item_id) %>%
  summarise(
    n = n(),
    median = median(score, na.rm = TRUE),
    iqr = IQR(score, na.rm = TRUE),
    pct_agree = mean(score >= 4, na.rm = TRUE) * 100,
    consensus = (median >= 4 & iqr <= 1.0 & pct_agree >= 75)
  )
print(delphi_summary)

# 2. Kendall's W concordance across expert rankings (rows = items, cols = experts)
kendall(rank_matrix, correct = TRUE)

# 3. Round 2 vs Round 3 Stability (Wilcoxon paired test)
wilcox.test(df_r2$score, df_r3$score, paired = TRUE)`,
          },
          {
            id: "python",
            label: "Python (scipy IQR & Stability)",
            code: `import pandas as pd
import numpy as np
from scipy.stats import wilcoxon

summary = df_r3.groupby("item_id")["score"].agg(
    n="count",
    median="median",
    iqr=lambda s: np.percentile(s, 75) - np.percentile(s, 25),
    pct_agree=lambda s: (s >= 4).mean() * 100,
)
summary["consensus"] = (summary["median"] >= 4) & (summary["iqr"] <= 1.0) & (summary["pct_agree"] >= 75)
print(summary)`,
          },
        ],
      },
      {
        id: "policy-fuzzy-delphi",
        label: { vi: "Policy / Fuzzy Delphi (TFSC — Bất đồng & Đa bên liên quan)", en: "Policy / Fuzzy Delphi (Multi-Stakeholder Dissensus)", zh: "政策/模糊德尔菲法（多利益相关方与分歧映射）" },
        summary: {
          vi: "Khám phá cả điểm đồng thuận lẫn điểm bất đồng có chủ đích (dissensus) giữa các nhóm chuyên gia (nhà quản lý, doanh nghiệp, học giả) hoặc dùng số mờ tam giác (TFN).",
          en: "Maps both consensus and structured dissensus across stakeholder panels (regulators, industry, academia) or applies Triangular Fuzzy Numbers.",
          zh: "同时刻画不同利益相关方（监管、产业、学界）的共识与结构性分歧，或结合三角模糊数处理不确定性。",
        },
        recommendedEstimator: {
          vi: "Multi-Panel Policy Delphi (Stratified Analysis) hoặc Fuzzy Delphi Method (TFN Defuzzification + Threshold d <= 0.2)",
          en: "Stratified Policy Delphi (Sub-panel Comparison) or Fuzzy Delphi (TFN + Vertex Distance d <= 0.2)",
          zh: "分层政策德尔菲（子群组对比）或模糊德尔菲法（三角模糊数去模糊化与阈值 d <= 0.2）",
        },
        robustnessPair: {
          vi: "Kiểm định Kruskal-Wallis / Mann-Whitney so sánh khác biệt giữa các nhóm chuyên gia (Học giả vs. Thực tiễn)",
          en: "Kruskal-Wallis / Mann-Whitney cross-panel tests comparing Academic vs. Practitioner experts",
          zh: "采用 Kruskal-Wallis / Mann-Whitney 检验比较学界与业界专家评分差异",
        },
        rationale: {
          vi: "Trong các vấn đề chính sách công nghệ mới (như quản trị AI), việc chỉ ra chính xác *nơi nào* nhà quản lý và doanh nghiệp bất đồng thường có giá trị học thuật ngang bằng điểm đồng thuận.",
          en: "In emerging-tech policy (e.g., AI governance), pinpointing exactly *where* regulators and industry diverge is as valuable as consensus.",
          zh: "在前沿科技政策领域，精准揭示监管方与产业界的分歧焦点同样具有极高学术价值。",
        },
        pitfallWarning: {
          vi: "Gộp chung 3 nhóm chuyên gia chênh lệch số lượng lớn mà không phân tích phân tầng theo nhóm.",
          en: "Pooling imbalanced stakeholder groups without subgroup stratification, letting the largest group drown out minorities.",
          zh: "将人数悬殊的不同专家群体直接混合统计，掩盖少数关键群体的核心意见。",
        },
        glossaryLinks: [
          { slug: "delphi-technique", label: "Delphi Technique ↗" },
          { slug: "classical-delphi-method", label: "Classical Delphi ↗" },
        ],
        codeSnippets: [
          {
            id: "r",
            label: "R (Subgroup Kruskal-Wallis + TFN)",
            code: `# Cross-stakeholder dissensus check (Academics vs Regulators vs Industry)
kruskal.test(score ~ stakeholder_group, data = subset(df_r3, item_id == "ITEM_01"))

# Triangular Fuzzy Number (TFN) defuzzification (Center of Area)
# Assuming each expert provides (l, m, u) or Likert mapped to TFN
df_tfn <- df_r3 %>%
  group_by(item_id) %>%
  summarise(L = min(l), M = exp(mean(log(m))), U = max(u),
            defuzz = (L + M + U) / 3)`,
          },
        ],
      },
    ],
    auditorFields: [
      {
        id: "panel_size",
        kind: "number",
        label: { vi: "Số lượng chuyên gia hoàn thành vòng cuối (Final Panel n)", en: "Final-Round Completing Experts (n)", zh: "完成最终轮次的专家人数 (n)" },
        min: 5,
        max: 80,
        step: 1,
        defaultValue: 24,
        benchmarkLabel: "15–35 experts (homogeneous) / 30+ (multi-panel)",
        evaluate: (v) =>
          v >= 15
            ? { status: "pass", note: { vi: "Quy mô hội đồng chuyên gia vững chắc theo chuẩn TFSC/CREDES (15–35+ chuyên gia).", en: "Solid expert panel size aligned with TFSC/CREDES norms (15-35+).", zh: "专家组规模扎实，符合 TFSC 与 CREDES 国际规范。" } }
            : v >= 10
              ? { status: "warn", note: { vi: "Cỡ hội đồng nhỏ (10–14): chỉ chấp nhận nếu là lĩnh vực siêu hẹp và chứng minh rõ tiêu chuẩn tuyển chọn chuyên gia cấp cao.", en: "Small panel (10-14): defend rigorously via strict senior-expertise inclusion criteria.", zh: "规模偏小（10-14）：须严格论证细分领域顶级专家入选门槛。" } }
              : { status: "fail", note: { vi: "Quá ít chuyên gia (< 10): thiếu độ tin cậy và đa dạng quan điểm cho nghiên cứu Delphi Q1.", en: "Under-sized panel (< 10): insufficient reliability for Q1 Delphi consensus.", zh: "专家人数过少（< 10）：共识信度与代表性不足。" } },
      },
      {
        id: "retention_rate",
        kind: "number",
        label: { vi: "Tỷ lệ duy trì chuyên gia đến vòng cuối (Retention Rate %)", en: "Panel Retention Rate Across Rounds (%)", zh: "跨轮次专家保留率 (%)" },
        min: 30,
        max: 100,
        step: 5,
        defaultValue: 80,
        benchmarkLabel: ">= 70% retention",
        evaluate: (v) =>
          v >= 70
            ? { status: "pass", note: { vi: "Đạt chuẩn Q1 (>= 70%): hạn chế tối đa thiên lệch chọn lọc do bỏ cuộc (attrition bias).", en: "Meets Q1 benchmark (>= 70%): minimizes panel attrition bias.", zh: "达到 Q1 保留率标准（>= 70%），有效控制流失偏误。" } }
            : v >= 55
              ? { status: "warn", note: { vi: "Tỷ lệ duy trì trung bình (55–69%): bắt buộc so sánh đặc điểm & điểm Vòng 1 giữa nhóm ở lại vs. nhóm bỏ cuộc.", en: "Moderate retention (55-69%): test Round-1 score differences between completers and dropouts.", zh: "保留率偏紧：必须检验留存与流失专家在第 1 轮评分是否存在系统差异。" } }
              : { status: "fail", note: { vi: "Mất mẫu nghiêm trọng (< 55%): đồng thuận ở vòng cuối có thể chỉ là ảo giác do người bất đồng bỏ cuộc!", en: "Severe attrition (< 55%): apparent consensus may be an artifact of dissenting experts dropping out.", zh: "专家流失严重（< 55%）：终轮共识极可能是异见者退出造成的假象！" } },
      },
      {
        id: "apriori_rules",
        kind: "boolean",
        label: { vi: "Đã định nghĩa TRƯỚC tiêu chí Đồng thuận (IQR/%) & Ổn định (Stopping Rule)", en: "A Priori Consensus Thresholds & Stability Stopping Rule Defined", zh: "已事前界定共识阈值（IQR/同意率）与稳定性终止规则" },
        defaultValue: true,
        benchmarkLabel: "Mandatory (von der Gracht, 2012)",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Loại trừ hoàn toàn nghi ngờ thay đổi ngưỡng đồng thuận tùy tiện sau khi xem dữ liệu.", en: "Eliminates suspicion of post-hoc threshold manipulation.", zh: "彻底排除事后随意调整共识阈值的质疑。" } }
            : { status: "fail", note: { vi: "Thiếu tiêu chí định trước: Reviewer TFSC/JBR sẽ chất vấn ngay tính khách quan của kết quả đồng thuận.", en: "Missing a priori rules invites immediate methodological rejection.", zh: "缺少事前标准将遭到审稿人直接质疑。" } },
      },
      {
        id: "controlled_feedback",
        kind: "boolean",
        label: { vi: "Đã gửi Phản hồi Có kiểm soát Ẩn danh (Median/IQR + Lý do thiểu số) giữa các vòng", en: "Anonymized Controlled Feedback (Median/IQR + Minority Reasons) Sent", zh: "轮间已向专家提供匿名受控反馈（含中位数/IQR 及少数派理由）" },
        defaultValue: true,
        benchmarkLabel: "Core Delphi Pillar",
        evaluate: (v) =>
          v
            ? { status: "pass", note: { vi: "Đúng bản chất Delphi: cho phép chuyên gia cân nhắc lập luận của nhóm thiểu số mà không bị áp lực đám đông.", en: "True Delphi iteration: lets experts weigh minority arguments without social conformity pressure.", zh: "体现德尔菲核心精髓：既呈现少数派论证又避免群体从众压力。" } }
            : { status: "fail", note: { vi: "Không gửi phản hồi ẩn danh giữa các vòng thì chỉ là khảo sát lặp lại, KHÔNG phải Delphi!", en: "Without anonymized controlled feedback between rounds, the study is merely a repeated survey.", zh: "若无轮间匿名受控反馈，则仅是重复问卷而非德尔菲法！" } },
      },
    ],
    governanceRules: [
      { zone: "red", title: { vi: "Cấm dùng AI \"đóng vai chuyên gia\" thay thế hội đồng người thật", en: "No Substituting LLM Personas for Real Human Experts", zh: "严禁用 AI 虚拟专家替代真实人类专家组" }, detail: { vi: "Trừ khi bài báo là nghiên cứu phương pháp luận so sánh riêng biệt, hội đồng Delphi chính thức bắt buộc gồm chuyên gia thật được tuyển chọn minh bạch.", en: "An official Delphi panel must consist of vetted real-world human experts; AI personas are never valid substitutes.", zh: "正式德尔菲专家组必须由经过透明资质审核的真实人类专家构成。" } },
      { zone: "red", title: { vi: "Cấm dùng AI xóa bớt ý kiến thiểu số khi tổng hợp phản hồi vòng sau", en: "No AI Smoothing Away Minority Dissent in Feedback", zh: "严禁用 AI 摘要抹平轮间反馈中的少数派异见" }, detail: { vi: "LLM thường tóm tắt theo xu hướng số đông, làm mất các luận điểm phản biện quý giá của chuyên gia thiểu số.", en: "LLM summaries naturally gravitate toward majority views, erasing crucial minority expert rationales.", zh: "大模型摘要天然偏向多数意见，极易吞没极具洞见的少数派论证。" } },
      { zone: "red", title: { vi: "Cấm thay đổi ngưỡng đồng thuận (vd: hạ từ 80% xuống 65%) sau khi xem kết quả", en: "No Post-Hoc Consensus Threshold Lowering", zh: "严禁查看结果后事后降低共识门槛" }, detail: { vi: "Mọi tiêu chí giữ/loại mục và tiêu chí dừng phải được chốt trước Vòng 1 (ưu tiên pre-register trên OSF).", en: "Retention and stopping thresholds must be locked before Round 1 (ideally preregistered on OSF).", zh: "指标保留与终止阈值必须在第 1 轮前锁定（建议 OSF 预注册）。" } },
      { zone: "yellow", title: { vi: "Gom cụm bình luận mở Vòng 1 bằng AI + Rà soát 100% thủ công", en: "AI Clustering of Round-1 Open Comments (100% Human Audit)", zh: "AI 辅助聚类第 1 轮开放意见（须 100% 人工复核）" }, detail: { vi: "AI giúp gom nhanh ý trùng lặp giữa 30 chuyên gia trong thời gian gấp giữa các vòng, nhưng tác giả phải duyệt lại từng ý thiểu số.", en: "Accelerates turnaround between rounds to reduce dropout, with 100% human check to preserve minority arguments.", zh: "加快轮间整理速度以降低专家流失，但须全量人工复核保留少数派观点。" } },
      { zone: "yellow", title: { vi: "Kiểm tra tính rõ ràng & không định hướng của bảng hỏi Vòng 1", en: "Pre-Pilot Questionnaire Clarity Audit", zh: "第 1 轮问卷清晰度与无引导性审查" }, detail: { vi: "Dùng AI phát hiện câu hỏi hai vế (double-barreled) hoặc thuật ngữ mơ hồ trước khi gửi hội đồng chuyên gia.", en: "Flag double-barreled items and ambiguous wording before launching Round 1 to busy experts.", zh: "在发给专家前排查双重提问与歧义表述。" } },
      { zone: "yellow", title: { vi: "So sánh cấu trúc đồng thuận theo nhóm chuyên gia (Subgroup Audit)", en: "Subgroup Consensus/Dissensus Scripting", zh: "专家子群组分歧对比脚本" }, detail: { vi: "Sinh script tự động kiểm tra khác biệt giữa học giả, nhà quản lý và doanh nghiệp qua từng vòng.", en: "Scaffold Kruskal-Wallis scripts comparing stakeholder panels across rounds.", zh: "生成脚本自动检验不同背景专家群体间的评分差异。" } },
      { zone: "green", title: { vi: "Sinh mã R/Python tính Median, IQR, % Agree, Kendall W & Wilcoxon", en: "Automated Delphi Statistics Scripts", zh: "德尔菲统计诊断自动化脚本" }, detail: { vi: "Tự động tạo bảng tiến hóa đồng thuận qua 3 vòng và báo cáo ổn định chuẩn TFSC.", en: "Automate 3-round convergence tables, IQR calculations, and stability tests.", zh: "自动生成三轮收敛表、IQR 与轮间稳定性统计结果。" } },
      { zone: "green", title: { vi: "Tạo báo cáo phản hồi cá nhân hóa cho từng chuyên gia (Automated Mail Merge)", en: "Individualized Expert Feedback Report Templates", zh: "专家个性化匿名反馈报告模板" }, detail: { vi: "So sánh điểm vòng trước của chính chuyên gia đó với Median/IQR toàn hội đồng để tăng tỷ lệ phản hồi.", en: "Generate clean individual-vs-group feedback sheets to boost Round 2-3 retention.", zh: "自动生成“个人评分 vs 群体中位数/IQR”反馈单，显著提升回复率。" } },
      { zone: "green", title: { vi: "Kiểm tra Checklist báo cáo CREDES & ACCORD (2024)", en: "CREDES & ACCORD (2024) Reporting Audit", zh: "CREDES 与 ACCORD (2024) 报告清单自查" }, detail: { vi: "Rà soát đủ tiêu chí tuyển chuyên gia, ẩn danh, tỷ lệ giữ chân và lý do dừng vòng trước khi nộp tạp chí.", en: "Verify full compliance with modern consensus-reporting guidelines prior to submission.", zh: "投稿前对照最新共识研究报告指南逐项自查。" } },
    ],
    disclosureTemplate: {
      vi: "Nghiên cứu Delphi 3 vòng này được thực hiện hoàn toàn với hội đồng chuyên gia con người được tuyển chọn theo tiêu chuẩn kinh nghiệm minh bạch và tuân thủ chuẩn báo cáo ACCORD/CREDES. AI chỉ được dùng hỗ trợ phân cụm sơ bộ bình luận mở giữa các vòng (có kiểm duyệt thủ công 100% để bảo toàn ý kiến thiểu số) và sinh mã tính IQR/Kendall's W.",
      en: "This 3-round Delphi study engaged vetted human domain experts and followed ACCORD/CREDES reporting standards. AI tools were restricted to preliminary clustering of anonymized Round-1 comments (100% human-verified to preserve minority views) and R/Python statistical scripting.",
      zh: "本三轮德尔菲研究全程由经过严格资质遴选的真实领域专家完成，遵循 ACCORD/CREDES 报告规范。AI 仅用于辅助初步聚类第 1 轮匿名开放评论（经 100% 人工复核以保留少数派观点）及编写 IQR/Kendall's W 统计脚本。",
    },
    promptKit: [
      { id: "s1", stageNum: "Stage 01", title: { vi: "Thiết kế Tiêu chí Tuyển Hội đồng Chuyên gia Đa chiều", en: "Expert Panel Eligibility & Stratification", zh: "多维专家遴选与分层方案" }, goal: { vi: "Tránh hội đồng đồng chất hẹp, chứng minh thẩm quyền chuyên môn chuẩn Q1", en: "Define transparent expertise criteria across stakeholder groups", zh: "制定透明的跨领域专家资质门槛" }, prompt: { vi: "Cho nghiên cứu Delphi về [TOPIC], hãy thiết kế: (1) Bộ 4 tiêu chí định lượng tuyển chuyên gia (kinh nghiệm, vị trí, công bố/dự án thực tế); (2) Bảng phân bổ 25–30 chuyên gia cân bằng giữa Học giả, Nhà quản lý và Doanh nghiệp; (3) Cách giảm thiểu attrition dưới 20%.", en: "For a Delphi study on [TOPIC], design: (1) 4 objective expert-inclusion criteria; (2) a balanced 25-30 expert matrix across academia, regulators, and industry; (3) retention strategies to keep attrition under 20%.", zh: "请为 [TOPIC] 德尔菲研究设计：(1) 4 项客观专家入选标准；(2) 25-30 名学界/监管/业界平衡分布表；(3) 将流失率控制在 20% 以内的保留策略。" } },
      { id: "s2", stageNum: "Stage 02", title: { vi: "Chốt Tiêu chí Đồng thuận & Stopping Rule Trước Vòng 1", en: "A Priori Consensus & Stopping Protocol", zh: "事前共识标准与终止协议" }, goal: { vi: "Khóa chặt ngưỡng Median, IQR, % đồng thuận và kiểm định ổn định chuẩn TFSC", en: "Lock Median, IQR, agreement %, and stability criteria a priori", zh: "事前锁定中位数、IQR、同意率与稳定性阈值" }, prompt: { vi: "Soạn mục 'Consensus and Stopping Criteria' chuẩn tạp chí TFSC (dẫn von der Gracht, 2012) cho đề tài [TOPIC], quy định rõ ngưỡng giữ/sửa/loại tiêu chí, thang đo Likert 5/7 bậc và kiểm định ổn định giữa Vòng 2 và Vòng 3.", en: "Draft a TFSC-ready 'Consensus and Stopping Criteria' protocol (citing von der Gracht, 2012) for [TOPIC], defining keep/revise/drop cutoffs and Round 2-3 stability tests.", zh: "请按 TFSC 规范（引用 von der Gracht, 2012）为 [TOPIC] 起草事前共识与终止规则，明确保留/修改/剔除阈值及轮间稳定性检验。" } },
      { id: "s3", stageNum: "Stage 03", title: { vi: "Kiểm toán Bảng hỏi Vòng 1 (Chống câu hỏi hai vế)", en: "Round-1 Instrument Clarity Audit", zh: "第 1 轮问卷清晰度审查" }, goal: { vi: "Loại bỏ mơ hồ ngữ nghĩa giúp chuyên gia bận rộn trả lời nhanh và chính xác", en: "Eliminate ambiguity and double-barreled items before Round 1", zh: "消除歧义与双重提问，提升专家作答质量" }, prompt: { vi: "Xây dựng cấu trúc bảng hỏi Modified e-Delphi Vòng 1 cho đề tài [TOPIC] gồm 15–20 tiêu chí hạt giống (seed items) chia theo 4 trụ cột, kèm ô giải trình định tính và câu hỏi mở để chuyên gia đề xuất tiêu chí mới.", en: "Draft a Round-1 Modified e-Delphi instrument for [TOPIC] with 15-20 seed items across 4 pillars, paired with mandatory justification boxes and open prompts for new expert-proposed items.", zh: "请为 [TOPIC] 设计改良 e-Delphi 第 1 轮问卷（4 大维度共 15-20 个种子指标），配理由栏与新增指标开放题。" } },
      { id: "s4", stageNum: "Stage 04", title: { vi: "Tổng hợp Phản hồi Có kiểm soát (Bảo toàn Ý kiến Thiểu số)", en: "Controlled Feedback & Minority Preservation", zh: "受控反馈汇总（保留少数派观点）" }, goal: { vi: "Tạo bản phản hồi Vòng 2 trung lập không gây áp lực đám đông", en: "Produce neutral Round-2 feedback highlighting minority rationales", zh: "生成中性轮间反馈并完整呈现少数派理由" }, prompt: { vi: "Thiết kế mẫu Báo cáo Phản hồi Vòng 1 -> Vòng 2 cho từng chuyên gia trong đề tài [TOPIC]: hiển thị điểm cá nhân, Median/IQR nhóm, % đồng thuận và trình bày công bằng 2 cột 'Lập luận ủng hộ' vs 'Lập luận phản biện/thiểu số'.", en: "Design an anonymized Round 1-to-2 Expert Feedback Report template for [TOPIC] displaying individual score, group Median/IQR, % agreement, and balanced 'Supporting' vs. 'Dissenting/Minority' rationales.", zh: "请为 [TOPIC] 设计第 1 至第 2 轮匿名反馈报告模板，展示个人评分、群体中位数/IQR、同意率及平衡呈现的支持与少数派异见理由。" } },
      { id: "s5", stageNum: "Stage 05", title: { vi: "Sinh Mã R/Python Phân tích Hội tụ 3 Vòng & Kendall's W", en: "3-Round Convergence & Stability Script", zh: "三轮收敛与 Kendall's W 统计脚本" }, goal: { vi: "Tự động xuất bảng hội tụ Vòng 1–2–3 và kiểm định nhóm chuyên gia", en: "Generate 3-round convergence tables and subgroup Kruskal-Wallis tests", zh: "自动输出三轮收敛表与子群组差异检验" }, prompt: { vi: "Viết mã R đầy đủ cho đề tài Delphi [TOPIC] để: (1) Tính Median, IQR, % >= 4 qua 3 vòng; (2) Tính Kendall's W; (3) Chạy Wilcoxon kiểm định ổn định Vòng 2–3; (4) Chạy Kruskal-Wallis kiểm tra bất đồng giữa Học giả vs. Doanh nghiệp.", en: "Write complete R code for [TOPIC] computing: (1) 3-round Median, IQR, and % >= 4; (2) Kendall's W; (3) Round 2-3 Wilcoxon stability; and (4) Kruskal-Wallis subgroup dissensus tests.", zh: "请为 [TOPIC] 编写完整 R 脚本，计算三轮中位数/IQR/同意率、Kendall's W、第 2-3 轮 Wilcoxon 稳定性检验及学界与业界 Kruskal-Wallis 分歧检验。" } },
      { id: "s6", stageNum: "Stage 06", title: { vi: "Phản biện Reviewer 2 Chuẩn TFSC / ACCORD (2024)", en: "Reviewer-2 Delphi Rigor Audit", zh: "顶刊审稿人 2 号德尔菲质询" }, goal: { vi: "Kiểm tra trước 5 điểm yếu phổ biến nhất của bài báo Delphi", en: "Pre-empt the top 5 Q1 Delphi reviewer critiques", zh: "提前应对德尔菲论文 5 大常见质疑" }, prompt: { vi: "Đóng vai Reviewer 2 của Technological Forecasting & Social Change (TFSC) phản biện bản thảo Delphi về [TOPIC]. Chỉ ra 5 câu hỏi hóc búa nhất về tính đại diện hội đồng, attrition bias, tiêu chí đồng thuận tùy tiện và tính mới lý thuyết, kèm cách trả lời.", en: "Act as a TFSC Reviewer 2 auditing a Delphi manuscript on [TOPIC]. Pose the 5 sharpest critiques on panel representativeness, attrition bias, arbitrary cutoffs, and theoretical contribution, with concrete rebuttals.", zh: "请扮演 TFSC 2 号审稿人评审 [TOPIC] 德尔菲稿件，针对专家代表性、流失偏误、阈值随意性与理论贡献提出 5 个尖锐质疑及回应方案。" } },
    ],
  },
};

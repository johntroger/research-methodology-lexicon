import type {
  AcademyParadigm,
  TriText,
} from "./academy-types-roadmap";

export type QuizDifficulty = "foundation" | "intermediate" | "doctoral-q1";

export const DIFFICULTY_LABELS: Record<QuizDifficulty, TriText> = {
  foundation: {
    vi: "Nền tảng (ĐH / Nhập môn)",
    en: "Foundation (Undergrad)",
    zh: "基础级（本科入门）",
  },
  intermediate: {
    vi: "Nâng cao (Thạc sĩ)",
    en: "Intermediate (Master's)",
    zh: "进阶级（硕士水平）",
  },
  "doctoral-q1": {
    vi: "Chuyên sâu (Tiến sĩ / Q1)",
    en: "Doctoral & Q1 Standard",
    zh: "高阶级（博士 / Q1 顶刊）",
  },
};

export interface PracticeMcqItem {
  id: string;
  paradigm: AcademyParadigm;
  difficulty: QuizDifficulty;
  question: TriText;
  options: [TriText, TriText, TriText, TriText];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: TriText;
  dictionarySlug: string;
  relatedLabHref: string;
}

export const PRACTICE_MCQ_BANK: PracticeMcqItem[] = [
  {
    id: "mcq-01",
    paradigm: "foundations",
    difficulty: "foundation",
    question: {
      vi: "Theo nguyên lý Khả năng bác bỏ (Falsificationism) của Karl Popper, mệnh đề nào dưới đây đủ tiêu chuẩn là một giả thuyết khoa học thực nghiệm hợp lệ?",
      en: "Under Karl Popper's principle of Falsificationism, which statement qualifies as a valid empirical scientific hypothesis?",
      zh: "依据卡尔·波普尔的可证伪性（Falsificationism）原则，下列哪项陈述符合实证科学假设的标准？",
    },
    options: [
      {
        vi: "Doanh nghiệp có chiến lược quản trị tốt sẽ có thể thành công hoặc chưa thành công tùy hoàn cảnh thị trường.",
        en: "Firms with sound management strategies may either succeed or fail depending on market circumstances.",
        zh: "拥有良好管理战略的企业，可能会根据市场环境取得成功，也可能尚未成功。",
      },
      {
        vi: "Tăng cường minh bạch giải thích của AI (XAI) làm tăng niềm tin nhận thức của khách hàng đối với dịch vụ tư vấn tài chính tự động.",
        en: "Higher explainable-AI (XAI) transparency increases consumer cognitive trust in automated financial robo-advisors.",
        zh: "提升可解释人工智能（XAI）透明度会显著增强消费者对智能投顾服务的认知信任。",
      },
      {
        vi: "Chuyển đổi số là xu thế tất yếu và vô cùng quan trọng đối với mọi tổ chức trong thế kỷ 21.",
        en: "Digital transformation is an inevitable and vital trend for every organization in the 21st century.",
        zh: "数字化转型是 21 世纪所有组织不可逆转且至关重要的必然趋势。",
      },
      {
        vi: "Nghiên cứu này khám phá cảm nhận chung của nhân viên về văn hóa doanh nghiệp.",
        en: "This study explores employees' general feelings regarding corporate culture.",
        zh: "本研究旨在探索员工对企业文化的总体主观感受。",
      },
    ],
    correctIndex: 1,
    explanation: {
      vi: "Đáp án B chỉ rõ chiều hướng quan hệ giữa hai khái niệm đo lường được và hoàn toàn có thể bị bác bỏ nếu dữ liệu thực nghiệm cho thấy XAI không làm tăng (hoặc làm giảm) niềm tin. Đáp án A là mệnh đề luôn đúng (tautology), C là khẩu hiệu nhận định chung, còn D là mục tiêu khám phá chứ không phải giả thuyết.",
      en: "Option B specifies a directional relationship between measurable constructs that empirical data could refute if XAI shows zero or negative effect on trust. Option A is an unfalsifiable tautology, C is a normative slogan, and D is an exploratory aim.",
      zh: "选项 B 明确界定了可测量构念间的方向性关系，一旦实证数据显示无效应或负效应即可将其证伪。选项 A 属于同义反复（永真命题），C 为价值口号，D 为探索性目的而非假设。",
    },
    dictionarySlug: "falsificationism",
    relatedLabHref: "/mo-phong",
  },
  {
    id: "mcq-02",
    paradigm: "foundations",
    difficulty: "foundation",
    question: {
      vi: "Sự khác biệt cốt lõi giữa Khung Lý thuyết (Theoretical Framework) và Khung Khái niệm (Conceptual Framework) trong một bài báo thực nghiệm là gì?",
      en: "What is the core distinction between a Theoretical Framework and a Conceptual Framework in an empirical study?",
      zh: "在实证研究中，理论框架（Theoretical Framework）与概念框架（Conceptual Framework）的核心区别是什么？",
    },
    options: [
      {
        vi: "Khung lý thuyết chỉ dùng cho nghiên cứu định tính, còn khung khái niệm chỉ dùng cho nghiên cứu định lượng.",
        en: "Theoretical frameworks apply only to qualitative studies, whereas conceptual frameworks apply only to quantitative studies.",
        zh: "理论框架仅用于质性研究，而概念框架仅适用于定量研究。",
      },
      {
        vi: "Hai thuật ngữ này hoàn toàn đồng nghĩa và có thể thay thế tùy ý trong mọi trường hợp.",
        en: "The two terms are strictly identical synonyms and interchangeable in every methodological context.",
        zh: "这两个术语完全同义，在任何方法论语境下均可随意互换。",
      },
      {
        vi: "Khung lý thuyết là học thuyết nền tảng giải thích cơ chế 'tại sao', còn khung khái niệm là sơ đồ mô hình biến số và giả thuyết cụ thể do tác giả thiết lập để kiểm định.",
        en: "The theoretical framework provides the established explanatory lens ('why'), whereas the conceptual framework maps the specific constructs and hypotheses tested in the study.",
        zh: "理论框架提供解释因果机制的成熟学理透镜（“为什么”），而概念框架则是作者针对本研究构建的具体构念关系与假设路径模型图。",
      },
      {
        vi: "Khung khái niệm không cần dựa trên bất kỳ tài liệu học thuật nào trước đó.",
        en: "A conceptual framework does not require grounding in any prior scholarly literature.",
        zh: "概念框架完全不需要建立在任何既有学术文献基础之上。",
      },
    ],
    correctIndex: 2,
    explanation: {
      vi: "Theoretical Framework là các lý thuyết gốc đã được thừa nhận (như RBV, TPB, Signaling Theory) giải thích cơ chế nền tảng; Conceptual Framework là mô hình nghiên cứu cụ thể hóa các biến độc lập, trung gian, điều tiết và các mũi tên giả thuyết H1, H2 của riêng đề tài.",
      en: "A Theoretical Framework draws on established theories (e.g., RBV, Signaling Theory) to explain underlying mechanisms, while the Conceptual Framework operationalizes the author's specific variables, mediators, moderators, and hypotheses.",
      zh: "理论框架依托公认理论（如资源基础观、信号理论）阐明底层逻辑；概念框架则将研究聚焦的自变量、中介、调节变量及具体假设路径（H1, H2）可视化呈现。",
    },
    dictionarySlug: "conceptual-framework-vs-theoretical-framework",
    relatedLabHref: "/mo-phong",
  },
  {
    id: "mcq-03",
    paradigm: "foundations",
    difficulty: "intermediate",
    question: {
      vi: "Khi Reviewer nhận xét: 'Khoảng trống nghiên cứu (Research Gap) của bài báo chỉ mới dừng ở khoảng trống địa lý/bối cảnh', tác giả cần nâng cấp lập luận theo hướng nào để đạt chuẩn tạp chí Q1?",
      en: "When a reviewer critiques a manuscript for offering 'merely a geographical/contextual gap,' how should the authors elevate the positioning for a Q1 journal?",
      zh: "当审稿人批评稿件“仅停留在地理或行业情境空白”时，作者应如何升级论证以达到 Q1 期刊要求？",
    },
    options: [
      {
        vi: "Tăng cỡ mẫu khảo sát ở địa phương đó từ 200 lên 600 phiếu nhưng giữ nguyên mô hình cũ.",
        en: "Increase local survey sample size from 200 to 600 respondents while keeping the identical replication model.",
        zh: "将该地区问卷样本量从 200 份扩大到 600 份，但保持原有复制模型不变。",
      },
      {
        vi: "Biến đặc thù thể chế/văn hóa của bối cảnh mới thành một biến điều tiết hoặc cơ chế lý thuyết làm thay đổi dự đoán của lý thuyết gốc.",
        en: "Theorize the unique institutional or cultural feature of the setting as a boundary condition or mechanism that alters predictions of incumbent theory.",
        zh: "将该情境独特的制度或文化特征理论化为边界条件（调节变量）或新机制，证明其如何修正经典理论的既有预测。",
      },
      {
        vi: "Xóa bỏ tên quốc gia khỏi tiêu đề bài báo để Reviewer không nhận ra bối cảnh thu thập dữ liệu.",
        en: "Delete the country name from the title and abstract to hide where data were collected.",
        zh: "从标题和摘要中删去国家名称，向审稿人隐瞒数据采集地点。",
      },
      {
        vi: "Thêm nhiều bảng thống kê mô tả nhân khẩu học chi tiết hơn về mẫu khảo sát.",
        en: "Add more descriptive demographic frequency tables of the local sample.",
        zh: "增加更多关于当地样本人口统计学特征的描述性频数表。",
      },
    ],
    correctIndex: 1,
    explanation: {
      vi: "Tạp chí quốc tế quan tâm đến sự phát triển của Lý thuyết phổ quát. Một bối cảnh mới chỉ trở thành đóng góp lý thuyết khi tác giả đo lường và kiểm định chính đặc trưng bối cảnh đó như một điều kiện biên (Boundary condition) làm đảo chiều, khuếch đại hoặc triệt tiêu mối quan hệ lý thuyết đã biết.",
      en: "Q1 journals prize generalizable theory extension. A new context becomes theoretically valuable when you explicitly model its institutional/cultural attribute as a boundary condition that modifies, attenuates, or reverses established theoretical relationships.",
      zh: "国际顶刊看重可推广的理论增量。唯有将新情境中的独特制度或文化属性显式建模为边界条件（调节机制），揭示其如何改变既有理论关系时，情境才升华为理论贡献。",
    },
    dictionarySlug: "research-gap",
    relatedLabHref: "/research-lab/frameworks",
  },
  {
    id: "mcq-04",
    paradigm: "quantitative",
    difficulty: "foundation",
    question: {
      vi: "Trong đánh giá mô hình đo lường Reflective trên PLS-SEM (Hair et al., 2022), nếu chỉ số Độ tin cậy tổng hợp (Composite Reliability) của một thang đo đạt 0.97, nhà nghiên cứu nên hiểu kết quả này như thế nào?",
      en: "In reflective PLS-SEM assessment (Hair et al., 2022), how should a Composite Reliability (CR) value of 0.97 be interpreted?",
      zh: "在 PLS-SEM 反映型测量模型评估中（Hair 等, 2022），若某构念的组合信度（CR）高达 0.97，研究者应作何解读？",
    },
    options: [
      {
        vi: "Thang đo đạt chất lượng hoàn hảo tuyệt đối, càng gần 1.00 càng đáng khen ngợi.",
        en: "The scale achieved flawless psychometric quality; closer to 1.00 is always superior.",
        zh: "量表达到了完美无瑕的心理测量学质量，越接近 1.00 越值得肯定。",
      },
      {
        vi: "Cảnh báo đỏ về hiện tượng dư thừa ngữ nghĩa (Semantic redundancy): các câu hỏi đang lặp lại cùng một ý khiến tương quan sai số bị thổi phồng.",
        en: "A red flag for semantic redundancy: items are likely rephrasing the exact same narrow wording, inflating error correlations and hurting content breadth.",
        zh: "语义高度冗余的危险信号：各题项可能只是用近义词重复同一句话，人为抬高了误差相关并损害了构念内容覆盖面。",
      },
      {
        vi: "Thang đo bị vi phạm nghiêm trọng độ giá trị phân biệt với các khái niệm khác.",
        en: "The construct automatically violates discriminant validity against other constructs.",
        zh: "直接证明该构念与其他构念之间丧失了区分效度。",
      },
      {
        vi: "Bắt buộc phải chuyển thang đo này sang mô hình Formative ngay lập tức.",
        en: "The researcher must immediately re-specify the construct as Formative.",
        zh: "研究者必须立即将该构念重新设定为形成型（Formative）模型。",
      },
    ],
    correctIndex: 1,
    explanation: {
      vi: "Theo Hair et al. (2019, 2022), ngưỡng CR lý tưởng là 0.70–0.90 (chấp nhận tối đa 0.95). Giá trị ≥ 0.95 cảnh báo các biến quan sát gần như là bản sao từ ngữ của nhau (ví dụ: 'Tôi hài lòng', 'Tôi rất hài lòng', 'Tôi cảm thấy thỏa mãn'), làm hẹp độ phủ nội dung của khái niệm.",
      en: "Hair et al. (2019, 2022) specify that CR values >= 0.95 are undesirable because they indicate semantically redundant indicators paraphrasing identical content rather than capturing the full breadth of the construct domain.",
      zh: "Hair 等（2019, 2022）明确指出，CR 理想区间为 0.70–0.90（上限 0.95）；超过 0.95 表明题项存在严重的同义反复冗余，反而削弱了构念的内容效度。",
    },
    dictionarySlug: "partial-least-squares-sem-pls-sem",
    relatedLabHref: "/phuong-phap-nghien-cuu/cb-sem-pls-sem",
  },
  {
    id: "mcq-05",
    paradigm: "quantitative",
    difficulty: "intermediate",
    question: {
      vi: "Tại sao chuẩn mực SEM hiện đại yêu cầu báo cáo chỉ số HTMT (Henseler, Ringle & Sarstedt, 2015) thay vì chỉ dựa vào tiêu chuẩn Fornell–Larcker (1981) để kiểm định độ giá trị phân biệt?",
      en: "Why do contemporary SEM standards mandate reporting the HTMT ratio (Henseler et al., 2015) rather than relying solely on the Fornell-Larcker (1981) criterion?",
      zh: "为什么当代 SEM 期刊规范强制要求报告 HTMT 比率（Henseler 等, 2015），而不能仅依赖传统的 Fornell-Larcker（1981）准则？",
    },
    options: [
      {
        vi: "Vì tiêu chuẩn Fornell–Larcker không thể tính toán được khi cỡ mẫu lớn hơn 300.",
        en: "Because the Fornell-Larcker criterion cannot be mathematically computed when N exceeds 300.",
        zh: "因为当样本量超过 300 时，Fornell-Larcker 准则在数学上无法计算。",
      },
      {
        vi: "Vì mô phỏng Monte Carlo chứng minh Fornell–Larcker có độ nhạy rất thấp (dưới 20%), thường bỏ lọt vi phạm phân biệt khi các hệ số tải nhân tố đồng đều nhau.",
        en: "Because Monte Carlo simulations proved Fornell-Larcker has very low sensitivity (< 20%) in detecting discriminant validity violations when loadings are homogeneous.",
        zh: "因为蒙特卡洛模拟证明，当指标载荷较为均匀时，Fornell-Larcker 检测区分效度违规的敏感性极低（常低于 20%）。",
      },
      {
        vi: "Vì HTMT được dùng để kiểm định thang đo Formative chứ không phải Reflective.",
        en: "Because HTMT was designed exclusively for formative measurement models rather than reflective ones.",
        zh: "因为 HTMT 是专门为形成型测量模型而非反映型模型设计的指标。",
      },
      {
        vi: "Vì HTMT thay thế luôn cho cả Cronbach's Alpha và AVE.",
        en: "Because HTMT simultaneously replaces both Cronbach's alpha and AVE.",
        zh: "因为 HTMT 可以同时取代 Cronbach's α 信度与 AVE 聚敛效度。",
      },
    ],
    correctIndex: 1,
    explanation: {
      vi: "Henseler et al. (2015, JAMS) chứng minh bằng mô phỏng Monte Carlo rằng khi các hệ số tải nằm trong khoảng hẹp (0.65–0.85), tiêu chuẩn Fornell–Larcker và Cross-loadings thất bại nặng nề trong việc phát hiện hai khái niệm bị trùng lắp, trong khi HTMT (< 0.85 hoặc < 0.90) đạt độ nhạy trên 97%.",
      en: "Henseler et al. (2015, JAMS) demonstrated via Monte Carlo simulation that Fornell-Larcker and cross-loadings fail to detect lack of discriminant validity in typical empirical settings, whereas HTMT (< 0.85 strict / < 0.90) achieves > 97% sensitivity.",
      zh: "Henseler 等（2015, JAMS）通过蒙特卡洛模拟证实，在常规载荷区间内 Fornell-Larcker 与交叉载荷极易漏检构念重叠，而 HTMT（< 0.85 或 < 0.90）的检出敏感性高达 97% 以上。",
    },
    dictionarySlug: "discriminant-validity-htmt",
    relatedLabHref: "/phuong-phap-nghien-cuu/cb-sem-pls-sem",
  },
  {
    id: "mcq-06",
    paradigm: "quantitative",
    difficulty: "intermediate",
    question: {
      vi: "Khi thẩm định một thang đo Nguyên nhân (Formative Measurement Model), thao tác nào sau đây là SAI LẦM nghiêm trọng về mặt phương pháp luận?",
      en: "When evaluating a Formative Measurement Model, which of the following actions is a severe methodological error?",
      zh: "在评估形成型测量模型（Formative Measurement Model）时，下列哪项操作属于严重的方法论错误？",
    },
    options: [
      {
        vi: "Kiểm tra đa cộng tuyến giữa các chỉ báo bằng chỉ số Outer VIF (< 3.3 hoặc < 5.0).",
        en: "Checking indicator collinearity using Outer VIF (< 3.3 or < 5.0).",
        zh: "通过外模型 VIF（< 3.3 或 < 5.0）排查形成型指标间的多重共线性。",
      },
      {
        vi: "Tính Cronbach's Alpha và loại bỏ các chỉ báo có tương quan thấp để tăng độ nhất quán nội tại.",
        en: "Computing Cronbach's alpha and deleting low-correlating indicators to boost internal consistency.",
        zh: "计算 Cronbach's α 系数并删去相关性较低的题项以提高内部一致性。",
      },
      {
        vi: "Kiểm định ý nghĩa thống kê của trọng số Outer Weights qua quy trình Bootstrap.",
        en: "Testing the statistical significance and relevance of Outer Weights via bootstrapping.",
        zh: "通过 Bootstrap 抽样检验外部权重（Outer Weights）的统计显著性。",
      },
      {
        vi: "Thực hiện Phân tích Dư thừa (Redundancy Analysis) với một biến toàn cục để kiểm tra giá trị hội tụ.",
        en: "Running a Redundancy Analysis against a reflective global single-item measure for convergent validity.",
        zh: "利用全局单一反映题项开展冗余度分析（Redundancy Analysis）以检验聚敛效度。",
      },
    ],
    correctIndex: 1,
    explanation: {
      vi: "Các chỉ báo Formative là những thành tố độc lập hợp thành khái niệm nên KHÔNG bắt buộc phải tương quan cao với nhau (tương quan quá cao thậm chí gây đa cộng tuyến xấu!). Áp Cronbach's Alpha và xóa chỉ báo Formative sẽ làm cắt cụt nội hàm lý thuyết của khái niệm.",
      en: "Formative indicators represent distinct causal facets forming the construct and are NOT expected to correlate highly. Applying Cronbach's alpha and dropping low-correlating items amputates essential conceptual content.",
      zh: "形成型指标是共同构成潜变量的互补维度，理论上并不要求彼此高度相关。对其套用 Cronbach's α 并删减低相关指标会直接阉割构念的核心内涵。",
    },
    dictionarySlug: "cronbachs-alpha",
    relatedLabHref: "/phuong-phap-nghien-cuu/scale-development-psychometrics",
  },
  {
    id: "mcq-07",
    paradigm: "quantitative",
    difficulty: "doctoral-q1",
    question: {
      vi: "Theo phân loại trung gian hiện đại của Zhao, Lynch & Chen (2010), điều kiện tiên quyết duy nhất để khẳng định tồn tại hiệu ứng trung gian (Mediation) của biến M giữa X và Y là gì?",
      en: "Under Zhao, Lynch, and Chen's (2010) modern mediation typology, what is the sole necessary and sufficient statistical condition establishing mediation through M?",
      zh: "依据 Zhao, Lynch 与 Chen（2010）的现代中介检验范式，确立变量 M 在 X 与 Y 之间存在中介效应的唯一核心统计条件是什么？",
    },
    options: [
      {
        vi: "Hiệu ứng tổng thể c (X -> Y khi chưa có M) bắt buộc phải có ý nghĩa thống kê p < 0.05 trước tiên.",
        en: "The zero-order total effect c (X -> Y without M) must be statistically significant at p < 0.05 first.",
        zh: "未纳入 M 时的总效应 c（X -> Y）必须首先达到 p < 0.05 的统计显著水平。",
      },
      {
        vi: "Khoảng tin cậy Bootstrap của tích số hiệu ứng gián tiếp (a × b) không chứa giá trị 0.",
        en: "The bootstrapped confidence interval for the indirect product path (a * b) excludes zero.",
        zh: "间接效应乘积项（a × b）的 Bootstrap 置信区间不包含 0。",
      },
      {
        vi: "Phép kiểm định chuẩn Sobel z-test phải lớn hơn 1.96 trên mẫu nhỏ dưới 100.",
        en: "The normal-theory Sobel z-test must exceed 1.96 in small samples under N = 100.",
        zh: "基于正态分布假设的 Sobel z 检验在小样本下必须大于 1.96。",
      },
      {
        vi: "Hiệu ứng trực tiếp c' bắt buộc phải giảm hoàn toàn về đúng bằng 0.000.",
        en: "The direct path c' must drop all the way to exactly 0.000 upon adding M.",
        zh: "加入中介变量 M 后，直接效应 c' 必须完全降为 0.000。",
      },
    ],
    correctIndex: 1,
    explanation: {
      vi: "Zhao et al. (2010, Journal of Consumer Research) bác bỏ bước 1 của Baron & Kenny (1986): khi hiệu ứng trực tiếp c' và hiệu ứng gián tiếp a×b ngược dấu nhau (Competitive mediation), tổng hiệu ứng c có thể triệt tiêu gần 0 dù hiệu ứng trung gian rất mạnh! Đồng thời tích số a×b có phân phối lệch nên phải dùng Bootstrap CI thay cho Sobel test.",
      en: "Zhao et al. (2010, JCR) overturned Baron & Kenny's first step: under competitive mediation (opposite signs of a*b and c'), the total effect c can cancel out to zero despite a strong indirect mechanism. Because a*b is non-normally distributed, bootstrap CIs replace the low-power Sobel test.",
      zh: "Zhao 等（2010, JCR）推翻了 Baron & Kenny 的第一步前置要求：在竞争性中介（直接效应与间接效应符号相反）情境下，总效应 c 可能相互抵消而不显著，但真实中介依然存在；且乘积项分布偏态，须采用 Bootstrap 置信区间替代低功效的 Sobel 检验。",
    },
    dictionarySlug: "mediating-variable",
    relatedLabHref: "/phuong-phap-nghien-cuu/chon-kiem-dinh",
  },
  {
    id: "mcq-08",
    paradigm: "quantitative",
    difficulty: "intermediate",
    question: {
      vi: "Biện pháp nào sau đây là chiến lược TIỀN KHẢO SÁT (Procedural / Ex-ante remedy) hiệu quả nhất để giảm thiểu Common Method Bias (CMB)?",
      en: "Which of the following is the strongest EX-ANTE procedural remedy to prevent Common Method Bias (CMB) during data collection?",
      zh: "下列哪项措施属于在数据采集阶段从源头预防共同方法偏差（CMB）的最强事前程序控制手段？",
    },
    options: [
      {
        vi: "Chạy kiểm định đơn nhân tố Harman sau khi đã thu thập xong toàn bộ bảng hỏi 1 đợt.",
        en: "Running Harman's single-factor EFA after single-wave survey collection finishes.",
        zh: "在单波次问卷回收完毕后运行 Harman 单因子探索性因子分析。",
      },
      {
        vi: "Thu thập biến độc lập X và biến phụ thuộc Y từ hai nguồn độc lập (ví dụ: Nhân viên – Quản lý trực tiếp) hoặc tách thành 2 đợt khảo sát cách nhau 3 tuần.",
        en: "Separating predictor X and outcome Y across distinct sources (e.g., employee-supervisor dyads) or time-lagged waves (T1 -> T2).",
        zh: "从不同信息源配对采集自变量与因变量（如员工—主管配对），或分多波次时滞（T1 -> T2）隔离测量。",
      },
      {
        vi: "Xóa bớt các câu hỏi có hệ số tải nhân tố cao trên 0.85.",
        en: "Deleting survey items whose factor loadings exceed 0.85.",
        zh: "删去因子载荷高于 0.85 的核心测量题项。",
      },
      {
        vi: "Đặt tất cả các câu hỏi của mọi biến dùng chung cùng một thang Likert 5 mức không đổi tiêu đề.",
        en: "Grouping all predictors and outcomes together under one uniform 5-point Likert grid.",
        zh: "将所有自变量和因变量混排在同一张统一的 5 点李克特矩阵表中。",
      },
    ],
    correctIndex: 1,
    explanation: {
      vi: "Theo Podsakoff et al. (2003, 2024), tách nguồn dữ liệu (Multi-source / Archival outcome) hoặc tách thời gian đo lường (Temporal separation T1–T2) cắt đứt trực tiếp quán tính trả lời nhất quán giả tạo và hiệu ứng tâm trạng tức thời của đáp viên.",
      en: "Podsakoff et al. (2003, 2024) emphasize that multi-source (dyadic/archival) or temporal separation (multi-wave T1/T2) physically breaks consistency motifs and transient mood inflation at the source.",
      zh: "Podsakoff 等（2003, 2024）指出，多源配对数据（或客观档案因变量）以及跨期时滞隔离采集能够从物理源头切断受访者的一致性作答惯性与瞬时情绪干扰。",
    },
    dictionarySlug: "common-method-bias",
    relatedLabHref: "/phuong-phap-nghien-cuu/kiem-toan-csv",
  },
  {
    id: "mcq-09",
    paradigm: "causal",
    difficulty: "intermediate",
    question: {
      vi: "Trên sơ đồ nhân quả DAG, nếu biến C chịu tác động đồng thời từ cả biến điều trị X và biến kết quả Y (X -> C <- Y), việc đưa C vào phương trình hồi quy làm biến kiểm soát sẽ gây ra hậu quả gì?",
      en: "In a causal DAG where variable C is caused by both treatment X and outcome Y (X -> C <- Y), what happens if you include C as a control variable in your regression?",
      zh: "在因果有向无环图（DAG）中，若变量 C 同时受处理变量 X 与结果变量 Y 的影响（X -> C <- Y），在回归中将 C 作为控制变量纳入会导致什么后果？",
    },
    options: [
      {
        vi: "Giúp ước lượng chính xác hơn vì đã kiểm soát thêm được thông tin có liên quan.",
        en: "Improves estimation precision and reduces omitted variable bias.",
        zh: "由于纳入了更多相关信息，能够消除遗漏变量偏误并提高估计精度。",
      },
      {
        vi: "Gây ra thiên lệch va chạm (Collider Bias), tự tay mở ra một mối tương quan giả tạo giữa X và Y ngay cả khi thực tế X không hề tác động đến Y!",
        en: "Induces Collider Bias, artificially opening a non-causal spurious path between X and Y even when the true causal effect is zero!",
        zh: "引发对撞偏误（Collider Bias），即使 X 对 Y 真实因果效应为零，也会人为打开一条虚假的非因果相关路径！",
      },
      {
        vi: "Chỉ làm tăng nhẹ sai số chuẩn nhưng không làm chệch hệ số ước lượng β.",
        en: "Slightly inflates standard errors while keeping beta unbiased.",
        zh: "仅会轻微放大标准误，但回归系数 β 依然保持无偏。",
      },
      {
        vi: "Biến phương trình OLS thành ước lượng Biến công cụ 2SLS.",
        en: "Automatically converts OLS into a 2SLS instrumental-variables estimator.",
        zh: "自动将普通最小二乘回归转化为两阶段工具变量估计。",
      },
    ],
    correctIndex: 1,
    explanation: {
      vi: "Nút X -> C <- Y là một biến Va chạm (Collider). Theo quy tắc d-separation của Judea Pearl, đường đi qua Collider mặc định ĐÃ ĐÓNG; khi bạn kiểm soát (hoặc chọn mẫu điều kiện trên) Collider C, bạn đã làm mở đường đi nhiễu này (ví dụ kinh điển: thiên lệch sống sót Survivorship bias).",
      en: "A node with arrows pointing in from two causes (X -> C <- Y) is a Collider. By d-separation rules, collider paths are naturally CLOSED; conditioning or selecting on C opens the path and fabricates spurious correlation (e.g., survivorship/selection bias).",
      zh: "双箭头汇入的节点（X -> C <- Y）称为对撞变量（Collider）。根据 Pearl 的 d-分离准则，对撞路径天然处于闭合阻断状态；一旦对其加以控制或按其筛选样本（如幸存者偏差），反而会强行打开虚假相关通道。",
    },
    dictionarySlug: "collider-bias",
    relatedLabHref: "/phuong-phap-nghien-cuu/so-do-dag",
  },
  {
    id: "mcq-10",
    paradigm: "causal",
    difficulty: "doctoral-q1",
    question: {
      vi: "Trong nghiên cứu đánh giá chính sách có thời điểm áp dụng khác nhau giữa các tỉnh/doanh nghiệp (Staggered DID), tại sao hồi quy Two-Way Fixed Effects (TWFE) truyền thống bị phê phán mạnh (Goodman-Bacon, 2021)?",
      en: "In staggered-adoption policy settings (Staggered DID), why can conventional Two-Way Fixed Effects (TWFE) regressions produce severely biased estimates (Goodman-Bacon, 2021)?",
      zh: "在政策分批交错实施情境（Staggered DID）中，传统双向固定效应（TWFE）回归为何可能产生严重偏误甚至符号反转（Goodman-Bacon, 2021）？",
    },
    options: [
      {
        vi: "Vì TWFE không thể chạy được trên dữ liệu bảng không cân đối (Unbalanced panel).",
        en: "Because TWFE algebraically fails whenever panel data are unbalanced.",
        zh: "因为传统双向固定效应在非平衡面板数据上无法进行代数求解。",
      },
      {
        vi: "Vì TWFE vô tình lấy nhóm đã nhận chính sách sớm làm nhóm đối chứng ('Forbidden comparison') cho nhóm nhận chính sách muộn, tạo ra trọng số âm khi hiệu ứng biến thiên theo thời gian.",
        en: "Because TWFE uses already-treated early adopters as controls for later-treated units, inducing negative weights when treatment effects evolve dynamically.",
        zh: "因为 TWFE 会将早受干预组充当晚受干预组的“对照组”（禁忌比较），当处理效应随时间动态变化时产生负权重。",
      },
      {
        vi: "Vì TWFE không cho phép đưa thêm biến cố định theo năm (Year Fixed Effects).",
        en: "Because TWFE prohibits the inclusion of year fixed effects.",
        zh: "因为 TWFE 模型不允许纳入年份固定效应。",
      },
      {
        vi: "Vì TWFE luôn yêu cầu cỡ mẫu phải lớn hơn 10.000 quan sát.",
        en: "Because TWFE requires sample sizes exceeding 10,000 observations.",
        zh: "因为 TWFE 要求总观测样本量必须超过 10,000 条。",
      },
    ],
    correctIndex: 1,
    explanation: {
      vi: "Định lý phân rã Goodman-Bacon (2021) chỉ ra ước lượng TWFE là trung bình có trọng số của mọi cặp DID 2×2, bao gồm cả cặp so sánh nhóm 'Mới chịu tác động muộn' với nhóm 'Đã chịu tác động từ sớm'. Nếu hiệu ứng của nhóm sớm vẫn đang tăng dần theo thời gian, phần tăng đó bị trừ ngược đi, tạo ra trọng số âm. Giải pháp chuẩn là Callaway & Sant'Anna (2021) hoặc Sun & Abraham (2021).",
      en: "Goodman-Bacon (2021) showed TWFE averages all 2x2 comparisons—including 'late-treated vs. already-treated' pairs. Dynamic treatment growth in the early group gets subtracted out as counterfactual trend, creating negative weights. Use Callaway & Sant'Anna (2021) or Sun & Abraham (2021) instead.",
      zh: "Goodman-Bacon（2021）分解证明，TWFE 隐含了以“已受干预早期组”作为“晚期组”对照的禁忌比较；若早期组政策效应仍在持续爬升，该增量会被误当作反事实趋势扣除，导致负权重偏差。应改用 Callaway & Sant'Anna（2021）等稳健估计量。",
    },
    dictionarySlug: "callaway-santanna-staggered-did",
    relatedLabHref: "/phuong-phap-nghien-cuu/difference-in-differences",
  },
  {
    id: "mcq-11",
    paradigm: "causal",
    difficulty: "doctoral-q1",
    question: {
      vi: "Khi chạy mô hình bảng động System GMM (Blundell & Bond, 1998), nếu kiểm định Hansen J trả về giá trị p = 1.000, chẩn đoán chính xác nhất theo Roodman (2009) là gì?",
      en: "In dynamic panel System GMM (Blundell & Bond, 1998), what does a Hansen J overidentification p-value of 1.000 indicate according to Roodman (2009)?",
      zh: "在动态面板系统 GMM（Blundell & Bond, 1998）回归中，若 Hansen J 过度识别检验报告 p = 1.000，依据 Roodman（2009）应作何诊断？",
    },
    options: [
      {
        vi: "Các biến công cụ nội sinh hoàn toàn ngoại sinh tuyệt đối 100%, mô hình đạt chuẩn cao nhất.",
        en: "The internal instruments are 100% exogenous; model specification is unimpeachable.",
        zh: "证明所有内部工具变量 100% 绝对外生，模型设定完美无缺。",
      },
      {
        vi: "Báo động đỏ về bùng nổ số lượng biến công cụ (Instrument proliferation: số công cụ vượt quá số đơn vị N), làm kiểm định Hansen J bị tê liệt mất hoàn toàn năng lực phát hiện vi phạm!",
        en: "A classic red flag for instrument proliferation (too many lag instruments relative to N), overfitting endogenous variables and rendering the Hansen J test powerless!",
        zh: "典型的“工具变量爆炸（Instrument proliferation）”红色警报——滞后工具数过多导致内生变量被过度拟合，令 Hansen J 检验彻底丧失功效！",
      },
      {
        vi: "Mô hình đang bị tự tương quan bậc 2 nghiêm trọng.",
        en: "The error term suffers from severe second-order AR(2) serial correlation.",
        zh: "残差项存在严重的二阶序列自相关 AR(2)。",
      },
      {
        vi: "Cần chuyển ngay về chạy hồi quy gộp Pooled OLS.",
        en: "You should immediately revert to Pooled OLS estimation.",
        zh: "应立即退回采用混合普通最小二乘法（Pooled OLS）。",
      },
    ],
    correctIndex: 1,
    explanation: {
      vi: "Roodman (2009, Oxford Bulletin of Economics and Statistics — 'How to do xtabond2') cảnh báo p-value Hansen J cao bất thường gần 1.00 (ví dụ > 0.80–0.90) xảy ra khi số biến công cụ tăng bậc hai theo T và vượt quá số doanh nghiệp/quốc gia N. Phải thu gọn bậc trễ (`collapse`) để giữ tổng số công cụ nhỏ hơn N và Hansen p nằm trong dải hợp lý (0.10–0.60).",
      en: "Roodman (2009) warns that implausibly high Hansen p-values approaching 1.000 signal instrument proliferation (instrument count >= N), which overfits endogenous regressors and weakens overidentification power. Always report instrument count < N and collapse lag matrices.",
      zh: "Roodman（2009）在经典指南中警示，Hansen J 的 p 值异常趋近 1.000 说明工具变量数量随时间维度膨胀并逼近甚至超过截面个体数 N，导致检验彻底失效。必须使用 collapse 限制滞后阶数，确保工具变量总数严格小于 N。",
    },
    dictionarySlug: "blundell-bond-system-gmm",
    relatedLabHref: "/phuong-phap-nghien-cuu/panel-time-series",
  },
  {
    id: "mcq-12",
    paradigm: "causal",
    difficulty: "doctoral-q1",
    question: {
      vi: "Theo quy tắc lực thống kê cho tương tác giai thừa 2×2 (Simonsohn, 2014; Gelman, 2018), nếu cần n = 50 người/ô (tổng N = 100) để phát hiện hiệu ứng chính d = 0.50 với Power 80%, thì cần cỡ mẫu tổng khoảng bao nhiêu để phát hiện hiệu ứng tương tác làm suy giảm một nửa (50% attenuation interaction)?",
      en: "Per interaction power laws (Simonsohn, 2014; Gelman, 2018), if detecting a main effect requires N = 100 total (n = 50/arm) at 80% power, roughly what total sample size is required to detect a 50%-attenuation 2x2 interaction at 80% power?",
      zh: "根据交互效应统计功效法则（Simonsohn, 2014; Gelman, 2018），若检出主效应在 80% 功效下需总样本 N = 100（每组 50 人），那么检出“效应减半型（50% 部分衰减）”2×2 交互效应大约需要多少总样本量？",
    },
    options: [
      {
        vi: "Tổng N = 120 (30 người × 4 ô là đủ theo quy tắc kinh nghiệm cũ).",
        en: "Total N = 120 (the old n = 30 per cell rule of thumb suffices).",
        zh: "总样本 N = 120（按传统每格 30 人经验法则即可）。",
      },
      {
        vi: "Tổng N = 200 (chỉ cần gấp đôi vì có 4 ô thay vì 2 ô).",
        en: "Total N = 200 (merely double because there are 4 cells instead of 2).",
        zh: "总样本 N = 200（因为从 2 组变成 4 组，只需翻一倍）。",
      },
      {
        vi: "Tổng N ≈ 1.600 (gấp 16 lần cỡ mẫu hiệu ứng chính vì độ lớn hiệu ứng tương tác bằng một nửa còn phương sai hiệu của hai hiệu gấp bốn!).",
        en: "Total N ~ 1,600 (16x the main-effect sample size, because the interaction signal is halved while the difference-of-differences variance doubles!).",
        zh: "总样本约 N = 1,600（高达主效应总样本的 16 倍——因为差值之差的方差翻倍，而部分衰减交互信号减半！）。",
      },
      {
        vi: "Tổng N = 80 (thiết kế 2×2 luôn cần ít mẫu hơn thiết kế 2 nhóm).",
        en: "Total N = 80 (factorial designs always require fewer participants than two-arm trials).",
        zh: "总样本 N = 80（因子实验设计所需人数比双组实验更少）。",
      },
    ],
    correctIndex: 2,
    explanation: {
      vi: "Trong thiết kế 2×2: nếu tương tác triệt tiêu hoàn toàn 100% (Knockout), cần cỡ mẫu mỗi ô gấp 4× (tức tổng N = 800 cho 4 ô, hay tổng N gấp 8× hai nhóm; còn nếu so cùng kiến trúc 4 ô thì tổng N gấp 4×). Đặc biệt, với tương tác suy giảm 50% (hiệu ứng giảm từ d xuống 0.5d ở nhánh B=1), sai số chuẩn của tương tác gấp đôi hiệu ứng chính trong khi tín hiệu giảm một nửa -> tỷ số tín hiệu/nhiễu giảm 4 lần -> cỡ mẫu cần thiết tăng 4² = 16 lần!",
      en: "For a 50% attenuation interaction, the interaction contrast is half the main effect while the standard error of a difference-in-differences is twice as noisy relative to a 4-cell main effect—cutting the signal-to-noise ratio by 4 and requiring 4^2 = 16 times the sample size!",
      zh: "在 50% 部分衰减交互中，交互对比量仅为原主效应的一半，而“差值之差”的方差膨胀使信噪比降至原来的 1/4，根据样本量与信噪比平方成反比的统计定律，所需样本量激增至 4² = 16 倍！",
    },
    dictionarySlug: "attenuation-interaction-power-rule",
    relatedLabHref: "/thi-nghiem/ma-tran-thiet-ke",
  },
  {
    id: "mcq-13",
    paradigm: "causal",
    difficulty: "intermediate",
    question: {
      vi: "Trong thí nghiệm ngẫu nhiên hóa (RCT / Vignette Experiment), nếu 15% người tham gia trả lời sai câu hỏi Kiểm tra thao túng (Manipulation Check) đặt ở cuối bảng hỏi, cách xử lý nào đúng chuẩn tạp chí Q1?",
      en: "In a randomized experiment, if 15% of participants fail a post-treatment Manipulation Check item, what is the Q1-compliant analytical protocol?",
      zh: "在随机对照或情境实验中，若有 15% 的受试者未能通过处理后操纵检验题（Manipulation Check），符合 Q1 顶刊规范的做法是什么？",
    },
    options: [
      {
        vi: "Xóa thẳng 15% người đó khỏi tập dữ liệu gốc và không cần nhắc tới trong bài báo.",
        en: "Silently delete those 15% from the raw CSV and report only the cleaned sample.",
        zh: "直接从原始数据集中静默删去这 15% 的样本，正文中无需提及。",
      },
      {
        vi: "Giữ nguyên toàn bộ mẫu đã ngẫu nhiên hóa để báo cáo ước lượng chính Intention-to-Treat (ITT), đồng thời có thể báo cáo CACE/LATE (dùng phân nhóm làm IV) ở phần kiểm định phụ.",
        en: "Retain all randomized participants for the primary Intention-to-Treat (ITT) estimate, optionally supplementing with IV-based CACE/LATE compliance analysis.",
        zh: "保留全部随机分组受试者报告主基准意向性效应（ITT），并在稳健性部分以随机分配作工具变量补充报告依从者效应（CACE/LATE）。",
      },
      {
        vi: "Chuyển những người trượt ở nhóm Thực nghiệm sang gộp vào nhóm Đối chứng.",
        en: "Reassign manipulation-check failures from the Treatment arm into the Control arm.",
        zh: "将处理组中未通过操纵检验的受试者人为划归到对照组中进行统计。",
      },
      {
        vi: "Tuyển bù thêm người mới chỉ riêng cho nhóm Thực nghiệm cho đến khi đủ số người đỗ.",
        en: "Recruit replacement respondents exclusively into the Treatment arm until quotas match.",
        zh: "仅针对处理组单独补招新受试者，直至通过人数与对照组持平。",
      },
    ],
    correctIndex: 1,
    explanation: {
      vi: "Aronow, Baron & Pinson (2019) chứng minh việc loại đáp viên dựa trên biến đo lường SAU ngẫu nhiên hóa (như Manipulation Check) chính là chọn mẫu trên biến hậu can thiệp, phá hỏng tính cân bằng ngẫu nhiên giữa Treatment và Control. Phải giữ nguyên mẫu chạy ITT làm chuẩn chính!",
      en: "Aronow, Baron, and Pinson (2019) prove that dropping subjects based on post-treatment manipulation checks conditions on a post-randomization variable, destroying causal identification. Report full-sample ITT first!",
      zh: "Aronow 等（2019）严格证明，依据随机化之后的操纵检验结果删样本属于典型的“控制处理后变量”，会彻底破坏随机分组的因果无偏性。主分析必须报告全样本 ITT！",
    },
    dictionarySlug: "intention-to-treat-analysis",
    relatedLabHref: "/thi-nghiem/thu-thap-consort",
  },
  {
    id: "mcq-14",
    paradigm: "qualitative",
    difficulty: "intermediate",
    question: {
      vi: "Sai lầm phổ biến nhất khi áp dụng Phương pháp Gioia (Gioia, Corley & Hamilton, 2013) bị chính tác giả Dennis Gioia cảnh báo dẫn tới từ chối đăng bài là gì?",
      en: "What is the most frequent pitfall in applying the Gioia Methodology—explicitly criticized by Gioia et al. (2013) themselves—that leads to rejection?",
      zh: "在运用 Gioia 质性方法论时，连创始人 Dennis Gioia 本人都曾专门撰文批评、最易导致顶刊拒稿的常见误区是什么？",
    },
    options: [
      {
        vi: "Ghi âm và gỡ băng nguyên văn lời nói của người trả lời phỏng vấn.",
        en: "Recording and transcribing semi-structured interviews verbatim.",
        zh: "对半结构化深度访谈进行录音并整理逐字稿。",
      },
      {
        vi: "Dừng lại ở Sơ đồ Cấu trúc Dữ liệu 3 cột tĩnh (Data Structure boxes) mà quên xây dựng Mô hình Lý thuyết Động giải thích các mũi tên quan hệ giữa các khái niệm.",
        en: "Presenting the static 3-column Data Structure diagram as the final output while omitting a dynamic Grounded Theory Model with relational mechanism arrows.",
        zh: "仅停留在静态的三列数据结构框图（Data Structure），却未进一步构建揭示构念间动态演化箭头的扎根理论过程模型。",
      },
      {
        vi: "Sử dụng ngôn ngữ đời thực của người trong cuộc để đặt tên cho các Khái niệm bậc 1 (1st-order concepts).",
        en: "Using informant-centric language to label 1st-Order Concepts.",
        zh: "使用贴近受访者原始表达的词汇来命名一阶概念。",
      },
      {
        vi: "Kết hợp dữ liệu phỏng vấn với tài liệu lưu trữ nội bộ của tổ chức.",
        en: "Triangulating interview transcripts with internal organizational archives.",
        zh: "将访谈文本与组织内部档案资料进行三角互证。",
      },
    ],
    correctIndex: 1,
    explanation: {
      vi: "Gioia et al. (2013, tr. 22) nhấn mạnh: 'A data structure is NOT a theory!' Sơ đồ 3 cột chỉ chứng minh bạn đã quy nạp dữ liệu một cách có hệ thống; đóng góp lý thuyết thực sự nằm ở sơ đồ động tiếp theo nơi các hộp được nối bằng các mũi tên cơ chế nhân quả – thời gian ('boxes and arrows in motion').",
      en: "Gioia et al. (2013, p. 22) emphasize: 'A data structure is NOT a theory!' The three-tier chart proves systematic coding rigor, but theoretical contribution requires setting those static boxes in motion via a dynamic relational process model.",
      zh: "Gioia 等（2013, 第 22 页）明确警示：“数据结构图本身绝不是理论！”三列框图仅证明编码过程严谨透明，真正的理论贡献必须通过带有因果与时间演进箭头的动态过程模型呈现出来。",
    },
    dictionarySlug: "gioia-methodology",
    relatedLabHref: "/phuong-phap-nghien-cuu/gioia-grounded-theory",
  },
  {
    id: "mcq-15",
    paradigm: "qualitative",
    difficulty: "intermediate",
    question: {
      vi: "Trong nghiên cứu Đa tình huống (Multiple-Case Study theo Yin, 2018; Eisenhardt, 1989), cơ sở để khái quát hóa kết quả sang lý thuyết là gì?",
      en: "In Multiple-Case Study research (Yin, 2018; Eisenhardt, 1989), what is the epistemological logic used to generalize findings?",
      zh: "在多案例研究（Yin, 2018; Eisenhardt, 1989）中，将研究发现推广至理论层面的核心逻辑是什么？",
    },
    options: [
      {
        vi: "Khái quát hóa thống kê (Statistical generalization) bằng cách chọn ngẫu nhiên 6 công ty đại diện cho tổng thể 500.000 doanh nghiệp.",
        en: "Statistical generalization by randomly drawing 6 firms to represent a population of 500,000 enterprises.",
        zh: "统计推广逻辑——随机抽取 6 家企业作为全国 50 万家企业总体的统计代表样本。",
      },
      {
        vi: "Khái quát hóa phân tích (Analytic generalization) dựa trên Logic Nhân bản (Literal & Theoretical Replication) giống như thực hiện chuỗi thí nghiệm lặp lại trong điều kiện đối chứng.",
        en: "Analytic generalization grounded in Replication Logic (literal and theoretical replication across purposefully contrasted cases), analogous to multiple experiments.",
        zh: "分析性推广逻辑（Analytic generalization）——依托逐项复制与理论复制（如极化对比案例），如同开展一系列互补实验般检验并拓展理论命题。",
      },
      {
        vi: "Tính giá trị p-value nhỏ hơn 0.05 trên cỡ mẫu N = 6 tình huống.",
        en: "Computing parametric t-test p-values < 0.05 across N = 6 cases.",
        zh: "在 N = 6 个案例上计算参数 t 检验并要求 p < 0.05。",
      },
      {
        vi: "Nghiên cứu tình huống hoàn toàn không có khả năng đóng góp hay khái quát hóa bất kỳ lý thuyết nào.",
        en: "Case studies are inherently incapable of contributing to or generalizing theory.",
        zh: "案例研究本质上完全不具备任何理论构建或推广能力。",
      },
    ],
    correctIndex: 1,
    explanation: {
      vi: "Yin (2018) chỉ rõ: Đừng bao giờ gọi 6 tình huống là 'cỡ mẫu nhỏ n = 6'! Mỗi tình huống đóng vai trò như một thí nghiệm độc lập: bạn khái quát hóa từ dữ liệu thực nghiệm lên Mệnh đề Lý thuyết (Analytic Generalization), chứ không suy diễn tỷ lệ phần trăm dân số.",
      en: "Yin (2018) stresses never treating cases as 'small-N survey sampling units.' Cases operate like multiple experiments generalizing to theoretical propositions (Analytic Generalization) via literal and polar-type theoretical replication.",
      zh: "Yin（2018）反复强调切勿将多个案例误解为“小样本问卷抽样”。每个案例犹如一项独立实验，通过跨案例逐项复制与极化对比直接向理论命题进行“分析性推广”。",
    },
    dictionarySlug: "case-study",
    relatedLabHref: "/phuong-phap-nghien-cuu/case-study-research",
  },
  {
    id: "mcq-16",
    paradigm: "qualitative",
    difficulty: "doctoral-q1",
    question: {
      vi: "Trong nghiên cứu Phương pháp Hỗn hợp (Mixed Methods), công cụ trình bày nào giúp chứng minh thuyết phục nhất sự tích hợp thực chất giữa kết quả định lượng và định tính trước Reviewer Q1?",
      en: "In Mixed Methods research, which analytical device best demonstrates genuine integration between quantitative and qualitative strands to Q1 reviewers?",
      zh: "在混合方法研究（Mixed Methods）中，哪种呈现工具最能向顶刊审稿人证明定量与质性证据实现了深度实质整合？",
    },
    options: [
      {
        vi: "Viết hai phần Định lượng và Định tính tách rời hoàn toàn như hai bài báo độc lập không nhắc đến nhau.",
        en: "Writing the quantitative and qualitative sections in complete isolation without cross-referencing.",
        zh: "将定量与质性部分完全割裂撰写，彼此互不呼应，宛如两篇独立短文拼在一起。",
      },
      {
        vi: "Bảng Tích hợp Song hành (Joint Display Table) đối chiếu trực tiếp từng hệ số thống kê/phân nhóm với trích dẫn định tính tương ứng để rút ra Meta-inferences.",
        en: "A Joint Display table aligning statistical estimates or profiles directly against qualitative themes/quotes to derive explicit Meta-inferences.",
        zh: "构建联合展示表（Joint Display），将统计路径/聚类结果与对应的质性主题引语同框对映，并提炼元推论（Meta-inferences）。",
      },
      {
        vi: "Đổi tất cả câu trả lời phỏng vấn sâu thành điểm số 0 và 1 rồi xóa hết trích dẫn lời nói.",
        en: "Converting every interview transcript into binary 0/1 numbers and discarding all rich quotes.",
        zh: "将所有深度访谈文本简单转化为 0/1 数字后丢弃全部原始质性语料。",
      },
      {
        vi: "Đưa toàn bộ phần phỏng vấn xuống Phụ lục không phân tích.",
        en: "Dumping unanalyzed interview notes into an unread supplementary appendix.",
        zh: "将未经编码分析的访谈记录悉数塞入无人阅读的附录。",
      },
    ],
    correctIndex: 1,
    explanation: {
      vi: "Theo Guetterman, Fetters & Creswell (2015), Joint Display là tiêu chuẩn vàng của tích hợp Mixed Methods hiện đại: nó cho thấy hai nguồn dữ liệu hội tụ (Confirmation), mở rộng (Expansion) hay bất đồng thú vị (Discordance) như thế nào.",
      en: "Guetterman, Fetters, and Creswell (2015) establish Joint Displays as the hallmark of rigorous mixed-methods integration, visually surfacing confirmation, expansion, or productive discordance across strands.",
      zh: "Guetterman、Fetters 与 Creswell（2015）确立了联合展示表（Joint Display）在当代混合方法中的金标准地位，直观呈现两类证据的印证、拓展或建设性张力。",
    },
    dictionarySlug: "joint-display",
    relatedLabHref: "/phuong-phap-nghien-cuu/mixed-methods-research",
  },
  {
    id: "mcq-17",
    paradigm: "synthesis",
    difficulty: "foundation",
    question: {
      vi: "Theo tuyên bố PRISMA 2020 (Page et al., 2021), thông tin nào bắt buộc phải được ghi nhận chi tiết ở bước Đánh giá Toàn văn (Full-text Eligibility) trên sơ đồ luồng PRISMA?",
      en: "Under the PRISMA 2020 Statement (Page et al., 2021), what must be explicitly itemized at the Full-Text Eligibility screening box of the flow diagram?",
      zh: "依据 PRISMA 2020 声明（Page 等, 2021），在流程图的“全文资格评估（Full-text Eligibility）”环节必须详细列出什么信息？",
    },
    options: [
      {
        vi: "Chỉ cần ghi tổng số bài bị loại chung chung, không cần nêu lý do.",
        en: "Only a single aggregate number of excluded papers without any reasons.",
        zh: "只需写一个笼统的剔除总篇数，无需交代任何具体原因。",
      },
      {
        vi: "Số lượng bài báo bị loại phân tách cụ thể theo từng lý do loại trừ (ví dụ: Sai quần thể n = 18; Không đo biến kết quả mục tiêu n = 24; Bài bình luận không dữ liệu n = 11).",
        en: "Exact counts of excluded full-text reports broken down by each specific exclusion reason (e.g., Wrong population n = 18; Missing focal outcome n = 24).",
        zh: "按具体排除理由分类统计的精确剔除篇数（如：研究人群不符 n = 18；未测量核心结果变量 n = 24；非实证评论 n = 11）。",
      },
      {
        vi: "Tên cá nhân của tất cả các tác giả có bài bị loại ngay bên trong ô sơ đồ SVG.",
        en: "The full personal biographies of every excluded author inside the SVG box.",
        zh: "在流程图方框内直接列出所有被剔除文献作者的个人履历。",
      },
      {
        vi: "Hệ số Impact Factor của từng tạp chí có bài bị loại.",
        en: "The Journal Impact Factor of every outlet where an excluded paper appeared.",
        zh: "每一篇被剔除文献所在期刊的影响因子数值。",
      },
    ],
    correctIndex: 1,
    explanation: {
      vi: "Mục 16b và mẫu lưu đồ PRISMA 2020 bắt buộc liệt kê số lượng tài liệu bị loại ở vòng đọc toàn văn kèm lý do cụ thể cho từng nhóm (và danh sách bài bị loại ở toàn văn nên có trong phụ lục) để đảm bảo tính minh bạch tái lập.",
      en: "PRISMA 2020 Item 16b mandates breaking down full-text exclusions by specific eligibility criterion in the flow diagram so readers can audit screening rigor.",
      zh: "PRISMA 2020 第 16b 条明确要求在全文筛选阶段按具体纳排标准逐类报告剔除数量，以确保文献筛选过程完全透明可核查。",
    },
    dictionarySlug: "prisma-2020-statement",
    relatedLabHref: "/research-lab/data-prisma",
  },
  {
    id: "mcq-18",
    paradigm: "synthesis",
    difficulty: "doctoral-q1",
    question: {
      vi: "Trong một bài Phân tích Gộp (Meta-Analysis), nếu chỉ số dị biệt I² = 84% (p < 0.001), bước phân tích tiếp theo chuẩn mực nhất là gì?",
      en: "In a quantitative Meta-Analysis yielding heterogeneity I² = 84% (Cochran's Q p < 0.001), what is the methodologically sound next step?",
      zh: "在定量元分析中，若异质性检验显示 I² = 84%（Q 检验 p < 0.001），方法论上最规范的下一步动作是什么？",
    },
    options: [
      {
        vi: "Chuyển sang dùng Mô hình Hiệu ứng Cố định (Fixed-Effect Model) để ép I² giảm xuống.",
        en: "Switch to a Fixed-Effect model so heterogeneity disappears from the formula.",
        zh: "强行改用固定效应模型（Fixed-Effect Model）以忽略研究间异质性。",
      },
      {
        vi: "Sử dụng Mô hình Hiệu ứng Ngẫu nhiên (Random-Effects), báo cáo Khoảng dự báo 95% (Prediction Interval) và chạy Phân tích nhóm phụ / Meta-Regression để tìm biến điều tiết giải thích nguồn gốc dị biệt!",
        en: "Use a Random-Effects model, report the 95% Prediction Interval, and conduct subgroup / Meta-Regression moderator analyses to explain the variance across studies!",
        zh: "采用随机效应模型，报告 95% 预测区间，并通过亚组分析与元回归（Meta-Regression）检验潜在调节变量以解释异质性来源！",
      },
      {
        vi: "Xóa ngẫu nhiên các nghiên cứu có kết quả ngược chiều cho đến khi I² giảm xuống dưới 25%.",
        en: "Cherry-pick and delete studies with opposing effects until I² drops below 25%.",
        zh: "人为挑拣并删去结论相反的原始研究，直到 I² 降至 25% 以下。",
      },
      {
        vi: "Hủy bỏ hoàn toàn dự án nghiên cứu vì dữ liệu có I² > 50% không bao giờ xuất bản được.",
        en: "Abandon the study entirely because papers with I² > 50% cannot be published.",
        zh: "彻底放弃该研究，因为 I² > 50% 的元分析永远无法在期刊发表。",
      },
    ],
    correctIndex: 1,
    explanation: {
      vi: "Trong khoa học xã hội, I² cao (70–90%) rất phổ biến và chính là CƠ HỘI ĐÓNG GÓP LÝ THUYẾT lớn nhất của bài Meta-Analysis: dùng Meta-Regression để chỉ ra đặc điểm văn hóa, thiết kế đo lường hay ngành nghề nào đã điều tiết làm độ lớn hiệu ứng thay đổi giữa các nghiên cứu!",
      en: "High heterogeneity in social science meta-analyses is a theoretical opportunity, not a dead end: pair Random-Effects estimation and 95% Prediction Intervals with theory-driven Meta-Regression to uncover study-level moderators.",
      zh: "社会科学元分析中常见高 I²，这恰恰是提炼理论贡献的黄金契机：在随机效应框架下报告 95% 预测区间，并利用元回归揭示导致研究间效应分化的情境与测量调节变量。",
    },
    dictionarySlug: "heterogeneity-in-meta-analysis",
    relatedLabHref: "/phuong-phap-nghien-cuu/meta-analysis",
  },
  {
    id: "mcq-19",
    paradigm: "publishing",
    difficulty: "foundation",
    question: {
      vi: "Hành vi chạy thử hàng chục mô hình, xóa/thêm biến kiểm soát hoặc cắt mẫu theo nhiều cách khác nhau rồi CHỈ báo cáo duy nhất cấu hình nào ra được p < 0.05 (hoặc sửa lại giả thuyết ban đầu theo kết quả chạy ra) được gọi là gì?",
      en: "Testing dozens of covariate combinations or sample cutoffs and selectively reporting ONLY the specification yielding p < 0.05—or rewriting a-priori hypotheses to fit observed results—is known as:",
      zh: "反复尝试数十种控制变量组合或样本截断方式，仅挑出 p < 0.05 的结果加以报告，或根据跑出的显著结果事后倒推改写引言假设，这种学术不端/偏误行为被称为：",
    },
    options: [
      {
        vi: "Kiểm định độ vững chuẩn mực (Standard Robustness Analysis).",
        en: "Standard Robustness & Sensitivity Analysis.",
        zh: "标准的稳健性与敏感性分析（Robustness Check）。",
      },
      {
        vi: "p-Hacking (Thao túng trị số p) và HARKing (Đặt giả thuyết sau khi đã biết kết quả) — làm thổi phồng nghiêm trọng sai lầm loại I (dương tính giả).",
        en: "p-Hacking and HARKing (Hypothesizing After the Results are Known), which severely inflate Type I false-positive rates.",
        zh: "p 值操纵（p-Hacking）与事后设假（HARKing）——会严重放大第一类假阳性错误率，破坏科学可复现性。",
      },
      {
        vi: "Lấy mẫu lý thuyết quy nạp (Theoretical Sampling).",
        en: "Inductive Theoretical Sampling.",
        zh: "归纳式理论抽样（Theoretical Sampling）。",
      },
      {
        vi: "Phân tích suy diễn Bayes (Bayesian Updating).",
        en: "Principled Bayesian Prior Updating.",
        zh: "规范的贝叶斯先验更新（Bayesian Updating）。",
      },
    ],
    correctIndex: 1,
    explanation: {
      vi: "Khác với Robustness Check (công bố minh bạch TOÀN BỘ các mô hình thay thế để chứng minh kết quả chính không đổi), p-Hacking che giấu các phép thử thất bại còn HARKing ngụy trang khám phá ngẫu nhiên thành giả thuyết tiên nghiệm. Tiền đăng ký (Preregistration) và Specification Curve Analysis là giải pháp khắc phục.",
      en: "Unlike Robustness Checks (which transparently display ALL plausible specifications), p-hacking hides failed specifications and HARKing disguises post-hoc noise as confirmatory theory. Preregistration and Specification Curves prevent both.",
      zh: "与公开展示全部备选模型以验证结论稳定的“稳健性检验”截然不同，p-Hacking 隐瞒不显著结果，HARKing 则将偶然噪音伪装成先验理论预测。研究预注册与设定曲线分析是防范之道。",
    },
    dictionarySlug: "harking-hypothesizing-after-results-are-known",
    relatedLabHref: "/ai-nghien-cuu/cam-nang",
  },
  {
    id: "mcq-20",
    paradigm: "publishing",
    difficulty: "intermediate",
    question: {
      vi: "Theo chuẩn báo cáo định lượng APA 7th & JARS-Quant, cách viết kết quả kiểm định t-test độc lập nào dưới đây ĐÚNG và ĐẦY ĐỦ nhất?",
      en: "Under APA 7th and JARS-Quant reporting standards, which independent-samples t-test report is complete and properly formatted?",
      zh: "依据 APA 第 7 版与 JARS-Quant 定量报告规范，下列哪项独立样本 t 检验结果书写最完整且合乎标准？",
    },
    options: [
      {
        vi: "Nhóm A cao hơn nhóm B rất có ý nghĩa thống kê (p = 0.000***).",
        en: "Group A was highly significantly greater than Group B (p = 0.000***).",
        zh: "A 组显著高于 B 组（p = 0.000***）。",
      },
      {
        vi: "Báo cáo đầy đủ: t(198) = 3.12, p = .002, Cohen's d = 0.44, 95% CI [0.16, 0.72].",
        en: "Complete report: t(198) = 3.12, p = .002, Cohen's d = 0.44, 95% CI [0.16, 0.72].",
        zh: "完整标准报告：t(198) = 3.12, p = .002, Cohen's d = 0.44, 95% CI [0.16, 0.72]。",
      },
      {
        vi: "t = 3.12, p < 0.05 (chấp nhận giả thuyết H1).",
        en: "t = 3.12, p < 0.05 (Hypothesis H1 accepted).",
        zh: "t = 3.12, p < 0.05（接受假设 H1）。",
      },
      {
        vi: "Chênh lệch có ý nghĩa ở mức 5% nhưng không cần báo cáo bậc tự do hay độ lớn hiệu ứng.",
        en: "Difference significant at the 5% level; degrees of freedom and effect size omitted.",
        zh: "在 5% 水平上差异显著，自由度与效应量略去不表。",
      },
    ],
    correctIndex: 1,
    explanation: {
      vi: "Chuẩn APA 7th & JARS-Quant yêu cầu: (1) Không bao giờ viết 'p = 0.000' (phải viết p < .001 vì xác suất không bằng 0 tuyệt đối); (2) Ghi đủ trị số thống kê kèm bậc tự do t(198); (3) Ghi p-value chính xác (p = .002 thay vì chỉ ghi p < .05); và (4) Luôn kèm Độ lớn hiệu ứng (Cohen's d) cùng Khoảng tin cậy 95% CI!",
      en: "APA 7th and JARS-Quant mandate: never write 'p = 0.000' (use p < .001); always include degrees of freedom t(198), exact p-value (.002), a standardized or unstandardized effect size (d = 0.44), and its 95% confidence interval.",
      zh: "APA 7th 与 JARS-Quant 明确规定：绝不可写“p = 0.000”（极小值应写 p < .001）；必须完整给出自由度 t(198)、精确 p 值（.002）、效应量（Cohen's d = 0.44）及 95% 置信区间，以便通过 Statcheck 核验。",
    },
    dictionarySlug: "jars-quant-reporting-standards",
    relatedLabHref: "/ai-nghien-cuu/cam-nang",
  },
];

export interface Reviewer2FlawCase {
  id: string;
  paradigm: AcademyParadigm;
  title: TriText;
  manuscriptExcerpt: TriText;
  options: [TriText, TriText, TriText];
  correctIndex: 0 | 1 | 2;
  reviewerVerdict: TriText;
  howToFix: TriText;
  dictionarySlug: string;
  labHref: string;
}

export const REVIEWER2_FLAW_CASES: Reviewer2FlawCase[] = [
  {
    id: "flaw-01",
    paradigm: "quantitative",
    title: {
      vi: "Hồ sơ #01: Khảo sát Cắt ngang Đơn nguồn & Harman's Test",
      en: "Case #01: Single-Wave Self-Report Survey & Standalone Harman Test",
      zh: "审稿挑错 #01：单波次同源问卷与孤立的 Harman 单因子检验",
    },
    manuscriptExcerpt: {
      vi: "\"Chúng tôi phát phiếu Google Forms một đợt duy nhất cho 215 nhân viên tự đánh giá đồng thời Phong cách lãnh đạo của sếp (X), Động lực nội tại (M) và Hiệu suất công việc của bản thân (Y). Nhân tố đầu tiên trong kiểm định Harman giải thích 46.8% phương sai (< 50%), do đó bài báo khẳng định dữ liệu hoàn toàn miễn nhiễm với Common Method Bias và chứng minh tác động nhân quả chặt chẽ.\"",
      en: "\"We distributed a single-wave online form to 215 employees who self-rated supervisor leadership (X), intrinsic motivation (M), and their own job performance (Y). Because Harman's first unrotated factor accounted for 46.8% of variance (< 50%), our data are completely free of Common Method Bias and prove strict causality.\"",
      zh: "“我们通过单次在线问卷收集了 215 名员工对上级领导风格（X）、内在动机（M）及自身工作绩效（Y）的自我评价。由于 Harman 单因子检验首因子方差解释率为 46.8%（< 50%），证明数据完全不存在共同方法偏差，严格证实了因果效应。”",
    },
    options: [
      {
        vi: "Đoạn văn hoàn toàn hợp lệ vì 46.8% nhỏ hơn ngưỡng 50%.",
        en: "Methodologically sound because 46.8% falls below the 50% rule.",
        zh: "方法完全严谨，因为 46.8% 低于 50% 临界值。",
      },
      {
        vi: "Lỗi kép: (1) Harman's test độ nhạy quá thấp không đủ bác bỏ CMB khi mức 46.8% đã rất sát ngưỡng nguy hiểm; (2) Dữ liệu cắt ngang tự báo cáo không thể khẳng định 'chứng minh nhân quả chặt chẽ'.",
        en: "Double fatal flaw: (1) Standalone Harman's test is insensitive (and 46.8% is dangerously high) without Marker Variable / Full Collinearity VIF; (2) Cross-sectional self-reports cannot claim strict causality.",
        zh: "双重硬伤：（1）孤立的 Harman 检验极不敏感（且 46.8% 已高度逼近警戒线），缺乏标记变量或全共线性 VIF 佐证；（2）单波次横截面自评数据绝不可宣称“严格证实因果”。",
      },
      {
        vi: "Chỉ cần xóa câu nhắc đến Harman's test đi là được đăng Q1.",
        en: "Simply deleting the Harman sentence makes causal claims valid for Q1.",
        zh: "只需删去提及 Harman 检验的那句话即可声称因果并发表顶刊。",
      },
    ],
    correctIndex: 1,
    reviewerVerdict: {
      vi: "Reviewer 2: '46.8% phương sai gom vào 1 nhân tố trên dữ liệu tự chấm hiệu suất của chính mình là dấu hiệu rò rỉ phương pháp chung và thiên lệch mong muốn xã hội nghiêm trọng. Hơn nữa, thiết kế cắt ngang không thể loại trừ nhân quả ngược.'",
      en: "Reviewer 2: 'Having 46.8% variance in one factor on self-rated performance screams method variance and social desirability bias. Moreover, cross-sectional associations cannot establish causal direction.'",
      zh: "2 号审稿人：“自评绩效数据单因子占比高达 46.8% 恰恰暴露出严重的同源偏差与社会期许偏误；且横截面相关绝不能妄称因果。”",
    },
    howToFix: {
      vi: "Thu thập Y từ đánh giá của Quản lý trực tiếp / KPI lưu trữ hoặc tách khảo sát 2–3 đợt (T1: X, T2: M, T3: Y); bổ sung kiểm định Marker Variable / Full Collinearity VIF < 3.3 và dùng ngôn ngữ kết hợp (association) khiêm tốn ở mục kết luận.",
      en: "Collect Y from supervisor ratings or archival KPIs across time-lagged waves (T1/T2/T3), run Marker Variable and Full Collinearity VIF checks, and frame cross-sectional language prudently.",
      zh: "改由直接主管评价或提取客观 KPI 作为因变量 Y，或采用跨期多波次采集（T1/T2/T3）；补充标记变量检验与全共线性 VIF，并在表述上保持审慎。",
    },
    dictionarySlug: "common-method-bias",
    labHref: "/phuong-phap-nghien-cuu/kiem-toan-csv",
  },
  {
    id: "flaw-02",
    paradigm: "causal",
    title: {
      vi: "Hồ sơ #02: Đưa Biến Hậu Can thiệp làm Biến Kiểm soát (Bad Control)",
      en: "Case #02: Conditioning on Post-Treatment Outcomes (Bad Control)",
      zh: "审稿挑错 #02：将处理后中介结果纳为控制变量（Bad Control）",
    },
    manuscriptExcerpt: {
      vi: "\"Để ước lượng tác động nhân quả của Chương trình Đào tạo Kỹ năng Số (năm 2023) lên Thu nhập của người lao động (năm 2025), chúng tôi đưa biến 'Vị trí công việc & Thăng chức đạt được năm 2024' vào làm biến kiểm soát trong hồi quy OLS để tách riêng hiệu ứng thuần.\"",
      en: "\"To estimate the total causal effect of a 2023 Digital Skills Program on 2025 Worker Earnings, we control for '2024 Job Promotion & Occupational Rank' in our OLS regression to isolate the true program effect.\"",
      zh: "“为估计 2023 年数字技能培训项目对 2025 年劳动者收入的总因果效应，我们在回归中控制了‘2024 年获得的职位晋升与职级’，以剥离出纯净项目效应。”",
    },
    options: [
      {
        vi: "Rất chặt chẽ vì chức vụ ảnh hưởng mạnh đến thu nhập nên bắt buộc phải kiểm soát.",
        en: "Rigorous specification because job rank strongly affects earnings.",
        zh: "设定非常严谨，因为职位高低显然会影响收入，必须加以控制。",
      },
      {
        vi: "Vi phạm Bad Control (Overcontrol & Selection Bias): Thăng chức năm 2024 chính là kênh trung gian do Đào tạo năm 2023 tạo ra! Kiểm soát nó sẽ triệt tiêu mất hiệu ứng thực của chương trình và gây thiên lệch chọn mẫu.",
        en: "Classic Post-Treatment Bad Control: 2024 Promotion is an endogenous channel caused by the 2023 training! Conditioning on it blocks the very causal mechanism of interest and induces collider/selection bias.",
        zh: "典型的“处理后坏控制变量”错误：2024 年职位晋升恰恰是 2023 年培训发挥作用的核心传导中介！控制该变量不仅会人为吞噬真实项目效应，还会引入选择偏误。",
      },
      {
        vi: "Chỉ sai nếu biến Thăng chức là biến nhị phân 0/1.",
        en: "Only problematic if job promotion is coded as a binary 0/1 dummy.",
        zh: "只有当职位晋升被编码为 0/1 虚拟变量时才会出错。",
      },
    ],
    correctIndex: 1,
    reviewerVerdict: {
      vi: "Reviewer 2: 'Theo Angrist & Pischke (2009), kiểm soát biến kết quả trung gian xảy ra sau điều trị (2024 Promotion) sẽ hút mất tác động nhân quả tổng thể và làm chệch hệ số thông qua các đặc điểm năng lực không quan sát được.'",
      en: "Reviewer 2: 'Per Angrist & Pischke (2009, Ch. 3), conditioning on a post-treatment mediator absorbs the causal channel and opens collider paths through unobserved ability.'",
      zh: "2 号审稿人：“如 Angrist & Pischke（2009）所警示，控制干预后发生的中介结果变量既截断了核心因果渠道，又会通过不可观测能力打开对撞偏误路径。”",
    },
    howToFix: {
      vi: "Chỉ đưa vào phương trình chính các biến kiểm soát đo lường TRƯỚC năm 2023 (Baseline pre-treatment covariates như chức vụ năm 2022, thu nhập năm 2022, trình độ học vấn ban đầu).",
      en: "Condition strictly on pre-2023 baseline covariates (e.g., 2022 baseline rank, pre-program earnings, baseline education).",
      zh: "主回归中仅纳入 2023 年培训发生之前的基线前定协变量（如 2022 年初始职级、基期收入与受教育程度）。",
    },
    dictionarySlug: "bad-controls-causal-inference",
    labHref: "/phuong-phap-nghien-cuu/so-do-dag",
  },
  {
    id: "flaw-03",
    paradigm: "quantitative",
    title: {
      vi: "Hồ sơ #03: Chia đôi Biến Điều tiết Liên tục theo Trung vị (Median Split)",
      en: "Case #03: Dichotomizing a Continuous Moderator via Median Split",
      zh: "审稿挑错 #03：将连续调节变量按中位数一刀切（Median Split）",
    },
    manuscriptExcerpt: {
      vi: "\"Trong thí nghiệm 2 nhóm (Quảng cáo AI vs Quảng cáo Người thật), chúng tôi đo thêm biến liên tục 'Mức độ Hoài nghi Công nghệ' (thang 1–7). Để chạy ANOVA 2×2 cho tiện vẽ biểu đồ cột, chúng tôi chia đôi mẫu tại trung vị (3.85) thành nhóm Hoài nghi Cao và Hoài nghi Thấp.\"",
      en: "\"In our two-arm experiment (AI vs. Human Ad), we measured continuous 'Tech Skepticism' (1-7 scale). To run a convenient 2x2 ANOVA bar chart, we split participants at the sample median (3.85) into High vs. Low Skepticism groups.\"",
      zh: "“在双组实验（AI 广告 vs 真人广告）中，我们测量了连续变量‘技术怀疑度’（1–7 分）。为了方便跑 2×2 方差分析并画柱状图，我们按样本中位数（3.85）将受试者强行切分为高怀疑组与低怀疑组。”",
    },
    options: [
      {
        vi: "Cách làm chuẩn mực vì ANOVA 2×2 trực quan dễ hiểu hơn hồi quy.",
        en: "Recommended practice because 2x2 ANOVA bar charts are easier to read.",
        zh: "值得推荐，因为 2×2 柱状图比回归表更直观易懂。",
      },
      {
        vi: "Lỗi nghiêm trọng (Fitzsimons, 2008; Spiller et al., 2013): Cắt đôi biến liên tục đánh đồng người sát ngưỡng 3.84 với 1.00, vứt bỏ gần 40% lực thống kê và có thể tạo ra tương tác giả tạo!",
        en: "Editorial desk-reject trigger (Fitzsimons, 2008; Spiller et al., 2013): Median splits discard ~38% statistical power, treat 3.84 and 1.00 identically, and fabricate spurious interactions!",
        zh: "顶刊明令禁止的方法错误（Fitzsimons, 2008; Spiller 等, 2013）：中位数二分法白白损失近 40% 统计功效，将 3.84 分与 1.00 分混为一谈，甚至可能伪造虚假交互！",
      },
      {
        vi: "Chỉ cần đổi điểm cắt từ trung vị (Median) sang trung bình (Mean) là hợp lệ.",
        en: "Switching the arbitrary split point from median to sample mean fixes the problem.",
        zh: "只要把切割点从中位数改成样本均值就完全合法了。",
      },
    ],
    correctIndex: 1,
    reviewerVerdict: {
      vi: "Reviewer 2: 'Journal of Consumer Research và Journal of Marketing Research đã cấm Median Split trên biến liên tục từ bài xã luận nổi tiếng \"Death to Dichotomizing\" của Fitzsimons (2008).'",
      en: "Reviewer 2: 'Leading journals explicitly ban arbitrary dichotomization of continuous moderators (\"Death to Dichotomizing,\" Fitzsimons, 2008).'",
      zh: "2 号审稿人：“自 Fitzsimons（2008）发表著名社论《向二分法宣判死刑》以来，主流顶刊严禁对连续调节变量进行人为中位数切割。”",
    },
    howToFix: {
      vi: "Giữ nguyên biến Hoài nghi Công nghệ ở dạng liên tục trong hồi quy tương tác (Y = b0 + b1*Treat + b2*W + b3*Treat×W) và sử dụng phân tích Floodlight (Johnson-Neyman) để tìm đúng ngưỡng W* có ý nghĩa thống kê!",
      en: "Retain the continuous moderator in moderated regression (Treat x W) and run Johnson-Neyman Floodlight analysis to identify exact significance regions W*.",
      zh: "保留连续调节变量运行交互回归（Treat × W），并采用 Johnson-Neyman 泛光灯分析精准标定效应显著的临界阈值区间 W*。",
    },
    dictionarySlug: "johnson-neyman-technique",
    labHref: "/thi-nghiem/phan-tich-tuong-tac",
  },
  {
    id: "flaw-04",
    paradigm: "causal",
    title: {
      vi: "Hồ sơ #04: Dùng Phần mềm Chọn Biến Tự động Stepwise theo p-value",
      en: "Case #04: Automated Stepwise Variable Selection by p-Value",
      zh: "审稿挑错 #04：依赖软件逐步回归（Stepwise）按 p 值自动筛变量",
    },
    manuscriptExcerpt: {
      vi: "\"Chúng tôi thu thập 32 biến tài chính và quản trị doanh nghiệp rồi đưa tất cả vào thuật toán Stepwise Regression của SPSS, chỉ giữ lại 6 biến có p < 0.05 để lập thành mô hình lý thuyết chính thức của bài báo.\"",
      en: "\"We collected 32 firm-level variables and entered them into automated Stepwise Regression, retaining the 6 predictors with p < 0.05 to construct our theoretical hypotheses.\"",
      zh: "“我们搜集了 32 个企业财务与治理指标，全部丢进软件的逐步回归（Stepwise Regression）模块，自动保留 p < 0.05 的 6 个变量并据此构建本文理论假设。”",
    },
    options: [
      {
        vi: "Rất khách quan vì máy tính tự chọn biến không chịu định kiến con người.",
        en: "Highly objective because the algorithm selects predictors free of human bias.",
        zh: "极其客观，因为由计算机算法自动挑选变量，排除了研究者主观偏见。",
      },
      {
        vi: "Vi phạm kép Data Dredging + HARKing: Stepwise làm sai lệch hoàn toàn phân phối F/t, thổi phồng R², bỏ sót biến kiểm soát lý thuyết quan trọng và ngụy tạo giả thuyết hậu nghiệm!",
        en: "Severe Data Dredging + HARKing: Stepwise regression invalidates nominal p-values, inflates R-squared, drops theoretically essential confounders, and fabricates post-hoc hypotheses!",
        zh: "严重的数据挖掘（p-Hacking）加事后设假（HARKing）：逐步回归彻底扭曲名义 p 值与自由度，虚增 R²，漏掉关键理论混杂变量，违背演绎科学伦理！",
      },
      {
        vi: "Hợp lệ nếu đổi mức ý nghĩa lọc biến từ 0.05 xuống 0.01.",
        en: "Valid as long as the stepwise entry threshold is tightened from 0.05 to 0.01.",
        zh: "只要把逐步回归的入选阈值从 0.05 收紧到 0.01 就完全合规。",
      },
    ],
    correctIndex: 1,
    reviewerVerdict: {
      vi: "Reviewer 2: 'Các trị số p và sai số chuẩn báo cáo sau Stepwise hoàn toàn vô giá trị về mặt toán thống kê vì bỏ qua quá trình thử-sai đa bội trước đó. Lý thuyết phải dẫn dắt mô hình chứ không phải thuật toán dò p-value.'",
      en: "Reviewer 2: 'Nominal p-values reported after automated stepwise selection are statistically invalid due to unadjusted multiple testing. Theory—not p-value fishing—must specify causal models.'",
      zh: "2 号审稿人：“经逐步回归筛选后报告的名义 p 值在数理统计上完全失效。因果推断模型必须由先验理论与 DAG 决定，绝不能靠机器钓取显著变量。”",
    },
    howToFix: {
      vi: "Chọn biến độc lập và biến kiểm soát tiên nghiệm dựa trên Lý thuyết nền và sơ đồ DAG (hoặc nếu mục tiêu thuần dự báo Machine Learning thì dùng LASSO / Cross-Validation trên tập Test tách biệt và KHÔNG viết thành giả thuyết nhân quả!).",
      en: "Select focal variables and confounders a priori via theory and DAGs (or, for pure prediction tasks, use regularized LASSO with out-of-sample cross-validation without claiming confirmatory hypothesis tests).",
      zh: "依据先验理论与因果图（DAG）锁定核心变量与混杂控制集；若研究目标纯属机器学习预测，则应采用交叉验证 LASSO 并在表述上严禁伪装成先验假设检验。",
    },
    dictionarySlug: "p-hacking",
    labHref: "/phuong-phap-nghien-cuu/chon-kiem-dinh",
  },
  {
    id: "flaw-05",
    paradigm: "synthesis",
    title: {
      vi: "Hồ sơ #05: Bài Tổng quan Bibliometrics Chỉ Mô tả Đồ thị VOSviewer",
      en: "Case #05: Purely Descriptive VOSviewer Bibliometric Inventory",
      zh: "审稿挑错 #05：仅看图罗列排名的纯描述性 VOSviewer 文献计量稿",
    },
    manuscriptExcerpt: {
      vi: "\"Bài báo tải 1.420 bản ghi từ Scopus với một từ khóa duy nhất, xuất ra 8 bảng Top 10 quốc gia, Top 10 trường đại học, Top 10 tác giả đăng nhiều bài nhất và chụp màn hình 3 cụm màu VOSviewer rồi kết luận lĩnh vực này đang tăng trưởng nhanh.\"",
      en: "\"We downloaded 1,420 Scopus metadata records from a single keyword, listed Top 10 countries, institutions, and prolific authors, pasted three VOSviewer cluster screenshots, and concluded the field is growing rapidly.\"",
      zh: "“本文用单一关键词从 Scopus 导出 1,420 条题录，列出前十国家、前十机构与高产作者榜单，贴上三张 VOSviewer 聚类截图，结论为该领域发文量快速增长。”",
    },
    options: [
      {
        vi: "Đầy đủ chuẩn mực cho một bài báo tổng quan trên tạp chí Q1.",
        en: "Sufficient standalone contribution for a Q1 management or marketing journal.",
        zh: "已具备充足学术增量，足以在经管 Q1 顶刊独立发表。",
      },
      {
        vi: "Nguy cơ Desk-Reject > 90%: Thiếu giao thức SPAR-4-SLR/PRISMA đọc sàng lọc nội dung, thiếu phân tích lý thuyết sâu bên trong từng cụm chủ đề và không có Chương trình Nghiên cứu Tương lai kèm mệnh đề kiểm định được.",
        en: "90%+ Desk-Reject risk: Lacks validated Boolean/SPAR-4-SLR screening, offers superficial metadata inventory instead of deep thematic synthesis, and provides no theory-driven Future Research Agenda.",
        zh: "超过 90% 概率遭直接拒稿：缺乏严谨检索式与人工筛选核验，停留在浅层元数据盘点而无集群内部理论整合，更缺失可检验的未来研究命题议程。",
      },
      {
        vi: "Chỉ cần vẽ thêm bản đồ đồng tác giả theo châu lục là đủ đóng góp lý thuyết.",
        en: "Adding one more co-authorship world map resolves the theoretical deficit.",
        zh: "只要再补画一张全球国家合作网络地图即可解决理论贡献不足问题。",
      },
    ],
    correctIndex: 1,
    reviewerVerdict: {
      vi: "Editor-in-Chief: 'Tạp chí chúng tôi không xuất bản các báo cáo thống kê thư mục tự động mà bất kỳ ai cũng có thể xuất từ Scopus trong 30 phút. Bản thảo cần tổng hợp tri thức phê phán và định hướng lý thuyết mới.'",
      en: "Editor-in-Chief: 'We desk-reject automated bibliometric metadata dumps that lack deep full-text conceptual synthesis and actionable theoretical propositions (Paul & Criado, 2020).'",
      zh: "主编初审意见：“本刊直接拒稿任何仅对数据库导出题录做自动化图表陈列、缺乏全文深度理论整合与前瞻命题的纯文献计量报告（参见 Paul & Criado, 2020）。”",
    },
    howToFix: {
      vi: "Áp dụng thiết kế Hybrid Bibliometric-SLR (theo giao thức SPAR-4-SLR): sàng lọc làm sạch dữ liệu nghiêm ngặt, đọc sâu các bài hạt nhân trong từng cụm đồng trích dẫn để tổng hợp theo khung TCCM / ADO và xây dựng bảng Mệnh đề Nghiên cứu Tương lai chiếm 25% bài viết.",
      en: "Upgrade to a Hybrid Bibliometric-Content SLR following SPAR-4-SLR: rigorously clean corpus metadata, conduct deep full-text synthesis of each cluster via TCCM/ADO, and dedicate 25% of the paper to testable future propositions.",
      zh: "升级为“文献计量 + 深度内容综述”混合范式（遵循 SPAR-4-SLR 协议）：严格人工核查去噪，精读各聚类核心文献开展 TCCM/ADO 框架整合，并用四分之一篇幅构建可检验的未来研究议程。",
    },
    dictionarySlug: "spar-4-slr-protocol",
    labHref: "/research-lab/synthesis",
  },
  {
    id: "flaw-06",
    paradigm: "qualitative",
    title: {
      vi: "Hồ sơ #06: Tuyên bố Bão hòa Định tính Suông & Ép Kappa vào Reflexive TA",
      en: "Case #06: Unsubstantiated Saturation Claim & Paradigm Mismatch in TA",
      zh: "审稿挑错 #06：空口宣称质性饱和与反思性主题分析的范式混搭",
    },
    manuscriptExcerpt: {
      vi: "\"Chúng tôi thực hiện Phân tích Chủ đề Phản tư (Reflexive Thematic Analysis theo Braun & Clarke, 2021) trên 12 cuộc phỏng vấn ngắn 15 phút. Độ bão hòa lý thuyết đã đạt được hoàn toàn, và hai trợ lý độc lập đạt hệ số Cohen's Kappa = 0.89 chứng minh mã hóa hoàn toàn khách quan không có yếu tố chủ quan của tác giả.\"",
      en: "\"We conducted Reflexive Thematic Analysis (Braun & Clarke, 2021) on twelve 15-minute interviews. Theoretical saturation was achieved, and two independent coders reached Cohen's kappa = 0.89, proving total objectivity free of researcher subjectivity.\"",
      zh: "“我们对 12 场 15 分钟短访谈实施了反思性主题分析（Braun & Clarke, 2021）。数据已达理论饱和，且两名独立编码员达到 Cohen's κ = 0.89，证明编码绝对客观、完全消除了研究者主观性。”",
    },
    options: [
      {
        vi: "Rất thuyết phục vì vừa có Braun & Clarke vừa có chỉ số thống kê Kappa cao.",
        en: "Exemplary rigor combining Braun & Clarke with high positivist kappa metrics.",
        zh: "堪称典范，既引用了最新主题分析文献，又有高统计一致性指标加持。",
      },
      {
        vi: "Mâu thuẫn hệ hình tự bác bỏ nhau ('Methodological mashup'): Reflexive TA xem tính phản tư chủ quan là tài nguyên phân tích chứ KHÔNG hướng tới 'khách quan hóa bằng Kappa' (vốn thuộc trường phái Coding Reliability); đồng thời phỏng vấn 15 phút quá nông và tuyên bố bão hòa không có minh chứng!",
        en: "Incoherent 'methodological mashup' (Braun & Clarke, 2021): Reflexive TA rejects positivist 'objective' intercoder kappa norms (which belong to codebook/reliability TA), and 15-minute interviews lack depth/evidence for saturation!",
        zh: "严重的方法论范式错乱（Braun & Clarke, 2021 重点批评对象）：反思性主题分析以研究者深度反思性为支点，明确反对实证主义“用 Kappa 证明绝对客观”的编码信度套路；且 15 分钟浅访谈缺乏深度与饱和证据！",
      },
      {
        vi: "Chỉ cần tăng Kappa từ 0.89 lên 0.95 là hết mâu thuẫn.",
        en: "Raising Cohen's kappa from 0.89 to 0.95 resolves the epistemological clash.",
        zh: "只需将 Kappa 从 0.89 提高到 0.95 即可消除认识论冲突。",
      },
    ],
    correctIndex: 1,
    reviewerVerdict: {
      vi: "Reviewer 2: 'Tác giả trích dẫn Braun & Clarke (2021) nhưng lại viết ngược hoàn toàn triết lý của chính cuốn sách đó! Nếu dùng Coding Reliability TA (Boyatzis / Guest), hãy trích dẫn đúng trường phái; nếu dùng Reflexive TA, hãy thể hiện nhật ký phản tư (Reflexivity) và chiều sâu phỏng vấn 45–75 phút.'",
      en: "Reviewer 2: 'You cite Braun & Clarke (2021) while violating their core epistemological premise! Either commit to structured Coding-Reliability content analysis (Krippendorff/Boyatzis) or conduct genuine, deep Reflexive TA.'",
      zh: "2 号审稿人：“作者引用了 Braun & Clarke（2021），却在正文中完全违背了该书的核心认识论立场！若走编码信度路线请准确引用内容分析学派，若做反思性主题分析则须深化访谈厚度并呈现反思日志。”",
    },
    howToFix: {
      vi: "Chọn nhất quán một trường phái: (a) Nếu cần mã hóa khách quan có Krippendorff's Alpha, dùng Qualitative Content Analysis / Codebook TA; (b) Nếu dùng Reflexive TA, thực hiện phỏng vấn sâu dày dặn (Thick description), viết mục Researcher Reflexivity và dùng Information Power thay cho tuyên bố bão hòa suông.",
      en: "Maintain paradigm coherence: choose Codebook/Content Analysis if intercoder reliability fits your positivist design, or embrace deep interviews, thick description, and Information Power under Reflexive TA.",
      zh: "保持认识论与方法论前后一致：实证取向可采用结构化定性内容分析并报告 Krippendorff's α；阐释取向则扎实开展长访谈深描，依据信息效能（Information Power）与反思日志论证严谨度。",
    },
    dictionarySlug: "reflexive-thematic-analysis-braun-clarke-2019",
    labHref: "/phuong-phap-nghien-cuu/thematic-content-analysis",
  },
  {
    id: "flaw-07",
    paradigm: "publishing",
    title: {
      vi: "Hồ sơ #07: Lỗi Bất nhất Số liệu Thống kê APA (Statcheck Inconsistency)",
      en: "Case #07: Mathematical Statcheck Inconsistency in Reported p-Value",
      zh: "审稿挑错 #07：统计量、自由度与 p 值数学自相矛盾（Statcheck 报警）",
    },
    manuscriptExcerpt: {
      vi: "\"Giả thuyết chính H1 được ủng hộ mạnh mẽ: hiệu ứng của can thiệp lên hành vi tiết kiệm đạt ý nghĩa thống kê ở mức t(148) = 1.62, p = .018 (kiểm định hai phía, two-tailed).\"",
      en: "\"Focal Hypothesis H1 was strongly supported: the treatment effect on savings behavior was statistically significant, t(148) = 1.62, p = .018 (two-tailed).\"",
      zh: "“核心假设 H1 获得强力支持：干预对储蓄行为的正向影响达到统计显著水平，t(148) = 1.62, p = .018（双尾检验）。”",
    },
    options: [
      {
        vi: "Báo cáo hoàn toàn chuẩn xác theo định dạng APA 7th.",
        en: "Completely accurate and consistent APA 7th statistical reporting.",
        zh: "格式规范、数学完全自洽的标准 APA 7th 统计报告。",
      },
      {
        vi: "Lỗi bất nhất toán học nghiêm trọng (Decision-changing Statcheck error): Với bậc tự do df = 148 và t = 1.62, trị số p hai phía thực sự phải là p = .107 (KHÔNG có ý nghĩa thống kê ở mức .05!), không thể nào bằng .018!",
        en: "Gross Statcheck Error: With df = 148, a two-tailed t-statistic of 1.62 mathematically yields p = .107 (NON-significant!), making p = .018 impossible and flipping the hypothesis conclusion!",
        zh: "重大统计不一致错误（翻转结论级 Statcheck 警报）：在自由度 df = 148 下，t = 1.62 对应的真实双尾 p 值为 .107（根本不显著！），绝不可能是 .018！",
      },
      {
        vi: "Chỉ sai dấu chấm thập phân trước số 018.",
        en: "Only a minor formatting issue with omitting the leading zero before .018.",
        zh: "仅仅是小数点前省略了 0 的微小排版问题。",
      },
    ],
    correctIndex: 1,
    reviewerVerdict: {
      vi: "Associate Editor: 'Hệ thống quét Statcheck tự động của tạp chí phát hiện lỗi sai quyết định (Gross inconsistency): t(148) = 1.62 tương ứng p = .1074 > .05. Tác giả đã gõ sai trị số t hay sửa tay p-value?'",
      en: "Associate Editor: 'Automated Statcheck screening flagged a gross decision error: t(148) = 1.62 corresponds to two-tailed p = .1074, contradicting your claimed significance.'",
      zh: "副主编初审反馈：“期刊自动 Statcheck 扫描检出翻转结论级重大矛盾：t(148) = 1.62 真实双尾 p 值为 .1074（> .05），与文中宣称的显著结论直接冲突。”",
    },
    howToFix: {
      vi: "Xuất bảng kết quả trực tiếp từ script R / Stata / Python tái lập thay vì gõ tay vào Word, và luôn quét toàn bộ bản thảo qua công cụ Statcheck Auditor trước khi nộp!",
      en: "Export statistical tables programmatically from reproducible R/Stata/Python scripts rather than typing numbers by hand, and scan your draft with Statcheck before submission.",
      zh: "务必通过可复现 R/Stata/Python 脚本直接导出结果而非手工抄录，并在投稿前使用本平台 Statcheck 审计工具全篇扫描。",
    },
    dictionarySlug: "statcheck-statistical-consistency",
    labHref: "/ai-nghien-cuu/cam-nang",
  },
  {
    id: "flaw-08",
    paradigm: "causal",
    title: {
      vi: "Hồ sơ #08: Biến Công cụ Không Thỏa Ràng buộc Loại trừ (Invalid IV Exclusion)",
      en: "Case #08: Violating the Instrumental Variable Exclusion Restriction",
      zh: "审稿挑错 #08：工具变量违背排他性约束（Exclusion Restriction 失效）",
    },
    manuscriptExcerpt: {
      vi: "\"Để xử lý tính nội sinh của biến Chi tiêu Quảng cáo của doanh nghiệp (X) lên Doanh thu (Y), chúng tôi dùng biến 'Quy mô Tổng Tài sản của doanh nghiệp' làm Biến công cụ (IV). Thống kê F giai đoạn 1 đạt F = 84.5 (p < .001), chứng tỏ đây là một Biến công cụ hoàn hảo.\"",
      en: "\"To instrument endogenous Firm Advertising Spend (X) in predicting Firm Revenue (Y), we use 'Firm Total Assets' as our Instrumental Variable. Because our first-stage F-statistic is 84.5 (p < .001), the instrument is completely valid.\"",
      zh: "“为解决企业广告支出（X）对营业收入（Y）的内生性，我们选取‘企业总资产规模’作为工具变量（IV）。第一阶段 F 统计量高达 84.5（p < .001），证明该工具变量完美有效。”",
    },
    options: [
      {
        vi: "Hoàn toàn hợp lệ vì F = 84.5 lớn hơn rất nhiều so với ngưỡng F > 10.",
        en: "Completely valid since F = 84.5 far exceeds the F > 10 benchmark.",
        zh: "完全有效，因为 F = 84.5 远远超过了 F > 10 的强工具门槛。",
      },
      {
        vi: "Sai lầm chí mạng: F lớn chỉ mới thỏa mãn điều kiện Độ mạnh (Relevance), nhưng Quy mô Tổng tài sản vi phạm trắng trợn Ràng buộc Loại trừ (Exclusion Restriction) vì quy mô tài sản tác động trực tiếp đến Doanh thu qua năng lực sản xuất, mạng lưới phân phối và thương hiệu chứ không chỉ qua Quảng cáo!",
        en: "Fatal Exclusion Violation: High F only proves Relevance! Firm Total Assets blatantly violates the Exclusion Restriction because firm size directly drives Revenue via production capacity, distribution networks, and brand equity outside advertising!",
        zh: "致命的排他性违规：高 F 值仅证明了第一阶段相关性！企业总资产规模会通过产能、渠道网络、品牌议价力等无数直接路径影响营业收入，严重违背“仅通过广告唯一渠道影响收入”的排他性约束！",
      },
      {
        vi: "Chỉ cần lấy logarit tự nhiên ln(Tổng Tài sản) là thỏa mãn Ràng buộc Loại trừ.",
        en: "Taking the natural logarithm ln(Total Assets) satisfies the exclusion restriction.",
        zh: "只要对总资产取自然对数 ln(Assets) 就能自动满足排他性约束。",
      },
    ],
    correctIndex: 1,
    reviewerVerdict: {
      vi: "Reviewer 2: 'Tác giả nhầm lẫn giữa biến công cụ mạnh (Strong IV) và biến công cụ ngoại sinh hợp lệ (Valid IV). Quy mô doanh nghiệp tương quan trực tiếp với sai số cấu trúc của phương trình doanh thu, làm ước lượng 2SLS còn chệch nặng hơn OLS!'",
      en: "Reviewer 2: 'You conflate instrument strength with instrument validity. Firm size directly enters the structural revenue equation, making your 2SLS estimate completely inconsistent.'",
      zh: "2 号审稿人：“作者混淆了强工具与有效外生工具！企业规模本身直接决定收入方程的诸多遗漏维度，违背排他性的 2SLS 偏误甚至比 OLS 更糟糕。”",
    },
    howToFix: {
      vi: "Tìm biến cú sốc ngoại sinh từ bên ngoài quyết định chi phí quảng cáo (ví dụ: thay đổi thuế suất quảng cáo địa phương, cú sốc giá cước truyền thông do sự kiện thể thao/bầu cử ngoại sinh) mà không tác động trực tiếp đến nhu cầu sản phẩm của doanh nghiệp.",
      en: "Identify an exogenous supply-side shock to advertising costs (e.g., local ad-tax reform or exogenous media-price crowding out during political election cycles) unrelated to firm demand shocks.",
      zh: "应寻找来自外部制度或供给侧的外生广告成本冲击（如地方广告税率调整、大选周期挤占媒体版面引致的外生广告费波动），确保其不直接影响企业产品需求。",
    },
    dictionarySlug: "exclusion-restriction",
    labHref: "/phuong-phap-nghien-cuu/instrumental-variables-2sls",
  },
];

export interface MethodologyFlashcard {
  id: string;
  paradigm: AcademyParadigm;
  frontTerm: TriText;
  backDefinition: TriText;
  benchmarkOrRule: TriText;
  pitfallAlert: TriText;
  dictionarySlug: string;
}

export const METHODOLOGY_FLASHCARDS: MethodologyFlashcard[] = [
  {
    id: "fc-01",
    paradigm: "foundations",
    frontTerm: {
      vi: "Research Onion (Mô hình Củ hành Nghiên cứu - Saunders)",
      en: "Saunders' Research Onion (6 Layers)",
      zh: "研究洋葱模型（Saunders 六层架构）",
    },
    backDefinition: {
      vi: "Khung kiến trúc thiết kế nghiên cứu đi từ ngoài vào tâm: Triết lý -> Tiếp cận lý thuyết -> Chiến lược -> Lựa chọn đơn/đa PP -> Chân trời thời gian -> Thu thập & Phân tích.",
      en: "Six-layer design blueprint peeling inward: Philosophy -> Approach -> Strategy -> Method Choice -> Time Horizon -> Data Collection & Analysis.",
      zh: "由外向内递进的六层研究设计框架：哲学立场 -> 推理路径 -> 研究策略 -> 方法选择 -> 时间维度 -> 数据采集与分析。",
    },
    benchmarkOrRule: {
      vi: "Bắt buộc giữ tính nhất quán xuyên suốt cả 6 lớp (ví dụ: Positivism -> Deduction -> Experiment/Survey).",
      en: "Maintain epistemological alignment across all 6 layers (e.g., Positivism -> Deduction -> Survey/Experiment).",
      zh: "六层决策必须保持认识论与方法论前后贯通（如实证主义 -> 演绎法 -> 实验或大样本调查）。",
    },
    pitfallAlert: {
      vi: "Nhảy thẳng vào chọn phần mềm SPSS/SmartPLS mà chưa xác định lớp Chiến lược và Chân trời thời gian.",
      en: "Jumping straight to software tools without specifying strategy and time horizon.",
      zh: "跳过研究策略与时间维度，直接把统计软件名称当作研究方法。",
    },
    dictionarySlug: "research-onion",
  },
  {
    id: "fc-02",
    paradigm: "foundations",
    frontTerm: {
      vi: "Tiêu chuẩn FINER cho Câu hỏi Nghiên cứu",
      en: "FINER Criteria for Research Questions",
      zh: "研究问题评估 FINER 五准则",
    },
    backDefinition: {
      vi: "Bộ 5 tiêu chí thẩm định chất lượng câu hỏi nghiên cứu trước khi lập đề cương: Feasible, Interesting, Novel, Ethical, Relevant.",
      en: "Five-point pre-proposal screen: Feasible, Interesting, Novel, Ethical, and Relevant.",
      zh: "开题前审视研究问题质量的五项核心指标：可行、有趣、新颖、合乎伦理、切题重要。",
    },
    benchmarkOrRule: {
      vi: "Thiếu 'Feasible' thì dự án đứt gãy giữa chừng; thiếu 'Novel & Relevant' thì bài báo bị Desk-Reject.",
      en: "Lacking Feasibility stalls execution; lacking Novelty & Relevance triggers journal desk rejection.",
      zh: "缺乏可行性会导致研究半途夭折；缺乏新颖性与理论相关性则会招致期刊直接拒稿。",
    },
    pitfallAlert: {
      vi: "Đặt câu hỏi Có/Không đơn giản hoặc đề tài quá rộng vượt khả năng tiếp cận dữ liệu.",
      en: "Framing trivial Yes/No questions or scopes exceeding accessible sample power.",
      zh: "提出简单的“是/否”封闭问题，或范围大到远超数据获取能力。",
    },
    dictionarySlug: "finer-criteria",
  },
  {
    id: "fc-03",
    paradigm: "quantitative",
    frontTerm: {
      vi: "Chỉ số HTMT (Độ giá trị phân biệt SEM)",
      en: "HTMT Ratio (Discriminant Validity)",
      zh: "HTMT 异质-单质相关比率（区分效度）",
    },
    backDefinition: {
      vi: "Tỷ số giữa trung bình tương quan của các chỉ báo khác khái niệm so với trung bình tương quan các chỉ báo cùng khái niệm.",
      en: "Ratio of between-trait indicator correlations to within-trait indicator correlations (Henseler et al., 2015).",
      zh: "不同构念间指标相关均值与同一构念内指标相关均值之比（Henseler 等, 2015）。",
    },
    benchmarkOrRule: {
      vi: "HTMT < 0.85 (nghiêm ngặt cho khái niệm tách biệt) hoặc < 0.90 (khái niệm gần); cận trên 95% Bootstrap CI < 0.85/0.90.",
      en: "HTMT < 0.85 (strict) or < 0.90 (conceptually close), with one-sided 95% bootstrap CI upper bound < threshold.",
      zh: "严格标准 HTMT < 0.85（相近构念 < 0.90），且单侧 95% Bootstrap 置信区间上限须低于阈值。",
    },
    pitfallAlert: {
      vi: "Chỉ báo cáo Fornell–Larcker mà bỏ qua HTMT trên bản thảo PLS-SEM gửi tạp chí Q1.",
      en: "Reporting only Fornell-Larcker while omitting HTMT in modern PLS-SEM manuscripts.",
      zh: "在现代 PLS-SEM 投稿中仅报告传统 Fornell-Larcker 表而遗漏 HTMT。",
    },
    dictionarySlug: "discriminant-validity-htmt",
  },
  {
    id: "fc-04",
    paradigm: "quantitative",
    frontTerm: {
      vi: "Giá trị Hội tụ AVE (Average Variance Extracted)",
      en: "Average Variance Extracted (AVE)",
      zh: "平均方差萃取值（AVE，聚敛效度）",
    },
    backDefinition: {
      vi: "Phần trăm phương sai trung bình của các biến quan sát được giải thích bởi khái niệm tiềm ẩn gốc của chúng.",
      en: "Grand mean value of the squared loadings of the indicators associated with a reflective construct.",
      zh: "反映型构念对其下属各测量指标载荷平方的算术平均值，衡量潜变量解释的共享方差比例。",
    },
    benchmarkOrRule: {
      vi: "AVE ≥ 0.50 (nghĩa là khái niệm tiềm ẩn giải thích được ít nhất 50% phương sai của các chỉ báo).",
      en: "AVE >= 0.50 (the latent construct explains more than half of its indicators' variance).",
      zh: "AVE >= 0.50（表明潜变量至少解释了测量指标 50% 以上的变异）。",
    },
    pitfallAlert: {
      vi: "Xóa bừa bãi quá nhiều câu hỏi để ép AVE ≥ 0.50 làm hỏng độ giá trị nội dung (Content validity).",
      en: "Aggressively deleting > 20-30% of scale items just to inflate AVE at the expense of content validity.",
      zh: "为凑够 AVE >= 0.50 而盲目删去大量核心题项，导致构念内容效度受损。",
    },
    dictionarySlug: "partial-least-squares-sem-pls-sem",
  },
  {
    id: "fc-05",
    paradigm: "quantitative",
    frontTerm: {
      vi: "Common Method Bias (Sai lệch Phương pháp Chung)",
      en: "Common Method Bias (CMB)",
      zh: "共同方法偏差（CMB）",
    },
    backDefinition: {
      vi: "Phương sai sai số hệ thống phát sinh do công cụ đo lường chung (đặc biệt khi 1 người tự trả lời cả X và Y trong cùng 1 lúc).",
      en: "Spurious covariance attributable to the measurement method rather than the true constructs (Podsakoff et al., 2003).",
      zh: "源于同一测量方法/同一信息源在单一时点作答而产生的人为系统性协方差偏误。",
    },
    benchmarkOrRule: {
      vi: "Tiền khảo sát: Tách nguồn / Tách đợt T1–T2. Hậu khảo sát: Full Collinearity VIF < 3.3 (Kock, 2015) & Marker Variable.",
      en: "Ex-ante: Multi-source or time-lagged waves. Ex-post: Full Collinearity VIF < 3.3 & Measured Marker Variable.",
      zh: "事前：多源配对或时滞分波采集；事后：全共线性 VIF < 3.3（Kock, 2015）及测量标记变量检验。",
    },
    pitfallAlert: {
      vi: "Tin rằng chỉ cần Harman's Single-Factor < 50% là đủ chứng minh không có CMB.",
      en: "Assuming Harman's single-factor < 50% alone clears a single-source survey at Q1 outlets.",
      zh: "误以为只要 Harman 单因子检验低于 50% 即可在顶刊彻底过关。",
    },
    dictionarySlug: "common-method-bias",
  },
  {
    id: "fc-06",
    paradigm: "quantitative",
    frontTerm: {
      vi: "PLSpredict (Đánh giá Năng lực Dự báo Ngoài mẫu)",
      en: "PLSpredict Out-of-Sample Assessment",
      zh: "PLSpredict 样本外预测能力检验",
    },
    backDefinition: {
      vi: "Thuật toán k-fold cross-validation đánh giá sai số dự báo của mô hình đường dẫn PLS trên các quan sát giữ lại ngoài mẫu huấn luyện.",
      en: "k-fold cross-validation procedure comparing PLS path prediction errors (RMSE/MAE) against a naive linear benchmark (LM).",
      zh: "基于 k 折交叉验证比较 PLS 路径模型与线性基准模型（LM）样本外预测误差（RMSE/MAE）的程序。",
    },
    benchmarkOrRule: {
      vi: "Q²_predict > 0 VÀ RMSE_PLS < RMSE_LM trên tất cả chỉ báo của biến mục tiêu => Năng lực dự báo cao.",
      en: "Q2_predict > 0 AND PLS-SEM RMSE < LM RMSE across all target indicators => High predictive power.",
      zh: "Q²_predict > 0 且目标构念全部指标满足 RMSE_PLS < RMSE_LM => 具备强样本外预测力。",
    },
    pitfallAlert: {
      vi: "Nhầm lẫn R² (độ khớp giải thích trong mẫu) với khả năng dự báo dữ liệu mới ngoài mẫu.",
      en: "Conflating high in-sample R-squared with genuine out-of-sample predictive accuracy.",
      zh: "将样本内决定系数 R² 误当作模型的样本外预测能力。",
    },
    dictionarySlug: "pls-predict",
  },
  {
    id: "fc-07",
    paradigm: "causal",
    frontTerm: {
      vi: "Endogeneity (Tính Nội sinh)",
      en: "Endogeneity (Cov(X, u) != 0)",
      zh: "内生性问题（Cov(X, u) != 0）",
    },
    backDefinition: {
      vi: "Biến giải thích X tương quan với sai số cấu trúc u do: (1) Bỏ sót biến nhiễu, (2) Nhân quả đồng thời hai chiều, hoặc (3) Sai số đo lường.",
      en: "Correlation between regressor X and structural error u arising from omitted variables, simultaneity, or measurement error.",
      zh: "解释变量 X 与结构误差项 u 存在相关（源于遗漏变量、双向互为因果或测量误差），导致 OLS 有偏且不一致。",
    },
    benchmarkOrRule: {
      vi: "Khắc phục bằng thiết kế định danh rõ ràng: RCT, Biến công cụ (IV/2SLS), Staggered DID, RDD hoặc Synthetic Control.",
      en: "Address via explicit identification: RCTs, valid IV/2SLS, DID, RDD, or experimental manipulation.",
      zh: "须依托明确的因果识别策略加以治理：随机实验、有效工具变量、双重差分或断点回归。",
    },
    pitfallAlert: {
      vi: "Tưởng rằng chỉ cần tăng cỡ mẫu N lên thật lớn hoặc lấy biến trễ Lagged X đơn giản là hết nội sinh.",
      en: "Believing larger sample size N or naive lagged X automatically cures endogeneity.",
      zh: "误以为扩大样本量 N 或简单将自变量滞后一期即可自动消除内生性。",
    },
    dictionarySlug: "endogeneity",
  },
  {
    id: "fc-08",
    paradigm: "causal",
    frontTerm: {
      vi: "Backdoor Criterion (Tiêu chuẩn Cửa sau - Judea Pearl)",
      en: "Pearl's Backdoor Criterion (DAG)",
      zh: "后门准则（Judea Pearl 因果图准则）",
    },
    backDefinition: {
      vi: "Tập biến Z thỏa tiêu chuẩn cửa sau đối với (X, Y) nếu không biến nào trong Z là hậu duệ của X và Z chặn mọi đường đi có mũi tên trỏ vào X.",
      en: "A covariate set Z satisfies the backdoor criterion relative to (X, Y) if Z contains no descendants of X and blocks every path between X and Y ending with an arrow into X.",
      zh: "若变量集 Z 不包含 X 的任何后代节点，且阻断了所有指向 X（以 -> X 结尾）的 X 与 Y 间非因果路径，则 Z 满足后门准则。",
    },
    benchmarkOrRule: {
      vi: "Kiểm soát đúng tập Z thỏa Backdoor Criterion giúp định danh không chệch hiệu ứng nhân quả tổng thể của X lên Y.",
      en: "Adjusting for a valid backdoor set Z nonparametrically identifies the causal effect of X on Y.",
      zh: "在回归或匹配中控制满足后门准则的变量集 Z，即可无偏识别 X 对 Y 的因果效应。",
    },
    pitfallAlert: {
      vi: "Đưa nhầm hậu duệ của X (Mediator hoặc Collider) vào tập biến kiểm soát Z.",
      en: "Including descendants of X (mediators or colliders) inside the adjustment set Z.",
      zh: "误将 X 的后代节点（中介变量或对撞变量）塞进控制变量集合 Z。",
    },
    dictionarySlug: "backdoor-criterion-pearl",
  },
  {
    id: "fc-09",
    paradigm: "causal",
    frontTerm: {
      vi: "Parallel Trends & HonestDiD (Xu hướng Song song DID)",
      en: "Parallel Trends & HonestDiD Sensitivity",
      zh: "平行趋势假设与 HonestDiD 敏感性边界",
    },
    backDefinition: {
      vi: "Giả định cốt lõi của DID: nếu không có can thiệp, biến kết quả của nhóm Treatment và Control sẽ diễn biến theo quỹ đạo song song nhau.",
      en: "Foundational DID assumption that absent treatment, treated and control groups would have followed parallel outcome trajectories.",
      zh: "双重差分核心识别假设：若未发生政策干预，处理组与对照组的结果变量本应保持平行演变趋势。",
    },
    benchmarkOrRule: {
      vi: "Kiểm tra bằng đồ thị Event-study (hệ số pre-trends quanh 0) kết hợp kiểm định độ nhạy Rambachan & Roth (2023) tìm ngưỡng gãy M-bar.",
      en: "Pair dynamic event-study pre-trend plots with Rambachan & Roth (2023) HonestDiD breakdown bounds (M-bar).",
      zh: "结合动态事件研究图（事前系数围绕 0 波动）与 Rambachan & Roth（2023）HonestDiD 崩溃边界 M-bar 检验。",
    },
    pitfallAlert: {
      vi: "Nhầm lẫn 'Xu hướng song song' (chênh lệch không đổi theo thời gian) với 'Mức trung bình ban đầu phải bằng nhau'.",
      en: "Confusing parallel trends (constant slope difference) with requiring identical baseline levels.",
      zh: "将“平行趋势（斜率变化一致）”误解为要求两组在基期的“绝对均值水平完全相等”。",
    },
    dictionarySlug: "honestdid-parallel-trends-sensitivity",
  },
  {
    id: "fc-10",
    paradigm: "causal",
    frontTerm: {
      vi: "McCrary / CJM Density Test (Kiểm định Thao túng Ngưỡng RDD)",
      en: "McCrary / CJM Running-Variable Density Test",
      zh: "McCrary / CJM 断点密度连续性检验",
    },
    backDefinition: {
      vi: "Kiểm định xem mật độ phân phối của biến chạy (Running variable) có bị nhảy vọt bất thường ngay tại ngưỡng cắt c của thiết kế RDD hay không.",
      en: "Tests whether the density of the running variable exhibits a discontinuous jump at the RDD cutoff c (McCrary, 2008; Cattaneo et al., 2020).",
      zh: "检验断点回归配置变量在阈值 c 左右两侧的样本密度分布是否出现异常跳跃断层。",
    },
    benchmarkOrRule: {
      vi: "Cần p > 0.05 (không bác bỏ tính liên tục mật độ), chứng tỏ các chủ thể không thể tự thao túng điểm số để lách qua ngưỡng nhận ưu đãi.",
      en: "Requires p > 0.05 (smooth density across c), supporting absence of strategic sorting/manipulation around the threshold.",
      zh: "要求 p > 0.05（密度平滑连续），证明个体无法精准操纵自身分数以跨线套取政策待遇。",
    },
    pitfallAlert: {
      vi: "Áp dụng RDD khi đối tượng biết trước điểm cắt và dễ dàng sửa hồ sơ để nhảy sang phía có lợi (Bunching).",
      en: "Applying Sharp RDD when agents precisely manipulate scores to bunch just above the eligibility cutoff.",
      zh: "在个体能够轻易篡改申报数值从而在阈值一侧大量堆积（Bunching）时强行套用精确断点回归。",
    },
    dictionarySlug: "mccrary-density-test",
  },
  {
    id: "fc-11",
    paradigm: "qualitative",
    frontTerm: {
      vi: "Gioia 3-Tier Data Structure (Cấu trúc Dữ liệu 3 Tầng)",
      en: "Gioia Three-Tier Data Structure",
      zh: "Gioia 三层质性数据结构",
    },
    backDefinition: {
      vi: "Hệ thống hóa mã hóa quy nạp qua 3 cấp: 1st-Order Concepts (ngôn ngữ đáp viên) -> 2nd-Order Themes (khái niệm lý thuyết) -> Aggregate Dimensions.",
      en: "Three-stage inductive progression: Informant-centric 1st-Order Concepts -> Theoretical 2nd-Order Themes -> Aggregate Dimensions.",
      zh: "三阶归纳编码体系：一阶受访者原话概念 -> 二阶研究者理论主题 -> 顶层聚合维度。",
    },
    benchmarkOrRule: {
      vi: "Phải đi kèm Bảng trích dẫn minh chứng (Proof Quotes) VÀ Sơ đồ Mô hình Lý thuyết Động có mũi tên cơ chế.",
      en: "Must be paired with a Representative Quotes Table AND a dynamic Grounded Theory Process Model.",
      zh: "必须同时配套“代表性引语证据表”以及带有动态演化箭头的扎根理论过程模型。",
    },
    pitfallAlert: {
      vi: "Coi hình vẽ hộp 3 cột tĩnh là mô hình lý thuyết cuối cùng của bài báo.",
      en: "Treating the static 3-column taxonomy chart itself as the theoretical model.",
      zh: "将静态的三列分类框图直接等同于最终的理论模型。",
    },
    dictionarySlug: "gioia-methodology",
  },
  {
    id: "fc-12",
    paradigm: "qualitative",
    frontTerm: {
      vi: "Theoretical Saturation vs Information Power",
      en: "Theoretical Saturation & Information Power",
      zh: "理论饱和度与信息效能（Information Power）",
    },
    backDefinition: {
      vi: "Điểm dừng thu thập dữ liệu định tính khi các ca phỏng vấn mới không còn sinh ra thuộc tính lý thuyết mới cho các phạm trù cốt lõi.",
      en: "Point in iterative qualitative sampling where additional data yield no new theoretical properties or insights (Glaser & Strauss, 1967; Malterud et al., 2016).",
      zh: "在迭代抽样与编码中，新增访谈个案不再为目标核心范畴带来任何新理论属性或维度时的终止准则。",
    },
    benchmarkOrRule: {
      vi: "Chứng minh bằng bảng theo dõi tốc độ xuất hiện mã mới giảm về 0 ở 3–4 cuộc phỏng vấn cuối cùng.",
      en: "Demonstrate empirically with a code-emergence decay table showing zero new themes in final interviews.",
      zh: "建议通过编码新增衰减追踪表，实证展示最后 3–4 场访谈新增主题数为零。",
    },
    pitfallAlert: {
      vi: "Viết một câu suông 'đã đạt bão hòa ở N = 15' mà không trình bày quy trình kiểm chứng song song.",
      en: "Asserting saturation as a rhetorical cliche without concurrent coding evidence.",
      zh: "在未开展边访谈边编码的情况下，仅把“达到饱和”当作免检套话写入正文。",
    },
    dictionarySlug: "data-saturation-vs-theoretical-saturation",
  },
  {
    id: "fc-13",
    paradigm: "synthesis",
    frontTerm: {
      vi: "SPAR-4-SLR Protocol (Giao thức Tổng quan Hệ thống)",
      en: "SPAR-4-SLR Review Protocol (Paul et al., 2021)",
      zh: "SPAR-4-SLR 系统综述协议（Paul 等, 2021）",
    },
    backDefinition: {
      vi: "Khung 3 giai đoạn – 6 bước chuyên biệt cho tổng quan tài liệu khối Kinh tế – Quản trị: Assembling (Identification, Acquisition) -> Arranging (Organization, Purification) -> Assessing (Evaluation, Reporting).",
      en: "Three-stage, six-substage business SLR protocol: Assembling -> Arranging -> Assessing (Paul et al., 2021).",
      zh: "专为经管社科打造的三阶段六步系统综述协议：汇集（Assembling）-> 整理（Arranging）-> 评估（Assessing）。",
    },
    benchmarkOrRule: {
      vi: "Kết hợp lưu đồ PRISMA 2020 với khung tổng hợp nội dung TCCM hoặc ADO và đề xuất mệnh đề tương lai.",
      en: "Pair with PRISMA 2020 flow counts and a structured TCCM or ADO synthesis matrix.",
      zh: "与 PRISMA 2020 筛选计数及 TCCM / ADO 结构化内容合成矩阵配合使用。",
    },
    pitfallAlert: {
      vi: "Lọc tài liệu tùy tiện không công bố chuỗi truy vấn Boolean và ngày truy xuất dữ liệu.",
      en: "Omitting exact database Boolean strings, search dates, and purification exclusion criteria.",
      zh: "遗漏精确数据库布尔检索式、检索执行日期与清洗剔除标准。",
    },
    dictionarySlug: "spar-4-slr-protocol",
  },
  {
    id: "fc-14",
    paradigm: "synthesis",
    frontTerm: {
      vi: "Cohen's Kappa (κ) & Krippendorff's Alpha (α)",
      en: "Inter-Rater Reliability (Cohen's κ & Krippendorff's α)",
      zh: "编码员间一致性信度（Cohen's κ 与 Krippendorff's α）",
    },
    backDefinition: {
      vi: "Thước đo mức độ đồng thuận giữa ≥ 2 người sàng lọc tài liệu / mã hóa độc lập sau khi đã trừ đi xác suất trùng khớp ngẫu nhiên.",
      en: "Chance-corrected agreement coefficients across independent screeners or content coders.",
      zh: "扣除随机巧合一致概率后，衡量两名及以上独立筛选员或内容编码员一致程度的统计指标。",
    },
    benchmarkOrRule: {
      vi: "Cohen's κ ≥ 0.70 (tốt) / ≥ 0.80 (rất mạnh); Krippendorff's α ≥ 0.80 (chấp nhận tạm ≥ 0.667 cho thăm dò), xử lý bất đồng qua trọng tài thứ 3.",
      en: "Cohen's kappa >= 0.70 (substantial) / >= 0.80 (strong); Krippendorff's alpha >= 0.80, resolving ties via third-reviewer adjudication.",
      zh: "Cohen's κ >= 0.70 为良好（>= 0.80 极佳）；Krippendorff's α 正式结论要求 >= 0.80，分歧由第三位专家仲裁。",
    },
    pitfallAlert: {
      vi: "Chỉ báo cáo Tỷ lệ % đồng thuận thô (Percent agreement) mà không hiệu chỉnh xác suất trùng ngẫu nhiên!",
      en: "Reporting raw percentage agreement without correcting for chance agreement.",
      zh: "仅报告粗略的“原始一致百分比”，而未扣除随机盲猜重合率。",
    },
    dictionarySlug: "cohens-kappa-coefficient",
  },
  {
    id: "fc-15",
    paradigm: "publishing",
    frontTerm: {
      vi: "IMRaD Hourglass (Mô hình Đồng hồ Cát Bài báo Q1)",
      en: "IMRaD Manuscript Hourglass",
      zh: "IMRaD 论文沙漏型论证结构",
    },
    backDefinition: {
      vi: "Kiến trúc chuẩn: Introduction (mở rộng -> thu hẹp vào Gap/RQ) -> Methods & Results (hẹp, chính xác tuyệt đối) -> Discussion (mở rộng trở lại đóng góp lý thuyết).",
      en: "Canonical empirical flow: Broad conversation -> Narrow focal gap/design/tests -> Broad theoretical & practical implications.",
      zh: "经典实证篇章流向：宏观学术对话 -> 收束至核心缺口、严谨方法与结果 -> 重新拓展至普适理论贡献。",
    },
    benchmarkOrRule: {
      vi: "Introduction gọn ~12–15% số từ; Methods ~20–25%; Results ~20%; Discussion ~20% (không viết lại số liệu thô ở Discussion).",
      en: "Keep Introduction tight (~12-15% of words), invest ~20-25% in defensible Methods, and dedicate ~20% to theoretical Discussion.",
      zh: "引言控制在全文 12%–15% 内紧凑切题，方法与结果占约 45%，讨论占约 20% 聚焦理论对话而非重复数字。",
    },
    pitfallAlert: {
      vi: "Viết Mở bài lan man 7 trang chưa thấy câu hỏi nghiên cứu đâu, hoặc viết Kết luận cụt lủn nửa trang.",
      en: "Meandering for 7 pages before stating the research question, or ending with a 1-paragraph summary instead of a Discussion.",
      zh: "引言铺陈七八页仍未亮出核心研究问题，或讨论部分沦为半页纸的简单摘要复述。",
    },
    dictionarySlug: "imrad-structure",
  },
  {
    id: "fc-16",
    paradigm: "publishing",
    frontTerm: {
      vi: "Preregistration (Tiền đăng ký Nghiên cứu - OSF / AsPredicted)",
      en: "Preregistration (OSF / AsPredicted / AEA RCT)",
      zh: "研究预注册（OSF / AsPredicted）",
    },
    backDefinition: {
      vi: "Công bố bản lưu có dấu thời gian bất biến ghi rõ giả thuyết, cỡ mẫu mục tiêu, quy tắc loại mẫu và mô hình kiểm định TRƯỚC khi xem dữ liệu kết quả.",
      en: "Time-stamped public/embargoed registry locking hypotheses, target N, exclusion rules, and primary estimators prior to observing outcomes.",
      zh: "在接触或分析结果数据前，于公开注册平台锁定带时间戳的研究假设、目标样本量、剔除规则与主回归设定。",
    },
    benchmarkOrRule: {
      vi: "Tách bạch minh bạch trong bài báo đâu là Kiểm định khẳng định đã tiền đăng ký (Confirmatory) và đâu là Phân tích khám phá phát sinh (Exploratory).",
      en: "Clearly distinguish preregistered Confirmatory tests from post-hoc Exploratory analyses in Results.",
      zh: "在结果章节透明区分“预注册验证性检验（Confirmatory）”与“事后探索性分析（Exploratory）”。",
    },
    pitfallAlert: {
      vi: "Sợ rằng tiền đăng ký sẽ 'trói tay' không được phân tích thêm — thực tế bạn hoàn toàn được phân tích thêm miễn là gắn nhãn Exploratory trung thực!",
      en: "Fearing preregistration forbids serendipitous discovery—exploratory tests remain welcome when transparently labeled!",
      zh: "误以为预注册会“捆住手脚”禁止额外探索——实际上任何有价值的额外分析只要诚实标注为探索性均受顶刊欢迎！",
    },
    dictionarySlug: "preregistration",
  },
];

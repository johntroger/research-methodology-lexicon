import type {
  AcademyLevel,
  AcademyParadigm,
  TriText,
} from "./academy-types-roadmap";

export interface ArticleSectionBlock {
  heading: TriText;
  paragraphs: TriText[];
  calloutRule?: TriText;
}

export interface AcademyArticle {
  id: string;
  slug: string;
  paradigm: AcademyParadigm;
  level: AcademyLevel;
  readingTimeMin: number;
  title: TriText;
  abstractSummary: TriText;
  executiveTakeaways: TriText[];
  sections: ArticleSectionBlock[];
  keyReferences: string[];
  dictionarySlugs: string[];
  actionLabHref: string;
  actionLabLabel: TriText;
}

export const ACADEMY_ARTICLES: AcademyArticle[] = [
  {
    id: "art-01",
    slug: "xac-lap-research-gap-chuan-q1",
    paradigm: "foundations",
    level: "masters",
    readingTimeMin: 9,
    title: {
      vi: "Vượt qua bẫy 'Chưa ai làm ở Việt Nam': 5 Khuôn mẫu Xác lập Khoảng trống Nghiên cứu (Research Gap) Chuẩn Q1",
      en: "Beyond 'Never Tested in Country X': Five Archetypes of Q1-Grade Theoretical Research Gaps",
      zh: "超越“某地尚未有人研究”：确立 Q1 顶刊级理论研究空白（Research Gap）的五种范式",
    },
    abstractSummary: {
      vi: "Phân tích lý do vì sao 'khoảng trống địa lý đơn thuần' bị từ chối ngay trên bàn Tổng biên tập và hướng dẫn 5 chiến lược kiến tạo vấn đề hóa (Problematization) theo Sandberg & Alvesson (2011) và Miles (2017).",
      en: "Unpacks why bare geographical replication triggers desk rejection and details five problematization archetypes (Sandberg & Alvesson, 2011; Miles, 2017) that command editorial attention.",
      zh: "剖析单纯地域复制为何频遭主编直接拒稿，系统拆解基于问题化策略（Sandberg & Alvesson, 2011）构建顶刊级理论缺口的五种实战路径。",
    },
    executiveTakeaways: [
      {
        vi: "Khoảng trống không tồn tại sẵn như 'cái lỗ trên mặt đất' chờ lấp đầy — nhà nghiên cứu phải kiến tạo sự căng thẳng lý thuyết (Theoretical tension).",
        en: "Gaps are not passive holes waiting to be filled; you must actively construct a theoretical puzzle whose resolution changes how scholars think.",
        zh: "研究空白并非等待填补的自然坑洞，研究者必须主动揭示既有文献中的理论张力或解释悖论。",
      },
      {
        vi: "Bối cảnh thị trường mới nổi chỉ đạt tầm Q1 khi bạn gọi tên và đo lường được biến thể chế/văn hóa ẩn sau địa danh đó.",
        en: "An emerging-market dataset reaches Q1 stature when you replace the country proper noun with a generalizable institutional or cultural construct.",
        zh: "新兴市场数据唯有在将“国家专有名词”提炼升华为可测量的制度、文化或发展阶段理论变量时，才具备顶刊推广价值。",
      },
    ],
    sections: [
      {
        heading: {
          vi: "1. Vì sao 'Gap-Spotting' cơ học thất bại tại tạp chí quốc tế?",
          en: "1. Why Mechanical 'Context-Shifting' Fails Editorial Triage",
          zh: "1. 为何机械套换抽样地点的“浅层找空白”难过初审关？",
        },
        paragraphs: [
          {
            vi: "Khi mở đầu luận văn hoặc bản thảo bằng câu: 'Đã có nhiều nghiên cứu về X tác động Y tại Mỹ và châu Âu, nhưng chưa có nghiên cứu nào tại ngành Z ở Việt Nam', phản ứng tự nhiên của Tổng biên tập quốc tế là: 'Có lý do lý thuyết nào khiến quy luật tâm lý/kinh tế này vận hành khác đi ở đó không? Nếu không, kết quả đã biết trước.'",
            en: "When an introduction argues, 'Many studies link X to Y in Western markets, yet none examine Sector Z in Country W,' an international Editor immediately asks: 'Is there any theoretical reason the underlying mechanism should behave differently there? If not, we learn nothing new about theory.'",
            zh: "当引言写道“西方已有大量关于 X 影响 Y 的研究，但尚未有人考察某国某行业”时，国际主编的第一反应必然是：“是否有充分的理论依据表明底层机制在该情境下会发生改变？若没有，这只是一次已知结论的重复验证。”",
          },
          {
            vi: "Theo Sandberg & Alvesson (2011), những bài báo có tầm ảnh hưởng trích dẫn cao nhất không chỉ tìm chỗ trống nhỏ nhặt (Incremental gap-spotting), mà thách thức các giả định ngầm định (In-house assumptions) mà các nghiên cứu đi trước mặc nhiên coi là đúng.",
            en: "Sandberg and Alvesson (2011) demonstrate that high-impact papers go beyond incremental gap-spotting through Problematization—identifying and challenging unexamined assumptions shared by prior literature.",
            zh: "Sandberg 与 Alvesson（2011）指出，真正高被引的突破性论文往往超越渐进式查漏补缺，通过“问题化（Problematization）”审视并挑战前人文献习以为常的隐含前提假设。",
          },
        ],
        calloutRule: {
          vi: "Quy tắc chuyển hóa bối cảnh: Thay tên Địa danh bằng Biến Lý thuyết (VD: thay 'tại Việt Nam' bằng 'trong môi trường khoảng cách quyền lực cao & thể chế không chính thức mạnh').",
          en: "Context-to-Theory Rule: Replace proper geographic nouns with theoretical constructs (e.g., high institutional void, collectivist norm salience, or rapid regulatory transition).",
          zh: "情境升华铁律：将地理专有名词转化为普适理论变量（例如将具体国名升华为“高制度空白”、“高权力距离”或“数字监管快速转型期”）。",
        },
      },
      {
        heading: {
          vi: "2. Năm Khuôn mẫu Research Gap Thuyết phục Reviewer Q1",
          en: "2. Five High-Converting Q1 Research Gap Archetypes",
          zh: "2. 最受 Q1 审稿人认可的五类研究空白构建范式",
        },
        paragraphs: [
          {
            vi: "(1) Khoảng trống Mâu thuẫn Thực nghiệm (Empirical Conflict / Reconciliation Gap): Nhánh tài liệu A tìm thấy X tác động dương lên Y, nhánh B lại tìm thấy tác động âm hoặc bằng 0 -> Đề xuất một biến điều tiết W hoặc mối quan hệ phi tuyến hình chữ U ngược để dung hòa hai luồng kết quả đối nghịch.",
            en: "(1) Empirical Conflict Resolution: Stream A finds X boosts Y while Stream B finds null or negative effects -> Introduce a contingency moderator W or inverted-U curvilinear specification reconciling both streams.",
            zh: "（1）实证冲突调和型缺口：文献流 A 发现 X 正向促进 Y，文献流 B 却发现负向或零效应 -> 引入关键权变调节变量 W 或倒 U 型非线性机制，将看似矛盾的既有发现统一于更高阶理论框架下。",
          },
          {
            vi: "(2) Khoảng trống Hộp đen Cơ chế (Unopened Black-Box Mechanism Gap): Giới học thuật đã biết X dẫn tới Y, nhưng đang quy chụp nhầm cơ chế truyền dẫn -> Đối đầu trực tiếp hai cơ chế trung gian cạnh tranh (ví dụ: đường dẫn Nhận thức lạnh vs đường dẫn Cảm xúc nóng).",
            en: "(2) Competing Mechanism Unpacking: Prior work established X -> Y but left the mediating engine untested -> Pit two rival theoretical mediators head-to-head (e.g., cognitive calculus vs. affective threat).",
            zh: "（2）黑箱竞争机制拆解型缺口：前人虽证实了 X -> Y 的总体关联，却未检验传导路径 -> 同台竞技两条竞争性理论中介路径（如理性认知评估路径 vs 情绪威胁唤起路径），识别主导引擎。",
          },
          {
            vi: "(3) Khoảng trống Mặt tối / Nghịch lý (Dark-Side / Paradoxical Boundary Gap): Một thực hành quản trị vốn luôn được ca ngợi là tích cực (như Minh bạch AI, Trao quyền tự chủ) lại gây ra hệ quả ngược không lường trước khi vượt quá ngưỡng hoặc trong điều kiện áp lực đặc thù.",
            en: "(3) Dark-Side / Unintended Consequence Gap: Reveal when a universally praised practice (e.g., algorithmic transparency, employee empowerment) backfires under specific boundary conditions.",
            zh: "（3）阴暗面与悖论边界型缺口：揭示某项被学界普遍颂扬的正面实践（如算法透明、员工赋能）在跨越特定阈值或处于高压边界条件下反而触发非预期反噬效应。",
          },
          {
            vi: "(4) Khoảng trống Định danh Phương pháp (Methodological / Identification Gap): Các kết luận kinh điển trước đây dựa toàn bộ trên hồi quy cắt ngang bị nhiễm nội sinh -> Dùng dữ liệu tự nhiên (DID, RDD, Thực nghiệm hiện trường) chứng minh hiệu ứng thực nhỏ hơn hoặc đảo chiều hoàn toàn.",
            en: "(4) Causal Identification Overhaul: Prior consensus relied on endogenous cross-sectional correlations -> Deploy clean natural experiments (DID, RDD) or field RCTs overturning biased legacy beliefs.",
            zh: "（4）因果识别纠偏型缺口：既有定论全部建立在受内生性污染的横截面相关之上 -> 借助干净的自然实验（DID、RDD）或实地随机实验修正乃至推翻传统有偏认知。",
          },
        ],
      },
    ],
    keyReferences: [
      "Sandberg, J., & Alvesson, M. (2011). Ways of constructing research questions: Gap-spotting or problematization? Organization, 18(1), 23–44.",
      "Grant, A. M., & Pollock, T. G. (2011). Publishing in AMJ—Part 3: Setting the hook. Academy of Management Journal, 54(5), 873–879.",
    ],
    dictionarySlugs: ["research-gap", "finer-criteria", "imrad-structure"],
    actionLabHref: "/research-lab/frameworks",
    actionLabLabel: {
      vi: "Thực hành Thẩm định Câu hỏi tại Frameworks Lab",
      en: "Audit Your Research Question in Frameworks Lab",
      zh: "前往研究框架实验室评估你的研究问题",
    },
  },
  {
    id: "art-02",
    slug: "phan-biet-trung-gian-mediator-va-dieu-tiet-moderator",
    paradigm: "quantitative",
    level: "undergrad",
    readingTimeMin: 8,
    title: {
      vi: "Phân biệt Biến Trung gian (Mediator) và Biến Điều tiết (Moderator): Từ Cơ chế Lý thuyết đến Bootstrap & Floodlight",
      en: "Mediator vs. Moderator Demystified: From Theoretical Logic to Bootstrapping and Floodlight",
      zh: "彻底厘清中介变量（Mediator）与调节变量（Moderator）：从理论逻辑到 Bootstrap 与泛光灯检验",
    },
    abstractSummary: {
      vi: "Giải quyết triệt để sự nhầm lẫn kinh điển giữa câu hỏi 'Bằng cơ chế nào (How/Why)?' của Biến trung gian và câu hỏi 'Khi nào / Với ai (When/For whom)?' của Biến điều tiết, kèm mô hình Trung gian có Điều tiết (Moderated Mediation).",
      en: "Eliminates confusion between 'How/Why' causal chains (Mediation) and 'When/For whom' contingency switches (Moderation), culminating in conditional process (Moderated Mediation) testing.",
      zh: "彻底消除“通过何种机制传导（How/Why，中介）”与“在何种条件下强弱有别（When/For whom，调节）”的混淆，并延伸至有调节的中介模型（Moderated Mediation）。",
    },
    executiveTakeaways: [
      {
        vi: "Biến Trung gian M phải là KẾT QUẢ của X và là NGUYÊN NHÂN của Y (X -> M -> Y); Biến Điều tiết W lý tưởng là độc lập không tương quan mạnh với X, tác động vào mũi tên (X -> Y).",
        en: "A Mediator M is causally downstream of X (X -> M -> Y); a Moderator W acts like a dimmer switch altering the slope strength or sign of the X -> Y path.",
        zh: "中介变量 M 必须处于因果链下游（X 引起 M，M 再引起 Y）；调节变量 W 则如“调光旋钮”，作用于路径箭头以改变 X 对 Y 效应的强弱或方向。",
      },
      {
        vi: "Khi kiểm định Moderated Mediation (Hayes PROCESS Model 7, 14, 58), bắt buộc báo cáo chỉ số Index of Moderated Mediation (IMM) kèm 95% Bootstrap CI.",
        en: "For Moderated Mediation (Hayes, 2015), report the formal Index of Moderated Mediation (IMM) with a 95% bootstrap confidence interval.",
        zh: "检验有调节的中介效应时（如 Hayes PROCESS 模型 7/14），必须报告正式的“有调节的中介指数（IMM）”及其 95% Bootstrap 置信区间。",
      },
    ],
    sections: [
      {
        heading: {
          vi: "1. Ba dấu hiệu chẩn đoán nhanh: M là Trung gian hay Điều tiết?",
          en: "1. Three Diagnostic Tests: Is Your Variable a Mediator or a Moderator?",
          zh: "1. 三步快速诊断：该变量究竟是中介还是调节？",
        },
        paragraphs: [
          {
            vi: "Hãy tự hỏi: Biến X có làm thay đổi giá trị của biến thứ ba đó không? Ví dụ: 'Đào tạo AI' (X) làm tăng 'Năng lực tự tin công nghệ' (M), từ đó tăng 'Năng suất' (Y) -> Tự tin công nghệ bị thay đổi bởi khóa đào tạo nên nó là Biến Trung gian (Mediator). Ngược lại, 'Đào tạo AI' (X) không làm thay đổi 'Tuổi tác' hay 'Loại hình hợp đồng' (W) của nhân viên, nhưng hiệu quả khóa đào tạo mạnh hơn ở nhóm nhân viên trẻ -> W là Biến Điều tiết (Moderator).",
            en: "Ask one decisive question: Does X causally change the third variable? 'AI Training' (X) changes 'Tech Self-Efficacy' (M), which then raises 'Productivity' (Y)—making Self-Efficacy a Mediator. Conversely, 'AI Training' cannot change a worker's 'Baseline Tenure' or 'Industry Volatility' (W), yet training works stronger under high volatility—making W a Moderator.",
            zh: "只需追问一个核心问题：自变量 X 是否会因果性地改变该第三变量？例如“AI 培训”（X）提升了“技术自我效能感”（M），进而提高“生产率”（Y）——效能感由培训所改变，故为中介变量；反之，培训无法改变员工的“基期工龄”或“行业动荡度”（W），但培训效果在高动荡行业更强——故 W 为调节变量。",
          },
        ],
        calloutRule: {
          vi: "Mediator trả lời HOW / WHY (Chuỗi truyền dẫn X -> M -> Y) | Moderator trả lời WHEN / FOR WHOM (Tích số tương tác X × W -> Y).",
          en: "Mediator answers HOW / WHY (indirect product a * b) | Moderator answers WHEN / FOR WHOM (interaction term X * W).",
          zh: "中介回答“如何/为何起作用”（间接路径乘积 a × b）| 调节回答“何时/对谁更有效”（交互乘积项 X × W）。",
        },
      },
      {
        heading: {
          vi: "2. Quy trình Kiểm định Hiện đại Không Bị Phản biện Bắt lỗi",
          en: "2. Modern Estimation Protocols That Survive Q1 Review",
          zh: "2. 经得起顶刊审稿人挑剔的现代检验规程",
        },
        paragraphs: [
          {
            vi: "Với Trung gian: Dùng 5.000–10.000 mẫu lặp Bootstrap kiểm định khoảng tin cậy không đối xứng của tích a×b (không dùng Sobel test; không bắt buộc tổng hiệu ứng c phải có ý nghĩa trước theo Zhao et al., 2010). Trong PLS-SEM với Điều tiết: sử dụng phương pháp Hai giai đoạn (Two-Stage Approach - Becker et al., 2018) thay cho Product-Indicator cũ vì cho lực thống kê cao nhất và áp dụng được cho cả thang đo Formative.",
            en: "For Mediation: run 10,000 percentile bootstrap draws on indirect path a*b. For Moderation in PLS-SEM: use the Two-Stage Approach (Becker et al., 2018) rather than product-indicators, plot Simple Slopes (+/-1 SD) or Johnson-Neyman Floodlight regions, and mean-center only for intercept readability (not as a mythical 'cure' for multicollinearity!).",
            zh: "对于中介：采用 10,000 次百分位 Bootstrap 检验间接效应 a×b；对于 PLS-SEM 中的调节：优先采用统计功效最高的两阶段法（Two-Stage Approach, Becker 等, 2018），绘制简单斜率图或 JN 泛光灯图（注意：均值中心化仅便于解读截距与主效应，并不能真正消除实质共线性！）。",
          },
        ],
      },
    ],
    keyReferences: [
      "Baron, R. M., & Kenny, D. A. (1986). The moderator–mediator variable distinction in social psychological research. Journal of Personality and Social Psychology, 51(6), 1173–1182.",
      "Zhao, X., Lynch, J. G., & Chen, Q. (2010). Reconsidering Baron and Kenny: Myths and truths about mediation analysis. Journal of Consumer Research, 37(2), 197–206.",
      "Hayes, A. F. (2015). An index and test of linear moderated mediation. Multivariate Behavioral Research, 50(1), 1–22.",
    ],
    dictionarySlugs: [
      "mediating-variable",
      "moderating-variable",
      "index-of-moderated-mediation-hayes-2015",
    ],
    actionLabHref: "/thi-nghiem/phan-tich-tuong-tac",
    actionLabLabel: {
      vi: "Vẽ Đồ thị Điều tiết & Floodlight tại Lab",
      en: "Plot Interaction & Floodlight in Studio",
      zh: "前往交互实验室绘制简单斜率与泛光灯图",
    },
  },
  {
    id: "art-03",
    slug: "chon-cb-sem-hay-pls-sem",
    paradigm: "quantitative",
    level: "masters",
    readingTimeMin: 10,
    title: {
      vi: "Chọn CB-SEM hay PLS-SEM? Đồng thuận Phương pháp luận Hiện đại và 3 Ngộ nhận Cần Loại bỏ Ngay",
      en: "CB-SEM vs. PLS-SEM: Contemporary Methodological Consensus and Three Myths to Retire",
      zh: "究竟选 CB-SEM 还是 PLS-SEM？现代方法学共识与必须摒弃的三大误区",
    },
    abstractSummary: {
      vi: "Tổng hợp cuộc đối thoại học thuật giữa Rigdon, Sarstedt & Hair với Rönkkö: phân biệt bản chất Common Factor (CB-SEM) vs Composite (PLS-SEM) và xóa bỏ lý do sai lầm 'chọn PLS-SEM vì mẫu nhỏ và dữ liệu không chuẩn'.",
      en: "Synthesizes modern consensus (Rigdon, Sarstedt, Hair, Kline): distinguishes Common-Factor (CB-SEM) vs. Composite-Proxy (PLS-SEM) logic and retires the 'small-sample miracle' myth.",
      zh: "整合当代结构方程学界最新共识（Hair、Rigdon、Kline）：从共同因子（Common Factor）与复合代理变量（Composite）的本质差异出发，彻底纠正“样本小所以选 PLS-SEM”的常见误区。",
    },
    executiveTakeaways: [
      {
        vi: "KHÔNG BAO GIỜ viết trong bài báo rằng: 'Chúng tôi chọn PLS-SEM vì cỡ mẫu nhỏ (n = 60) không đủ chạy CB-SEM' — PLS-SEM vẫn đòi hỏi đủ lực thống kê theo phương pháp Inverse Square Root!",
        en: "NEVER justify PLS-SEM as a 'magic fix for underpowered tiny samples'—PLS-SEM requires rigorous a-priori power sizing via the Inverse Square Root method (Kock & Hadaya, 2018).",
        zh: "绝不可在论文中写“因为样本量太小跑不了 CB-SEM 所以改用 PLS-SEM”——PLS-SEM 同样必须满足逆平方根法计算的事前统计功效样本量要求！",
      },
      {
        vi: "Chọn CB-SEM khi kiểm định xác nhận chặt chẽ lý thuyết Common-Factor và cần chỉ số độ khớp tổng thể (CFI, RMSEA); chọn PLS-SEM khi mô hình phức tạp nhiều thang đo Formative/Composite và trọng tâm là giải thích – dự báo ngoài mẫu.",
        en: "Choose CB-SEM for strict confirmatory common-factor theory testing and global fit evaluation; choose PLS-SEM for composite/formative architectures and causal-predictive out-of-sample explanation.",
        zh: "严格检验成熟共同因子理论并评估全局拟合度时优先选 CB-SEM；模型包含形成型/复合构念、结构复杂且侧重因果预测（Causal-predictive）解释时优先选 PLS-SEM。",
      },
    ],
    sections: [
      {
        heading: {
          vi: "1. Bản chất Toán học: Common Factor (CB-SEM) vs Composite (PLS-SEM)",
          en: "1. Core Mathematical Distinction: Common Factors vs. Composites",
          zh: "1. 数理本质差异：共同因子模型（CB-SEM）与复合变量模型（PLS-SEM）",
        },
        paragraphs: [
          {
            vi: "CB-SEM (AMOS, lavaan, Mplus) ước lượng tham số sao cho ma trận hiệp phương sai lý thuyết khớp nhất với ma trận hiệp phương sai mẫu, chỉ sử dụng phần phương sai chung (Common variance) giữa các chỉ báo và tách riêng sai số đo lường. Trong khi đó, PLS-SEM tạo các tổ hợp tuyến tính có trọng số (Weighted composites) từ các chỉ báo để cực đại hóa phương sai giải thích của các biến phụ thuộc đích.",
            en: "CB-SEM (lavaan, Mplus, AMOS) reproduces the sample covariance matrix using only shared common variance across reflective indicators while isolating unique measurement error. PLS-SEM constructs weighted linear composites of indicators to maximize explained variance and predictive accuracy in downstream endogenous constructs.",
            zh: "CB-SEM（lavaan、Mplus、AMOS）通过拟合样本协方差矩阵，仅提取指标间的共享共同方差并剥离测量误差；PLS-SEM 则构建指标的加权线性复合代理变量，旨在最大化下游内生结果构念的解释方差与预测精度。",
          },
        ],
        calloutRule: {
          vi: "Nếu cần khắc phục nhược điểm thiên lệch hệ số của PLS truyền thống trên mô hình thuần Common Factor, có thể dùng thuật toán Consistent PLS (PLSc - Dijkstra & Henseler, 2015).",
          en: "When estimating pure common-factor reflective models inside a PLS workflow, consider Consistent PLS (PLSc; Dijkstra & Henseler, 2015) as a robustness check.",
          zh: "若在纯反映型共同因子模型中使用 PLS，可补充一致性偏最小二乘（PLSc，Dijkstra & Henseler, 2015）作为稳健性对照。",
        },
      },
      {
        heading: {
          vi: "2. Ba Lý do Ngụy biện Cần Xóa Khỏi Chương Phương pháp",
          en: "2. Three Outdated Justifications Reviewers Immediately Penalize",
          zh: "2. 审稿人一见即扣分的三大过时辩护理由",
        },
        paragraphs: [
          {
            vi: "Ngộ nhận 1: 'Quy tắc 10 lần (10-times rule) cho phép chạy PLS-SEM chỉ với 40 mẫu' -> Đã bị bác bỏ bởi Hair et al. (2022), hãy dùng G*Power hoặc công thức Inverse Square Root (ví dụ β_min = 0.20 cần ít nhất N ≥ 155). Ngộ nhận 2: 'PLS-SEM hoàn toàn không bị ảnh hưởng bởi phân phối lệch cực đoan' -> Dữ liệu quá lệch vẫn làm biến dạng sai số chuẩn Bootstrap. Ngộ nhận 3: 'PLS-SEM không dùng để kiểm định giả thuyết lý thuyết' -> Thực tế PLS-SEM là phương pháp nhân quả – dự báo (Causal-predictive) cầu nối giữa giải thích lý thuyết và dự báo thực tiễn.",
            en: "Myth 1: 'The 10-times rule justifies N = 40' (Retired—use Inverse Square Root sizing, e.g., N >= 155 for path 0.20 at 80% power). Myth 2: 'PLS-SEM is immune to extreme skewness' (Severe non-normality still distorts bootstrap SEs). Myth 3: 'PLS-SEM is purely exploratory and cannot test theory' (Modern PLS-SEM supports confirmatory causal-predictive testing via PLSpredict and CVPAT).",
            zh: "误区一：“10 倍法则支持 40 个样本跑模型”（已废止，检出 0.20 路径至少需 N >= 155）；误区二：“数据极端偏态对 PLS 毫无影响”（严重偏态仍会扭曲 Bootstrap 标准误）；误区三：“PLS 不能检验理论假设”（现代 PLS-SEM 定位为兼顾理论解释与样本外预测的因果—预测方法）。",
          },
        ],
      },
    ],
    keyReferences: [
      "Hair, J. F., Risher, J. J., Sarstedt, M., & Ringle, C. M. (2019). When to use and how to report the results of PLS-SEM. European Business Review, 31(1), 2–24.",
      "Rigdon, E. E., Sarstedt, M., & Ringle, C. M. (2017). On comparing results from CB-SEM and PLS-SEM: Five perspectives and five recommendations. Marketing ZFP, 39(3), 4–16.",
    ],
    dictionarySlugs: [
      "partial-least-squares-sem-pls-sem",
      "covariance-based-sem-cb-sem",
      "inverse-square-root-method-pls-sem",
    ],
    actionLabHref: "/phuong-phap-nghien-cuu/tinh-co-mau",
    actionLabLabel: {
      vi: "Tính Cỡ mẫu Inverse Square Root tại Lab",
      en: "Calculate PLS-SEM Sample Size in Power Lab",
      zh: "前往样本量实验室计算 PLS-SEM 逆平方根样本量",
    },
  },
  {
    id: "art-04",
    slug: "xu-ly-tinh-noi-sinh-endogeneity",
    paradigm: "causal",
    level: "phd",
    readingTimeMin: 11,
    title: {
      vi: "Tính nội sinh (Endogeneity) trong Nghiên cứu Quản trị & Kinh tế: 3 Nguồn gốc và Cây Quyết định Định danh",
      en: "Endogeneity in Economics & Management Research: Three Sources and an Identification Playbook",
      zh: "经管实证研究中的内生性（Endogeneity）治理：三大根源与因果识别决策路线",
    },
    abstractSummary: {
      vi: "Hướng dẫn chẩn đoán cụ thể nguồn gốc nội sinh (Omitted Variables, Simultaneity, Measurement Error / Selection) thay vì nói chung chung, và ghép đúng chiến lược khắc phục từ Fixed Effects, IV/2SLS, Heckman, DID đến RDD.",
      en: "Shows how to diagnose the exact structural source of endogeneity (omitted variables, reverse causality, selection, measurement error) and match each to the right econometric remedy.",
      zh: "指导研究者精准诊断内生性的具体结构来源（遗漏变量、双向互为因果、自选择偏误与测量误差），并匹配对应的因果识别工具箱。",
    },
    executiveTakeaways: [
      {
        vi: "Không có một 'thuốc tiên' chữa mọi loại nội sinh: Heckman Selection chỉ chữa thiên lệch cắt cụt mẫu (Incidental truncation), KHÔNG chữa được bỏ sót biến trong mẫu đầy đủ!",
        en: "Match the cure to the disease: Heckman two-step models address sample-selection truncation, NOT general omitted-variable bias in an uncensored sample (Wolfolds & Siegel, 2019).",
        zh: "内生性治理必须对症下药：Heckman 两步法仅适用于结果变量因样本截断不可观测的选择偏误，绝不能乱用于普通全样本的遗漏变量问题（Wolfolds & Siegel, 2019）！",
      },
      {
        vi: "Mọi bài báo dùng dữ liệu lưu trữ/quan sát gửi tạp chí Q1 bắt buộc có một tiểu mục riêng mang tên 'Identification Strategy / Addressing Endogeneity'.",
        en: "Every observational Q1 submission needs a dedicated 'Identification Strategy & Endogeneity' subsection diagnosing threats and triangulating remedies.",
        zh: "任何基于二手档案或观察性数据冲击 Q1 顶刊的稿件，都必须单列“因果识别策略与内生性处理”专节。",
      },
    ],
    sections: [
      {
        heading: {
          vi: "1. Chẩn đoán đúng bệnh trước khi kê đơn kinh tế lượng",
          en: "1. Diagnose the Exact Endogeneity Mechanism First",
          zh: "1. 先精准诊断内生性病灶，再开具计量处方",
        },
        paragraphs: [
          {
            vi: "Theo Hill et al. (2021, Journal of Management), nhiều tác giả chạy System GMM hoặc Heckman một cách mù quáng chỉ để 'chiều lòng Reviewer'. Hãy chỉ rõ nguồn gây Cov(X, u) ≠ 0: (a) Nếu do năng lực quản trị không quan sát được của doanh nghiệp cố định theo thời gian -> Dùng Firm Fixed Effects; (b) Nếu do quyết định chiến lược X là lựa chọn tự nguyện nhưng Y vẫn quan sát được cho cả hai nhóm -> Dùng IV / 2SLS, DID hoặc Matching kết hợp Rosenbaum/Oster bounds (KHÔNG dùng Heckman Mills Ratio không có Exclusion variable!); (c) Nếu Y chỉ quan sát được ở nhóm đã tham gia (ví dụ: mức lương chỉ thấy ở người đi làm, giá trị M&A chỉ thấy ở thương vụ đã ký) -> Dùng Heckman Selection có biến loại trừ hợp lệ ở bước 1.",
            en: "Following Hill et al. (2021, JoM), match remedies to exact threats: (a) Time-invariant unobserved firm heterogeneity -> Firm Fixed Effects; (b) Endogenous treatment choice where outcome Y is observed for both groups -> Exogenous shock DID, valid 2SLS IV, or Oster (2019) coefficient-stability bounds; (c) Incidental sample truncation where Y is missing for non-selectors -> Heckman selection with a defensible first-stage exclusion restriction.",
            zh: "参照 Hill 等（2021, JoM）的权威梳理：（a）不随时间变化的个体不可观测异质性 -> 个体固定效应；（b）策略自选择但两组结果变量 Y 均可观测 -> 外生冲击 DID、有效工具变量 2SLS 或 Oster（2019）系数稳定性边界；（c）仅在入选子样本中才能观测到 Y（偶发截断）-> 具备一阶段排他性变量的 Heckman 样本选择模型。",
          },
        ],
        calloutRule: {
          vi: "Kiểm tra độ nhạy Oster (2019 - chỉ số δ) hoặc Cinelli & Hazlett (2020 - Robustness Value) để chứng minh: biến bỏ sót phải mạnh gấp bao nhiêu lần các biến kiểm soát hiện có mới lật đổ được kết luận của bạn!",
          en: "Report Oster (2019) delta or Cinelli & Hazlett (2020) sensitivity bounds to quantify how strong an unobserved confounder would need to be to overturn your finding.",
          zh: "补充报告 Oster（2019）δ 统计量或 Cinelli & Hazlett（2020）稳健性边界，定量展示遗漏混杂需强到何种程度才会推翻本文核心结论。",
        },
      },
    ],
    keyReferences: [
      "Hill, A. D., Johnson, S. G., Greco, L. M., O'Boyle, E. H., & Walter, S. L. (2021). Endogeneity: A review and agenda for the methodology-practice divide affecting micro and macro research. Journal of Management, 47(1), 105–143.",
      "Oster, E. (2019). Unobservable selection and coefficient stability: Theory and evidence. Journal of Business & Economic Statistics, 37(2), 187–204.",
    ],
    dictionarySlugs: [
      "endogeneity",
      "two-stage-least-squares",
      "difference-in-differences",
    ],
    actionLabHref: "/phuong-phap-nghien-cuu/so-do-dag",
    actionLabLabel: {
      vi: "Vẽ Sơ đồ Định danh Nhân quả tại Lab DAG",
      en: "Map Causal Identification in DAG Lab",
      zh: "前往因果 DAG 实验室绘制识别路径",
    },
  },
  {
    id: "art-05",
    slug: "kiem-soat-common-method-bias-toan-dien",
    paradigm: "quantitative",
    level: "masters",
    readingTimeMin: 8,
    title: {
      vi: "Cẩm nang Kiểm soát Common Method Bias (CMB) từ Thiết kế Bảng hỏi đến Kiểm định Marker Variable",
      en: "Complete Playbook for Controlling Common Method Bias: From Survey Architecture to Marker Variables",
      zh: "共同方法偏差（CMB）全流程治理指南：从问卷架构隔离到标记变量检验",
    },
    abstractSummary: {
      vi: "Tổng hợp khuyến nghị mới nhất của Podsakoff et al. (2024, Annual Review of Organizational Psychology): danh sách 6 thủ thuật thiết kế tiền thu thập và 3 phép kiểm định thống kê thay thế Harman's Test.",
      en: "Distills Podsakoff et al.'s (2024) updated CMB recommendations into six ex-ante survey design safeguards and three ex-post statistical diagnostics.",
      zh: "提炼 Podsakoff 等（2024）最新权威综述精髓：六项问卷发放前程序隔离设计与三项替代 Harman 检验的事后统计诊断。",
    },
    executiveTakeaways: [
      {
        vi: "Phòng bệnh luôn rẻ và thuyết phục hơn chữa bệnh: Chỉ cần cài sẵn 3 câu Marker Variable (ví dụ: Thái độ với màu xanh dương) vào bảng hỏi trước khi phát phiếu sẽ cứu bạn ở vòng phản biện!",
        en: "Embedding a 3-item theoretically unrelated Marker Variable (e.g., Attitude Toward the Color Blue; Simmering et al., 2015) costs 30 seconds of survey time and saves manuscripts in peer review.",
        zh: "在发放问卷前预先嵌入 3 道理论上完全无关的标记变量题（如“对蓝色的偏好态度”，Simmering 等, 2015），仅耗时 30 秒，却能在审稿返修时成为救命铁证！",
      },
    ],
    sections: [
      {
        heading: {
          vi: "1. Sáu Thủ thuật Thiết kế Bảng hỏi Giảm Nhiễu Ngay Từ Gốc",
          en: "1. Six Ex-Ante Procedural Design Remedies",
          zh: "1. 六项从源头阻断同源偏差的问卷设计策略",
        },
        paragraphs: [
          {
            vi: "1) Tách nguồn dữ liệu (Multi-source): Ghép cặp Nhân viên – Cấp trên, Khách hàng – Dữ liệu giao dịch CRM thực tế. 2) Tách thời gian (Time-lagged): Đợt 1 đo X và biến kiểm soát; sau 2–4 tuần gửi Đợt 2 đo M và Y qua mã ghép ẩn danh. 3) Tách biệt tâm lý: Chèn đoạn chuyển tiếp và câu chuyện dẫn dắt khác nhau giữa các khối biến. 4) Đa dạng hóa thang đo: Kết hợp Likert 5 mức, Likert 7 mức, thang đối cực ngữ nghĩa (Semantic differential) để phá thói quen tích thẳng một cột. 5) Đảm bảo ẩn danh tuyệt đối và khẳng định 'không có câu trả lời đúng hay sai'. 6) Viết câu hỏi cụ thể, tránh câu ghép hai ý (Double-barreled items).",
            en: "1) Source separation (dyadic or archival outcome Y); 2) Temporal separation (2-3 time-lagged waves matched via anonymous codes); 3) Psychological separation between predictor and criterion blocks; 4) Scale-format variation (mixing 5-point, 7-point, and semantic-differential anchors to break straightlining); 5) Explicit anonymity assurances reducing social desirability; and 6) Eliminating ambiguous or double-barreled item wording.",
            zh: "（1）信息源分离（上下级配对或匹配客观业务指标 Y）；（2）时间隔离（采用匿名编码匹配开展 2–3 波次时滞调查）；（3）心理隔离； （4）量表锚点多样化（混用 5 点、7 点与语义差异量表打破直线勾选惯性）；（5）明确保密承诺降低社会期许效应；（6）消除含糊与双重含义题项。",
          },
        ],
        calloutRule: {
          vi: "Bộ đôi kiểm định hậu khảo sát khuyên dùng: Kock (2015) Full Collinearity VIF (< 3.3 cho PLS-SEM) + CFA / Chin Measured Latent Marker Variable (so sánh ΔR² < 1–2% và hệ số β không đổi ý nghĩa).",
          en: "Recommended Ex-Post Pair: Kock's (2015) Full Collinearity VIF (< 3.3) + Measured Latent Marker Variable comparison showing path coefficients remain invariant.",
          zh: "推荐事后统计检验双保险：Kock（2015）全共线性 VIF（< 3.3）+ 测量潜标记变量模型对比（证明纳入标记变量后核心路径显著性与 R² 几乎不变）。",
        },
      },
    ],
    keyReferences: [
      "Podsakoff, P. M., Podsakoff, N. P., Williams, L. J., Huang, C., & Yang, J. (2024). Common method bias: It's bad, it's complex, it's widespread, and it's not easy to fix. Annual Review of Organizational Psychology and Organizational Behavior, 11, 17–61.",
      "Kock, N. (2015). Common method bias in PLS-SEM: A full collinearity assessment approach. International Journal of e-Collaboration, 11(4), 1–10.",
    ],
    dictionarySlugs: [
      "common-method-bias",
      "acquiescence-bias-straightlining",
      "attention-check-instructed-response-item",
    ],
    actionLabHref: "/phuong-phap-nghien-cuu/kiem-toan-csv",
    actionLabLabel: {
      vi: "Quét Straightlining & VIF tại Lab Kiểm toán CSV",
      en: "Scan Straightlining & VIF in CSV Lab",
      zh: "前往 CSV 实验室扫描直线作答与共线性",
    },
  },
  {
    id: "art-06",
    slug: "ba-truong-phai-dinh-tinh-q1-gioia-eisenhardt-braun-clarke",
    paradigm: "qualitative",
    level: "phd",
    readingTimeMin: 9,
    title: {
      vi: "Ba Khuôn mẫu Nghiên cứu Định tính Chuẩn Tạp chí Q1: Khi nào chọn Gioia, Eisenhardt hay Braun & Clarke?",
      en: "Three Qualitative Templates in Top Journals: Choosing Among Gioia, Eisenhardt, and Braun & Clarke",
      zh: "国际顶刊三大主流质性研究范式：何时选择 Gioia、Eisenhardt 或 Braun & Clarke？",
    },
    abstractSummary: {
      vi: "Phân tích so sánh dựa trên Gehman et al. (2018) và Langley & Abdallah (2011) giúp nghiên cứu sinh không trộn lẫn triết lý Kiến tạo xã hội (Gioia) với Thực chứng đa tình huống (Eisenhardt) hay Chủ đề phản tư (Reflexive TA).",
      en: "Draws on Gehman et al. (2018) and Langley & Abdallah (2011) to contrast social-constructionist Gioia studies, positivist Eisenhardt multi-case designs, and Reflexive Thematic Analysis.",
      zh: "基于 Gehman 等（2018）巅峰对话文章，系统对比社会建构取向的 Gioia 方法、实证复制取向的 Eisenhardt 多案例设计以及反思性主题分析，杜绝范式混搭。",
    },
    executiveTakeaways: [
      {
        vi: "Chọn Eisenhardt (1989) khi muốn so sánh 4–10 tổ chức đối cực để rút ra các mệnh đề nhân quả có thể kiểm định (Testable propositions); chọn Gioia (2013) khi đào sâu quá trình kiến tạo ý nghĩa / bản sắc bên trong 1 bối cảnh giàu chiều sâu.",
        en: "Choose Eisenhardt (1989) to compare 4–10 polar organizations and derive testable variance propositions; choose Gioia (2013) to unpack deep sensemaking and process evolution inside an immersive setting.",
        zh: "比较 4–10 个极化组织提炼可检验变量命题时选 Eisenhardt（1989）；深挖特定场域内成员意义建构与动态演进过程时选 Gioia（2013）。",
      },
    ],
    sections: [
      {
        heading: {
          vi: "1. Bảng Đối chiếu Nhanh Ba Trường phái Định tính Hàng đầu",
          en: "1. Side-by-Side Epistemological & Analytical Comparison",
          zh: "1. 三大质性流派的认识论与分析产出对照",
        },
        paragraphs: [
          {
            vi: "• Khuôn mẫu Eisenhardt (Positivist Multi-Case): Nền tảng Thực chứng / Hiện thực phê phán -> Chọn 4–10 tình huống có kết quả cao/thấp đối lập -> Lập bảng so sánh chéo giữa các ca (Cross-case tables) -> Đầu ra là Mô hình Khung biến số và các Mệnh đề P1, P2 sẵn sàng cho nghiên cứu định lượng tiếp nối.",
            en: "• The Eisenhardt Template (Comparative Positivist Multi-Case): Samples 4–10 polar cases -> Conducts within-case histories and cross-case tabular comparisons -> Outputs measurable constructs and formal testable propositions (P1, P2...).",
            zh: "• Eisenhardt 多案例范式（实证比较取向）：选取 4–10 个极化成败案例 -> 开展跨案例对比矩阵分析 -> 产出清晰构念定义与可供后续定量检验的正式理论命题（P1, P2...）。",
          },
          {
            vi: "• Khuôn mẫu Gioia (Interpretive Inductive): Nền tảng Giải thích / Kiến tạo xã hội -> Bám sát cách người trong cuộc hiểu thế giới -> Dựng Data Structure 3 tầng (1st-order -> 2nd-order -> Aggregate) -> Đầu ra là Mô hình Quá trình Động (Dynamic Grounded Theory Process Model).",
            en: "• The Gioia Template (Interpretivist Sensemaking): Immerses in informants' lived meanings -> Builds 3-tier Data Structure -> Translates static dimensions into a dynamic arrow-driven Grounded Theory Process Model.",
            zh: "• Gioia 归纳范式（阐释与意义建构取向）：深入受访者主观经验世界 -> 构建三层数据结构 -> 转化为揭示概念间动态互构演化的扎根过程模型。",
          },
          {
            vi: "• Khuôn mẫu Braun & Clarke (Reflexive Thematic Analysis): Linh hoạt với nhiều lý thuyết nền -> 6 giai đoạn mã hóa và gom trục ý nghĩa chia sẻ (Shared-meaning themes) -> Đề cao vị thế phản tư của người nghiên cứu, phù hợp cho tâm lý học, y tế, giáo dục và tiêu dùng văn hóa.",
            en: "• Braun & Clarke's Reflexive TA: Flexible theoretical grounding -> Six recursive phases organizing shared-meaning themes -> Foregrounds researcher reflexivity without forcing positivist intercoder kappa.",
            zh: "• Braun & Clarke 反思性主题分析：兼容多元理论视角 -> 经由六阶段递归提炼共享核心意义的深层主题 -> 强调研究者反思位置，广泛应用于消费文化、心理、教育与健康研究。",
          },
        ],
      },
    ],
    keyReferences: [
      "Gehman, J., Glaser, V. L., Eisenhardt, K. M., Gioia, D., Langley, A., & Corley, K. G. (2018). Finding theory–method fit: A comparison of three qualitative approaches to theory building. Journal of Management Inquiry, 27(3), 284–300.",
    ],
    dictionarySlugs: [
      "gioia-methodology",
      "case-study",
      "reflexive-thematic-analysis-braun-clarke-2019",
    ],
    actionLabHref: "/phuong-phap-nghien-cuu/so-sanh",
    actionLabLabel: {
      vi: "Đối chiếu Radar Định tính tại Lab So sánh",
      en: "Compare Qualitative Methods on 6-Axis Radar",
      zh: "前往多方法对比实验室查看六维雷达对照",
    },
  },
  {
    id: "art-07",
    slug: "nghe-thuat-tra-loi-phan-bien-response-to-reviewers",
    paradigm: "publishing",
    level: "q1-scholar",
    readingTimeMin: 9,
    title: {
      vi: "Nghệ thuật Viết Tài liệu Phản hồi Phản biện (Response to Reviewers — R&R): Hóa giải Bình luận Khó của Reviewer 2",
      en: "The Craft of Response to Reviewers (R&R): Turning Harsh Reviewer-2 Critiques into Acceptance",
      zh: "审稿意见回复信（Response to Reviewers）写作艺术：如何化解 2 号审稿人的尖锐质询",
    },
    abstractSummary: {
      vi: "Cấu trúc chuẩn 4 phần của một bức thư R&R chuyên nghiệp, cách xử lý khi hai Reviewer yêu cầu trái ngược nhau và 5 mẫu câu tiếng Anh học thuật ngoại giao khi bạn không thể thu thập thêm dữ liệu mới.",
      en: "Provides a battle-tested R&R architecture, diplomatic templates for conflicting Reviewer 1 vs. Reviewer 2 demands, and strategies when collecting fresh data is impossible.",
      zh: "提供久经顶刊实战检验的 R&R 标准四段式结构、当两位审稿人意见完全相左时的破局策略，以及无法补采新数据时的外交级学术应答范式。",
    },
    executiveTakeaways: [
      {
        vi: "Nguyên tắc 'Tài liệu R&R tự thân hoàn chỉnh (Self-contained)': Reviewer phải hiểu trọn vẹn bạn đã sửa gì, kết quả bảng mới ra sao NGAY TRONG FILE R&R mà không cần lật mở bản thảo chính đi tìm!",
        en: "Make the R&R 100% self-contained: paste revised paragraphs and new robustness tables directly inside the response letter with exact page/line numbers so exhausted reviewers needn't hunt.",
        zh: "恪守“回复信高度自包含”原则：将修改后的正文段落与新增稳健性表格直接内嵌粘贴在回复信中并注明精确页码行号，绝不让审稿人费力去原稿中大海捞针！",
      },
    ],
    sections: [
      {
        heading: {
          vi: "1. Giải quyết Xung đột Khi Reviewer 1 và Reviewer 2 Yêu cầu Ngược nhau",
          en: "1. Navigating Contradictory Demands Between Reviewer 1 and Reviewer 2",
          zh: "1. 当 1 号审稿人与 2 号审稿人提出截然相反的要求时如何破局？",
        },
        paragraphs: [
          {
            vi: "Ví dụ: Reviewer 1 yêu cầu cắt ngắn phần Lý thuyết đi 2 trang cho gọn, trong khi Reviewer 2 lại yêu cầu mở rộng thảo luận thêm lý thuyết phụ! Đừng hoảng loạn và đừng đổ lỗi cho người kia. Chiến thuật chuẩn: Thực hiện sự tinh gọn cấu trúc các đoạn cũ (đáp ứng R1) để dành không gian tích hợp súc tích nhánh lý thuyết mới (đáp ứng R2) kèm Phụ lục trực tuyến (Online Supplement), đồng thời thông báo minh bạch sự cân bằng này trong thư gửi Associate Editor!",
            en: "Suppose R1 asks to trim theory by 2 pages while R2 asks to expand an alternative theoretical lens. Streamline verbose legacy paragraphs (honoring R1) to create room for a crisp 2-paragraph synthesis of the rival lens plus an Online Appendix (honoring R2), and highlight this balanced resolution in your opening overview table to the Associate Editor.",
            zh: "例如 R1 要求精简理论篇幅，R2 却要求扩充竞争理论讨论。最佳策略是：大幅凝练原有冗余叙述腾出空间（回应 R1），用精炼的两段正文加在线附录扎实融入新视角（回应 R2），并在致副主编的开篇汇总表中清晰说明这一平衡方案。",
          },
        ],
        calloutRule: {
          vi: "Quy tắc 48 Giờ: Khi vừa mở thư Major Revision có lời lẽ gay gắt, hãy đóng máy nghỉ 48 giờ cho nguội cảm xúc trước khi lập bảng phân tách Excel từng câu hỏi của Reviewer!",
          en: "The 48-Hour Rule: Read a stinging Major Revision letter once, close it for 48 hours to let defensiveness fade, then atomize every sentence into a numbered action spreadsheet.",
          zh: "48 小时冷静铁律：初读措辞严厉的大修意见后先合上文档冷静两天，待防御情绪退去后再将每句话拆解进 Excel 行动矩阵逐条攻克。",
        },
      },
    ],
    keyReferences: [
      "Shaw, J. D. (2012). Responding to reviewers. Academy of Management Journal, 55(6), 1261–1263.",
      "track-record editorial guidance across AMJ, JMR, MISQ, and Strategic Management Journal.",
    ],
    dictionarySlugs: [
      "rebuttal-response-to-reviewers",
      "desk-rejection-desk-reject",
      "manuscript-pre-submission-audit",
    ],
    actionLabHref: "/phuong-phap-nghien-cuu/soan-phuong-phap",
    actionLabLabel: {
      vi: "Mở Studio Phản biện R2 & Xuất Ma trận R&R",
      en: "Launch R2 Rebuttal Matrix Studio",
      zh: "打开 R2 审稿答辩工作室生成回复矩阵",
    },
  },
  {
    id: "art-08",
    slug: "chuan-bao-cao-thong-ke-apa7-jars-quant",
    paradigm: "publishing",
    level: "undergrad",
    readingTimeMin: 7,
    title: {
      vi: "Chuẩn Báo cáo Thống kê APA 7th & JARS-Quant: 7 Quy tắc Vàng Giúp Bản thảo Không Mắc Lỗi Kỹ thuật",
      en: "APA 7th & JARS-Quant Statistical Reporting: Seven Golden Rules for Zero Technical Flaws",
      zh: "APA 第 7 版与 JARS-Quant 统计报告规范：确保手稿零技术硬伤的七条黄金准则",
    },
    abstractSummary: {
      vi: "Bảng tra cứu nhanh cách viết chữ số thập phân, số 0 đứng trước dấu chấm, độ lớn hiệu ứng, khoảng tin cậy 95% CI và cách loại bỏ lỗi Statcheck trước khi bấm nút Submit.",
      en: "Quick-reference guide to leading zeros, decimal precision, exact p-values, effect sizes, 95% confidence intervals, and Statcheck verification.",
      zh: "速查掌握前导零规则、小数保留位数、精确 p 值、效应量与 95% 置信区间标准写法，彻底杜绝投稿技术退回。",
    },
    executiveTakeaways: [
      {
        vi: "Quy tắc Số 0 đứng trước dấu chấm (Leading Zero Rule): Các đại lượng có thể vượt quá 1 (như t, F, χ², d, M, SD, β không chuẩn hóa) PHẢI viết 0.xx; các đại lượng bị chặn trong [-1, 1] (như p, r, R², α, η²) KHÔNG viết số 0 đứng đầu (viết p = .014, r = .42)!",
        en: "APA 7th Leading-Zero Rule: Use a leading zero (0.xx) for quantities that CAN exceed 1 (M, SD, t, F, d); omit the leading zero (.xx) for quantities bounded within [-1, 1] or [0, 1] (p = .014, r = .42, R² = .31).",
        zh: "APA 7th 前导零铁律：凡绝对值可能超过 1 的统计量（如均值 M、SD、t、F、Cohen's d）必须保留小数点前的 0（写 0.45）；凡理论上被限制在 [-1, 1] 内的统计量（如 p、相关系数 r、信度 α）省略前导零（写 p = .014, r = .42）！",
      },
    ],
    sections: [
      {
        heading: {
          vi: "1. Danh sách Kiểm tra Nhanh Trước Khi Xuất File PDF Nộp Tạp chí",
          en: "1. Pre-Upload Statistical Formatting Checklist",
          zh: "1. 导出投稿 PDF 前的统计书写必查清单",
        },
        paragraphs: [
          {
            vi: "• Tuyệt đối không viết 'p = .000' hoặc 'p = 0.00' (sửa toàn bộ thành 'p < .001'). • Viết nghiêng các ký hiệu chữ cái Latinh thống kê (t, F, p, r, d, M, SD, N, n), nhưng KHÔNG viết nghiêng chữ cái Hy Lạp (α, β, χ², η², ω). • Báo cáo p-value chính xác đến 3 chữ số thập phân (ví dụ p = .038, p = .214) thay vì chỉ ghi 'p < .05' hay 'p = ns'. • Mọi kết luận chính đều phải đi kèm Độ lớn hiệu ứng (Effect size) và 95% CI để phân biệt giữa 'ý nghĩa thống kê nhờ mẫu cực lớn' với 'ý nghĩa thực tiễn đáng kể'.",
            en: "• Replace every 'p = .000' with 'p < .001'. • Italicize Latin statistical letters (t, F, p, r, d, M, SD, N, n) while keeping Greek symbols upright (alpha, beta, chi-square, eta-square). • Report exact p-values to two or three decimals (p = .038, p = .214) rather than 'p = ns'. • Pair every focal test with an effect size and 95% CI to distinguish practical magnitude from large-N triviality.",
            zh: "• 将所有“p = .000”统一规范为“p < .001”；• 拉丁字母统计符号（t, F, p, r, d, M, SD, N, n）须设为斜体，希腊字母（α, β, χ², η²）保持正体；• 无论显著与否均报告精确 p 值（如 p = .038, p = .214），勿仅写“ns”；• 全面配套效应量与 95% 置信区间，区分统计显著性与实际管理经济意义。",
          },
        ],
      },
    ],
    keyReferences: [
      "Appelbaum, M., et al. (2018). Journal article reporting standards for quantitative research in psychology (JARS-Quant). American Psychologist, 73(1), 3–25.",
      "American Psychological Association. (2020). Publication manual of the American Psychological Association (7th ed.).",
    ],
    dictionarySlugs: [
      "jars-quant-reporting-standards",
      "statcheck-statistical-consistency",
      "effect-size",
    ],
    actionLabHref: "/ai-nghien-cuu/cam-nang",
    actionLabLabel: {
      vi: "Quét Lỗi Statcheck Tự động tại Trạm Kiểm toán",
      en: "Run Automated Statcheck in Audit Suite",
      zh: "前往审计工作台自动扫描 Statcheck 一致性",
    },
  },
];

export type Q1AnatomyGenreId =
  | "quant-sem"
  | "causal-econ"
  | "qual-gioia"
  | "slr-prisma";

export interface Q1AnatomyBlock {
  sectionCode: string;
  sectionTitle: TriText;
  wordBudget: string;
  coreMission: TriText;
  sampleProseEn: string;
  sampleNote: TriText;
  reviewerXrayNotes: TriText[];
  deskRejectRedFlag: TriText;
  dictionarySlugs: string[];
}

export interface Q1PaperAnatomyTrack {
  id: Q1AnatomyGenreId;
  label: TriText;
  targetOutlets: string;
  totalWordRange: string;
  blocks: Q1AnatomyBlock[];
}

export const Q1_PAPER_ANATOMY_TRACKS: Q1PaperAnatomyTrack[] = [
  {
    id: "quant-sem",
    label: {
      vi: "Bài Định lượng Khảo sát Đa đợt & SEM (CB-SEM / PLS-SEM)",
      en: "Multi-Wave Survey & SEM Empirical Paper (JAMS / JBR / IJHM)",
      zh: "多波次调查与结构方程（SEM）实证顶刊范式",
    },
    targetOutlets: "JAMS · Journal of Business Research · Information & Management · IJHM",
    totalWordRange: "8,500 – 10,500 words",
    blocks: [
      {
        sectionCode: "01 · ABSTRACT",
        sectionTitle: {
          vi: "Tóm tắt Cấu trúc 5 Câu (200–250 từ)",
          en: "5-Sentence Structured Abstract (200-250 words)",
          zh: "五句式高密度结构化摘要（200–250 词）",
        },
        wordBudget: "200–250 words (~2.5%)",
        coreMission: {
          vi: "Gói gọn trọn vẹn: (1) Bối cảnh & Nghịch lý lý thuyết, (2) Khung lý thuyết nền, (3) Thiết kế dữ liệu đa nguồn/đa đợt + cỡ mẫu N, (4) Kết quả đường dẫn chính & điều kiện biên, (5) Đóng góp lý thuyết cốt lõi.",
          en: "Pack five elements cleanly: (1) Theoretical puzzle, (2) Guiding lens, (3) Multi-wave/dyadic sample N & estimator, (4) Key mediated/moderated findings, and (5) Theoretical takeaway.",
          zh: "五句话精准浓缩：（1）理论悖论切入；（2）核心理论视角；（3）多波次/配对样本量 N 与估计方法；（4）关键中介与调节发现；（5）核心理论增量。",
        },
        sampleProseEn:
          "\"Drawing on Cognitive Appraisal Theory, we resolve conflicting findings on generative-AI copilots by proposing dual cognitive-load versus autonomy-threat pathways. Using three-wave, time-lagged dyadic data from 342 employee-supervisor pairs analyzed via PLS-SEM and PLSpredict, we show...\"",
        sampleNote: {
          vi: "Chú ý cách câu thứ 2 nêu ngay Tên lý thuyết + Thiết kế 3 đợt ghép cặp (3-wave dyadic N = 342) — dập tắt ngay nghi ngờ CMB của Editor từ giây thứ 10!",
          en: "Notice how sentence 2 immediately signals Theory + 3-wave dyadic N = 342 + PLSpredict—neutralizing CMB desk-rejection within 10 seconds!",
          zh: "注意第二句在 10 秒内同时亮出“理论透镜 + 三波次上下级配对 N = 342 + PLSpredict”，瞬间消除主编对同源偏差的顾虑！",
        },
        reviewerXrayNotes: [
          {
            vi: "Tránh dành 120 từ đầu tiên của Abstract chỉ để giới thiệu chung chung không có thông tin mới",
            en: "Never waste the first half of your abstract on generic textbook background statements",
            zh: "切忌把摘要前一半宝贵字数浪费在众所周知的行业背景空话上",
          },
          {
            vi: "Luôn ghi rõ cỡ mẫu phân tích cuối cùng (N = ...) và đặc tính nguồn dữ liệu ngay trong Abstract",
            en: "Always state exact analytic N and multi-wave/multi-source design features directly in the abstract",
            zh: "务必在摘要中直接写明最终有效样本量 N 与多源/时滞设计亮点",
          },
        ],
        deskRejectRedFlag: {
          vi: "Abstract không nhắc đến bất kỳ Lý thuyết nền nào và thú nhận khảo sát thuận tiện sinh viên cho bài toán chiến lược B2B.",
          en: "Atheoretical abstract admitting convenience undergraduate sampling for a B2B executive decision model.",
          zh: "摘要毫无理论锚点，且用普通在校生便利抽样去检验企业高管 B2B 战略决策问题。",
        },
        dictionarySlugs: ["imrad-structure", "common-method-bias"],
      },
      {
        sectionCode: "02 · INTRODUCTION",
        sectionTitle: {
          vi: "Mở bài 5 Đoạn (Hook – Tension – Gap – Design – 3 Contributions)",
          en: "5-Move Introduction & Explicit Contributions",
          zh: "五步递进引言与三点明确理论贡献",
        },
        wordBudget: "1,000–1,300 words (~13%)",
        coreMission: {
          vi: "Đưa người đọc vào thẳng cuộc tranh luận học thuật đang nóng trên tạp chí mục tiêu, chỉ ra lỗ hổng cơ chế/điều kiện biên và chốt bằng 3 đóng góp đánh số rõ ràng cho 3 dòng tài liệu cụ thể.",
          en: "Enter an active scholarly conversation, pinpoint an unresolved mechanism/boundary tension, and close with 3 numbered theoretical contributions naming exact literature streams.",
          zh: "切入目标期刊近期核心对话，锁定未解机制张力，并在引言结尾分段标明对特定文献流的三项具体理论贡献。",
        },
        sampleProseEn:
          "\"Prior literature implicitly assumes algorithmic transparency monotonically builds trust (Author, 2023). Yet emerging field evidence reveals transparency overload can erode reliance... Our study advances the human-AI collaboration literature in three ways. First, we challenge the monotonicity assumption by...\"",
        sampleNote: {
          vi: "Cụm từ 'implicitly assumes... Yet...' tạo ra lực căng lý thuyết (Problematization) cực mạnh thay vì viết 'chưa có ai nghiên cứu'.",
          en: "The pivot 'implicitly assumes... Yet...' constructs compelling problematization tension rather than passive gap-spotting.",
          zh: "“既有文献隐含假定……然而最新证据却表明……”这一转折句式精准制造出高级理论张力。",
        },
        reviewerXrayNotes: [
          {
            vi: "Mỗi đoạn đóng góp cuối Introduction phải gọi tên rõ tác giả/dòng tài liệu nào đang được mở rộng hoặc điều chỉnh",
            en: "Each contribution paragraph must cite the exact prior scholars whose work you extend, qualify, or reconcile",
            zh: "结尾每一条理论贡献都应点名对话并拓展该细分领域的代表性前人文献",
          },
        ],
        deskRejectRedFlag: {
          vi: "Lẫn lộn 'Ý nghĩa thực tiễn cho doanh nghiệp' vào chỗ của 'Đóng góp lý thuyết' ở cuối mục Introduction.",
          en: "Listing practical managerial tips where reviewers expect theoretical contributions at the end of the Introduction.",
          zh: "在引言末尾本该阐明“理论机制增量”的位置，误写成给企业经理人的工作建议。",
        },
        dictionarySlugs: ["research-gap", "desk-rejection-desk-reject"],
      },
      {
        sectionCode: "03 · THEORY & HYPOTHESES",
        sectionTitle: {
          vi: "Khung Lý thuyết, Lập luận Giả thuyết & Sơ đồ Mô hình Khái niệm",
          en: "Theoretical Lens, Hypothesis Logic & Conceptual Diagram",
          zh: "理论透镜推演、假设论证与概念模型图",
        },
        wordBudget: "2,200–2,600 words (~25%)",
        coreMission: {
          vi: "Giải thích cơ chế tâm lý/tổ chức đứng sau TỪNG mũi tên giả thuyết (không chỉ liệt kê các bài trước đã tìm thấy gì) và vẽ Hình 1 thể hiện rõ chiều dấu (+/-) cùng cấp độ phân tích.",
          en: "Explain the causal mechanism ('why') behind every single arrow—never rely solely on 'prior studies found similar correlations'—and display Figure 1 cleanly.",
          zh: "为每一条假设路径阐明底层心理或组织传导机制（绝不只堆砌“前人研究也发现了正相关”），并配齐标明正负号的图 1 概念模型。",
        },
        sampleProseEn:
          "\"Under Conservation of Resources (COR) theory, mandatory real-time monitoring threatens employees' perceived autonomy reservoir, triggering defensive cognitive withdrawal that depletes creative engagement. Formally: H1: Algorithmic surveillance intensity negatively relates to...\"",
        sampleNote: {
          vi: "Lập luận đi thẳng từ tiên đề của Lý thuyết Bảo toàn Nguồn lực (COR) -> Phản ứng nhận thức -> Hành vi đầu ra -> Phát biểu H1 gọn gàng.",
          en: "Traces a deductive chain from COR theoretical axiom -> psychological process -> behavioral outcome -> crisp formal H1.",
          zh: "严格遵循“COR 理论公理 -> 心理资源威胁机制 -> 行为后果 -> 正式假设陈述”的演绎链条。",
        },
        reviewerXrayNotes: [
          {
            vi: "Giả thuyết Trung gian phải biện luận trọn vẹn chuỗi X -> M -> Y chứ không phải chỉ cộng phép tính H1 + H2",
            en: "Justify mediation hypotheses as an integrated causal chain explaining why X transmits to Y specifically via M",
            zh: "中介假设必须作为一个连贯的因果传导整体加以论证，而不能仅把 X->M 与 M->Y 简单相加",
          },
        ],
        deskRejectRedFlag: {
          vi: "Phát biểu giả thuyết mơ hồ không có chiều hướng ('X có ảnh hưởng đến Y') hoặc đặt giả thuyết cho cả biến kiểm soát quen thuộc.",
          en: "Non-directional vague hypotheses ('X affects Y') or wasting hypotheses on trivial textbook baseline paths.",
          zh: "假设表述模糊无方向（仅写“X 对 Y 有影响”），或将毫无悬念的常识控制路径列为核心假设。",
        },
        dictionarySlugs: ["conceptual-framework-vs-theoretical-framework", "mediating-variable"],
      },
      {
        sectionCode: "04 · METHODOLOGY",
        sectionTitle: {
          vi: "Chọn mẫu, Quy trình Thu thập Đa đợt, Thang đo & Kiểm soát CMB",
          en: "Sampling Power, Multi-Wave Procedure, Measures & CMB Controls",
          zh: "事前功效计算、多波次采集程序、成熟量表与 CMB 控制",
        },
        wordBudget: "1,800–2,200 words (~20%)",
        coreMission: {
          vi: "Chứng minh cỡ mẫu đủ lực thống kê (G*Power / Inverse Square Root), báo cáo tỷ lệ phản hồi qua từng đợt, kiểm tra Non-response bias (so sánh Early vs Late respondents) và nguồn gốc thang đo.",
          en: "Document a-priori power sizing, wave-by-wave response attrition, non-response bias checks (early vs. late waves), back-translation, and ex-ante/ex-post CMB remedies.",
          zh: "完整交代事前功效样本量、各波次回收率、无回应偏差检验（早晚回复组对比）、回译程序及事前/事后 CMB 控制。",
        },
        sampleProseEn:
          "\"An a-priori power calculation (Inverse Square Root method for min |beta| = 0.18, alpha = .05, power = .90) required N >= 191. Wave 1 captured predictors and a 3-item blue-attitude marker variable; Wave 2 (3 weeks later) captured mediators...\"",
        sampleNote: {
          vi: "Đoạn văn khóa chặt 3 điểm cộng lớn: Cỡ mẫu tiền định + Khảo sát cách 3 tuần + Biến Marker cài sẵn.",
          en: "Locks in three high-trust signals: a-priori power calculation, 3-week temporal lag, and an a-priori marker variable.",
          zh: "一段话同时锁定三大高分亮点：事前功效计算、三周时滞隔离以及预埋标记变量。",
        },
        reviewerXrayNotes: [
          {
            vi: "Đưa toàn bộ danh sách câu hỏi thang đo kèm hệ số tải (Factor loadings) vào Bảng 1 hoặc Phụ lục để Reviewer kiểm tra giá trị nội dung",
            en: "Include verbatim wording and outer loadings for every scale item in Table 1 or an appendix",
            zh: "务必在表 1 或附录中完整列出所有测量题项原文及其因子载荷，供审稿人核查内容效度",
          },
        ],
        deskRejectRedFlag: {
          vi: "Tự sáng tác bộ câu hỏi khảo sát mới mà không qua quy trình chuẩn hóa thang đo 8 bước của DeVellis.",
          en: "Inventing ad-hoc unvalidated survey items from scratch without psychometric scale-development validation.",
          zh: "未经规范量表开发验证程序，凭主观拼凑自编问卷题项。",
        },
        dictionarySlugs: ["sample-size-determination-via-power-analysis", "non-response-bias"],
      },
      {
        sectionCode: "05 · RESULTS & ROBUSTNESS",
        sectionTitle: {
          vi: "Kết quả Mô hình Đo lường, Cấu trúc, Dự báo Ngoài mẫu & Độ vững",
          en: "Measurement Validity, Structural Paths, PLSpredict & Robustness",
          zh: "测量效度、结构路径、样本外预测与内生性稳健检验",
        },
        wordBudget: "1,800–2,000 words (~20%)",
        coreMission: {
          vi: "Trình bày tuần tự 2 bước: (1) Bảng CR, AVE, HTMT (kèm CI); (2) Bảng đường dẫn Bootstrap 10.000 mẫu, f², R², PLSpredict / CVPAT, đồ thị Simple Slopes / Floodlight và kiểm định Gaussian Copula / phi tuyến.",
          en: "Present Stage 1 (Loadings, CR, AVE, HTMT CIs) before Stage 2 (10,000-draw bootstrap paths, f², PLSpredict/CVPAT), followed by Gaussian Copula and quadratic nonlinearity robustness.",
          zh: "严格按两阶段呈现：（1）信效度与 HTMT 置信区间表；（2）万次 Bootstrap 路径、效应量 f² 与 PLSpredict 预测表，最后补充高斯 Copula 内生性与非线性稳健检验。",
        },
        sampleProseEn:
          "\"All HTMT ratios fell below 0.81 (max 95% upper CI = 0.84). Bootstrapped mediation confirmed a significant indirect effect (ab = -0.14, 95% CI [-0.22, -0.07]). In PLSpredict, PLS-SEM yielded lower RMSE than the LM benchmark for all five target items, and Gaussian Copula terms were non-significant (p > .29).\"",
        sampleNote: {
          vi: "Bổ sung 2 dòng cuối về PLSpredict và Gaussian Copula giúp bài PLS-SEM vượt trội hoàn toàn so với 90% bản thảo thông thường!",
          en: "Adding PLSpredict and Gaussian Copula checks elevates a PLS-SEM manuscript above 90% of routine submissions.",
          zh: "末尾补充 PLSpredict 预测优势与高斯 Copula 不显著证据，令稿件方法学说服力瞬间脱颖而出！",
        },
        reviewerXrayNotes: [
          {
            vi: "Trình bày trung thực cả các giả thuyết không được ủng hộ (p > .05) — kết quả bất ngờ thường tạo thảo luận lý thuyết rất hay!",
            en: "Report non-significant hypotheses transparently with exact p-values and CIs rather than hiding them",
            zh: "诚实完整报告未获支持的假设及其精确区间，切勿删改掩饰——边界失效往往能引出精彩讨论",
          },
        ],
        deskRejectRedFlag: {
          vi: "Chép bảng output thô trực tiếp từ phần mềm SPSS/SmartPLS vào bài báo thay vì kẻ bảng chuẩn APA 7th.",
          en: "Pasting raw unformatted software screenshots from SPSS or SmartPLS directly into the manuscript.",
          zh: "直接把 SPSS 或 SmartPLS 原始软件输出截图贴进正文，而未重新排版成标准 APA 三线表。",
        },
        dictionarySlugs: ["discriminant-validity-htmt", "pls-predict", "gaussian-copula"],
      },
      {
        sectionCode: "06 · DISCUSSION",
        sectionTitle: {
          vi: "Thảo luận Đóng góp Lý thuyết, Hàm ý Quản trị, Hạn chế & Hướng Mới",
          en: "Theoretical Implications, Actionable Practice & Honest Limitations",
          zh: "理论启示对话、可落地管理建议与研究局限转化",
        },
        wordBudget: "1,700–2,000 words (~20%)",
        coreMission: {
          vi: "Kết nối vòng tròn trở lại 3 đóng góp đã hứa ở cuối Introduction; đưa hàm ý quản trị cụ thể gắn với điều kiện biên vừa tìm ra; và biến mỗi Hạn chế của bài hiện tại thành một hướng nghiên cứu tương lai cụ thể.",
          en: "Close the hourglass loop back to the 3 contributions promised in the Introduction, offer boundary-aware practical guidance, and pair every limitation with a concrete future study design.",
          zh: "与引言承诺的三项贡献首尾呼应完成沙漏闭环；结合调节边界给出针对性实践建议；并将每项局限转化为下一项具体研究设计方案。",
        },
        sampleProseEn:
          "\"First, whereas prior work treated transparency as uniformly beneficial, our moderated-mediation findings establish task complexity as a critical boundary reversal... While our three-wave design mitigates common-source variance, future field experiments should exogenously manipulate...\"",
        sampleNote: {
          vi: "Không lặp lại các con số t, p ở mục Discussion — hãy tập trung trả lời 'Kết quả này làm thay đổi bản đồ lý thuyết như thế nào?'.",
          en: "Leave raw t- and p-statistics in Results; dedicate Discussion entirely to conceptual meaning and boundary insights.",
          zh: "讨论部分不再堆砌具体统计数字，全力阐明“这一实证发现如何重塑了既有理论版图”。",
        },
        reviewerXrayNotes: [
          {
            vi: "Hàm ý quản trị phải bám sát biến số đã kiểm định trong mô hình, tuyệt đối không khuyên những lời sáo rỗng ngoài phạm vi dữ liệu",
            en: "Managerial implications must derive directly from your tested variables and moderators—avoid generic consulting platitudes",
            zh: "管理启示必须严格植根于本文实际检验过的变量与边界条件，杜绝脱离数据的泛泛空谈",
          },
        ],
        deskRejectRedFlag: {
          vi: "Tự thú nhận một lỗi phương pháp chí mạng ở mục Limitations lẽ ra phải sửa trước khi nộp.",
          en: "Confessing a fatal, easily preventable specification error in Limitations instead of fixing it in the analysis.",
          zh: "在局限性部分承认本可在分析阶段修正的致命方法设定错误，企图以此免责。",
        },
        dictionarySlugs: ["imrad-structure", "external-validity"],
      },
    ],
  },
  {
    id: "causal-econ",
    label: {
      vi: "Bài Kinh tế lượng & Định danh Nhân quả (DID / IV / RDD)",
      en: "Causal Econometrics & Policy Identification Paper (AER / JFE / MS / SMJ)",
      zh: "因果计量与准实验识别顶刊范式（DID / IV / RDD）",
    },
    targetOutlets: "Management Science · Strategic Management Journal · JFE · Journal of Corporate Finance",
    totalWordRange: "9,000 – 12,000 words",
    blocks: [
      {
        sectionCode: "01 · ABSTRACT",
        sectionTitle: {
          vi: "Tóm tắt Nhấn mạnh Cú sốc Ngoại sinh & Độ lớn Kinh tế",
          en: "Shock-Centered Abstract & Economic Magnitude",
          zh: "聚焦外生冲击识别与经济显著性的计量摘要",
        },
        wordBudget: "150–220 words",
        coreMission: {
          vi: "Nêu ngay chiến lược định danh (cú sốc chính sách nào, thiết kế Staggered DID / RDD / IV nào), quy mô dữ liệu bảng N×T và Độ lớn hiệu ứng kinh tế (% thay đổi thực tế chứ không chỉ dấu +/-).",
          en: "Lead with the quasi-experimental shock/instrument, panel dimension (N x T), economic magnitude (e.g., 'reduces default by 14.2% relative to sample mean'), and mechanism evidence.",
          zh: "开门见山交代外生制度冲击/工具变量、面板观测规模（N × T）、经济显著性幅度（如“使违约率相对均值下降 14.2%”）及机制异质性证据。",
        },
        sampleProseEn:
          "\"Exploiting staggered adoption of mandatory ESG disclosure laws across 38 jurisdictions (2014-2024) using Callaway-Sant'Anna difference-in-differences on 184,000 firm-year observations, we find mandated reporting lowers cost of debt by 18 basis points (6.4% of sample SD)...\"",
        sampleNote: {
          vi: "Báo cáo '18 basis points (6.4% of sample SD)' thể hiện đẳng cấp kinh tế lượng: luôn lượng hóa ý nghĩa kinh tế thực chất!",
          en: "Translating coefficients into basis points and % of SD immediately communicates substantive economic magnitude.",
          zh: "将回归系数直接换算为基点（18 bps）及样本标准差占比，瞬间展现深厚的计量经济学素养。",
        },
        reviewerXrayNotes: [
          {
            vi: "Tránh viết 'có tác động dương có ý nghĩa thống kê' mà không cho biết tác động đó lớn bao nhiêu % trong đời thực",
            en: "Never write 'statistically significant positive effect' without reporting the percentage or standard-deviation economic magnitude",
            zh: "计量论文严禁只写“显著正相关”而不报告该效应在现实经济中的具体百分比量级",
          },
        ],
        deskRejectRedFlag: {
          vi: "Chạy hồi quy OLS trên dữ liệu bảng doanh nghiệp và gọi thẳng kết quả là tác động nhân quả mà không có bất kỳ cú sốc hay chiến lược định danh nào.",
          en: "Claiming causal policy effects from naive panel OLS correlations without any credible exogenous variation.",
          zh: "在缺乏任何外生冲击或识别策略的情况下，对普通企业面板跑 OLS 便直接宣称因果效应。",
        },
        dictionarySlugs: ["difference-in-differences", "effect-size"],
      },
      {
        sectionCode: "02 · INTRODUCTION",
        sectionTitle: {
          vi: "Mở bài: Bài toán Nội sinh Kinh điển & Cú sốc Giải quyết",
          en: "Introduction: The Identification Challenge & Preview of Findings",
          zh: "引言：直击内生性难题、识别设计与主要发现预览",
        },
        wordBudget: "1,400–1,800 words",
        coreMission: {
          vi: "Khác với bài tâm lý/marketing (giấu kết quả tới mục 5), bài Kinh tế – Tài chính trình bày tóm tắt toàn bộ kết quả chính, kiểm định kênh cơ chế và kiểm định loại trừ giải thích cạnh tranh NGAY TRONG INTRODUCTION!",
          en: "Unlike psychology papers, economics/finance/strategy papers preview ALL main estimates, economic magnitudes, mechanism tests, and falsification checks right inside the Introduction!",
          zh: "与心理学论文不同，经济、金融与战略顶刊必须在引言中完整预览主估计量级、作用机制检验及排除竞争性假说的安慰剂证据！",
        },
        sampleProseEn:
          "\"Isolating the causal effect of board monitoring on innovation is notoriously difficult because innovative firms endogenously recruit specialized directors. We overcome this challenge by exploiting unexpected director deaths and staggered governance reforms...\"",
        sampleNote: {
          vi: "Chỉ thẳng tên căn bệnh nội sinh ngay đoạn 2 rồi đưa ra 'vũ khí' ngoại sinh giải quyết.",
          en: "Explicitly diagnoses the reverse-causality/selection threat in Paragraph 2 before unveiling the exogenous shock.",
          zh: "第二段即一针见血点破既有文献的内生性死结，随即亮出本文的外生自然实验武器。",
        },
        reviewerXrayNotes: [
          {
            vi: "Đoạn cuối Introduction chia rõ đóng góp vào 2–3 nhánh văn chương kinh tế/tài chính có trích dẫn các bài nền tảng",
            en: "Situate contributions precisely across 2–3 named literature strands (e.g., corporate governance vs. real effects of disclosure)",
            zh: "引言结尾清晰锚定对两至三个具体细分文献流的边际贡献",
          },
        ],
        deskRejectRedFlag: {
          vi: "Giấu kín kết quả ước lượng không chịu tiết lộ trong phần Introduction khiến Editor không đánh giá được tầm quan trọng của phát hiện.",
          en: "Keeping empirical results a 'mystery' until Section 5—economics editors expect full result previews upfront.",
          zh: "把实证结果藏到第五节才揭晓——经管金融主编要求在引言前四页看到完整核心证据与量级。",
        },
        dictionarySlugs: ["endogeneity", "imrad-structure"],
      },
      {
        sectionCode: "03 · INSTITUTIONAL & IDENTIFICATION",
        sectionTitle: {
          vi: "Bối cảnh Thể chế & Chiến lược Định danh Nhân quả",
          en: "Institutional Background & Causal Identification Strategy",
          zh: "制度背景论证与因果识别方程设定",
        },
        wordBudget: "1,800–2,200 words",
        coreMission: {
          vi: "Chứng minh bằng tài liệu lịch sử/pháp lý rằng cú sốc chính sách hoặc biến công cụ thực sự mang tính ngoại sinh (không phải do chính các doanh nghiệp vận động hành lang dựa trên biến kết quả tương lai!). Viết rõ phương trình kinh tế lượng có chỉ số i, t và cấp độ gom cụm sai số chuẩn.",
          en: "Establish institutional exogeneity (ruling out anticipatory lobbying or endogenous policy adoption), write the exact econometric equation with subscripts and fixed effects, and justify error clustering.",
          zh: "依托详实的法规与历史事实论证政策冲击的外生性（排除企业预期游说与逆向政策选择），精确写出带下标与固定效应的计量方程及聚类标准误层级。",
        },
        sampleProseEn:
          "\"Equation (1) specifies our stacked cohort event-study estimator... Standard errors are two-way clustered by firm and jurisdiction-year to account for within-policy-unit serial correlation (Bertrand, Duflo, & Mullainathan, 2004).\"",
        sampleNote: {
          vi: "Trích dẫn Bertrand et al. (2004) khi gom cụm sai số chuẩn ở cấp độ chính sách DID là điểm chuẩn mực không thể thiếu.",
          en: "Citing Bertrand et al. (2004) while clustering SEs at the policy-assignment level is mandatory DID hygiene.",
          zh: "将标准误聚类至政策实施层级并引用 Bertrand 等（2004），是双重差分识别的标准动作。",
        },
        reviewerXrayNotes: [
          {
            vi: "Tránh nhồi các biến kiểm soát hậu chính sách (Post-treatment controls) vào phương trình DID — chỉ dùng giá trị Baseline cố định trước cú sốc nhân với xu hướng năm!",
            en: "Interact baseline pre-shock covariates with year dummies rather than inserting time-varying post-treatment Bad Controls",
            zh: "切勿直接塞入受政策影响的时变控制变量，应使用冲击前基期特征与年份虚拟变量的交互项加以控制",
          },
        ],
        deskRejectRedFlag: {
          vi: "Dùng sai số chuẩn OLS thông thường (không cluster) trong thiết kế DID dữ liệu bảng nhiều năm, làm thống kê t bị phóng đại gấp 2–3 lần.",
          en: "Reporting unclustered IID standard errors in multi-year panel DID, inflating t-statistics twofold or threefold.",
          zh: "在多年份面板 DID 中使用未聚类的普通标准误，导致 t 值被人为虚增两三倍。",
        },
        dictionarySlugs: ["cluster-robust-standard-errors", "bad-controls-causal-inference"],
      },
      {
        sectionCode: "04 · DATA & SUMMARY STATS",
        sectionTitle: {
          vi: "Nguồn Dữ liệu, Quy tắc Lọc Mẫu, Winsorization & Thống kê Mô tả",
          en: "Data Construction, Sample Attrition & Balance Diagnostics",
          zh: "样本构建流程、缩尾处理与组间协变量平衡表",
        },
        wordBudget: "1,200–1,500 words",
        coreMission: {
          vi: "Công khai từng bước lọc mẫu (ví dụ: loại ngành tài chính/tiện ích có quy định kế toán riêng, loại quan sát khuyết biến chính), quy tắc Winsorize ở mức 1% và 99% cho biến tỷ số tài chính, và bảng so sánh cân bằng giữa nhóm Treatment vs Control trước cú sốc.",
          en: "Detail exact sample-construction filters, 1%/99% winsorization of skewed financial ratios, and pre-treatment covariate balance (Love plot / normalized differences).",
          zh: "透明披露每一步样本筛选损耗、连续财务比率 1%/99% 缩尾规则（Winsorization），以及冲击前处理组与对照组基期特征平衡检验表。",
        },
        sampleProseEn:
          "\"Continuous accounting ratios are winsorized at the 1st and 99th percentiles to mitigate extreme outliers without dropping observations. Table 1 Panel B compares pre-reform baseline characteristics across treated and never-treated cohorts...\"",
        sampleNote: {
          vi: "Ghi rõ Winsorize (thay thế giá trị cực đoan ở ngưỡng 1%/99%) khác với Trim/Truncate (xóa mất dòng quan sát).",
          en: "Clarify Winsorizing (capping extreme tails) versus Trimming (dropping observations) and list exact variable formulas in Appendix A.",
          zh: "明确区分缩尾（Winsorize）与截尾剔除（Trim），并在附录 A 完整列出所有变量构建公式与数据源。",
        },
        reviewerXrayNotes: [
          {
            vi: "Luôn lập Phụ lục A (Variable Definitions Table) ghi rõ công thức tính và mã trường dữ liệu (Compustat / World Bank / CSMAR / FiinPro)",
            en: "Always include an Appendix A Variable Definitions Table with exact formulas and database field codes",
            zh: "必须在附录 A 提供“变量定义与计算公式总表”，注明精确数据库字段代码以保障可复现性",
          },
        ],
        deskRejectRedFlag: {
          vi: "Mẫu phân tích bị rụng mất 70% quan sát mà không giải thích lý do và không kiểm tra thiên lệch chọn mẫu.",
          en: "Losing 70% of observations during data merging without documenting sample attrition steps.",
          zh: "数据合并清洗过程中莫名丢失大半观测值却未做任何样本损耗交代。",
        },
        dictionarySlugs: ["balance-diagnostics-love-plot", "attrition-bias"],
      },
      {
        sectionCode: "05 · BASELINE, MECHANISMS & ROBUSTNESS",
        sectionTitle: {
          vi: "Kết quả Chính, Đồ thị Event-Study, Cơ chế Dị biệt & Chuỗi Kiểm định Độ vững",
          en: "Main Estimates, Dynamic Event-Study, Mechanisms & Falsification",
          zh: "主回归、动态事件研究图、异质性机制与全方位安慰剂检验",
        },
        wordBudget: "2,800–3,500 words (~30%)",
        coreMission: {
          vi: "Trình bày: (1) Bảng kết quả chính tăng dần độ chặt của Fixed Effects; (2) Đồ thị Event-Study từng năm trước/sau cú sốc + HonestDiD; (3) Kiểm định Kênh cơ chế (Cross-sectional heterogeneity splits); và (4) Kiểm định Giả dược (Placebo permutation 500–1.000 lần gán ngẫu nhiên ngày chính sách giả).",
          en: "Present: (1) Baseline table progressively saturating fixed effects; (2) Dynamic event-study plot + HonestDiD bounds; (3) Cross-sectional mechanism splits showing where the effect concentrates; and (4) 1,000-draw randomization placebo falsification.",
          zh: "依次呈现：（1）逐步收紧固定效应的主回归表；（2）动态事件研究图与 HonestDiD 敏感性边界；（3）验证传导渠道的横截面异质性分组检验；（4）1,000 次随机虚构政策时点/处理组的安慰剂证伪图。",
        },
        sampleProseEn:
          "\"Figure 2 plots dynamic Callaway-Sant'Anna event-time coefficients: all pre-reform leads (t = -4 to -1) are statistically indistinguishable from zero and flat, while debt spreads drop sharply beginning at t = +1. Across 1,000 random placebo policy assignments (Figure 3), our true estimate lies below the 0.2nd percentile.\"",
        sampleNote: {
          vi: "Cặp đôi Hình 2 (Event-study phẳng trước t=0, gãy rõ sau t=0) + Hình 3 (Phân phối 1.000 lần Placebo) là bằng chứng trực quan thuyết phục nhất với mọi phản biện Kinh tế – Tài chính!",
          en: "Pairing a clean Event-Study plot (Figure 2) with a 1,000-draw Placebo distribution (Figure 3) is visual gold in causal econometrics.",
          zh: "“动态事件研究图 + 1,000 次随机安慰剂核密度分布图”的视觉双保险，是折服经管顶刊审稿人的杀手锏。",
        },
        reviewerXrayNotes: [
          {
            vi: "Trong kinh tế lượng, cơ chế (Mechanism) thường được chứng minh bằng Dị biệt chéo (ví dụ: hiệu ứng mạnh gấp 3 lần ở nhóm doanh nghiệp vốn bị bất cân xứng thông tin cao trước cú sốc) thay vì chạy trung gian Baron-Kenny bị nội sinh!",
            en: "Prove mechanisms via theoretically predicted pre-shock cross-sectional heterogeneity rather than endogenous post-treatment Baron-Kenny mediators",
            zh: "在因果计量论文中，优先通过冲击前基期特征的横截面异质性分化来印证传导机制，避免直接对内生中介跑有偏的传统三步法",
          },
        ],
        deskRejectRedFlag: {
          vi: "Đồ thị Event-Study cho thấy xu hướng đã giảm mạnh từ 2 năm TRƯỚC khi chính sách ban hành (Vi phạm rõ ràng Parallel Trends).",
          en: "Event-study plot showing a steep pre-existing trend starting 2 years BEFORE the policy shock.",
          zh: "事件研究图清晰暴露出在政策出台前两年效应就已开始单向倾斜（严重违背平行趋势）。",
        },
        dictionarySlugs: [
          "callaway-santanna-staggered-did",
          "honestdid-parallel-trends-sensitivity",
        ],
      },
      {
        sectionCode: "06 · CONCLUSION & POLICY",
        sectionTitle: {
          vi: "Kết luận Súc tích, Ngoại suy Chính sách & Giới hạn Định danh",
          en: "Concise Synthesis, Policy Welfare & External Validity Bounds",
          zh: "精炼结论、政策福利权衡与外部效度边界",
        },
        wordBudget: "700–1,000 words",
        coreMission: {
          vi: "Tóm lược đóng góp, thảo luận thận trọng phạm vi ngoại suy từ ước lượng cục bộ (ATT / LATE quanh ngưỡng) sang chính sách diện rộng và gợi ý hướng mở rộng cân bằng tổng thể.",
          en: "Synthesize findings concisely, discuss welfare/policy trade-offs prudently, and clarify boundaries when extrapolating local ATT/LATE estimates to broader populations.",
          zh: "简明扼要收束全文，审慎讨论局部平均处理效应（ATT / LATE）向更广泛总体外推时的均衡边界与政策权衡。",
        },
        sampleProseEn:
          "\"While our quasi-experimental design cleanly identifies the partial-equilibrium ATT on regulated firms, general-equilibrium reallocation toward private unregulated competitors warrants future structural modeling.\"",
        sampleNote: {
          vi: "Phân biệt rõ hiệu ứng cân bằng cục bộ (Partial equilibrium) với cân bằng tổng thể (General equilibrium) thể hiện tư duy kinh tế học sâu sắc.",
          en: "Distinguishing partial-equilibrium causal estimates from general-equilibrium spillover effects signals mature economic rigor.",
          zh: "主动区分局部均衡因果效应与一般均衡溢出效应，体现出极其成熟严谨的经济学思辨高度。",
        },
        reviewerXrayNotes: [
          {
            vi: "Mục Conclusion của bài Kinh tế – Tài chính không dài dòng như bài Hành vi: chỉ cần 1–1.5 trang súc tích, sắc bén",
            en: "Keep economics/finance conclusions crisp (1–1.5 pages)—all heavy analytical lifting already occurred in Sections 1 and 5",
            zh: "经济金融论文的结论部分崇尚短小精悍（约 1–1.5 页），切忌冗长重复",
          },
        ],
        deskRejectRedFlag: {
          vi: "Đề xuất chính sách vĩ mô cực đoan vượt xa phạm vi mẫu dữ liệu hẹp của bài báo.",
          en: "Sweeping macroeconomic policy mandates wildly extrapolating beyond a narrow local LATE estimate.",
          zh: "基于极窄局部断点样本（LATE）妄下脱离实际的宏大极端政策断言。",
        },
        dictionarySlugs: ["external-validity", "two-stage-least-squares"],
      },
    ],
  },
  {
    id: "qual-gioia",
    label: {
      vi: "Bài Nghiên cứu Định tính Quy nạp & Xây dựng Lý thuyết (Gioia / Multi-Case)",
      en: "Inductive Qualitative Theory-Building Paper (AMJ / ASQ / Org Studies)",
      zh: "归纳式质性研究与理论构建顶刊范式（Gioia / 多案例）",
    },
    targetOutlets: "Academy of Management Journal · Administrative Science Quarterly · Organization Studies",
    totalWordRange: "10,000 – 12,500 words",
    blocks: [
      {
        sectionCode: "01 · ABSTRACT",
        sectionTitle: {
          vi: "Tóm tắt Câu hỏi 'How/Why', Trường thực địa & Khái niệm Mới",
          en: "'How/Why' Process Abstract, Field Site & Novel Theoretical Model",
          zh: "聚焦“如何/为何”过程问题、田野场域与原创理论概念的摘要",
        },
        wordBudget: "200–250 words",
        coreMission: {
          vi: "Đặt tên khái niệm/mô hình quá trình mới vừa khám phá (coining a memorable theoretical mechanism), nêu rõ độ dày dữ liệu thực địa (ví dụ: 68 phỏng vấn sâu + 18 tháng quan sát + 1.200 trang tài liệu lưu trữ).",
          en: "Spotlight the 'How' process question, showcase rich longitudinal/multi-source field immersion, and name the emergent theoretical process model.",
          zh: "亮出核心“过程（How）”研究问题，展示扎实的纵向田野数据厚度（访谈场次、观察时长、档案规模），并命名提炼出的原创理论机制。",
        },
        sampleProseEn:
          "\"Through an 18-month inductive study of four surgical robotics teams (64 interviews, 140 hours of observation, and archival logs), we develop a process model of 'calibrated epistemic deference' explaining how professionals renegotiate expertise boundaries...\"",
        sampleNote: {
          vi: "Đặt tên khái niệm mới súc tích ('calibrated epistemic deference') giúp bài định tính dễ được trích dẫn rộng rãi.",
          en: "Coining a crisp, evocative theoretical construct ('calibrated epistemic deference') makes qualitative theory memorable and highly citable.",
          zh: "凝练出富有张力的原创理论概念名称，能够大幅提升质性论文的学术辨识度与长期被引潜力。",
        },
        reviewerXrayNotes: [
          {
            vi: "Trình bày rõ đa nguồn dữ liệu định tính ngay trong Abstract để chứng minh độ sâu thực địa",
            en: "Specify exact interview counts, observation hours, and archival triangulation right in the abstract",
            zh: "在摘要中直接给出访谈数量、现场观察小时数与档案三角互证规模，展现田野厚度",
          },
        ],
        deskRejectRedFlag: {
          vi: "Bài định tính nhưng viết Abstract theo ngôn ngữ kiểm định giả thuyết định lượng ('kiểm tra tác động của A lên B trên 10 người').",
          en: "Framing a 12-interview qualitative study using variance-testing quantitative hypothesis jargon.",
          zh: "仅访谈了十余人却在摘要中使用定量方差检验与假设验证话语体系。",
        },
        dictionarySlugs: ["gioia-methodology", "thick-description"],
      },
      {
        sectionCode: "02 · FRONT END & RESEARCH QUESTION",
        sectionTitle: {
          vi: "Đặt Vấn đề Mở & Câu hỏi Quá trình ('How...' chứ không đặt Giả thuyết H1)",
          en: "Sensitizing Literature & Open 'How' Research Question (Zero Hypotheses!)",
          zh: "理论敏感化综述与开放式“How”研究问题（不设先验假设！）",
        },
        wordBudget: "2,000–2,400 words",
        coreMission: {
          vi: "Tổng quan tài liệu đóng vai trò 'thấu kính định hướng ban đầu' (Sensitizing concepts) chỉ ra vì sao các lý thuyết hiện có chưa giải thích được quá trình diễn biến động, kết thúc bằng 1–2 Câu hỏi Nghiên cứu mở bắt đầu bằng 'How...'.",
          en: "Use prior literature as sensitizing scaffolding showing why extant variance theories cannot explain dynamic unfolding processes, culminating in an open 'How...' Research Question rather than a-priori hypotheses.",
          zh: "将既有文献作为“理论敏感化脚手架”，指出静态变量模型为何无法解释动态演进过程，以开放式“How...”研究问题收束（切忌预先列出 H1、H2 假设）。",
        },
        sampleProseEn:
          "\"While variance studies document predictors of AI adoption, we lack a processual understanding of how frontline experts iteratively reconstruct professional identity when algorithms challenge their judgment. Accordingly, we ask: How do...\"",
        sampleNote: {
          vi: "Chuyển từ tư duy Variance ('cái gì tác động cái gì') sang tư duy Process ('quá trình diễn ra qua những pha nào, bằng cơ chế nào').",
          en: "Cleanly pivots from extant variance research ('what predicts adoption') to open process inquiry ('how experts reconstruct identity over time').",
          zh: "精准实现从“方差思维（什么影响什么）”向“过程思维（如何随时间互动演变）”的范式切换。",
        },
        reviewerXrayNotes: [
          {
            vi: "Tránh viết phần Tổng quan tài liệu như thể bạn đã biết trước kết quả rồi giả vờ đi phỏng vấn để minh họa",
            en: "Do not front-load your emergent grounded findings inside the Literature Review before presenting the data",
            zh: "切勿在文献综述部分提前剧透原本应从田野数据中归纳浮现的核心概念",
          },
        ],
        deskRejectRedFlag: {
          vi: "Đặt giả thuyết H1, H2, H3 tiên nghiệm rồi dùng 15 cuộc phỏng vấn để 'chấp nhận giả thuyết H1'.",
          en: "Formulating deductive hypotheses H1–H3 and claiming 15 interviews 'statistically confirm H1.'",
          zh: "在归纳质性论文中列出先验假设 H1–H3，并宣称十余场访谈“验证通过了假设”。",
        },
        dictionarySlugs: ["grounded-theory", "theoretical-sampling"],
      },
      {
        sectionCode: "03 · RESEARCH SETTING & DATA",
        sectionTitle: {
          vi: "Bối cảnh Trường Thực địa Cực hạn & Tam giác đạc Dữ liệu",
          en: "Extreme/Revelatory Field Context & Multi-Source Data Table",
          zh: "典型/极端案例场域选择与多源田野数据汇总表",
        },
        wordBudget: "1,600–2,000 words",
        coreMission: {
          vi: "Giải thích vì sao bối cảnh được chọn là 'môi trường trong suốt lý tưởng' (Transparently observable / Extreme case) để hiện tượng bộc lộ rõ nhất, kèm Bảng thống kê toàn bộ nguồn dữ liệu theo giai đoạn.",
          en: "Justify why your site is a 'transparently observable' or extreme revelatory setting (Pettigrew, 1990) where the focal phenomenon appears in sharp relief, backed by a comprehensive Data Inventory Table.",
          zh: "论证所选田野场域为何属于能令目标机制清晰显影的“高透明度/极端启示性情境”，并附上详尽的分阶段多源数据清单表。",
        },
        sampleProseEn:
          "\"We purposively selected MedTech Surgical as an extreme revelatory setting where algorithmic overrides carry immediate life-critical consequences, making tacit authority negotiations explicitly observable (Eisenhardt, 1989)...\"",
        sampleNote: {
          vi: "Lý giải Theoretical Sampling sắc bén: chọn bệnh viện phẫu thuật robot vì xung đột quyền lực người – máy bộc lộ rõ rệt nhất!",
          en: "Sharp theoretical-sampling rationale: high-stakes robotic surgery surfaces otherwise invisible authority tensions.",
          zh: "极具说服力的理论抽样论证：高风险手术机器人场景使平时隐而不显的人机权威协商得以充分外显。",
        },
        reviewerXrayNotes: [
          {
            vi: "Gán mã định danh ẩn danh cho từng người trả lời (ví dụ: Informant #S12, Senior Surgeon) để người đọc thấy tiếng nói đến từ nhiều đối tượng chứ không chỉ 2 người nói suốt bài",
            en: "Assign coded IDs (e.g., #S12, Lead Engineer) so reviewers verify quotes span diverse informants rather than 2 vocal outliers",
            zh: "为每位受访者分配匿名编码（如 #S12，资深工程师），向审稿人证明引语证据广泛覆盖多元主体而非仅靠个别健谈者",
          },
        ],
        deskRejectRedFlag: {
          vi: "Không mô tả giao thức phỏng vấn, thời lượng trung bình mỗi cuộc và cách kiểm tra chéo nguồn thông tin.",
          en: "Omitting interview durations, semi-structured protocol evolution, and archival triangulation details.",
          zh: "完全未交代访谈提纲迭代过程、单场访谈时长以及多源资料交叉核验细节。",
        },
        dictionarySlugs: ["triangulation", "case-study"],
      },
      {
        sectionCode: "04 · ANALYTICAL PROCEDURE",
        sectionTitle: {
          vi: "Quy trình Mã hóa Lặp Hồi tố & Sơ đồ Cấu trúc Dữ liệu (Data Structure)",
          en: "Iterative Abductive Coding & The 3-Tier Data Structure Figure",
          zh: "迭代溯因编码流程与三层数据结构图（Figure 1）",
        },
        wordBudget: "1,400–1,700 words",
        coreMission: {
          vi: "Trình bày chân thực các vòng lặp đi lại giữa dữ liệu thực địa và tài liệu lý thuyết (Constant comparison & Abduction), quy trình thảo luận đồng thuận giữa các đồng tác giả và đặt Hình 1: Sơ đồ Data Structure 3 cột.",
          en: "Trace how coding progressed iteratively from informant terms to theoretical themes via constant comparison and peer debriefing, anchored by Figure 1 (the 3-tier Data Structure).",
          zh: "真实还原在原始语料与理论文献之间往复迭代的持续比较过程，交代团队编码讨论与受访者回访核验，并呈现图 1 三层数据结构图。",
        },
        sampleProseEn:
          "\"Figure 1 displays our resulting data structure, illustrating the progression from 28 informant-centric first-order concepts to nine second-order theoretical themes and three overarching aggregate dimensions...\"",
        sampleNote: {
          vi: "Con số cụ thể '28 mã bậc 1 -> 9 chủ đề bậc 2 -> 3 chiều kích tổng hợp' tạo sự minh bạch cấu trúc rất cao.",
          en: "Explicit progression counts (28 first-order concepts -> 9 second-order themes -> 3 aggregate dimensions) project disciplined rigor.",
          zh: "清晰交代“28 个一阶概念 -> 9 个二阶主题 -> 3 个聚合维度”的提炼路径，展现严谨透明的归纳纪律。",
        },
        reviewerXrayNotes: [
          {
            vi: "Đừng quên đính kèm Bảng Minh chứng Bổ sung (Additional Supporting Quotes Table) cho toàn bộ 9 chủ đề bậc 2!",
            en: "Pair Figure 1 with a comprehensive Supporting Evidence Table providing 2–3 additional quotes per second-order theme",
            zh: "务必为图 1 配套一张“各二阶主题补充代表性引语证据总表”，做到政出有据",
          },
        ],
        deskRejectRedFlag: {
          vi: "Các nhãn 2nd-Order Themes chỉ đặt lại tên câu hỏi trong bảng hỏi phỏng vấn thay vì khái quát hóa cơ chế lý thuyết.",
          en: "Second-order themes merely repeat interview-guide question headings rather than abstracting theoretical mechanisms.",
          zh: "二阶主题仅仅照抄访谈提纲的问题标题，毫无理论抽象与概念提炼。",
        },
        dictionarySlugs: ["constant-comparative-method", "member-checking"],
      },
      {
        sectionCode: "05 · FINDINGS NARRATIVE",
        sectionTitle: {
          vi: "Tường thuật Phát hiện Đan xen Kể chuyện (Showing) & Giải thích (Telling)",
          en: "Findings Narrative: Weaving Vivid 'Showing' Quotes with Theoretical 'Telling'",
          zh: "研究发现叙事：生动原话呈现（Showing）与理论解析（Telling）交织",
        },
        wordBudget: "3,500–4,200 words (~33%)",
        coreMission: {
          vi: "Tổ chức mục Findings theo các pha chuyển động của quá trình hoặc theo các Aggregate Dimensions; đan xen nhịp nhàng trích dẫn sống động của người trong cuộc ('Power quotes' trong chính văn) với phân tích giải mã của tác giả.",
          en: "Organize Findings around your Aggregate Dimensions or temporal phases, weaving vivid 'Power Quotes' in prose with analytical interpretation while reserving extra 'Proof Quotes' for tables (Pratt, 2009).",
          zh: "按聚合维度或时间演化阶段组织发现章节，在正文中将最具冲击力的“核心引语（Power Quotes）”与理论阐释有机融合，其余佐证引语放入证据表（Pratt, 2009）。",
        },
        sampleProseEn:
          "\"Rather than rejecting the AI outright, senior surgeons engaged in what we term 'staged boundary testing'—deliberately feeding edge-case scans to probe algorithmic blind spots. As Chief Surgeon #S04 recalled: 'I needed to see where the machine blinked before trusting it in bleeding tissue.'\"",
        sampleNote: {
          vi: "Một câu trích dẫn 'Power quote' đắt giá làm bừng sáng toàn bộ khái niệm trừu tượng!",
          en: "A vivid 'Power Quote' brings the abstract theoretical mechanism ('staged boundary testing') immediately to life.",
          zh: "一句极具画面感的受访者原话（Power Quote），瞬间令抽象的理论概念鲜活立体、令人信服！",
        },
        reviewerXrayNotes: [
          {
            vi: "Tránh xếp 4–5 đoạn trích dẫn dài liên tiếp nhau mà không có lời bình giải phân tích của nhà nghiên cứu ở giữa",
            en: "Never stack 4 raw block quotes back-to-back without analytical interpretation connecting them to your theoretical arc",
            zh: "切忌连续堆砌四五段长篇原始访谈引语而缺乏研究者的理论衔接与深度拆解",
          },
        ],
        deskRejectRedFlag: {
          vi: "Tường thuật như một bài báo chí kể chuyện đời thường mà thiếu hoàn toàn tầng khái niệm bậc 2.",
          en: "Journalistic storytelling devoid of second-order conceptual abstraction.",
          zh: "写成流水账式的新闻人物特写报道，完全缺失二阶理论概念升华。",
        },
        dictionarySlugs: ["thick-description", "trustworthiness"],
      },
      {
        sectionCode: "06 · EMERGENT MODEL & DISCUSSION",
        sectionTitle: {
          vi: "Mô hình Lý thuyết Động (Figure 2) & Mở rộng Điều kiện Khái quát",
          en: "Dynamic Grounded Theory Process Model (Figure 2) & Transferability",
          zh: "动态扎根理论过程模型（Figure 2）与理论可迁移边界",
        },
        wordBudget: "1,800–2,200 words",
        coreMission: {
          vi: "Trình bày Hình 2: Mô hình Lý thuyết Động (với các mũi tên phản hồi, điểm rẽ nhánh, cơ chế chuyển pha) kết nối các chiều kích đã tìm ra thành một lý thuyết hoàn chỉnh và thảo luận khả năng chuyển giao (Transferability) sang bối cảnh tổ chức khác.",
          en: "Unveil Figure 2—your dynamic Grounded Theory Model showing relational arrows, feedback loops, and phase transitions—and articulate theoretical transferability across broader domains.",
          zh: "重磅推出图 2“动态扎根过程模型”（标明演进箭头、反馈回路与阶段跃迁条件），并深入探讨该理论模型向其他组织情境的可迁移性（Transferability）。",
        },
        sampleProseEn:
          "\"Figure 2 integrates our findings into a dynamic process model. Unlike static technology-acceptance models, our framework reveals a recursive calibration loop wherein controlled micro-failures paradoxically accelerate long-term institutional trust...\"",
        sampleNote: {
          vi: "Hình 2 chính là trái tim đóng góp lý thuyết biến bài định tính thành công trình kinh điển được trích dẫn hàng trăm lần!",
          en: "Figure 2—putting static dimensions into dynamic motion—is the theoretical crown jewel of a Q1 qualitative paper.",
          zh: "图 2 将静态概念置于动态演化与反馈循环之中，是整篇顶刊质性论文皇冠上的理论明珠。",
        },
        reviewerXrayNotes: [
          {
            vi: "Giải thích rõ mọi mũi tên trên Hình 2 đều xuất phát từ minh chứng thực địa nào đã trình bày ở mục Findings",
            en: "Ensure every arrow drawn in Figure 2 was empirically grounded in the Findings narrative—no unsubstantiated arrows!",
            zh: "确保图 2 中的每一条连接箭头都在前文“研究发现”中有扎实的田野证据支撑，杜绝凭空画线",
          },
        ],
        deskRejectRedFlag: {
          vi: "Không có Hình 2 (Mô hình Lý thuyết Động), kết thúc bài chỉ với bảng phân loại các chủ đề rời rạc.",
          en: "Ending the paper with a flat list of themes and no integrative dynamic theoretical model.",
          zh: "全文结束时只有零散的主题罗列，缺失整合性的动态理论过程模型图。",
        },
        dictionarySlugs: ["gioia-methodology", "reflexivity"],
      },
    ],
  },
  {
    id: "slr-prisma",
    label: {
      vi: "Bài Tổng quan Hệ thống & Khung Tri thức (PRISMA 2020 & SPAR-4-SLR)",
      en: "Standalone Systematic Literature Review Paper (IJMR / JBR / Technovation)",
      zh: "独立发表级系统文献综述顶刊范式（PRISMA 2020 / SPAR-4-SLR）",
    },
    targetOutlets: "International Journal of Management Reviews · JBR · Technovation · Psychology & Marketing",
    totalWordRange: "9,500 – 12,000 words",
    blocks: [
      {
        sectionCode: "01 · ABSTRACT",
        sectionTitle: {
          vi: "Tóm tắt Quy mô Kho Tài liệu, Giao thức & Khung Tích hợp Mới",
          en: "Protocol-Driven Review Abstract & Integrative Framework",
          zh: "交代检索协议、纳入规模与整合理论框架的综述摘要",
        },
        wordBudget: "200–250 words",
        coreMission: {
          vi: "Nêu rõ giao thức tuân thủ (PRISMA 2020 / SPAR-4-SLR), số bài cuối cùng được tổng hợp sâu (ví dụ: n = 138 bài Q1/Q2 giai đoạn 2010–2026), khung phân tích (TCCM / ADO) và số mệnh đề nghiên cứu tương lai được đề xuất.",
          en: "State the review protocol (PRISMA 2020 / SPAR-4-SLR), final synthesized corpus size & timeframe, organizing framework (TCCM/ADO), and forward-looking propositions.",
          zh: "明确所遵循的综述协议（PRISMA 2020 / SPAR-4-SLR）、最终精读纳入文献篇数与时间跨度、整合框架（TCCM / ADO）以及提炼的未来研究命题数。",
        },
        sampleProseEn:
          "\"Following the SPAR-4-SLR protocol and PRISMA 2020 guidelines, we systematically synthesize 142 peer-reviewed empirical studies (2012-2026) on circular business models through an integrated Antecedents-Decisions-Outcomes (ADO) and TCCM lens, deriving eight testable propositions...\"",
        sampleNote: {
          vi: "Kết hợp cả ADO (tổng hợp nội dung) + TCCM (soi khoảng trống) + 8 mệnh đề mới cho thấy bài tổng quan có tầm vóc xây dựng lý thuyết.",
          en: "Combining ADO + TCCM + 8 testable propositions signals a theory-advancing review rather than a descriptive summary.",
          zh: "“SPAR-4-SLR + PRISMA 2020 + ADO/TCCM 双框架 + 8 项可检验命题”瞬间确立顶刊级理论型综述站位。",
        },
        reviewerXrayNotes: [
          {
            vi: "Ghi rõ tiêu chuẩn chất lượng tập bài được đưa vào tổng hợp (ví dụ: tạp chí bình duyệt Scopus Q1/Q2 hoặc AJG 3/4*)",
            en: "Specify quality thresholds applied to included studies alongside transparent scope justification",
            zh: "清晰交代纳入文献的质量控制标准及时间窗口设定的学理依据",
          },
        ],
        deskRejectRedFlag: {
          vi: "Viết một bài Narrative review tùy hứng chọn 30 bài thuận tiện mà tự gắn nhãn là 'Systematic Literature Review'.",
          en: "Labeling an ad-hoc narrative summary of 30 cherry-picked papers a 'Systematic Literature Review.'",
          zh: "随意挑选三十篇文献做叙述性读书笔记，却在标题中妄称“系统文献综述（SLR）”。",
        },
        dictionarySlugs: ["systematic-literature-review", "spar-4-slr-protocol"],
      },
      {
        sectionCode: "02 · RATIONALE vs PRIOR REVIEWS",
        sectionTitle: {
          vi: "Bảng Đối chiếu với Các Bài Tổng quan Trước đó (Why Another Review Now?)",
          en: "Benchmarking Table Against Existing Reviews ('Why This Review Now?')",
          zh: "与既有综述对比定位表（回答“为何现在还需要这篇新综述？”）",
        },
        wordBudget: "1,300–1,600 words",
        coreMission: {
          vi: "Bắt buộc lập Bảng 1 so sánh bài SLR của bạn với 4–6 bài review đã đăng trước đó (về giai đoạn, số bài, phương pháp, khung lý thuyết) để chứng minh bài của bạn không trùng lặp mà giải quyết sự phân mảnh mới!",
          en: "Include Table 1 explicitly contrasting your review against 4–6 prior published reviews across scope, method, framework, and theoretical output.",
          zh: "必须在引言或第二节列出表 1，将本文与领域内已发表的 4–6 篇既有综述在时间跨度、方法规范与理论整合框架上逐项对比，证明不可替代的增量价值！",
        },
        sampleProseEn:
          "\"As summarized in Table 1, three prior reviews examined early definitions (2010-2019) or bibliometric co-citations, yet none synthesized empirical causal mechanisms or reconciled conflicting performance outcomes post-2020...\"",
        sampleNote: {
          vi: "Bảng 1 so sánh với các bài review cũ là 'tấm vé thông hành' bắt buộc tại IJMR và JBR!",
          en: "Table 1 benchmarking prior reviews is an unwritten mandatory ticket at premier review journals like IJMR and JBR.",
          zh: "“与既有综述对比定位表（Table 1）”是冲击 IJMR、JBR 等顶级综述专栏的必备通行证！",
        },
        reviewerXrayNotes: [
          {
            vi: "Không bao giờ nói dối 'chưa từng có bất kỳ bài tổng quan nào' nếu thực tế trên Google Scholar/Scopus đã có bài review gần chủ đề!",
            en: "Never falsely claim 'no prior review exists'—reviewers will find existing reviews in 30 seconds and reject you for negligence",
            zh: "切忌盲目宣称“此前从未有过任何综述”——审稿人半分钟即可检索出来并以文献检索失职直接拒稿",
          },
        ],
        deskRejectRedFlag: {
          vi: "Chủ đề vừa có 3 bài SLR tương tự đăng năm ngoái trên tạp chí Q1 mà bài mới không có góc nhìn tích hợp nào khác biệt.",
          en: "Submitting a redundant review on a topic saturated by three comprehensive Q1 reviews published within the last 12 months.",
          zh: "选题在近一年内已有三篇高质量顶刊综述发表，而新稿毫无独特整合框架。",
        },
        dictionarySlugs: ["prisma-2020-statement", "scoping-review"],
      },
      {
        sectionCode: "03 · REVIEW PROTOCOL",
        sectionTitle: {
          vi: "Giao thức Tìm kiếm Boolean, Lưu đồ PRISMA 2020 & Độ đồng thuận Kappa",
          en: "Reproducible Boolean Strings, PRISMA 2020 Flow & Inter-Rater Kappa",
          zh: "可复现布尔检索式、PRISMA 2020 流程图与双人筛选 Kappa",
        },
        wordBudget: "1,500–1,800 words",
        coreMission: {
          vi: "Công bố nguyên văn chuỗi truy vấn trên Scopus & Web of Science, kiểm định Seed Recall, quy tắc Chọn/Loại rõ ràng, hệ số đồng thuận sàng lọc độc lập Cohen's κ và Hình 1: Lưu đồ PRISMA 2020.",
          en: "Disclose verbatim Scopus/WoS Boolean strings, search dates, inclusion/exclusion table, dual-screener Cohen's kappa, retraction audit, and Figure 1 (PRISMA 2020 diagram).",
          zh: "完整公开 Scopus 与 WoS 精确检索字符串、检索日期、纳排标准对照表、双人独立筛选 Cohen's κ、撤稿排查记录及图 1（PRISMA 2020 标准流程图）。",
        },
        sampleProseEn:
          "\"Two authors independently screened titles/abstracts (Cohen's kappa = 0.84) and full texts (kappa = 0.88), resolving 11 discrepancies with a senior third adjudicator. Backward and forward citation chaining yielded 9 additional eligible articles...\"",
        sampleNote: {
          vi: "Báo cáo Kappa cho cả 2 vòng sàng lọc + Snowballing cho thấy quy trình thủ công cực kỳ nghiêm túc.",
          en: "Reporting separate kappa coefficients for title/abstract and full-text stages plus citation chaining demonstrates gold-standard rigor.",
          zh: "分别报告初筛与全文复筛两轮 Kappa 值并补充滚雪球追踪，尽显教科书级严谨度。",
        },
        reviewerXrayNotes: [
          {
            vi: "Tránh chỉ tìm trên 1 cơ sở dữ liệu duy nhất nếu không biện luận thuyết phục — kết hợp Scopus + Web of Science rồi khử trùng lặp là chuẩn nhất",
            en: "Combine Scopus and Web of Science Core Collection with systematic deduplication rather than relying on a single index",
            zh: "建议联合检索 Scopus 与 Web of Science 核心合集并规范去重，避免单库检索遗漏重要文献",
          },
        ],
        deskRejectRedFlag: {
          vi: "Con số cộng trừ giữa các ô trên sơ đồ PRISMA không khớp nhau (lỗi số học sơ đẳng nhưng cực kỳ phổ biến!).",
          en: "Arithmetic discrepancies where PRISMA flow diagram boxes fail to add up correctly.",
          zh: "PRISMA 流程图上下环节篇数加减算术对不上（审稿中最常见却最致命的低级硬伤！）。",
        },
        dictionarySlugs: ["boolean-search-strategy", "cohens-kappa-coefficient"],
      },
      {
        sectionCode: "04 · DESCRIPTIVE PROFILE",
        sectionTitle: {
          vi: "Bức tranh Diễn tiến Lĩnh vực (Ngắn gọn, Trực quan, Không Lan man)",
          en: "Concise Field Trajectory & Methodological Landscape (Max 10-12%)",
          zh: "精炼领域演进与方法分布概览（严控在全文 10%–12% 以内）",
        },
        wordBudget: "1,000–1,200 words",
        coreMission: {
          vi: "Giữ phần thống kê mô tả (xu hướng theo thời gian, phân bổ phương pháp định tính/định lượng/thực nghiệm, bối cảnh địa lý) thật cô đọng trong 1–2 biểu đồ sắc nét để làm bàn đạp dẫn sang phần Tổng hợp Khung Lý thuyết.",
          en: "Keep descriptive trends (temporal waves, method breakdown, geographic skew) tight (10–12% of paper) so the manuscript quickly reaches deep conceptual synthesis.",
          zh: "将发表年份趋势、研究方法结构与地域分布等描述性统计压缩在精炼的一两张图表中，迅速过渡到核心理论框架整合。",
        },
        sampleProseEn:
          "\"Notably, 74% of extant studies rely on cross-sectional self-report surveys, whereas only 6% employ field or lab experiments—highlighting a severe causal-identification deficit that we address in our agenda.\"",
        sampleNote: {
          vi: "Mỗi con số thống kê mô tả đều được dùng để chỉ ra lỗ hổng phương pháp luận (74% cắt ngang vs 6% thực nghiệm) chứ không liệt kê vô nghĩa!",
          en: "Every descriptive statistic performs analytical work—exposing a 74% cross-sectional dependency to motivate causal future research.",
          zh: "让每一个描述性比例都服务于批判性诊断（如指出 74% 依赖横截面问卷而实验仅占 6%），绝不作无意义罗列！",
        },
        reviewerXrayNotes: [
          {
            vi: "Tuyệt đối không dành 10 trang chỉ để kể tên tạp chí nào đăng 4 bài, tạp chí nào đăng 3 bài!",
            en: "Never burn 8 pages narrating journal-count tables line by line in prose",
            zh: "切忌耗费大段正文逐行复述某期刊发了 4 篇、某期刊发了 3 篇之类的流水账",
          },
        ],
        deskRejectRedFlag: {
          vi: "Phần thống kê mô tả chiếm tới 70% dung lượng bài viết, biến bài SLR thành báo cáo kiểm kê thư viện.",
          en: "Letting descriptive metadata counts swallow 70% of the manuscript, leaving thin conceptual synthesis.",
          zh: "描述性题录盘点吞噬了全文七成篇幅，沦为空洞的图书馆目录清点报告。",
        },
        dictionarySlugs: ["bibliometric-analysis", "tccm-framework"],
      },
      {
        sectionCode: "05 · THEMATIC / FRAMEWORK SYNTHESIS",
        sectionTitle: {
          vi: "Tổng hợp Phê phán Theo Khung ADO / Antecedents–Mechanisms–Moderators–Outcomes",
          en: "Integrative Framework Synthesis (Organizing by Concepts, NOT Author-by-Author!)",
          zh: "基于整合框架的批判性理论合成（按概念逻辑而非逐篇罗列作者！）",
        },
        wordBudget: "3,200–3,800 words (~32%)",
        coreMission: {
          vi: "Vẽ một Sơ đồ Khung Tích hợp Tổng thể (Integrative Organizing Framework Figure) gom toàn bộ các biến tiền tố, cơ chế trung gian, điều kiện biên và kết quả của 140 bài báo vào một kiến trúc thống nhất; chỉ rõ mối quan hệ nào đã đồng thuận vững chắc, mối quan hệ nào còn mâu thuẫn.",
          en: "Anchor synthesis in an Integrative Organizing Framework figure mapping antecedents, mechanisms, moderators, and outcomes—synthesizing by concept rather than 'Author A (2020) found X; Author B (2021) found Y.'",
          zh: "绘制一张统摄全局的“整合理论框架图”，按“前因—核心机制—边界条件—多维结果”开展概念导向合成，清晰标示哪些路径已达共识、哪些仍存冲突（严禁写成“张三发现了 X，李四发现了 Y”的读书摘要串烧！）。",
        },
        sampleProseEn:
          "\"Figure 3 synthesizes the corpus into a multi-level ADO architecture. While organizational resources consistently drive initial adoption, firm-level performance returns diverge sharply depending on ecosystem interoperability moderators...\"",
        sampleNote: {
          vi: "Viết theo Trục Khái niệm (Concept-centric theo Webster & Watson, 2002) thay vì viết theo Trục Tác giả (Author-centric).",
          en: "Follows Webster & Watson's (2002) iron law of literature reviews: write concept-centrically, never author-centrically.",
          zh: "严格遵循 Webster & Watson（2002）综述铁律：以核心概念轴线统领段落，绝不按作者年代记流水账。",
        },
        reviewerXrayNotes: [
          {
            vi: "Sử dụng ký hiệu trên sơ đồ tích hợp (ví dụ: nét liền đậm = bằng chứng nhất quán; nét đứt = bằng chứng mâu thuẫn; dấu hỏi ? = vùng chưa ai kiểm định) cực kỳ trực quan!",
            en: "Use visual line weights in your integrative figure (solid = robust consensus, dashed = mixed evidence, '?' = unexplored link)",
            zh: "在整合框架图中巧用线型区分证据强度（如实线代表稳健共识、虚线代表结论冲突、问号代表待垦盲区），一目了然！",
          },
        ],
        deskRejectRedFlag: {
          vi: "Mỗi đoạn văn chỉ tóm tắt 1 bài báo ('Smith (2021) khảo sát 200 người và thấy... Tiếp theo, Lee (2022) khảo sát 300 người và thấy...').",
          en: "Annotated-bibliography prose summarizing one study per paragraph without cross-study conceptual synthesis.",
          zh: "每段话孤立介绍一篇文献（“A 学者研究了……接着 B 学者研究了……”），毫无跨文献归纳碰撞。",
        },
        dictionarySlugs: ["ado-framework", "tccm-framework"],
      },
      {
        sectionCode: "06 · FUTURE RESEARCH AGENDA",
        sectionTitle: {
          vi: "Chương trình Nghiên cứu Tương lai Kèm Mệnh đề Kiểm định Được (25% Bài viết!)",
          en: "Theory-Driven Future Research Agenda & Testable Propositions (~25% of Paper)",
          zh: "理论驱动的未来研究议程与可证伪命题矩阵（占全文约 25%！）",
        },
        wordBudget: "2,200–2,800 words (~25%)",
        coreMission: {
          vi: "Xây dựng lộ trình nghiên cứu cho 5–10 năm tới chia theo Lý thuyết mới, Bối cảnh mới, Khái niệm/Cơ chế mới và Phương pháp định danh mới — đi kèm Bảng tổng hợp 10–15 Câu hỏi Nghiên cứu cụ thể và các Mệnh đề Lý thuyết (Proposition 1 – Proposition 8) để các học giả khác trích dẫn và kiểm định!",
          en: "Dedicate a full quarter of the paper to a structured agenda across Theory, Context, Constructs, and Methods—complete with an actionable table of RQs and formal Testable Propositions (P1–P8) that future scholars will cite.",
          zh: "投入整整四分之一篇幅，从新理论透镜、新制度情境、新传导机制与新因果方法四维构建未来十年研究蓝图，配套具体研究问题矩阵与正式理论命题（P1–P8），成为后续学者争相引用的路标！",
        },
        sampleProseEn:
          "\"Proposition 4: Under high algorithmic opacity, outcome-based incentives amplify rather than mitigate automation bias, unless paired with counterfactual explanation interfaces—a mechanism testable via incentivized 2x2 lab-in-the-field experiments.\"",
        sampleNote: {
          vi: "Mệnh đề P4 không chỉ nêu dự đoán lý thuyết sắc bén mà còn chỉ luôn thiết kế thực nghiệm 2×2 nào dùng để kiểm định nó!",
          en: "Proposition 4 pairs a sharp non-obvious theoretical prediction directly with the exact experimental design needed to test it.",
          zh: "命题 P4 不仅提出了反直觉的边界理论预测，还直接指明了检验该命题所需的 2×2 实地实验方案！",
        },
        reviewerXrayNotes: [
          {
            vi: "Đây là phần khiến bài SLR của bạn nhận được hàng trăm lượt trích dẫn: mỗi nghiên cứu sinh đọc bài của bạn sẽ tìm thấy ngay đề tài luận án tiếp theo!",
            en: "A rich Future Agenda table is what drives hundreds of citations—every PhD reader should walk away with a concrete dissertation blueprint",
            zh: "扎实的未来议程矩阵是综述斩获数百次引用的核心引擎——让每位读完文章的博士生都能从中直接找到值得深挖的课题蓝图",
          },
        ],
        deskRejectRedFlag: {
          vi: "Phần Future Research chỉ viết vỏn vẹn 2 đoạn ngắn khuyên 'tương lai nên thu thập mẫu lớn hơn ở nhiều nước hơn'.",
          en: "Treating Future Research as a two-paragraph afterthought saying 'future studies should use larger longitudinal samples.'",
          zh: "把未来研究展望草草写成两小段“未来应扩大样本量并开展跨国纵向追踪”的敷衍套话。",
        },
        dictionarySlugs: ["falsificationism", "research-gap"],
      },
    ],
  },
];

export interface AcademyTemplateDoc {
  id: string;
  categoryBadge: TriText;
  title: TriText;
  description: TriText;
  filename: string;
  markdownContent: TriText;
  dictionarySlugs: string[];
}

export const ACADEMY_TEMPLATES: AcademyTemplateDoc[] = [
  {
    id: "tpl-research-proposal",
    categoryBadge: {
      vi: "Đề cương Khóa luận / Thạc sĩ / Tiến sĩ",
      en: "Thesis & Dissertation Proposal",
      zh: "本硕博学位论文开题报告",
    },
    title: {
      vi: "Mẫu Đề cương Nghiên cứu Khoa học Chuẩn Quốc tế (Kèm Ma trận Nhất quán Dọc)",
      en: "Standard Research Proposal Blueprint (With Vertical Alignment Matrix)",
      zh: "国际标准科研开题报告蓝图（含纵向对齐核验矩阵）",
    },
    description: {
      vi: "Khung đề cương 7 mục giúp khóa chặt sự khớp nối giữa Vấn đề -> Khoảng trống -> Câu hỏi/Giả thuyết -> Thang đo/Cỡ mẫu Power -> Mô hình Ước lượng.",
      en: "7-section proposal template enforcing vertical alignment across Problem -> Gap -> RQs/Hypotheses -> Power & Measures -> Estimation Strategy.",
      zh: "七模块标准化开题模板，强制锁定“问题 -> 理论缺口 -> 假设 -> 事前功效与量表 -> 估计策略”纵向逻辑对齐。",
    },
    filename: "research-proposal-blueprint.md",
    markdownContent: {
      vi: `# ĐỀ CƯƠNG NGHIÊN CỨU KHOA HỌC (RESEARCH PROPOSAL)

## 1. Tên Đề tài Dự kiến
- **Tiếng Việt:** [Nêu rõ Biến chính / Cơ chế / Điều kiện biên & Bối cảnh]
- **Tiếng Anh:** [Crisp 12-16 word informative academic title]

## 2. Đặt Vấn đề & Khoảng trống Lý thuyết (Problem & Theoretical Gap)
- **Hiện tượng & Cuộc đối thoại học thuật (Who cares?):** ...
- **Những gì tài liệu trước đã biết (What we know):** ...
- **Mâu thuẫn / Hộp đen cơ chế chưa có lời giải (Theoretical Gap — tránh chỉ nêu 'chưa ai làm ở...'):** ...
- **Đóng góp dự kiến (2–3 đóng góp lý thuyết + hàm ý thực tiễn):** ...

## 3. Câu hỏi Nghiên cứu & Giả thuyết (RQs & Hypotheses)
- **RQ1:** ...
- **RQ2:** ...
- **Lý thuyết nền tảng (Theoretical Lens):** [VD: Signaling Theory / COR Theory / Institutional Theory]
- **Các Giả thuyết (H1, H2, H3 — phát biểu rõ chiều dấu +/- và cơ chế):** ...

## 4. Ma trận Nhất quán Dọc (Vertical Alignment Matrix)
| Câu hỏi (RQ) | Giả thuyết | Khái niệm & Nguồn Thang đo gốc | Thiết kế Dữ liệu & Cỡ mẫu (Power) | Phép Kiểm định / Mô hình |
| :--- | :--- | :--- | :--- | :--- |
| RQ1 | H1, H2 | [Tên thang đo, Tác giả (Năm), số items] | [Khảo sát 2 đợt / Panel, N >= ...] | [PLS-SEM / CB-SEM / DID] |
| RQ2 | H3 (Điều tiết) | [Biến điều tiết W] | [Quy tắc cỡ mẫu tương tác] | [Two-stage / Floodlight JN] |

## 5. Thiết kế Nghiên cứu, Chọn mẫu & Kiểm soát Thiên lệch
- **Chiến lược thu thập dữ liệu & Quần thể mục tiêu:** ...
- **Tính toán cỡ mẫu tiền định (A-priori Power Analysis):** [α = .05, Power = .80/.90, Effect size = ... => N tối thiểu = ...]
- **Kiểm soát Common Method Bias / Nội sinh (Endogeneity):** ...

## 6. Đạo đức Nghiên cứu & Khoa học Mở (IRB & Open Science)
- **Cam kết ẩn danh, đồng thuận tham gia (Informed Consent) & Tiền đăng ký OSF:** ...

## 7. Kế hoạch Tiến độ & Tài liệu Tham khảo Cốt lõi (APA 7th)
- [Liệt kê 15–25 bài báo gốc chuẩn Scopus Q1 / SSCI có đầy đủ DOI]
`,
      en: `# SCIENTIFIC RESEARCH PROPOSAL BLUEPRINT

## 1. Working Manuscript / Thesis Title
- **Title (12-16 words):** [Focal Mechanism / Construct Relationship + Boundary Condition]

## 2. Introduction & Theoretical Problematization
- **Hook & Scholarly Conversation (Who cares?):** ...
- **Consensus Baseline (What do we know?):** ...
- **Theoretical Tension / Black-Box Gap (What don't we know & why does it matter?):** ...
- **Intended Theoretical Contributions (2-3 explicit contributions to named streams):** ...

## 3. Theoretical Framework & Hypotheses
- **Overarching Theoretical Lens:** [e.g., Resource-Based View / Social Exchange / Signaling Theory]
- **Hypotheses / Open Process RQs:**
  - **H1 (Main / Direct Path):** ...
  - **H2 (Mediating Mechanism):** ...
  - **H3 (Boundary Condition / Moderator):** ...

## 4. Vertical Alignment Matrix
| Research Question | Hypothesis | Construct & Validated Scale Source | Sample & A-Priori Power N | Primary Estimator & Robustness |
| :--- | :--- | :--- | :--- | :--- |
| RQ1 | H1, H2 | [Author (Year), k items] | [2-wave dyadic / Panel, N >= ...] | [CB-SEM / PLS-SEM / Staggered DID] |
| RQ2 | H3 | [Moderator W] | [Interaction power calculation] | [Two-stage / Johnson-Neyman] |

## 5. Research Design, Sampling & Bias Mitigation
- **Target Population & Sampling Procedure:** ...
- **A-Priori Power Calculation:** [alpha = .05, Power = .80/.90, min effect = ... => Required N = ...]
- **Ex-Ante & Ex-Post Controls for Common Method Bias / Endogeneity:** ...

## 6. Ethics (IRB), AI Governance & Preregistration Plan
- **Informed Consent, Data Anonymization & OSF / AsPredicted Registry:** ...

## 7. Timeline & Core Anchor References (APA 7th with DOIs)
- [List 15-25 seminal & recent Q1 articles formatted in strict APA 7th]
`,
      zh: `# 科学研究开题报告标准蓝图（Research Proposal）

## 1. 拟定论文题目
- **中文题目：** [明确核心自变量、传导机制/边界条件与研究问题]
- **英文题目（12–16 词）：** [Focal Constructs + Mechanism / Boundary Condition]

## 2. 研究背景与理论问题化（Theoretical Problematization）
- **现实切入与核心学术对话（Who cares?）：** ...
- **既有文献共识基线（What we know）：** ...
- **理论悖论、实证冲突或黑箱机制缺口（避免仅写“某地尚未研究”）：** ...
- **预期理论增量（明确点出对 2–3 个细分文献流的拓展）：** ...

## 3. 理论框架与研究假设
- **核心理论透镜：** [如：资源保存理论 COR / 信号理论 / 制度理论]
- **正式假设推导（H1 主效应、H2 中介机制、H3 边界调节）：** ...

## 4. 研究纵向对齐核验矩阵（Vertical Alignment Matrix）
| 核心研究问题 | 对应假设 | 构念及成熟量表/数据源 | 抽样设计与事前功效样本量 N | 主估计模型与稳健性检验 |
| :--- | :--- | :--- | :--- | :--- |
| RQ1 | H1, H2 | [原作者 (年份)，题项数] | [两波次时滞 / 面板，N >= ...] | [PLS-SEM / CB-SEM / 交错 DID] |
| RQ2 | H3 | [调节变量 W] | [交互效应样本量预算] | [两阶段法 / JN 泛光灯分析] |

## 5. 数据采集、功效计算与偏误控制策略
- **目标总体与抽样程序：** ...
- **事前统计功效计算（A-priori Power）：** [α = .05, Power = .80/.90, 最小效应量 = ... => 最低样本 N = ...]
- **共同方法偏差（CMB）或内生性（Endogeneity）事前与事后治理方案：** ...

## 6. 科研伦理（IRB）、开放科学预注册与 AI 合规声明
- **知情同意、隐私去标识化及 OSF 预注册计划：** ...

## 7. 研究进度规划与核心奠基参考文献（APA 7th 附 DOI）
- [列出 15–25 篇带真实 DOI 的领域奠基文献与近三年顶刊代表作]
`,
    },
    dictionarySlugs: ["research-proposal", "finer-criteria"],
  },
  {
    id: "tpl-imrad-skeleton",
    categoryBadge: {
      vi: "Bản thảo Bài báo Q1 / SSCI",
      en: "Q1 Journal Manuscript",
      zh: "Q1 国际期刊手稿架构",
    },
    title: {
      vi: "Bộ Khung Xương Sống Bài báo Thực nghiệm IMRaD Chuẩn Q1 (Ngân sách 9.000 Từ)",
      en: "Q1 Empirical IMRaD Manuscript Skeleton (With 9,000-Word Budget)",
      zh: "Q1 实证论文 IMRaD 篇章骨架（附 9,000 词篇幅分配预算）",
    },
    description: {
      vi: "Dàn ý từng đoạn văn kèm tỷ lệ phân bổ số từ chuẩn từ Mở bài 5 bước của Grant & Pollock đến Thảo luận và Khai báo CRediT / AI.",
      en: "Paragraph-by-paragraph Q1 manuscript outline from Grant & Pollock's 5-move Introduction to Robustness, Discussion, and Disclosures.",
      zh: "精确到自然段的顶刊写作大纲：从引言五步法、假设推导、稳健性检验一直到 CRediT 与 AI 披露声明。",
    },
    filename: "q1-imrad-manuscript-skeleton.md",
    markdownContent: {
      vi: `# DÀN Ý BÀI BÁO THỰC NGHIỆM CHUẨN TẠP CHÍ Q1 (~9.000 TỪ)

## Title & Structured Abstract (200–250 từ)
- Câu 1: Nghịch lý / Bài toán lý thuyết trọng tâm.
- Câu 2: Khung lý thuyết nền & Mô hình đề xuất.
- Câu 3: Dữ liệu, Cỡ mẫu N & Chiến lược kiểm định.
- Câu 4: Kết quả chính & Điều kiện biên.
- Câu 5: Đóng góp lý thuyết cốt lõi.

## 1. Introduction (1.100 – 1.300 từ | 5 Đoạn chuẩn Grant & Pollock)
- Đoạn 1 (Who cares?): Hiện tượng quan trọng & Cuộc đối thoại học thuật trên tạp chí mục tiêu.
- Đoạn 2 (What we know): Những kết luận đã được giới học giả đồng thuận.
- Đoạn 3 (Theoretical Tension / Gap): Mâu thuẫn chưa giải quyết được hoặc giả định ngầm cần thách thức.
- Đoạn 4 (Our Approach): Lý thuyết nền + Thiết kế dữ liệu/định danh giải quyết lỗ hổng ra sao.
- Đoạn 5–7 (3 Numbered Contributions): Nêu rõ 3 đóng góp lý thuyết cho các dòng tài liệu cụ thể.

## 2. Theoretical Background & Hypotheses (2.200 – 2.500 từ)
- 2.1 Lý thuyết nền tảng & Khung khái niệm tổng thể (Hình 1).
- 2.2 Lập luận cơ chế cho H1 (Direct / Main mechanism).
- 2.3 Lập luận cơ chế cho H2 (Mediating pathway).
- 2.4 Lập luận điều kiện biên cho H3 (Moderating contingency).

## 3. Methodology & Identification Strategy (1.800 – 2.000 từ)
- 3.1 Bối cảnh mẫu, Quy trình thu thập & A-priori Power Analysis.
- 3.2 Đo lường biến số / Thang đo gốc & Kiểm định Back-translation.
- 3.3 Chiến lược kiểm soát Common Method Bias / Endogeneity.

## 4. Empirical Results & Robustness Checks (1.800 – 2.000 từ)
- 4.1 Thống kê mô tả, Tương quan & Độ giá trị đo lường (CR, AVE, HTMT).
- 4.2 Kết quả kiểm định giả thuyết chính (kèm 95% CI & Effect sizes).
- 4.3 Kiểm định độ vững (Robustness: PLSpredict / Gaussian Copula / Placebo / HonestDiD).

## 5. Discussion & Conclusion (1.700 – 1.900 từ)
- 5.1 Đóng góp Lý thuyết (Đối thoại ngược lại với 3 mục tiêu ở Introduction).
- 5.2 Hàm ý Quản trị / Chính sách (Bám sát điều kiện biên thực nghiệm).
- 5.3 Hạn chế & Chương trình Nghiên cứu Tương lai.

## Mandatory Declarations
- CRediT Authorship Contribution Statement
- Data & Code Availability (OSF / Zenodo Link)
- Declaration of Generative AI in Scientific Writing
`,
      en: `# Q1 EMPIRICAL MANUSCRIPT SKELETON (~9,000 WORDS)

## Title & 5-Sentence Abstract (200-250 words)
1. Theoretical puzzle & importance.
2. Guiding theoretical framework.
3. Sample design (N), waves/shock, and primary estimator.
4. Core main, mediating, and boundary findings with magnitudes.
5. Overarching theoretical contribution.

## 1. Introduction (1,100 - 1,300 words | Grant & Pollock 5-Move Arc)
- Para 1 (Hook): Phenomenon & target journal's scholarly conversation.
- Para 2 (Baseline): What extant literature already establishes.
- Para 3 (Tension): Unresolved puzzle, contradiction, or flawed assumption.
- Para 4 (Approach): How our theoretical lens and empirical design resolve the puzzle.
- Para 5-7 (Contributions): Three explicit theoretical contributions naming exact streams.

## 2. Theory and Hypotheses (2,200 - 2,500 words)
- 2.1 Overarching Theoretical Lens & Conceptual Model (Figure 1).
- 2.2 Direct / Baseline Mechanism (H1).
- 2.3 Mediating Transmission Mechanism (H2).
- 2.4 Boundary Condition / Contingency Moderator (H3).

## 3. Research Design and Methodology (1,800 - 2,000 words)
- 3.1 Sample, Data-Collection Waves, Attrition & A-Priori Power Sizing.
- 3.2 Construct Operationalization & Scale Provenance.
- 3.3 Identification Strategy & Common Method Bias / Endogeneity Controls.

## 4. Empirical Results and Robustness (1,800 - 2,000 words)
- 4.1 Descriptives, Correlations & Measurement Validity (CR, AVE, HTMT).
- 4.2 Hypothesis Testing (Exact p-values, 95% CIs, Effect Sizes, Floodlight plots).
- 4.3 Robustness & Sensitivity Suite (PLSpredict / Copula / Placebo / HonestDiD).

## 5. Discussion (1,700 - 1,900 words)
- 5.1 Theoretical Implications (Closing the loop to Section 1).
- 5.2 Boundary-Aware Managerial / Policy Implications.
- 5.3 Methodological Limitations & Concrete Future Research Directions.

## Compliance & Open Science Statements
- CRediT Authorship Taxonomy · OSF Replication URI · Responsible AI Disclosure
`,
      zh: `# Q1 国际期刊实证手稿标准骨架（约 9,000 词预算）

## 标题与五句式摘要（200–250 词）
1. 理论悖论与研究重要性；2. 核心理论透镜；3. 样本规模（N）、采集波次与主估计方法；4. 关键主效应、中介与边界发现；5. 核心理论增量。

## 1. 引言 Introduction（1,100–1,300 词 | 黄金五步法）
- 第 1 段（切入）：重要现象与目标期刊近期学术对话。
- 第 2 段（已知基线）：既有研究已确立的学术共识。
- 第 3 段（理论张力）：尚未解决的实证冲突、黑箱机制或隐含假设盲区。
- 第 4 段（本文方案）：本文理论视角与实证识别设计如何破解上述难题。
- 第 5–7 段（三大贡献）：分段明确阐述对三个具体细分文献流的理论推进。

## 2. 理论背景与假设推导（2,200–2,500 词）
- 2.1 核心理论框架与概念模型总图（Figure 1）。
- 2.2 直接作用机制推导（H1）。
- 2.3 中介传导路径推导（H2）。
- 2.4 权变边界调节条件推导（H3）。

## 3. 研究设计与识别方法（1,800–2,000 词）
- 3.1 样本来源、多波次采集程序与事前统计功效计算。
- 3.2 变量测量、成熟量表回译与控制变量依据。
- 3.3 共同方法偏差（CMB）或内生性（Endogeneity）识别控制策略。

## 4. 实证结果与稳健性检验（1,800–2,000 词）
- 4.1 描述统计、相关性与测量信效度（CR、AVE、HTMT）。
- 4.2 假设检验结果（精确 p 值、95% 置信区间、效应量与交互泛光灯图）。
- 4.3 稳健性与敏感性检验（PLSpredict / 高斯 Copula / 安慰剂 / HonestDiD）。

## 5. 讨论与结论（1,700–1,900 词）
- 5.1 理论启示（与引言承诺的三大贡献闭环呼应）。
- 5.2 基于实证边界条件的管理或政策实践建议。
- 5.3 研究局限与可操作的未来研究方向。

## 出版合规声明
- CRediT 作者贡献声明 · OSF 数据代码复现链接 · 生成式 AI 使用合规披露
`,
    },
    dictionarySlugs: ["imrad-structure", "jars-quant-reporting-standards"],
  },
  {
    id: "tpl-synthesis-matrix",
    categoryBadge: {
      vi: "Tổng quan Tài liệu & SLR",
      en: "Literature Review & SLR",
      zh: "文献综述与概念矩阵",
    },
    title: {
      vi: "Ma trận Tổng hợp Tài liệu Theo Trục Khái niệm & TCCM (Webster & Watson)",
      en: "Concept-Centric Literature Synthesis & TCCM Matrix (Webster & Watson)",
      zh: "概念导向文献综合矩阵与 TCCM 编码表（Webster & Watson 规范）",
    },
    description: {
      vi: "Bảng trích xuất chuẩn giúp chuyển từ đọc tóm tắt rời rạc từng bài sang tổng hợp phê phán theo Lý thuyết – Bối cảnh – Biến số – Phương pháp – Lỗ hổng.",
      en: "Structured extraction matrix transforming scattered paper notes into a concept-centric TCCM synthesis.",
      zh: "帮助研究者告别流水账读书笔记，按“理论—情境—构念机制—方法识别—局限缺口”高效沉淀文献。",
    },
    filename: "literature-tccm-synthesis-matrix.md",
    markdownContent: {
      vi: `# MA TRẬN TỔNG HỢP TÀI LIỆU CHUẨN TCCM & CONCEPT-CENTRIC

## Bảng 1. Trích xuất Chi tiết Từng Công trình Gốc
| Mã bài (Tác giả, Năm, Tạp chí) | Lý thuyết nền (Theory) | Bối cảnh & Mẫu (Context & N) | Biến X -> Trung gian M / Điều tiết W -> Y | Phương pháp & Định danh | Phát hiện chính & Hạn chế bỏ ngỏ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [Author (2024), JAMS] | [COR Theory] | [320 cặp NV-Sếp, Mỹ] | [X -> M1 -> Y; W1 điều tiết] | [3-wave PLS-SEM] | [M1 âm, chưa xét cơ chế cảm xúc M2] |
| [Author (2025), SMJ] | [Signaling] | [Panel 1.400 DN, 2015-2023] | [Policy X -> Cost of Debt Y] | [Staggered DID] | [Giảm 18 bps, thiếu DN nhỏ chưa niêm yết] |

## Bảng 2. Ma trận Theo Trục Khái niệm (Webster & Watson, 2002)
| Bài báo | Khái niệm / Chủ đề A | Khái niệm / Chủ đề B | Cơ chế Trung gian C | Điều kiện Biên D | Định danh Nhân quả |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Author 1 (2023) | x | x | - | - | - |
| Author 2 (2024) | x | - | x | x | - |
| **Nghiên cứu của chúng tôi** | **x** | **x** | **x** | **x** | **x** |
`,
      en: `# CONCEPT-CENTRIC & TCCM LITERATURE SYNTHESIS MATRIX

## Table 1. Study-Level TCCM Extraction Grid
| Study (Author, Year, Outlet) | Theoretical Lens (T) | Context & Sample (C) | Focal X -> M / W -> Y (C) | Method & Identification (M) | Key Finding & Unresolved Limitation |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [Author (2024), JAMS] | [COR Theory] | [N = 320 dyads, US] | [X -> M1 -> Y; mod W1] | [3-wave PLS-SEM] | [Negative M1 path; omits affective M2] |
| [Author (2025), SMJ] | [Signaling] | [1,400 firms, 2015-23] | [Shock X -> Outcome Y] | [Staggered DID] | [-18 bps spread; omits private SMEs] |

## Table 2. Concept-Centric Positioning Matrix (Webster & Watson, 2002)
| Study | Construct Stream A | Construct Stream B | Competing Mechanism C | Boundary Moderator D | Causal Identification |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Author 1 (2023) | x | x | - | - | - |
| Author 2 (2024) | x | - | x | x | - |
| **Present Study** | **x** | **x** | **x** | **x** | **x** |
`,
      zh: `# 概念导向文献整合矩阵与 TCCM 提取表

## 表 1：单篇核心文献 TCCM 结构化提取表
| 文献（作者, 年份, 期刊） | 理论透镜 (Theory) | 情境与样本 (Context) | 核心变量链 X -> M / W -> Y | 方法与因果识别 (Method) | 核心发现与遗留局限 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [Author (2024), JAMS] | [资源保存 COR] | [320 对上下级配对] | [X -> M1 -> Y；调节 W1] | [三波次 PLS-SEM] | [证实损耗路径，未考察增益路径 M2] |
| [Author (2025), SMJ] | [信号理论] | [1,400 家上市公司面板] | [政策冲击 X -> 融资成本 Y] | [交错双重差分 DID] | [利差下降 18 bps，缺乏非上市中小企业] |

## 表 2：概念轴线定位对比表（Webster & Watson, 2002 范式）
| 代表性文献 | 构念维度 A | 构念维度 B | 竞争中介机制 C | 权变边界条件 D | 严格因果识别 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| 前人研究 1 (2023) | x | x | - | - | - |
| 前人研究 2 (2024) | x | - | x | x | - |
| **本文研究定位** | **x** | **x** | **x** | **x** | **x** |
`,
    },
    dictionarySlugs: ["tccm-framework", "systematic-literature-review"],
  },
  {
    id: "tpl-cover-letter",
    categoryBadge: {
      vi: "Nộp Bài Tạp chí Quốc tế",
      en: "Journal Submission",
      zh: "期刊投稿信（Cover Letter）",
    },
    title: {
      vi: "Mẫu Thư Gửi Tổng Biên tập (Cover Letter to Editor-in-Chief) Chuẩn Q1",
      en: "Q1 Editor-in-Chief Submission Cover Letter Template",
      zh: "致国际 Q1 期刊主编标准投稿信（Cover Letter）模板",
    },
    description: {
      vi: "Thư ngỏ 1 trang chứng minh sự ăn khớp trực tiếp với tạp chí mục tiêu, tóm lược đóng góp lý thuyết và cam kết đạo đức COPE / AI.",
      en: "Crisp one-page cover letter demonstrating journal fit, core theoretical advance, and COPE ethical/originality compliance.",
      zh: "一页纸高水准英文/双语投稿信结构：精准阐明期刊契合度、核心理论突破及原创性与伦理合规承诺。",
    },
    filename: "q1-editor-cover-letter.md",
    markdownContent: {
      vi: `# COVER LETTER TO THE EDITOR-IN-CHIEF

Dear Professor [Last Name of Editor-in-Chief],
Editor-in-Chief, *[Full Journal Name]*

We are pleased to submit our original manuscript entitled **"[Full Manuscript Title]"** for consideration for publication in *[Journal Name]*.

**Why This Manuscript Fits *[Journal Name]*:**
Recent conversations in *[Journal Name]*—including [Cite 2 recent papers from the target journal, Year]—have highlighted [state theoretical tension]. Our study directly advances this dialogue by [1-2 crisp sentences stating your core theoretical breakthrough].

**Methodological Rigor & Core Findings:**
To test our framework rigorously, we employ [e.g., a three-wave dyadic survey of N = 342 pairs / a staggered difference-in-differences natural experiment across N = ... / a multi-study experimental package]. Our analyses reveal that [state primary finding + boundary condition], robust to [name 2 key robustness checks].

**Ethical & Editorial Declarations:**
We confirm that this manuscript is original, is not under consideration elsewhere, and complies fully with COPE ethical guidelines, institutional IRB approval ([Protocol #...]), and *[Journal Name]*'s generative-AI disclosure policy. All authors have approved the submission and declare no conflicts of interest.

Thank you very much for your time and editorial consideration.

Sincerely,

**[Corresponding Author Name, PhD / Title]**
[Department, University / Institution]
[Institutional Email] · ORCID: [0000-0000-0000-0000]
`,
      en: `# COVER LETTER TO THE EDITOR-IN-CHIEF

Dear Professor [Editor-in-Chief Surname],
Editor-in-Chief, *[Full Target Journal Name]*

We are pleased to submit our original manuscript entitled **"[Full Manuscript Title]"** for exclusive consideration at *[Journal Name]*.

**Journal Fit & Theoretical Advance:**
Recent scholarship in *[Journal Name]* (e.g., [Author A, 2024; Author B, 2025]) has called for deeper insight into [core puzzle]. Addressing this tension, we draw on [Theoretical Lens] to demonstrate how and when [1-2 sentences articulating your core theoretical contribution].

**Empirical Design & Key Insights:**
Leveraging [e.g., a preregistered 3-study experimental sequence / multi-wave dyadic data / Callaway-Sant'Anna staggered DID on N = ...], we establish that [headline empirical finding and economic/effect magnitude], supported by extensive sensitivity checks ([e.g., HonestDiD / PLSpredict / Gaussian Copula]).

**Originality & Ethics Compliance:**
This work is original, neither published nor under review elsewhere, and adheres strictly to COPE standards, IRB human-subjects approval ([Ref #]), and *[Journal Name]*'s Open Science and AI disclosure guidelines. All co-authors approve this submission and report no competing interests.

Thank you for your time and consideration.

Respectfully yours,

**[Corresponding Author Name, Academic Rank]**
[Affiliation & Official Email] · ORCID: [0000-0000-0000-0000]
`,
      zh: `# 致国际顶刊主编投稿信模板（Cover Letter to Editor-in-Chief）

*(注：国际英文期刊投稿信统一使用正式学术英文撰写，以下为附带中文结构导航的标准模板)*

Dear Professor [主编姓氏],
Editor-in-Chief, *[目标期刊全称]*

**[第一段：正式提交声明]**
We are pleased to submit our original manuscript entitled **"[论文完整英文标题]"** for exclusive consideration for publication in *[目标期刊全称]*.

**[第二段：期刊契合度与核心理论贡献——点名引用该刊近两年 2 篇代表作]**
Recent conversations in *[目标期刊名称]* (e.g., [该刊作者 A, 2024; 作者 B, 2025]) have emphasized the unresolved tension surrounding [核心理论难题]. Building on [核心理论名称], our study advances this stream by revealing [用 1–2 句话凝练概括本文原创机制与边界条件].

**[第三段：方法学严谨性与核心发现]**
Empirically, we leverage [如：三波次配对调查 N = ... / 交错双重差分自然实验 / 预注册四实验序列] and demonstrate that [核心发现与效应量级], which remains robust across [列举 2 项关键稳健性检验，如 HonestDiD / PLSpredict / 安慰剂检验].

**[第四段：原创性、伦理审查与 AI 合规承诺]**
We confirm that this manuscript is original, not under review elsewhere, and fully compliant with COPE standards, IRB ethical approval, and *[期刊名]*'s AI disclosure policy. All authors approve the submission with no conflicts of interest.

Sincerely,
**[通讯作者姓名与职称]** · [所属高校院系与官方邮箱] · ORCID
`,
    },
    dictionarySlugs: ["desk-rejection-desk-reject", "ai-disclosure-statement"],
  },
  {
    id: "tpl-rebuttal-matrix",
    categoryBadge: {
      vi: "Phản hồi Phản biện (R&R)",
      en: "Major Revision Rebuttal",
      zh: "审稿返修回复矩阵（R&R）",
    },
    title: {
      vi: "Mẫu Ma trận Trả lời Phản biện Từng Điểm (Point-by-Point Response to Reviewers)",
      en: "Point-by-Point Response-to-Reviewers (R&R) Matrix Template",
      zh: "逐点回应审稿人意见（Point-by-Point R&R）自包含回复模板",
    },
    description: {
      vi: "Khuôn mẫu 3 tầng (Cảm ơn & Tóm tắt -> Hành động / Kiểm định mới -> Trích văn bản đã sửa kèm Trang/Dòng) giúp tối đa hóa cơ hội Accept.",
      en: "3-tier self-contained response template (Courteous Summary -> Concrete Action/New Test -> Verbatim Revised Excerpt with Page/Line).",
      zh: "三层自包含回复范式（致谢复述 -> 补充检验行动 -> 粘贴修改后正文并标明精确页码行号），显著提升录用率。",
    },
    filename: "point-by-point-rebuttal-matrix.md",
    markdownContent: {
      vi: `# RESPONSE TO EDITOR AND REVIEWERS
**Manuscript ID:** [JRNL-2026-XXXX.R1]
**Title:** "[Manuscript Title]"

Dear Associate Editor and Reviewers,
We sincerely thank the Editorial Team and the three anonymous reviewers for their constructive guidance. Below we provide (1) an Executive Summary Table of major revisions and (2) a self-contained, point-by-point response containing all new robustness tables and verbatim revised text (highlighted in blue in the R1 manuscript).

---
## Overview of Major Enhancements
| Core Theme Raised | Reviewers | Summary of New Empirical / Theoretical Action | Location in R1 |
| :--- | :---: | :--- | :--- |
| Potential Endogeneity / CMB | AE, R1, R2 | Added Gaussian Copula, Marker Variable & Oster bounds | Sec 4.3, Table 6 (pp. 21-22) |
| Clarifying Boundary Mechanism | R2 | Streamlined H3 derivation & added JN Floodlight plot | Sec 2.4 & Fig 2 (pp. 10, 19) |

---
## Detailed Responses to Reviewer 2

### Comment R2.1 — [Topic Label, e.g., Endogeneity Concern]
> *"[Paste verbatim quote of Reviewer 2's exact comment in italics]"*

**Response:**
Thank you for raising this important methodological point. We agree that ruling out unobserved confounding is essential. To address your concern thoroughly, we conducted two additional analyses:
1. **[Action 1]:** We estimated Oster's (2019) coefficient-stability bound (delta = 2.84 > 1.00 threshold), reported in new **Table 6, Panel A** below.
2. **[Action 2]:** We revised Section 4.3 to discuss identification boundaries transparently.

**Excerpt of Revised Text (Section 4.3, Page 21, Lines 14–26):**
> *"To assess sensitivity to unobserved confounders, we implement Oster's (2019) bounding procedure..."*
`,
      en: `# POINT-BY-POINT RESPONSE TO REVIEWERS (R&R)
**Manuscript ID:** [JRNL-2026-XXXX.R1]
**Title:** "[Manuscript Title]"

Dear Professor [Associate Editor Name] and Reviewers,
We are deeply grateful for the insightful roadmap provided in the decision letter. We have undertaken a comprehensive revision, summarized first in our Executive Roadmap Table and detailed point-by-point below with all new tables and verbatim manuscript excerpts embedded directly for your convenience.

---
## Executive Revision Summary Table
| Core Revision Theme | Raised By | Key Theoretical / Empirical Upgrade | R1 Manuscript Location |
| :--- | :---: | :--- | :--- |
| Identification & Endogeneity | AE, R2 | Added Oster (2019) bounds & placebo falsification | Section 4.3, Table 6 (pp. 21-22) |
| Continuous Moderator Test | R1, R2 | Replaced split with Johnson-Neyman Floodlight region | Section 4.2, Figure 2 (p. 19) |

---
## Responses to Reviewer 2

### Comment R2.1 — [Concise Topic Header]
> *"[Verbatim Reviewer Comment]"*

**Author Response:**
We appreciate this constructive critique and fully agree on the importance of verifying robustness here. In response, we executed two concrete upgrades:
1. **[New Empirical Check]:** [Summarize new test and embed summary numbers right here].
2. **[Manuscript Integration]:** We rewrote Section 4.3 to report these bounds explicitly.

**Verbatim Revised Excerpt (Section 4.3, Page 21, Lines 14–24):**
> *"[Paste exact revised paragraph so the reviewer need not search the main PDF]"*
`,
      zh: `# 审稿意见逐点回复矩阵模板（Point-by-Point R&R）
**稿件编号：** [JRNL-2026-XXXX.R1]

Dear Associate Editor and Reviewers,
*(第一部分：诚挚致谢并附上“重大修改总览导航表”，让副主编一眼掌控全局改进)*

## 重大修改总览表（Executive Summary of Revisions）
| 核心审稿关切主题 | 提出人 | 新增实证检验或理论重构动作 | R1 正文对应位置 |
| :--- | :---: | :--- | :--- |
| 内生性与遗漏变量敏感性 | AE, R2 | 新增 Oster (2019) 边界检验与安慰剂证伪 | 第 4.3 节，表 6（第 21–22 页） |
| 连续调节变量泛光灯检验 | R1, R2 | 改用 Johnson-Neyman 泛光灯显著域图 | 第 4.2 节，图 2（第 19 页） |

---
## 针对 2 号审稿人的逐点回复（Responses to Reviewer 2）

### Comment R2.1 — [简明标注该条意见主题]
> *“[完整原样粘贴审稿人该条英文原文，绝不删减篡改]”*

**Response（三段式标准应答）：**
1. **[致谢与共情复述]：** Thank you for highlighting this critical identification issue. We completely agree that...
2. **[实质改进与新增数据结果]：** To address this rigorously, we conducted [具体新增检验名称]. As shown in the embedded table below, our focal estimate remains highly stable...
3. **[直接粘贴修改后的正文段落并注明精确页码与行号]：**
**Revised Manuscript Excerpt (Section 4.3, Page 21, Lines 14–24):**
> *"[直接粘贴修改后的正文段落，做到回复信完全自包含]"*
`,
    },
    dictionarySlugs: [
      "rebuttal-response-to-reviewers",
      "manuscript-pre-submission-audit",
    ],
  },
];

export interface RubricChecklistItem {
  id: string;
  pillar: TriText;
  criterion: TriText;
  weight: number;
}

export const PRE_SUBMISSION_RUBRIC: RubricChecklistItem[] = [
  {
    id: "rub-01",
    pillar: {
      vi: "Lý thuyết & Gap",
      en: "Theory & Gap",
      zh: "理论与空白",
    },
    criterion: {
      vi: "Khoảng trống nghiên cứu vượt lên trên mức 'chưa ai làm ở địa phương X', chỉ rõ được mâu thuẫn cơ chế hoặc điều kiện biên lý thuyết.",
      en: "Research gap transcends geographical replication by articulating a clear mechanism puzzle or boundary-condition tension.",
      zh: "研究空白超越单纯地域复制，清晰揭示了既有文献的机制黑箱、实证冲突或理论边界条件。",
    },
    weight: 10,
  },
  {
    id: "rub-02",
    pillar: {
      vi: "Lý thuyết & Gap",
      en: "Theory & Gap",
      zh: "理论与空白",
    },
    criterion: {
      vi: "Mọi giả thuyết (hoặc câu hỏi quá trình) đều có cơ chế lý thuyết gốc bảo chứng và nhất quán với sơ đồ Khung Khái niệm.",
      en: "Every hypothesis is deduced from an overarching theoretical mechanism and aligns 1:1 with the Conceptual Framework figure.",
      zh: "每条研究假设均由明确的底层理论机制推演得出，且与概念模型图一一对应。",
    },
    weight: 10,
  },
  {
    id: "rub-03",
    pillar: {
      vi: "Lý thuyết & Gap",
      en: "Theory & Gap",
      zh: "理论与空白",
    },
    criterion: {
      vi: "Phần Introduction có tham gia đối thoại và trích dẫn các thảo luận gần đây (3–5 năm) trên chính tạp chí mục tiêu.",
      en: "The Introduction engages with and cites recent conversations (last 3–5 years) published in the target journal.",
      zh: "引言积极融入并引用了目标期刊近 3–5 年内的相关学术对话。",
    },
    weight: 8,
  },
  {
    id: "rub-04",
    pillar: {
      vi: "Thiết kế & Cỡ mẫu",
      en: "Design & Power",
      zh: "设计与功效",
    },
    criterion: {
      vi: "Đã tính toán và thuyết minh cỡ mẫu tiền định (A-priori Power Analysis / Inverse Square Root / Information Power) thay vì chọn mẫu cảm tính.",
      en: "Sample size is justified via formal a-priori power calculation (or qualitative Information Power/saturation tracking).",
      zh: "已通过正式的事前统计功效计算（或质性信息效能/饱和追踪表）严谨论证样本量充足性。",
    },
    weight: 8,
  },
  {
    id: "rub-05",
    pillar: {
      vi: "Thiết kế & Cỡ mẫu",
      en: "Design & Power",
      zh: "设计与功效",
    },
    criterion: {
      vi: "Các thang đo khảo sát đều kế thừa từ công trình gốc uy tín (có Back-translation) hoặc tuân thủ đủ quy trình chuẩn hóa thang đo mới.",
      en: "Constructs use peer-reviewed validated scales (with back-translation) or undergo full multi-sample psychometric validation.",
      zh: "所有构念均采用国际成熟验证量表（规范回译）或完整执行了多样本新量表开发验证程序。",
    },
    weight: 8,
  },
  {
    id: "rub-06",
    pillar: {
      vi: "Thiết kế & Cỡ mẫu",
      en: "Design & Power",
      zh: "设计与功效",
    },
    criterion: {
      vi: "Có biện pháp kiểm soát Common Method Bias (đa nguồn / tách đợt + Marker / Full VIF) hoặc chiến lược định danh chống Nội sinh rõ ràng.",
      en: "Includes explicit ex-ante/ex-post Common Method Bias controls or a credible causal identification strategy addressing endogeneity.",
      zh: "具备明确的事前/事后共同方法偏差（CMB）控制措施，或针对内生性的可靠因果识别设计。",
    },
    weight: 10,
  },
  {
    id: "rub-07",
    pillar: {
      vi: "Kiểm định & Độ vững",
      en: "Analysis & Robustness",
      zh: "检验与稳健性",
    },
    criterion: {
      vi: "Không mắc các lỗi cấm kỵ: không cắt trung vị biến liên tục (Median split), không dùng Stepwise p-value, không đưa Bad Controls hậu can thiệp.",
      en: "Free of banned practices: zero continuous median splits, zero automated stepwise selection, and zero post-treatment Bad Controls.",
      zh: "杜绝方法学红线：无连续变量中位数二分、无逐步回归钓取 p 值、无处理后坏控制变量。",
    },
    weight: 10,
  },
  {
    id: "rub-08",
    pillar: {
      vi: "Kiểm định & Độ vững",
      en: "Analysis & Robustness",
      zh: "检验与稳健性",
    },
    criterion: {
      vi: "Đã kiểm tra đầy đủ độ giá trị phân biệt hiện đại (HTMT < 0.85/0.90) hoặc giả định song song/mật độ (Event-study / HonestDiD / McCrary).",
      en: "Passes modern diagnostic gates: HTMT discriminant validity (for SEM) or Event-study/HonestDiD/McCrary checks (for causal designs).",
      zh: "全面通过现代诊断关卡：SEM 报告 HTMT 置信区间，因果设计报告事件研究图/HonestDiD/密度检验。",
    },
    weight: 8,
  },
  {
    id: "rub-09",
    pillar: {
      vi: "Kiểm định & Độ vững",
      en: "Analysis & Robustness",
      zh: "检验与稳健性",
    },
    criterion: {
      vi: "Có tiểu mục Kiểm định Độ vững (Robustness / Sensitivity / PLSpredict) chứng minh kết luận không phụ thuộc vào một cách ước lượng duy nhất.",
      en: "Features a dedicated Robustness / Sensitivity subsection (e.g., PLSpredict, alternative estimators, placebo tests, Oster bounds).",
      zh: "单列稳健性与敏感性检验专节（如 PLSpredict、替换估计量、安慰剂检验或遗漏变量边界）。",
    },
    weight: 8,
  },
  {
    id: "rub-10",
    pillar: {
      vi: "Trình bày & Đạo đức",
      en: "Reporting & Integrity",
      zh: "报告规范与诚信",
    },
    criterion: {
      vi: "Mọi kết quả thống kê tuân thủ JARS-Quant / APA 7th: có bậc tự do, p chính xác (không viết p = .000), Effect size và 95% CI khớp Statcheck.",
      en: "Statistical prose follows APA 7th & JARS-Quant (df, exact p without 'p = .000', effect sizes, 95% CIs) and passes Statcheck.",
      zh: "所有统计报告遵循 APA 7th 与 JARS-Quant（含自由度、精确 p 值、效应量与 95% CI）并通过 Statcheck 核验。",
    },
    weight: 8,
  },
  {
    id: "rub-11",
    pillar: {
      vi: "Trình bày & Đạo đức",
      en: "Reporting & Integrity",
      zh: "报告规范与诚信",
    },
    criterion: {
      vi: "100% tài liệu trích dẫn đã được đối chiếu PDF gốc và xác thực DOI thật (không có trích dẫn ảo giác từ AI hoặc bài đã bị Retract).",
      en: "100% of cited references have been verified against original PDFs and live DOIs (zero AI hallucinations or retracted papers).",
      zh: "100% 参考文献均已核对原文 PDF 与真实 DOI（零 AI 幻觉假引文、零已撤稿问题文献）。",
    },
    weight: 6,
  },
  {
    id: "rub-12",
    pillar: {
      vi: "Trình bày & Đạo đức",
      en: "Reporting & Integrity",
      zh: "报告规范与诚信",
    },
    criterion: {
      vi: "Đính kèm đầy đủ tuyên bố Đạo đức IRB, phân vai CRediT, liên kết dữ liệu/mã tái lập và Khai báo sử dụng AI minh bạch.",
      en: "Includes complete IRB ethics statement, CRediT roles, data/code availability statement, and transparent AI Disclosure.",
      zh: "完整配备 IRB 伦理审批说明、CRediT 作者角色、数据代码可用性声明及生成式 AI 合规披露。",
    },
    weight: 6,
  },
];

export interface VivaDefenseQaItem {
  id: string;
  level: AcademyLevel;
  question: TriText;
  hiddenIntent: TriText;
  answerStructure: TriText;
  trapToAvoid: TriText;
  dictionarySlug: string;
}

export const VIVA_DEFENSE_QA: VivaDefenseQaItem[] = [
  {
    id: "viva-01",
    level: "undergrad",
    question: {
      vi: "1. \"Đề tài này đã có rất nhiều người nghiên cứu trên thế giới rồi, vậy điểm mới thực sự của luận văn/khóa luận này nằm ở đâu?\"",
      en: "1. \"Dozens of prior studies have already examined X and Y—what is genuinely novel about your thesis?\"",
      zh: "1. “国内外已经有大量文献研究过 X 与 Y 的关系，你这篇论文真正的新意和增量究竟在哪里？”",
    },
    hiddenIntent: {
      vi: "Hội đồng muốn kiểm tra xem bạn có nắm rõ Khoảng trống lý thuyết (cơ chế trung gian / biến điều tiết mới) hay chỉ chép lại mô hình cũ đổi địa điểm khảo sát.",
      en: "Examiners test whether you can articulate a specific mechanism or boundary-condition extension rather than mere geographic re-testing.",
      zh: "答辩委员旨在考察你是否真正提炼出了机制或边界条件增量，还是仅仅把别人的旧模型换个地方重跑一遍。",
    },
    answerStructure: {
      vi: "Thừa nhận khiêm tốn dòng tài liệu nền tảng về mối quan hệ trực tiếp X -> Y -> Chỉ rõ 1 mâu thuẫn hoặc điều kiện biên chưa được giải quyết -> Nhấn mạnh biến Trung gian M hoặc biến Điều tiết W mới mà đề tài đưa vào để giải mã đặc thù của quần thể nghiên cứu.",
      en: "Acknowledge the established X -> Y baseline -> Pinpoint the unresolved tension or boundary condition -> Show how your specific mediator M or moderator W extends prior understanding.",
      zh: "先谦逊肯定前人确立的 X -> Y 基线共识 -> 精准指出既有文献未解的冲突或边界 -> 阐明本研究引入的新中介 M 或调节变量 W 如何深化了机制理解。",
    },
    trapToAvoid: {
      vi: "Tuyệt đối tránh trả lời cụt lủn: 'Dạ điểm mới là vì chưa có ai khảo sát tại công ty/quận này vào năm 2026 ạ!'",
      en: "Never reply: 'Nobody has surveyed this specific district in 2026 yet!' without explaining theoretical boundary relevance.",
      zh: "切忌仅回答：“因为以前没人调查过 2026 年这个地区的这家企业！”",
    },
    dictionarySlug: "research-gap",
  },
  {
    id: "viva-02",
    level: "undergrad",
    question: {
      vi: "2. \"Tại sao bạn dùng chọn mẫu thuận tiện (Convenience sampling) N = 260 mà vẫn dám suy diễn kết quả cho toàn ngành?\"",
      en: "2. \"How can you justify generalizing your findings when you relied on non-probability convenience sampling (N = 260)?\"",
      zh: "2. “你采用的是非概率便利抽样（N = 260），凭什么认为所得结论具有代表性和推广价值？”",
    },
    hiddenIntent: {
      vi: "Kiểm tra sự trung thực khoa học về Độ giá trị ngoại tại (External validity) và cách bạn kiểm soát chất lượng mẫu phi xác suất.",
      en: "Tests your grasp of External Validity limits and quality-control safeguards in non-probability samples.",
      zh: "考察你对外部效度边界的清醒认识，以及在非概率抽样下采取了哪些质量控制补救措施。",
    },
    answerStructure: {
      vi: "Giải thích lý do thực tiễn không có khung danh sách tổng thể (Sampling frame) để bốc thăm xác suất -> Trình bày các lớp lọc nghiêm ngặt đã áp dụng (câu hỏi Screening đúng đối tượng, kiểm soát định mức Quota theo độ tuổi/khu vực khớp thống kê ngành, cỡ mẫu vượt ngưỡng G*Power) -> Ghi nhận rõ giới hạn khái quát hóa thống kê ở mục Hạn chế.",
      en: "Explain the absence of a complete population sampling frame -> Detail purposive screening filters, demographic quota matching against industry benchmarks, and a-priori power adequacy -> Candidly bound statistical generalization in Limitations.",
      zh: "客观说明缺乏完整总体抽样框的现实约束 -> 展示严格的资格筛查题、人口特征配额（Quota）对齐及事前功效达标证据 -> 在局限性中坦诚界定统计推广边界。",
    },
    trapToAvoid: {
      vi: "Đừng cố cãi rằng mẫu thuận tiện 260 người 'đại diện hoàn toàn 100% cho cả nước' — hội đồng đánh giá rất cao sự chính trực khiêm tốn!",
      en: "Never overclaim that a convenience sample is '100% nationally representative'—committee members reward methodological honesty.",
      zh: "切勿强辩便利样本“完全代表全国总体”——答辩委员会高度赞赏严谨诚实的边界意识。",
    },
    dictionarySlug: "external-validity",
  },
  {
    id: "viva-03",
    level: "masters",
    question: {
      vi: "3. \"Giả thuyết H3 của bạn không có ý nghĩa thống kê (p = .24) tức là mô hình thất bại phải không? Tại sao bạn không loại biến đó đi?\"",
      en: "3. \"Your Hypothesis H3 was non-significant (p = .24)—does that mean your model failed, and why didn't you drop that variable?\"",
      zh: "3. “你的假设 H3 检验结果不显著（p = .24），这是否意味着模型失败？为什么不干脆把这条路径删掉？”",
    },
    hiddenIntent: {
      vi: "Thử thách bản lĩnh đạo đức nghiên cứu (chống HARKing) và năng lực biện luận lý thuyết từ kết quả âm tính (Null findings).",
      en: "Tests scientific integrity (resisting HARKing) and theoretical maturity in interpreting non-significant results.",
      zh: "考验你的学术诚信（抵制事后删改假设 HARKing）以及对阴性/不显著结果的理论解释功力。",
    },
    answerStructure: {
      vi: "Khẳng định trong khoa học thực chứng, bác bỏ một giả thuyết được lập luận chặt chẽ KHÔNG phải thất bại mà là một phát hiện có giá trị (loại bỏ HARKing) -> Kiểm tra xem cỡ mẫu có đủ Power phát hiện hiệu ứng nhỏ không -> Đưa ra 2 lý giải lý thuyết sâu sắc vì sao trong bối cảnh/nhóm đối tượng này cơ chế H3 bị trung hòa (ví dụ: bị thay thế bởi kênh kỹ thuật số khác).",
      en: "Affirm that retaining non-significant a-priori hypotheses upholds integrity against HARKing -> Verify statistical power/MDE -> Offer substantive theoretical reasons why the effect is muted in this specific institutional or digital regime.",
      zh: "坚定阐明：如实保留不显著的先验假设正是恪守学术诚信、拒绝事后设假（HARKing）的体现 -> 排查统计功效（MDE）与测量信度 -> 深入剖析在本研究特定情境下该直接路径被其他机制替代或缓冲的学理原因。",
    },
    trapToAvoid: {
      vi: "Không đổ lỗi chung chung 'do đáp viên trả lời ẩu' (vì như vậy sẽ tự phủ nhận luôn cả các giả thuyết H1, H2 đang có ý nghĩa của chính bạn!).",
      en: "Never blame 'careless respondents'—doing so simultaneously invalidates your supported hypotheses H1 and H2!",
      zh: "切忌甩锅给“受访者乱填问卷”——那等于同时否定了你已经显著的 H1 和 H2 的数据可靠性！",
    },
    dictionarySlug: "harking-hypothesizing-after-results-are-known",
  },
  {
    id: "viva-04",
    level: "masters",
    question: {
      vi: "4. \"Tại sao bạn chọn chạy PLS-SEM thay vì CB-SEM (AMOS/lavaan) hoặc hồi quy OLS thông thường?\"",
      en: "4. \"Why did you choose PLS-SEM over covariance-based CB-SEM or standard OLS regression?\"",
      zh: "4. “你为什么选择运行 PLS-SEM，而不是采用协方差结构方程（CB-SEM）或传统多元回归？”",
    },
    hiddenIntent: {
      vi: "Kiểm tra xem bạn hiểu đúng bản chất phương pháp luận của PLS-SEM hay đang lặp lại những lời đồn sai lầm cũ kỹ.",
      en: "Checks whether you understand composite causal-predictive SEM versus repeating debunked 'small-sample' myths.",
      zh: "考察你是否真正掌握复合模型与因果预测定位，还是在盲目背诵已被学界淘汰的旧口诀。",
    },
    answerStructure: {
      vi: "So với OLS từng phương trình rời rạc: SEM ước lượng đồng thời toàn bộ mạng lưới đa tầng trung gian và xử lý sai số đo lường của biến tiềm ẩn. So với CB-SEM: dựa theo Hair et al. (2019, 2022), đề tài có cấu trúc phức tạp / chứa thang đo Formative (Composite) và đặt mục tiêu giải thích kết hợp dự báo ngoài mẫu (đã chứng minh qua chỉ số PLSpredict RMSE < LM).",
      en: "Over OLS: SEM simultaneously estimates multi-stage latent pathways accounting for measurement error. Over CB-SEM: per Hair et al. (2019, 2022), our model incorporates composite/formative constructs, complex mediation-moderation, and causal-predictive objectives validated via PLSpredict.",
      zh: "对比 OLS：SEM 能同时估计多层潜变量网络并剥离测量误差；对比 CB-SEM：依据 Hair 等（2019, 2022），本模型包含形成型复合构念、结构路径复杂且兼具因果解释与样本外预测目标（已通过 PLSpredict 验证）。",
    },
    trapToAvoid: {
      vi: "TUYỆT ĐỐI không trả lời: 'Vì mẫu của em nhỏ và dữ liệu không phân phối chuẩn nên em chọn PLS-SEM cho dễ ra kết quả!'",
      en: "NEVER answer: 'Because my sample was small and non-normal so PLS-SEM made significance easier!'",
      zh: "绝对不要回答：“因为我样本量太小且数据不正态，用 PLS-SEM 更容易跑出显著结果！”",
    },
    dictionarySlug: "partial-least-squares-sem-pls-sem",
  },
  {
    id: "viva-05",
    level: "masters",
    question: {
      vi: "5. \"Cả biến độc lập và biến phụ thuộc đều do cùng một người tự chấm điểm trên một phiếu khảo sát — làm sao tôi tin được kết quả này không phải do Common Method Bias?\"",
      en: "5. \"Both predictors and outcomes came from the same self-report respondent—how do we know your results aren't just Common Method Bias?\"",
      zh: "5. “自变量和因变量全都由同一名受访者在同一份问卷中自评，你如何证明显著结果不是共同方法偏差（CMB）造成的假象？”",
    },
    hiddenIntent: {
      vi: "Câu hỏi phản biện kinh điển số 1 đối với mọi luận văn/bài báo dùng dữ liệu khảo sát sơ cấp.",
      en: "The #1 universal examiner challenge for every survey-based empirical thesis and manuscript.",
      zh: "所有采用一手问卷调查数据的学位论文与期刊投稿必遭质询的头号高频问题。",
    },
    answerStructure: {
      vi: "Trình bày 2 lớp phòng thủ: (1) Thiết kế bảng hỏi tiền thu thập (ẩn danh tuyệt đối, đảo thang/tách khối tâm lý, cài câu lọc chú ý IRI, hoặc tách 2 đợt thời gian); (2) Kiểm định thống kê hậu thu thập vượt trên Harman (Full Collinearity VIF tối đa = ... < 3.3 theo Kock, 2015; biến Marker không làm đổi hệ số đường dẫn; hơn nữa hiệu ứng tương tác điều tiết bậc cao có ý nghĩa vốn về mặt toán học không thể do CMB tạo ra theo Siemsen, Roth & Oliveira, 2010!).",
      en: "Present a two-tier defense: (1) Ex-ante procedural design (anonymity, psychological/scale separation, attention checks, time lag); (2) Ex-post tests beyond Harman (Full Collinearity VIF < 3.3, Marker Variable invariance)—plus cite Siemsen et al. (2010), who mathematically proved that CMB can only deflate, NEVER artificially create, a significant quadratic or interaction effect!",
      zh: "展示双重防线：（1）事前程序控制（匿名承诺、心理与量表锚点隔离、注意力筛查或分波次采集）；（2）超越 Harman 的事后统计证据（全共线性 VIF < 3.3、标记变量稳健）——若模型含有显著调节交互项，更可援引 Siemsen 等（2010）的数学证明：同源偏差只会衰减而绝不可能凭空伪造出显著的交互效应！",
    },
    trapToAvoid: {
      vi: "Chỉ trả lời vỏn vẹn 'Em đã chạy Harman < 50% rồi' mà không biết định lý Siemsen et al. (2010) hay Full Collinearity VIF.",
      en: "Relying solely on 'Harman's single factor was 39%' without deeper procedural or VIF/interaction defenses.",
      zh: "仅单薄回答“我跑过 Harman 单因子不到 50%”，而不知晓全共线性 VIF 与 Siemsen（2010）交互项抗同源偏差定理。",
    },
    dictionarySlug: "common-method-bias",
  },
  {
    id: "viva-06",
    level: "phd",
    question: {
      vi: "6. \"Làm thế nào luận án của bạn loại trừ được khả năng Nhân quả ngược (Reverse causality) và Biến bỏ sót biến thiên theo thời gian?\"",
      en: "6. \"How does your identification strategy rule out reverse causality and time-varying omitted confounders?\"",
      zh: "6. “你的实证识别设计如何排除双向互为因果（Reverse causality）以及随时间变化的遗漏混杂变量？”",
    },
    hiddenIntent: {
      vi: "Kiểm tra chiều sâu tư duy Định danh Nhân quả (Causal Identification) ở cấp độ Tiến sĩ và Tạp chí Q1.",
      en: "Probes doctoral-level mastery of Causal Identification versus naive correlational interpretation.",
      zh: "直击博士阶段核心功底——考察因果识别严密性而非停留在相关性描述。",
    },
    answerStructure: {
      vi: "Vẽ rõ cơ chế đe dọa nội sinh cụ thể -> Trình bày chiến lược định danh chính (cú sốc ngoại sinh DID + kiểm định Event-study pre-trends phẳng để bác bỏ nhân quả ngược; hoặc Biến công cụ 2SLS thỏa mãn Effective F mạnh và biện luận thể chế Exclusion; hoặc Thí nghiệm thao túng trực tiếp X) -> Bổ sung kiểm định độ nhạy Oster (2019) / HonestDiD lượng hóa ngưỡng chịu đựng biến bỏ sót.",
      en: "Name the specific endogeneity threat -> Present your primary identification lever (exogenous DID shock with flat pre-trends ruling out reverse causality; institutional 2SLS IV; or randomized experimental Study 2) -> Quantify residual omitted-variable robustness via Oster (2019) delta or Cinelli-Hazlett bounds.",
      zh: "明确点出潜在内生性路径 -> 亮出核心识别武器（如外生政策 DID 配合平坦事前趋势排除反向因果；具备制度排他性的 2SLS 工具变量；或补充随机实验子研究） -> 辅以 Oster（2019）δ 边界定量证明结论对潜在遗漏混杂的高度稳健。",
    },
    trapToAvoid: {
      vi: "Tránh ngộ nhận rằng 'chỉ cần chạy Fixed Effects doanh nghiệp và lấy biến X trễ 1 năm (t-1)' là đã giải quyết xong 100% nội sinh!",
      en: "Do not claim that 'firm Fixed Effects plus lagging X by one year' magically solves all endogeneity (Bellemare et al., 2017).",
      zh: "切忌宣称“控制了个体固定效应并把自变量滞后一期就彻底解决了所有内生性”（参见 Bellemare 等, 2017 的批评）。",
    },
    dictionarySlug: "endogeneity",
  },
  {
    id: "viva-07",
    level: "phd",
    question: {
      vi: "7. \"Luận án của bạn ghép 3 lý thuyết lớn vào cùng một mô hình — các lý thuyết này có mâu thuẫn nhau về giả định bản chất con người/tổ chức không?\"",
      en: "7. \"You combine three different grand theories—are their underlying behavioral and ontological assumptions actually compatible?\"",
      zh: "7. “你的论文在同一框架中糅合了三个宏大理论，它们底层的行为假设与本体论前提是否存在内在冲突？”",
    },
    hiddenIntent: {
      vi: "Kiểm tra tính nhất quán triết học và lý thuyết (Theoretical coherence) — bẫy rất nhiều nghiên cứu sinh mắc phải khi 'ghép thập cẩm' lý thuyết.",
      en: "Tests epistemological and theoretical coherence (Okhuysen & Bonardi, 2011) against superficial 'kitchen-sink' theory bricolage.",
      zh: "考察多理论整合的学理相容性（Okhuysen & Bonardi, 2011），防范生硬拼凑“理论大杂烩”。",
    },
    answerStructure: {
      vi: "Xác định rõ 1 Lý thuyết Chủ đạo (Overarching primary lens) làm khung xương sống -> Giải thích lý thuyết thứ hai chỉ đóng vai trò bổ sung ở cấp độ điều kiện biên (Boundary lens), đồng thời đối chiếu 2 trục của Okhuysen & Bonardi (2011): độ gần gũi của hiện tượng giải thích và sự tương thích về giả định tính hợp lý của chủ thể (Bounded rationality).",
      en: "Designate ONE overarching primary theory as the explanatory spine -> Clarify how the secondary lens specifically governs the boundary moderator, demonstrating compatibility in rationality assumptions per Okhuysen & Bonardi (2011).",
      zh: "明确界定“一个主导核心理论”充当解释主干，次级理论仅用于界定特定权变边界条件；并参照 Okhuysen & Bonardi（2011）论证二者在有限理性等底层行为假设上的相容互补性。",
    },
    trapToAvoid: {
      vi: "Ghép một lý thuyết giả định con người thuần duy lý tối đa hóa lợi ích kinh tế cổ điển với một lý thuyết kiến tạo xã hội cực đoan mà không có cầu nối giải thích.",
      en: "Stitching hyper-rational neoclassical utility assumptions onto radical social-constructionist premises without theoretical bridging.",
      zh: "将完全理性经济人最大化假设与激进社会建构论生硬拼在同一回归模型中却毫无桥接说明。",
    },
    dictionarySlug: "critical-realism",
  },
  {
    id: "viva-08",
    level: "phd",
    question: {
      vi: "8. \"Nghiên cứu định tính của bạn chỉ phỏng vấn 26 người trong 4 tổ chức, làm sao có thể khái quát hóa thành lý thuyết khoa học được?\"",
      en: "8. \"Your qualitative study interviewed only 26 informants across 4 organizations—how can such a small sample build generalizable theory?\"",
      zh: "8. “你的质性研究仅访谈了 4 家组织的 26 位受访者，如此小的样本如何能够提炼出具有普适意义的科学理论？”",
    },
    hiddenIntent: {
      vi: "Phản biện mang lăng kính định lượng thử thách cơ sở nhận thức luận của nghiên cứu định tính.",
      en: "Classic positivist challenge testing whether a qualitative candidate understands Analytic Generalization and Transferability.",
      zh: "定量背景评委最常提出的跨范式挑战，考察你能否清晰阐明“分析性推广”的认识论根基。",
    },
    answerStructure: {
      vi: "Phân biệt dứt khoát nhưng lễ độ giữa Khái quát hóa Thống kê (Statistical generalization: suy diễn tần suất lên dân số) và Khái quát hóa Phân tích / Lý thuyết (Analytic generalization - Yin, 2018; Gioia et al., 2013): nhiều khái niệm nền tảng của khoa học quản trị sinh ra từ việc giải phẫu sâu các trường hợp điển hình giúp phát hiện CƠ CHẾ (How/Why) có tính khả chuyển cấu trúc (Structural transferability) sang mọi tổ chức chia sẻ cùng điều kiện biên tương đồng.",
      en: "Courteously distinguish Statistical Generalization (enumerating population frequencies) from Analytic Generalization (Yin, 2018; Gioia et al., 2013): deep immersion uncovers structural generative mechanisms ('how/why') transferable to any domain sharing similar boundary conditions.",
      zh: "礼貌而坚定地区分“统计推广（推断总体分布频率）”与“分析性推广（Yin, 2018; Gioia 等, 2013）”：质性深描旨在揭示底层生成机制与过程原理（How/Why），只要其他组织场域具备相似的结构性边界条件，该理论机制即具高度可迁移性。",
    },
    trapToAvoid: {
      vi: "Tuyệt đối không xin lỗi vì 'mẫu nhỏ N = 26' theo ngôn ngữ thống kê định lượng — hãy tự tin đứng vững trên hệ hình định tính và bảng theo dõi bão hòa mã!",
      en: "Never apologize for 'small sample N = 26' in positivist survey terms—stand firmly on theoretical sampling, triangulation, and saturation evidence!",
      zh: "绝不要用定量抽样口径为“样本只有 26 人”道歉——应自信立足于理论抽样、多源三角互证与编码饱和衰减证据！",
    },
    dictionarySlug: "theoretical-sampling",
  },
  {
    id: "viva-09",
    level: "q1-scholar",
    question: {
      vi: "9. \"Hiệu ứng của bạn có p = .003 trên mẫu 45.000 quan sát, nhưng hệ số R² tăng thêm chỉ 0.4% — liệu kết quả này có ý nghĩa thực chất hay chỉ là nhiễu mẫu cực lớn?\"",
      en: "9. \"With N = 45,000, your path has p = .003 yet incremental R-squared is 0.4%—is this substantively meaningful or trivial big-data noise?\"",
      zh: "9. “在 4.5 万条大样本下 p = .003 并不稀奇，但增量 R² 仅 0.4%——这究竟具有真实经济管理意义，还是仅仅是大样本放大出的微弱噪音？”",
    },
    hiddenIntent: {
      vi: "Kiểm tra khả năng lượng hóa Độ lớn Hiệu ứng Thực tiễn / Kinh tế (Practical & Economic Significance) vượt lên trên dấu sao p-value.",
      en: "Tests your ability to translate tiny R-squared increments into concrete economic, financial, or welfare magnitudes (Lin, Lucas, & Shmueli, 2013).",
      zh: "考察在大数据时代区分“统计显著性”与“实际经济管理重要性（Economic Magnitude）”的能力（Lin 等, 2013）。",
    },
    answerStructure: {
      vi: "Đồng ý rằng trên mẫu N lớn, p-value nhỏ không đủ khẳng định tầm quan trọng (Lin et al., 2013) -> Chuyển đổi ngay hệ số hồi quy sang đơn vị thực tế: 'Tăng 1 độ lệch chuẩn của X làm giảm xác suất vỡ nợ đi 14.5% so với mức trung bình mẫu, tương đương tiết kiệm X triệu USD chi phí vốn mỗi năm cho doanh nghiệp trung vị', đồng thời giải thích trong dữ liệu tài chính/hành vi nhiều nhiễu vĩ mô, R² thấp là bình thường khi định danh một cú sốc hẹp sạch.",
      en: "Agree per Lin et al. (2013) that p-values alone mislead in large N -> Translate the beta into concrete real-world units (e.g., '% change relative to baseline mean,' basis points, dollar savings, or events prevented) and note that clean causal shocks naturally explain a focused slice of noisy firm outcomes.",
      zh: "赞同在大样本下仅看 p 值易生误导（Lin 等, 2013）-> 立即将回归系数换算为直观现实量级（如“使发生率相对基期均值下降 14.5%，相当于中位企业每年节约融资成本 XX 万元”），并说明干净的外生局部冲击在嘈杂宏观结果中天然只解释特定因果切片而非全部总方差。",
    },
    trapToAvoid: {
      vi: "Chỉ lặp lại 'Nhưng p = .003 nhỏ hơn .01 nghĩa là rất có ý nghĩa rồi!' — đó là câu trả lời thiếu chiều sâu thống kê nhất.",
      en: "Merely repeating 'But p = .003 is under .01 so it is highly significant!'",
      zh: "切忌机械重复：“但 p = .003 已经小于 .01，说明极其显著了！”",
    },
    dictionarySlug: "effect-size",
  },
  {
    id: "viva-10",
    level: "q1-scholar",
    question: {
      vi: "10. \"Nếu hôm nay được cấp gấp đôi thời gian và kinh phí để làm lại nghiên cứu này từ đầu, bạn sẽ thay đổi một quyết định thiết kế nào nhất?\"",
      en: "10. \"If you had double the time and funding to redesign this research from scratch today, what single methodological change would you prioritize?\"",
      zh: "10. “如果今天给你翻倍的时间与经费重新设计这项研究，你最希望升级改进哪一项方法论决策？”",
    },
    hiddenIntent: {
      vi: "Câu hỏi kết thúc yêu thích của các Giáo sư phản biện nhằm đánh giá tư duy phản tư trưởng thành của một học giả độc lập.",
      en: "A classic closing examiner question gauging scholarly reflexivity, self-awareness, and forward vision.",
      zh: "答辩主席最喜爱的收官提问，旨在评估你作为独立学者的自我批判深度与研究视野。",
    },
    answerStructure: {
      vi: "Không tự hạ thấp làm sụp đổ độ tin cậy của công trình hiện tại, mà đề xuất một bước nâng cấp bổ trợ hoàn hảo theo hướng Tam giác đạc Đa phương pháp (ví dụ: 'Kết quả dữ liệu lưu trữ / khảo sát đa đợt hiện tại đã thiết lập vững chắc độ giá trị sinh thái ngoài thực địa; nếu có thêm nguồn lực, tôi sẽ bổ sung thêm một Thí nghiệm Hiện trường Ngẫu nhiên (Field RCT) can thiệp trực tiếp vào biến X để khóa chặt hoàn toàn cả độ giá trị nội tại lẫn ngoại tại').",
      en: "Without undermining the validity of your completed design, propose a complementary multi-method upgrade (e.g., pairing your high-external-validity archival/multi-wave study with an incentive-compatible Field RCT directly manipulating the mechanism).",
      zh: "在不否定现有研究可靠性的前提下，提出一项实现效度互补的进阶升级（例如：“现有纵向/多波次设计确保了良好的现实外部效度；若经费充裕，我将增设一项直接操纵核心中介机制的实地随机对照实验 Field RCT，构建完美的内外部效度闭环”）。",
    },
    trapToAvoid: {
      vi: "Trả lời kiêu ngạo 'Em thấy nghiên cứu đã hoàn hảo không cần sửa gì' HOẶC hoảng sợ tự thú nhận 'Dữ liệu hiện tại của em sai hết rồi'.",
      en: "Either arrogantly claiming 'Nothing, my study is flawless' OR panicking and invalidating your own completed thesis.",
      zh: "既不可傲慢宣称“完美无缺无需任何改进”，也切忌惊慌失措全盘否定自己已完成的核心结论。",
    },
    dictionarySlug: "internal-validity",
  },
];

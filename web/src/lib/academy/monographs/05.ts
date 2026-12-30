export default {
  abstract: {
    vi: "Khi một mô hình bỏ qua ngoại lệ trong một tập bài báo dài, việc tăng kích thước cửa sổ ngữ cảnh chưa chắc xử lý được nguyên nhân. Chuyên khảo phân tích đường đi của bằng chứng qua các bước đọc tệp, chọn đoạn, trả lời, gắn nguồn và hợp nhất nhiều lô. Bằng chứng từ các nghiên cứu về vị trí thông tin được đối chiếu với nghiên cứu về cấu trúc tài liệu, chất lượng tóm tắt và phương pháp chấm. Một thiết kế thử nghiệm xoay vị trí cho phép so sánh các lần chạy trên cùng câu hỏi mà vẫn giữ được dấu vết của từng nghiên cứu. Bài viết minh họa cách phân biệt lỗi quên một mệnh đề, lỗi gán nhầm tài liệu và lỗi phát sinh khi ghép bảng. Kết luận về kích thước lô cần căn cứ vào nhiệm vụ, hậu quả của lỗi bỏ sót và chi phí xác minh. Phép thử trên các tệp đã biết đáp án không thể tự bảo đảm độ bao phủ cho một kho mới.",
    en: "A missing exception in a long collection may originate in parsing, passage selection, answering, attribution or merging. This review contrasts positional effects with document structure, summary quality and evaluation choices. A rotation experiment keeps questions fixed while tracking evidence across runs. Worked cases separate omitted facts, incorrect attribution and merge errors. Batch size depends on the task, consequences of omissions and verification cost. Known-answer tests cannot guarantee coverage on a new collection.",
    zh: "长文中的遗漏可能源于解析、选段、回答、归属或合并。本文对照位置效应、文档结构、摘要质量及评价方法，通过位置轮换试验追踪相同问题的证据，区分事实遗漏、归属错误与合并错误。批量取决于任务、遗漏代价和核查成本，已知答案测试不能保证新语料覆盖。"
  },
  sections: [
    {
      id: "study-1",
      heading: {
        vi: "Thế nào là bỏ quên bằng chứng?",
        en: "What qualifies as missing evidence?",
        zh: "怎样界定证据遗漏？"
      },
      paragraphs: [
        {
          vi: "Giả sử nhóm có năm mươi bài nghiên cứu về tác động của học trực tuyến đến khả năng duy trì việc học. Nhóm muốn biết ba điều gồm số người còn tham gia ở tuần cuối, cách định nghĩa hoàn thành và trường hợp người học có thể trở lại sau khi tạm nghỉ. Một báo cáo về mức hài lòng có tên nền tảng và số người tham gia nhưng không có thông tin kết thúc khóa học. Đưa báo cáo này vào mẫu số khi tính tỷ lệ tìm đúng số người hoàn thành sẽ làm phép đo khó giải thích. Trước hết phải phân loại tài liệu có câu trả lời, tài liệu mô tả quy trình và tài liệu không đo kết quả đó.",
          en: "For fifty online-learning studies, distinguish final-week attendance, definitions of completion and return after a break. A satisfaction report may supply enrollment but no completion measure. Classify answerable documents, process reports and unmeasured outcomes before calculating retrieval performance.",
          zh: "以五十篇在线学习研究为例，区分末周参与、结业定义和休学后返回。满意度报告可能只有注册数。计算检索表现前区分可回答、流程说明和未测量情形。"
        },
        {
          vi: "Phép thử trong LongBench bao gồm nhiều nhiệm vụ và hai ngôn ngữ, cho thấy việc đánh giá tài liệu dài có thể rộng hơn câu hỏi tìm đúng một giá trị. Với một nghiên cứu giáo dục, có thể chia yêu cầu thành tìm số trực tiếp, nối hai bảng, so sánh điều kiện và viết nhận định có giới hạn. Một mô hình trả đúng số người ở tuần cuối chưa chắc hiểu được tác giả cho phép người nghỉ giữa kỳ quay lại hay không. Khi công bố kết quả đánh giá, ghi rõ nhóm nhiệm vụ nào thực sự được kiểm tra và những nhóm nào chưa được chấm (Bai et al., 2024).",
          en: "LongBench spans multiple tasks and two languages. Separate direct retrieval, linking tables, comparing conditions and qualifying conclusions. Finding a final count need not imply understanding reentry rules. Specify which skills were tested (Bai et al., 2024).",
          zh: "LongBench涵盖双语多任务。将直接查数、跨表关联、条件比较和限定结论分开评价。找对末周人数未必理解返校规则，应注明实际测试范围 (Bai et al., 2024)。"
        },
        {
          vi: "Một nghiên cứu về ảnh hưởng của thông tin gây nhiễu cho thấy nội dung giống nhau về nghĩa và vị trí của từ có thể làm mô hình dự đoán sai trong các bài thử được thiết kế. Một tập kiểm tra chỉ có các đoạn hoàn toàn khác chủ đề vì thế có thể bỏ qua tình huống khó nhất của người làm tổng quan. Hãy thử đặt cạnh nhau hai bài cùng trường, cùng học kỳ và cùng cỡ mẫu nhưng một bài báo cáo tỷ lệ hoàn thành môn học, bài kia đo tỷ lệ nộp bài tập. Nếu công cụ lấy đúng con số nhưng nhầm biến, cần chấm sai ở cấp độ nội dung (Pandia & Ettinger, 2021).",
          en: "Experiments with distractors implicate semantic similarity and word position. Pair two reports with the same school, semester and sample size but different outcomes such as course completion and assignment submission. A correct number attached to the wrong variable fails the content check (Pandia & Ettinger, 2021).",
          zh: "干扰研究发现语义相似和词语位置可能误导预测。可并列同校、同学期和同样本量但分别测量结业与作业提交的研究。数字正确而变量错误仍应判错 (Pandia & Ettinger, 2021)。"
        },
        {
          vi: "Trong thực hành, cần giữ cả những câu hỏi có đáp án “tài liệu không báo cáo”. Chẳng hạn, bài thứ mười lăm có số người hoàn thành nhưng không cho biết số trở lại sau khi nghỉ. Khi mô hình tự lấy hiệu giữa đầu kỳ và cuối kỳ để suy ra số người trở lại, phép tính đó không xác định được dòng ra vào trong kỳ. Hãy tạo hai lịch sử giả có cùng tổng đầu và cuối nhưng số người quay lại khác nhau. Nếu cả hai đều phù hợp dữ kiện bài báo, câu trả lời duy nhất có thể bảo vệ là chưa xác định được số lượt trở lại.",
          en: "Keep unanswerable questions. Beginning and ending counts cannot identify how many learners returned. Construct two histories with identical endpoints and different returns. If both fit the paper, the return count is unidentified.",
          zh: "保留无法回答的问题。期初和期末人数不能确定回归人数。构造起止相同而返回数不同的两种历史；若均符合资料，返回数就无法确定。"
        }
      ],
      leadAnswer: {
        vi: "Một nghiên cứu có thể vắng trong đoạn kết luận vì chưa được đọc, vì bị hiểu sai, hoặc vì không trả lời câu hỏi đang xét. Để gọi một trường hợp là bỏ sót, hãy xác định trước điều kiện nào khiến người đọc có lý do chờ đợi bằng chứng đó xuất hiện.",
        en: "An absent study may be unread, misinterpreted or irrelevant. Define when readers should expect its evidence before labeling an omission.",
        zh: "研究可能未被读取、遭到误解或与问题无关。先界定何时应当出现该证据，再判定是否遗漏。"
      }
    },
    {
      id: "study-2",
      heading: {
        vi: "Đừng nhầm vị trí của thông tin với tầm quan trọng",
        en: "Separating position from importance",
        zh: "区分位置与重要性"
      },
      paragraphs: [
        {
          vi: "Đối chiếu kết quả của Liu và cộng sự với cách đánh giá của Rahimi và cộng sự cho thấy vai trò của phương pháp chấm. Nhóm thứ nhất khảo sát nhiệm vụ tìm thông tin có vị trí thay đổi. Nhóm thứ hai chú ý việc bản tóm tắt có thể diễn đạt lại nội dung rất khác câu gốc và sử dụng căn chỉnh ngữ nghĩa. Một phép so chuỗi có thể bỏ qua đóng góp của phần giữa khi tác giả tóm tắt bằng lời khác. Hai nhóm kết quả đặt ra hai câu hỏi khác nhau về khả năng truy xuất chính xác và việc phân bổ nội dung trong một bản tóm lược (Liu et al., 2024; Rahimi et al., 2025).",
          en: "Liu and colleagues varied evidence positions. Rahimi and colleagues used semantic alignment to examine paraphrased contributions in summaries. Lexical overlap can miss middle content expressed differently. Precise retrieval and content allocation are distinct questions (Liu et al., 2024; Rahimi et al., 2025).",
          zh: "前者移动证据位置，后者用语义对齐追踪改写后进入摘要的内容。字面重合可能漏掉中段贡献。精确检索与摘要内容分配是不同问题 (Liu et al., 2024; Rahimi et al., 2025)。"
        },
        {
          vi: "SummEval tập hợp đánh giá từ nhiều người đọc cho các bản tóm tắt được tạo bằng nhiều mô hình. Kinh nghiệm có thể chuyển sang dự án học trực tuyến là tách tiêu chí trước khi chấm. Một bản viết súc tích và mạch lạc có thể không nói gì về việc quay lại sau tạm nghỉ. Một bảng liệt kê đủ điều kiện và mốc thời gian lại có thể khó đọc khi đứng một mình. Nếu gộp hai tiêu chí thành điểm cảm nhận duy nhất, nhóm không biết nên sửa yêu cầu trình bày hay sửa khâu lấy bằng chứng (Fabbri et al., 2021).",
          en: "SummEval collected judgments across models and readers. Separate readability and evidence coverage. A polished summary can omit reentry rules while a complete table may be hard to read. One global score cannot identify which stage to repair (Fabbri et al., 2021).",
          zh: "SummEval收集不同读者对多个模型摘要的评价。流畅的摘要可能漏掉复学条件，完整的表格则未必易读。应分开评分才能定位改进环节 (Fabbri et al., 2021)。"
        },
        {
          vi: "Khi điều quan trọng là giữ nguyên mối quan hệ, đối chiếu từ khóa còn có thể cho điểm cao cho một câu sai. “Người nghỉ vẫn được tính vào mẫu số” và “người nghỉ không được tính vào mẫu số” dùng phần lớn từ giống nhau. Maynez và cộng sự cho thấy trong nghiên cứu tóm tắt của họ, đánh giá liên quan đến suy diễn văn bản bám sát phán xét về độ trung thành hơn một số chỉ số thông dụng. Với quy tắc mẫu số, người đọc vẫn nên xem trực tiếp đoạn phương pháp và đánh dấu từ phủ định cùng điều kiện ngoại lệ (Maynez et al., 2020).",
          en: "Including versus excluding learners on leave differs by a negation. Maynez and colleagues found textual entailment measures better aligned with faithfulness judgments than some common metrics. Inspect the methods for the actual denominator and exceptions (Maynez et al., 2020).",
          zh: "休学者计入或不计入分母仅差否定词。摘要研究发现语义蕴含指标与忠实度判断更一致。仍需直接核对方法中的分母和例外 (Maynez et al., 2020)。"
        }
      ],
      leadAnswer: {
        vi: "Đầu và cuối một bài báo thường chứa tóm tắt và kết luận do tác giả chủ động lựa chọn. Nếu hệ thống ưu tiên các vị trí này trong bản tổng hợp tự do, người nghiên cứu chưa thể kết luận rằng công cụ mất khả năng đọc phần giữa. Cần một phép so sánh có kiểm soát.",
        en: "Abstracts and conclusions reflect author choices. Their frequent appearance in free summaries does not prove inability to read the middle. A controlled comparison is needed.",
        zh: "首尾的摘要和结论经过作者筛选。自由摘要偏向这些位置并不能证明模型读不到中间，需要受控比较。"
      }
    },
    {
      id: "study-3",
      heading: {
        vi: "Thiết kế phép xoay vị trí để loại trừ cách giải thích khác",
        en: "A rotation design for competing explanations",
        zh: "用轮换设计排除其他解释"
      },
      paragraphs: [
        {
          vi: "Chọn chín tài liệu có độ dài gần nhau, chia thành ba cụm A, B và C. Lần một đọc theo thứ tự A, B, C. Lần hai là B, C, A. Lần ba là C, A, B. Giữ nguyên thứ tự bên trong cụm. Với một câu hỏi riêng cho mỗi cụm, thiết kế này đưa từng cụm qua ba vị trí. Nó chưa làm thay đổi vị trí bên trong cụm và cũng chưa kiểm tra mọi thứ tự có thể của chín tài liệu. Nếu cần biết bằng chứng nằm ở đầu đoạn có lợi thế hay không, thiết kế thêm một vòng xoay ở cấp đoạn.",
          en: "Divide nine similar-length documents into A, B and C. Use ABC, BCA and CAB with fixed internal order and one target question per cluster. This rotates clusters but does not test internal position or all permutations. Run a second rotation for passages.",
          zh: "九篇长度相近的文档分为三组，按ABC、BCA、CAB轮换，每组一个问题，组内顺序固定。此法未检验组内位置或全部排列。片段位置需另做试验。"
        },
        {
          vi: "Vị trí nên được ghi theo cả số thứ tự tài liệu và khoảng cách tương đối trong chuỗi đầu vào. Một phụ lục dài bất thường ở bài đầu có thể đẩy bài thứ hai vào gần giữa cửa sổ. Hãy đếm lượng đầu vào trước đoạn mục tiêu theo cùng bộ tách từ của hệ thống nếu có thể, ghi cả phần hướng dẫn và ví dụ mẫu. Khi không nhìn thấy đầu vào thật của dịch vụ, mô tả cách ước lượng và tránh gắn cho tài liệu một vị trí chính xác hơn khả năng quan sát. Mục đích là giúp người khác hiểu biến nào thực sự thay đổi.",
          en: "Record both document rank and relative input distance. A long appendix can move paper two near the middle. Count instructions and examples using the model tokenizer where available. If the actual service input is hidden, describe the approximation.",
          zh: "记录文档序号与相对输入位置。长附录可能把第二篇推到中部。可用时按模型分词器计入指令和示例。实际输入不可见时说明估算方式。"
        },
        {
          vi: "Trong lúc xoay, giữ cố định cả ví dụ mẫu lẫn hình thức câu hỏi. Min và cộng sự thảo luận vai trò của không gian nhãn, phân bố đầu vào và định dạng trong học từ ví dụ. Chatterjee và cộng sự cho thấy các thay đổi về mẫu trình bày và cách diễn đạt có thể tác động khác nhau tùy nhiệm vụ. Nếu bản đầu yêu cầu “trả lời ngắn” còn bản cuối yêu cầu “nêu bằng chứng kèm trang”, so sánh vị trí đã bị lẫn với yêu cầu đầu ra. Dùng một bản chỉ dẫn được lưu nguyên văn cho cả ba lượt (Chatterjee et al., 2024; Min et al., 2022).",
          en: "Hold demonstrations and wording fixed. Min and colleagues discuss label space, input distribution and format. Chatterjee and colleagues show sensitivity to templates and paraphrase by task. Changing from short answers to page citations confounds position with output requirements (Chatterjee et al., 2024; Min et al., 2022).",
          zh: "固定示例与提问。相关研究讨论标签空间、输入分布、格式及不同任务对模板和改写的敏感性。从简答改为附页码会混淆位置与输出要求 (Chatterjee et al., 2024; Min et al., 2022)。"
        },
        {
          vi: "Mượn cách kiểm thử hành vi trong CheckList, tạo một cặp thử mà kết quả phải giữ nguyên và một cặp phải thay đổi. Đổi tên một trường hư cấu mà không đổi quy tắc hoàn thành thì số người đủ điều kiện phải giữ nguyên. Đổi quy tắc từ “tham dự ít nhất tám buổi” thành “tham dự hơn tám buổi” thì người dự đúng tám buổi phải đổi trạng thái. Nếu mô hình không đổi nhãn trong phép thử thứ hai, có thể nó chỉ đang sao chép một con số nổi bật. Các ca này giúp kiểm tra cách hiểu điều kiện bên cạnh việc tìm thấy câu (Ribeiro et al., 2020).",
          en: "Following CheckList, pair invariance with directional tests. Renaming a fictional school should preserve eligibility. Changing at least eight sessions to more than eight should exclude exactly-eight cases. An unchanged label can reveal number copying without understanding (Ribeiro et al., 2020).",
          zh: "借鉴行为测试，改校名不应影响资格，把至少八次改为超过八次则应排除恰好八次者。后一种标签不变可能意味着只复制数字 (Ribeiro et al., 2020)。"
        }
      ],
      leadAnswer: {
        vi: "Một phép xoay vị trí có ích khi mỗi tài liệu lần lượt đóng vai trò bằng chứng ở đầu, giữa và cuối nhưng các điều kiện khác được giữ ổn định. Viết trước đáp án và quy tắc chấm để người đánh giá không thay đổi tiêu chuẩn sau khi đã thấy đầu ra.",
        en: "Rotate each target through the beginning, middle and end while holding other conditions stable. Fix answers and scoring before inspecting outputs.",
        zh: "保持其他条件稳定，把目标资料依次放在首、中、尾。查看输出前固定答案与评分标准。"
      }
    },
    {
      id: "study-4",
      heading: {
        vi: "Chấm riêng con số, nguồn và ngoại lệ",
        en: "Grading values, sources and exceptions separately",
        zh: "分别评估数值、出处与例外"
      },
      paragraphs: [
        {
          vi: "Một phép kiểm tra dựa trên câu trả lời cuối có thể bỏ qua trường hợp hệ thống trả đúng nhờ một bài khác có cùng số liệu. Nghiên cứu của Banerjee và cộng sự về tạo sinh dựa trên bằng chứng cho thấy đánh giá chỉ nhìn đáp án có thể bỏ sót sai lệch về nguồn. Chẳng hạn, hai khóa học đều có 75 người hoàn thành nhưng quy mô ban đầu lần lượt là 100 và 150. Nếu mô hình dẫn nhầm tài liệu và người viết tự tính tỷ lệ từ nguồn ấy, kết quả có thể bị chuyển từ 75% xuống 50% (Banerjee et al., 2026).",
          en: "Answer-only evaluation can miss source errors, as Banerjee and colleagues discuss. Two courses both graduate 75 people, with initial cohorts of 100 and 150. A swapped source changes the derived completion rate from 75% to 50% (Banerjee et al., 2026).",
          zh: "只评最终答案可能漏掉归属错误。两个课程各75人结业，原人数为100和150。来源错配会让计算比例从75%变为50% (Banerjee et al., 2026)。"
        },
        {
          vi: "Khung quy thuộc nguồn AIS và nghiên cứu ALCE gợi ý kiểm tra đối chiếu độc lập từng phần cần xác nhận. Với bảng trích xuất, có thể lưu cả ô số liệu và dòng mô tả đơn vị. Một trang chứa hai bảng, một bảng theo sinh viên và một bảng theo lượt đăng ký. Chỉ dẫn đến trang đó chưa đủ để phân xử. Trong trường hợp không có số trang ổn định, dùng tiêu đề mục, số bảng và nhãn hàng. Nếu tài liệu là HTML có thể thay đổi, lưu ngày và thông tin phiên bản mà nhóm đã truy cập (Gao et al., 2023; Rashkin et al., 2023).",
          en: "AIS and ALCE motivate independent support checks. Record table and row identifiers alongside numbers and units. A page with student and enrollment tables is ambiguous. For changing HTML record heading, date and version (Gao et al., 2023; Rashkin et al., 2023).",
          zh: "依据归属评价思路，在数字旁记录表号、行名和单位。同页可能同时有学生与注册次数两张表。动态网页需记标题、日期与版本 (Gao et al., 2023; Rashkin et al., 2023)。"
        },
        {
          vi: "Nếu một câu kết luận nhắc đến tỷ lệ hoàn thành và mức hài lòng, hãy chấm hai nội dung riêng theo cách tách mệnh đề. Lưu cả một mã liên kết để biết hai phát biểu có thuộc cùng một nghiên cứu hay không. Một hàng điểm tổng cộng không cho thấy mô hình thường bỏ sót ngoại lệ nào. Khi phân tích lỗi, hãy thử nhóm theo loại dữ liệu như bảng nhiều cột, phụ lục quét ảnh, văn bản có nhiều từ phủ định và kết quả chỉ xuất hiện ở chú thích. Chọn cách sửa theo nhóm chiếm phần lớn tổn thất thực tế (Min et al., 2023).",
          en: "Split completion and satisfaction into propositions while retaining a study linkage key. Group errors by table complexity, scanned supplements, negations and footnotes. Prioritize corrections according to actual loss rather than a single combined score (Min et al., 2023).",
          zh: "拆分结业和满意度命题，保留研究关联编号。按多列表格、扫描附录、否定和脚注分类错误，依据实际损失选择修复顺序 (Min et al., 2023)。"
        }
      ],
      leadAnswer: {
        vi: "Có thể thiết kế đáp án gồm ba trường bắt buộc. Trường đầu ghi giá trị và đơn vị. Trường thứ hai dẫn tới vị trí đủ để người khác tìm lại. Trường thứ ba ghi điều kiện khiến cách diễn giải thay đổi. Chỉ chấm đạt toàn phần khi ba trường nhất quán với nhau.",
        en: "Require value with unit, recoverable source location and the condition affecting interpretation. Full credit requires agreement across all three fields.",
        zh: "要求数值与单位、可定位出处和影响解释的条件。三项一致才算完全正确。"
      }
    },
    {
      id: "study-5",
      heading: {
        vi: "Từ một bảng trích xuất đến kết luận qua nhiều lô",
        en: "From batch tables to a defensible synthesis",
        zh: "从分批提取到综合结论"
      },
      paragraphs: [
        {
          vi: "Một nhóm xuất bản ba bài về cùng một khóa học. Bài đầu mô tả cách tuyển mẫu, bài thứ hai báo cáo tỷ lệ hoàn thành và bài thứ ba đi sâu vào nhóm bỏ học giữa kỳ. Nếu mỗi bài rơi vào một lô riêng và đầu ra chỉ có một đoạn tóm tắt không mã, lượt tổng hợp cuối có thể xem đây là ba nguồn độc lập. Hãy giữ riêng mã báo cáo và mã nghiên cứu theo cách phân biệt trong hướng dẫn báo cáo tổng quan, đồng thời tạo cờ đánh dấu khả năng trùng mẫu. Việc xác nhận trùng cần dựa vào mô tả địa điểm, thời gian và tiêu chí tuyển, không chỉ vào danh sách tác giả (Page et al., 2021).",
          en: "Three papers can describe enrollment, completion and dropout for a single course. Preserve distinct report and study identifiers and an overlap flag, following review reporting distinctions. Verify site, dates and recruitment rather than author lists alone (Page et al., 2021).",
          zh: "三篇文章可能分别描述同一课程的招募、结业和退出。区分报告编号与研究编号，设置重叠标记，核查地点、时间和招募条件 (Page et al., 2021)。"
        },
        {
          vi: "Với từng hàng, lưu thêm một trường cho nguồn gốc của giá trị. Có ít nhất ba khả năng khác nhau. Tác giả gốc đã in trực tiếp tỷ lệ, nhóm tổng quan tính lại từ tử số và mẫu số, hoặc công cụ đề nghị một phép tính chưa được kiểm tra. Một bảng tốt cho phép người dùng ẩn tất cả giá trị thuộc trường hợp cuối trước khi phân tích. Tách dữ liệu gốc và dữ liệu đã biến đổi theo nguyên tắc tổ chức quy trình tính toán giúp nhóm cập nhật khi phát hiện sai số ở một ô mà không làm hỏng toàn bộ tệp đã được kiểm tra (Wilson et al., 2017).",
          en: "Distinguish published rates, reviewer-computed rates and unverified model suggestions. Make the last category removable before analysis. Keeping source data separate from transformations allows corrections without losing reviewed records (Wilson et al., 2017).",
          zh: "分别标注原文比例、研究者重算值和模型未验证建议。分析前能排除最后一类。分离源数据与变换，便于局部更正 (Wilson et al., 2017)。"
        },
        {
          vi: "Thử ghép hai lô với kết quả đã biết. Lô đầu có lớp A với 80 người hoàn thành trên 100. Lô sau có lớp B với 10 người hoàn thành trên 20. Nếu câu hỏi là tỷ lệ hoàn thành trong toàn bộ số lượt đăng ký, phép tính là 90 trên 120, bằng 75%. Nếu muốn biết tỷ lệ của một lớp điển hình khi mỗi lớp có trọng số như nhau, trung bình hai tỷ lệ là 65%. Chênh lệch mười điểm phần trăm xuất hiện dù không có bất kỳ lỗi đọc số nào. Yêu cầu tạo một tỷ lệ chung mà không nêu đơn vị phân tích khiến công cụ phải tự chọn một trong hai cách tính.",
          en: "Class A has 80 of 100 completions and B has 10 of 20. Pooling enrollments gives 90/120 or 75%. Equally weighting classes gives 65%. A ten-point difference arises without a reading error. Specify which quantity the synthesis estimates.",
          zh: "甲班100人完成80人，乙班20人完成10人。按注册人数汇总为90/120即75%，按班级等权为65%。相差十个百分点并非读数错误，应先明确估计目标。"
        },
        {
          vi: "Tình huống còn phức tạp hơn khi một người có thể đăng ký cả hai lớp. Cộng lượt đăng ký vẫn hợp lý nếu đối tượng quan tâm là lượt học. Muốn phát biểu về số cá nhân hoàn thành ít nhất một lớp, cần dữ liệu liên kết mà hai bảng tổng hợp chưa cung cấp. Đừng yêu cầu hệ thống ước đoán mức trùng chỉ từ hai cỡ mẫu. Hãy ghi kết quả theo đơn vị lượt học, đặt câu hỏi về số cá nhân vào danh sách chưa trả lời và mô tả dữ liệu nào cần thêm. Nếu dữ liệu liên kết bị hạn chế, có thể đề nghị người giữ dữ liệu tính một bảng tổng hợp phù hợp.",
          en: "If learners enroll in both classes, pooled enrollments remain meaningful but unique people completing at least one class are unidentified. Report enrollments, document the missing linkage and request an authorized aggregate from the data holder where possible.",
          zh: "学生可跨班注册时，合计注册仍有意义，却无法确定至少完成一门课的独立人数。说明缺少关联数据，必要时请管理方提供获准汇总。"
        }
      ],
      leadAnswer: {
        vi: "Chia lô giúp người đọc giới hạn lượng thông tin phải kiểm tra trong một lượt. Đổi lại, những quan hệ vốn hiện rõ khi đặt hai báo cáo cạnh nhau có thể mất đi. Hãy thiết kế bảng trung gian để việc ghép lô vẫn giữ được quan hệ giữa báo cáo, nghiên cứu và nhóm người tham gia.",
        en: "Batching reduces the information checked per pass but can hide cross-report relationships. Preserve report, study and cohort links in the intermediate table.",
        zh: "分批减少单轮核查量，也可能隐藏跨报告关系。中间表应保留报告、研究与队列之间的关联。"
      }
    },
    {
      id: "study-6",
      heading: {
        vi: "Quyết định giữ cách đọc nào sau thử nghiệm",
        en: "Selecting a workflow after the pilot",
        zh: "试验后如何选择流程"
      },
      paragraphs: [
        {
          vi: "Nếu có bước tìm đoạn, ghi riêng liệu đoạn đúng có xuất hiện trong danh sách ứng viên. Nghiên cứu về truy xuất đặc cho thấy hiệu năng có thể phụ thuộc cách biểu diễn câu hỏi và văn bản. Khung đánh giá RAGAs tách chất lượng ngữ cảnh khỏi việc dùng ngữ cảnh. Hãy thử thay danh sách tự động bằng đoạn do người đọc chọn trong một lượt đối chứng. Nếu câu trả lời cải thiện nhiều, ưu tiên sửa tìm kiếm. Nếu vẫn sai, kiểm tra dạng câu hỏi, khả năng phân biệt các nhóm và cách biểu diễn bảng trước khi mua thêm dung lượng ngữ cảnh (Es et al., 2024; Karpukhin et al., 2020).",
          en: "Log whether the target was retrieved. Building on dense retrieval and RAGAs, replace retrieved context with human-selected passages in a control run. Gains point to retrieval. Persistent errors warrant inspection of question wording, groups and tables (Es et al., 2024; Karpukhin et al., 2020).",
          zh: "记录是否检出目标。用人工选段替代自动检索做对照。明显改善指向检索问题，仍有错误则核查问题措辞、分组和表格 (Es et al., 2024; Karpukhin et al., 2020)。"
        },
        {
          vi: "Khi hai người chấm không đồng ý, hãy thiết lập một bước giải quyết riêng trước khi xem tên phương án. Có những câu hỏi chứa từ “bỏ học” nhưng định nghĩa ở từng bài lại khác nhau. Plank lưu ý biến thiên trong gán nhãn có thể phản ánh những cách hiểu hợp lý khác nhau. Nếu tiêu chí ban đầu chỉ nói “tìm người bỏ học” mà không chỉ rõ tính đến hết tuần hay hết khóa, sửa tiêu chí và chấm lại cả ba phương án. Đừng chỉ chấm lại những câu mà phương án được nhóm ưa thích đã thua (Plank, 2022).",
          en: "Adjudicate disagreements blind to workflow. Label variation can reflect reasonable interpretations. If dropout lacked a time definition, fix it and rescore all methods, not just failures of the preferred one (Plank, 2022).",
          zh: "在不知道方案名称时裁决分歧。退出定义可能有多种合理解释。补充时间界限后重评全部方案，不能只改偏好方案的失分项 (Plank, 2022)。"
        },
        {
          vi: "Bảng kết quả nên có một hàng riêng cho từng kiểu thất bại. Giả sử phương án toàn văn sai ba câu về đơn vị đo, phương án chia lô sai một câu về đơn vị và hai câu về trùng mẫu, phương án tìm đoạn sai hai câu vì thiếu chú thích. Nếu nghiên cứu sẽ dùng số mẫu để tính trọng số, hai lỗi trùng mẫu có thể nghiêm trọng hơn ba lỗi đã được phát hiện bằng phép kiểm tra đơn vị tự động. Hãy giải thích lý do chọn trọng số lỗi trước khi xem bảng cuối. Báo thêm kết quả nếu mọi lỗi được xem là ngang nhau.",
          en: "Compare three unit errors in full context, one unit and two overlap errors in batches, and two missing notes after retrieval. Overlap may matter more when sample sizes drive weights. Prespecify costs and show equal-cost results too.",
          zh: "全文有三项单位错误，分批有一项单位和两项样本重复，检索漏两处脚注。若样本量决定权重，重复可能更严重。事先说明代价并同时报告等权结果。"
        },
        {
          vi: "Khi lưu lại phép thử, ghi cả phiên bản bộ tách tệp, thiết lập dịch vụ và những ví dụ đã dùng. Một bản thay đổi cách xử lý cột trong PDF có thể cải thiện kết quả dù mô hình ngôn ngữ không đổi. Hướng dẫn tái lập tính toán và bảng kiểm GAMER cung cấp hai góc nhìn bổ sung, một bên tập trung vào khả năng lần lại phần mềm, bên kia vào vai trò của AI và cách con người kiểm chứng. Trước khi đổi nhà cung cấp, chạy lại một tập nhỏ gồm cả ví dụ từng làm hệ thống cũ thất bại (EQUATOR Network, n.d.; Sandve et al., 2013).",
          en: "Record parser versions, settings and demonstrations. Better column parsing can improve results without changing the model. Combine software provenance and GAMER verification records. Replay previous failures before changing providers (EQUATOR Network, n.d.; Sandve et al., 2013).",
          zh: "记录解析器版本、配置与示例。分栏解析改善也能改变成绩。结合软件追踪与人工智能核查记录，更换服务前重跑已知失败案例 (EQUATOR Network, n.d.; Sandve et al., 2013)。"
        },
        {
          vi: "Một gói chia sẻ tối thiểu có thể gồm các đoạn văn do nhóm tự viết, ba trật tự đầu vào, câu hỏi, đáp án, bảng chấm và hướng dẫn chạy. Gắn định danh phiên bản cho bộ thử công khai để người khác biết chính xác họ đang đối chiếu với tài liệu nào. Với tài liệu có giới hạn quyền truy cập, chỉ chia sẻ phần được phép và mô tả cách tạo lại phép thử cho người đủ thẩm quyền. Đừng dùng một bộ mẫu giả thay thế để tuyên bố rằng mức chính xác trên toàn bộ kho nội bộ đã được xác nhận độc lập (Zenodo, n.d.).",
          en: "Share original mock passages, orderings, questions, keys, scoring and run instructions with version identifiers. Respect access limits. Reproducing a mock test is not independent confirmation on private documents (Zenodo, n.d.).",
          zh: "共享自编片段、顺序、问题、答案、评分和运行说明，并标明版本。遵守访问限制，模拟测试复现不能证明内部文档已获独立验证 (Zenodo, n.d.)。"
        },
        {
          vi: "Một dấu hiệu cho thấy nhóm có thể tạm chấp nhận quy trình là các lỗi còn lại đều có cách phát hiện trước khi chúng đi vào kết luận. Ví dụ, mã trống được đánh dấu khi nhập bảng, tài liệu chung mẫu có người phụ trách xác minh và mọi ước lượng chính đều được đọc lại từ trang gốc. Nếu ngoại lệ quan trọng vẫn chỉ được phát hiện tình cờ, hãy giữ việc đọc thủ công đối với trường dữ liệu đó. Việc chọn kết hợp đọc máy và đọc người theo từng trường thường thực tế hơn một phán quyết chung về khả năng đọc năm mươi tài liệu của một công cụ.",
          en: "Consider provisional adoption when known errors have detection points before synthesis, such as empty-ID checks and source review for every main estimate. Retain manual reading for exceptions still found only by chance. Assign work by field rather than issuing a single verdict on the tool.",
          zh: "已知错误在综合前有检查点时方可暂用，例如空编号提醒和主要估计回查。仍靠偶然发现的例外保留人工阅读。按字段分工比笼统评价工具更实际。"
        },
        {
          vi: "Khi báo cáo kết quả cho nhóm, hãy đưa ra một ca mà hai phương án có cùng điểm nhưng sai theo hai cách khác nhau. Người dùng cuối có thể nhận ra ngay lỗi nào khó khắc phục trong công việc của họ. Thông tin này giúp quyết định khi nào cần quay lại toàn văn và khi nào bảng trung gian đã đủ cho bước tiếp theo.",
          en: "Show a tied score with two different error patterns so users can decide when a source revisit is necessary.",
          zh: "展示同分异错案例，让使用者判断何时必须回查全文。"
        }
      ],
      leadAnswer: {
        vi: "Khi so ba phương án đọc toàn bộ, chia lô hoặc tìm đoạn trước khi trả lời, hãy giữ chung tập câu hỏi và người chấm. Ghi thời gian kiểm tra kể cả lần chạy lại, chi phí chuẩn bị và số câu phải trả về cho chuyên gia. Một phút chờ máy và một phút người đọc rà bằng chứng không phải lúc nào cũng có cùng chi phí.",
        en: "Compare full context, batching and retrieval on the same questions and reviewers. Track setup, retries and escalations. Machine time and reviewer time have different costs.",
        zh: "在相同问题与评分者下比较全文、分批和先检索。记录准备、重试和专家复核。机器时间与人工时间成本不同。"
      }
    }
  ],
  words: 3609
};

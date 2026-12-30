export default {
  abstract: {
    vi: "Một câu lệnh học thuật có thể hoạt động tốt trên các ví dụ dùng để soạn nó nhưng thất bại khi người đọc đổi cách viết hoặc gặp hồ sơ thiếu thông tin. Bài viết xem prompt như một phần của quy trình đo lường. Từ một nhiệm vụ sàng lọc tài liệu, chuyên khảo xây dựng tiêu chí gán nhãn, tách tập phát triển khỏi tập kiểm tra và phân tích chi phí của từng dạng sai sót. Các nghiên cứu về học trong ngữ cảnh được đối chiếu với bằng chứng về thứ tự ví dụ, độ nhạy trước thay đổi diễn đạt, khả năng hiệu chuẩn và bất đồng giữa người chấm. Tình huống tính toán cho thấy hai phương án có độ đúng chung như nhau vẫn có thể đưa nhóm tới quyết định khác nhau. Bài viết kết thúc bằng một quy trình lưu phiên bản và kiểm tra lại khi công cụ thay đổi. Kết quả của một bộ thử chỉ có giá trị trong phạm vi nhiệm vụ và mẫu đã mô tả.",
    en: "A prompt can fit development examples and fail on reworded or incomplete records. This review treats prompting as part of measurement. A screening task illustrates label rules, held-out evaluation and asymmetric error costs. Research on in-context learning is compared with order effects, sensitivity to wording, calibration and human disagreement. Two options with identical accuracy may support different decisions. Versioning and retesting after tool changes complete the workflow. Test results remain specific to the sampled task.",
    zh: "提示词可能适合开发示例，却在改写或信息缺失时失效。本文从测量角度分析筛选任务、标签、独立测试及非对称错误成本，对照上下文学习、顺序、措辞、校准和人工分歧研究。算例说明同样的准确率可导致不同选择，最后说明版本记录及工具更新后的复测。"
  },
  sections: [
    {
      id: "study-1",
      heading: {
        vi: "Biến mục tiêu khoa học thành quy tắc có thể kiểm tra",
        en: "Turning the objective into testable rules",
        zh: "把研究目标转为可检验的规则"
      },
      paragraphs: [
        {
          vi: "Giả sử nhóm cần tìm các thử nghiệm trên người lao động từ 18 tuổi trở lên, có thời gian theo dõi ít nhất sáu tháng. Một tóm tắt cho biết tuổi trung bình là 27, một tóm tắt khác ghi khoảng tuổi từ 17 đến 40, còn một báo cáo cho biết chỉ tuyển nhân viên chính thức. Cả ba đều có vẻ liên quan. Không trường hợp nào tự xác nhận toàn bộ người tham gia đủ 18 tuổi. Cần xác định quy tắc cho mẫu hỗn hợp, khả năng trích riêng nhóm đủ tuổi và tình huống chưa có đủ thông tin trước khi yêu cầu mô hình gán nhãn.",
          en: "For workers aged at least 18 followed for six months, a mean age of 27, a range of 17–40 or permanent employment cannot establish eligibility for every participant. Specify mixed-sample, separable subgroup and missing-information rules.",
          zh: "纳入年满18岁且随访至少六个月的劳动者时，平均27岁、17至40岁范围或正式员工身份均不足以证明全员合格。需界定混合样本、可拆亚组和缺失处理。"
        },
        {
          vi: "Hướng dẫn lập đề cương tổng quan PRISMA-P giúp tách tiêu chí lựa chọn khỏi quyết định triển khai. Chẳng hạn, đối tượng nghiên cứu là người trưởng thành, còn quy tắc “thiếu tuổi thì giữ lại để đọc toàn văn” là lựa chọn nhằm tránh loại nhầm khi đọc tóm tắt. Nếu ghi quy tắc này thành “không cần biết tuổi”, mô hình có thể tiếp tục giữ bài ở lần xét toàn văn dù tuổi vẫn chưa được xác minh. Viết hai bộ quy tắc có tên giai đoạn rõ ràng và giữ thông tin nào đã được kiểm tra ở bước trước (Moher et al., 2015).",
          en: "PRISMA-P helps separate eligibility from operational screening. Retaining an abstract lacking ages for full-text review does not waive the adult criterion. Write stage-specific rules and carry forward what is already verified (Moher et al., 2015).",
          zh: "依据方案框架区分纳入标准与操作规则。年龄缺失的摘要暂留待查全文，不等于取消成年标准。应分阶段书写规则，传递已确认信息 (Moher et al., 2015)。"
        },
        {
          vi: "Một bản đặc tả nên ghi cách giải quyết xung đột. Bài viết có thể nói “theo dõi trong một năm” ở mục tiêu nhưng bảng kết quả mới báo cáo dữ liệu ba tháng. Hãy yêu cầu tách thời gian dự kiến khỏi thời gian đã quan sát và giữ lại vị trí của cả hai. Nếu đề cương cho phép đưa thử nghiệm đang tiếp diễn vào phụ lục nhưng không gộp kết quả tạm thời, phần trả lời cần có hai trường độc lập. Trường thứ nhất thể hiện tình trạng nghiên cứu. Trường thứ hai ghi dữ kiện được phép đi vào phân tích hiện tại.",
          en: "An objective may promise one year of follow-up while results cover three months. Store planned and observed intervals with their locations. Separate ongoing-study status from eligibility for the current synthesis.",
          zh: "目标可能计划随访一年，结果只有三个月。分别记录计划和实际时长及出处。研究进行状态与当前能否合并应设不同字段。"
        },
        {
          vi: "Thử viết một câu trả lời mẫu có chứa lý do loại và câu bằng chứng. Một câu như “không phù hợp” không giúp người thứ hai xác định lỗi thuộc tiêu chí thời gian hay dân số. Một đáp án có thể kiểm tra cần cho biết điều kiện áp dụng và thông tin làm căn cứ. Quan niệm về quy thuộc cho nguồn xác định của Rashkin và cộng sự gợi ý nên tách việc câu trả lời có nghĩa rõ ràng hay không khỏi việc nó được văn bản hỗ trợ hay không. Cùng một nhãn đúng có thể đi kèm lý do sai (Rashkin et al., 2023).",
          en: "Require the rule and evidence for exclusions. “Irrelevant” hides whether duration or population failed. Following attribution research, distinguish intelligibility from support. A correct label can accompany a false reason (Rashkin et al., 2023).",
          zh: "排除应列明规则和依据。“不相关”无法区分人群与时长。区分可理解性与证据支持，标签正确也可能理由错误 (Rashkin et al., 2023)。"
        }
      ],
      leadAnswer: {
        vi: "Trước khi tối ưu câu chữ, hãy yêu cầu một đồng nghiệp làm nhiệm vụ mà không có AI. Nếu người đó cần liên tục hỏi tác giả muốn nói gì, bản đặc tả vẫn còn thiếu. Sửa chỗ thiếu này thường có giá trị hơn việc thử nhiều vai trò tưởng tượng cho mô hình.",
        en: "Have a colleague perform the task without AI. Repeated requests for clarification reveal missing specifications. Resolve those before experimenting with model personas.",
        zh: "先请同事独立完成任务。若不断需要解释，说明设定仍有缺口。应先补规则，再试模型角色。"
      }
    },
    {
      id: "study-2",
      heading: {
        vi: "Ví dụ đang dạy mô hình điều gì?",
        en: "What do demonstrations teach?",
        zh: "示例究竟教会了什么？"
      },
      paragraphs: [
        {
          vi: "Min và cộng sự phân tích vai trò của tập nhãn, phân bố văn bản và định dạng trong các ví dụ dùng cho học trong ngữ cảnh. Trong dự án sàng lọc, nếu ba ví dụ loại đều có từ “sinh viên” còn ba ví dụ giữ đều có từ “nhân viên”, công cụ có thể đạt điểm cao nhờ dấu hiệu bề mặt. Thử bổ sung người vừa học vừa làm, thực tập sinh có hợp đồng lao động và nhân viên đang học tại chức. Quyết định có phù hợp phải dựa vào tiêu chí người lao động đã định, không dựa vào sự xuất hiện của một từ riêng lẻ (Min et al., 2022).",
          en: "Min and colleagues discuss label space, text distribution and format. If every exclusion mentions students and every inclusion employees, test working students, interns with contracts and employees attending classes. Use the actual worker definition rather than keywords (Min et al., 2022).",
          zh: "示例若总按学生与员工关键词分类，应加入半工半读者、有合同的实习生与在职学员。研究讨论的标签空间、文本分布和格式可能造成表面捷径，应按劳动者定义判断 (Min et al., 2022)。"
        },
        {
          vi: "Việc chọn ví dụ tương tự với hồ sơ đang xét tạo ra một thay đổi lớn hơn việc viết thêm câu lệnh. Khi đó, mỗi hồ sơ có thể đi qua một bộ hướng dẫn thực tế khác nhau. Công trình về lựa chọn ví dụ cho học trong ngữ cảnh của Liu và cộng sự cho thấy đây là một bài toán riêng cần đánh giá. Nếu nhóm dùng thư viện ví dụ, ghi lại mã các ví dụ được chọn cho từng câu hỏi. Khi kiểm tra một quyết định sai, thử giữ nguyên câu hỏi và thay bộ ví dụ để biết lỗi có đi theo ví dụ hay không (Liu et al., 2025).",
          en: "Example retrieval changes the effective prompt per record. Treat selection as an evaluable component. Record example IDs and repeat failures with a different demonstration set while holding the query fixed (Liu et al., 2025).",
          zh: "检索相似示例会改变每条记录实际收到的提示。把选择机制单独评价，保存示例编号，固定问题并更换示例以追查错误 (Liu et al., 2025)。"
        },
        {
          vi: "Một rủi ro là tài liệu được dùng làm ví dụ và tài liệu kiểm tra lại cùng xuất phát từ một thử nghiệm. Bản báo cáo hội nghị có thể xuất hiện trong tập phát triển, còn bài báo đầy đủ ở tập kiểm tra. Công cụ nhìn thấy cùng tên dự án, tên tác giả và cỡ mẫu. Chia ngẫu nhiên theo từng tệp chưa loại được sự chồng lấn này. Dựa vào phân biệt giữa nghiên cứu và báo cáo của PRISMA 2020, có thể gán mã nghiên cứu trước rồi chia theo mã, giữ các báo cáo liên quan ở cùng một phía (Page et al., 2021).",
          en: "Conference and journal versions of one trial can leak across file-level splits. Apply the PRISMA distinction between reports and studies. Group related reports by study ID before splitting (Page et al., 2021).",
          zh: "同一试验的会议稿和期刊稿可能跨集合泄漏。按研究与报告的区分，先赋研究编号再分组，关联报告留在同一侧 (Page et al., 2021)。"
        }
      ],
      leadAnswer: {
        vi: "Thêm ví dụ có thể cung cấp cách đặt nhãn, độ dài câu trả lời hoặc dạng dữ liệu điển hình. Không nên suy từ cải thiện sau khi thêm ví dụ rằng mô hình đã hiểu đầy đủ định nghĩa. Muốn nhận diện phần đóng góp, hãy thay đổi từng thành phần của ví dụ.",
        en: "Demonstrations convey label conventions, response length and input form. Gains alone cannot establish conceptual understanding. Vary components separately.",
        zh: "示例传递标签习惯、输出长度与输入形式。表现提高不等于理解定义，应逐项改变示例。"
      }
    },
    {
      id: "study-3",
      heading: {
        vi: "Thử độ bền trước những thay đổi nhỏ",
        en: "Testing small perturbations",
        zh: "测试微小变化的影响"
      },
      paragraphs: [
        {
          vi: "Nghiên cứu về độ nhạy của prompt bằng chỉ số POSIX xem xét các biến thể như thay mẫu trình bày và diễn đạt lại. Khi áp dụng vào nhiệm vụ sàng lọc, viết ba câu lệnh giữ nguyên nghĩa nhưng thay vị trí phần định nghĩa nhãn. Ở bản thứ nhất, đặt nhãn trước tiêu chí. Ở bản thứ hai, đưa nhãn xuống sau đoạn nguồn. Ở bản thứ ba, trình bày nhãn thành bảng. Giữ nguyên nội dung ví dụ và hồ sơ. Nếu chỉ một cách trình bày cho điểm cao, báo cáo độ dao động thay vì chọn kết quả cao nhất làm đại diện (Chatterjee et al., 2024).",
          en: "POSIX studies template and paraphrase sensitivity. Put label definitions before criteria, after the source or in a table with unchanged cases. Report variation across formats rather than only the best result (Chatterjee et al., 2024).",
          zh: "POSIX研究模板和改写敏感性。固定案例，把标签置于标准前、原文后或表格内。应报告格式间波动而非只报最佳成绩 (Chatterjee et al., 2024)。"
        },
        {
          vi: "Để kiểm tra hành vi theo cách tiếp cận CheckList, tạo hai bản của một hồ sơ với cùng câu “sáu tháng sau can thiệp”. Thay tên địa phương hư cấu trong một bản khi địa phương không phải tiêu chí lựa chọn. Kết quả phải giữ nguyên. Tiếp đó thay “sáu tháng” bằng “sáu tuần” trong một bản khác khi giới hạn tối thiểu là sáu tháng. Kết quả phải thay đổi nếu mọi trường khác đã đủ dữ liệu. Nếu bộ chấm chỉ kiểm tra tính nhất quán, một mô hình luôn giữ nguyên nhãn có thể đạt điểm hoàn hảo dù bỏ qua thay đổi quan trọng nhất (Ribeiro et al., 2020).",
          en: "For a CheckList-style test, a fictional location change should preserve a six-month follow-up decision. Replacing six months with six weeks should reverse it when the minimum is six months. Pure agreement would reward a constant label (Ribeiro et al., 2020).",
          zh: "行为测试中，虚构地点改变不应影响判断。若最低六个月，把六个月改成六周则应改变结果。单看一致率会奖励固定标签 (Ribeiro et al., 2020)。"
        },
        {
          vi: "Kiểm tra thêm một đoạn gây nhiễu có cùng từ khóa. Một bản tóm tắt có thể ghi “dự án được tài trợ sáu tháng” ngay trước câu “khảo sát người lao động sau bốn tuần”. Các thử nghiệm về nội dung gây nhiễu và cách khai thác ngữ cảnh dài cho thấy cần chú ý cả mức tương tự và vị trí thông tin. Di chuyển câu tài trợ lên đầu hoặc cuối nhưng giữ thời gian theo dõi thật không đổi. Nếu kết quả thay đổi theo vị trí câu tài trợ, hãy yêu cầu đầu ra ghi chủ thể và sự kiện mà mốc thời gian mô tả (Liu et al., 2024; Pandia & Ettinger, 2021).",
          en: "Insert six months of funding beside four weeks of follow-up. Distractor and position studies motivate moving only the funding sentence. If predictions change, require the event associated with each interval (Liu et al., 2024; Pandia & Ettinger, 2021).",
          zh: "把资助六个月与随访四周并列，只移动资助句。干扰与位置研究提示若预测随之变化，应要求标明每段时长对应的事件 (Liu et al., 2024; Pandia & Ettinger, 2021)。"
        },
        {
          vi: "Mỗi cặp thử cần có người đọc kiểm tra xem thay đổi có thật sự giữ hoặc đổi nghĩa như dự định hay không. Thay “từ sáu tháng” bằng “sau sáu tháng” có thể tạo mơ hồ nếu nhóm không thống nhất có tính đúng ngày tròn sáu tháng. Tương tự, viết tắt tháng trong một ngôn ngữ có thể trùng với ký hiệu đơn vị khác. Đối với bộ tài liệu đa ngôn ngữ, tách kiểm tra chất lượng bản dịch khỏi kiểm tra hành vi của mô hình. Một lỗi trong bản dịch kiểm tra có thể bị nhầm là bất ổn của câu lệnh.",
          en: "Have readers validate every paired edit. “From” and “after” six months may differ at the boundary. Audit multilingual translations separately so mistranslation is not counted as prompt instability.",
          zh: "请人核实每对改写是否符合预设。六个月起和六个月后在边界可能不同。多语测试应先核对翻译，避免误判提示不稳定。"
        }
      ],
      leadAnswer: {
        vi: "Một prompt được coi là ổn định trong phạm vi nào phải nói rõ phạm vi đó. Có thay đổi chỉ liên quan cách trình bày và có thay đổi làm đảo quyết định hợp lệ. Phép thử tốt cần cho thấy mô hình giữ nguyên câu trả lời ở trường hợp đầu và đổi câu trả lời ở trường hợp sau.",
        en: "Stability depends on what changes. Some edits affect presentation, others alter eligibility. Test both invariance and required changes.",
        zh: "稳定性取决于变化范围。部分修改仅改变形式，另一些会改变资格，应同时测试保持和改变。"
      }
    },
    {
      id: "study-4",
      heading: {
        vi: "Mức tin cậy do mô hình nêu có giúp giảm việc đọc?",
        en: "Can reported confidence reduce reading?",
        zh: "自报置信度能减少阅读吗？"
      },
      paragraphs: [
        {
          vi: "Nghiên cứu của Zhang và cộng sự về hiệu chuẩn trong học theo ngữ cảnh cho thấy sai lệch hiệu chuẩn có thể xuất hiện khi dùng ít ví dụ. Hãy thử nhóm các dự đoán có mức tin cậy được báo từ 0,8 đến dưới 0,9. Nếu mức trung bình trong nhóm là 0,85 nhưng chỉ 34 trên 50 trường hợp đúng, tỷ lệ quan sát là 0,68. Chênh lệch 0,17 ở nhóm nhỏ này là lý do để xem xét kỹ hơn. Nó chưa cho biết mức sai lệch trên toàn bộ dải điểm hay trên một bộ hồ sơ khác (Zhang et al., 2024).",
          en: "Calibration can fail in low-shot settings. In a score band from 0.8 to below 0.9, mean confidence 0.85 versus 34 correct out of 50 gives an observed gap of 0.17. This local discrepancy does not characterize the entire scale (Zhang et al., 2024).",
          zh: "少样本下可能失准。0.8至不足0.9的组中，均值0.85，50条中34条正确即0.68，差0.17。局部差距不能代表全量表 (Zhang et al., 2024)。"
        },
        {
          vi: "Nếu giao các trường hợp có điểm thấp cho người đọc, cần báo cáo đồng thời phần hồ sơ được tự xử lý và tỷ lệ sai trong phần ấy. Ví dụ, công cụ tự quyết định 70 trên 100 hồ sơ, trong đó năm hồ sơ sai. Ba mươi hồ sơ còn lại đều được người có kinh nghiệm kiểm tra và giải quyết đúng. Tỷ lệ sai của toàn quy trình là năm trên một trăm, còn tỷ lệ sai trong phần máy tự quyết là năm trên bảy mươi. Báo cáo số thứ nhất như thành tích riêng của mô hình sẽ làm mờ đóng góp của người đọc (EQUATOR Network, n.d.).",
          en: "If a system decides 70 of 100 cases with five errors and experts correctly resolve the other 30, overall error is 5/100 but automated error is 5/70. Report coverage and human contributions separately (EQUATOR Network, n.d.).",
          zh: "系统自行决定100条中的70条且错5条，其余30条由专家正确处理。总体错误5/100，自主部分为5/70。应报告覆盖率与人工贡献 (EQUATOR Network, n.d.)。"
        },
        {
          vi: "Điều cần kiểm tra ở một lời giải thích là người chấm có thể xác minh lý do bằng văn bản gốc hay không. Trong nghiên cứu về khác biệt nhãn, Jiang và cộng sự cho thấy lời giải thích giúp nhận diện các cách hiểu, nhưng kết quả tự động cũng có lúc thiếu nhất quán. Nếu mô hình trả về một lý do trôi chảy nhưng trích nhầm câu về thời gian tài trợ, hãy ghi hai kết quả riêng cho nhãn và căn cứ. Không nên yêu cầu một đoạn giải thích dài để thay thế phần trích dẫn mà người đọc có thể kiểm tra trực tiếp (Jiang et al., 2023).",
          en: "Explanations can reveal different interpretations, yet generated explanations may be inconsistent. Grade the label and evidence separately when a fluent reason cites the funding interval. Prefer a checkable passage to a long rationale (Jiang et al., 2023).",
          zh: "解释能揭示不同理解，自动解释也可能不一致。流畅理由若误引资助时长，应分别评价标签和依据。优先提供可核查原句 (Jiang et al., 2023)。"
        }
      ],
      leadAnswer: {
        vi: "Muốn dùng mức tin cậy để chuyển trường hợp khó cho con người, hãy kiểm tra xem những trường hợp được mô hình tự nhận là chắc chắn có thật sự ít sai hơn không. Khả năng sắp thứ tự hồ sơ theo rủi ro và khả năng diễn giải một con số như xác suất là hai yêu cầu khác nhau.",
        en: "Before routing by confidence, test whether confident answers are more accurate. Ranking by risk and interpreting a score as probability are different properties.",
        zh: "按置信度分流前，先查高信心是否对应低错误。风险排序与概率校准是两种性质。"
      }
    },
    {
      id: "study-5",
      heading: {
        vi: "Một lỗi bỏ sót đáng đổi lấy bao nhiêu lượt đọc?",
        en: "How much review is one missed record worth?",
        zh: "漏掉一篇值得换多少次复核？"
      },
      paragraphs: [
        {
          vi: "Xét lại phép thử với tám hồ sơ đạt trong tổng số bốn mươi. Phương án A giữ năm hồ sơ đạt và một hồ sơ không đạt. Phương án B giữ bảy hồ sơ đạt và ba hồ sơ không đạt. Nếu tất cả hồ sơ được giữ đều chuyển sang đọc toàn văn thì khối lượng công việc tăng từ sáu lên mười lượt. Trong bốn lượt tăng ròng, hai lượt là phần việc mà nhóm thực sự muốn làm. Câu hỏi về ngân sách cần cả bốn lượt, còn câu hỏi về công sức dành cho hồ sơ không phù hợp chỉ cần tính hai.",
          en: "With eight eligible records among forty, A retains five eligible and one ineligible, B seven and three. Full-text workload rises from six to ten. Budget for four extra reads, of which only two are extra ineligible reads.",
          zh: "四十条中八条合格。甲保留五条合格和一条不合格，乙保留七条合格和三条不合格。全文阅读量从六增至十，预算要算四次，其中仅两次是额外的无效阅读。"
        },
        {
          vi: "Đặt chi phí của một lượt đọc thừa bằng một đơn vị và của một lần bỏ sót bằng c đơn vị. Giả sử các lỗi cùng loại có tổn thất bằng nhau, tổng tổn thất của A là 3c + 1 và của B là c + 3. Hai phương án ngang nhau khi c bằng một. Với c bằng năm, tổng lần lượt là mười sáu và tám. Đây là kịch bản để thảo luận về giá trị của bằng chứng. Không có phép tính nào trên bốn mươi hồ sơ cho biết nhóm nên chọn năm làm trọng số.",
          en: "Pricing an unnecessary read at one and a miss at c gives losses of 3c + 1 and c + 3, assuming equal costs within each type. They tie at one and cost sixteen versus eight at five. The sample cannot determine the appropriate weight.",
          zh: "假设同类错误代价相同，多读一次计一，漏掉一次计 c。损失为 3c + 1 和 c + 3。c 为一时持平，为五时分别是十六和八。样本无法决定权重。"
        },
        {
          vi: "Nếu ngân sách chỉ đủ tám lượt, cả kết luận về tổn thất lẫn tỷ lệ đúng đều chưa giải quyết được bài toán. B tạo hàng đợi mười hồ sơ. Hai mục cuối có thể chính là hai nghiên cứu giúp B có lợi thế. Nhóm phải đánh giá cả quy tắc ưu tiên xử lý hàng đợi, ghi số bài đủ điều kiện thực sự được đọc trước khi hết giờ và giữ trạng thái chờ cho phần tồn. Tự động chuyển hai mục chưa đọc thành loại sẽ làm sai báo cáo về lý do loại trừ.",
          en: "At a capacity of eight, B leaves two pending, possibly the very studies behind its advantage. Evaluate queue order, count eligible records actually read and distinguish pending items from exclusions.",
          zh: "若只能读八篇，乙会剩两篇，可能正是其优势所在。需要考察排序，记录实际已读的合格篇数，把待审与排除分开。"
        },
        {
          vi: "Tỷ lệ hồ sơ đạt còn làm thay đổi ý nghĩa của một nhãn giữ. Giả sử độ nhạy của B vẫn là bảy phần tám và tỷ lệ giữ nhầm vẫn là ba phần ba mươi hai. Trong một tập mới có mười sáu hồ sơ đạt và ba trăm hai mươi hồ sơ không đạt, số dự kiến giữ đúng là mười bốn, số giữ nhầm là ba mươi. Khi đó chỉ khoảng 32% hàng đợi phù hợp, thấp hơn nhiều so với bảy phần mười ban đầu. Đây là phép ngoại suy có điều kiện để lập kế hoạch nhân lực.",
          en: "If sensitivity stays at 7/8 and the false-positive rate at 3/32, sixteen eligible and 320 ineligible records yield fourteen expected hits and thirty false alarms. Queue precision drops from 70% to about 32%. This is conditional staffing arithmetic.",
          zh: "假设灵敏度仍为八分之七，误留率为三十二分之三。十六合格、三百二十不合格时，预计正确保留十四条、误留三十条。队列精确率由七成降至约百分之三十二，仅用于条件性估算。"
        }
      ],
      leadAnswer: {
        vi: "Hãy so hai prompt trên cùng hồ sơ và công khai điều kiện khiến lựa chọn đảo chiều. Khi một lỗi bỏ sót có thể làm mất nghiên cứu duy nhất của một nhóm dân số, nhóm tổng quan có lý do để chấp nhận đọc thêm nhiều hồ sơ.",
        en: "Compare paired decisions and state when your preference would reverse. Losing the sole study of a population may justify substantial extra screening.",
        zh: "用同一批记录比较两个提示，并说明选择何时会逆转。若可能漏掉某一人群唯一的研究，多审一些记录可能值得。"
      }
    },
    {
      id: "study-6",
      heading: {
        vi: "Điều tra bất đồng trước khi chọn bản thắng",
        en: "Investigating disagreements before choosing a winner",
        zh: "先调查分歧再决定取舍"
      },
      paragraphs: [
        {
          vi: "Gọi tám bài đủ điều kiện là các bài từ một đến tám. A bỏ qua các bài một, hai và ba. Nếu B bỏ qua bài một, quy tắc giữ khi ít nhất một bên đề nghị giữ sẽ cứu bài hai và ba nhưng vẫn mất bài một. Nếu B bỏ qua bài tám, quy tắc ấy cứu đủ tám bài. Hai bối cảnh có cùng các số liệu đánh giá riêng cho A và B. Tương tự, phải đếm số hồ sơ không đạt bị cả hai giữ nhầm mới tính được số lượt đọc thừa sau khi gộp.",
          en: "Let A miss eligible items 1–3. If B misses 1, their union still loses 1. If B misses 8, it recovers all eight. Individual scores are unchanged. Overlapping false positives likewise determine extra reads.",
          zh: "甲漏掉一至三号。乙若漏掉一号，取并集仍会漏一号。乙若漏掉八号，并集能找全。两种情形各自得分相同，误留重叠也会影响阅读量。"
        },
        {
          vi: "Một hướng khác là đo mức nhất trí giữa A và B bằng kappa. Hệ số của Cohen hiệu chỉnh phần nhất trí kỳ vọng từ phân bố nhãn của mỗi bên. Feinstein và Cicchetti chỉ ra những tình huống có tỷ lệ nhất trí quan sát cao mà kappa thấp. Trong bài toán này, hai bản có thể cùng loại sai mọi báo cáo viết tắt tên can thiệp. Mức nhất trí cao sẽ mô tả đúng sự giống nhau trong quyết định nhưng không cảnh báo được lỗi chung ấy (Cohen, 1960; Feinstein & Cicchetti, 1990).",
          en: "Cohen’s kappa adjusts for expected agreement from marginal distributions. High observed agreement can coexist with low kappa. Even strong agreement misses shared errors such as rejecting abbreviated intervention names (Cohen, 1960; Feinstein & Cicchetti, 1990).",
          zh: "Cohen 的 κ 按边际分布校正预期一致。观察一致率高时 κ 仍可能低。即使高度一致，也可能共同误排使用干预缩写的文章 (Cohen, 1960; Feinstein & Cicchetti, 1990)。"
        },
        {
          vi: "Trước khi phán quyết, yêu cầu hai người đọc độc lập đánh dấu cụm từ khiến họ đổi nhãn. Một người suy ra độ tuổi từ tên trường, người kia đòi khoảng tuổi cụ thể. Khi đó nhóm cần quyết định tiêu chí cho phép suy luận đến đâu và xem lại tất cả hồ sơ dùng dấu hiệu tương tự. Tài liệu về biến thiên nhãn giữa người chấm giúp giải thích vì sao một đáp án đa số có thể che đi khác biệt có hệ thống về cách hiểu nhiệm vụ (Hallgren, 2012; Plank, 2022).",
          en: "Ask independent readers which phrase changed their label. Inferring age from school type versus requiring explicit ages reveals a rule needing adjudication and retrospective review. Majority labels can hide systematic interpretations (Hallgren, 2012; Plank, 2022).",
          zh: "请独立评审标出影响判断的词句。从学校类型推断年龄与要求明示年龄体现规则分歧。应裁定后复查同类记录，多数票可能掩盖系统差异 (Hallgren, 2012; Plank, 2022)。"
        },
        {
          vi: "Một thí nghiệm cho thấy mô hình có thể vượt người gán nhãn trên nền tảng cộng tác ở một số nhiệm vụ xử lý tin tức và bài đăng. Nghiên cứu sàng lọc cho tổng quan lại phải đối diện với phân bố lớp và điều kiện đưa vào của từng câu hỏi. Để dùng kết quả trước làm căn cứ thử nghiệm, hãy mô tả rõ ai làm đối chứng, họ được huấn luyện ra sao và điều gì xảy ra khi họ không chắc chắn. Thay cộng tác viên bằng chuyên gia có thể thay đổi cả câu hỏi so sánh (Gilardi et al., 2023; Khraisha et al., 2024).",
          en: "Results against crowd annotators on news and posts motivate testing. Screening has its own eligibility rules and class balance. Document comparator training and uncertainty handling since a specialist comparator changes the comparison (Gilardi et al., 2023; Khraisha et al., 2024).",
          zh: "在新闻和帖子上优于众包标注员可以作为试验动机。综述筛选有自己的入选规则和类别分布。记录对照者培训及疑难处理方式，专家对照会改变问题 (Gilardi et al., 2023; Khraisha et al., 2024)。"
        }
      ],
      leadAnswer: {
        vi: "Bảng tổng số không cho biết hai prompt cùng bỏ qua bài nào. Muốn biết một quy trình kết hợp có cứu được trường hợp khó hay không, phải nối kết quả theo mã hồ sơ và đọc riêng các trường hợp cả hai cùng sai.",
        en: "Totals cannot identify shared misses. Match records by ID and inspect joint failures before combining prompts.",
        zh: "汇总数无法识别共同遗漏。合并策略前先按编号配对，阅读双方都判错的记录。"
      }
    },
    {
      id: "study-7",
      heading: {
        vi: "Lần chạy sau có còn trả lời cùng câu hỏi?",
        en: "Does a rerun answer the same question?",
        zh: "重跑是否还回答同一问题？"
      },
      paragraphs: [
        {
          vi: "Chẳng hạn, đầu ra ghi “giữ để xem toàn văn” nhưng chương trình chỉ nhận đúng chữ “giữ”. Nếu phần mềm chuyển mọi chuỗi lạ thành loại, lỗi nằm ở giao diện giữa ngôn ngữ và mã máy. Đọc lại cùng đầu ra bằng hai bộ phân tích, ghi số chuỗi không hợp lệ và so các mã đổi nhãn. Khi sửa bộ phân tích, công bố cả kết quả theo quy tắc cũ và lý do thay đổi. Cách tổ chức tệp đầu vào, tệp dẫn xuất và mã riêng biệt hỗ trợ phép đối chiếu này (Wilson et al., 2017).",
          en: "A parser accepting only “retain” might reject “retain for full text”. Reparse identical outputs, report invalid strings, changed IDs and original scores. Separate inputs, derived files and code to enable this comparison (Wilson et al., 2017).",
          zh: "只识别“保留”的解析器可能误排“保留以查全文”。对相同输出重新解析，报告无效字符串、变化编号和原始得分。分开存放输入、衍生结果和代码 (Wilson et al., 2017)。"
        },
        {
          vi: "Khi có quyền chia sẻ, gắn báo cáo với phiên bản cụ thể của bộ thử để người khác biết chính xác mình đang kiểm tra bản nào. Nếu tài liệu có giới hạn phân phối, có thể công khai ví dụ tự tạo cùng quy tắc chấm, nêu cách xin tiếp cận dữ liệu thật và ghi rõ phần người ngoài chưa thể lặp lại. Định danh phiên bản trên Zenodo giúp phân biệt một lần phát hành với tập hợp các lần cập nhật của cùng tài liệu (Zenodo, n.d.).",
          en: "Where permitted, identify the exact release. For restricted data publish synthetic fixtures and scoring rules, document access and replication limits. Zenodo distinguishes version identifiers from the whole work (Zenodo, n.d.).",
          zh: "在获准范围内标明具体版本。受限资料可公布模拟样例及评分规则，说明申请方式和复现边界。Zenodo 区分版本标识与整体记录 (Zenodo, n.d.)。"
        },
        {
          vi: "Cuối cùng, cho người chưa tham gia viết prompt chọn ngẫu nhiên một quyết định loại rồi truy ngược từ dòng thống kê về nhãn, đoạn trích và điều khoản áp dụng. Nếu gặp một trích đoạn có thật nhưng chỉ nói về nghiên cứu trước, ghi nhận lỗi quy thuộc bằng chứng. Cách tách từng mệnh đề để đánh giá hỗ trợ một câu hỏi rất cụ thể ở đây. Chính nghiên cứu đang xét có đặc điểm được nêu trong lý do loại hay chỉ nhắc đến đặc điểm ấy trong phần dẫn nhập? (Min et al., 2023).",
          en: "Have a fresh reader trace an exclusion from totals to label, excerpt and rule. Check each claim for attribution. Does the feature belong to this study or to earlier work in its introduction? (Min et al., 2023).",
          zh: "请新读者从汇总追溯到排除标签、原文和规则。逐项核实归属，判定该特征属于当前研究还是引言中的前人工作 (Min et al., 2023)。"
        },
        {
          vi: "Một biên bản bàn giao tốt có thể kết thúc bằng quyết định tạm thời như sau. Nhóm dùng B để xếp thứ tự đọc trong vòng thử kế tiếp. Mọi hồ sơ thiếu thông tin về tuổi đều chuyển cho hai người xem xét. Sau một tuần, nhóm đối chiếu số lượt đọc thực tế với dự toán và kiểm tra lại các trường hợp cả hai bản đều loại. Nếu xuất hiện nghiên cứu đủ điều kiện trong nhóm này, người phụ trách sẽ truy tìm tất cả hồ sơ có cùng cách diễn đạt trước khi tiếp tục. Quyết định ấy cho biết ai làm gì khi giả định ban đầu thất bại.",
          en: "A provisional handover might use B for ordering, send missing ages to two reviewers and audit joint exclusions and workload after a week. If an eligible study appears, the lead checks all similar wording before resuming.",
          zh: "临时方案可让乙负责排序，缺年龄的交两人审查，一周后核查阅读量和共同排除项。若发现合格研究，负责人先复核措辞相近的记录。"
        }
      ],
      leadAnswer: {
        vi: "Hãy giữ một bản kết quả có thể chấm lại ngay cả khi nhà cung cấp đã thay mô hình. Tách bước gọi dịch vụ khỏi bước đọc nhãn giúp xác định thay đổi phát sinh ở câu trả lời hay ở cách nhóm xử lý nó.",
        en: "Keep outputs that remain scoreable after model changes. Separate service calls from parsing to locate changes.",
        zh: "保留模型更新后仍可评分的输出，把调用与解析分开。"
      }
    }
  ],
  words: 3572
};

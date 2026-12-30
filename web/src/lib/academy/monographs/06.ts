export default {
  abstract: {
    vi: "Một câu lệnh học thuật có thể hoạt động tốt trên các ví dụ dùng để soạn nó nhưng thất bại khi người đọc đổi cách viết hoặc gặp hồ sơ thiếu thông tin. Bài viết xem prompt như một phần của quy trình đo lường. Từ một nhiệm vụ sàng lọc tài liệu, chuyên khảo xây dựng tiêu chí gán nhãn, tách tập phát triển khỏi tập kiểm tra và phân tích chi phí của từng dạng sai sót. Các nghiên cứu về học trong ngữ cảnh được đối chiếu với bằng chứng về thứ tự ví dụ, độ nhạy trước thay đổi diễn đạt, khả năng hiệu chuẩn và bất đồng giữa người chấm. Tình huống tính toán cho thấy hai phương án có độ đúng chung như nhau vẫn có thể đưa nhóm tới quyết định khác nhau. Bài viết kết thúc bằng một quy trình lưu phiên bản và kiểm tra lại khi công cụ thay đổi. Kết quả của một bộ thử chỉ có giá trị trong phạm vi nhiệm vụ và mẫu đã mô tả.",
    en: "An academic prompt may work well on the examples used to develop it yet fail when a reader rephrases it or encounters an incomplete record. This study treats prompts as part of a measurement procedure. Using literature screening as a case study, it develops labelling criteria, separates development from testing and examines the cost of each type of error. Research on in-context learning is considered alongside evidence on example order, sensitivity to wording, calibration and disagreements among raters. A worked example shows how two approaches with identical overall accuracy can lead a team to different decisions. The article ends with procedures for archiving versions and repeating checks when the tool changes. Test results apply only to the task and sample described.",
    zh: "学术提示词在编写时所用的示例上可能表现良好，但当读者改变措辞或遇到信息不全的记录时就可能失效。本文把提示词视为测量流程的一部分，以文献筛选为例，制定标注标准，分开发集和测试集，并分析各类错误的代价。文章将上下文学习研究与示例顺序、措辞敏感性、校准和评审者分歧的证据相对照。算例说明，总体准确率相同的两种方案仍可能使团队作出不同决定。最后介绍版本保存和工具变化后的复核流程。测试结果只适用于所述任务和样本范围。"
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
          en: "Suppose the team needs to find trials in workers 18 years of age and older, with at least six months of follow-up. One summary said the average age was 27, another reported a range of ages from 17 to 40, and one reported hiring only full-time employees. All three seem related. In no case does it self-certify that all participants are 18 years old. It is necessary to define rules for mixed samples, the ability to separate age groups, and situations where there is not enough information before asking the model to assign labels.",
          zh: "假设团队需要在 18 岁及以上的工人中进行试验，并进行至少六个月的随访。一份摘要称平均年龄为 27 岁，另一份报告称年龄范围为 17 岁至 40 岁，还有一份报告称只雇用全职员工。这三者似乎都有关联。在任何情况下，它都不会自我证明所有参与者均已年满 18 岁。在要求模型分配标签之前，有必要定义混合样本的规则、区分年龄组的能力以及信息不足的情况。"
        },
        {
          vi: "Hướng dẫn lập đề cương tổng quan PRISMA-P giúp tách tiêu chí lựa chọn khỏi quyết định triển khai. Chẳng hạn, đối tượng nghiên cứu là người trưởng thành, còn quy tắc “thiếu tuổi thì giữ lại để đọc toàn văn” là lựa chọn nhằm tránh loại nhầm khi đọc tóm tắt. Nếu ghi quy tắc này thành “không cần biết tuổi”, mô hình có thể tiếp tục giữ bài ở lần xét toàn văn dù tuổi vẫn chưa được xác minh. Viết hai bộ quy tắc có tên giai đoạn rõ ràng và giữ thông tin nào đã được kiểm tra ở bước trước (Moher et al., 2015).",
          en: "The PRISMA-P protocol guidance helps separate selection criteria from implementation decisions. For example, the research subjects were adults, and the rule \"if you are underage, keep it to read the full text\" was chosen to avoid errors when reading the abstract. If this rule is written to “no need to know age”, the model can continue to hold the article in the full text review even though the age has not been verified. Write two sets of rules with clear stage names and keep what information was checked in the previous step (Moher et al., 2015).",
          zh: "PRISMA-P 大纲指南有助于将选择标准与实施决策分开。例如，研究对象是成年人，为了避免阅读摘要时出现错误，选择了“如果你是未成年人，请保留阅读全文”的规则。如果这条规则写成“不需要知道年龄”，那么即使没有验证年龄，模型也可以继续将文章保留在全文评论中。编写两组具有明确阶段名称的规则，并保留上一步检查的信息 (Moher et al., 2015)。"
        },
        {
          vi: "Một bản đặc tả nên ghi cách giải quyết xung đột. Bài viết có thể nói “theo dõi trong một năm” ở mục tiêu nhưng bảng kết quả mới báo cáo dữ liệu ba tháng. Hãy yêu cầu tách thời gian dự kiến khỏi thời gian đã quan sát và giữ lại vị trí của cả hai. Nếu đề cương cho phép đưa thử nghiệm đang tiếp diễn vào phụ lục nhưng không gộp kết quả tạm thời, phần trả lời cần có hai trường độc lập. Trường thứ nhất thể hiện tình trạng nghiên cứu. Trường thứ hai ghi dữ kiện được phép đi vào phân tích hiện tại.",
          en: "A specification should state how conflicts are resolved. The article may say “one-year follow-up” in the goal, but the results table only reports three months of data. Ask to separate the estimated time from the observed time and retain the positions of both. If the protocol allows for ongoing testing to be included in the appendix but does not include interim results, the response section should have two independent fields. The first field represents the research status. The second field records the data allowed in the current analysis.",
          zh: "规范应说明如何解决冲突。文章中可能会在目标中写“跟踪一年”，但结果表只报告了三个月的数据。要求将估计时间与观察时间分开并保留两者的位置。如果协议允许在附录中包含正在进行的测试但不包括中期结果，则响应部分应有两个独立的字段。第一个字段代表研究状况。第二个字段记录当前分析允许的数据。"
        },
        {
          vi: "Thử viết một câu trả lời mẫu có chứa lý do loại và câu bằng chứng. Một câu như “không phù hợp” không giúp người thứ hai xác định lỗi thuộc tiêu chí thời gian hay dân số. Một đáp án có thể kiểm tra cần cho biết điều kiện áp dụng và thông tin làm căn cứ. Quan niệm về quy thuộc cho nguồn xác định của Rashkin và cộng sự gợi ý nên tách việc câu trả lời có nghĩa rõ ràng hay không khỏi việc nó được văn bản hỗ trợ hay không. Cùng một nhãn đúng có thể đi kèm lý do sai (Rashkin et al., 2023).",
          en: "Try writing a model answer that contains reasons for exclusion and supporting sentences. A statement like “inappropriate” does not help the second person determine whether the error belongs to temporal or demographic criteria. A testable answer needs to indicate the applicable conditions and supporting information. Rashkin et al.'s notion of source attribution suggests separating whether a response has a clear meaning from whether it is supported by the text. The same correct label can come with the wrong reason (Rashkin et al., 2023).",
          zh: "尝试编写一个包含排除原因和证据句子的标准答案。像“不适当”这样的陈述并不能帮助第二人确定错误是否属于时间标准或人口统计标准。可测试的答案需要指出适用的条件和支持信息。Rashkin 等人的来源归因概念建议将响应是否具有明确含义与其是否得到文本支持分开。同样正确的标签可能带有错误的原因 (Rashkin et al., 2023)。"
        }
      ],
      leadAnswer: {
        vi: "Trước khi tối ưu câu chữ, hãy yêu cầu một đồng nghiệp làm nhiệm vụ mà không có AI. Nếu người đó cần liên tục hỏi tác giả muốn nói gì, bản đặc tả vẫn còn thiếu. Sửa chỗ thiếu này thường có giá trị hơn việc thử nhiều vai trò tưởng tượng cho mô hình.",
        en: "Before optimising your prompt, ask a colleague to do the task without AI. If the person needs to constantly ask what the author meant, the specification is still lacking. Correcting this deficiency is often more valuable than trying out many imaginary roles for the model.",
        zh: "在优化提示词之前，请同事在没有人工智能的情况下完成任务。如果人们需要不断询问作者的意思，那么说明仍然缺乏。纠正这一缺陷通常比尝试模型的许多想象角色更有价值。"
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
          en: "Min and colleagues analyze the role of label set, text distribution, and formatting in examples used for learning in context. In a screening project, if the three reject examples all have the word “student” and the three hold examples all have the word “employee,” the tool can score high on the surface cue. Try adding people studying on the job, interns with labor contracts, and employees studying on-the-job. The decision of suitability must be based on the criteria the employee has set, not on the appearance of an individual word (Min et al., 2022).",
          zh: "Min 和同事分析了标签集、文本分布和格式在用于上下文学习的示例中的作用。在筛选项目中，如果三个拒绝示例都包含“学生”一词，并且三个保留示例都包含“雇员”一词，则该工具可以在表面线索上获得高分。尝试增加在职学习人员、签订劳动合同的实习生以及在职学习员工。是否适合的决定必须基于员工设定的标准，而不是单个单词的出现 (Min et al., 2022)。"
        },
        {
          vi: "Việc chọn ví dụ tương tự với hồ sơ đang xét tạo ra một thay đổi lớn hơn việc viết thêm câu lệnh. Khi đó, mỗi hồ sơ có thể đi qua một bộ hướng dẫn thực tế khác nhau. Công trình về lựa chọn ví dụ cho học trong ngữ cảnh của Liu và cộng sự cho thấy đây là một bài toán riêng cần đánh giá. Nếu nhóm dùng thư viện ví dụ, ghi lại mã các ví dụ được chọn cho từng câu hỏi. Khi kiểm tra một quyết định sai, thử giữ nguyên câu hỏi và thay bộ ví dụ để biết lỗi có đi theo ví dụ hay không (Liu et al., 2025).",
          en: "Choosing an example that is similar to the record under consideration makes a bigger change than writing an additional statement. Each record can then go through a different set of practical instructions. Liu et al.'s work on example selection for learning in context shows that this is a separate problem that needs evaluation. If the team uses an example library, record the code of the examples selected for each question. When testing a wrong decision, try keeping the question the same and changing the set of examples to see if the error follows the example (Liu et al., 2025).",
          zh: "选择与所考虑的文献记录相似的示例比编写附加语句会产生更大的变化。然后，每个文献记录都可以执行一组不同的实用说明。Liu 等人关于上下文学习的示例选择的工作表明，这是一个需要评估的单独问题。如果小组使用示例库，请记录为每个问题选择的示例的代码。当测试错误的决定时，尝试保持问题相同并更改示例集，以查看错误是否遵循示例 (Liu et al., 2025)。"
        },
        {
          vi: "Một rủi ro là tài liệu được dùng làm ví dụ và tài liệu kiểm tra lại cùng xuất phát từ một thử nghiệm. Bản báo cáo hội nghị có thể xuất hiện trong tập phát triển, còn bài báo đầy đủ ở tập kiểm tra. Công cụ nhìn thấy cùng tên dự án, tên tác giả và cỡ mẫu. Chia ngẫu nhiên theo từng tệp chưa loại được sự chồng lấn này. Dựa vào phân biệt giữa nghiên cứu và báo cáo của PRISMA 2020, có thể gán mã nghiên cứu trước rồi chia theo mã, giữ các báo cáo liên quan ở cùng một phía (Page et al., 2021).",
          en: "One risk is that the example material and the review material come from the same test. The conference report may appear in the development volume, and the full paper in the test volume. The tool sees the same project name, author name, and sample size. Randomizing each file does not eliminate this overlap. Based on the distinction between research and reports of PRISMA 2020, it is possible to assign research codes first and then divide by code, keeping related reports on the same side (Page et al., 2021).",
          zh: "一种风险是示例材料和评估材料来自同一试验。会议报告可能出现在开发卷中，全文可能出现在测试卷中。该工具会看到相同的项目名称、作者姓名和样本大小。随机化每个文件并不能消除这种重叠。基于PRISMA 2020研究与报告的区别，可以先分配研究代码，然后按代码划分，将相关报告放在同一侧 (Page et al., 2021)。"
        }
      ],
      leadAnswer: {
        vi: "Thêm ví dụ có thể cung cấp cách đặt nhãn, độ dài câu trả lời hoặc dạng dữ liệu điển hình. Không nên suy từ cải thiện sau khi thêm ví dụ rằng mô hình đã hiểu đầy đủ định nghĩa. Muốn nhận diện phần đóng góp, hãy thay đổi từng thành phần của ví dụ.",
        en: "Additional examples can provide typical labeling, answer length, or data format. Do not infer from improvement after adding examples that the model has fully understood the definition. To identify contributions, change each element of the example.",
        zh: "其他示例可以提供典型的标签、答案长度或数据格式。添加示例后不要从改进中推断模型已完全理解定义。要确定贡献，请更改示例的每个元素。"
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
          en: "A study of prompt sensitivity using the POSIX index considers variations such as sample substitution and rewording. When applied to the screening task, write three statements that keep the same meaning but replace the position of the label definition. In the first version, place the label before the criteria. In the second version, put the label after the source paragraph. In the third version, present the labels in a table. Keep the example and record content intact. If only one presentation gives a high score, report the variation instead of selecting the highest result as representative (Chatterjee et al., 2024).",
          zh: "使用 POSIX 索引进行的提示敏感性研究考虑了样本替换和改写等变化。当应用于筛选任务时，写三个保持相同含义的语句，但替换标签定义的位置。在第一个版本中，将标签放在条件之前。在第二个版本中，将标签放在源段落之后。在第三个版本中，在表格中显示标签。保持示例和文献记录内容完整。如果只有一个演示给出高分，请报告差异，而不是选择最高结果作为代表 (Chatterjee et al., 2024)。"
        },
        {
          vi: "Để kiểm tra hành vi theo cách tiếp cận CheckList, tạo hai bản của một hồ sơ với cùng câu “sáu tháng sau can thiệp”. Thay tên địa phương hư cấu trong một bản khi địa phương không phải tiêu chí lựa chọn. Kết quả phải giữ nguyên. Tiếp đó thay “sáu tháng” bằng “sáu tuần” trong một bản khác khi giới hạn tối thiểu là sáu tháng. Kết quả phải thay đổi nếu mọi trường khác đã đủ dữ liệu. Nếu bộ chấm chỉ kiểm tra tính nhất quán, một mô hình luôn giữ nguyên nhãn có thể đạt điểm hoàn hảo dù bỏ qua thay đổi quan trọng nhất (Ribeiro et al., 2020).",
          en: "To examine behavior using the CheckList approach, create two copies of a record with the same statement “six months after intervention”. Replace fictitious locality names in a copy when locality is not a selection criterion. The results must stay the same. Then replace “six months” with “six weeks” in another version where the minimum limit is six months. The result must change if every other field has enough data. If the scorer only checks for consistency, a model that always keeps the same labels can get a perfect score despite ignoring the most important change (Ribeiro et al., 2020).",
          zh: "要使用CheckList 方法检查行为，请创建两个文献记录副本，其中包含相同的声明“干预后六个月”。当地点不是选择标准时，替换副本中的虚构地点名称。结果必须保持不变。然后在另一个版本中将“六个月”替换为“六周”，其中最小限制为六个月。如果其他每个字段都有足够的数据，结果就必须改变。如果评分者仅检查一致性，则尽管忽略了最重要的变化，但始终保持相同标签的模型仍可以获得完美分数 (Ribeiro et al., 2020)。"
        },
        {
          vi: "Kiểm tra thêm một đoạn gây nhiễu có cùng từ khóa. Một bản tóm tắt có thể ghi “dự án được tài trợ sáu tháng” ngay trước câu “khảo sát người lao động sau bốn tuần”. Các thử nghiệm về nội dung gây nhiễu và cách khai thác ngữ cảnh dài cho thấy cần chú ý cả mức tương tự và vị trí thông tin. Di chuyển câu tài trợ lên đầu hoặc cuối nhưng giữ thời gian theo dõi thật không đổi. Nếu kết quả thay đổi theo vị trí câu tài trợ, hãy yêu cầu đầu ra ghi chủ thể và sự kiện mà mốc thời gian mô tả (Liu et al., 2024; Pandia & Ettinger, 2021).",
          en: "Test one more distractor passage with the same keywords. A summary might say “project funded six months” immediately before the sentence “survey workers after four weeks.” Experiments with noisy content and long context mining show that attention needs to be paid to both similarity and information location. Move the sponsored sentence to the top or bottom but keep the actual follow-up time constant. If the output varies by sponsor sentence position, ask the output to record the subject and event the timestamp describes (Liu et al., 2024; Pandia & Ettinger, 2021).",
          zh: "使用相同的关键字再测试一段干扰段落。摘要可能会在“四个星期后调查工人”这句话之前说“项目资助六个月”。噪声内容和长上下文挖掘的实验表明，需要同时关注相似性和信息定位。将赞助句子移至顶部或底部，但保持实际后续时间不变。如果输出因发起人句子位置而异，请要求输出记录时间戳描述的主题和事件 (Liu et al., 2024; Pandia & Ettinger, 2021)。"
        },
        {
          vi: "Mỗi cặp thử cần có người đọc kiểm tra xem thay đổi có thật sự giữ hoặc đổi nghĩa như dự định hay không. Thay “từ sáu tháng” bằng “sau sáu tháng” có thể tạo mơ hồ nếu nhóm không thống nhất có tính đúng ngày tròn sáu tháng. Tương tự, viết tắt tháng trong một ngôn ngữ có thể trùng với ký hiệu đơn vị khác. Đối với bộ tài liệu đa ngôn ngữ, tách kiểm tra chất lượng bản dịch khỏi kiểm tra hành vi của mô hình. Một lỗi trong bản dịch kiểm tra có thể bị nhầm là bất ổn của câu lệnh.",
          en: "Each test pair requires a reader to check whether the change actually keeps or changes the intended meaning. Replacing “from six months” with “after six months” can create ambiguity if the team cannot agree on the correct six-month date. Similarly, the month abbreviation in one language may overlap with another unit symbol. For multilingual document sets, separate translation quality testing from model behavior testing. An error in the test translation could be mistaken for a statement instability.",
          zh: "每个测试对都要求读者检查更改是否确实保留或改变了预期含义。如果小组无法就正确的六个月日期达成一致，则用“六个月后”替换“六个月后”可能会产生歧义。类似地，一种语言中的月份缩写可能与另一种单位符号重叠。对于多语言文档集，将翻译质量测试与模型行为测试分开。测试翻译中的错误可能会被误认为语句不稳定。"
        }
      ],
      leadAnswer: {
        vi: "Một prompt được coi là ổn định trong phạm vi nào phải nói rõ phạm vi đó. Có thay đổi chỉ liên quan cách trình bày và có thay đổi làm đảo quyết định hợp lệ. Phép thử tốt cần cho thấy mô hình giữ nguyên câu trả lời ở trường hợp đầu và đổi câu trả lời ở trường hợp sau.",
        en: "Specify the conditions under which the prompt is considered stable. There are changes that are only related to presentation and there are changes that overturn the valid decision. A good test should show that the model keeps the answer the same in the first case and changes the answer in the second case.",
        zh: "应明确提示词在什么条件下可视为稳定，并说明说明该范围。有些更改仅与演示相关，有些更改会推翻有效的决定。一个好的测试应该表明模型在第一种情况下保持相同的答案，并在第二种情况下改变答案。"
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
          en: "Zhang et al.'s work on calibration in in-context learning shows that calibration bias can occur when few examples are used. Try grouping predictions with reported confidence levels from 0.8 to less than 0.9. If the average in the team is 0.85 but only 34 out of 50 are correct, the observation rate is 0.68. The 0.17 difference in this subgroup is reason for a closer look. It does not yet indicate the level of deviation across the entire range of scores or across a different set of records (Zhang et al., 2024).",
          zh: "张等人在上下文学习校准方面的研究表明，当使用的示例很少时，可能会出现校准偏差。尝试对报告的置信水平从 0.8 到小于 0.9 的预测进行分组。如果该组的平均值为 0.85，但 50 个中只有 34 个是正确的，则观察率为 0.68。该子组中 0.17 的差异值得仔细观察。它尚未表明整个分数范围或不同记录集的偏差程度 (Zhang et al., 2024)。"
        },
        {
          vi: "Nếu giao các trường hợp có điểm thấp cho người đọc, cần báo cáo đồng thời phần hồ sơ được tự xử lý và tỷ lệ sai trong phần ấy. Ví dụ, công cụ tự quyết định 70 trên 100 hồ sơ, trong đó năm hồ sơ sai. Ba mươi hồ sơ còn lại đều được người có kinh nghiệm kiểm tra và giải quyết đúng. Tỷ lệ sai của toàn quy trình là năm trên một trăm, còn tỷ lệ sai trong phần máy tự quyết là năm trên bảy mươi. Báo cáo số thứ nhất như thành tích riêng của mô hình sẽ làm mờ đóng góp của người đọc (EQUATOR Network, n.d.).",
          en: "If assigning cases with low scores to the reader, it is necessary to report at the same time the part of the dossier that is processed yourself and the error rate in that part. For example, the tool automatically decides on 70 out of 100 records, of which five are wrong. The remaining thirty documents were all checked and resolved correctly by experienced people. The error rate of the whole process is five out of one hundred, and the error rate in the machine's self-determination part is five out of seventy. Reporting the first number as the model's own merits obscures the reader's contribution (EQUATOR Network, n.d.).",
          zh: "如果将低分案例分配给读者，则需要同时报告自己处理的卷宗部分以及该部分的错误率。例如，该工具会自动判定 100 条记录中的 70 条，其中 5 条是错误的。剩下的三十份文件，全部由有经验的人检查并正确解决。整个过程的错误率为百分之五，机器自判部分的错误率为七十分之五。将第一个数字报告为模型自身的优点会掩盖读者的贡献 (EQUATOR Network, n.d.)。"
        },
        {
          vi: "Điều cần kiểm tra ở một lời giải thích là người chấm có thể xác minh lý do bằng văn bản gốc hay không. Trong nghiên cứu về khác biệt nhãn, Jiang và cộng sự cho thấy lời giải thích giúp nhận diện các cách hiểu, nhưng kết quả tự động cũng có lúc thiếu nhất quán. Nếu mô hình trả về một lý do trôi chảy nhưng trích nhầm câu về thời gian tài trợ, hãy ghi hai kết quả riêng cho nhãn và căn cứ. Không nên yêu cầu một đoạn giải thích dài để thay thế phần trích dẫn mà người đọc có thể kiểm tra trực tiếp (Jiang et al., 2023).",
          en: "What needs to be checked in an explanation is whether the examiner can verify the reasons in the original text. In their study of label discrepancies, Jiang and colleagues showed that explanations help identify interpretations, but automatic results were also inconsistent at times. If the model returns a reason smoothly but quotes the wrong statement about the funding period, write two separate results for the label and the reason. A long explanation should not be required to replace a citation that the reader can check directly (Jiang et al., 2023).",
          zh: "解释中需要检查的是审核者是否能够验证原文中的理由。在对标签差异的研究中，Jiang 和同事表明，解释有助于识别解释，但自动结果有时也不一致。如果模型顺利返回原因，但引用了有关资助期限的错误陈述，请为标签和原因写两个单独的结果。不应要求用冗长的解释来代替读者可以直接检查的引文 (Jiang et al., 2023)。"
        }
      ],
      leadAnswer: {
        vi: "Muốn dùng mức tin cậy để chuyển trường hợp khó cho con người, hãy kiểm tra xem những trường hợp được mô hình tự nhận là chắc chắn có thật sự ít sai hơn không. Khả năng sắp thứ tự hồ sơ theo rủi ro và khả năng diễn giải một con số như xác suất là hai yêu cầu khác nhau.",
        en: "If you want to use the confidence level to pass difficult cases to humans, check whether the cases that the model claims to be certain are actually less wrong. The ability to order records by risk and the ability to interpret a number as probability are two different requirements.",
        zh: "如果您想使用置信度将困难的案例传递给人类，请检查模型声称确定的案例实际上是否错误较少。按风险对记录进行排序的能力和将数字解释为概率的能力是两个不同的要求。"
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
          en: "Consider the test again with eight eligible records out of forty. Option A keeps five eligible records and one failing record. Option B keeps seven eligible records and three failing records. If all records kept are converted to full-text reading, the workload increases from six to ten passes. Of the four net increases, two were the ones the team really wanted to do. The question about budget requires four rounds, while the question about effort spent on inappropriate documents only needs two counts.",
          zh: "再次考虑一下测试，四十条中有八条通过。选项 A 保留 5 条通过记录和 1 条不通过记录。选项B保留7条通过记录和3条不通过记录。如果所有保存的记录都转换为全文阅读，工作量就会从六遍增加到十遍。在四项净增长中，有两项是团队真正想做的。关于预算的问题需要四轮，而关于在不适当的文件上花费的精力的问题只需要两次计数。"
        },
        {
          vi: "Đặt chi phí của một lượt đọc thừa bằng một đơn vị và của một lần bỏ sót bằng c đơn vị. Giả sử các lỗi cùng loại có tổn thất bằng nhau, tổng tổn thất của A là 3c + 1 và của B là c + 3. Hai phương án ngang nhau khi c bằng một. Với c bằng năm, tổng lần lượt là mười sáu và tám. Đây là kịch bản để thảo luận về giá trị của bằng chứng. Không có phép tính nào trên bốn mươi hồ sơ cho biết nhóm nên chọn năm làm trọng số.",
          en: "Let the cost of one unnecessary review be one unit and that of a missed read equal to c units. Assuming errors of the same type have equal losses, the total loss of A is 3c + 1 and that of B is c + 3. The two solutions are equal when c is equal to one. With c equal to five, the sums are sixteen and eight respectively. Here is a scenario for discussing the value of evidence. There is no calculation on the forty records that indicates the team should choose five as the weight.",
          zh: "令冗余读取的成本等于 1 个单位，而丢失读取的成本等于 c 个单位。假设相同类型的错误具有相同的损耗，则 A 的总损耗为 3c + 1，B 的总损耗为 c + 3。当 c 等于 1 时，两个解相等。当 c 等于 5 时，总和分别为 16 和 8。这是讨论证据价值的场景。没有对 40 条记录进行计算，表明研究团队应选择 5 条作为权重。"
        },
        {
          vi: "Nếu ngân sách chỉ đủ tám lượt, cả kết luận về tổn thất lẫn tỷ lệ đúng đều chưa giải quyết được bài toán. B tạo hàng đợi mười hồ sơ. Hai mục cuối có thể chính là hai nghiên cứu giúp B có lợi thế. Nhóm phải đánh giá cả quy tắc ưu tiên xử lý hàng đợi, ghi số bài đủ điều kiện thực sự được đọc trước khi hết giờ và giữ trạng thái chờ cho phần tồn. Tự động chuyển hai mục chưa đọc thành loại sẽ làm sai báo cáo về lý do loại trừ.",
          en: "If the budget covers only eight full-text reviews, neither the loss calculation nor overall accuracy settles the question. B puts ten records in the queue. The last two could be the very studies that give B its advantage. The team must also evaluate how it prioritises the queue, count eligible studies actually read before time runs out and keep the rest marked as pending. Automatically treating the two unread items as exclusions would misrepresent the reasons for exclusion.",
          zh: "如果预算只够读八篇全文，损失计算和总体准确率都不能解决问题。B 让十条记录进入队列。排在最后的两篇可能恰恰是使 B 占优的研究。团队还须评估队列的优先顺序，记录时间用完前实际读到的合格研究数，并将余下项目标为待审。把两篇未读文献自动归为排除会歪曲排除原因。"
        },
        {
          vi: "Tỷ lệ hồ sơ đạt còn làm thay đổi ý nghĩa của một nhãn giữ. Giả sử độ nhạy của B vẫn là bảy phần tám và tỷ lệ giữ nhầm vẫn là ba phần ba mươi hai. Trong một tập mới có mười sáu hồ sơ đạt và ba trăm hai mươi hồ sơ không đạt, số dự kiến giữ đúng là mười bốn, số giữ nhầm là ba mươi. Khi đó chỉ khoảng 32% hàng đợi phù hợp, thấp hơn nhiều so với bảy phần mười ban đầu. Đây là phép ngoại suy có điều kiện để lập kế hoạch nhân lực.",
          en: "The prevalence of eligible records also changes the meaning of a retention label. Suppose B's sensitivity is still seven-eighths and the false hold rate is still three-thirty-two. In a new set, there are sixteen successful records and three hundred and twenty unsuccessful records, the number expected to be kept correctly is fourteen, the number kept incorrectly is thirty. Only about 32% of the queue was then suitable, much lower than the original seven-tenths. This is a conditional extrapolation for workforce planning.",
          zh: "通过率也改变了保留标签的含义。假设B的灵敏度仍然是八分之七，错误保持率仍然是三分之三十二。在新的一组中，有十六条成功记录和三百二十条不成功记录，预计正确保存的数量为十四，错误保存的数量为三十。当时只有约32%的队列适合，远低于原来的十分之七。这是劳动力规划的条件推断。"
        }
      ],
      leadAnswer: {
        vi: "Hãy so hai prompt trên cùng hồ sơ và công khai điều kiện khiến lựa chọn đảo chiều. Khi một lỗi bỏ sót có thể làm mất nghiên cứu duy nhất của một nhóm dân số, nhóm tổng quan có lý do để chấp nhận đọc thêm nhiều hồ sơ.",
        en: "Compare the two prompts on the same record and state the conditions that cause the choice to reverse. When an error of omission can eliminate the only study of a population, the review team has reason to accept reading more records.",
        zh: "比较同一文献记录上的两个提示，并说明导致选择逆转的条件。当一个遗漏错误可以消除一个群体的唯一研究时，审查小组就有理由接受阅读更多记录。"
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
          en: "Number the eight eligible papers from one to eight. A misses papers one, two and three. If B misses paper one, retaining any paper selected by either prompt recovers papers two and three but still loses paper one. If B misses paper eight, the same rule recovers all eight. Individual scores for A and B are identical in both scenarios. Likewise, to calculate the extra reading after combining results, count the ineligible records that both prompts retained in error.",
          zh: "将八篇合格论文编号为一至八。A 漏掉一、二、三号。若 B 漏掉一号，只要任一方建议保留就保留的规则能找回二、三号，但仍会漏掉一号。若 B 漏掉八号，同一规则能找全八篇。两种情形下，A 和 B 各自的评价指标完全一样。同理，要计算合并后多读多少篇，还须统计双方共同误留的不合格记录数。"
        },
        {
          vi: "Một hướng khác là đo mức nhất trí giữa A và B bằng kappa. Hệ số của Cohen hiệu chỉnh phần nhất trí kỳ vọng từ phân bố nhãn của mỗi bên. Feinstein và Cicchetti chỉ ra những tình huống có tỷ lệ nhất trí quan sát cao mà kappa thấp. Trong bài toán này, hai bản có thể cùng loại sai mọi báo cáo viết tắt tên can thiệp. Mức nhất trí cao sẽ mô tả đúng sự giống nhau trong quyết định nhưng không cảnh báo được lỗi chung ấy (Cohen, 1960; Feinstein & Cicchetti, 1990).",
          en: "Another approach is to measure the level of agreement between A and B using kappa. Cohen's coefficient corrects the expected fraction of agreement from each party's label distribution. Feinstein and Cicchetti point to situations where there is high observational agreement and low kappa. In this problem, two versions can incorrectly classify all reports with abbreviated intervention names. A high level of unanimity accurately depicts similarity in decisions but does not warn of common errors (Cohen, 1960; Feinstein & Cicchetti, 1990).",
          zh: "另一种方法是使用 kappa 来衡量 A 和 B 之间的一致性程度。科恩系数修正了各方标签分布的预期一致比例。Feinstein 和 Cicchetti 指出了观察一致性高而 kappa 低的情况。在此问题中，两个版本可能会错误地对具有缩写干预名称的所有报告进行分类。高度一致准确地描述了决策中的相似性，但不会警告常见错误 (Cohen, 1960; Feinstein & Cicchetti, 1990)。"
        },
        {
          vi: "Trước khi phán quyết, yêu cầu hai người đọc độc lập đánh dấu cụm từ khiến họ đổi nhãn. Một người suy ra độ tuổi từ tên trường, người kia đòi khoảng tuổi cụ thể. Khi đó nhóm cần quyết định tiêu chí cho phép suy luận đến đâu và xem lại tất cả hồ sơ dùng dấu hiệu tương tự. Tài liệu về biến thiên nhãn giữa người chấm giúp giải thích vì sao một đáp án đa số có thể che đi khác biệt có hệ thống về cách hiểu nhiệm vụ (Hallgren, 2012; Plank, 2022).",
          en: "Before judging, ask two independent readers to mark the phrase that caused them to change labels. One infers age range from the school name, the other demands a specific age range. The team then needs to decide how far the criteria allow for inference and review all records that use similar markers. The literature on inter-rater label variation helps explain why a majority answer can mask systematic differences in task interpretation (Hallgren, 2012; Plank, 2022).",
          zh: "在进行判断之前，请两位独立读者标记导致他们更改标签的短语。一种是从学校名称推断年龄范围，另一种则要求具体的年龄范围。然后，团队需要决定标准允许推理的程度，并审查使用类似标记的所有记录。关于评估者间标签变化的文献有助于解释为什么多数答案可以掩盖任务解释中的系统差异 (Hallgren, 2012; Plank, 2022)。"
        },
        {
          vi: "Một thí nghiệm cho thấy mô hình có thể vượt người gán nhãn trên nền tảng cộng tác ở một số nhiệm vụ xử lý tin tức và bài đăng. Nghiên cứu sàng lọc cho tổng quan lại phải đối diện với phân bố lớp và điều kiện đưa vào của từng câu hỏi. Để dùng kết quả trước làm căn cứ thử nghiệm, hãy mô tả rõ ai làm đối chứng, họ được huấn luyện ra sao và điều gì xảy ra khi họ không chắc chắn. Thay cộng tác viên bằng chuyên gia có thể thay đổi cả câu hỏi so sánh (Gilardi et al., 2023; Khraisha et al., 2024).",
          en: "An experiment shows that the model can outperform human labelers on a collaborative platform in some news and post processing tasks. Research screening for a review must confront the class distribution and inclusion conditions of each question. To use previous results as a basis for testing, clearly describe who the controls were, how they were trained, and what happened when they were uncertain. Replacing collaborators with experts can change the comparison question as well (Gilardi et al., 2023; Khraisha et al., 2024).",
          zh: "实验表明，在某些新闻和社交媒体帖文处理任务中，该模型可以在协作平台上优于人工贴标者。审查的研究筛选必须面对每个问题的班级分布和纳入条件。使用以前的结果作为测试的基础，清楚地描述控制者是谁，他们是如何训练的，以及当他们不确定时会发生什么。用专家取代合作者也可以改变比较问题 (Gilardi et al., 2023; Khraisha et al., 2024)。"
        }
      ],
      leadAnswer: {
        vi: "Bảng tổng số không cho biết hai prompt cùng bỏ qua bài nào. Muốn biết một quy trình kết hợp có cứu được trường hợp khó hay không, phải nối kết quả theo mã hồ sơ và đọc riêng các trường hợp cả hai cùng sai.",
        en: "The aggregate table does not indicate which items the two prompts skipped at the same time. If you want to know whether a combined procedure can save a difficult case or not, you must connect the results by case code and read separately the cases where both are wrong.",
        zh: "总计表并不表明两个提示同时跳过了哪些项目。如果你想知道一个组合程序是否可以挽救一个困难的案例，你必须将结果通过案例代码连接起来，并分别阅读两者都错误的案例。"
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
          en: "For example, the output says “retain for full-text review” but the program accepts only the exact word “retain”. If the software treats every unfamiliar string as an exclusion, the error lies at the interface between language and code. Reprocess identical outputs with two parsers, record the number of invalid strings and compare the IDs whose labels changed. When revising the parser, publish the scores under the old rules and explain the change. Keeping inputs, derived files and code separate makes this comparison possible (Wilson et al., 2017).",
          zh: "例如，输出写的是“保留以查阅全文”，程序却只接受“保留”二字。若软件把所有陌生字符串都视为排除，问题出在语言与程序代码的接口。用两个解析器重新读取相同的输出，记录无效字符串数量并比较标签发生变化的编号。修改解析器时，公布旧规则下的结果并说明修改理由。将输入文件、衍生文件与代码分开保存有助于完成这项核对 (Wilson et al., 2017)。"
        },
        {
          vi: "Khi có quyền chia sẻ, gắn báo cáo với phiên bản cụ thể của bộ thử để người khác biết chính xác mình đang kiểm tra bản nào. Nếu tài liệu có giới hạn phân phối, có thể công khai ví dụ tự tạo cùng quy tắc chấm, nêu cách xin tiếp cận dữ liệu thật và ghi rõ phần người ngoài chưa thể lặp lại. Định danh phiên bản trên Zenodo giúp phân biệt một lần phát hành với tập hợp các lần cập nhật của cùng tài liệu (Zenodo, n.d.).",
          en: "When you have sharing permission, tie the report to a specific version of the test set so others know exactly which version they are testing. If the document has limited distribution, you can publish a self-made example with scoring rules, state how to get access to real data, and clearly state what parts cannot be replicated by outsiders. Version identifiers on Zenodo help distinguish a single release from a set of updates of the same document (Zenodo, n.d.).",
          zh: "当您具有共享权限时，请将报告与测试集的特定版本相关联，以便其他人确切地知道他们正在测试哪个版本。如果文档分发有限，可以发布一个自制的示例，并附上评分规则，说明如何获取真实数据，并明确说明哪些部分不能被外人复制。Zenodo 上的版本标识符有助于区分同一文档的单个版本和一组更新 (Zenodo, n.d.)。"
        },
        {
          vi: "Cuối cùng, cho người chưa tham gia viết prompt chọn ngẫu nhiên một quyết định loại rồi truy ngược từ dòng thống kê về nhãn, đoạn trích và điều khoản áp dụng. Nếu gặp một trích đoạn có thật nhưng chỉ nói về nghiên cứu trước, ghi nhận lỗi quy thuộc bằng chứng. Cách tách từng mệnh đề để đánh giá hỗ trợ một câu hỏi rất cụ thể ở đây. Chính nghiên cứu đang xét có đặc điểm được nêu trong lý do loại hay chỉ nhắc đến đặc điểm ấy trong phần dẫn nhập? (Min et al., 2023).",
          en: "Finally, have people who haven't participated in writing the prompt randomly choose a category decision and then trace back from the statistics line to the label, excerpt, and applicable terms. If you come across a quote that is real but only talks about previous research, note the error in attribution of evidence. This way of separating each clause to evaluate supports a very specific question here. Does the study under consideration have the characteristics mentioned in the rationale or does it only mention that characteristic in the introduction? (Min et al., 2023).",
          zh: "最后，让没有参与编写提示的人随机选择一个类别决策，然后从统计行追溯到标签、摘录和适用术语。如果您遇到真实的引用，但仅谈论以前的研究，请注意证据归属的错误。这种分离每个子句进行评估的方式支持了一个非常具体的问题。正在考虑的研究是否具有基本原理中提到的特征，还是仅在引言中提到了该特征？ (Min et al., 2023)。"
        },
        {
          vi: "Một biên bản bàn giao tốt có thể kết thúc bằng quyết định tạm thời như sau. Nhóm dùng B để xếp thứ tự đọc trong vòng thử kế tiếp. Mọi hồ sơ thiếu thông tin về tuổi đều chuyển cho hai người xem xét. Sau một tuần, nhóm đối chiếu số lượt đọc thực tế với dự toán và kiểm tra lại các trường hợp cả hai bản đều loại. Nếu xuất hiện nghiên cứu đủ điều kiện trong nhóm này, người phụ trách sẽ truy tìm tất cả hồ sơ có cùng cách diễn đạt trước khi tiếp tục. Quyết định ấy cho biết ai làm gì khi giả định ban đầu thất bại.",
          en: "A good handover record can end with a temporary decision as follows. The team uses B to rank the reading order in the next round of testing. Any records lacking age information will be forwarded to two people for review. After a week, the team compares the actual number of reads with the estimate and rechecks the cases where both versions are rejected. If eligible research appears in this group, the curator will hunt down all records with the same wording before proceeding. That decision dictates who does what when the initial assumption fails.",
          zh: "良好的交接记录可以以如下临时决定结束。小组使用 B 对下一轮测试的阅读顺序进行排序。任何缺少年龄信息的记录将转发给两个人进行审查。一周后，团队将实际读取次数与估计次数进行比较，并重新检查两个版本都被拒绝的情况。如果符合条件的研究出现在该组中，策展人将在继续之前搜寻具有相同措辞的所有记录。该决定决定了当最初的假设失败时谁该做什么。"
        }
      ],
      leadAnswer: {
        vi: "Hãy giữ một bản kết quả có thể chấm lại ngay cả khi nhà cung cấp đã thay mô hình. Tách bước gọi dịch vụ khỏi bước đọc nhãn giúp xác định thay đổi phát sinh ở câu trả lời hay ở cách nhóm xử lý nó.",
        en: "Keep a copy of the results so you can re-score even if the provider has changed the model. Separating the service call step from the label reading step helps determine whether the change occurred in the response or in how the team handled it.",
        zh: "保留结果的副本，以便即使提供商更改了模型，您也可以重新评分。将服务调用步骤与标签读取步骤分开有助于确定响应中是否发生了变化，或者团队如何处理它。"
      }
    }
  ],
  words: 3572
};

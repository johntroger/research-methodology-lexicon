export default {
  abstract: {
    vi: "Một nhóm muốn tự động nhận diện lời đe dọa trong phản hồi của nhân viên. Sau một trăm câu thử, người đọc và mô hình thống nhất ở chín mươi câu. Bài viết hỏi kết quả đó cho phép giao phần việc nào cho máy. Bằng cách dựng lại bảng chéo từ những phân bố khác nhau, bài viết chỉ ra vì sao cùng một tỷ lệ trùng nhãn có thể đi kèm với việc mất toàn bộ tín hiệu hiếm hoặc với khả năng nhận diện tương đối cân bằng. Phân tích phân biệt sự nhất trí, tính đúng đắn của nhãn và giá trị của quyết định sau mã hóa. Một quy trình thử được đề xuất để chọn đơn vị quan sát, giữ lại bất đồng, xử lý trường hợp thiếu nhãn và kiểm tra tác động của việc dùng AI làm người đọc đầu tiên. Các phép tính dùng dữ liệu mô phỏng. Kết luận phụ thuộc vào mục đích đo và tổn thất khi bỏ qua một trường hợp.",
    en: "A team wants to automatically identify threats in employee responses. A human reader and a model agree on ninety of one hundred test sentences. The question is which tasks this finding justifies delegating to the model. By reconstructing cross-tabulations from different distributions, the paper shows how identical agreement rates can mask either complete failure to detect a rare signal or relatively balanced recognition. The analysis distinguishes agreement, label accuracy and the value of decisions made after coding. A test procedure is proposed to select the observation unit, retain disagreement, handle missing labels, and test the impact of using AI as a first reader. The calculations use simulated data. The conclusion depends on the purpose of measurement and the loss of ignoring a case.",
    zh: "团队希望自动识别员工反馈中的威胁。在试评的一百个句子中，读者和模型就九十个句子达成了一致。本文探讨根据这一结果可以把哪些任务交给机器。通过重建不同分布的交叉表，本文展示了相同的标签重叠率如何伴随着稀有信号的完全丢失或具有相对相等的识别能力。分析区分了判断一致性、标签正确性和编码后决策的价值。提出了一个测试程序来选择观察单元、保留分歧、处理丢失的标签，并测试使用人工智能作为第一个读者的影响。使用模拟数据进行计算。结论取决于测量的目的和忽略案例的损失。"
  },
  sections: [
    {
      id: "study-1",
      heading: {
        vi: "Hai người đọc có đang đánh dấu cùng một sự kiện?",
        en: "Are both readers marking the same event?",
        zh: "两位评审标的是同一事件吗？"
      },
      paragraphs: [
        {
          vi: "Xét một lời kể giả định được chép thành ba câu. “Trưởng phòng hẹn tôi ở lại. Chị nói nếu còn phản ánh chuyện này thì tháng sau khỏi đăng ký ca. Tôi hiểu thế là mất việc.” Người đọc thứ nhất chỉ đánh dấu câu thứ hai vì câu ấy nêu điều kiện và hậu quả. Người đọc thứ hai đánh dấu cả ba để giữ bối cảnh và phản ứng của người kể. Nếu chấm từng câu, họ chỉ trùng nhau ở một trong ba vị trí. Nếu hỏi đoạn này có tường thuật một lời đe dọa hay không, họ cùng trả lời có.",
          en: "Consider a hypothetical account transcribed into three sentences. \"The department head asked me to stay. She said that if I continued to complain about this, I would not be able to register for shifts next month. I understood that I would lose my job.\" The first reader only marks the second sentence because it states the conditions and consequences. The second reader marks all three to preserve the context and the narrator's reactions. If they mark each sentence, they only overlap in one of three positions. If asked whether this passage reported a threat, they all answered yes.",
          zh: "考虑将一个假设的叙述转录成三个句子。“部门领导让我留下来，她说如果我继续抱怨这件事，下个月就不能报班了，我明白我会丢掉工作。”第一个读者只标记第二句话，因为它陈述了条件和后果。第二个读者标记所有三个以保留上下文和叙述者的反应。如果他们标记每个句子，它们只会在三个位置之一重叠。如果被问到这段话是否报告了威胁，他们都回答是。"
        },
        {
          vi: "Cả hai cách cắt đều làm mất thông tin nếu câu hỏi thực sự là người lao động nhận biết nguy cơ mất thu nhập vào lúc nào. Lúc ấy cần giữ quan hệ giữa câu nói được thuật lại và phản ứng của người kể. Có thể đánh dấu một khoảng văn bản cho hành vi, một khoảng khác cho cách người kể hiểu hành vi đó và nối chúng bằng mã sự kiện. Từ đây mới quyết định sẽ đo độ tin cậy của việc chọn khoảng, của việc đặt nhãn hay của đường nối giữa hai khoảng.",
          en: "Both segmentation methods lose information if the real question is when workers perceive the risk of losing income. At that time, it is necessary to maintain the relationship between the reported statement and the reaction of the narrator. One space of text can be marked for the behavior, another space for how the narrator understands that behavior, and connect them with an event code. From here, it is decided to measure the reliability of choosing the interval, placing the label or the line connecting the two intervals.",
          zh: "如果真正的问题是工人何时意识到失去收入的风险，那么两种切分方式都会失去信息。这时，就需要维持所报道的陈述与叙述者的反应之间的关系。可以将一个文本空间标记为行为，另一空间标记为叙述者如何理解该行为，并将它们与事件代码连接起来。从这里开始，决定衡量选择间隔、放置标签或连接两个间隔的线的可靠性。"
        },
        {
          vi: "Trong phân tích nội dung, độ tin cậy liên quan đến cách dữ liệu được tạo ra từ văn bản. Khi nhóm chuẩn bị sẵn ranh giới câu và chỉ yêu cầu gán nhãn, kết quả phản ánh khả năng dùng chung ranh giới đó. Để biết hai người có tự tìm đúng cùng đoạn trong bản ghi hay không, cần thêm một lượt đọc mà mỗi người tự chọn đoạn. Sự khác biệt giữa hai phép thử quyết định phạm vi mà nhóm có thể tuyên bố người khác làm lại được công việc (Bakeman & Goodman, 2020; Krippendorff, 2004).",
          en: "In content analysis, reliability refers to how data is generated from the text. When the team prepared the sentence boundary and asked only to label it, the results reflected the likelihood of sharing that boundary. To know whether two people can find the same paragraph in the recording or not, one more reading session is needed in which each person chooses the paragraph themselves. The difference between the two tests determines the extent to which the team can claim the other person can do the job again (Bakeman & Goodman, 2020; Krippendorff, 2004).",
          zh: "在内容分析中，可靠性是指如何从文本生成数据。当小组准备好句子边界并只要求对其进行标记时，结果反映了共享该边界的可能性。要知道两个人是否能在录音中找到相同的段落，还需要再进行一次阅读，每个人自己选择该段落。两次测试之间的差异决定了团队可以在多大程度上声称另一个人可以再次完成这项工作 (Bakeman & Goodman, 2020; Krippendorff, 2004)。"
        },
        {
          vi: "Giả sử một người tham gia nhắc đến cùng sự kiện ở ba thời điểm. Nếu mục đích là tìm mọi cách diễn đạt sự đe dọa, ba lượt nhắc có ích. Nếu mục đích là đếm số người từng gặp sự việc, cả ba chỉ đóng góp một người. Một mô hình tìm được lượt thứ nhất rồi bỏ hai lượt sau có thể vẫn phục vụ câu hỏi thứ hai. Trong câu hỏi thứ nhất, việc bỏ cả hai cách diễn đạt gián tiếp có thể làm nhóm hiểu sai ngôn ngữ mà nhân viên dùng để tự bảo vệ.",
          en: "Suppose a participant mentions the same event at three time points. If the goal is to find ways to express threats, three reminders will help. If the purpose is to count the number of people who have experienced the incident, all three only contribute one person. A model that finds the first pass and then discards the following two passes may still serve the second question. In the first question, leaving out both indirect expressions could cause the team to misunderstand the language employees use to defend themselves.",
          zh: "假设参与者在三个时间点提到同一事件。如果目标是找到表达威胁的方法，三个提醒会有所帮助。如果目的是统计经历过该事件的人数，那么这三人只贡献了一个人。找到第一遍然后丢弃后面两遍的模型仍然可以解决第二个问题。在第一个问题中，省略这两种间接表达可能会导致团队误解员工用来保护自己的语言。"
        },
        {
          vi: "Một sổ tay mã khả dụng cần mô tả cả trường hợp gần giống nhưng nằm ngoài phạm vi. “Tháng sau chưa chắc có ca vì đơn hàng giảm” đưa ra một dự báo bất lợi. “Nếu còn khiếu nại thì tháng sau chưa chắc có ca” nối hệ quả bất lợi với hành động của người nghe. Nếu mã chỉ yêu cầu có nỗi lo, cả hai có thể phù hợp khi người kể xác nhận mình lo lắng. Nếu mã yêu cầu lời răn đe có điều kiện, điều khoản phụ trở thành chi tiết quyết định.",
          en: "A usable codebook needs to describe cases that are similar but out of scope. “Next month it is unlikely that there will be cases because of reduced orders” gives an unfavorable forecast. “If there are still complaints, it is unlikely that there will be a case next month” connects adverse consequences with the listener's actions. If the code only requires worry, both may be appropriate as the narrator acknowledges worry. If the code requires a conditional deterrent, the subclause becomes the deciding detail.",
          zh: "可用的编码手册需要描述类似但超出范围的情况。“下个月由于订单减少，不太可能出现病例”给出了不利的预测。“如果仍然有投诉，下个月就不太可能有案件”将不利后果与听众的行为联系起来。如果代码只需要担心，那么两者都可能是合适的，因为叙述者承认担心。如果代码需要有条件的威慑，则该子条款将成为决定性的细节。"
        }
      ],
      leadAnswer: {
        vi: "Trước khi lập bảng, hãy thống nhất một dòng dữ liệu đại diện cho điều gì. Một câu nói, một lượt lời, một sự kiện và một người có thể tạo ra bốn mẫu số khác nhau dù nhóm chỉ dùng một tệp phỏng vấn.",
        en: "Before creating a table, agree on what a line of data represents. One sentence, one turn of speech, one event and one person can create four different denominators even though the team only uses one interview file.",
        zh: "在创建表之前，请就一行数据代表的内容达成一致。即使小组只使用一份访谈文件，一句话、一次谈话、一件事和一个人也可以创造出四种不同的分母。"
      }
    },
    {
      id: "study-2",
      heading: {
        vi: "Đọc bảng chéo theo từng loại đồng thuận",
        en: "Reading agreement one class at a time",
        zh: "分标签阅读列联表"
      },
      paragraphs: [
        {
          vi: "Với bảng thứ nhất, bốn số lần lượt là không, mười, không và chín mươi. Nếu tạm dùng người đọc làm mốc, trong mười câu mà họ đánh dấu, máy không tìm được câu nào. Còn câu hỏi bao nhiêu phần trong các nhãn có do máy đưa ra trùng với người đọc lại không có mẫu số. Viết giá trị bằng không cho cả hai chỉ số khiến người đọc tưởng máy từng đưa ra nhãn có và lần nào cũng sai. Trong thực tế mô phỏng này, máy chưa từng đưa ra nhãn đó.",
          en: "In the first table the counts are zero, ten, zero and ninety, respectively. Taking the human reader as a provisional reference, the machine finds none of the ten sentences the reader marked. The question of what proportion of the machine’s positive labels agree with the human has no denominator. Reporting zero for both measures would suggest that the machine had issued positive labels and got every one wrong. In this simulation it never issued a positive label.",
          zh: "第一张表的四格分别为零、十、零、九十。暂以人工判断为参照，人标出的十句机器一句也没找到。至于机器所标的“是”中有多少与人一致，这一比例没有可用的分母。把两项指标都写成零会让人以为机器曾标过“是”，只是每次都错。在这个模拟案例中，机器一次也没有标过“是”。"
        },
        {
          vi: "Khi chưa chọn ai làm chuẩn, có thể hỏi một câu đối xứng. Trong tất cả lượt gán nhãn có của hai bên, bao nhiêu lượt thuộc về những câu mà bên kia cũng đánh dấu có? Mỗi câu cùng đánh dấu đóng góp hai lượt vào tử số. Bảng thứ nhất cho không trên mười. Với nhãn không, hai bên có một trăm chín mươi lượt, trong đó một trăm tám mươi lượt thuộc về những câu cùng bị loại. Mức nhất trí riêng cho nhãn không xấp xỉ 94,7%.",
          en: "Without choosing either rater as the standard, ask a symmetric question. Of all the positive ratings assigned by the two raters, how many belong to sentences the other rater also marked positive? Each jointly positive sentence contributes two ratings to the numerator. The first table gives zero out of ten. For the negative label there are 190 ratings, 180 of which belong to sentences both raters rejected. Negative agreement is therefore approximately 94.7%.",
          zh: "如果不把任何一方当作标准，可以对称地提问。双方标出的所有“是”中，有多少次所在的句子也被另一方标为“是”？双方都标“是”的每个句子为分子贡献两次。第一张表是十次中零次。双方共标了 190 次“否”，其中 180 次属于共同排除的句子。因此，“否”这一标签的一致率约为 94.7%。"
        },
        {
          vi: "Đổi sang bảng có bốn mươi lăm câu cùng đánh dấu có, năm câu chỉ người chọn, năm câu chỉ máy chọn và bốn mươi lăm câu cùng đánh dấu không. Mỗi phía dùng mỗi nhãn năm mươi lần. Mức trùng riêng của cả hai nhãn đều bằng chín mươi phần trăm. So với bảng trước, tổng số bất đồng vẫn là mười. Điều thay đổi là hướng của bất đồng và lượng thông tin sẵn có để nhận xét khả năng nhận diện loại câu mà nhóm quan tâm nhất.",
          en: "Change to a table with forty-five sentences marked yes, five sentences indicating the person choosing, five sentences indicating the machine selecting and forty-five sentences marked no. Each side uses each label fifty times. The overlap between both labels is ninety percent. Compared to the previous table, the total number of disagreements is still ten. What changes is the direction of disagreement and the amount of information available to judge the ability to identify the type of sentence that interests the team most.",
          zh: "改为一个表，其中 45 个句子标记为“是”，5 个句子表示人选择，5 个句子表示机器选择，45 个句子标记为“否”。每一方都使用每个标签五十次。两个标签之间的重叠率为百分之九十。与上表相比，不一致的总数仍然是十个。改变的是分歧的方向和可用于判断识别群体最感兴趣的句子类型的能力的信息量。"
        },
        {
          vi: "Hiện tượng tỷ lệ nhất trí cao đi kèm kappa thấp đã được phân tích qua vai trò của phân bố biên. Một cách đọc hữu ích là tính mức trùng dự kiến khi biết thói quen dùng nhãn của từng bên nhưng chưa biết họ chọn câu nào. Nếu một phía chỉ dùng một nhãn, ta có thể dự đoán chính xác bao nhiêu lần hai bên trùng nhau chỉ từ số lần phía còn lại dùng nhãn ấy. Trong trường hợp đó, quan sát từng cặp không đem lại phần trùng vượt kỳ vọng (Cohen, 1960; Feinstein & Cicchetti, 1990).",
          en: "The phenomenon of high agreement rate accompanied by low kappa has been analyzed through the role of marginal distribution. A useful reading is to calculate the expected overlap knowing each party's label usage habits but not knowing which statement they chose. If one side only uses one label, we can accurately predict how many times the two sides overlap just from the number of times the other side uses that label. In that case, observing each pair does not yield an expected overlap (Cohen, 1960; Feinstein & Cicchetti, 1990).",
          zh: "通过边际分布的作用分析了高一致率伴随低kappa的现象。一个有用的阅读是在了解各方的标签使用习惯但不知道他们选择哪个陈述的情况下计算预期重叠。如果一侧仅使用一个标签，我们可以仅根据另一侧使用该标签的次数来准确预测两侧重叠的次数。在这种情况下，观察每一对不会产生预期的重叠 (Cohen, 1960; Feinstein & Cicchetti, 1990)。"
        }
      ],
      leadAnswer: {
        vi: "Bắt đầu bằng bốn ô gồm cùng đánh dấu có, chỉ người đánh dấu có, chỉ máy đánh dấu có và cùng đánh dấu không. Mỗi ô dẫn tới một tập văn bản cần đọc và một câu hỏi kiểm tra khác nhau.",
        en: "Start with four cells. Both raters say yes, only the human says yes, only the machine says yes, or both say no. Each cell points to a different set of passages to read and a different question to investigate.",
        zh: "先列出四格，分别是双方都标“是”、仅人工标“是”、仅机器标“是”和双方都标“否”。每一格都对应一组需要阅读的文本和一个不同的核查问题。"
      }
    },
    {
      id: "study-3",
      heading: {
        vi: "Khi nào cần thay đổi thiết kế đo?",
        en: "When should the design change?",
        zh: "何时调整测量设计？"
      },
      paragraphs: [
        {
          vi: "Kappa của hai bên trong ví dụ chỉ xử lý câu trả lời có hoặc không. Nếu sổ tay chuyển sang ba mức “không có”, “hàm ý” và “nêu rõ”, nhóm cần hỏi liệu nhãn giữa có thật sự nằm giữa về cường độ hay chỉ khác về hình thức biểu đạt. Lời nói bóng gió của người có quyền sa thải có thể khiến người nghe sợ hơn một lời đe dọa trực tiếp của đồng nghiệp. Việc gán trọng số nhỏ cho mọi bất đồng ở hai mức liền nhau đã ngầm trả lời một câu hỏi lý thuyết (Hallgren, 2012).",
          en: "The two-rater kappa in the example only deals with yes or no answers. If the manual moves to three levels of “absent,” “implied,” and “stated,” the team needs to ask whether the middle label is truly middle in intensity or just different in form of expression. Insinuations from someone with the power to fire can scare the listener more than a direct threat from a colleague. Assigning a small weight to all disagreements at two adjacent levels implicitly answers a theoretical question (Hallgren, 2012).",
          zh: "示例中的双评者 kappa 仅处理是或否答案。如果手册转向“缺席”、“暗示”和“陈述”三个级别，团队需要询问中间标签是否真正处于中等强度，或者只是表达形式不同。来自有权开火的人的暗示比来自同事的直接威胁更能吓到听众。为两个相邻级别的所有分歧分配较小的权重隐含地回答了一个理论问题 (Hallgren, 2012)。"
        },
        {
          vi: "Khi ba người chia nhau đọc và mỗi đoạn chỉ được hai người bất kỳ xem, cần lưu bảng phân công cùng ma trận nhãn. Nếu một người chỉ đọc các vụ phức tạp do có kinh nghiệm, tỷ lệ bất đồng của người đó vừa phản ánh cách đọc vừa phản ánh mức khó của hồ sơ. Một cách sửa thiết kế là chọn một tập chung mà mọi người đều đọc, sau đó phân ngẫu nhiên các phần còn lại trong từng nhóm độ khó. Tập chung cho phép so sánh khi nội dung được giữ cố định.",
          en: "When three people are divided into reading and each paragraph can only be viewed by any two people, the assignment table and label matrix need to be saved. If a person only reads complex cases due to experience, that person's disagreement rate reflects both the reading style and the difficulty of the case. One way to fix the design is to choose a common volume that everyone reads, then randomize the remaining volumes into each difficulty group. Generic sets allow comparison when the content is kept constant.",
          zh: "当分成三个人阅读，每个段落只能由任意两个人查看时，需要保存分配表和标签矩阵。如果一个人由于经验而只阅读复杂的案例，那么这个人的不同意率既反映了阅读风格，也反映了案例的难度。修复设计的一种方法是选择每个人都阅读的通用卷，然后将剩余卷随机分配到每个难度组中。当内容保持不变时，通用集允许进行比较。"
        },
        {
          vi: "Đối với ô trống, hãy tách ít nhất ba nguyên nhân. Có câu chưa được phân công cho ai, có câu mô hình từ chối trả lời và có câu người đọc cho rằng cần thêm ngữ cảnh. Trong nghiên cứu mô phỏng của Zapf và cộng sự, alpha của Krippendorff cho ước lượng ổn định trong điều kiện dữ liệu thiếu hoàn toàn ngẫu nhiên được khảo sát. Nếu những đoạn nhạy cảm nhất thường bị bỏ trống, điều kiện ấy cần được xem xét lại trước khi vận dụng kết quả (Zapf et al., 2016).",
          en: "For blank cells, separate at least three causes. There are sentences that have not been assigned to anyone, there are sentences that the model refuses to answer, and there are sentences that the reader thinks need more context. In the simulation study by Zapf et al., Krippendorff's alpha for stable estimates under conditions of completely random missing data was investigated. If the most sensitive passages are often left blank, that condition needs to be reconsidered before applying the results (Zapf et al., 2016).",
          zh: "对于空白单元格，至少区分三个原因。有些句子还没有分配给任何人，有些句子模型拒绝回答，有些句子读者认为需要更多上下文。在 Zapf 等人的模拟研究中，研究了完全随机缺失数据条件下稳定估计的 Krippendorff α。如果最敏感的段落经常留空，则在应用结果之前需要重新考虑该情况 (Zapf et al., 2016)。"
        },
        {
          vi: "Thử một phân tích giới hạn. Trong một trăm câu có chín mươi câu được đọc đủ và tám mươi mốt câu trùng nhãn. Nếu mười câu còn lại đều có thể nhận một nhãn hợp lệ từ mỗi bên, tỷ lệ nhất trí trên toàn bộ tập nằm trong khoảng từ 81% đến 91%. Cận dưới giả định mười lần bất đồng, cận trên giả định mười lần trùng. Khoảng này mô tả những gì dữ liệu còn bỏ ngỏ. Nó không có mức tin cậy thống kê và cũng chưa tính bất định do chọn người tham gia.",
          en: "Try a bounds analysis. Out of a hundred sentences, ninety sentences were read completely and eighty-one sentences had the same label. If the remaining ten sentences can all receive a valid label from each side, the agreement rate across the set is between 81% and 91%. The lower bound assumes ten disagreements, the upper bound assumes ten overlaps. This range describes what the data leaves open. It has no statistical confidence level and does not account for uncertainty due to participant selection.",
          zh: "尝试进行边界分析。一百个句子中，有九十个句子读完整，八十一个句子有相同的标签。如果剩下的十个句子都能收到双方的有效标签，则整个集合的一致率在 81% 到 91% 之间。下限假设十个分歧，上限假设十个重叠。该范围描述了数据未决的内容。它没有统计置信水平，也没有考虑由于参与者选择而产生的不确定性。"
        },
        {
          vi: "Một trăm câu lấy từ hai cuộc phỏng vấn có thể chứa nhiều cách nói lặp lại của hai người. Khi mục tiêu là áp dụng cho người mới, nên để nguyên từng cuộc phỏng vấn khi chia tập luyện và tập đánh giá. Có thể bỏ lần lượt từng cuộc phỏng vấn ra khỏi bảng để xem kết luận có phụ thuộc một người kể nhiều chuyện hay không. Với chỉ hai cuộc, kết quả của phép thử này chủ yếu cho thấy nhóm cần lấy thêm nguồn lời kể đa dạng đến đâu.",
          en: "One hundred sentences taken from two interviews may contain many repetitions of the two people's utterances. When the goal is to apply to new people, it is advisable to leave each interview alone when dividing practice and assessment practice. We can remove each interview in turn from the table to see whether the conclusion depends on one person telling many stories or not. With only two sessions, the results of this test mainly show how much more diversity the team needs to source narratives.",
          zh: "两次访谈的一百句话可能包含两个人话语的多次重复。当目标是申请新人时，建议在划分练习和评估练习时不要管每次面试。我们可以依次从表中删除每个访谈，看看结论是否取决于一个人讲了很多故事。由于只有两次会议，这次测试的结果主要显示了小组需要多少多样性来获取叙述。"
        }
      ],
      leadAnswer: {
        vi: "Chọn hệ số sau khi xác định ai sẽ đọc những đơn vị nào, nhãn có thứ tự hay không và vì sao một số lượt đọc bị thiếu. Thay hệ số sau khi thấy điểm thấp có thể che mất vấn đề ở khâu lấy mẫu.",
        en: "Choose the coefficient after determining who will read which units, whether the labels are in order, and why some reads are missing. Changing the coefficient after seeing a low score may mask a sampling problem.",
        zh: "在确定谁将读取哪些单元、标签是否按顺序以及为什么缺少某些读取后选择因素。看到低分后更改系数可能会掩盖抽样问题。"
      }
    },
    {
      id: "study-4",
      heading: {
        vi: "Bất đồng nào nên được giữ lại?",
        en: "Which disagreements should survive?",
        zh: "哪些分歧应保留？"
      },
      paragraphs: [
        {
          vi: "Một người chấm nghe thấy tiếng cười nên xem lời nói là đùa. Người khác cho rằng người kể cười để giảm căng thẳng khi thuật lại chuyện đáng sợ. Nếu sổ tay yêu cầu mã hóa cảm nhận của nhân viên, cả hai đang suy đoán vượt quá lời kể. Hãy tìm đoạn người ấy giải thích phản ứng của mình. Nếu câu hỏi là cách độc giả diễn giải tiếng cười, hai cách đọc lại là dữ liệu trực tiếp. Công trình về biến thiên nhãn gợi ý lưu phân bố phản ứng trước khi chốt nhãn tổng hợp (Mostafazadeh Davani et al., 2022; Plank, 2022).",
          en: "One rater heard laughter and considered the words to be a joke. Others believe that the narrator laughs to reduce tension when narrating a scary story. If the handbook requires codification of employee feelings, both are speculating beyond the telling. Find the part where the person explains his or her reaction. If the question is how readers interpret laughter, the two readings are direct data. Work on label variation suggests saving the response distribution before finalizing the aggregate label (Mostafazadeh Davani et al., 2022; Plank, 2022).",
          zh: "一名评审者听到笑声，认为这句话是个笑话。其他人认为，叙述者在讲述恐怖故事时笑可以减轻紧张感。如果手册要求将员工的感受编入法典，那么双方都在猜测。找到该人解释他或她的反应的部分。如果问题是读者如何解读笑声，那么这两种解读就是直接数据。关于标签变化的工作建议在最终确定聚合标签之前保存响应分布 (Mostafazadeh Davani et al., 2022; Plank, 2022)。"
        },
        {
          vi: "Ngay cả khi trùng nhãn, hãy lấy mẫu lý do. Người thứ nhất đánh dấu vì nhân vật có quyền quyết định lịch làm. Người thứ hai chỉ chú ý đến từ “nghỉ”. Khi đổi câu thành “nghỉ lễ theo lịch”, quy tắc của người thứ hai có thể tạo rất nhiều báo động giả. Các nghiên cứu về giải thích nhãn mơ hồ đặt ra vấn đề người chấm có thể đi đến cùng đáp án bằng những lý do khác nhau. Cần lưu cả dấu hiệu văn bản mà mỗi bên viện dẫn (Jiang et al., 2023).",
          en: "Even when labels agree, sample the reasons behind them. The first person marks because the character has the right to decide the schedule. The second person only paid attention to the word \"rest\". When changing the sentence to “scheduled holiday”, the second reader’s rule can create a lot of false alarms. Studies on the interpretation of ambiguous labels raise the problem that the examiner may arrive at the same answer for different reasons. It is also necessary to save the textual indications cited by each side (Jiang et al., 2023).",
          zh: "即使标签一致，也要抽查理由。第一位评审者作出标记是因为角色有权决定日程。第二个人只注意了“休息”二字。当将句子更改为“预定假期”时，第二人称规则可能会产生很多误报。对模糊标签解释的研究提出了一个问题，即审核者可能会因不同的原因得出相同的答案。还需要保存双方引用的文字说明 (Jiang et al., 2023)。"
        },
        {
          vi: "Nghiên cứu của Gilardi và cộng sự gợi ý lợi ích của mô hình khi so với người gán nhãn cộng tác ở một số nhiệm vụ. Nghiên cứu về phân tích định tính bằng mô hình lại lưu ý khó khăn khi hiểu bối cảnh của lời trích. Hai kết quả có thể cùng đúng khi một nhiệm vụ đòi nhận ra dấu hiệu đã quy định sẵn còn nhiệm vụ kia đòi hiểu quan hệ quyền lực ngầm trong cả cuộc trò chuyện. Nhóm nên đánh giá riêng từng phần việc trước khi gộp chúng thành một điểm (Gilardi et al., 2023; Mehta et al., 2025).",
          en: "Gilardi et al.'s work suggests the model's advantage over collaborative human labelers on some tasks. Research on qualitative analysis using models again notes the difficulty of understanding the context of quotes. The two outcomes can be both true when one task requires recognizing prescribed signs and the other requires understanding the power relations implicit in the entire conversation. The team should evaluate each piece of work separately before combining them into one score (Gilardi et al., 2023; Mehta et al., 2025).",
          zh: "Gilardi 等人的工作表明，该模型在某些任务上比协作人类贴标者具有优势。使用模型进行定性分析的研究再次指出了理解引用上下文的困难。当一项任务需要识别规定的标志，而另一项任务需要理解整个对话中隐含的权力关系时，这两种结果可能都是正确的。团队应分别评估每件作品，然后再将其合并为一个分数 (Gilardi et al., 2023; Mehta et al., 2025)。"
        },
        {
          vi: "Trong phân tích chủ đề phản tư, nhóm có thể ghi hai bản ghi nhớ song song rồi thảo luận vị trí của người phân tích trong mỗi cách hiểu. Việc buộc các thành viên đạt cùng hệ số với máy có thể làm nghèo phần giải thích nếu khác biệt đó vốn giúp phát hiện điều chưa được đặt tên. Tiêu chuẩn thuyết phục lúc này nằm ở sự nhất quán giữa câu hỏi, cách đọc và lập luận về chủ đề, cùng khả năng trình bày các bước đã đưa nhóm đến kết luận (Braun & Clarke, 2021; Braun & Clarke, 2023).",
          en: "In reflexive thematic analysis, the team might write two parallel memos and then discuss the analyst's position in each interpretation. Forcing members to have the same coefficient as the machine can impoverish the explanation if that difference helps to reveal the unnamed. The standard of persuasion now lies in the consistency between the question, the reading and reasoning about the topic, and the ability to present the steps that led the team to the conclusion (Braun & Clarke, 2021; Braun & Clarke, 2023).",
          zh: "在反思性主题分析中，小组可能会写两份平行的备忘录，然后讨论分析师在每种解释中的立场。如果这种差异有助于揭示未命名的内容，那么强迫成员具有与机器相同的系数可能会使解释变得贫乏。现在说服的标准在于问题、对主题的阅读和推理之间的一致性，以及展示引导小组得出结论的步骤的能力 (Braun & Clarke, 2021; Braun & Clarke, 2023)。"
        },
        {
          vi: "Nếu mục tiêu lại là xây dựng khái niệm từ ngôn ngữ của người tham gia, hãy ghi riêng cách gọi của họ và thuật ngữ lý thuyết mà nhóm đề xuất. Hai bên có thể trùng hoàn toàn khi chép cụm “mất ca” nhưng khác nhau khi gọi đó là bất an kinh tế hay kiểm soát kỷ luật. Sự nhất trí ở lớp đầu chưa bảo đảm bước khái quát hóa tiếp theo có căn cứ. Việc tách lớp giúp người phản biện xác định chính xác chỗ cần yêu cầu thêm bằng chứng (Gioia et al., 2013).",
          en: "If the goal is to build concepts from the participants' language, record separately their labels and the theoretical terminology proposed by the group. The two sides may be completely identical when copying the phrase \"losing shifts\" but different when calling it economic insecurity or disciplinary control. Consensus at the first level does not guarantee that the next step of generalization is valid. Separation helps reviewers pinpoint where additional evidence is required (Gioia et al., 2013).",
          zh: "如果目标是从参与者的语言构建概念，请分别记录他们的标签和小组提出的理论术语。双方在抄袭“丢班”这个词时可能完全相同，但在称之为经济不安全或纪律控制时却有所不同。第一层的共识并不能保证下一步的泛化是有效的。分离可以帮助审稿人查明哪里需要额外的证据 (Gioia et al., 2013)。"
        }
      ],
      leadAnswer: {
        vi: "Hãy phân biệt lỗi đọc sót, quy tắc chưa đủ rõ và khác biệt có căn cứ giữa các góc nhìn. Lỗi đọc sót cần sửa, bất cập của sổ tay cần thử lại, còn khác biệt góc nhìn đôi khi là kết quả nghiên cứu quan trọng nhất.",
        en: "Distinguish between errors of reading, rules that are not clear enough, and valid differences between perspectives. Misreads need to be corrected, handbook inadequacies need to be tried again, and differences in perspective are sometimes the most important research results.",
        zh: "区分阅读错误、不够清晰的规则以及观点之间的有效差异。误读需要纠正，手册不足之处需要重试，视角的差异有时才是最重要的研究成果。"
      }
    },
    {
      id: "study-5",
      heading: {
        vi: "Thiết kế phép thử cho người đọc có trợ giúp",
        en: "Testing assisted reading",
        zh: "评估辅助阅读"
      },
      paragraphs: [
        {
          vi: "Có thể chia các cuộc phỏng vấn thành từng cặp tương tự về độ dài, chủ đề và số nhân vật. Trong mỗi cặp, phân ngẫu nhiên một cuộc cho điều kiện có gợi ý. Đổi điều kiện giữa những người đọc sao cho mỗi người đều có phần làm độc lập và phần có hỗ trợ, nhưng không gặp lại chính đoạn mình đã chấm. Lưu cả thứ tự làm việc. Nếu người đọc học được một quy tắc mới từ phần có hỗ trợ, phần độc lập làm sau đó cũng có thể chịu ảnh hưởng.",
          en: "Interviews can be divided into pairs of similar length, topic, and number of characters. In each pair, randomly assign one to the cue condition. Change the conditions between readers so that each person has an independent part and a supported part, but does not see the same passage he or she marked again. Save the working order as well. If the reader learns a new rule from the supported section, the independent section that follows may also be influenced.",
          zh: "访谈可以分为长度、主题和涉及人物数量相近的若干对。在每一对中，随机分配一个到提示条件。改变读者之间的条件，使每个人都有独立的部分和受支持的部分，但不会再次看到他或她标记的相同段落。同时保存工作订单。如果读者从受支持的部分学到了新规则，则随后的独立部分也可能会受到影响。"
        },
        {
          vi: "Dành một phần hồ sơ cho cách làm thứ ba. Người đọc chốt nhãn sơ bộ rồi mới được thấy gợi ý và có thể sửa. Ghi lý do từng lần đổi ý. Trong hai mươi lần sửa giả định, nếu mười hai lần chuyển từ sai sang đúng, năm lần từ đúng sang sai và ba lần chuyển giữa hai loại sai, số nhãn đúng chỉ tăng ròng bảy. Phép tính này giả định có nhiều hơn hai nhãn và có một chuẩn đối chiếu độc lập. Với mã nhị phân, đổi từ một nhãn sai sang nhãn sai khác là bất khả thi.",
          en: "Reserve some records for a third approach. Readers commit to an initial label before seeing the suggestion and may then revise it. Record the reason for every change. Suppose that of twenty revisions, twelve correct an error, five introduce an error and three switch between incorrect labels. The net gain is only seven correct labels. This assumes more than two labels and an independent reference standard. With binary coding, a switch between two incorrect labels is impossible.",
          zh: "为第三种方式预留部分记录。读者先确定初步标签，再看建议并决定是否修改。记录每次改判的理由。假设二十次修改中有十二次由错改对，五次由对改错，三次从一种错误改为另一种错误，则正确标签只净增七个。这个计算假定标签超过两类且有独立参照标准。二元编码不可能从一个错误标签改成另一个错误标签。"
        },
        {
          vi: "Đối với mô hình, giữ một tập văn bản cố định để thử các thay đổi nhỏ trong cách giao việc. Trước tiên đảo thứ tự ví dụ. Tiếp theo diễn đạt lại định nghĩa bằng câu có nghĩa tương đương đã được người đọc xác nhận. Những công trình về thứ tự minh họa và độ nhạy với cách viết prompt cho lý do thực hiện hai phép thử riêng. Khi kết quả thay đổi, lưu cặp câu cụ thể để xem người dùng có vô tình thay đổi điều kiện của nhãn hay không (Chatterjee et al., 2024; Lu et al., 2022).",
          en: "For modeling, keep a fixed set of text to try out small changes in assignment. First reverse the order of the example. Next, restate the definition in a sentence with an equivalent meaning that has been confirmed by the reader. The works on illustrative order and sensitivity to prompt writing give reason for performing two separate tests. When the results change, save the specific sentence pair to see if the user accidentally changed the label's condition (Chatterjee et al., 2024; Lu et al., 2022).",
          zh: "对于建模，保留一组固定的文本以尝试分配中的小变化。首先颠倒示例的顺序。接下来，用已被读者确认的等效含义的句子重述定义。关于说明性顺序和提示写作敏感性的著作给出了执行两个单独测试的理由。当结果改变时，保存特定的句子对，看看用户是否不小心改变了标签的条件 (Chatterjee et al., 2024; Lu et al., 2022)。"
        },
        {
          vi: "Cần tách việc dạy máy định dạng khỏi việc dạy máy phân biệt khái niệm. Một ví dụ có thể chỉ giúp mô hình biết phải trả về một mã hợp lệ thay vì một câu giải thích. Hãy đếm số lần trả sai định dạng trước và sau khi thêm ví dụ, rồi so riêng các trường hợp mà cả hai lần đều có nhãn hợp lệ. Nếu mức tăng chỉ xuất hiện ở tỷ lệ đọc được đầu ra, cải tiến chủ yếu nằm ở khả năng vận hành của chương trình (Min et al., 2022).",
          en: "It is necessary to separate teaching the machine to format from teaching the machine to distinguish concepts. An example might just help the model know to return a valid code instead of an explanation. Count the number of malformed returns before and after adding the example, then compare the cases where both returns have a valid label. If the increase occurs only in the rate at which the output is read, the improvement is mainly in the operability of the program (Min et al., 2022).",
          zh: "有必要将教导机器格式化和教导机器区分概念分开。一个示例可能只是帮助模型知道返回有效代码而不是解释。计算添加示例之前和之后的错误返回的数量，然后比较两个返回都具有有效标签的情况。如果仅提高读取输出的速率，那么改进主要在于程序的可操作性 (Min et al., 2022)。"
        },
        {
          vi: "Sau đó thử thay đổi có chủ ý một chi tiết quyết định. Thay “nếu khiếu nại” bằng “dù có khiếu nại hay không” và giữ nguyên phần sau nói về việc giảm ca. Nếu mục tiêu là nhận diện điều kiện gắn với hành vi khiếu nại, nhãn cần được xem lại. Thay tên nhân vật bằng tên hư cấu khác trong cùng vai trò thì kỳ vọng giữ nhãn. Cách thiết kế theo hành vi giúp nhóm chỉ ra ranh giới mà mô hình bỏ qua ngay cả khi điểm trung bình cao (Ribeiro et al., 2020).",
          en: "Then try consciously changing a decisive detail. Replace “if a complaint is made” with “whether a complaint is made or not” and keep the following part about reducing shifts. If the goal is to identify conditions associated with complaint behavior, the label needs to be revisited. Replacing the character's name with another fictional name in the same role is expected to keep the label. Behavioral design helps the team show boundaries that the model misses even when the average score is high (Ribeiro et al., 2020).",
          zh: "然后尝试有意识地改变一个决定性的细节。将“如果投诉”替换为“如果投诉”，并保留以下有关减少轮班的部分。如果目标是确定与投诉行为相关的情况，则需要重新审视标签。用同一角色中的另一个虚构名字替换角色的名字预计会保留该标签。行为设计可以帮助团队显示模型错过的边界，即使平均分数很高 (Ribeiro et al., 2020)。"
        }
      ],
      leadAnswer: {
        vi: "Để biết AI có giúp người mã hóa làm việc tốt hơn hay không, hãy so kết quả của người có trợ giúp với người làm độc lập trên những hồ sơ tương đương. Chỉ so máy với người chưa đo được tác động của việc nhìn thấy gợi ý.",
        en: "To see if AI helps coders do better work, compare the results of people with help with those of independent workers on comparable profiles. Only comparing machines to humans has not yet measured the impact of seeing the cue.",
        zh: "要了解人工智能是否可以帮助编码者更好地工作，请将接受帮助的人的结果与具有类似资料的独立工作者的结果进行比较。仅将机器与人类进行比较尚未衡量看到提示的影响。"
      }
    },
    {
      id: "study-6",
      heading: {
        vi: "Từ bảng kiểm tra tới quyết định giao việc",
        en: "From audit to delegation",
        zh: "从核查到分工"
      },
      paragraphs: [
        {
          vi: "Nếu một nhãn có dẫn đến điều tra nội bộ, có thể giới hạn máy ở bước sắp thứ tự đọc. Mọi trường hợp đều được người có trách nhiệm xem xét trước khi có hành động. Nhóm đo thời gian từ lúc tiếp nhận đến khi đọc được trường hợp cần chú ý, đồng thời theo dõi thời gian chờ dài nhất của nhóm máy xếp cuối. Một hàng đợi giúp phát hiện sớm ví dụ rõ ràng nhưng làm chậm các trường hợp nói bóng gió có thể làm tăng chênh lệch trong khả năng được lắng nghe.",
          en: "If a label leads to an internal investigation, the machine can be limited to the read order step. Every case is reviewed by the responsible person before action is taken. The team measures the time from reception to reading the case that needs attention, and also tracks the longest waiting time of the team of machines ranked last. A queue helps detect obvious examples early, but delays instances of innuendo that can increase the odds of being heard.",
          zh: "如果标签导致内部调查，则机器可以仅限于读取顺序步骤。每个案件在采取行动之前都会由负责人进行审查。研究团队测量了从接收到读取需要关注的案例的时间，并且还跟踪了排名最后的一组机器的最长等待时间。队列有助于及早发现明显的例子，但会延迟可能增加被听到的几率的暗示实例。"
        },
        {
          vi: "Ngay cả khi chỉ chia sẻ bảng bất đồng trong nhóm, hãy xem một dòng có thể tiết lộ ai. Tên chức vụ hiếm, ca làm đặc biệt và mốc thời gian có thể ghép lại thành dấu hiệu nhận dạng. Có thể giao bảng số đếm cho người tính hệ số, giữ nguyên văn ở nơi được phép và dùng định danh nội bộ để người có quyền quay lại điều tra trường hợp khó. Việc lược chi tiết cần giữ được quan hệ quyền lực mà nhóm đang mã hóa (Garfinkel, 2015; UK Data Service, n.d.).",
          en: "Even if just sharing a disagreement sheet within the group, see who a line can reveal. Rare position names, special shifts, and timelines can be combined into identification marks. It is possible to hand over the count table to the person calculating the coefficients, keep the original text where permitted, and use internal identifiers so that authorized personnel can return to investigate difficult cases. The omission of detail needs to preserve the power relations that the team is encoding (Garfinkel, 2015; UK Data Service, n.d.).",
          zh: "即使只是在小组内分享一张分歧表，也要看看一行记录可以透露谁。罕见的职位名称、特殊班次和时间线可以组合成识别标记。可以将计数表交给计算系数的人，在允许的情况下保留原始文本，并使用内部标识符，以便授权人员可以返回调查疑难案件。细节的省略需要保留该群体正在编码的权力关系 (Garfinkel, 2015; UK Data Service, n.d.)。"
        },
        {
          vi: "Khi viết báo cáo phỏng vấn, mô tả người tham gia mã hóa và cách hình thành chủ đề theo những mục thích hợp của COREQ. Bổ sung vai trò của mô hình, nội dung chỉ dẫn, thời điểm người đọc thấy nhãn và bước xác minh đầu ra theo hướng dẫn báo cáo sử dụng AI. Nếu có một cuộc họp để thống nhất cách đọc, giữ bảng trước cuộc họp và biên bản sau cuộc họp thành hai sản phẩm riêng để người khác thấy phần nào là kết quả của thương lượng (EQUATOR Network, n.d.; Tong et al., 2007).",
          en: "When writing the interview report, describe the coding participants and how themes were formed according to the appropriate sections of the COREQ. Add the role of the model, the content of the instructions, when the reader sees the label, and the step to verify the output according to the AI usage reporting instructions. If there is a meeting to agree on reading, keep the pre-meeting table and post-meeting minutes as two separate products so others can see what part of the negotiation is the result (EQUATOR Network, n.d.; Tong et al., 2007).",
          zh: "在撰写访谈报告时，描述编码参与者以及如何根据 COREQ 的相应部分形成主题。添加模型的角色、指令的内容、读者何时看到标签，以及根据 AI 使用情况报告指令验证输出的步骤。如果有会议就阅读内容达成一致，请将会前表格和会后会议纪要作为两个单独的产品保留，以便其他人可以看到谈判结果的哪一部分 (EQUATOR Network, n.d.; Tong et al., 2007)。"
        },
        {
          vi: "Một dấu hiệu cần tạm dừng có thể là phát hiện lần đầu một câu bị bỏ qua vì người nói dùng tiếng địa phương mà sổ tay chưa đề cập. Lúc ấy hãy tìm thêm các cách diễn đạt tương tự trong những đoạn từng bị cả người và máy bỏ qua, mời người hiểu bối cảnh xem xét và đưa ví dụ mới vào phần huấn luyện. Chỉ đánh giá lại trên các cuộc phỏng vấn chưa dùng để sửa quy tắc. Báo cáo cả số hồ sơ phải đọc lại vì thay đổi này.",
          en: "A sign to pause might be the first discovery of a sentence being skipped because the speaker is using a dialect that the handbook doesn't cover. At that time, look for more similar expressions in passages that have been overlooked by both humans and machines, invite people who understand the context to review and include new examples in the training session. Only reassess on unused interviews to edit the rule. Report the number of documents that have to be re-read because of this change.",
          zh: "暂停的标志可能是第一次发现句子被跳过，因为说话者使用的是手册未涵盖的方言。那时，在被人类和机器忽视的段落中寻找更多相似的表达方式，邀请了解上下文的人回顾并在培训课程中加入新的例子。仅重新评估未使用的访谈来编辑规则。报告由于此更改而必须重新阅读的文档数量。"
        },
        {
          vi: "Nếu nhóm chỉ có đủ nguồn lực kiểm tra một phần nhỏ số câu cùng bị loại, hãy ghi cách chọn mẫu và giữ khả năng truy ngược từ mỗi câu đến cuộc phỏng vấn. Chọn toàn bộ những câu ngắn nhất vì đọc nhanh sẽ bỏ qua chính những đoạn dài có nhiều lượt chuyển ý. Một mẫu ngẫu nhiên trong từng nhóm độ dài cho phép nhìn thấy cả hai dạng lỗi. Khi tính tỷ lệ chung, cần đưa các nhóm về đúng tỷ trọng ban đầu của chúng trong kho văn bản.",
          en: "If the team only has the resources to test a small portion of the rejected statements, document how the sample was selected and maintain the ability to trace each statement back to the interview. Choose all the shortest sentences because reading quickly will skip long paragraphs with many turns of thought. A random sample within each length group allows both types of error to be seen. When calculating the overall proportion, it is necessary to return the groups to their original proportion in the corpus.",
          zh: "如果团队只有资源来测试一小部分被拒绝的陈述，请记录如何选择样本并保持将每个陈述追溯到访谈的能力。选择所有最短的句子，因为快速阅读会跳过带有许多思路的长段落。每个长度组内的随机样本允许看到两种类型的错误。在计算总体比例时，需要将各组恢复到其在语料库中的原始比例。"
        }
      ],
      leadAnswer: {
        vi: "Một quyết định triển khai phải nêu rõ máy được phép làm gì với từng nhãn, ai có quyền xem lại văn bản gốc và dấu hiệu nào khiến nhóm dừng tự động hóa. Hãy đặt điều kiện đó trước khi mở tập đánh giá cuối.",
        en: "An implementation decision must clearly state what machines are allowed to do with each label, who has permission to review the original text, and what signals cause the team to stop automation. Set that condition before opening the final review volume.",
        zh: "实施决策必须明确说明允许机器对每个标签执行哪些操作、谁有权查看原始文本以及哪些信号导致团队停止自动化。在打开最终评论卷之前设置该条件。"
      }
    }
  ],
  words: 3577
};

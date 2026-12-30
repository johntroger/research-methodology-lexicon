export default {
  abstract: {
    vi: "Một nhóm muốn tự động nhận diện lời đe dọa trong phản hồi của nhân viên. Sau một trăm câu thử, người đọc và mô hình thống nhất ở chín mươi câu. Bài viết hỏi kết quả đó cho phép giao phần việc nào cho máy. Bằng cách dựng lại bảng chéo từ những phân bố khác nhau, bài viết chỉ ra vì sao cùng một tỷ lệ trùng nhãn có thể đi kèm với việc mất toàn bộ tín hiệu hiếm hoặc với khả năng nhận diện tương đối cân bằng. Phân tích phân biệt sự nhất trí, tính đúng đắn của nhãn và giá trị của quyết định sau mã hóa. Một quy trình thử được đề xuất để chọn đơn vị quan sát, giữ lại bất đồng, xử lý trường hợp thiếu nhãn và kiểm tra tác động của việc dùng AI làm người đọc đầu tiên. Các phép tính dùng dữ liệu mô phỏng. Kết luận phụ thuộc vào mục đích đo và tổn thất khi bỏ qua một trường hợp.",
    en: "Can a model screen staff feedback for threats after matching a reader on ninety of a hundred sentences? Simulated tables show how the same agreement can hide total loss of a rare signal or relatively balanced recognition. We distinguish agreement, correctness and decision value, then consider unit selection, disagreement, missing labels and AI-first reading. Delegation depends on purpose and the cost of overlooking a case.",
    zh: "模型与人对一百句员工反馈中的九十句判断一致，能否据此筛查威胁？模拟列联表展示相同比例如何对应完全漏掉罕见信号或较均衡的识别。本文区分一致性、正确性和决策价值，讨论分析单位、分歧、缺失标签及机器先读的影响。分工取决于目的和遗漏代价。"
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
          en: "In a fictional account, a manager asks someone to stay, threatens loss of shifts for further complaints, and the speaker fears dismissal. One reader marks only the conditional threat, another all three sentences for context. They match on one sentence but agree at passage level.",
          zh: "虚构叙述中，主管让员工留下，称再反映问题就不能排班，员工担心丢工作。一人只标条件威胁，另一人连同上下文标三句。逐句仅一句一致，整段判断却相同。"
        },
        {
          vi: "Cả hai cách cắt đều làm mất thông tin nếu câu hỏi thực sự là người lao động nhận biết nguy cơ mất thu nhập vào lúc nào. Lúc ấy cần giữ quan hệ giữa câu nói được thuật lại và phản ứng của người kể. Có thể đánh dấu một khoảng văn bản cho hành vi, một khoảng khác cho cách người kể hiểu hành vi đó và nối chúng bằng mã sự kiện. Từ đây mới quyết định sẽ đo độ tin cậy của việc chọn khoảng, của việc đặt nhãn hay của đường nối giữa hai khoảng.",
          en: "For a question about when workers recognise an income risk, link a reported act and its interpretation with an event ID. Boundary choice, labelling and linking each need separate assessment.",
          zh: "若研究何时意识到收入风险，应以事件编号连接行为与当事人的理解，分别评估边界、标签和关联。"
        },
        {
          vi: "Trong phân tích nội dung, độ tin cậy liên quan đến cách dữ liệu được tạo ra từ văn bản. Khi nhóm chuẩn bị sẵn ranh giới câu và chỉ yêu cầu gán nhãn, kết quả phản ánh khả năng dùng chung ranh giới đó. Để biết hai người có tự tìm đúng cùng đoạn trong bản ghi hay không, cần thêm một lượt đọc mà mỗi người tự chọn đoạn. Sự khác biệt giữa hai phép thử quyết định phạm vi mà nhóm có thể tuyên bố người khác làm lại được công việc (Bakeman & Goodman, 2020; Krippendorff, 2004).",
          en: "Reliability concerns data production. Fixed sentences test labelling within supplied boundaries. An independent segmentation exercise is needed to assess whether readers locate the same passage (Bakeman & Goodman, 2020; Krippendorff, 2004).",
          zh: "可靠性涉及数据生成过程。预切句子只能测试给定边界下的标注。还要独立划分文本，才能评估双方是否找到同一段 (Bakeman & Goodman, 2020; Krippendorff, 2004)。"
        },
        {
          vi: "Giả sử một người tham gia nhắc đến cùng sự kiện ở ba thời điểm. Nếu mục đích là tìm mọi cách diễn đạt sự đe dọa, ba lượt nhắc có ích. Nếu mục đích là đếm số người từng gặp sự việc, cả ba chỉ đóng góp một người. Một mô hình tìm được lượt thứ nhất rồi bỏ hai lượt sau có thể vẫn phục vụ câu hỏi thứ hai. Trong câu hỏi thứ nhất, việc bỏ cả hai cách diễn đạt gián tiếp có thể làm nhóm hiểu sai ngôn ngữ mà nhân viên dùng để tự bảo vệ.",
          en: "Three mentions by one participant count differently for linguistic variation and exposed people. Finding only the first may suffice for a person count while losing the indirect language used for protection.",
          zh: "同一人提及三次，研究表达方式时都重要，统计涉及人数时只算一人。只找到首次可能保住人数，却漏掉用于自我保护的间接表达。"
        },
        {
          vi: "Một sổ tay mã khả dụng cần mô tả cả trường hợp gần giống nhưng nằm ngoài phạm vi. “Tháng sau chưa chắc có ca vì đơn hàng giảm” đưa ra một dự báo bất lợi. “Nếu còn khiếu nại thì tháng sau chưa chắc có ca” nối hệ quả bất lợi với hành động của người nghe. Nếu mã chỉ yêu cầu có nỗi lo, cả hai có thể phù hợp khi người kể xác nhận mình lo lắng. Nếu mã yêu cầu lời răn đe có điều kiện, điều khoản phụ trở thành chi tiết quyết định.",
          en: "Contrast reduced shifts due to lower demand with reduced shifts conditional on complaining. Both may evoke reported worry. Only the latter supplies an explicit deterrent condition.",
          zh: "订单减少导致排班减少与因投诉被削减排班都可能引发忧虑。若编码对象是附条件的威慑，只有后者提供明确条件。"
        }
      ],
      leadAnswer: {
        vi: "Trước khi lập bảng, hãy thống nhất một dòng dữ liệu đại diện cho điều gì. Một câu nói, một lượt lời, một sự kiện và một người có thể tạo ra bốn mẫu số khác nhau dù nhóm chỉ dùng một tệp phỏng vấn.",
        en: "Define what a row represents. A sentence, turn, event or person gives four possible denominators in one transcript.",
        zh: "先定义每行的含义。同一份访谈可按句子、话轮、事件或个人计算，分母各异。"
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
          en: "For counts 0, 10, 0, 90, recall against the human is zero. Precision is undefined because the model never predicted a positive. Recording zero for both misrepresents what happened.",
          zh: "四格为零、十、零、九十。以人为参照，召回率为零。机器从未报阳性，精确率无定义，两项都写零会误导。"
        },
        {
          vi: "Khi chưa chọn ai làm chuẩn, có thể hỏi một câu đối xứng. Trong tất cả lượt gán nhãn có của hai bên, bao nhiêu lượt thuộc về những câu mà bên kia cũng đánh dấu có? Mỗi câu cùng đánh dấu đóng góp hai lượt vào tử số. Bảng thứ nhất cho không trên mười. Với nhãn không, hai bên có một trăm chín mươi lượt, trong đó một trăm tám mươi lượt thuộc về những câu cùng bị loại. Mức nhất trí riêng cho nhãn không xấp xỉ 94,7%.",
          en: "Use a symmetric measure by counting positive ratings on jointly positive items twice and dividing by all positive ratings. This gives 0/10. Negative agreement is 180/190, about 94.7%.",
          zh: "对称算法将共同阳性的评价次数计两次，除以全部阳性评价次数，得零比十。阴性一致率为一百八十除以一百九十，约百分之九十四点七。"
        },
        {
          vi: "Đổi sang bảng có bốn mươi lăm câu cùng đánh dấu có, năm câu chỉ người chọn, năm câu chỉ máy chọn và bốn mươi lăm câu cùng đánh dấu không. Mỗi phía dùng mỗi nhãn năm mươi lần. Mức trùng riêng của cả hai nhãn đều bằng chín mươi phần trăm. So với bảng trước, tổng số bất đồng vẫn là mười. Điều thay đổi là hướng của bất đồng và lượng thông tin sẵn có để nhận xét khả năng nhận diện loại câu mà nhóm quan tâm nhất.",
          en: "Counts 45, 5, 5, 45 yield fifty uses per label per reader and 90% agreement for each class. Ten disagreements remain, with different directions and evidence about the focal class.",
          zh: "改为四十五、五、五、四十五。每方各标签用五十次，两类一致率均为九成。分歧仍有十次，方向和目标类别的信息量却不同。"
        },
        {
          vi: "Hiện tượng tỷ lệ nhất trí cao đi kèm kappa thấp đã được phân tích qua vai trò của phân bố biên. Một cách đọc hữu ích là tính mức trùng dự kiến khi biết thói quen dùng nhãn của từng bên nhưng chưa biết họ chọn câu nào. Nếu một phía chỉ dùng một nhãn, ta có thể dự đoán chính xác bao nhiêu lần hai bên trùng nhau chỉ từ số lần phía còn lại dùng nhãn ấy. Trong trường hợp đó, quan sát từng cặp không đem lại phần trùng vượt kỳ vọng (Cohen, 1960; Feinstein & Cicchetti, 1990).",
          en: "Marginal distributions explain how high agreement can coexist with low kappa. With one constant rater, the other’s frequency of that label already determines the match count. Pairing adds no excess agreement (Cohen, 1960; Feinstein & Cicchetti, 1990).",
          zh: "边际分布解释了高一致率与低 κ 并存的现象。若一方只用一个标签，另一方使用该标签的次数就决定了匹配次数，配对未增加超出预期的一致 (Cohen, 1960; Feinstein & Cicchetti, 1990)。"
        }
      ],
      leadAnswer: {
        vi: "Bắt đầu bằng bốn ô gồm cùng đánh dấu có, chỉ người đánh dấu có, chỉ máy đánh dấu có và cùng đánh dấu không. Mỗi ô dẫn tới một tập văn bản cần đọc và một câu hỏi kiểm tra khác nhau.",
        en: "Start with joint positives, human-only positives, machine-only positives and joint negatives. Each cell suggests a different audit.",
        zh: "先列共同阳性、仅人判阳性、仅机器判阳性和共同阴性。每格对应不同复核问题。"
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
          en: "Moving to absent, implied and explicit requires asking whether explicitness orders severity. An indirect threat from a supervisor can be more frightening than a colleague’s direct one. Adjacent weights encode a theoretical judgement (Hallgren, 2012).",
          zh: "无、暗示、明示是否代表严重程度的顺序？上司暗示可能比同事明说更令人害怕。对相邻分歧赋低权重本身就是理论判断 (Hallgren, 2012)。"
        },
        {
          vi: "Khi ba người chia nhau đọc và mỗi đoạn chỉ được hai người bất kỳ xem, cần lưu bảng phân công cùng ma trận nhãn. Nếu một người chỉ đọc các vụ phức tạp do có kinh nghiệm, tỷ lệ bất đồng của người đó vừa phản ánh cách đọc vừa phản ánh mức khó của hồ sơ. Một cách sửa thiết kế là chọn một tập chung mà mọi người đều đọc, sau đó phân ngẫu nhiên các phần còn lại trong từng nhóm độ khó. Tập chung cho phép so sánh khi nội dung được giữ cố định.",
          en: "With rotating pairs, retain assignments. A specialist receiving difficult cases has a confounded disagreement rate. Give all readers a shared set and randomise remaining assignments within difficulty strata.",
          zh: "轮换配对时保留分工表。专家若只读难例，分歧率受难度影响。设置共同样本，其余按难度分层随机分配。"
        },
        {
          vi: "Đối với ô trống, hãy tách ít nhất ba nguyên nhân. Có câu chưa được phân công cho ai, có câu mô hình từ chối trả lời và có câu người đọc cho rằng cần thêm ngữ cảnh. Trong nghiên cứu mô phỏng của Zapf và cộng sự, alpha của Krippendorff cho ước lượng ổn định trong điều kiện dữ liệu thiếu hoàn toàn ngẫu nhiên được khảo sát. Nếu những đoạn nhạy cảm nhất thường bị bỏ trống, điều kiện ấy cần được xem xét lại trước khi vận dụng kết quả (Zapf et al., 2016).",
          en: "Separate unassigned, refused and context-dependent ratings. Zapf and colleagues found stable alpha estimates under simulated completely random missingness. Selective gaps on sensitive passages challenge that condition (Zapf et al., 2016).",
          zh: "区分未分配、拒答和缺上下文。Zapf 等的模拟中，完全随机缺失时 α 估计稳定。敏感段落集中缺失则须重新评估 (Zapf et al., 2016)。"
        },
        {
          vi: "Thử một phân tích giới hạn. Trong một trăm câu có chín mươi câu được đọc đủ và tám mươi mốt câu trùng nhãn. Nếu mười câu còn lại đều có thể nhận một nhãn hợp lệ từ mỗi bên, tỷ lệ nhất trí trên toàn bộ tập nằm trong khoảng từ 81% đến 91%. Cận dưới giả định mười lần bất đồng, cận trên giả định mười lần trùng. Khoảng này mô tả những gì dữ liệu còn bỏ ngỏ. Nó không có mức tin cậy thống kê và cũng chưa tính bất định do chọn người tham gia.",
          en: "With 81 matches among 90 complete pairs in 100 items, overall agreement could be 81–91% if every missing pair could be rated. These are logical bounds, without a confidence level or sampling uncertainty.",
          zh: "一百条中九十条完整、八十一条一致。若缺失项均可补评，总一致率介于百分之八十一至九十一。这是逻辑界限，未包含抽样不确定性。"
        },
        {
          vi: "Một trăm câu lấy từ hai cuộc phỏng vấn có thể chứa nhiều cách nói lặp lại của hai người. Khi mục tiêu là áp dụng cho người mới, nên để nguyên từng cuộc phỏng vấn khi chia tập luyện và tập đánh giá. Có thể bỏ lần lượt từng cuộc phỏng vấn ra khỏi bảng để xem kết luận có phụ thuộc một người kể nhiều chuyện hay không. Với chỉ hai cuộc, kết quả của phép thử này chủ yếu cho thấy nhóm cần lấy thêm nguồn lời kể đa dạng đến đâu.",
          en: "Keep interviews intact across development and evaluation. Leave one interview out at a time to assess dependence on a prolific speaker. With only two, this mainly signals the need for broader sampling.",
          zh: "开发与评估按完整访谈切分。逐次去掉一场，考察是否依赖某位多言者。若只有两场，主要提示需要扩大取样。"
        }
      ],
      leadAnswer: {
        vi: "Chọn hệ số sau khi xác định ai sẽ đọc những đơn vị nào, nhãn có thứ tự hay không và vì sao một số lượt đọc bị thiếu. Thay hệ số sau khi thấy điểm thấp có thể che mất vấn đề ở khâu lấy mẫu.",
        en: "Choose a statistic after defining reader assignments, scale and missingness. Switching after a low score can hide sampling problems.",
        zh: "先确定分配、量尺和缺失原因，再选系数。低分后换指标可能掩盖抽样问题。"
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
          en: "Laughter may suggest joking or tension relief. Both infer the employee’s feelings without confirmation. For a study of readers’ interpretations, however, both are observations. Preserve the distribution before aggregation (Mostafazadeh Davani et al., 2022; Plank, 2022).",
          zh: "笑声可被理解为玩笑或缓解紧张。若研究员工感受，两者都待确认。若研究读者理解，两者都是观察值，应先保留分布 (Mostafazadeh Davani et al., 2022; Plank, 2022)。"
        },
        {
          vi: "Ngay cả khi trùng nhãn, hãy lấy mẫu lý do. Người thứ nhất đánh dấu vì nhân vật có quyền quyết định lịch làm. Người thứ hai chỉ chú ý đến từ “nghỉ”. Khi đổi câu thành “nghỉ lễ theo lịch”, quy tắc của người thứ hai có thể tạo rất nhiều báo động giả. Các nghiên cứu về giải thích nhãn mơ hồ đặt ra vấn đề người chấm có thể đi đến cùng đáp án bằng những lý do khác nhau. Cần lưu cả dấu hiệu văn bản mà mỗi bên viện dẫn (Jiang et al., 2023).",
          en: "Sample rationales even for matches. Authority over shifts and the word “leave” may produce the same label, yet only the latter triggers on holiday leave. Capture each reader’s textual cue (Jiang et al., 2023).",
          zh: "一致时也抽查理由。排班权与“休息”一词可能得到同一标签，后者却可能误判节假日休息。应保存各方依据 (Jiang et al., 2023)。"
        },
        {
          vi: "Nghiên cứu của Gilardi và cộng sự gợi ý lợi ích của mô hình khi so với người gán nhãn cộng tác ở một số nhiệm vụ. Nghiên cứu về phân tích định tính bằng mô hình lại lưu ý khó khăn khi hiểu bối cảnh của lời trích. Hai kết quả có thể cùng đúng khi một nhiệm vụ đòi nhận ra dấu hiệu đã quy định sẵn còn nhiệm vụ kia đòi hiểu quan hệ quyền lực ngầm trong cả cuộc trò chuyện. Nhóm nên đánh giá riêng từng phần việc trước khi gộp chúng thành một điểm (Gilardi et al., 2023; Mehta et al., 2025).",
          en: "Strong crowd-comparison results and difficulty interpreting quotations can coexist. Recognising a specified cue differs from interpreting power across an interview. Evaluate each operation separately (Gilardi et al., 2023; Mehta et al., 2025).",
          zh: "在众包比较中表现良好与难以理解引文背景可以并存。识别指定线索和解释整场访谈的权力关系需要分别评估 (Gilardi et al., 2023; Mehta et al., 2025)。"
        },
        {
          vi: "Trong phân tích chủ đề phản tư, nhóm có thể ghi hai bản ghi nhớ song song rồi thảo luận vị trí của người phân tích trong mỗi cách hiểu. Việc buộc các thành viên đạt cùng hệ số với máy có thể làm nghèo phần giải thích nếu khác biệt đó vốn giúp phát hiện điều chưa được đặt tên. Tiêu chuẩn thuyết phục lúc này nằm ở sự nhất quán giữa câu hỏi, cách đọc và lập luận về chủ đề, cùng khả năng trình bày các bước đã đưa nhóm đến kết luận (Braun & Clarke, 2021; Braun & Clarke, 2023).",
          en: "In reflexive thematic analysis, compare memos and analyst positions. Enforcing agreement with a machine may suppress discovery. Argue for coherence among questions, interpretation and theme development (Braun & Clarke, 2021; Braun & Clarke, 2023).",
          zh: "反思性主题分析可比较备忘录和分析者立场。强求与机器一致会抑制发现，应说明问题、解释和主题发展如何连贯 (Braun & Clarke, 2021; Braun & Clarke, 2023)。"
        },
        {
          vi: "Nếu mục tiêu lại là xây dựng khái niệm từ ngôn ngữ của người tham gia, hãy ghi riêng cách gọi của họ và thuật ngữ lý thuyết mà nhóm đề xuất. Hai bên có thể trùng hoàn toàn khi chép cụm “mất ca” nhưng khác nhau khi gọi đó là bất an kinh tế hay kiểm soát kỷ luật. Sự nhất trí ở lớp đầu chưa bảo đảm bước khái quát hóa tiếp theo có căn cứ. Việc tách lớp giúp người phản biện xác định chính xác chỗ cần yêu cầu thêm bằng chứng (Gioia et al., 2013).",
          en: "Separate participants’ terms from theoretical constructs. Agreement on “lost shifts” does not establish economic insecurity or disciplinary control. Distinct levels locate the inference needing support (Gioia et al., 2013).",
          zh: "分开当事人用语与理论概念。对“失去班次”一致，并不能确定是经济不安全感还是纪律控制。分层有助于定位需要证据的推断 (Gioia et al., 2013)。"
        }
      ],
      leadAnswer: {
        vi: "Hãy phân biệt lỗi đọc sót, quy tắc chưa đủ rõ và khác biệt có căn cứ giữa các góc nhìn. Lỗi đọc sót cần sửa, bất cập của sổ tay cần thử lại, còn khác biệt góc nhìn đôi khi là kết quả nghiên cứu quan trọng nhất.",
        en: "Separate oversights, underspecified rules and defensible perspectives. Correct the first, retest the second and consider reporting the third as a finding.",
        zh: "区分漏读、规则不清与合理视角差异。前者纠正，第二种复测，第三种可能就是研究发现。"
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
          en: "Pair interviews by length, topic and speakers. Randomise assistance within pairs and balance conditions across readers without repeating passages for a reader. Track order for possible carryover.",
          zh: "按长度、主题和人物配对，组内随机分配辅助条件。每人体验两种条件但不重复读同段，记录顺序以识别学习影响。"
        },
        {
          vi: "Dành một phần hồ sơ cho cách làm thứ ba. Người đọc chốt nhãn sơ bộ rồi mới được thấy gợi ý và có thể sửa. Ghi lý do từng lần đổi ý. Trong hai mươi lần sửa giả định, nếu mười hai lần chuyển từ sai sang đúng, năm lần từ đúng sang sai và ba lần chuyển giữa hai loại sai, số nhãn đúng chỉ tăng ròng bảy. Phép tính này giả định có nhiều hơn hai nhãn và có một chuẩn đối chiếu độc lập. Với mã nhị phân, đổi từ một nhãn sai sang nhãn sai khác là bất khả thi.",
          en: "A third arm reveals advice after an initial decision. Among twenty changes, twelve corrections, five regressions and three wrong-to-wrong changes yield seven net gains. This needs an independent standard and more than two labels. Binary flips cannot stay wrong.",
          zh: "第三组先独立判断再看建议。二十次修改中十二次改对、五次改错、三次从错到另一种错，净增七次正确。需要独立标准且标签超过两类，二元翻转不可能仍错。"
        },
        {
          vi: "Đối với mô hình, giữ một tập văn bản cố định để thử các thay đổi nhỏ trong cách giao việc. Trước tiên đảo thứ tự ví dụ. Tiếp theo diễn đạt lại định nghĩa bằng câu có nghĩa tương đương đã được người đọc xác nhận. Những công trình về thứ tự minh họa và độ nhạy với cách viết prompt cho lý do thực hiện hai phép thử riêng. Khi kết quả thay đổi, lưu cặp câu cụ thể để xem người dùng có vô tình thay đổi điều kiện của nhãn hay không (Chatterjee et al., 2024; Lu et al., 2022).",
          en: "On fixed text, separately reorder examples and paraphrase definitions after checking equivalence. Inspect changed pairs for unintended rule changes (Chatterjee et al., 2024; Lu et al., 2022).",
          zh: "固定文本，分别改变示例顺序和经确认等义的定义措辞。检查变化个案是否无意中改变规则 (Chatterjee et al., 2024; Lu et al., 2022)。"
        },
        {
          vi: "Cần tách việc dạy máy định dạng khỏi việc dạy máy phân biệt khái niệm. Một ví dụ có thể chỉ giúp mô hình biết phải trả về một mã hợp lệ thay vì một câu giải thích. Hãy đếm số lần trả sai định dạng trước và sau khi thêm ví dụ, rồi so riêng các trường hợp mà cả hai lần đều có nhãn hợp lệ. Nếu mức tăng chỉ xuất hiện ở tỷ lệ đọc được đầu ra, cải tiến chủ yếu nằm ở khả năng vận hành của chương trình (Min et al., 2022).",
          en: "Examples can teach format. Count malformed outputs separately and compare records valid under both conditions. Better parseability alone is an operational gain (Min et al., 2022).",
          zh: "示例可能只教会格式。分别统计格式错误，并比较两种条件都可解析的记录。仅解析率升高属于运行改善 (Min et al., 2022)。"
        },
        {
          vi: "Sau đó thử thay đổi có chủ ý một chi tiết quyết định. Thay “nếu khiếu nại” bằng “dù có khiếu nại hay không” và giữ nguyên phần sau nói về việc giảm ca. Nếu mục tiêu là nhận diện điều kiện gắn với hành vi khiếu nại, nhãn cần được xem lại. Thay tên nhân vật bằng tên hư cấu khác trong cùng vai trò thì kỳ vọng giữ nhãn. Cách thiết kế theo hành vi giúp nhóm chỉ ra ranh giới mà mô hình bỏ qua ngay cả khi điểm trung bình cao (Ribeiro et al., 2020).",
          en: "Change “if you complain” to “whether you complain or not” to test conditionality. Renaming a fictional character in the same role should leave the label unchanged. Behavioural tests expose missed boundaries (Ribeiro et al., 2020).",
          zh: "把“若投诉”改为“不论是否投诉”测试条件关系。仅改虚构姓名则预期标签不变。行为测试能发现平均分掩盖的边界 (Ribeiro et al., 2020)。"
        }
      ],
      leadAnswer: {
        vi: "Để biết AI có giúp người mã hóa làm việc tốt hơn hay không, hãy so kết quả của người có trợ giúp với người làm độc lập trên những hồ sơ tương đương. Chỉ so máy với người chưa đo được tác động của việc nhìn thấy gợi ý.",
        en: "Compare assisted and independent readers on comparable records. Human versus machine scores alone cannot identify the effect of seeing a suggestion.",
        zh: "用可比记录比较辅助和独立阅读。仅比较人与机器的得分无法识别看到建议的影响。"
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
          en: "Where labels may trigger investigation, restrict AI to ordering, with human review before action. Track both time to urgent review and longest waits among low-ranked items, especially indirect speech.",
          zh: "若标签可能引发调查，可仅让机器排序，行动前由人复核。既测紧急项处理时间，也测低排序项最长等待，尤其关注含蓄表达。"
        },
        {
          vi: "Ngay cả khi chỉ chia sẻ bảng bất đồng trong nhóm, hãy xem một dòng có thể tiết lộ ai. Tên chức vụ hiếm, ca làm đặc biệt và mốc thời gian có thể ghép lại thành dấu hiệu nhận dạng. Có thể giao bảng số đếm cho người tính hệ số, giữ nguyên văn ở nơi được phép và dùng định danh nội bộ để người có quyền quay lại điều tra trường hợp khó. Việc lược chi tiết cần giữ được quan hệ quyền lực mà nhóm đang mã hóa (Garfinkel, 2015; UK Data Service, n.d.).",
          en: "Roles, shifts and dates may identify a speaker. Share counts for calculation, secure transcripts and link by restricted IDs. Protect the power relation needed for analysis (Garfinkel, 2015; UK Data Service, n.d.).",
          zh: "罕见职位、班次与日期组合可能识别个人。计算时共享计数，原文受控保存，用内部编号关联，并保留分析所需权力关系 (Garfinkel, 2015; UK Data Service, n.d.)。"
        },
        {
          vi: "Khi viết báo cáo phỏng vấn, mô tả người tham gia mã hóa và cách hình thành chủ đề theo những mục thích hợp của COREQ. Bổ sung vai trò của mô hình, nội dung chỉ dẫn, thời điểm người đọc thấy nhãn và bước xác minh đầu ra theo hướng dẫn báo cáo sử dụng AI. Nếu có một cuộc họp để thống nhất cách đọc, giữ bảng trước cuộc họp và biên bản sau cuộc họp thành hai sản phẩm riêng để người khác thấy phần nào là kết quả của thương lượng (EQUATOR Network, n.d.; Tong et al., 2007).",
          en: "Report coders and theme development with relevant COREQ items, adding model role, prompts, reveal timing and verification. Separate pre-meeting ratings from negotiated decisions (EQUATOR Network, n.d.; Tong et al., 2007).",
          zh: "按 COREQ 相关条目报告编码者与主题生成，并补充模型角色、提示、展示时点和验证。会前评分与协商结果分开保存 (EQUATOR Network, n.d.; Tong et al., 2007)。"
        },
        {
          vi: "Một dấu hiệu cần tạm dừng có thể là phát hiện lần đầu một câu bị bỏ qua vì người nói dùng tiếng địa phương mà sổ tay chưa đề cập. Lúc ấy hãy tìm thêm các cách diễn đạt tương tự trong những đoạn từng bị cả người và máy bỏ qua, mời người hiểu bối cảnh xem xét và đưa ví dụ mới vào phần huấn luyện. Chỉ đánh giá lại trên các cuộc phỏng vấn chưa dùng để sửa quy tắc. Báo cáo cả số hồ sơ phải đọc lại vì thay đổi này.",
          en: "A dialect-related miss can trigger a pause. Search joint negatives, consult a contextual reader, update training, test on untouched interviews and report the re-review burden.",
          zh: "发现方言导致遗漏时可暂停，回查共同阴性，请熟悉语境者复核，更新训练后用未见访谈测试，并报告重审工作量。"
        },
        {
          vi: "Nếu nhóm chỉ có đủ nguồn lực kiểm tra một phần nhỏ số câu cùng bị loại, hãy ghi cách chọn mẫu và giữ khả năng truy ngược từ mỗi câu đến cuộc phỏng vấn. Chọn toàn bộ những câu ngắn nhất vì đọc nhanh sẽ bỏ qua chính những đoạn dài có nhiều lượt chuyển ý. Một mẫu ngẫu nhiên trong từng nhóm độ dài cho phép nhìn thấy cả hai dạng lỗi. Khi tính tỷ lệ chung, cần đưa các nhóm về đúng tỷ trọng ban đầu của chúng trong kho văn bản.",
          en: "When auditing a subset of joint negatives, retain sampling details and interview IDs. Sample within length strata to include long passages, then weight estimates back to corpus proportions.",
          zh: "抽查共同阴性时记录抽样与访谈编号。按长度分层随机抽取以覆盖长段落，再按原始比例加权。"
        }
      ],
      leadAnswer: {
        vi: "Một quyết định triển khai phải nêu rõ máy được phép làm gì với từng nhãn, ai có quyền xem lại văn bản gốc và dấu hiệu nào khiến nhóm dừng tự động hóa. Hãy đặt điều kiện đó trước khi mở tập đánh giá cuối.",
        en: "Specify permitted actions, review access and stopping conditions before opening the final evaluation set.",
        zh: "打开最终评估集前确定权限、复核渠道及停止条件。"
      }
    }
  ],
  words: 3577
};

export default {
  abstract: {
    vi: "Một người phản biện yêu cầu giải thích mười hai dòng bị loại và cho biết kết quả có thay đổi hay không. Công cụ viết thư có thể tạo ngay câu trả lời đầy đủ về ngữ pháp trong khi nhóm tác giả mới làm xong một nửa công việc. Bài viết phân tích cách nhận ra khoảng cách ấy bằng việc nối từng yêu cầu với bằng chứng, thay đổi trong bản thảo và người chịu trách nhiệm. Trước khi nộp, tác giả có thể dùng phản biện mô phỏng để phát hiện giả định chưa được giải thích. Sau khi nhận quyết định, cần phân biệt nội dung phản biện thật với những điều công cụ suy diễn thêm và kiểm tra quyền sử dụng tài liệu. Tình huống mô phỏng về bản ghi trùng minh họa cách xác nhận số dòng, so sánh kết quả và xử lý yêu cầu vượt phạm vi. Bài viết kết thúc bằng cách đọc ngược thư giải trình từ bản sạch để phát hiện cam kết chưa được thực hiện.",
    en: "A reviewer asks why twelve rows were removed and whether results changed. Fluent replies can outrun completed work. We connect requests to evidence, manuscript changes and responsible authors. Simulated review can surface assumptions before submission. Official correspondence requires careful attribution and permission checks. A duplicate-record case illustrates counts, estimates, scope and reverse checks against a clean manuscript.",
    zh: "审稿人追问删除十二行的原因及结果变化。流畅回复可能超前于实际工作。本文连接要求、证据、稿件修改和责任人，区分投稿前模拟与正式通信，结合重复记录案例说明计数、估计、范围和依据清稿反查承诺。"
  },
  sections: [
    {
      id: "study-1",
      heading: {
        vi: "Một lời phê bình có ích phải dẫn đến phép kiểm tra nào?",
        en: "What check follows from a useful criticism?",
        zh: "有效批评能引出什么核查？"
      },
      paragraphs: [
        {
          vi: "Xét lời nhận xét “phương pháp chọn mẫu chưa thuyết phục”. Một tác giả có thể bổ sung mô tả địa bàn, người khác lại tính cỡ mẫu, còn người phụ trách dữ liệu muốn giải thích vì sao số dòng giảm từ ba trăm mười hai xuống ba trăm. Ba hành động đều có vẻ liên quan nhưng trả lời ba câu hỏi khác nhau. Trước khi sửa, hãy đánh dấu câu nào trong phương pháp khiến độc giả chưa biết đối tượng được tuyển ra sao, ai bị loại và điều đó ảnh hưởng đến phạm vi suy luận thế nào.",
          en: "“Sampling is unconvincing” might trigger setting details, power calculations or an explanation of 312 versus 300 rows. Locate the uncertainty about recruitment, exclusions or inference first.",
          zh: "“抽样缺乏说服力”可能引出地点、样本量或三百一十二行变三百行的解释。先定位招募、排除或推断范围的问题。"
        },
        {
          vi: "Một nhiệm vụ mô phỏng chặt hơn có thể yêu cầu đọc phần phương pháp và lập lại sơ đồ dòng mẫu bằng những con số thực sự xuất hiện. Nếu người đọc tìm thấy số người được mời và số người phân tích nhưng không tìm được số từ chối, họ phải ghi thiếu ở vị trí ấy. Thử thêm câu hỏi mỗi con số đang đếm người, lượt trả lời hay hồ sơ. Một mâu thuẫn giữa các đơn vị có thể quan trọng hơn việc thiếu một câu chuyển đoạn trong phần trình bày.",
          en: "Ask a simulated reader to reconstruct sample flow using only stated counts. Mark missing refusals and distinguish people, responses and records. Unit conflicts can outweigh prose issues.",
          zh: "请模拟读者仅按明示数字重建样本流程。标出缺失的拒访数，区分人数、回答次数和记录数。单位冲突可能重于文句问题。"
        },
        {
          vi: "Nghiên cứu của Liang và cộng sự so sánh phản hồi của mô hình với nhận xét do người phản biện viết trên các tập bản thảo cụ thể. Độ trùng cho biết một phần nội dung đã được cả hai bên chú ý. Để đánh giá một nhận xét chỉ máy nêu, tác giả vẫn cần xem nó chỉ đúng vị trí hay không, có căn cứ trong dữ liệu hay không và nếu sửa theo thì bài báo có trả lời câu hỏi rõ hơn không. Người phản biện thật cũng có thể bỏ sót lỗi (Liang et al., 2024).",
          en: "Liang and colleagues measured overlap with human reviews. Assess machine-only comments by location, evidence and benefit to the research question. Human reviews can miss errors too (Liang et al., 2024).",
          zh: "Liang 等比较模型与人工意见重合度。机器独有意见仍需按位置、证据与研究价值判断，人工也会漏错 (Liang et al., 2024)。"
        },
        {
          vi: "Một cách đánh giá khác là xem phân bố khuyến nghị của hệ thống gần với phân bố đánh giá của người phản biện đến đâu. Công trình OpenReviewer báo cáo kết quả theo hướng này. Hai hệ thống có thể cùng đề nghị chấp nhận ba trong mười bài nhưng chọn ba bài hoàn toàn khác nhau. Ngay cả khi chọn cùng bài, chúng có thể viện dẫn những lý do khác nhau. Vì vậy, cần giữ riêng đánh giá về mức điểm, chất lượng lý do và độ đúng của từng phê bình (Idahl & Ahmadi, 2025).",
          en: "OpenReviewer examines recommendation distributions. Two systems accepting three of ten may choose disjoint sets or supply different reasons. Assess scores, rationales and individual comment accuracy separately (Idahl & Ahmadi, 2025).",
          zh: "OpenReviewer 考察建议分布。两个系统都接收十篇中的三篇，入选文章可能完全不同。应分评打分、理由和意见准确性 (Idahl & Ahmadi, 2025)。"
        },
        {
          vi: "Các nghiên cứu thử đưa ChatGPT vào hoạt động đọc phản biện giúp hình dung công việc mà tác giả có thể cho thử trên bản thảo của mình. Khi đánh giá tính hữu ích, hãy ghi cả thời gian kiểm tra những lỗi không tồn tại. Một đề xuất yêu cầu bổ sung phân tích đã có trong phụ lục có thể cho thấy công cụ chưa đọc phụ lục, nhưng cũng có thể cho thấy phần chính chưa chỉ đường tới đúng bảng. Hai khả năng dẫn đến hai cách sửa khác nhau (Biswas et al., 2023).",
          en: "Feasibility work motivates trials on authors’ own manuscripts. Count time spent checking nonexistent faults. Missing an appendix might reflect input limits or weak signposting (Biswas et al., 2023).",
          zh: "可行性研究启发作者试读自有稿件。计入核查虚假问题的时间。漏看附录可能是输入不全，也可能是正文指引不清 (Biswas et al., 2023)。"
        }
      ],
      leadAnswer: {
        vi: "Hãy yêu cầu người đọc thử chỉ ra câu họ không thể đánh giá, thông tin còn thiếu và cách thông tin ấy có thể làm đổi nhận định. Một nhận xét nghe có vẻ nghiêm khắc nhưng không định vị được vấn đề sẽ khó chuyển thành hành động.",
        en: "Ask for the exact claim, missing information and how it could change the assessment. Severity alone gives little direction.",
        zh: "要求指出具体论断、缺失信息及其如何改变评价。语气严厉本身无法指导修改。"
      }
    },
    {
      id: "study-2",
      heading: {
        vi: "Ai có quyền đưa tài liệu vào công cụ?",
        en: "Who may submit material to a tool?",
        zh: "谁有权把资料交给工具？"
      },
      paragraphs: [
        {
          vi: "Một tác giả chuẩn bị nộp có thể làm việc với đoạn văn tự soạn, sau khi kiểm tra cam kết với đồng tác giả và điều kiện dữ liệu. Khi người ấy nhận lời phản biện cho một tạp chí, bản thảo của người khác được tiếp cận trong một quan hệ khác. Hướng dẫn của APA và Elsevier về tài liệu phản biện đặt giới hạn đối với việc đưa nội dung được bảo mật vào công cụ tạo sinh. Cần đọc chính sách của nơi mời phản biện tại thời điểm thực hiện (American Psychological Association, n.d.; Elsevier, n.d.).",
          en: "An author’s draft and an entrusted manuscript involve different duties. APA and Elsevier restrict handling confidential review material with generative tools. Consult the inviting venue’s current terms (American Psychological Association, n.d.; Elsevier, n.d.).",
          zh: "作者草稿与受托他稿责任不同。APA 和 Elsevier 限制以生成工具处理保密审稿资料，应核对邀请方现行规则 (American Psychological Association, n.d.; Elsevier, n.d.)。"
        },
        {
          vi: "Đối với hồ sơ xin tài trợ, thông báo của NIH về việc dùng AI tạo sinh trong đánh giá hồ sơ cần được đọc theo đúng vai trò người tham gia quy trình đánh giá của cơ quan này. Không thể dùng thông báo ấy để kết luận mọi tác giả trên thế giới đều bị cấm nhờ công cụ góp ý cho đề cương của chính họ. Điều có thể học là cách kiểm tra phạm vi của một quy định theo tổ chức ban hành, đối tượng, hành động và loại tài liệu (National Institutes of Health, 2023).",
          en: "NIH’s notice concerns participants in its grant review process. Avoid extending it to every applicant drafting a proposal. Check issuer, role, action and document type (National Institutes of Health, 2023).",
          zh: "NIH 通知针对其基金评审参与者，不能推广至所有申请者撰写自有方案。核对机构、角色、行为和资料类型 (National Institutes of Health, 2023)。"
        },
        {
          vi: "Giấu tên tác giả chưa đủ để giải quyết câu hỏi về quyền sử dụng. Một thử nghiệm về che danh tính tác giả trong phản biện xem xét chất lượng đánh giá trong bối cảnh cụ thể. Câu hỏi liệu người đọc có biết tác giả là ai khác với câu hỏi bên cung cấp dịch vụ có được phép nhận văn bản hay không. Ngay cả một bản thảo đã xóa hết tên vẫn có thể chứa phát hiện chưa công bố, hình ảnh riêng hoặc thông tin nhận diện gián tiếp người tham gia (International Committee of Medical Journal Editors, n.d.-c; McNutt et al., 1990).",
          en: "A blinding trial addresses review quality in context. Masking names cannot establish permission to transfer unpublished findings, private figures or identifiable details (International Committee of Medical Journal Editors, n.d.-c; McNutt et al., 1990).",
          zh: "盲审试验研究特定情境下的质量。删除姓名无法赋予转交未发表发现、私人图像或可识别信息的权限 (International Committee of Medical Journal Editors, n.d.-c; McNutt et al., 1990)。"
        },
        {
          vi: "Nếu chưa xác định được quyền chia sẻ thư nhận xét, có thể tự lập một bài tập giả định chỉ gồm hai số đếm và một câu hỏi chung về cách báo cáo mẫu. Dùng công cụ để đề xuất cấu trúc trả lời với các ô còn trống. Sau đó đóng công cụ và đối chiếu thư thật trong môi trường được phép. Những chính sách của Nature Portfolio và Springer Nature về trách nhiệm của người dùng cần được đọc theo vai trò cụ thể trong quy trình công bố (Nature Portfolio, n.d.; Springer Nature, n.d.).",
          en: "When permission is unclear, use invented counts and a generic question to design a blank template. Handle real correspondence only in authorised settings. Read Nature Portfolio and Springer Nature guidance by role (Nature Portfolio, n.d.; Springer Nature, n.d.).",
          zh: "权限不明时用虚构数字与通用问题设计空白模板，在授权环境处理真实来信。按角色阅读 Nature Portfolio 和 Springer Nature 指南 (Nature Portfolio, n.d.; Springer Nature, n.d.)。"
        }
      ],
      leadAnswer: {
        vi: "Quyền dùng một bản nháp do chính mình viết khác với quyền xử lý nhận xét kín, dữ liệu do đối tác cung cấp hoặc hồ sơ đang được giao thẩm định. Xác định vai trò và điều khoản áp dụng trước khi sao chép bất kỳ nội dung nào.",
        en: "Distinguish your own draft from confidential comments, partner data and assigned reviews. Check role and applicable terms before copying material.",
        zh: "自有草稿、保密意见、合作数据及受托评审材料权限不同。复制前核查角色与适用条款。"
      }
    },
    {
      id: "study-3",
      heading: {
        vi: "Mười hai dòng bị loại có nghĩa là gì?",
        en: "What do twelve removed rows mean?",
        zh: "删除十二行意味着什么？"
      },
      paragraphs: [
        {
          vi: "Giả sử tệp có hai trăm tám mươi tám người gửi đúng một lần và mười hai người gửi đúng hai lần. Tổng số dòng bằng hai trăm tám mươi tám cộng hai mươi bốn, tức ba trăm mười hai. Có hai mươi bốn dòng thuộc nhóm lặp và mười hai dòng dư nếu giữ mỗi người một lần. Sau xử lý còn ba trăm người. Viết “loại mười hai người vì trùng” sẽ khiến người đọc hiểu sai rằng có người bị loại hoàn toàn khỏi mẫu dù trong ví dụ này ai cũng còn đại diện.",
          en: "With 288 single and twelve double submissions there are 312 rows, 24 in repeated groups and twelve excess. All 300 people remain. Saying twelve people were excluded is inaccurate.",
          zh: "二百八十八人各一次，十二人各两次，共三百一十二行。重复组占二十四行，多余十二行，三百人均保留。写成排除十二人会误导。"
        },
        {
          vi: "Một cấu hình khác cũng cho đúng hai con số đầu và cuối. Hai trăm chín mươi chín người gửi một lần và một người gửi mười ba lần. Khi đó nghiệp vụ cần điều tra có thể là một thiết bị gửi lại liên tục vì mất kết nối. Cấu hình thứ nhất lại có thể liên quan đến một hướng dẫn cho phép sửa câu trả lời bằng cách nộp lại. Từ số dòng trước và sau, không thể suy ra nguyên nhân, số người liên quan hoặc mức độ tập trung của lỗi.",
          en: "Alternatively, 299 people submit once and one thirteen times. Investigate retries versus deliberate edits. Before and after counts alone cannot identify causes or concentration.",
          zh: "也可能二百九十九人各一次，一人十三次。应调查断线重传还是主动修改。前后总数无法判定原因与集中度。"
        },
        {
          vi: "Lập bảng riêng tư cho từng nhóm mã lặp với thời gian, tình trạng hoàn thành và trường dữ liệu khác nhau. Một cặp có cùng mã nhưng ở hai đợt khảo sát có thể là hai quan sát hợp lệ của thiết kế dọc. Một cặp có cùng dấu thời gian nhưng khác câu trả lời có thể đến từ việc làm tròn đến phút. Trước khi ghi đã loại trùng, xác nhận khóa đúng là mã người hay tổ hợp mã người với đợt khảo sát, rồi kiểm tra những trường hợp khóa chưa đủ phân biệt.",
          en: "Audit repeated IDs privately by time, completeness and changed fields. Different waves may be valid longitudinal observations. Rounded timestamps may tie. Confirm person versus person-wave keys.",
          zh: "按时间、完整度和差异字段内部核查。同一人不同轮次可能是有效纵向观测，时间取整可能并列。确认个人键还是个人与轮次组合键。"
        },
        {
          vi: "Nếu quy trình cho phép người tham gia sửa câu trả lời, bản hoàn chỉnh cuối có thể phản ánh ý định của họ tốt hơn bản đầu. Nếu mỗi người chỉ được trả lời một lần và bản sau xuất hiện do lỗi gửi lại, bản đầu hợp lệ có thể phù hợp hơn. Hãy tìm bằng chứng trong hướng dẫn gửi cho người tham gia và kế hoạch xử lý đã lập. Khi quy tắc mới được quyết định sau khi thấy dữ liệu, nói rõ thời điểm và lý do để độc giả đánh giá mức tự do của người phân tích (Aczel et al., 2021).",
          en: "Allowing edits may favour the last complete submission. Retries may favour the first valid one. Check participant instructions and plans. Disclose timing and reasons for post hoc decisions (Aczel et al., 2021).",
          zh: "允许修改可能适合保留最后完整记录，重传则可能保留首次有效记录。核查说明与方案，披露事后规则的时间和理由 (Aczel et al., 2021)。"
        },
        {
          vi: "Sau khi chốt quy tắc, giữ lại bảng đếm theo từng bước và mã tạo bảng. Ghi rõ quy ước sắp xếp khi hai bản có cùng thời gian, cách nhận biết bản hoàn chỉnh và cách xử lý mã người bị thiếu. Một người khác cần có khả năng dựng lại chính danh sách dòng được giữ, vì hai cách lọc có thể cùng cho ba trăm dòng nhưng giữ câu trả lời khác nhau. Lưu phiên bản phần mềm cùng dữ liệu dẫn xuất giúp xác định nơi phát sinh khác biệt (Sandve et al., 2013; Wilson et al., 2017).",
          en: "Archive counts and code, including tie breaks, completeness and missing-ID rules. Reproduce the retained row identities as different filters may both yield 300. Record software and derived data versions (Sandve et al., 2013; Wilson et al., 2017).",
          zh: "保存计数与代码，包括并列、完整性和缺编号处理。两种过滤都可剩三百行，应复核具体保留项并记录软件与衍生数据版本 (Sandve et al., 2013; Wilson et al., 2017)。"
        }
      ],
      leadAnswer: {
        vi: "Trước khi trả lời, xác nhận đơn vị của con số mười hai. Số dòng dư, số dòng thuộc nhóm có trùng và số người gửi nhiều lần có thể khác nhau rất xa. Mỗi cách đếm đòi hỏi một lời giải thích riêng.",
        en: "Identify whether twelve counts excess rows, all rows in duplicate groups or repeat submitters. Each needs a different reply.",
        zh: "先确定十二是多余行、重复组全部行还是重复提交者人数。三者需要不同解释。"
      }
    },
    {
      id: "study-4",
      heading: {
        vi: "Tách từng cam kết trong thư giải trình",
        en: "Split every commitment in the response",
        zh: "拆分回复中的承诺"
      },
      paragraphs: [
        {
          vi: "Với câu “Xin giải thích số quan sát giảm và cho biết liệu kết quả có bền nếu giữ lần gửi cuối”, tạo hai mục. Mục đầu cần sơ đồ hoặc số đếm có thể đối chiếu. Mục sau cần một lần chạy với quy tắc thay thế, cùng biến kết quả, cùng biến kiểm soát và cùng cách tính bất định. Nếu nhóm đồng thời thay mô hình, sự khác biệt giữa hai hệ số có thể do nhiều thay đổi và chưa trả lời trực tiếp yêu cầu của người phản biện.",
          en: "For attrition and last-submission robustness, provide counts then rerun with outcome, controls and uncertainty method fixed. Simultaneous model changes confound the comparison.",
          zh: "对样本减少和保留末次记录的稳健性，先给计数，再固定结果、控制和不确定性算法重跑。同时改模型会混淆比较。"
        },
        {
          vi: "Giả sử kết quả mô phỏng khi giữ bản đầu là 0,24 với khoảng từ 0,05 đến 0,43. Khi giữ bản cuối, hệ số là 0,19 với khoảng từ âm 0,02 đến 0,40. Ước lượng điểm giảm 0,05 đơn vị và vẫn dương, nhưng khoảng thứ hai bao gồm cả giá trị không. Một câu “kết quả không đổi” bỏ qua cả mức giảm lẫn phần bất định mới. Cũng chưa thể nói hai hệ số khác nhau có ý nghĩa chỉ vì một khoảng chứa không còn khoảng kia thì không.",
          en: "First versus last gives 0.24 [0.05, 0.43] and 0.19 [−0.02, 0.40]. The estimate falls 0.05 and stays positive. One interval crossing zero cannot establish a significant difference between estimates.",
          zh: "首次与末次分别为 0.24 [0.05, 0.43] 和 0.19 [−0.02, 0.40]。点估计降 0.05 仍为正。仅一区间跨零不能证明两估计显著不同。"
        },
        {
          vi: "Trong thư, trình bày thước đo và khoảng theo cùng đơn vị rồi giải thích tác động lên câu kết luận cụ thể. Nếu tóm tắt trước đó khẳng định dấu dương rất chắc chắn qua mọi cách xử lý, cần sửa cả tóm tắt. Nếu phần thảo luận dựa vào ngưỡng ứng dụng 0,20 đã được đặt từ trước, hai ước lượng nằm ở hai phía của ngưỡng. Cùng một chênh lệch nhỏ về số học có thể dẫn đến thay đổi quan trọng trong cách trình bày ý nghĩa thực tiễn.",
          en: "Use consistent units and revise abstract claims of uniformly positive results. A prespecified practical threshold of 0.20 separates the estimates and may change the discussion.",
          zh: "统一单位并修订摘要中过强的正向结论。若事先设定实用阈值 0.20，两个估计分处两侧，讨论也需调整。"
        },
        {
          vi: "Nguyên tắc làm cho thư trả lời tự đủ thông tin của Noble gợi ý đưa ngay kết quả chính vào từng mục. Có thể viết “Khi giữ lần gửi cuối, ước lượng giảm từ 0,24 xuống 0,19. Chúng tôi đã bổ sung hai khoảng ước lượng ở bảng S2 và thu hẹp kết luận ở đoạn cuối phần kết quả”. Địa chỉ trong ví dụ chỉ được dùng trong thư thật sau khi xác nhận đúng số bảng và nội dung của phiên bản nộp lại (Noble, 2017).",
          en: "Following Noble’s self-contained reply principle, give the change from 0.24 to 0.19, locate both intervals in Table S2 and identify the narrowed conclusion. Verify locations before use (Noble, 2017).",
          zh: "按 Noble 的自足回复原则，直接说明从 0.24 降至 0.19，指出表 S2 的区间及收窄结论的位置。提交前核实地址 (Noble, 2017)。"
        },
        {
          vi: "Một cách kiểm tra bằng máy là tách câu trả lời thành các mệnh đề ngắn rồi yêu cầu chỉ ra đoạn hỗ trợ từng mệnh đề. Các công trình về đánh giá tính xác thực theo từng đơn vị và quy thuộc phát biểu cho nguồn gợi ý cách làm này. Trong ví dụ, bảng S2 có thể hỗ trợ con số nhưng không chứng minh phần kết luận đã được sửa. Với mỗi động từ “đã”, người kiểm tra phải mở một bằng chứng cho đúng hành động đó (Min et al., 2023; Rashkin et al., 2023).",
          en: "Adapt atomic fact checking and source attribution. Table S2 supports numbers but cannot establish that a conclusion changed. Open evidence for every completed action (Min et al., 2023; Rashkin et al., 2023).",
          zh: "借鉴原子事实核查与来源归属。表 S2 支持数字却不能证明已改结论。逐一核实完成声明 (Min et al., 2023; Rashkin et al., 2023)。"
        }
      ],
      leadAnswer: {
        vi: "Một nhận xét có thể đòi hỏi giải thích dữ liệu, sửa phương pháp, chạy thêm phân tích và thay đổi kết luận. Chia thành các yêu cầu nhỏ để việc hoàn thành một phần không vô tình được diễn đạt như đã giải quyết toàn bộ.",
        en: "A single comment may require data explanation, methods edits, analysis and revised conclusions. Track each separately to avoid overstating completion.",
        zh: "一条意见可能涉及数据、方法、分析和结论。逐项跟踪，避免把部分完成写成全部完成。"
      }
    },
    {
      id: "study-5",
      heading: {
        vi: "Khi hai yêu cầu không thể cùng được đáp ứng",
        en: "When two requests conflict",
        zh: "要求相冲突时"
      },
      paragraphs: [
        {
          vi: "Giả sử người thứ nhất muốn bỏ toàn bộ người từng gửi nhiều lần để tránh thiên lệch. Người thứ hai muốn giữ bản sửa cuối của họ nhằm tôn trọng ý định trả lời. Theo cấu hình mười hai người gửi hai lần, phương án thứ nhất chỉ còn hai trăm tám mươi tám người, phương án thứ hai có ba trăm người. Khác biệt nằm ở cả thành phần người tham gia lẫn phiên bản câu trả lời. Để tách hai yếu tố, có thể trình bày thêm kết quả khi giữ bản đầu của cả ba trăm người.",
          en: "Dropping repeat submitters leaves 288, keeping last responses leaves 300. Show first responses for all 300 as a third analysis to separate membership from version effects.",
          zh: "删掉重复提交者剩二百八十八人，保留末次有三百人。再给三百人首次结果，区分成员与版本效应。"
        },
        {
          vi: "So bản đầu với bản cuối trên cùng ba trăm người để kiểm tra vai trò của việc sửa câu trả lời. So mẫu hai trăm tám mươi tám với mẫu đầy đủ khi giữ nguyên quy tắc chọn bản để kiểm tra ảnh hưởng của nhóm gửi nhiều lần. Nếu những người ấy thường dùng điện thoại đời cũ và gặp sự cố kết nối, loại họ hoàn toàn có thể làm thay đổi đặc điểm kinh tế của mẫu. Chỉ đưa giải thích này vào kết luận khi có dữ liệu về thiết bị hoặc ghi nhận sự cố tương ứng.",
          en: "Compare versions within 300 and membership under a fixed rule. Device failures might make exclusion selective, but require device or incident evidence before drawing that conclusion.",
          zh: "在三百人内比版本，固定规则比成员。旧设备故障或造成选择性排除，须有设备或故障记录才可下结论。"
        },
        {
          vi: "Một yêu cầu khác có thể đề nghị bổ sung chỉ báo về thu nhập gia đình dù nghiên cứu chỉ thu mức chi tiêu cá nhân. Hai biến có thể liên quan nhưng không đo cùng một khái niệm. Một câu trả lời thẳng thắn sẽ nêu biến nào đã được thu, vì sao không thể thay thế, phần suy luận nào bị ảnh hưởng và câu nào đã được sửa để tránh khẳng định quá mức. Nếu người phản biện lo về yếu tố gây nhiễu, hãy ghi nhận rằng mối lo ấy vẫn còn sau khi sửa văn bản.",
          en: "Household income cannot simply be replaced by individual spending. State collected measures, affected inference and revised wording. Acknowledge remaining confounding.",
          zh: "家庭收入不能直接用个人支出替换。说明已有测量、推断影响和改写，承认残余混杂。"
        },
        {
          vi: "Khi biên tập viên yêu cầu rút ngắn phần chính còn người phản biện yêu cầu cung cấp đủ chi tiết để làm lại, có thể giữ quy tắc quyết định trong phần phương pháp và chuyển bảng kiểm tra từng bước sang tài liệu bổ sung. Trong thư gửi từng người, ghi cả hai vị trí và giải thích phần nào chứa thông tin cần thiết để hiểu kết quả. Nếu chỉ ghi “đã chuyển sang phụ lục”, độc giả chưa biết bản chính còn đủ để đánh giá lựa chọn quan trọng nhất hay không.",
          en: "Balance brevity and reproducibility by keeping decision rules in Methods and detailed audits in supplements. Cite both locations and explain their roles.",
          zh: "正文方法保留决策规则，逐步核查表放补充材料。回复中列出两处位置及作用，兼顾简洁与复现。"
        }
      ],
      leadAnswer: {
        vi: "Hãy xác định điều người phản biện muốn kiểm tra trước khi quyết định có làm đúng thao tác được đề xuất hay không. Nếu thao tác làm thay đổi câu hỏi nghiên cứu hoặc đòi dữ liệu chưa được thu, trình bày giới hạn và phần việc thay thế có căn cứ.",
        en: "Identify the concern behind a requested operation. If it changes the question or requires unavailable data, explain the limit and a defensible alternative.",
        zh: "先识别要求背后的疑虑。若操作改变研究问题或需要未收集数据，说明限制与有依据的替代工作。"
      }
    },
    {
      id: "study-6",
      heading: {
        vi: "Ai xác nhận thư cuối cùng?",
        en: "Who signs off the final response?",
        zh: "谁确认最终回复？"
      },
      paragraphs: [
        {
          vi: "Người phụ trách dữ liệu xác nhận mã lọc và bảng đếm. Người thực hiện mô hình kiểm tra hệ số, đơn vị và khoảng ước lượng. Người viết thảo luận rà lại câu diễn giải. Có thể dùng các vai trò đóng góp của CRediT để phân công và ghi nhận công việc, nhưng việc quyết định tư cách tác giả và trách nhiệm đối với bản gửi cần đối chiếu tiêu chí của tạp chí. Tài liệu của ORI về quyền tác giả nhấn mạnh mối liên hệ giữa đứng tên và trách nhiệm (NISO, n.d.; Office of Research Integrity, n.d.).",
          en: "Assign filtering, estimates and interpretation to relevant contributors. CRediT describes contributions. Apply journal authorship criteria and consider ORI’s emphasis on responsibility (NISO, n.d.; Office of Research Integrity, n.d.).",
          zh: "按工作分配筛选、估计和解释核查。CRediT 描述贡献，署名依期刊标准，并关注 ORI 强调的责任 (NISO, n.d.; Office of Research Integrity, n.d.)。"
        },
        {
          vi: "Nếu công cụ được dùng để sửa câu tiếng Anh trong lượt đầu rồi tạo thêm mã phân tích trong lượt sau, bản khai báo ban đầu có thể đã thiếu thông tin. Hãy mở lại chính sách nơi gửi, xác định nội dung nào thuộc hỗ trợ viết, nội dung nào thuộc phương pháp nghiên cứu và lưu cách nhóm kiểm tra đầu ra. Hướng dẫn của BMJ và Wiley là ví dụ để đối chiếu phạm vi từng chính sách khi công việc thay đổi giữa hai vòng (BMJ, n.d.; Wiley, n.d.).",
          en: "A shift from language editing to code generation may require updated disclosure. Recheck the venue’s writing and methods rules and document verification. Compare BMJ and Wiley within scope (BMJ, n.d.; Wiley, n.d.).",
          zh: "从英文润色转到生成分析代码，披露可能需要更新。核查目标期刊写作与方法规定并记录验证，结合 BMJ 和 Wiley 各自范围 (BMJ, n.d.; Wiley, n.d.)。"
        },
        {
          vi: "Sau khi dàn trang, hãy tìm từng địa chỉ được nêu trong thư ở bản mà người nhận sẽ mở. Một dòng được thêm vào trang đầu có thể đẩy đoạn phương pháp sang trang khác. Có thể ghi kèm tên mục, số bảng và vài từ mở đầu để người đọc tìm lại khi phần mềm hiển thị khác nhau. Với mã và dữ liệu đã lưu ở kho cho phép chia sẻ, dùng định danh của phiên bản thực sự được phân tích để tránh trỏ tới lần cập nhật về sau (Zenodo, n.d.).",
          en: "Check final pagination and add section names, table numbers and opening words. Link the analysed repository release by version-specific identifier (Zenodo, n.d.).",
          zh: "核对最终页码并附章节、表号与开头词。仓库链接指向实际分析版本 (Zenodo, n.d.)。"
        },
        {
          vi: "Một lỗi có thể xuất hiện sau khi bài đã được công bố. Khi đó cần ghi rõ phiên bản nào chứa lỗi, bảng nào bị ảnh hưởng và kết quả sau khi tính lại, rồi thông báo cho tạp chí theo thủ tục của họ. Hướng dẫn quản lý phiên bản của ICMJE và hướng dẫn rút bài của COPE phục vụ những quyết định có phạm vi khác nhau. Đánh giá mức độ còn đáng tin của phát hiện quan trọng hơn việc suy ra hình thức xử lý chỉ từ số dòng sai (Committee on Publication Ethics, 2025; International Committee of Medical Journal Editors, n.d.-a).",
          en: "For published errors, identify affected versions, tables and recalculated results and notify the journal. Distinguish ICMJE version guidance from COPE retraction guidance. Assess reliability beyond row counts (Committee on Publication Ethics, 2025; International Committee of Medical Journal Editors, n.d.-a).",
          zh: "发表后发现错误应标明版本、表格与重算结果并通知期刊。区分 ICMJE 版本管理与 COPE 撤稿指南，按发现可信度评估 (Committee on Publication Ethics, 2025; International Committee of Medical Journal Editors, n.d.-a)。"
        },
        {
          vi: "Một lượt đọc cuối có thể bắt đầu bằng việc che toàn bộ phần diễn giải trong thư và chỉ để lại danh sách thay đổi. Nhờ một thành viên mở bản sạch rồi chỉ đúng bằng chứng cho từng mục. Sau đó làm chiều ngược lại, đánh dấu các kết quả mới xuất hiện trong bản sạch nhưng chưa được giải thích với người phản biện. Chiều thứ hai thường hữu ích khi nhiều thành viên sửa song song và một bảng mới kéo theo thay đổi ở tóm tắt hoặc phần bàn luận.",
          en: "Hide the rationale and verify every listed change in the clean copy. Reverse direction to find new results never explained in the reply, especially after parallel edits.",
          zh: "先遮住理由，对照清稿逐项核实修改。再反向寻找清稿新增而回复未解释的结果，尤其多人同时修订时。"
        },
        {
          vi: "Khi còn một phép tính chưa hoàn tất, hãy ghi trạng thái chờ trong bảng công việc nội bộ. Nếu cần trao đổi với biên tập viên về thời hạn, mô tả đúng phần đã hoàn thành và phần cần thêm thời gian. Một câu văn được viết ở thì quá khứ quá sớm có thể khiến cả nhóm tưởng công việc đã được người khác xử lý. Chỉ chuyển trạng thái sang hoàn thành khi người chịu trách nhiệm đã mở tệp đầu ra và đối chiếu với câu trong thư.",
          en: "Keep unfinished calculations pending. Communicate actual progress for deadline discussions. Close an item only after the responsible person checks the output against the reply.",
          zh: "未完成计算保持待办。沟通期限时如实报告进度，负责人对照输出与回复后才关闭事项。"
        }
      ],
      leadAnswer: {
        vi: "Mỗi cam kết cần một người có thể kiểm tra bằng chứng gốc. Trước khi gửi, đối chiếu phiên bản sạch, bản đánh dấu sửa, tài liệu bổ sung và thư theo cùng một danh sách yêu cầu đã chốt từ quyết định của biên tập viên.",
        en: "Assign each commitment to someone who can verify primary evidence. Check clean and marked manuscripts, supplements and replies against one request list.",
        zh: "每项承诺由可核原始证据者负责。按同一要求清单核对清稿、修订稿、补充资料和回复。"
      }
    }
  ],
  words: 3557
};

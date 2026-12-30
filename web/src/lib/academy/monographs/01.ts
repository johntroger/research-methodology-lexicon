export default {
  abstract: {
    vi: "Một câu khai báo có thể đúng về tên công cụ nhưng sai về vai trò của công cụ trong nghiên cứu. Chuyên khảo này xem xét cách chuyển nhật ký làm việc thành thông tin có ích cho người đọc, người phản biện và biên tập viên. Bài viết đối chiếu hướng dẫn của các tổ chức xuất bản với tài liệu về đóng góp tác giả, kiểm chứng trích dẫn và quản lý phiên bản. Trọng tâm là phân biệt hỗ trợ diễn đạt với can thiệp vào lựa chọn dữ liệu, phương pháp và diễn giải. Một tình huống giả lập về sàng lọc tài liệu cho thấy cùng một thuật toán xếp hạng có thể chỉ thay đổi thứ tự đọc hoặc làm thay đổi tập bằng chứng, tùy vào thời điểm nhóm dừng. Từ đó, bài viết đề xuất cách ghi lại quyết định, soạn lời khai theo từng vị trí và xử lý sai sót sau công bố. Các khuyến nghị cần được đối chiếu với quy định còn hiệu lực của tạp chí đích.",
    en: "A disclosure can name the right tool yet misrepresent its role. This review compares publication policies with guidance on contributorship, citation verification and version control. It distinguishes editing from interventions in data selection, methods and interpretation. In a simulated screening project, the same ranking algorithm can simply change reading order or alter the evidence base, depending on when reviewers stop. The article develops a decision record, shows how to adapt it to different submission fields and examines corrections after publication. Authors should check the target journal’s current instructions.",
    zh: "披露即使正确列出工具名称，也可能误述实际作用。本文对照出版政策、作者贡献、引文核查和版本管理指南，区分语言润色与对数据选择、方法或解释的干预。模拟筛选案例说明，同一排序算法可能仅改变阅读顺序，也可能因停止时间不同而改变证据范围。本文据此提出记录决定、填写不同投稿栏目和发表后纠错的办法。具体要求应核对目标期刊的现行指南。"
  },
  sections: [
    {
      id: "study-1",
      heading: {
        vi: "Ba câu hỏi trước khi viết lời khai",
        en: "Three questions before drafting",
        zh: "动笔前的三个问题"
      },
      paragraphs: [
        {
          vi: "Một người đứng tên có thể mô tả lý thuyết rất rõ nhưng chưa từng mở tệp lệnh dùng để loại quan sát. Một trợ lý biết chính xác tệp nào được dùng nhưng không có thẩm quyền thay đổi tiêu chí. Khi phát sinh câu hỏi sau công bố, danh sách tên theo thứ tự đóng góp không cho biết nên hỏi ai về bước loại mẫu. Văn phòng Liêm chính Nghiên cứu Hoa Kỳ đặt khả năng trả lời các câu hỏi về phương pháp, dữ liệu và diễn giải vào trọng tâm của việc xác định người thực hiện nghiên cứu. Nên thử gửi một câu hỏi cụ thể qua chuỗi trách nhiệm này ngay khi bản thảo còn ở trong nhóm (Office of Research Integrity, n.d.).",
          en: "An author may understand the theory without ever opening the exclusion script. An assistant may know the file but lack authority to change eligibility. Author order alone will not tell a reader whom to ask. The US Office of Research Integrity stresses the importance of identifying who can answer questions about methods, data and interpretation. Test that chain with a concrete question before submission (Office of Research Integrity, n.d.).",
          zh: "署名作者可能熟悉理论却没看过排除脚本，助理知道文件却无权改变标准。作者次序无法指明该向谁提问。美国研究诚信办公室强调，明确研究执行者有助于回答方法、数据和解释方面的问题。投稿前可用具体问题检验这条责任链 (Office of Research Integrity, n.d.)。"
        },
        {
          vi: "Hệ thống CRediT mô tả 14 vai trò đóng góp. Hãy dùng nó để phân biệt người viết phần mềm, người quản lý dữ liệu, người kiểm chứng và người viết bản thảo. Một người có thể đảm nhiệm nhiều vai trò, và nhiều người có thể tham gia một vai trò. Nếu nhóm giao cho mô hình đề xuất mã phân tích, người nhập câu lệnh chưa chắc là người đủ năng lực kiểm chứng phép ước lượng. Cột “người xác nhận” trong nhật ký cần chỉ tới người đã đối chiếu mã với đặc tả. Liệt kê phần mềm bên cạnh tên tác giả sẽ không cung cấp được thông tin đó (NISO, n.d.).",
          en: "CRediT describes 14 contributor roles. Distinguish software, data curation, validation and writing. Roles may overlap. Someone who prompted a model for analysis code may lack the expertise to validate the estimator. Name the person who compared the code with the specification in a separate verification field. A software name on the byline would leave that question unresolved (NISO, n.d.).",
          zh: "CRediT列出14种贡献角色。应区分软件、数据整理、验证与写作，同一人可有多个角色。提示模型生成代码的人未必能验证估计方法。核查栏应记录谁对照设定检查了代码。仅把软件列在署名处无法说明这一点 (NISO, n.d.)。"
        },
        {
          vi: "Câu hỏi thứ hai cần hồ sơ về quyền tiếp cận. Giả sử đồng tác giả cho phép sửa bản dịch của bài báo, trong khi phụ lục chứa lời kể nguyên văn từ một cộng đồng nhỏ. Quyền sửa câu chữ trong bài không tự giải đáp việc có được đưa phụ lục sang một dịch vụ bên ngoài hay không. Hướng dẫn của ICMJE về quyền riêng tư của người tham gia đặt ra giới hạn khi công bố thông tin định danh. Đối với thao tác chuyển dữ liệu trước công bố, nhóm còn phải xem lại cam kết với người tham gia và nơi xử lý đã được phê duyệt. Hai thời điểm cần được ghi riêng (International Committee of Medical Journal Editors, n.d.-c).",
          en: "Access requires a separate record. Permission to edit a translation does not settle whether an appendix of identifiable testimony may go to an external provider. ICMJE addresses privacy when publishing identifying details. For earlier transfers, check participant commitments and approved settings separately. Record both decisions (International Committee of Medical Journal Editors, n.d.-c).",
          zh: "获准修改译文不代表可以把小社区的访谈原文发给外部服务。医学期刊编辑委员会讨论发表可识别资料时的隐私。发表前传输还需核对参与者承诺和获批环境，两次决定应分开记录 (International Committee of Medical Journal Editors, n.d.-c)。"
        },
        {
          vi: "Câu hỏi cuối cùng là thông tin nào có thể làm thay đổi cách người đọc hiểu kết quả. Nếu công cụ sửa dấu phẩy, cách hiểu về việc lấy mẫu thường không đổi. Nếu công cụ quyết định trường hợp nào là ngoại lệ, độc giả cần biết biến đầu vào, tiêu chí, số trường hợp bị ảnh hưởng và cách xử lý bất đồng. Một phép thử hữu ích là giao bản mô tả đã xóa tên thương mại cho đồng nghiệp. Nếu họ vẫn dựng được đường đi từ dữ liệu gốc đến kết quả và chỉ được nơi cần kiểm tra, bản mô tả đã có phần cốt lõi. Sau đó điền lại tên, phiên bản và thời điểm dùng để truy vết.",
          en: "Ask what could change a reader’s interpretation. A comma edit rarely affects sampling. Automated outlier decisions require inputs, criteria, counts and dispute handling. Give a colleague the description without the brand name. Can they trace the data to the result and identify verification points? Then restore the tool name, version and dates for traceability.",
          zh: "考虑哪些信息会改变读者判断。标点修改通常不影响抽样，自动筛选异常值则需交代输入、标准、数量和分歧处理。暂时隐去品牌，让同事重建数据到结论的路径并指出核查点，最后补回工具、版本和日期。"
        }
      ],
      leadAnswer: {
        vi: "Khi kiểm tra một bản thảo, hãy hỏi ai có thể giải thích quyết định, công cụ đã được phép tiếp cận những gì và thông tin nào cần xuất hiện trong bài để độc giả đánh giá kết quả. Ba câu hỏi liên quan với nhau nhưng cần ba loại bằng chứng khác nhau.",
        en: "Identify who can explain the decision, what the tool was permitted to access and what readers need to evaluate the result. Each question calls for different evidence.",
        zh: "先明确谁能解释决定、工具获准接触什么，以及读者判断结果需要哪些信息。三者所需证据不同。"
      }
    },
    {
      id: "study-2",
      heading: {
        vi: "Đọc đúng phạm vi của một chính sách",
        en: "Reading the scope of a policy",
        zh: "读清政策的适用范围"
      },
      paragraphs: [
        {
          vi: "Trong hướng dẫn của BMJ, phần ghi nhận đóng góp là một vị trí để nêu việc dùng AI. Khi công cụ tham gia trực tiếp vào nghiên cứu, độc giả cần thêm mô tả phương pháp. Hãy hình dung một công cụ vừa rút gọn phần mở đầu vừa gợi ý cách phân nhóm đối tượng. Việc rút gọn có thể kiểm tra bằng hai bản văn. Việc phân nhóm lại cần một bảng cho biết trường hợp nào chuyển nhóm và vì sao. Gộp cả hai vào cụm “hỗ trợ chuẩn bị bản thảo” làm mất đúng thông tin mà người đọc muốn biết khi đánh giá so sánh giữa các nhóm (BMJ, n.d.).",
          en: "BMJ points authors to the contributor section and asks for fuller detail when AI participates in research. A tool may shorten an introduction and propose group assignments. Compare drafts for the first use and inspect a reassignment table for the second. Calling both manuscript preparation hides what readers need to assess group comparisons (BMJ, n.d.).",
          zh: "英国医学杂志指出应在贡献说明中披露，涉及研究时要补充方法。工具可能既缩写引言又建议分组。前者可比较文稿，后者要核查变更表。笼统写成辅助准备稿件会掩盖组间比较的重要信息 (BMJ, n.d.)。"
        },
        {
          vi: "Một ví dụ khác đến từ hướng dẫn của hội nghị RESPECT năm 2026. Văn bản đề cập việc công khai nội dung tạo sinh và đưa ra cách ghi nhận trong lời cảm ơn. Khi trích dẫn một hướng dẫn như vậy, phải giữ tên hội nghị và năm diễn ra. Độc giả có thể đang chuẩn bị bản mở rộng để gửi tạp chí sau hội nghị. Bản mở rộng có thể thêm thí nghiệm, đổi tác giả hoặc dùng lại mã nguồn đã sửa. Mỗi thay đổi cần được xét theo nơi nhận bản mới. Không nên đem nguyên câu cho phép trong thông báo hội nghị để trả lời câu hỏi về tạp chí (ACM RESPECT, 2026).",
          en: "The 2026 RESPECT conference addresses disclosure of generated content and illustrates acknowledgment wording. Keep the venue and year attached. A subsequent journal extension may change experiments, authors or code. Review the new submission against its own venue instead of treating conference permission as transferable (ACM RESPECT, 2026).",
          zh: "RESPECT 2026会议说明了生成内容的披露和致谢方式。引用时保留会议及年份。扩展为期刊论文后，实验、作者或代码可能变化，应按新期刊要求重新判断 (ACM RESPECT, 2026)。"
        },
        {
          vi: "Cũng cần phân biệt quy tắc dành cho người nhận xét công trình của người khác. Một thành viên nhóm vừa là tác giả bài đang viết vừa nhận hồ sơ xin tài trợ của NIH. Việc họ được đồng tác giả cho phép thử công cụ trên bản thảo nội bộ không có giá trị đối với hồ sơ được giao đánh giá. Thông báo của NIH giới hạn cụ thể hành vi phân tích và hình thành nhận xét trong quy trình được nêu. Ghi lại vai trò đang thực hiện trước khi mở công cụ giúp tránh đưa nhầm hai nguồn văn bản vào cùng một phiên làm việc (National Institutes of Health, 2023).",
          en: "A researcher may be writing one paper and reviewing an NIH proposal. Coauthor approval for the former has no bearing on the latter. The NIH notice specifically addresses analysis and preparation of critiques in its review process. Record the active role before opening tools to avoid mixing materials (National Institutes of Health, 2023).",
          zh: "同一人可能撰写自己的论文并评审美国国立卫生研究院申请。合作者许可不适用于后者。该通知专门限制相关分析及评语形成。操作前先确认角色，避免材料混用 (National Institutes of Health, 2023)。"
        },
        {
          vi: "Nếu cổng nộp bài chỉ có câu hỏi có hoặc không, nhóm vẫn cần một bản mô tả đủ chi tiết ở nơi thích hợp. Trước khi trả lời, đọc định nghĩa ngay bên cạnh ô chọn. Có biểu mẫu hỏi về việc tạo văn bản, trong khi một câu hỏi rộng hơn có thể bao gồm cả lập trình. Hãy lưu nguyên câu hỏi cùng lựa chọn tại ngày gửi, bởi một chữ “không” tách khỏi câu hỏi rất khó diễn giải về sau. Khi biểu mẫu thiếu chỗ trình bày một sử dụng quan trọng, nêu điểm đó trong thư gửi tòa soạn và yêu cầu hướng dẫn cách thể hiện trong bản công khai.",
          en: "Read the exact wording beside a binary submission field. A question about generated prose differs from one covering code. Save the question and the answer together. If the form omits an important use, explain it to the editor and ask how to include it in the published record.",
          zh: "阅读投稿表中二选一问题的完整定义，生成文字与包括编程的提问范围不同。连同答案保存问题。表格无法容纳重要用途时，应向编辑说明并确认如何公开。"
        }
      ],
      leadAnswer: {
        vi: "Muốn so sánh hai văn bản, trước hết cần đặt chúng trước cùng một tình huống. Đọc riêng các mục dành cho người viết bài, người được mời phản biện và người biên tập. Trong mỗi mục hãy tìm đối tượng được phép sử dụng, hành động được mô tả và điều kiện đi kèm.",
        en: "Compare policies against the same scenario. Read author, reviewer and editor sections separately. Identify the actor, permitted object, action and conditions in each passage.",
        zh: "比较政策时采用相同情境，分读作者、审稿人与编辑条款，逐项明确主体、对象、行为和条件。"
      }
    },
    {
      id: "study-3",
      heading: {
        vi: "Kiểm tra phần việc đã giao cho công cụ",
        en: "Verifying delegated work",
        zh: "核查委托的工作"
      },
      paragraphs: [
        {
          vi: "Báo cáo của NIST về AI tạo sinh mô tả hiện tượng công cụ đưa ra thông tin sai hoặc lệch khỏi dữ liệu đầu vào. Trong biên tập học thuật, một lỗi khó phát hiện là câu vẫn đúng ngữ pháp và cùng chủ đề với đoạn gốc nhưng thay đổi đối tượng suy luận. Hãy thử so sánh “những người hoàn thành khảo sát báo cáo mức hài lòng cao hơn” với “khách hàng hài lòng hơn”. Bản sau xóa điều kiện hoàn thành khảo sát, đồng thời bỏ dấu hiệu cho thấy đây là tự báo cáo. Nếu tỷ lệ trả lời khác nhau theo mức hài lòng, hai câu có ý nghĩa rất khác (National Institute of Standards and Technology, 2024).",
          en: "NIST describes generated material that departs from its input. “Survey completers reported higher satisfaction” can become “customers were more satisfied.” The edit drops selection into the responding sample and the fact of self-report. If response depends on satisfaction, the apparent improvement in style changes the inference (National Institute of Standards and Technology, 2024).",
          zh: "美国国家标准与技术研究院描述了生成结果偏离输入的现象。“完成调查者自报满意度更高”改成“顾客更满意”会抹去应答选择和自报条件。若应答与满意度相关，润色就改变了推论 (National Institute of Standards and Technology, 2024)。"
        },
        {
          vi: "Một phép kiểm tra khác áp dụng cho thư mục. Walters và Wilder đánh giá 636 trích dẫn trong các văn bản do hai phiên bản ChatGPT tạo ra. Nghiên cứu hữu ích ở chỗ phân biệt tài liệu bịa với lỗi nằm trong mô tả của một tài liệu có thật. Khi khai báo “đã kiểm tra tài liệu”, hãy chỉ rõ đã kiểm tra ở mức nào. Tìm thấy tiêu đề trong cơ sở dữ liệu giúp xử lý câu hỏi về sự tồn tại. Muốn xác nhận một con số gắn với tài liệu đó, phải tìm vị trí tác giả công bố con số, đơn vị tính và nhóm được đưa vào mẫu số (Walters & Wilder, 2023).",
          en: "Walters and Wilder examined 636 citations from two ChatGPT versions, distinguishing fabricated works from errors in real records. Specify the level of checking. A database match supports existence. A numerical claim requires locating the original value, units and denominator (Walters & Wilder, 2023).",
          zh: "研究检查了两个版本生成的636条引文，区分虚构文献与真实记录中的错误。题名匹配仅支持存在性。核实数字还要定位原值、单位及分母 (Walters & Wilder, 2023)。"
        },
        {
          vi: "Ngay cả khi văn bản đã được truy xuất từ kho tin cậy, chất lượng lời dẫn vẫn là một thuộc tính riêng. Trong đánh giá ALCE, độ trôi chảy, tính đúng và chất lượng trích dẫn được xem xét tách biệt. Chẳng hạn, bảng kết quả có thể cho thấy chi phí trung bình giảm, còn câu tổng hợp khẳng định cả chi phí lẫn thời gian đều giảm. Nếu chỉ đánh dấu cả câu là “có nguồn”, người rà soát sẽ bỏ qua vế thời gian. Một cách làm thực tế là tách câu ghép thành các hàng và yêu cầu người xác nhận ký hiệu cụ thể cho từng hàng (Gao et al., 2023).",
          en: "ALCE separates fluency, correctness and citation quality. A table reporting lower costs may be cited for lower costs and shorter waiting times. Marking the whole sentence as sourced would hide the unsupported second claim. Give each proposition its own verification row (Gao et al., 2023).",
          zh: "ALCE分开评价流畅、正确和引文质量。表格只表明成本下降，转述却称时间也缩短。整句标为有来源会掩盖后半句缺证据，应逐项核查 (Gao et al., 2023)。"
        },
        {
          vi: "Với mã phân tích, đối chiếu bằng mắt khó phát hiện một lệnh nối bảng nhân đôi quan sát. Tài liệu về tổ chức công việc tính toán của Wilson và cộng sự gợi ý lưu dữ liệu gốc và biến đổi bằng các bước có thể theo dõi. Một phép thử phù hợp cho ví dụ này là tạo ba hồ sơ, trong đó một người có hai lần tái khám. Nhóm ghi trước muốn tính trung bình trên ba người hay bốn lượt khám rồi chạy mã. Một câu khai báo đáng tin có thể cho biết tác giả đã so số người và số lượt sau khi nối thay vì chỉ viết rằng mã đã được kiểm tra (Wilson et al., 2017).",
          en: "Visual inspection can miss duplicated rows after a join. Following guidance on traceable processing, create three patients contributing four visits. Decide whether the intended mean weights people or visits before running the script. Report checking both counts after the join rather than merely saying the code was reviewed (Wilson et al., 2017).",
          zh: "目测可能漏掉合并产生的重复记录。参照可追踪计算流程，设计三人四次就诊的样本。先明确按人还是按次求平均，再运行代码。说明核查了人数与次数，比笼统说检查过代码更具体 (Wilson et al., 2017)。"
        },
        {
          vi: "Với tác vụ có lựa chọn ngẫu nhiên, lưu phiên bản phần mềm là một phần của kiểm tra. Sandve và cộng sự lưu ý việc bảo tồn đúng phiên bản chương trình bên ngoài. Khi dùng một dịch vụ trực tuyến mà nhóm không thể đóng gói, nên ghi mức chi tiết thực sự quan sát được, ngày truy cập, cấu hình do nhóm đặt, tập đầu vào đủ điều kiện chia sẻ và kết quả đã sử dụng. Nếu đơn vị cung cấp không hiển thị phiên bản phía máy chủ, hãy nói rõ điều này. Không thể dùng ngày truy cập để suy ra chính xác phiên bản ẩn của mô hình (Sandve et al., 2013).",
          en: "Sandve and colleagues emphasize archiving exact software versions. A hosted model may resist archiving. Record observable identifiers, date, chosen settings, shareable inputs and actual outputs. State when the backend version was unavailable. A date cannot identify a hidden version on its own (Sandve et al., 2013).",
          zh: "计算指南强调归档程序版本。在线模型可能无法封存，应记录可见标识、日期、配置、可分享输入和实际输出。后台版本未知时明确说明，不能仅凭日期推断 (Sandve et al., 2013)。"
        }
      ],
      leadAnswer: {
        vi: "Đừng dừng ở việc xác nhận rằng một người đã đọc kết quả. Người kiểm tra cần có bản đối chiếu độc lập và quyền bác bỏ đầu ra. Cách kiểm tra một câu dịch khác với cách kiểm tra một biến được tạo thêm hoặc một đoạn mã thay thế dữ liệu thiếu.",
        en: "Reading an output is only a start. A verifier needs an independent comparison and the authority to reject it. Translation, derived variables and missing-data code call for different checks.",
        zh: "阅读输出只是起点。核查者需要独立依据和拒绝输出的权限。翻译、衍生变量与缺失处理代码需要不同检查。"
      }
    },
    {
      id: "study-4",
      heading: {
        vi: "Đọc lại một quy trình sàng lọc từ đầu đến cuối",
        en: "Tracing a screening workflow end to end",
        zh: "从头追踪筛选流程"
      },
      paragraphs: [
        {
          vi: "Khung báo cáo PRISMA 2020 yêu cầu mô tả quy trình lựa chọn, bao gồm vai trò của tự động hóa khi được sử dụng. Nghiên cứu về ASReview minh họa một cách dùng học chủ động để sắp thứ tự đọc. Hai nguồn này trả lời hai câu hỏi khác nhau. Một nguồn giúp người viết biết cần trình bày những bước nào. Nguồn kia mô tả và đánh giá một phương pháp ưu tiên. Không nguồn nào xác nhận rằng quy tắc dừng do nhóm tự đặt sẽ đạt độ bao phủ mong muốn trên bộ dữ liệu mới (Page et al., 2021; van de Schoot et al., 2021).",
          en: "PRISMA 2020 addresses reporting of selection and automation. ASReview illustrates active learning for prioritization. A reporting guideline and a prioritization study answer distinct questions. Neither validates a locally chosen stopping rule on new data (Page et al., 2021; van de Schoot et al., 2021).",
          zh: "PRISMA 2020说明如何报告筛选和自动化。ASReview研究展示主动学习排序。报告规范和排序研究不能验证新数据上的本地停止规则 (Page et al., 2021; van de Schoot et al., 2021)。"
        },
        {
          vi: "Tiếp tục tình huống 200 tóm tắt. Sau khi đọc 160 hồ sơ đầu, nhóm tìm được 16 hồ sơ đủ điều kiện. Một đợt kiểm tra độc lập đọc đủ 40 hồ sơ cuối và tìm thêm bốn hồ sơ. Với giả định hai đợt dùng cùng tiêu chí và đã giải quyết mọi bất đồng, tập tham chiếu nội bộ có 20 hồ sơ phù hợp. Nếu nhóm dừng ở 160 thì họ thu được 16 trong 20, tức 80%. Con số 160 trong 200 cũng bằng 80%, nhưng đó là tỷ lệ khối lượng đã đọc. Hai đại lượng tình cờ trùng giá trị trong ví dụ này.",
          en: "In the 200-record example, reviewers find 16 eligible records in the first 160. Independent review of the remaining 40 finds four more. Assuming identical criteria and resolved disputes, stopping early captures 16 of 20 eligible records, or 80%. The workload fraction, 160 of 200, also equals 80% by coincidence.",
          zh: "200条中先读160条找到16条合格，另审40条发现4条。若标准一致且分歧已解决，提前停止将找回20条中的16条，即80%。阅读工作量160/200也为80%，数值相同只是巧合。"
        },
        {
          vi: "Giữ nguyên ngân sách đọc và số hồ sơ phù hợp ở phần đầu, nhưng giả sử phần cuối có tám hồ sơ đủ điều kiện. Tỷ lệ đọc vẫn là 80%, trong khi tỷ lệ tìm thấy chỉ còn 16 trên 24, khoảng 66,7%. Khi chưa ai đọc phần cuối, nhóm không biết mình đang ở tình huống nào. Một cách khai trung thực là ghi số bản chưa được thẩm định, nêu lý do dừng và chỉ rõ phần tác động chưa ước lượng được. Không nên báo cáo tỷ lệ tìm thấy bằng cách thay mẫu số chưa biết bằng số bản đã đọc.",
          en: "If the tail contains eight eligible studies, workload remains 80% but recall falls to 16/24, or about 66.7%. Before assessing the tail, investigators cannot tell which scenario applies. Disclose the unassessed count, reason for stopping and unresolved effect. Do not substitute workload for recall.",
          zh: "若末尾有8条合格，工作量仍为80%，召回率却降至16/24，约66.7%。未审核尾部时无法判断情形，应报告未审数、原因和未知影响，不能用工作量替代召回率。"
        }
      ],
      leadAnswer: {
        vi: "Hãy phân biệt vai trò của công cụ trong xếp hạng với vai trò trong quyết định dừng. Xếp hạng có thể gián tiếp làm thay đổi tập nghiên cứu khi nhóm đặt giới hạn thời gian đọc. Vì thế, cần kiểm tra cả quy tắc dừng lẫn tiêu chí loại trực tiếp.",
        en: "Distinguish ranking from stopping. A time cap can turn ranking into implicit selection, even when the software cannot directly exclude a study.",
        zh: "区分排序和停止决定。阅读时间受限时，即便软件不能直接排除研究，排序也会间接决定纳入范围。"
      }
    },
    {
      id: "study-5",
      heading: {
        vi: "Sau ngày gửi bản thảo, điều gì cần được giữ lại?",
        en: "What needs to survive submission?",
        zh: "投稿后保留什么？"
      },
      paragraphs: [
        {
          vi: "Có thể hình dung một dự án có ba mốc. Ở mốc đầu, nhóm dùng công cụ để sửa ngôn ngữ. Ở mốc thứ hai, sau khi phản biện đề nghị phân tích bổ sung, nhóm dùng công cụ đề xuất mã và chạy thử trên dữ liệu mô phỏng. Đến mốc thứ ba, một phần mã được giữ lại để tính kết quả đưa vào phụ lục. Mỗi mốc có ý nghĩa khác nhau. Nếu chỉ lưu lời khai đầu tiên, người đọc không biết công cụ đã tham gia tạo ra phụ lục. Nếu chỉ lưu phiên làm việc cuối cùng, nhóm có thể mất dấu một thay đổi về điều kiện lọc đã xuất hiện ở lần thử trước.",
          en: "At submission, a team edits prose. At revision, it generates code for a mock analysis. Later, part of that code produces a published appendix. Keeping only the first disclosure conceals the appendix work. Keeping only the last session can lose the origin of a filtering decision. Preserve the sequence.",
          zh: "初投时只润色，返修时用模拟数据试验生成代码，最终部分代码产生附录结果。只留最早声明会漏掉附录工作，只留最后会话可能丢失筛选条件的来源，应保留变化顺序。"
        },
        {
          vi: "Hãy lưu cạnh mỗi bảng một tệp văn bản nhỏ cho biết ai đã tạo bảng, đâu là lệnh thực thi, phiên bản dữ liệu nào được đọc và đầu ra nào đã được chọn. Với tài liệu có thể chia sẻ, một kho có cơ chế quản lý phiên bản như Zenodo cho phép trích dẫn bản phát hành cụ thể. Điều này hữu ích khi bản sửa thay câu lệnh dẫn tới thay đổi số liệu. Nếu người đọc đi thẳng tới bản mới nhất mà không biết bản nào đã tạo bảng ban đầu, họ có thể tưởng rằng nhóm không bao giờ thu được con số trong bài (Zenodo, n.d.).",
          en: "For each table record its creator, executable command, data version and output. Zenodo permits citations to specific releases. A reader who downloads only the latest corrected script might otherwise conclude that the reported value was never produced (Zenodo, n.d.).",
          zh: "逐表记录制作者、执行命令、数据版本和选用输出。Zenodo支持引用特定版本。若只下载最新修订脚本，读者可能误以为文中的数值从未出现 (Zenodo, n.d.)。"
        },
        {
          vi: "Không phải mọi tệp cần được công bố. Một phụ lục có thể ghi cấu trúc câu lệnh bằng các biến thay thế, kèm một trường hợp được dựng lại từ đầu. Trong hồ sơ nội bộ, nhóm giữ đường dẫn tới bản dùng thực tế theo thời hạn lưu đã duyệt. Khi trình bày ví dụ thay thế, ghi rõ đâu là phần trùng với câu lệnh đã dùng, đâu là dữ liệu giả và liệu câu trả lời minh họa có phải đầu ra thu được từ một lần chạy hay do tác giả tự soạn. Sự phân biệt này đặc biệt quan trọng khi công cụ thay đổi theo thời gian.",
          en: "Public supplements may use placeholders and an invented case. Retain the authorized original internally under approved retention rules. Identify which instructions are unchanged, which inputs are synthetic and whether the sample answer was actually generated or written by the authors.",
          zh: "公开附录可用占位符和虚构案例，实际版本依批准期限内部保存。标明哪些指令未改、哪些是模拟输入，以及示例答案来自真实运行还是作者编写。"
        }
      ],
      leadAnswer: {
        vi: "Bản khai phải đi cùng phiên bản công trình mà nó mô tả. Nếu nhóm đổi mô hình, sửa cách gán nhãn hoặc thay tiêu chí loại trong vòng phản biện, hãy so lại lời khai cũ với công việc đã làm thêm. Lưu bản cũ để biết chính xác điều gì từng được thông báo.",
        en: "Keep the disclosure tied to the manuscript it describes. A model change, relabeling or revised exclusion rule during review warrants a comparison against the earlier statement. Retain that statement as a record of what was communicated.",
        zh: "声明应与稿件版本对应。返修时若更换模型、重标数据或改变排除规则，应对照并保存原声明。"
      }
    },
    {
      id: "study-6",
      heading: {
        vi: "Đính chính khi phát hiện khai thiếu",
        en: "Correcting an incomplete disclosure",
        zh: "更正披露遗漏"
      },
      paragraphs: [
        {
          vi: "Giả sử sau xuất bản nhóm phát hiện mô hình đã dịch một lựa chọn trên thang đo từ “ít khi” thành “không bao giờ”. Trước khi đề nghị sửa một chữ trong phụ lục, cần tìm bản câu hỏi người tham gia thực sự nhìn thấy. Nếu bản dùng để thu thập dữ liệu vẫn đúng, vấn đề có thể nằm ở bản dịch minh họa. Nếu bản sai đã được phát cho một nhóm, sai khác liên quan đến đo lường và có thể làm thay đổi so sánh giữa các nhóm ngôn ngữ. Khi ấy, đính chính lời khai AI sẽ không tự xử lý được vấn đề chất lượng dữ liệu.",
          en: "Suppose “rarely” was translated as “never.” Inspect what participants actually saw. An error confined to an illustrative appendix differs from a measurement change for one language group. In the latter case an updated disclosure alone cannot fix the data problem.",
          zh: "若“很少”误译为“从不”，先查实际发放版本。仅附录出错与某语言组实际接受不同测量并不相同，后一种情形只改声明无法解决数据问题。"
        },
        {
          vi: "Hướng dẫn của ICMJE về đính chính nhấn mạnh việc cho người đọc nhận biết thay đổi và liên hệ với công trình ban đầu. Crossref mô tả cách nhà xuất bản đăng ký thông tin cập nhật liên quan đến ghi nhận đóng góp hoặc diễn giải. Nhóm tác giả có thể chuẩn bị bảng gồm phiên bản, vị trí, nội dung cũ, nội dung mới và ảnh hưởng. Sau khi tòa soạn xử lý, hãy kiểm tra thông báo trên trang bài báo và các tệp tải về. Một bản PDF đã lưu từ trước có thể vẫn thiếu thông báo mới (Crossref, n.d.; International Committee of Medical Journal Editors, n.d.-a).",
          en: "ICMJE discusses visible corrections linked to the original. Crossref describes registering changes affecting credit or interpretation. Prepare a version-by-version record of location, old and new wording and impact. Check the publisher’s notice and downloadable files. Older saved PDFs can lack the update (Crossref, n.d.; International Committee of Medical Journal Editors, n.d.-a).",
          zh: "医学期刊指南强调更正与原文的关联。Crossref说明涉及贡献或解释的更新登记。应列明版本、位置、新旧表述和影响，核查出版页面与下载文件，旧存文件可能没有更新 (Crossref, n.d.; International Committee of Medical Journal Editors, n.d.-a)。"
        },
        {
          vi: "Hướng dẫn rút bài của COPE xem xét các vấn đề nghiêm trọng về độ tin cậy và trách nhiệm đối với công trình. Khi phát hiện một thiếu sót, nhóm không nên tự suy ra hình thức xử lý chỉ từ tên công cụ. Hãy gửi tòa soạn bằng chứng về bước sai, phần kết quả còn đứng vững, phần đang kiểm tra và giới hạn có thể khắc phục. Trong trường hợp chưa biết một lỗi đã đi vào dữ liệu hay chưa, việc ghi rõ thời điểm sẽ báo lại có ích hơn một lời cam đoan sớm rằng mọi kết luận đều không bị ảnh hưởng (Committee on Publication Ethics, 2025).",
          en: "COPE’s retraction guidance considers serious reliability and accountability issues. Do not infer the outcome from a tool name. Tell the journal what failed, what remains supported, what is under review and when further evidence will be available. Avoid premature assurances (Committee on Publication Ethics, 2025).",
          zh: "COPE撤稿指南讨论严重的可靠性与责任问题。不要按工具名称预判处理结果。向编辑说明错误、仍有依据的结果、待查范围和后续时间，避免过早保证结论不变 (Committee on Publication Ethics, 2025)。"
        },
        {
          vi: "Trước khi đóng hồ sơ, giao cho một thành viên không tham gia viết lời khai đọc ba tài liệu gồm bản nộp cuối, nhật ký quyết định được phép xem và thư trả lời phản biện. Yêu cầu họ chọn ngẫu nhiên một bảng và giải thích vì sao số liệu đó có mặt trong bài. Nếu hai tài liệu nói khác nhau về vai trò của AI, quay lại bản chạy thực tế để phân xử. Nếu không còn đủ bằng chứng, hãy nêu rõ giới hạn xác minh và tránh điền vào chỗ trống bằng ký ức của một thành viên.",
          en: "Ask someone uninvolved in drafting the disclosure to compare the final manuscript, authorized decision log and response letter. Trace a randomly selected table. Resolve conflicting descriptions through execution records. If evidence is missing, disclose the gap instead of reconstructing it from memory.",
          zh: "请未参与撰写声明的成员对照终稿、获准查看的日志和回复信，抽查一张表。描述冲突时查运行记录，证据不足则明确说明，避免凭记忆补写。"
        },
        {
          vi: "Cuối cùng, phân biệt ngày công cụ được dùng, ngày kiểm tra chính sách và ngày công bố bản sửa. Trong một dự án kéo dài hai năm, ba ngày đó có thể rơi vào ba giai đoạn chính sách khác nhau. Nếu tạp chí thay đổi mẫu khai trong lúc xét duyệt, hãy nêu câu trả lời theo hướng dẫn hiện tại và giữ bản đã nộp để giải thích sự khác biệt. Đừng sửa lùi ngày hoặc mô tả lần chạy cũ như thể nó đã diễn ra trên công cụ đang có mặt hôm nay.",
          en: "Distinguish the date of use, the policy check and the correction. Over two years these may span different rules. Respond to revised forms under current instructions while retaining earlier submissions. Do not backdate records or attribute an old run to today's tool.",
          zh: "区分使用、查阅政策与更正的日期。跨年项目可能经历不同规则。按新要求填写并保留旧表，勿倒填日期或把旧运行归给当前工具。"
        }
      ],
      leadAnswer: {
        vi: "Khi nhận ra lời khai thiếu một bước, trước hết hãy xác định bước đó có làm thay đổi dữ liệu, cách hiểu kết quả hoặc thông tin về người đóng góp hay không. Mục tiêu đầu tiên là cung cấp cho tòa soạn một mô tả có thể kiểm tra cùng các phiên bản bị ảnh hưởng.",
        en: "Determine whether the omission affects data, interpretation or credit. Give the journal a verifiable description and identify affected versions.",
        zh: "先确定遗漏是否影响数据、解释或贡献归属，再向编辑部提供可核查的说明和受影响版本。"
      }
    }
  ],
  words: 3606
};

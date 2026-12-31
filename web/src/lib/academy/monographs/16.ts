export default {
  "abstract": {
    "vi": "Khi người đi học có thu nhập cao hơn, một trợ lý phân tích có thể đề nghị giữ cố định mọi biến dự báo được tiền lương. Bài viết kiểm tra đề xuất đó trong bối cảnh doanh nghiệp muốn biết lợi ích của đào tạo, kể cả phần tăng lương do thăng chức. Chúng tôi đối chiếu các lập luận đồ thị với nghiên cứu đánh giá chương trình, mô phỏng về điều chỉnh và bằng chứng về sai lệch chọn mẫu. Hai bài tập minh họa cho thấy những sai lầm ngược chiều. Trong bài đầu, chuẩn hóa theo chức vụ ban đầu làm chênh lệch giảm từ 24 xuống 6 triệu đồng. Trong bài sau, chỉ giữ người được chọn vào dự án làm xuất hiện khoản chênh âm 15 triệu đồng dù việc học không tạo ra thay đổi nào. Người đọc có thể tự tính và kiểm tra lại tập điều chỉnh. Các kết luận số học chỉ áp dụng cho dữ liệu mô phỏng với giả định đã nêu.",
    "en": "When trainees earn more an assistant might hold every pay predictor fixed. We examine this advice for an employer interested in training benefits including raises through promotion. We compare graphical reasoning with programme evaluations, adjustment simulations and selection evidence. Two exercises expose opposite errors. Standardizing on initial grade reduces the first gap from 24 to 6 million dong. Restricting the second sample to project members creates a negative 15 million gap even though training changes nothing. Readers can reproduce the calculations and check adjustment sets. Numerical conclusions apply only to simulated data under stated assumptions.",
    "zh": "参训者收入较高时，助手可能建议固定所有能预测工资的变量。本文考虑企业关心的培训收益包括升职加薪，对照图推理、项目评估、调整模拟和选择偏差证据。两道练习展示方向不同的错误。第一题按初始职级标准化，差距从24降到6百万越南盾。第二题仅保留项目成员，在培训毫无影响时产生负15百万差距。读者可手算并核对调整集。数字结论仅适用于给定假设下的模拟数据。"
  },
  "sections": [
    {
      "id": "study-16-2",
      "heading": {
        "vi": "Vẽ hai lịch sử có thể tạo ra cùng một tệp",
        "en": "Draw two histories that could produce the same file",
        "zh": "为同一文件画出两种可能的历史"
      },
      "paragraphs": [
        {
          "vi": "Sơ đồ 1 do ban biên tập xây dựng gồm C → T, C → Y và T → Y. Tổ trưởng được ưu tiên học và vốn đã có phụ cấp cao hơn. Ngay cả khi khóa học không tăng kỹ năng, nhóm học vẫn có thể nhận nhiều tiền hơn. Nếu C là nguyên nhân chung duy nhất và được ghi chính xác, so người cùng chức vụ giúp chặn đường T ← C → Y. Mũi tên từ T sang Y biểu diễn tác động được phép tồn tại trong mô hình. Vẽ nó không bảo đảm tác động khác không (VanderWeele, 2019).",
          "en": "Editorial diagram 1 contains C → T, C → Y and T → Y. Team leaders get priority and already have larger allowances. Learners could earn more even if skills never improve. If C is the only common cause and recorded accurately, comparing within grade blocks T ← C → Y. The T to Y arrow allows an effect. Drawing it does not establish a nonzero effect (VanderWeele, 2019).",
          "zh": "编辑绘制的图1包括C → T、C → Y及T → Y。组长优先参训且原有津贴较高。即使技能未提高，参训组也可能收入更高。若C是唯一共同原因且记录准确，同职级比较可阻断T ← C → Y。画出T指向Y只表示允许有效应，并不能证明其非零 (VanderWeele, 2019)。"
        },
        {
          "vi": "Sơ đồ 2 giữ các mũi tên trên và thêm T → M → Y. Người hoàn thành bài tập được giao vai trò phân tích, từ đó có phụ cấp. Lúc này M là biến trung gian (mediator) trên một đường từ việc học đến thu nhập. Nếu giữ cố định M khi so sánh, một phần tác động mà giám đốc muốn biết sẽ không đi qua được phép so sánh ấy. Đó là một dạng sai lệch do kiểm soát quá mức (overadjustment bias) khi mục tiêu vẫn là tác động tổng (Schisterman et al., 2009; VanderWeele, 2016).",
          "en": "Diagram 2 keeps these arrows and adds T → M → Y. Completing tasks can bring an analytics role with an allowance. M is a mediator on a path from learning to pay. Holding M fixed excludes part of what the director wants to capture. This is overadjustment bias when the target remains the total effect (Schisterman et al., 2009; VanderWeele, 2016).",
          "zh": "图2保留上述箭头并加入T → M → Y。完成任务可能获得带津贴的分析岗位。M是培训影响收入路径上的中介变量。固定M会排除主管关心的一部分收益。目标仍是总效应时，这属于过度控制偏差 (Schisterman et al., 2009; VanderWeele, 2016)。"
        },
        {
          "vi": "Điểm dễ bỏ qua là ngày tải tệp thường không trùng ngày giá trị có hiệu lực. Hệ thống nhân sự có thể chỉ lưu chức vụ hiện tại, rồi nối nó vào tất cả dòng lương quá khứ. Khi đó ngay cả dòng ghi tháng trước cũng mang thông tin tương lai. Hãy lấy một trường hợp chuyển chức vụ đã được phép kiểm tra, đối chiếu lịch sử quyết định với tệp xuất và hỏi phụ trách dữ liệu cách xử lý điều chỉnh hồi tố. Nếu không phục hồi được C, không thể chỉ đổi tên M thành chức vụ ban đầu.",
          "en": "Download date and effective date often differ. HR may retain only current grade and join it to every historical payment. Even a row dated last month then contains future information. With permission trace a known promotion against the export and ask how retroactive corrections work. If C cannot be recovered, simply renaming M baseline grade will not recover it.",
          "zh": "下载日期与生效日期常不同。人事系统可能仅保留当前职级，再把它关联到历次工资记录。这样上月的行也含未来信息。获准后对照一次已知晋升的决定历史和导出记录，询问如何处理追溯更正。若无法恢复C，给M改名为初始职级也无济于事。"
        },
        {
          "vi": "Trong mô hình đồ thị nhân quả (causal graphical model), mũi tên bị bỏ cũng là một cam kết. Bỏ đường từ năng lực ban đầu đến việc đi học ngụ ý rằng sau các yếu tố đã biểu diễn, ta không cần cơ chế lựa chọn ấy trong mô hình đang dùng. Hãy yêu cầu người phụ trách tuyển sinh nêu một trường hợp ngoại lệ, rồi tìm văn bản về tiêu chí xét duyệt. Khi hai nguồn mâu thuẫn, lưu hai sơ đồ và nêu rõ nguồn nào ủng hộ từng mũi tên thay vì nhờ AI biểu quyết (Ferguson et al., 2020).",
          "en": "In a causal graphical model an omitted arrow is a commitment too. Omitting initial ability as a direct cause of training assumes that selection mechanism need not be added beyond the depicted factors. Ask admissions staff for an exception and inspect written eligibility criteria. When sources conflict, preserve both graphs and document arrow-specific evidence instead of asking AI to vote (Ferguson et al., 2020).",
          "zh": "在因果图模型中，省略箭头也是承诺。省略初始能力直接影响参训的箭头，意味着在已画因素之外无需再加这一选择机制。请招生人员举反例并查阅审核标准。若两方冲突，保留两图，记明每条箭头的依据，不让人工智能投票 (Ferguson et al., 2020)。"
        }
      ],
      "leadAnswer": {
        "vi": "Một đồ thị có hướng không chu trình (directed acyclic graph, DAG) mô tả những quan hệ nhân quả mà người nghiên cứu sẵn sàng bảo vệ. Đặt thời điểm vào tên biến. Dùng T cho bắt đầu học, Y cho thu nhập sau đó, C cho chức vụ trước học và M cho chức vụ sau học (Greenland et al., 1999).",
        "en": "A directed acyclic graph (DAG) represents causal relations the investigator is prepared to defend. Put time in variable names. Let T denote starting training, Y subsequent earnings, C grade before training and M grade afterwards (Greenland et al., 1999).",
        "zh": "有向无环图（DAG）表达研究者愿意论证的因果关系。变量名应标记时间。T表示开始学习，Y表示随后收入，C为培训前职级，M为培训后职级 (Greenland et al., 1999)。"
      }
    },
    {
      "id": "study-16-3",
      "heading": {
        "vi": "Đọc đường cửa sau bằng tay",
        "en": "Read backdoor paths by hand",
        "zh": "手工检查后门路径"
      },
      "paragraphs": [
        {
          "vi": "Đường trong bài tập được đọc theo các cạnh liên tiếp, có thể đi ngược chiều mũi tên. Khi đi từ T qua C đến Y, hai đầu mũi tên đều hướng ra khỏi C. Biết C giúp ta tách hai nhánh trong cấu trúc này. Nếu thêm một nguyên nhân chung U nối trực tiếp với T và Y, đường T ← U → Y vẫn mở dù ta đã chia theo chức vụ. Một bảng cho thấy hai nhóm có phân bố chức vụ giống nhau chỉ kiểm tra được điều đã đo. Nó không chứng minh U biến mất (Greenland et al., 1999).",
          "en": "Follow adjacent edges even against arrows. Along T through C to Y both arrows leave C. Knowing C separates the branches here. Adding a common cause U of T and Y leaves T ← U → Y open even after stratifying by grade. A table showing equal grade distributions checks what was measured. It cannot establish that U disappeared (Greenland et al., 1999).",
          "zh": "沿相邻的边行走，可以逆箭头方向。从T经C到Y时两个箭头都离开C，给定C可分开两支。若U直接影响T和Y，按职级分层后T ← U → Y仍开放。两组职级分布相同只能检查测得的内容，不能证明U消失 (Greenland et al., 1999)。"
        },
        {
          "vi": "Quy tắc tách biệt định hướng (d-separation) giải thích vì sao gặp điểm hai đầu mũi tên cùng chĩa vào lại khác. Gọi S là được đưa vào danh sách dự án nổi bật. Cả đi học lẫn có năng lực U đều tăng cơ hội được chọn, còn U cũng làm tăng lương. Trên đường T → S ← U → Y, nếu không điều kiện hóa vào S hay hậu duệ của nó, chỗ gặp ở S chặn đường này. Chỉ xem danh sách nổi bật có thể tạo ra liên hệ giữa T và U ngay khi chúng độc lập trong toàn công ty (Hernán et al., 2004).",
          "en": "The d-separation rule explains why two incoming arrowheads behave differently. Let S be selection for a featured project. Training and ability U both favour selection, and U raises pay. On T → S ← U → Y the meeting at S blocks this path unless we condition on S or its descendants. Restricting to featured projects may associate T with U even if independent company-wide (Hernán et al., 2004).",
          "zh": "d-分离规则解释了两个箭头相遇时的不同。设S为入选重点项目，参训和能力U均有助于入选，U也提高工资。在T → S ← U → Y上，若不以S或其后代为条件，S会阻断该路径。只看入选者会让原本在全公司独立的T和U产生关联 (Hernán et al., 2004)。"
        },
        {
          "vi": "Sai lệch biến va chạm (collider bias) có thể phát sinh trước khi người phân tích nhìn thấy dữ liệu. Ví dụ, quyền tải xuống chỉ áp dụng cho nhân viên đang có dự án. Việc xóa cột S trong tệp đã lọc không đưa những người vắng mặt trở lại. Tìm số nhân viên đủ điều kiện ở danh sách gốc, so với số có thể theo dõi và ghi lý do biến mất. Nếu không có dữ liệu về phần bị loại, hãy thu hẹp kết luận hoặc lập phân tích độ nhạy với giả định chọn mẫu minh bạch (Griffith et al., 2020; Hernán et al., 2004).",
          "en": "Collider bias can precede data access. Download rights might cover only staff on projects. Deleting S from an already filtered file cannot restore absent workers. Compare the original eligible roster with those followed and document disappearances. Without information about excluded staff narrow the claim or examine sensitivity to explicit selection assumptions (Griffith et al., 2020; Hernán et al., 2004).",
          "zh": "碰撞偏误可能在取得数据之前发生。例如只能下载在项目中的员工。删除已筛选文件中的S列不能找回缺席者。比较原始合资格名单与可追踪人数并记录缺失原因。若无被排除者的信息，应缩小结论范围或明确选择假设并做敏感性分析 (Griffith et al., 2020; Hernán et al., 2004)。"
        }
      ],
      "leadAnswer": {
        "vi": "Tiêu chuẩn cửa sau (backdoor criterion) cho ta một cách đủ để chọn tập điều chỉnh trong sơ đồ đơn giản. Tránh dùng hậu duệ của T trong tập này và chặn mọi đường từ T sang Y bắt đầu bằng mũi tên đi vào T. Hãy xét từng đường trước khi gõ lệnh hồi quy (Pearl, 2009).",
        "en": "The backdoor criterion gives a sufficient adjustment rule in the simple diagram. Exclude descendants of T from this set and block every path from T to Y beginning with an arrow into T. Inspect each path before fitting a regression (Pearl, 2009).",
        "zh": "在简单图中，后门准则给出选择调整集的充分条件。集合中不含T的后代，并阻断从T到Y以指向T的箭头起始的每条路径。拟合回归之前先逐条查看 (Pearl, 2009)。"
      }
    },
    {
      "id": "study-16-4",
      "heading": {
        "vi": "Hai phép tính để thử một quy tắc chọn biến",
        "en": "Two calculations to test a selection rule",
        "zh": "用两次计算检验选变量规则"
      },
      "paragraphs": [
        {
          "vi": "Tạo bốn dòng dữ liệu tổng hợp, mỗi dòng ghi chức vụ ban đầu, tình trạng học, số người và thu nhập trung bình sáu tháng tính bằng triệu đồng. Ở nhóm nhân viên thường, 20 người học có trung bình 66 và 80 người hoãn có trung bình 60. Ở nhóm tổ trưởng, 80 người học có trung bình 96 và 20 người hoãn có trung bình 90. Tổng cộng mỗi phương án có 100 người. Mỗi chức vụ cũng có 100 người, nhưng tỷ lệ đi học trong từng chức vụ chênh lệch lớn.",
          "en": "Make four rows giving initial grade, training, count and mean six-month earnings in millions of dong. Among regular workers 20 starters average 66 and 80 deferrers average 60. Among leaders 80 starters average 96 and 20 deferrers average 90. Each strategy has 100 workers. Each grade also has 100, yet participation varies sharply by grade.",
          "zh": "建立四行汇总数据，记录初始职级、参训状态、人数及六个月平均收入，单位为百万越南盾。普通员工中20人参训均值66，80人推迟均值60。组长中80人参训均值96，20人推迟均值90。每个方案各100人，每个职级也各100人，但职级内参训比例差异很大。"
        },
        {
          "vi": "Nhân từng trung bình với số người rồi cộng theo phương án. Nhóm học có tổng thu nhập 9.000 triệu đồng, nhóm hoãn có 6.600 triệu đồng. Chia mỗi tổng cho 100 rồi lấy hiệu cho chênh lệch thô 24 triệu đồng. Nếu trợ lý trả về 6 ngay ở bước mô tả này, hãy hỏi nó có vô tình cho hai hàng trong mỗi phương án trọng số bằng nhau không. Một phép tính ra đúng con số của bước sau vẫn có thể là câu trả lời sai cho câu hỏi ở bước trước.",
          "en": "Multiply means by counts and sum by strategy. Starters earn 9,000 million dong in total and deferrers 6,600 million. Dividing each by 100 and subtracting gives a crude gap of 24 million. If the assistant already gives 6 descriptively, check whether it gave both rows equal weight. A correct number for the next step can still answer the previous question incorrectly.",
          "zh": "各均值乘人数后按方案求和。参训组总收入9,000百万越南盾，推迟组6,600百万。分别除以100再相减，粗差为24百万。若助手在描述阶段就报6，检查是否给每个方案的两行相同权重。下一步的正确数字也可能答错上一步的问题。"
        },
        {
          "vi": "Bây giờ đặt câu hỏi về cùng một cơ cấu nhân sự. Nếu toàn bộ 200 người đi học, dùng tỷ trọng mỗi chức vụ bằng một nửa cho trung bình dự kiến 81. Nếu tất cả hoãn, trung bình tương ứng là 75. Phép chuẩn hóa cho chênh lệch 6 triệu đồng. Trong mô hình giả lập này ta đã quy định người cùng chức vụ có thể so sánh được, mỗi người có thể theo một trong hai phương án và nội dung khóa học thống nhất. Các điều kiện đó mới cho phép đọc hiệu đã chuẩn hóa theo nghĩa nhân quả (Naimi et al., 2017).",
          "en": "Now use one workforce composition. If all 200 start, weighting each grade by half gives a projected mean of 81. If all defer it is 75. Standardization gives 6 million dong. The simulation stipulates comparability within grade, access to both strategies and consistent course content. These conditions license the causal reading of the standardized contrast (Naimi et al., 2017).",
          "zh": "现在采用同一人员构成。若200人全参训，各职级权重一半，预期均值81。若全推迟则为75。标准化后相差6百万越南盾。模拟规定同职级内可比，人人都有机会走两种方案，课程内容一致。这些条件才允许对标准化差作因果解释 (Naimi et al., 2017)。"
        },
        {
          "vi": "Thiên lệch do biến bị bỏ sót (omitted variable bias) ở đây có thể nhìn thấy qua phần chênh 18 triệu đồng giữa hai kết quả. Không nên chuyển cách gọi ấy máy móc sang một bộ dữ liệu thật. Một hệ số đổi sau khi thêm cột còn có thể do mất hàng thiếu thông tin hoặc do thay đổi dạng hàm. Hãy chạy hai mô hình trên cùng tập hàng, giữ nguyên đơn vị tiền và bảng mã, sau đó mới kiểm tra lời giải thích bằng cấu trúc nhân quả. Thay nhiều thứ cùng lúc khiến ta không biết kết quả đổi vì đâu (Cinelli et al., 2024).",
          "en": "Here omitted variable bias is visible as the 18 million difference. Do not apply that label mechanically to real files. Adding a column may also discard incomplete rows or change functional form. Use identical rows, units and coding in both models before checking causal explanations. Changing several things together obscures why estimates move (Cinelli et al., 2024).",
          "zh": "这里遗漏变量偏差表现为两结果相差18百万。真实资料不能机械套用此名称。添加字段也可能删除不完整行或改变函数形式。先用相同行、货币单位与编码运行两模型，再依据因果结构解释。多项同时变动会掩盖原因 (Cinelli et al., 2024)。"
        },
        {
          "vi": "Bài tập thứ hai có 200 người khác. Chia đều thành bốn ô theo học hoặc hoãn và có hoặc chưa có kỹ năng nâng cao. Mỗi ô có 50 người. Thu nhập chỉ phụ thuộc vào kỹ năng, với hai mức 90 và 60 triệu đồng tương ứng. Nhóm học và nhóm hoãn đều có trung bình 75. Để được vào danh sách dự án, một người chỉ cần đã học hoặc đã có kỹ năng nâng cao. Người thỏa cả hai vẫn chỉ được tính một lần. Hãy khoanh ô bị loại trước khi tính lại.",
          "en": "A different 200 people are evenly split into four cells by training or delay and advanced skill or its absence, 50 per cell. Earnings depend only on skill, at 90 and 60 million respectively. Both arms average 75. Project selection requires training or advanced skill. Count people meeting both conditions once. Circle the excluded cell before recalculating.",
          "zh": "另取200人，按参训或推迟、有无高级技能平均分四格，每格50人。收入只取决于技能，分别为90和60百万。两组均值均为75。入选项目只需参训或已有高级技能，兼具两项者只计一次。重算前圈出被删除的一格。"
        },
        {
          "vi": "Trong danh sách còn 150 người, cả 100 người học được giữ lại, còn nhóm hoãn chỉ có 50 người giỏi. Chênh lệch mới bằng 75 trừ 90, tức âm 15 triệu đồng. Không một đồng thu nhập cá nhân nào thay đổi. Người quản lý có thể kiểm tra trực giác bằng cách hỏi tại sao biết một người trong danh sách chưa học lại cho biết chắc họ đã có kỹ năng cao. Chính quy tắc vào danh sách cung cấp thông tin ấy. Nếu dùng một tệp chỉ gồm người được chọn, so sánh thô sẽ gán cho việc học một tác hại do cách tuyển tạo ra (Hernán et al., 2004).",
          "en": "The remaining 150 include all 100 starters but only 50 skilled deferrers. The new difference is 75 minus 90, or negative 15 million. Nobody's pay changed. Why does knowing a selected person deferred reveal advanced skill with certainty? The selection rule supplies that information. A crude comparison using only selected records attributes selection-induced harm to training (Hernán et al., 2004).",
          "zh": "余下150人中，参训的100人全保留，推迟组只剩50位高技能者。新差值为75减90，即负15百万。没有任何人的收入改变。为什么知道某名入选者推迟培训就能断定其技能高？信息来自入选规则。仅用入选档案作粗比较会把筛选造成的损害归于培训 (Hernán et al., 2004)。"
        }
      ],
      "leadAnswer": {
        "vi": "Thử quy tắc của AI trên dữ liệu do mình tạo giúp nhìn thấy sai lầm trước khi dùng hồ sơ thật. Bài tập đầu có khác biệt về chức vụ từ trước. Bài tập sau cho hai nhóm xuất phát tương đương rồi cố ý làm hỏng phép so sánh bằng một điều kiện tuyển chọn.",
        "en": "Testing AI rules on constructed data reveals errors before real personnel files are used. The first exercise starts with grade differences. The second begins with comparable groups and deliberately spoils the comparison through selection.",
        "zh": "先用自制数据测试人工智能规则能在动用真实档案前发现错误。第一题有原职级差异，第二题从可比组出发，故意通过筛选破坏比较。"
      }
    },
    {
      "id": "study-16-5",
      "heading": {
        "vi": "Kiểm tra cơ sở của một phép so sánh thực tế",
        "en": "Audit a real comparison",
        "zh": "审查实际比较的依据"
      },
      "paragraphs": [
        {
          "vi": "Điểm xu hướng là xác suất tham gia có điều kiện theo các biến nền đã chọn. Thành công của việc ghép cặp phụ thuộc vào việc tìm được người có đặc điểm tương tự nhưng lựa chọn khác. Hãy yêu cầu biểu đồ phân bố riêng từng nhánh và số người không ghép được theo từng chức vụ. Ghép chặt có thể làm mẫu còn lại cân bằng hơn nhưng cũng thay đổi câu hỏi. Nếu bỏ toàn bộ tổ trưởng vì thiếu đối chứng, kết luận cuối phải nói rõ chỉ còn nhân viên thường trong phạm vi bằng chứng trực tiếp (Dehejia & Wahba, 2002; Rosenbaum & Rubin, 1983).",
          "en": "A propensity score is the participation probability conditional on selected baseline variables. Matching requires similar people with different choices. Request arm-specific distributions and unmatched counts by grade. Tight matching may improve balance while changing the question. Excluding all leaders for lack of controls leaves only regular workers within direct evidential reach. Say so explicitly (Dehejia & Wahba, 2002; Rosenbaum & Rubin, 1983).",
          "zh": "倾向评分是给定所选基线变量的参与概率。匹配需要特征相似而选择不同的人。应索取分组分布图及各职级未匹配人数。严格匹配可改善平衡却也改变问题。若因无对照而删除所有组长，结论须明示直接证据仅适用于普通员工 (Dehejia & Wahba, 2002; Rosenbaum & Rubin, 1983)。"
        },
        {
          "vi": "Nghiên cứu đánh giá chương trình hỗ trợ việc làm tại Hoa Kỳ của Dehejia và Wahba cho thấy cách dùng một chuẩn thực nghiệm để xem xét dữ liệu quan sát. Trong mẫu con có thông tin thu nhập năm 1974, nhóm được can thiệp có 185 người và nhóm đối chứng ngẫu nhiên có 260 người. Thay nhóm đối chứng bằng nguồn khảo sát bên ngoài đặt ra vấn đề người nào thật sự có thể so với người tham gia. Việc tìm phần giao về đặc điểm trước chương trình là một đóng góp quan trọng của cách tiếp cận này (Dehejia & Wahba, 1999; Dehejia & Wahba, 2002).",
          "en": "Dehejia and Wahba's US employment programme evaluation illustrates benchmarking observational comparisons against an experiment. In the subset with 1974 earnings, 185 received treatment and 260 were randomized controls. Substituting external survey controls raises the question of who is comparable with participants. Identifying overlap in pre-programme characteristics is an important contribution of this approach (Dehejia & Wahba, 1999; Dehejia & Wahba, 2002).",
          "zh": "Dehejia与Wahba用美国就业项目展示如何以实验为参照审查观察比较。在有1974年收入的子样本中，185人接受干预，260人为随机对照。用外部调查替换对照组后，关键是谁真正可与参与者相比。找出项目前特征重叠的部分是这种方法的重要贡献 (Dehejia & Wahba, 1999; Dehejia & Wahba, 2002)。"
        },
        {
          "vi": "Đọc kết quả ấy cần giữ hai giới hạn. Thứ nhất, thu nhập trước chương trình trong bộ dữ liệu đó mang thông tin về quá trình tham gia cụ thể. Không thể sao chép cùng tên biến để bảo đảm một công ty khác cũng đã đo đủ yếu tố gây nhiễu. Thứ hai, khoảng cách giữa ước lượng quan sát và chuẩn thực nghiệm còn chịu dao động lấy mẫu ở cả hai phía. Một mô hình tình cờ cho con số gần chuẩn trong một lần đối chiếu chưa đủ để xếp nó cao nhất trong mọi lần dùng sau (Cumming, 2014).",
          "en": "Keep two limits in view. Prior earnings reflect selection in that setting. Copying variable names cannot guarantee another firm measured all confounding. Also, observational and experimental estimates both vary with sampling. One model landing near a benchmark once does not establish general superiority (Cumming, 2014).",
          "zh": "要注意两个界限。第一，既往收入反映特定环境的参与机制，照搬变量名称不能保证别家公司已测全混杂。第二，观察估计与实验参照都受抽样波动影响。一次恰好接近参照，不能证明某模型在以后总是最好 (Cumming, 2014)。"
        },
        {
          "vi": "Một tổng quan về cách sử dụng DAG trong nghiên cứu sức khỏe tìm thấy 234 bài, trong đó chỉ 48 bài nêu rõ đại lượng tác động đích. Đây là quan sát về cách báo cáo trong một phạm vi chuyên ngành, không đo trực tiếp số công trình có kết luận sai. Với người dùng AI, điểm đáng học là yêu cầu công cụ viết câu hỏi ước lượng trên đầu mỗi bảng. Người kiểm tra có thể so nó với mục tiêu đã ký và nhận ra thời điểm báo cáo chuyển từ toàn bộ nhân viên sang một nhóm hẹp hơn (Tennant et al., 2021).",
          "en": "A review of DAG use in health research found that only 48 of 234 articles reported their target estimand. This concerns reporting in one field, not the number of incorrect conclusions. Ask AI to print the estimand above each table. Compare it with the approved objective to detect a shift from all employees to a narrower group (Tennant et al., 2021).",
          "zh": "一项健康研究DAG使用综述中，234篇文章仅48篇报告了目标估计量。这描述特定领域的报告情况，不能直接衡量结论出错的数量。可让人工智能在每张表上方写明目标，对照已批准的问题，发现从全体员工转向狭窄子群的时刻 (Tennant et al., 2021)。"
        }
      ],
      "leadAnswer": {
        "vi": "Một sơ đồ hợp lý cần đi cùng kiểm tra xem dữ liệu có chứa những người cần so sánh hay không. Dù biết rõ vai trò của chức vụ, ta vẫn không thể quan sát mức lương của tổ trưởng chưa đi học nếu công ty buộc mọi tổ trưởng học ngay khi nhậm chức.",
        "en": "A plausible graph must be paired with a check for real comparators. Knowing grade's role cannot reveal pay for untrained leaders if every leader must train on appointment.",
        "zh": "合理的图还须检查资料中是否真有可比较的人。即便知道职级的作用，若所有组长上任即强制参训，就观察不到未参训组长的工资。"
      }
    },
    {
      "id": "study-16-6",
      "heading": {
        "vi": "Ba đề xuất nghe thuyết phục cần được hỏi lại",
        "en": "Three attractive proposals worth questioning",
        "zh": "三种值得追问的建议"
      },
      "paragraphs": [
        {
          "vi": "Hãy tưởng tượng lịch gửi lời mời được phân ngẫu nhiên theo số cuối của mã nhân viên. Lịch này ảnh hưởng mạnh đến việc kịp đăng ký nhưng theo giả định không liên quan đến khả năng kiếm tiền và chỉ ảnh hưởng thu nhập qua việc học. Một biến như vậy có thể hữu ích cho một chiến lược biến công cụ nếu các giả định khác cũng thỏa. Đưa nó thẳng vào hồi quy như một biến kiểm soát lại là một thao tác khác. Cần làm rõ đang dùng sự biến thiên nào để nhận diện tác động (Angrist et al., 1996).",
          "en": "Suppose invitations are timed randomly using the last employee ID digit. Timing strongly affects timely enrolment but is assumed unrelated to earning ability and affects income only through study. Such a variable might support an instrumental variable strategy given further assumptions. Simply controlling for it in regression is a different operation. Clarify which variation identifies the effect (Angrist et al., 1996).",
          "zh": "设想按员工编号末位随机安排邀请时间。时间强烈影响能否及时报名，假设它与赚钱能力无关，且只通过学习影响收入。满足其他假设时它可能用作工具变量。直接把它作为回归控制项则是另一种操作。须说清靠何种变异识别效应 (Angrist et al., 1996)。"
        },
        {
          "vi": "Các mô phỏng của Myers và cộng sự cho thấy điều chỉnh theo biến công cụ khi còn nhiễu chưa đo có thể làm tăng cả sai lệch lẫn phương sai. Cũng chính nghiên cứu ấy lưu ý rằng khi biến chỉ gần giống công cụ, đánh đổi phụ thuộc tình huống. Nếu lịch mời còn phụ thuộc vào phòng ban có chính sách trả lương riêng, bỏ qua phòng ban chỉ vì dự báo tham gia mạnh cũng nguy hiểm. Trước khi quyết định, hãy hỏi người vận hành xem việc phân lịch thực tế có ngoại lệ nào cho quản lý cấp cao hay không (Myers et al., 2011).",
          "en": "Myers and colleagues' simulations show that controlling for an instrument under residual confounding can increase bias and variance. For near-instruments the trade-off varies. If timing also depends on departments with different pay policies, ignoring department just because it predicts participation strongly is risky. Ask operators whether senior managers receive scheduling exceptions (Myers et al., 2011).",
          "zh": "Myers等的模拟显示，仍有未测混杂时控制工具变量可能同时增加偏差与方差。对近似工具变量，权衡因情境而异。若安排还取决于薪酬制度不同的部门，仅因部门能强烈预测参训就忽略它也很危险。应询问高管是否享有例外安排 (Myers et al., 2011)。"
        },
        {
          "vi": "Ước lượng vững kép kết hợp một mô hình tham gia với một mô hình kết quả. Trong điều kiện nhận diện phù hợp, một trong hai mô hình được chỉ định đúng có thể đủ cho tính nhất quán của một số ước lượng loại này. Lời hứa đó không bao gồm việc cứu một sơ đồ bỏ sót nguyên nhân chung quan trọng hay tạo người đối chứng ở tầng hoàn toàn không có người hoãn. Khi cả hai mô hình đều học từ tệp chỉ có người nổi bật, lỗi ở khâu tuyển đã xảy ra trước cơ hội sửa sai của mô hình (Funk et al., 2011).",
          "en": "Doubly robust estimation combines participation and outcome models. Under identification conditions, correct specification of one may suffice for consistency of certain estimators. This cannot repair an omitted important common cause or create comparisons in a stratum with no deferrers. When both models train on featured workers alone, selection precedes either model's opportunity to correct errors (Funk et al., 2011).",
          "zh": "双重稳健估计结合参与模型和结果模型。满足识别条件时，其中一个设定正确可能足以使某些估计量具备一致性。这不能弥补遗漏重要共同原因，也不能在无人推迟的层中创造对照。若两个模型都只用入选者，筛选错误早在建模前就发生了 (Funk et al., 2011)。"
        },
        {
          "vi": "Cuối cùng, giả sử ban giám đốc muốn hỏi điều gì sẽ xảy ra nếu mọi người được giữ ở cùng một cấp bậc sau đào tạo. Trước hết phải mô tả việc giữ cấp bậc có khả thi không và phụ cấp nào vẫn thay đổi được. Năng lực mà quản lý quan sát nhưng dữ liệu không ghi có thể ảnh hưởng đồng thời đến thăng chức và thưởng. Việc so người có chức vụ sau học giống nhau lúc đó chưa tách sạch đường tác động trực tiếp. Phải nêu thêm giả định cho quan hệ giữa trung gian và kết quả, rồi kiểm tra độ nhạy khi giả định thay đổi (Imai et al., 2010).",
          "en": "Suppose management asks about holding everyone at one grade after training. Specify feasibility and which allowances may still change. Ability seen by supervisors but absent from data may affect promotion and bonuses. Comparing people at the same later grade then fails to isolate a direct pathway. State further mediator–outcome assumptions and examine sensitivity to changes (Imai et al., 2010).",
          "zh": "若管理层问培训后让所有人保持同一职级会怎样，先说明可行性和哪些津贴仍能改变。主管看到而资料未记的能力可能同时影响晋升和奖金。比较培训后同级者并未分离直接路径。要补充中介与结果之间的假设，并检查改变假设后的敏感性 (Imai et al., 2010)。"
        }
      ],
      "leadAnswer": {
        "vi": "Ba câu trả lời của trợ lý đáng để kiểm tra kỹ là cứ thêm mọi biến đo từ trước, dùng hai mô hình để được bảo vệ gấp đôi, và lấy hệ số sau khi giữ nguyên chức vụ làm tác động trực tiếp. Mỗi câu đều bỏ qua một điều kiện quan trọng.",
        "en": "Three assistant suggestions need scrutiny. Add every baseline variable, fit two models for double protection, and read the coefficient conditional on grade as a direct effect. Each skips a crucial condition.",
        "zh": "三种助手建议需要细查。加入全部基线变量，用两个模型获得双重保护，以及把固定职级后的系数视为直接效应。每种都遗漏重要条件。"
      }
    },
    {
      "id": "study-16-7",
      "heading": {
        "vi": "Quy trình bàn giao cho một đồng nghiệp có quyền phản đối",
        "en": "Hand the analysis to a colleague who can challenge it",
        "zh": "交给可以质疑分析的同事"
      },
      "paragraphs": [
        {
          "vi": "Ở vòng đầu, đưa vào công cụ đúng danh sách cạnh của sơ đồ 2 cùng định nghĩa thời gian, chưa cung cấp kết quả. Yêu cầu in tất cả đường cửa sau đơn giản, đánh dấu đường bị chặn và đề xuất tập nhỏ nhất theo nghĩa bỏ bất kỳ phần tử nào cũng làm mất tính hợp lệ. Đáp án mong đợi trong sơ đồ đã cho là chỉ có C. Chạy lại sau khi bổ sung U gây ra cả T và Y nhưng không quan sát được. Với các cạnh và biến còn lại như đã nêu, trợ lý phải báo rằng điều chỉnh theo C chưa đủ.",
          "en": "First supply diagram 2 edges and timestamps without results. Request simple backdoor paths, blocked paths and an inclusion-minimal valid set. In the given diagram the expected answer is C alone. Repeat after adding an unobserved U causing both T and Y. With other edges and variables unchanged the assistant should say that C is insufficient.",
          "zh": "第一轮只提供图2的边和时间定义，不给结果。要求列出简单后门路径、被阻断的路径及删除任一元素就失效的最小调整集。给定图中答案仅为C。再添加同时影响T与Y的不可观测U，其余不变。助手应说明仅用C不足。"
        },
        {
          "vi": "Để đối chiếu độc lập, nhập các cạnh đã xác nhận vào công cụ kiểm tra đồ thị như DAGitty, đặt T là phơi nhiễm và Y là kết quả. Đánh dấu đúng nút không quan sát được rồi so danh sách tập điều chỉnh với kết quả đọc tay. Lưu cả tệp đồ thị để người sau có thể phát hiện một mũi tên bị nhập ngược. Phần mềm kiểm tra hệ quả của cấu trúc đã nhập. Người biết quy trình tuyển sinh và trả lương mới có căn cứ xác nhận hướng của từng cạnh trong doanh nghiệp (Textor et al., 2016).",
          "en": "For an independent check enter confirmed edges into DAGitty, setting T as exposure and Y as outcome. Mark unobserved nodes and compare adjustment sets with hand reasoning. Save the graph so later reviewers can detect reversed edges. Software checks implications of the entered structure. Those familiar with enrolment and pay can justify arrow directions in this firm (Textor et al., 2016).",
          "zh": "另用DAGitty输入核准的边，设T为暴露、Y为结果，标记不可观测节点，对照手工判断的调整集。保存图文件以便发现输反的箭头。软件检验的是输入结构的推论，熟悉招募和发薪流程者才有依据判断本企业的箭头方向 (Textor et al., 2016)。"
        },
        {
          "vi": "Ở vòng tiếp theo, chỉ dùng số liệu mô phỏng để kiểm tra mã của trợ lý. Cố ý đổi thứ tự hai hàng tổ trưởng, rồi thay một ô số người bằng không. Lần đầu kết quả phải giữ nguyên. Lần sau công cụ phải cảnh báo thiếu đối chứng hoặc thiếu người học ở một tầng, dù tệp vẫn chứa giá trị trung bình cũ. Một ô có số người bằng không mà vẫn có thu nhập trung bình là lỗi dữ liệu cần trả lại nơi tạo bảng. Đừng lấy con số ấy để lấp phần giao bị thiếu.",
          "en": "Next test code only on simulated figures. Swap leader rows, then set one count to zero. Reordering must leave results unchanged. The second run must flag absent controls or learners in a stratum despite an old mean in the file. A zero count paired with mean income is a data error for the producer. Never use that number to fill missing overlap.",
          "zh": "下一轮只用模拟数字检验代码。交换两行组长记录，再把一格人数设为零。换序不得影响结果。第二次即使旧均值仍在，也应提示某层缺少对照或参训者。零人数却有均值是应退回制表者的数据错误，不能用该数字填补重叠缺口。"
        },
        {
          "vi": "Hồ sơ tiền lương thực tế cần được giữ trong môi trường có phân quyền. Ngay cả bảng gộp theo chức vụ cũng có thể tiết lộ thu nhập nếu chỉ có một trưởng bộ phận. Kiểm tra quyền sử dụng, gộp hoặc che nhóm nhỏ theo quy định của đơn vị và ghi ai có quyền xem kết quả. Khi không có cách theo dõi thu nhập ngoài công ty hợp lệ, hãy thay câu hỏi bằng khoản chi trả của chính công ty và giải thích thay đổi. Một người chuyển việc không tự động có thu nhập bằng không (Meyer, 2018).",
          "en": "Keep actual pay data under access controls. Even grade aggregates can expose a sole department head. Verify permission, pool or suppress small cells per local policy and record who may see results. Without authorized outside earnings, redefine the outcome as payments from this firm and explain the change. A job change does not imply zero earnings (Meyer, 2018).",
          "zh": "真实工资资料须实施访问控制。单一部门主管的收入即使按职级汇总也可能暴露。核实许可，按单位规则合并或隐藏小格，记录谁有权查看。若无法合法追踪外部收入，应改问本企业的支付额并说明变化。换工作不等于收入为零 (Meyer, 2018)。"
        }
      ],
      "leadAnswer": {
        "vi": "Bộ hồ sơ gọn nhất để kiểm tra gồm câu hỏi, hai sơ đồ có ngày, bảng giải thích từng cạnh và kết quả tính tay. Cho đồng nghiệp xem các tài liệu này trước khi xem hệ số. Thứ tự đó giúp họ tập trung tìm cơ chế còn thiếu thay vì tìm lý do giữ kết quả ưa thích (Nosek et al., 2018).",
        "en": "A compact audit file contains the question, two dated graphs, an edge rationale table and hand calculations. Show these before coefficients so colleagues can look for missing mechanisms rather than reasons to keep a preferred result (Nosek et al., 2018).",
        "zh": "最小核查材料包括问题、两张注明日期的图、各边依据表和手算结果。先展示这些，再给系数，便于同事寻找缺失机制而非维护偏好结果的理由 (Nosek et al., 2018)。"
      }
    },
    {
      "id": "study-16-8",
      "heading": {
        "vi": "Có nên cắt ngân sách đào tạo?",
        "en": "Should the training budget be cut?",
        "zh": "应该削减培训预算吗？"
      },
      "paragraphs": [
        {
          "vi": "Khi hồ sơ đủ tốt, trình bày chênh lệch thô bên cạnh ước lượng chuẩn hóa, độ bất định, quần thể áp dụng và giả định dễ sai nhất. Khi hồ sơ không đủ, giá trị của lần phân tích này vẫn rất cụ thể. Nhóm biết cần lưu ảnh chụp chức vụ trước đợt tuyển tới, mở rộng theo dõi người rời dự án và thỏa thuận trước cách tính thưởng. Những thay đổi ấy giúp lần đánh giá sau có cơ hội trả lời câu hỏi ban đầu tốt hơn việc thử thêm hàng chục tổ hợp biến trên tệp cũ.",
          "en": "When records suffice, present crude and standardized contrasts, uncertainty, target population and the most vulnerable assumption. Otherwise the analysis still identifies concrete changes. Save grade snapshots before recruitment, track project exits and agree bonus accounting in advance. These changes give the next evaluation a better chance than dozens more variable combinations on the old file.",
          "zh": "资料足够时并列报告粗差和标准化差、不确定性、目标群体及最脆弱的假设。否则仍可落实改进，在下次招募前保存职级快照，追踪离开项目者，预先约定奖金口径。这比在旧文件上多试几十组变量更有助于回答原问题。"
        }
      ],
      "leadAnswer": {
        "vi": "Hệ số gần không sau khi giữ nguyên chức vụ cuối kỳ chưa trả lời được câu hỏi về ngân sách. Hãy trả lại báo cáo nếu chưa rõ chức vụ có hiệu lực ngày nào, ai đã rời danh sách và cơ chế thăng tiến có nằm trong lợi ích cần đo hay không.",
        "en": "A near-zero coefficient conditional on final grade does not resolve the budget question. Return the report if grade dates, roster losses or inclusion of promotion benefits remain unclear.",
        "zh": "固定期末职级后接近零的系数无法回答预算问题。若职级生效日期、名单流失或晋升收益是否计入尚不明确，应退回报告。"
      }
    }
  ],
  "words": 3562
};

export default {
  "abstract": {
    "vi": "Một hệ thống đánh dấu một phần mười số tin trong quý là khiếu nại. Để kiểm tra tỷ lệ này, chuyên khảo đối chiếu nghiên cứu phân loại văn bản với lý thuyết chọn mẫu và các phương pháp hiệu chỉnh dự đoán. Ví dụ mô phỏng có một trăm nghìn tin, trong đó năm trăm tin được rút ngẫu nhiên từ tầng có cờ và chín trăm từ tầng còn lại. Sau khi đọc độc lập và phân xử theo bộ mã, người đọc khôi phục bảng cho cả quý bằng trọng số nghịch đảo xác suất. Tỷ lệ ước lượng là 12,5% với sai số chuẩn khoảng 0,674 điểm phần trăm. Tính lại bằng phần sai khác giữa máy và chuẩn tham chiếu cho cùng kết quả. Bài giải thích vì sao F1 thay đổi khi đổi cơ cấu mẫu, kiểm tra độ nhạy với tin không đọc được và tách việc ước lượng tỷ lệ khỏi suy luận về tác động chính sách.",
    "en": "A system flags a tenth of quarterly messages. We compare text classification, sampling theory and prediction correction. From a simulated hundred thousand messages draw five hundred flags and nine hundred nonflags randomly. After independent review and adjudication, inverse probability weights reconstruct the quarter. Estimated prevalence is 12.5% with a standard error near 0.674 percentage points. Correcting machine predictions by reference residuals agrees. We explain how sample composition changes F1, test sensitivity to unread messages and separate prevalence from policy impact.",
    "zh": "系统标出季度信息的十分之一。本文比较文本分类、抽样理论及预测校正。模拟十万条中随机抽标记五百与未标九百。独立复核裁定后逆概率权重还原全季。估计12.5%，标准误约0.674个百分点。按机器与参考残差校正结果一致。解释样本构成如何改变F1，检验未读敏感性，区分比例与政策效果。"
  },
  "sections": [
    {
      "id": "study-29-2",
      "heading": {
        "vi": "Chốt đơn vị và quy tắc trước khi xem nhãn",
        "en": "Fixing units and rules before viewing labels",
        "zh": "看标签前固定单位和规则"
      },
      "paragraphs": [
        {
          "vi": "Quy ước một tin có khiếu nại khi người viết mô tả một dịch vụ đã không đáp ứng điều họ được hứa hoặc mong đợi và bày tỏ sự bất bình hay yêu cầu sửa sai. Câu “Đơn của tôi đang ở đâu?” đứng một mình chưa đủ. Câu “Đã quá ngày hẹn hai lần, xin trả lại tiền giao nhanh” đủ cả sự việc và yêu cầu. Câu “Cảm ơn vì cuối cùng cũng chịu hoàn tiền sau một tháng” cần người đọc xem phần phàn nàn còn nằm trong phạm vi quy tắc hay chỉ là lời cảm ơn.",
          "en": "Code a complaint when a service falls short of a promise or expectation and the writer expresses dissatisfaction or seeks remedy. “Where is my order?” alone falls short. “Two deadlines missed, please refund express delivery” qualifies. “Thanks for finally refunding after a month” requires deciding whether lingering criticism qualifies or this is only thanks.",
          "zh": "服务低于承诺或期望且表达不满或要求补救才算投诉。“订单在哪”单独不足。“两次逾期，请退快递费”符合。“谢谢拖了一个月终于退款”须判断仍含抱怨还是仅致谢。"
        },
        {
          "vi": "Bộ mã phải cho biết có được đọc tin trước đó trong cùng cuộc trò chuyện hay không. Nếu máy chỉ nhận một tin còn người kiểm tra được đọc cả lịch sử, sự khác biệt phản ánh cả lợi thế thông tin lẫn cách diễn giải. Một thiết kế có thể chủ ý cho người đọc nhiều bối cảnh hơn để xây chuẩn tham chiếu. Khi đó hãy nêu chính xác máy đang dự đoán quyết định nào từ phần thông tin nào. Cất phiên bản quy tắc cùng ngày khóa dữ liệu và nhật ký thay đổi (Nosek et al., 2018).",
          "en": "Specify access to previous messages. If AI sees one message and reviewers see history, disagreements combine information and interpretation. Extra context may deliberately strengthen reference labels. State which decision the machine predicts from which inputs. Archive codebook version, freeze date and changes (Nosek et al., 2018).",
          "zh": "码本规定能否读前文。机器只读一条而人读历史时，差异兼含信息与理解。可有意给人更多背景强化参考标签，但须写明机器用哪些输入预测何种决定。存码本版本、冻结日与修改记录 (Nosek et al., 2018)。"
        },
        {
          "vi": "Trong học có giám sát (supervised learning), một lựa chọn là dùng ví dụ đã gắn nhãn để huấn luyện rừng ngẫu nhiên (random forest) trên đặc trưng văn bản. Một lựa chọn khác là gửi từng tin đã được phép xử lý cùng bộ mã cho mô hình ngôn ngữ. Cả hai có thể trả nhãn nhị phân. Đối với bài toán lấy mẫu bên dưới, điều quan trọng là lưu được nhãn nào đã được dùng để phân tầng cho từng mã tin. Cập nhật bộ phân loại giữa chừng có thể làm mất dấu xác suất chọn ban đầu (Breiman, 2001).",
          "en": "In supervised learning one can train a random forest on labelled text features. Alternatively send authorised messages and coding rules to a language model. Both can yield binary labels. For sampling below retain each ID’s exact stratifying label. Midstream updates can obscure original selection probabilities (Breiman, 2001).",
          "zh": "监督学习可用标注文本特征训练随机森林，也可把获准处理的信息与码本交语言模型。两者均可产二元标签。下文抽样须保留每个编号实际用来分层的标签。中途更新会模糊初始入样概率 (Breiman, 2001)。"
        },
        {
          "vi": "Trong bốn mẫu gồm nội dung trên Twitter và tin báo chí, Gilardi và cộng sự so sánh ChatGPT với người làm việc trên nền tảng cộng tác trực tuyến qua những nhiệm vụ gắn nhãn cụ thể. Kết quả thuận lợi cho mô hình trong nghiên cứu đó đáng để thử trên dữ liệu mới. Tuy nhiên cụm từ châm biếm của khách hàng trong một ngành khác có thể không giống các nhiệm vụ ấy. Cần dành ngân sách cho mẫu kiểm tra tại chỗ ngay cả khi chi phí chạy mô hình trên toàn bộ kho rất thấp (Gilardi et al., 2023).",
          "en": "Across four samples of tweets and news, Gilardi and colleagues compared ChatGPT with online crowd workers on specific annotation tasks. Favourable findings motivate local trials. Customer sarcasm elsewhere may differ. Budget for local checks even if processing the archive costs little (Gilardi et al., 2023).",
          "zh": "Gilardi等在四份推文和新闻样本上就特定任务比较ChatGPT和众包人员。有利结果值得本地试验，但他业客户讽刺可能不同。即使跑全库很便宜也要预算本地核查 (Gilardi et al., 2023)。"
        }
      ],
      "leadAnswer": {
        "vi": "Đơn vị ở đây là một tin đến có mã duy nhất và thời điểm tiếp nhận trong quý. Tin chuyển tiếp tự động có cùng mã nguồn chỉ tính một lần. Ghi quy tắc này khi xuất danh sách và lưu số bản ghi bị gộp. Cách làm sạch quyết định mẫu số sẽ dùng suốt báo cáo (Biemer, 2010).",
        "en": "The unit is one inbound message with unique ID received this quarter. Count automatic forwards with the same source ID once. Record the export rule and merge count. Cleaning determines the report denominator (Biemer, 2010).",
        "zh": "单位为本季收到的唯一编号来信。同源编号自动转发只计一次。导出时记录规则和合并数。清理决定报告分母 (Biemer, 2010)。"
      }
    },
    {
      "id": "study-29-3",
      "heading": {
        "vi": "Chia ngân sách đọc cho cả hai phía",
        "en": "Allocating reading to both sides",
        "zh": "把阅读预算分给两层"
      },
      "paragraphs": [
        {
          "vi": "Hãy tạo một bản chỉ đọc chứa mã tin và nhãn đã khóa. Trong từng tầng, sắp mã ổn định, sinh một hoán vị ngẫu nhiên với hạt giống đã lưu và lấy số dòng đầu bằng cỡ mẫu yêu cầu. Giữ tên phần mềm, phiên bản bộ sinh số, cách sắp và danh sách mã đã chọn trong vùng được kiểm soát. Cùng một hạt giống nhưng thứ tự đầu vào khác có thể tạo ra danh sách tin khác. Kiểm số mã duy nhất, kiểm hai tập không giao nhau và đối chiếu từng mã về đúng tầng ban đầu.",
          "en": "Make a read-only snapshot of IDs and locked labels. Sort IDs consistently within strata, generate seeded random permutations and take the specified first rows. Secure software and generator versions, sorting and selected IDs. Identical seeds with different input order can change selections. Verify unique counts, disjointness and original stratum membership.",
          "zh": "只读快照含编号与冻结标签。层内稳定排序，用记录的种子随机排列取前若干。受控保存软件与生成器版本、排序及入样编号。同种子不同输入顺序会换样。核唯一数、不重叠和原分层。"
        },
        {
          "vi": "Xác suất vào mẫu của một tin gắn cờ bằng 500 chia 10.000 tức 0,05. Ở tầng kia là 900 chia 90.000 tức 0,01. Với trọng số nghịch đảo xác suất (inverse probability weighting), một tin ở tầng đầu đại diện cho hai mươi tin còn một tin ở tầng sau đại diện cho một trăm. Hãy thử cộng tất cả trọng số trước khi xem bất kỳ câu trả lời nào. Năm trăm lần hai mươi cộng chín trăm lần một trăm phải khôi phục đúng một trăm nghìn tin (Horvitz & Thompson, 1952).",
          "en": "Inclusion is 500 over 10,000 or 0.05 for flags and 900 over 90,000 or 0.01 otherwise. With inverse probability weighting each flag represents twenty and each unflagged item a hundred. Before reading labels verify that five hundred times twenty plus nine hundred times one hundred recovers one hundred thousand (Horvitz & Thompson, 1952).",
          "zh": "标记入样率500除一万为0.05，另层900除九万为0.01。逆概率加权后每条分别代表二十和一百。读标签前核500乘20加900乘100还原十万 (Horvitz & Thompson, 1952)。"
        },
        {
          "vi": "Cách chia này ưu tiên kiểm kỹ hàng được chuyển cho nhân viên đồng thời vẫn dành nhiều lượt đọc cho kho chưa chuyển. Nếu chỉ muốn giảm phương sai tỷ lệ chung với chi phí mỗi tin như nhau, có thể dùng khảo sát thử độc lập để ước lượng độ lệch chuẩn trong tầng rồi phân bổ theo tích của quy mô tầng và độ lệch chuẩn ấy. Không nên gọi phương án 500 và 900 là phân bổ tối ưu. Nó còn phục vụ yêu cầu kiểm tra chất lượng của hàng chuyển đi (Neyman, 1934).",
          "en": "This split emphasises routed cases while retaining substantial checks elsewhere. To minimise overall variance with equal reading cost, estimate stratum standard deviations in an independent pilot and allocate by size times deviation. The 500 and 900 split also serves queue monitoring and carries no optimality claim (Neyman, 1934).",
          "zh": "此分配兼顾转办质量与未转库。若等成本只求总体方差小，可用独立预调查估层内标准差，按层规模乘标准差分配。500与900还服务转办检查，不称最优 (Neyman, 1934)。"
        },
        {
          "vi": "Một cách tiết kiệm có vẻ hợp lý là nhờ nhân viên lấy các tin ngắn dễ hiểu cho đủ số. Khi ấy tin dài có nhiều yêu cầu đan xen có thể không bao giờ được chọn. Không có một trọng số hữu hạn nào biến một trường hợp có xác suất chọn bằng không thành đại diện cho nhóm bị bỏ quên. Nếu tin dài tốn gấp ba thời gian, có thể thêm tầng theo độ dài ngay trong kế hoạch và cấp một ngân sách tối thiểu cho từng tầng trước khi rút (Bethlehem, 2010).",
          "en": "Letting staff fill quotas with short easy messages may give complex long ones zero chance. No finite weight can represent a group never eligible for selection. If long messages take triple time, plan additional length strata with minimum budgets before drawing (Bethlehem, 2010).",
          "zh": "让员工挑短且易读信息凑数可能使长而复杂者入样率为零。有限权重无法代表完全无机会的群体。长文若耗时三倍，可事先按长度再分层并给各层最低预算 (Bethlehem, 2010)。"
        }
      ],
      "leadAnswer": {
        "vi": "Giả sử có thể kiểm tra một nghìn bốn trăm tin. Dùng chọn mẫu phân tầng không theo tỷ lệ (disproportionate stratified sampling) để lấy ngẫu nhiên không hoàn lại 500 trong 10.000 tin gắn cờ và 900 trong 90.000 tin còn lại. Mỗi tầng cần có danh sách đầy đủ trước khi rút (Neyman, 1934).",
        "en": "With capacity for 1,400 messages use disproportionate stratified sampling. Draw 500 of 10,000 flagged and 900 of 90,000 unflagged at random without replacement within each complete roster (Neyman, 1934).",
        "zh": "预算核1,400条。非比例分层抽样，在两份完整名册内分别从一万标记抽500、九万未标抽900，均简单随机不放回 (Neyman, 1934)。"
      }
    },
    {
      "id": "study-29-4",
      "heading": {
        "vi": "Đọc độc lập rồi mới cho thấy nhãn máy",
        "en": "Read independently before revealing predictions",
        "zh": "独立读完再揭示预测"
      },
      "paragraphs": [
        {
          "vi": "Trộn mã của hai tầng trước khi giao việc, đặt lại mã hiển thị và tách người giữ khóa nối khỏi người chấm. Mỗi người ghi quyết định, cụm từ làm căn cứ và trường hợp cần thêm bối cảnh. Khi bất đồng, người thứ ba xem hai lý do cùng quy tắc trước khi ra quyết định tham chiếu. Không xóa hai cột ban đầu. Nếu sau ba tuần có tranh luận về tin chỉ trích bằng giọng cảm ơn, nhóm cần biết lỗi đến từ cách hiểu khác nhau hay do thay đổi hướng dẫn giữa hai ngày (Artstein & Poesio, 2008).",
          "en": "Shuffle strata, mask IDs and separate key custody from rating. Record decisions, supporting spans and context requests. A third reviewer considers both rationales and rules for disagreements. Keep original columns so later disputes over ironic thanks can distinguish interpretation from rule changes (Artstein & Poesio, 2008).",
          "zh": "混排两层、更换显示编号、密钥保管与评分分离。记决定、依据片段及背景请求。分歧由第三人看双方理由与规则裁定。留原列，日后争议讽刺致谢时可分清理解差异还是规则改变 (Artstein & Poesio, 2008)。"
        },
        {
          "vi": "Hai người có thể đồng ý với nhau vì cùng bỏ qua những tin viết bằng tiếng địa phương. Hãy nhờ người hiểu cách nói đó xem lại một phần trường hợp đồng thuận, chọn theo quy tắc đã ghi. Nếu phát hiện lỗi có hệ thống, đánh dấu tất cả những tin có khả năng chịu cùng lỗi trong mẫu và đọc lại theo phiên bản mới. Ước lượng sau cùng sẽ mô tả chuẩn tham chiếu do con người xây dựng. Chất lượng của chuẩn này vẫn là một nguồn bất định riêng cần được báo cáo (Biemer, 2010).",
          "en": "Readers may agree by jointly missing dialect. Have a fluent reviewer check a prespecified subset of agreements. If systematic errors emerge, revisit all potentially affected sample items under revised rules. Estimates target a human reference standard whose quality adds distinct uncertainty (Biemer, 2010).",
          "zh": "两人可能同时漏方言而一致。请熟悉者按预定规则复查部分一致项。发现系统错误则按新规重读样本内所有可能受影响者。估计针对人工参考标准，其质量另有不确定性 (Biemer, 2010)。"
        },
        {
          "vi": "Sau phân xử, giả định ở tầng gắn cờ có 400 tin đạt và 100 tin không đạt. Tầng không gắn cờ có 45 tin đạt và 855 tin không đạt. Ghi cả bốn số vào ma trận nhầm lẫn (confusion matrix) với hàng là nhãn máy và cột là chuẩn tham chiếu. Đảo trục không làm đổi tổng số đúng nhưng có thể khiến người đọc nhầm tỷ lệ đúng trong các tin đã gắn cờ với tỷ lệ tìm được trong mọi tin đáng gắn cờ. Ghi mẫu số ngay dưới tên mỗi chỉ số (Fawcett, 2006).",
          "en": "After adjudication assume 400 qualifying and 100 other flags, plus 45 qualifying and 855 other nonflags. Enter a confusion matrix with predicted rows and reference columns. Transposing preserves correct totals but can swap precision with recall. Put denominators under metric names (Fawcett, 2006).",
          "zh": "裁定后假设标记层400合格100不合格，未标层45合格855不合格。混淆矩阵行预测列参考。转置不改正确总数却易混精确率与召回率。指标下写分母 (Fawcett, 2006)。"
        }
      ],
      "leadAnswer": {
        "vi": "Trong quy trình có con người tham gia kiểm tra (human in the loop), cần xác định lúc nào người đọc thấy dự đoán và họ có quyền thay đổi gì. Bài tập yêu cầu hai người đọc độc lập bằng cùng bộ mã. Họ chưa được xem tầng, điểm tin cậy hay lời giải thích của AI (Messeri & Crockett, 2024).",
        "en": "In a human in the loop process define prediction visibility and decision authority. Here two readers independently use one codebook without seeing stratum, confidence or AI explanations (Messeri & Crockett, 2024).",
        "zh": "人机协同须规定何时可看预测及谁能改决定。两人用同一码本独立读，暂不见分层、置信分与AI解释 (Messeri & Crockett, 2024)。"
      }
    },
    {
      "id": "study-29-5",
      "heading": {
        "vi": "Khôi phục bảng của cả quý",
        "en": "Reconstructing the quarterly table",
        "zh": "还原全季表"
      },
      "paragraphs": [
        {
          "vi": "Hai ô thuộc cột khiếu nại cộng thành 12.500. Chia cho 100.000 được 12,5%. Có thể đi theo đường khác để kiểm chéo. Tầng đầu chiếm một phần mười và tỷ lệ đạt là 400 chia 500 bằng 0,8. Tầng sau chiếm chín phần mười và tỷ lệ đạt là 45 chia 900 bằng 0,05. Lấy 0,1 nhân 0,8 cộng 0,9 nhân 0,05 được 0,125. Cách tính thứ hai làm rõ vì sao phải để tầng ít khiếu nại hơn đóng góp theo đúng quy mô lớn của nó (Olofsson et al., 2014).",
          "en": "The complaint column sums to 12,500 or 12.5% of 100,000. Cross-check via shares. Flags are one tenth with 400 over 500 or 0.8 qualifying. Nonflags are nine tenths with 45 over 900 or 0.05. Weighting gives 0.1 times 0.8 plus 0.9 times 0.05 or 0.125. This shows why a low-rate but large stratum retains its size (Olofsson et al., 2014).",
          "zh": "投诉列合12,500除十万得12.5%。复核按层占比。标记占十分一，400除500为0.8。未标占十分九，45除900为0.05。0.1乘0.8加0.9乘0.05得0.125。低发生率大层仍按规模贡献 (Olofsson et al., 2014)。"
        },
        {
          "vi": "Sai lầm thường gặp là lấy 445 chia cho 1.400 rồi báo khoảng 31,8%. Phép chia mô tả đúng tập được đọc nhưng người làm báo cáo đã cố tình đưa tin gắn cờ vào mẫu với cơ hội cao gấp năm lần. Một sai lầm khác là lấy tỷ lệ đúng 80% trong các tin gắn cờ nhân mười nghìn rồi dừng ở tám nghìn. Phép tính đó loại được phần dương giả mà bỏ qua toàn bộ phần âm giả. Hãy viết cả hai cách tính sai bên cạnh bảng để đội kiểm tra nhận diện nhanh.",
          "en": "A common report gives 445 over 1,400 or about 31.8%. That describes the reviewed sample, where flagged messages were five times as likely to be selected as unflagged messages. Another stops at 80% of ten thousand or eight thousand, removing false positives but missing all false negatives. Keep both erroneous calculations beside the table for recognition.",
          "zh": "常误报445除1,400约31.8%。它描述已读集，标记入样概率特意高五倍。另一错法取一万的80%即八千就停止，扣假阳却漏全部假阴。表旁保留两种错法供识别。"
        },
        {
          "vi": "Trong đánh giá bản đồ lớp phủ, người nghiên cứu cũng gặp câu hỏi tương tự khi muốn biết diện tích thật sự thuộc một loại đất sau khi đã có bản đồ dự đoán. Kiểm tra điểm tham chiếu theo thiết kế chọn mẫu cho phép hiệu chỉnh diện tích thay vì chỉ đếm điểm ảnh cùng màu. Phép tương tự giúp nhìn ra vai trò của tổng số tin theo từng hàng. Ta mượn nguyên tắc suy luận từ mẫu có thiết kế, còn tiêu chuẩn xác nhận khiếu nại vẫn phải xây cho văn bản của trung tâm (Olofsson et al., 2013; Olofsson et al., 2014).",
          "en": "Land-cover maps pose a similar question about true class area. Designed reference samples adjust areas beyond counting like-coloured pixels. The analogy explains row totals. We borrow sampling logic while defining complaint validation locally (Olofsson et al., 2013; Olofsson et al., 2014).",
          "zh": "土地覆盖图也要估真实类别面积。按设计核参考点可校正面积，超出数同色像素。类比说明行总量作用。借用抽样逻辑，投诉标准仍由本中心建立 (Olofsson et al., 2013; Olofsson et al., 2014)。"
        },
        {
          "vi": "Điểm F1 được tính bằng hai lần số dương đúng chia cho tổng của hai lần số đó với số dương giả và số âm giả. Trên mẫu đọc, kết quả bằng 800 chia 945 tức khoảng 0,847. Trên bảng đã nhân trọng số, kết quả bằng 16.000 chia 22.500 tức khoảng 0,711. Hai phép tính dùng đúng một bộ quyết định. Khác biệt xuất hiện vì tỷ trọng hai tầng thay đổi. Ngay cả khi dùng bảng có trọng số, F1 vẫn không cho biết bao nhiêu phần trăm tin là khiếu nại (Saito & Rehmsmeier, 2015).",
          "en": "F1 divides twice true positives by that quantity plus false positives and false negatives. The reviewed sample gives 800 over 945 or 0.847. Weighted counts give 16,000 over 22,500 or 0.711. Identical decisions yield different results through stratum shares. Even weighted F1 cannot supply complaint prevalence (Saito & Rehmsmeier, 2015).",
          "zh": "F1为两倍真阳除以两倍真阳加假阳和假阴。样本800除945约0.847，权重表16,000除22,500约0.711。同一判断因层占比不同而异。加权F1也不等于投诉率 (Saito & Rehmsmeier, 2015)。"
        },
        {
          "vi": "Trong bảng có trọng số, độ chính xác của nhãn dương vẫn là 8.000 chia 10.000 bằng 80%. Độ bao phủ khiếu nại bằng 8.000 chia 12.500 tức 64%. Nếu mục tiêu vận hành là ít bỏ sót trường hợp nghiêm trọng, cần đọc riêng những tin bị bỏ qua xem người viết yêu cầu gì và mất bao lâu mới được phản hồi. Một tỷ lệ chung cho cả quý có thể che khuất một sự cố tập trung vào một tuần hoặc một kênh mới tiếp nhận. Dự kiến trước những nhóm nào cần ước lượng riêng.",
          "en": "Weighted precision remains 8,000 over 10,000 or 80%. Recall is 8,000 over 12,500 or 64%. To reduce serious misses inspect missed requests and response times. Quarterly averages may hide a weekly incident or new channel. Prespecify groups requiring estimates.",
          "zh": "加权精确率8,000除一万仍80%，召回率8,000除12,500为64%。要减严重漏报须查漏项要求及响应时间。季均可能掩盖某周或新渠道事件。预定需单估组。"
        }
      ],
      "leadAnswer": {
        "vi": "Nhân từng ô với trọng số hàng của nó. Ước lượng có 8.000 tin được đánh dấu đúng, 2.000 tin bị gắn nhầm, 4.500 tin đáng đánh dấu bị bỏ qua và 85.500 tin được để lại đúng. Cộng theo hàng trước để kiểm quy mô từng tầng rồi mới cộng theo cột.",
        "en": "Multiply cells by row weights. Estimate 8,000 true flags, 2,000 false flags, 4,500 misses and 85,500 correct negatives. Verify row sizes first and then sum columns.",
        "zh": "各格乘行权重，估真阳8,000、假阳2,000、漏判4,500、真阴85,500。先核行规模再加列。"
      }
    },
    {
      "id": "study-29-6",
      "heading": {
        "vi": "Đặt sai số bên cạnh tỷ lệ",
        "en": "Putting uncertainty beside the rate",
        "zh": "给比例附上误差"
      },
      "paragraphs": [
        {
          "vi": "Gọi W là tỷ trọng tầng trong kho, f là phần được rút trong tầng, p là tỷ lệ đạt trong mẫu tầng và n là số tin được đọc ở đó. Với nhãn nhị phân và chọn ngẫu nhiên đơn không hoàn lại, phần đóng góp vào phương sai ước lượng là W bình phương nhân một trừ f, nhân p, nhân một trừ p rồi chia cho n trừ một. Mẫu số cuối phản ánh việc ước lượng phương sai từ mẫu. Cộng đóng góp của hai tầng vì hai lượt rút độc lập (Neyman, 1934; Olofsson et al., 2014).",
          "en": "Let W be population share, f sampling fraction, p sample complaint proportion and n reviewed count within each stratum. Under simple random sampling without replacement of binary labels, estimated variance contribution is W squared times (1 − f) times p times (1 − p) over (n − 1). The last denominator reflects sample variance estimation. Add independently drawn strata (Neyman, 1934; Olofsson et al., 2014).",
          "zh": "各层总体占比W、抽样比f、样本合格率p、阅读数n。二元标签不放回简单随机下方差贡献为W平方乘(1 − f)乘p乘(1 − p)除(n − 1)。末项来自样本方差估计。两层独立抽取可相加 (Neyman, 1934; Olofsson et al., 2014)。"
        },
        {
          "vi": "Tầng gắn cờ cho 0,01 nhân 0,95 nhân 0,8 nhân 0,2 chia 499, xấp xỉ 0,00000305. Tầng còn lại cho 0,81 nhân 0,99 nhân 0,05 nhân 0,95 chia 899, xấp xỉ 0,00004237. Lấy căn bậc hai của tổng được 0,00674, tức khoảng 0,674 điểm phần trăm. Dù có nhiều tin được kiểm tra hơn, tầng không gắn cờ vẫn đóng góp phần lớn phương sai. Đó là nơi đáng cân nhắc dành thêm lượt đọc ở lần thiết kế sau.",
          "en": "Flags contribute 0.01 times 0.95 times 0.8 times 0.2 over 499, about 0.00000305. Others give 0.81 times 0.99 times 0.05 times 0.95 over 899, about 0.00004237. Square root of their sum is 0.00674 or 0.674 percentage points. Despite more checks, nonflags dominate variance and merit more reading in future designs.",
          "zh": "标记层0.01乘0.95乘0.8乘0.2除499约0.00000305。另层0.81乘0.99乘0.05乘0.95除899约0.00004237。和开方0.00674即0.674个百分点。未标层虽多读仍主导方差，下轮可多分预算。"
        },
        {
          "vi": "Theo xấp xỉ chuẩn, cộng trừ 1,96 lần sai số chuẩn vào 0,125 cho khoảng tin cậy 95% từ khoảng 11,18% đến 13,82%. Nếu trong một tầng nhỏ không thấy ca nào, thay trực tiếp số không vào công thức sẽ cho phần phương sai bằng không. Không nên diễn giải đó là biết chắc không có ca bị bỏ sót. Cần cân nhắc tăng số tin trong tầng hoặc dùng giới hạn phù hợp với số ca hiếm và thiết kế hữu hạn. Ghi rõ cách lập khoảng thay vì chỉ ghi mức 95%.",
          "en": "A normal approximation adds and subtracts 1.96 standard errors from 0.125 for about 11.18% to 13.82% at 95%. Zero observed cases in a small stratum give a zero plug-in contribution without proving no misses. Consider larger samples or rare-count bounds respecting finite sampling. State the method alongside 95%.",
          "zh": "正态近似0.125加减1.96倍标准误得95%区间约11.18%至13.82%。小层零例代入方差贡献为零，不能证明无漏项。可扩样或用适应有限抽样的罕见计数界限。注明区间算法。"
        },
        {
          "vi": "Khoảng vừa tính coi chuẩn tham chiếu cố định và có đủ kết quả cho toàn bộ mẫu. Thử thay năm tin không gắn cờ đang được coi là đạt thành không đạt. Mỗi tin nặng một trăm nên tổng giảm năm trăm và tỷ lệ còn 12%. Nếu sửa năm tin ở tầng gắn cờ theo cùng chiều thì tỷ lệ còn 12,4%. Đây là hai kịch bản kiểm tra độ nhạy với mã hóa, không phải hai đầu của một khoảng tin cậy mới. Lưu ý này cần đi theo biểu đồ khi trình lãnh đạo.",
          "en": "This interval assumes fixed reference labels and complete review. Reclassifying five unflagged positives as negative removes five hundred weighted cases and gives 12%. Changing five flagged positives instead gives 12.4%. These coding sensitivities are not endpoints of a new confidence interval. Keep the note with management charts.",
          "zh": "该区间假定参考标签固定且全核。五条未标阳性改阴减少五百，比例12%。改标记层五条则12.4%。这是编码敏感性情景，不是新区间端点。上报图须保留说明。"
        }
      ],
      "leadAnswer": {
        "vi": "Một mẫu ngẫu nhiên khác sẽ cho số khiếu nại khác. Để tính sai số chuẩn theo thiết kế, hãy giữ hai tầng tách biệt, dùng tỷ lệ rút trong từng tầng và nhớ rằng tin đã rút không trở lại danh sách. Không dùng công thức cho một mẫu ngẫu nhiên đơn gồm 1.400 tin.",
        "en": "Another draw gives different counts. Estimate design uncertainty separately by stratum using sampling fractions and no replacement. Do not apply a single simple random sample formula to 1,400 messages.",
        "zh": "另抽一次计数会变。按层用抽样比及不放回条件估计设计误差，不能套1,400条简单随机样本公式。"
      }
    },
    {
      "id": "study-29-7",
      "heading": {
        "vi": "Dùng phần máy đọc sai để sửa tổng",
        "en": "Using prediction errors to correct totals",
        "zh": "用预测误差校正总量"
      },
      "paragraphs": [
        {
          "vi": "Đặt phần sai khác bằng nhãn chuẩn trừ nhãn máy. Một tin đúng đóng góp không. Mỗi tin dương giả đóng góp âm một trước khi nhân trọng số, mỗi tin âm giả đóng góp dương một. Bắt đầu với mười nghìn, trừ một trăm nhân hai mươi rồi cộng bốn mươi lăm nhân một trăm. Ta lại được mười hai nghìn năm trăm. Hai con đường khớp nhau vì tổng nhãn máy theo trọng số trong mẫu đúng bằng tổng nhãn máy đã biết ở thiết kế phân tầng cố định này.",
          "en": "Define residual as reference minus prediction. Correct items contribute zero, false positives minus one and misses plus one before weighting. From ten thousand subtract one hundred times twenty and add forty-five times one hundred to recover 12,500. The routes agree because weighted sampled predictions reproduce the known total under this fixed stratification.",
          "zh": "残差为参考减预测。判对为零，假阳负一、漏报正一再加权。一万减一百乘二十再加四十五乘一百仍12,500。因固定分层下样本预测加权恰复原已知总数，两法一致。"
        },
        {
          "vi": "Với điểm dự đoán liên tục, tổng điểm mẫu sau nhân trọng số có thể khác tổng điểm của toàn kho. Khi đó hai cách tính không nhất thiết bằng nhau đến chữ số cuối. Ghi lại điểm của mọi tin trước khi rút và tính phương sai theo phần sai khác nếu dùng ước lượng hiệu chỉnh. Các công trình về suy luận có hỗ trợ dự đoán cũng dùng thông tin từ dữ liệu có nhãn để sửa kết luận dựa trên dự đoán. Cần kiểm điều kiện lấy mẫu cụ thể của từng phương pháp trước khi dùng phần mềm (Angelopoulos et al., 2023).",
          "en": "Continuous weighted sample predictions may differ from the archive score total. Estimates then need not coincide. Freeze all scores before drawing and estimate variance on residuals for correction. Prediction-powered inference similarly uses labels to rectify prediction-based conclusions. Check each method’s sampling assumptions before using software (Angelopoulos et al., 2023).",
          "zh": "连续分的样本加权和可能不同于全库总分，两估计不必相同。抽前冻结分数，校正估计用残差估方差。预测辅助推断也用标签纠偏。用软件前检查各法抽样条件 (Angelopoulos et al., 2023)。"
        },
        {
          "vi": "Egami và cộng sự chỉ ra rằng ngay cả khi độ chính xác dự đoán khoảng 80–90%, dùng thẳng nhãn thay thế vẫn có thể gây sai lệch đáng kể cho phân tích tiếp theo. Nếu một bộ phận dùng nhiều từ địa phương hơn và dễ bị bỏ sót hơn, sai số đo lường ở biến phụ thuộc (measurement error in the dependent variable) có thể khác theo bộ phận. So hai tỷ lệ gắn cờ thô khi đó trộn khác biệt thật với khác biệt trong cách đọc. Đòi hỏi dự đoán đúng trung bình trên toàn kho vẫn chưa giải quyết được điều này (Egami et al., 2023; Hopkins & King, 2010).",
          "en": "Egami and colleagues show substantial downstream bias can persist at 80–90% accuracy. If dialect use and misses vary by department, measurement error in the dependent variable can vary too. Raw flag comparisons mix true differences with reading differences. Even accuracy in aggregate cannot settle this (Egami et al., 2023; Hopkins & King, 2010).",
          "zh": "Egami等显示准确率80–90%仍可能有明显下游偏差。若方言与漏判因部门而异，因变量测量误差也可能不同。原始标记率混合真实差异与识别差异。总体准确仍不足 (Egami et al., 2023; Hopkins & King, 2010)。"
        }
      ],
      "leadAnswer": {
        "vi": "Học có giám sát dựa trên thiết kế (design-based supervised learning, DSL) cho phép tận dụng nhãn máy trên kho lớn và nhãn chuẩn trên một phần được chọn theo xác suất đã biết. Với mục tiêu là trung bình, có thể thấy cơ chế này bằng cách bắt đầu từ tổng dự đoán rồi cộng phần sai khác đã mở rộng ra toàn kho (Egami et al., 2023).",
        "en": "Design-based supervised learning (DSL) combines full predictions with reference labels sampled at known probabilities. For a mean start with the predicted total and add estimated population residuals (Egami et al., 2023).",
        "zh": "基于设计的监督学习（DSL）结合全库预测和按已知概率抽取的参考标签。估均值时从预测总数加上扩展至全库的残差 (Egami et al., 2023)。"
      }
    },
    {
      "id": "study-29-8",
      "heading": {
        "vi": "Khi câu hỏi chuyển thành tác động của chính sách",
        "en": "When the question becomes policy impact",
        "zh": "问题转向政策效果时"
      },
      "paragraphs": [
        {
          "vi": "Học máy kép (double machine learning, DML) có thể hữu ích khi một tham số mục tiêu đã được xác định và cần ước lượng nhiều hàm phụ từ dữ liệu. Trong ví dụ quan sát, phải giải thích vì sao các đặc điểm đo trước chính sách đủ để so sánh các nơi có và không có tổng đài, đồng thời kiểm tra có những nơi tương tự ở cả hai nhóm hay không. Nếu chỉ những nơi vừa xảy ra khủng hoảng được mở thêm ca, việc thiếu thông tin về khủng hoảng vẫn là vấn đề lớn (Chernozhukov et al., 2018; Funk et al., 2011).",
          "en": "Double machine learning (DML) can estimate nuisance functions for an identified target. In observational work justify sufficient pre-policy characteristics and check overlap between sites. If only locations in recent crisis add shifts, missing crisis data remain a serious issue (Chernozhukov et al., 2018; Funk et al., 2011).",
          "zh": "双重机器学习（DML）可为已识别目标估干扰函数。观察研究须论证政策前变量充分且两组地点可比。若仅危机地点增班，缺失危机资料仍是严重问题 (Chernozhukov et al., 2018; Funk et al., 2011)。"
        },
        {
          "vi": "Tính trực giao Neyman và khớp chéo (Neyman orthogonality and cross-fitting) xử lý hai khó khăn liên quan. Một phương trình ước lượng trực giao giảm độ nhạy bậc nhất với sai số nhỏ của hàm phụ quanh giá trị thật. Khớp chéo dùng phần dữ liệu khác để huấn luyện trước khi dự đoán trên phần giữ lại. Cả hai không tạo ra khách hàng đối chứng còn thiếu. Nếu nhiều tin cùng khách, cần cân nhắc chia theo khách để tránh đưa gần như cùng nội dung vào cả huấn luyện lẫn đánh giá (Chernozhukov et al., 2018).",
          "en": "Neyman orthogonality and cross-fitting address related problems. Orthogonal scores limit first-order sensitivity to local nuisance errors. Cross-fitting trains on other folds before held-out prediction. Neither supplies missing controls. Consider customer-level folds to prevent near-duplicates crossing training and evaluation (Chernozhukov et al., 2018).",
          "zh": "Neyman正交性与交叉拟合各有作用。正交得分降低对真值附近干扰函数误差的一阶敏感。交叉拟合用其他折训练再预测留出折。都补不出缺失对照。多条同客户时考虑按客户分折防重复泄漏 (Chernozhukov et al., 2018)。"
        },
        {
          "vi": "Trước buổi báo cáo, mở phiên AI mới chỉ chứa bốn ô mô phỏng và kích thước hai tầng. Yêu cầu viết cả phép tính theo hàng lẫn phép sửa tổng. Thử xóa số 45 rồi hỏi lại. Câu trả lời đạt phải yêu cầu số ca bỏ sót hoặc thông tin tương đương trước khi công bố tỷ lệ. Ghi nguyên đầu ra, ngày chạy và phiên bản. Không tải lên nội dung khiếu nại gốc để làm cho ví dụ có vẻ sống động hơn. Một địa chỉ trong câu kể có thể nhận diện khách dù đã xóa tên (Meyer, 2018).",
          "en": "Before briefing give a fresh AI session only four simulated cells and stratum sizes. Request both calculations. Remove 45 and retry. A sound answer asks for misses or equivalent information before reporting. Record raw output, date and version. Avoid raw customer examples. An address can identify someone despite name removal (Meyer, 2018).",
          "zh": "汇报前新开AI会话仅给模拟四格及层规模，要求两种算法。删45重问。合格回答先索要漏报或等价信息。存原输出、日期版本。勿上传客户原文，删名后地址仍可识人 (Meyer, 2018)。"
        },
        {
          "vi": "Bản báo cáo nên để ba dòng gần nhau. Hệ thống chuyển 10% số tin. Mẫu kiểm tra cho ước lượng 12,5% thỏa quy tắc với khoảng 95% xấp xỉ từ 11,18% đến 13,82%. Khoảng này chỉ phản ánh chọn mẫu trong quý đã khóa. Nếu một quản lý vẫn muốn dùng 31,8%, đưa cho họ danh sách xác suất chọn và hỏi mỗi tin đại diện bao nhiêu tin khác. Chỉ cần trả lời đúng câu hỏi ấy là có thể tự dựng lại kết quả mà không phải tin lời trợ lý.",
          "en": "Keep three lines together. Routing covered 10%. Estimated qualifying share was 12.5% with approximate 95% interval 11.18% to 13.82%. This covers only sampling in the frozen quarter. If someone still favours 31.8%, ask how many records each sampled item represents given selection probabilities. That answer lets them reconstruct results independently.",
          "zh": "并列三行。转办10%。合格估计12.5%，约95%区间11.18%至13.82%。仅反映冻结季度抽样。若仍坚持31.8%，给入样率问每条代表多少。答对即可独立复算。"
        },
        {
          "vi": "Một tình huống cuối để kiểm tra quy trình là có mười tin ở tầng không gắn cờ bị lỗi hiển thị. Giả sử trong 890 tin đọc được vẫn tìm thấy 45 khiếu nại. Nếu mười tin còn lại đều không đạt, phép tính với đủ 900 vị trí cho kết quả 12,5% như trước. Nếu cả mười đều đạt, mẫu tầng có 55 khiếu nại và tổng có trọng số tăng thêm một nghìn, thành 13,5%. Hai giá trị giới hạn ảnh hưởng của phần chưa đọc trong mẫu đã chọn, chưa gồm dao động do rút một mẫu khác.",
          "en": "Finally suppose ten nonflags fail to display. Among 890 readable items assume 45 complaints. If none of the ten qualifies, all 900 slots give 12.5% as before. If all qualify, 55 complaints in that stratum add a thousand weighted cases for 13.5%. These bounds address unread items in this sample before sampling variation.",
          "zh": "最后假设未标层十条无法显示，可读890条中45件投诉。十条均否则按900位置仍12.5%。若均是则层内55件，加权多一千达13.5%。两界仅描述此样本未读影响，未含另抽波动。"
        },
        {
          "vi": "Việc cần làm trước tiên là xin khôi phục đúng mười mã tin đã chọn. Thay chúng bằng mười tin dễ mở tiếp theo có thể che một lỗi hệ thống chỉ xuất hiện ở tệp đính kèm dài. Nếu không thể khôi phục, lưu trạng thái thiếu, mô tả cơ chế có thể xảy ra và báo kịch bản hai đầu cùng giả định của mọi cách hiệu chỉnh bổ sung. Khi cân chỉnh theo tổng đã biết, cần giải thích vì sao những biến dùng để cân chỉnh có khả năng phản ánh nguyên nhân mất tin (Deville & Särndal, 1992; Groves, 2006).",
          "en": "First try restoring those ten IDs. Substituting convenient messages could conceal failures confined to long attachments. If recovery fails log missingness, possible causes, extreme scenarios and assumptions of further adjustments. When calibrating to known totals justify why calibration variables might reflect loss mechanisms (Deville & Särndal, 1992; Groves, 2006).",
          "zh": "先恢复原十条。换方便打开者会遮蔽长附件特有故障。无法恢复则记缺失、可能机制、两端情景及补调假设。按已知总数校准时需解释校准变量为何可能反映丢失机制 (Deville & Särndal, 1992; Groves, 2006)。"
        },
        {
          "vi": "Trong lần diễn tập tiếp theo, giữ số tin đạt đã đọc cố định. Mỗi vị trí chưa biết ở tầng này có thể làm tổng thay đổi một trăm tin, tương đương 0,1 điểm phần trăm. Hai mươi vị trí cho độ rộng hai điểm thay vì một. Chính việc ghi lại mã tin được chọn từ đầu cho phép người kiểm tra biết những vị trí nào còn bỏ ngỏ.",
          "en": "On the next run hold known positives fixed. Each unresolved slot moves the total by up to one hundred or 0.1 percentage points. Twenty slots yield two points instead of one. Original sampled IDs reveal which slots remain open.",
          "zh": "下轮保持已知阳性不变。每个未知位置最多改变一百条即0.1个百分点。二十条范围两点而非一点。原抽样编号能定位未决项。"
        }
      ],
      "leadAnswer": {
        "vi": "Giám đốc muốn biết mở tổng đài buổi tối có làm giảm khiếu nại hay không. Bảng hiệu chỉnh cho quý này chưa cho biết cùng những khách hàng ấy sẽ phản ánh thế nào nếu tổng đài không mở. Cần xác định chính sách, thời điểm áp dụng, nhóm so sánh và cách ghi nhận tin ở cả hai điều kiện.",
        "en": "Would evening service reduce complaints? The corrected quarter cannot show how the same customers would respond without it. Define policy, timing, comparison and recording in both conditions.",
        "zh": "晚间热线能否减少投诉？校正季表没有同一批客户未开通时的反应。要定政策、时间、比较组和两种情形记录方式。"
      }
    }
  ],
  "words": 3659
};

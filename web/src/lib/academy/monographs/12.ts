export default {
  abstract: {
    vi: "Một bản thảo tiếng Anh bị phần mềm gắn cờ có thể đặt người viết và người đánh giá trước những câu hỏi rất khác nhau. Điểm số đo đặc điểm nào của văn bản, cảnh báo thường sai trong hoàn cảnh nào và bằng chứng nào cho phép kết luận về quá trình viết? Bài viết đối chiếu nghiên cứu về sai số đối với người viết tiếng Anh như ngôn ngữ bổ sung, khả năng chuyển giữa các miền dữ liệu và giới hạn của những bộ thử có nhãn sẵn. Qua bảng số đếm mô phỏng, bài viết giải thích ảnh hưởng của tỷ lệ nền, ngưỡng quyết định và cách gộp cảnh báo theo đoạn. Một quy trình xem xét được đề xuất để bảo toàn tài liệu, kiểm tra nguồn, nghe giải thích của người viết và ghi nhận mức độ chưa chắc chắn. Trọng tâm là phân biệt đặc trưng của sản phẩm văn bản với hành vi cụ thể được phép hoặc bị giới hạn trong một nhiệm vụ học thuật.",
    en: "What does a flag on an English manuscript measure, when is it unreliable, and what evidence addresses writing history? We examine errors for additional-language writers, domain transfer and labelled benchmarks. Simulations explain prevalence, thresholds and passage aggregation. A review process preserves records, checks sources, hears the writer and documents uncertainty while distinguishing textual features from conduct under assignment rules.",
    zh: "英文稿件被标记时，分数测量什么、何时易错、哪些证据能说明写作过程？本文讨论非英语母语写作者的误差、跨领域迁移与已标注基准，用模拟数据解释基率、阈值和段落合并，提出保留记录、检查来源、听取解释并记录不确定性的程序，区分文本特征与任务规则下的行为。"
  },
  sections: [
    {
      id: "study-1",
      heading: {
        vi: "Trước khi đọc phần trăm, hãy tìm định nghĩa của điểm",
        en: "Define the score before interpreting a percentage",
        zh: "读百分数前先查分数定义"
      },
      paragraphs: [
        {
          vi: "Giả sử báo cáo minh họa ghi 60% bên cạnh một bài có một nghìn từ. Nếu công cụ chỉ phân tích năm trăm từ văn xuôi và định nghĩa điểm là tỷ lệ từ được đánh dấu trong phần đủ điều kiện, con số này tương ứng ba trăm từ. Nếu đơn vị là câu, ba câu dài trong năm câu có thể chiếm phần lớn hoặc phần nhỏ tổng số từ. Nếu điểm là giá trị phân loại cho toàn bài, không có căn cứ nhân nó với số từ để xác định ai viết bao nhiêu.",
          en: "A fictional 60% of 500 eligible words in a 1,000-word article is 300 words. Three of five sentences give no fixed word share. A document score cannot be multiplied by length to allocate authorship.",
          zh: "千词文章若仅五百词符合分析条件，其中六成即三百词。五句中三句无法确定字数比例。整篇分数不能乘篇幅分配作者贡献。"
        },
        {
          vi: "Một báo cáo khác có thể tô đậm những đoạn mà hệ thống xem là bất thường nhưng chỉ tính một điểm cho toàn bài. Khi ấy, ba đoạn được tô không nhất thiết là ba lần kiểm tra độc lập. Chúng có thể được tạo từ những cửa sổ văn bản chồng lên nhau hoặc cùng dựa vào một kết quả tổng. Hãy tìm thông tin về cách chia đoạn, phần bị bỏ qua và cách tổng hợp. Khi nhà cung cấp không mô tả, ghi rõ điều chưa biết thay vì tự chọn một cách giải thích.",
          en: "Highlights may share overlapping text or one document score. Check segmentation, exclusions and aggregation. Record undisclosed details as unknown.",
          zh: "高亮片段可能共享重叠文本或同一总分。核查切分、排除与聚合方式。未披露处标为未知。"
        },
        {
          vi: "Còn một khoảng cách giữa điểm phân loại và xác suất có ý nghĩa thực nghiệm. Nếu một hệ thống thực sự dự báo xác suất 0,8 cho nhiều văn bản tương tự, ta có thể kiểm tra trong nhóm nhận mức dự báo gần 0,8 có bao nhiêu bài mang nhãn mục tiêu theo chuẩn đối chiếu. Công trình về hiệu chuẩn trong học từ ít ví dụ minh họa tầm quan trọng của kiểm tra quan hệ giữa độ tin cậy và độ đúng. Phép kiểm với bộ dò cụ thể phải dùng dữ liệu của chính bộ dò đó (Zhang et al., 2024).",
          en: "For probability predictions near 0.8, compare empirical target frequency in that band. Few-shot calibration research motivates the question. Each detector needs its own validation (Zhang et al., 2024).",
          zh: "若预测概率在 0.8 附近，应查看相应区间内目标标签的实际频率。少样本校准研究提示这一问题，具体检测器需单独验证 (Zhang et al., 2024)。"
        },
        {
          vi: "Ngay cả khi điểm được hiệu chuẩn tốt cho một bộ thử gồm bài hoàn toàn do máy tạo và bài hoàn toàn do người viết, tình huống thật có thể nằm ngoài hai nhóm. Một nghiên cứu sinh viết lập luận bằng tiếng Việt, tự dịch sang tiếng Anh, dùng công cụ kiểm tra ngữ pháp rồi nhờ đồng nghiệp sửa thuật ngữ. Để đánh giá việc tuân thủ, người đọc cần biết từng thao tác và yêu cầu khai báo. Nhãn nhị phân trong bộ thử chưa mô tả chuỗi đóng góp này.",
          en: "A benchmark of wholly generated and wholly human texts omits mixed workflows such as drafting, self-translation, grammar checking and colleague editing. Assess actions and disclosure duties separately.",
          zh: "纯机器与纯人工二分基准未涵盖起草、自译、语法检查及同事校订等混合流程。合规判断须逐项看行为与披露要求。"
        }
      ],
      leadAnswer: {
        vi: "Một con số kèm dấu phần trăm có thể chỉ phần văn bản được đánh dấu, mức điểm do thuật toán biến đổi hoặc một ước lượng xác suất có điều kiện. Phải đọc tài liệu của đúng công cụ và phiên bản để biết mẫu số là gì.",
        en: "A percentage may describe marked text, a transformed score or a conditional probability estimate. Check the exact tool and version for the denominator.",
        zh: "百分数可能表示标记文本比例、转换分数或条件概率估计。须查具体工具与版本的分母定义。"
      }
    },
    {
      id: "study-2",
      heading: {
        vi: "Bộ thử nào gần với bài đang được xem xét?",
        en: "Which benchmark resembles the submission?",
        zh: "哪个基准接近待审稿件？"
      },
      paragraphs: [
        {
          vi: "Liang và cộng sự khảo sát các bài luận TOEFL cùng bài viết của học sinh lớp tám tại Hoa Kỳ và ghi nhận vấn đề báo nhầm đáng chú ý đối với nhóm bài TOEFL. Kết quả đặt ra câu hỏi về công bằng khi áp dụng công cụ cho người viết có nền tảng ngôn ngữ khác nhau. Hai tập văn bản cũng khác nhau về bối cảnh học tập và nhiệm vụ viết. Không nên quy toàn bộ chênh lệch cho một thuộc tính cá nhân hoặc áp tỷ lệ của bài luận cho luận văn chuyên ngành (Liang et al., 2023).",
          en: "Liang and colleagues report substantial false alarms on TOEFL essays in a comparison including US eighth-grade writing. Educational context and tasks also differ. Avoid single-cause attribution or extrapolation to theses (Liang et al., 2023).",
          zh: "Liang 等比较托福作文与美国八年级写作，发现托福组误报值得关注。教育环境与任务也不同，不宜单因归因或直接推到学位论文 (Liang et al., 2023)。"
        },
        {
          vi: "Một thiết kế kiểm tra ở cơ sở đào tạo có thể bắt đầu từ các bài cùng môn học, cùng đề và cùng giới hạn dung lượng. Trong phạm vi được phép sử dụng, chọn những bản có thông tin đáng tin cậy về quá trình soạn. Sau đó mô tả các nhóm theo dữ liệu người viết tự cung cấp nếu có căn cứ thu thập. Đoán ngôn ngữ đầu tiên từ họ tên sẽ đưa thêm một nguồn sai số ngay vào phép đánh giá công bằng và có thể làm lộ thông tin không cần thiết (Information Commissioner’s Office, n.d.-a; Miao & Holmes, 2023).",
          en: "Use comparable course, prompt and length with authorised provenance. Rely on appropriately collected self-reports. Guessing language from names adds error and unnecessary exposure (Information Commissioner’s Office, n.d.-a; Miao & Holmes, 2023).",
          zh: "选同课程、同题、相似篇幅并获准核查过程的文本。使用合规自报资料，凭姓名推断语言会引入误差和隐私风险 (Information Commissioner’s Office, n.d.-a; Miao & Holmes, 2023)。"
        },
        {
          vi: "Nghiên cứu của Weber-Wulff và cộng sự so sánh nhiều công cụ và lưu ý cả tình trạng bỏ sót văn bản do máy tạo. Một bộ dò rất ít khi gắn cờ có thể có ít cảnh báo nhầm chỉ vì nó cũng bỏ qua phần lớn trường hợp mục tiêu. Để đánh giá hai loại hậu quả, hãy yêu cầu số đếm của cả hai nhóm gốc và số gắn cờ trong mỗi nhóm. Một tỷ lệ đúng chung dễ bị chi phối bởi loại văn bản xuất hiện nhiều nhất (Weber-Wulff et al., 2023).",
          en: "Weber-Wulff and colleagues also identify missed generated texts. Few alarms may accompany many misses. Obtain both class sizes and flagged counts since overall accuracy can reflect the majority (Weber-Wulff et al., 2023).",
          zh: "Weber-Wulff 等也发现漏检。少误报可能伴随大量遗漏。须取得两组总数及各自标记数，总准确率易受多数类支配 (Weber-Wulff et al., 2023)。"
        },
        {
          vi: "Bộ dữ liệu M4 mở rộng so sánh qua nhiều mô hình tạo, lĩnh vực và ngôn ngữ. RAID khảo sát độ bền của nhiều bộ dò khi điều kiện tạo văn bản thay đổi. Đặt hai nghiên cứu cạnh nhau cho thấy một báo cáo đánh giá có ích cần ghi cả phiên bản công cụ và đặc điểm nguồn văn bản. Một lần kiểm tra ở môn viết luận năm trước chưa đủ để xác định sai số của công cụ đã cập nhật trên phần phương pháp của một bài nghiên cứu năm nay (Dugan et al., 2024; Wang et al., 2024).",
          en: "M4 varies generators, domains and languages. RAID tests robustness under changing generation conditions. Record tool versions and text sources. Last year’s essay validation cannot settle current methods-section performance (Dugan et al., 2024; Wang et al., 2024).",
          zh: "M4 覆盖多生成模型、领域和语言，RAID 测试条件变化下的稳健性。记录版本和文本来源，去年的作文评估不足以确定今年方法段的误差 (Dugan et al., 2024; Wang et al., 2024)。"
        },
        {
          vi: "Có nghiên cứu kiểm tra trên các tóm tắt khoa học đã có từ nhiều năm, cũng có nghiên cứu báo cáo độ nhạy và độ đặc hiệu của một công cụ cụ thể kèm khoảng tin cậy. Khi đặt hai kết quả cạnh nhau, trước hết xác định một bên có đủ cả hai loại nhãn hay chỉ có văn bản đã biết nguồn gốc người viết. Tập chỉ gồm văn bản người viết giúp đánh giá cảnh báo nhầm nhưng không cung cấp mẫu số để tính tỷ lệ phát hiện bài do máy tạo (Habibzadeh, 2023; Rashidi et al., 2023).",
          en: "Historical abstract checks and tool-specific sensitivity and specificity studies may use different classes. Human-only sets estimate false alarms but cannot estimate detection sensitivity (Habibzadeh, 2023; Rashidi et al., 2023).",
          zh: "历史摘要测试与特定工具灵敏度、特异度研究的类别构成可能不同。纯人工集可估误报，无法估检出灵敏度 (Habibzadeh, 2023; Rashidi et al., 2023)。"
        }
      ],
      leadAnswer: {
        vi: "Khi đọc một nghiên cứu về bộ dò, ghi lại ai viết văn bản, bằng ngôn ngữ nào, thuộc thể loại gì, nhãn được xác nhận ra sao và tác giả nghiên cứu đặt ngưỡng ở đâu. Thiếu một trong những thông tin này có thể làm sai cách so sánh.",
        en: "Record writers, language, genre, label provenance and threshold. Missing context can distort comparisons.",
        zh: "记录写作者、语言、体裁、标签来源及阈值，避免脱离背景比较。"
      }
    },
    {
      id: "study-3",
      heading: {
        vi: "Dựng lại bảng số đếm từ một nghìn bản thảo",
        en: "Reconstructing a table of one thousand manuscripts",
        zh: "重建一千篇稿件的计数表"
      },
      paragraphs: [
        {
          vi: "Giả sử trong một nghìn bài có năm mươi bài thuộc loại máy tạo theo định nghĩa hẹp của phép thử. Độ nhạy 80% có nghĩa bốn mươi trong số năm mươi bài này bị đánh dấu, mười bài còn lại đi qua. Trong chín trăm năm mươi bài do người viết, tỷ lệ báo nhầm 4% tạo ra ba mươi tám cảnh báo. Chín trăm mười hai bài còn lại được xếp đúng. Cộng cả bốn ô cho một nghìn là phép kiểm tra đơn giản để phát hiện mẫu số bị dùng hai lần.",
          en: "With 50 generated items and 80% sensitivity, 40 are flagged and 10 missed. Of 950 human items, 4% means 38 false alarms and 912 correct negatives. The four cells sum to 1,000.",
          zh: "五十篇机器文本在八成灵敏度下检出四十、漏十。九百五十篇人工文本误报百分之四，即三十八，正确阴性九百一十二。四格合计一千。"
        },
        {
          vi: "Nếu chỉ nhìn vào bảy mươi tám bài bị gắn cờ, phần thuộc nhóm máy tạo là bốn mươi chia bảy mươi tám, xấp xỉ 51,3%. Trong chín trăm hai mươi hai bài còn lại, mười bài thuộc nhóm máy tạo, xấp xỉ 1,1%. Phép tính dùng cùng nguyên lý xác suất có điều kiện thường gặp khi phân biệt độ nhạy và giá trị dự báo của phép thử. Việc mượn cách tính từ tài liệu phương pháp chỉ nhằm làm rõ mẫu số trong ví dụ phân loại văn bản (Akobeng, 2007).",
          en: "Of 78 flagged, 40/78 or 51.3% are generated. Of 922 unflagged, 10/922 or 1.1% are generated. We borrow conditional probability arithmetic from predictive-value methodology (Akobeng, 2007).",
          zh: "七十八篇标记中四十篇为机器文本，约百分之五十一点三。九百二十二篇未标中十篇为机器文本，约百分之一点一。这里借用预测值的条件概率计算 (Akobeng, 2007)。"
        },
        {
          vi: "Hãy giữ nguyên hai tỷ lệ sai số nhưng đổi sang một tập có mười bài do máy tạo trong một nghìn. Số cảnh báo đúng dự kiến là tám, số cảnh báo nhầm dự kiến là 39,6. Con số thập phân mô tả trung bình kỳ vọng qua nhiều tập tương tự. Tỷ lệ dự báo dương tính theo các xác suất giả định khi ấy chỉ khoảng 16,8%. Với một hiện tượng hiếm, ngay cả một tỷ lệ báo nhầm tưởng như nhỏ cũng có thể tạo khối lượng xem xét lớn hơn số trường hợp mục tiêu.",
          en: "At 10 generated per 1,000, expected true and false flags are 8 and 39.6. Fractional counts are expectations. Positive predictive value falls to about 16.8%.",
          zh: "每千篇十篇机器文本，预期真阳性八、假阳性三十九点六。小数表示期望。阳性预测值降至约百分之十六点八。"
        },
        {
          vi: "Có thể đặt câu hỏi ngược để lên kế hoạch. Với độ nhạy 80% và tỷ lệ báo nhầm 4%, ở tỷ lệ nền nào số cảnh báo đúng kỳ vọng ngang số cảnh báo sai? Gọi tỷ lệ nền là p. Giải phương trình 0,8 nhân p bằng 0,04 nhân phần còn lại là một trừ p, ta được p bằng một phần hai mươi mốt, xấp xỉ 4,76%. Ngưỡng này mô tả điểm cân bằng số lượng trong mô hình giả định. Nó chưa tính hậu quả của một cáo buộc sai.",
          en: "Equating 0.8p and 0.04(1 − p) gives p = 1/21 or 4.76% for equal expected true and false alerts. This balance ignores the consequences of false accusations.",
          zh: "令 0.8p 等于 0.04(1 − p)，得 p 为二十一分之一，约百分之四点七六。这仅平衡预期数量，未计错误指控的后果。"
        },
        {
          vi: "Không thể ước lượng tỷ lệ nền của toàn trường chỉ từ những bài đã được chuyển đến hội đồng vì có dấu hiệu đáng ngờ. Quá trình chuyển hồ sơ có thể dựa một phần vào chính điểm bộ dò. Nếu muốn đánh giá công cụ, cần một tập được lấy theo thiết kế riêng, có cách xác lập nhãn độc lập và bao gồm cả các bài không bị gắn cờ. Có thể tham khảo cách STARD yêu cầu mô tả lựa chọn mẫu và chuẩn đối chiếu khi thiết kế báo cáo kiểm định (Bossuyt et al., 2015).",
          en: "Referred cases may be selected by the score itself. Use separately sampled material, independent labels and unflagged items. Adapt STARD’s attention to sampling and reference standards (Bossuyt et al., 2015).",
          zh: "移交案件可能由分数本身筛选。应另行抽样、独立定标并包含未标记项。可借鉴 STARD 对抽样与参照标准的关注 (Bossuyt et al., 2015)。"
        }
      ],
      leadAnswer: {
        vi: "Bắt đầu từ một nhóm văn bản giả định đã biết nguồn gốc rồi đếm cảnh báo đúng và sai trong từng hàng. Sau đó đọc theo cột cảnh báo để trả lời câu hỏi của người đang cầm một báo cáo dương tính.",
        en: "Count detections and errors within known classes, then read the flagged column for questions about a positive result.",
        zh: "先按已知类别逐行计算检出与错误，再按标记列回答阳性结果的问题。"
      }
    },
    {
      id: "study-4",
      heading: {
        vi: "Một bài có nhiều đoạn bị kiểm tra",
        en: "When a document has many tested passages",
        zh: "一篇文章检验多段时"
      },
      paragraphs: [
        {
          vi: "Giả sử một công cụ giả định báo nhầm 4% trên mỗi đoạn do người viết và mười đoạn được kiểm tra độc lập. Xác suất cả mười đều không bị báo nhầm là 0,96 lũy thừa mười, xấp xỉ 66,5%. Phần bù cho xác suất có ít nhất một cảnh báo nhầm là khoảng 33,5%. Đây là một bài tập thay đổi đơn vị phân tích. Tỷ lệ 4% trong phần trước được giả định cho toàn bài nên không thể đồng thời dùng làm bằng chứng thực nghiệm cho phép tính theo đoạn này.",
          en: "Under a separate hypothetical 4% passage false alarm rate and independence, ten clean passages have probability 0.96 to the tenth power, about 66.5%. Any false flag is about 33.5%. The earlier document rate supplies no passage evidence.",
          zh: "另设段落误报率百分之四且相互独立。十段均无误报概率为 0.96 的十次方，约百分之六十六点五。至少一次约百分之三十三点五。前述整篇假设不能用作段落证据。"
        },
        {
          vi: "Nếu cả mười đoạn luôn bị đánh dấu cùng nhau vì chia sẻ một đặc điểm chung, xác suất có ít nhất một cảnh báo chỉ còn 4% theo giả định từng đoạn như trên. Ở cực khác, nếu không bao giờ có hai đoạn cùng bị đánh dấu trong một bài, xác suất có một đoạn bị đánh dấu bằng tổng mười xác suất, tức 40%. Hai tình huống biên cho thấy lý do cần đo trực tiếp quy tắc gộp trên tập bài hoàn chỉnh thay vì tự giả định độc lập.",
          en: "Perfectly coincident flags give 4% per document. Mutually exclusive flags give 40%. Validate the actual aggregation rule on complete documents.",
          zh: "若十段总同时被标记，全篇为百分之四。若各事件互斥则为四成。应在完整文章上验证实际聚合规则。"
        },
        {
          vi: "Khi hai bộ dò cùng gắn cờ, có người muốn nhân hai tỷ lệ báo nhầm để tính khả năng cùng sai. Phép nhân ấy đòi hỏi tính độc lập có điều kiện trong nhóm văn bản do người viết. Nếu cả hai phản ứng với cùng đặc điểm thể loại, cảnh báo có thể xuất hiện cùng nhau thường xuyên hơn dự tính. Hãy lập bảng chéo hai công cụ riêng trong nhóm đã biết nguồn gốc và đếm số lần cả hai cùng sai trước khi đề xuất dùng công cụ thứ hai để xác nhận.",
          en: "Multiplying false alarm rates assumes conditional independence among human texts. Shared genre signals can correlate errors. Count joint failures on known material before using a second detector as confirmation.",
          zh: "误报率相乘要求在人工文本中条件独立。共同体裁特征会使错误相关。先对已知来源文本统计共同错误。"
        },
        {
          vi: "Một hệ số đồng thuận như kappa có thể mô tả mức hai công cụ đưa ra cùng nhãn sau khi hiệu chỉnh theo phân bố biên. Phương pháp đo độ tin cậy giữa người chấm cũng nhắc người nghiên cứu xác định loại thang đo và đơn vị được chấm. Nhưng nếu mục tiêu là xem hai công cụ có cùng thiên lệch với một nhóm ngôn ngữ hay không, bảng cần thêm nhãn nguồn gốc và phân nhóm phù hợp. Đồng thuận cao vẫn có thể xuất hiện khi cả hai cùng sai (Cohen, 1960; Feinstein & Cicchetti, 1990; Hallgren, 2012).",
          en: "Kappa describes agreement adjusted for marginals. Specify scale and unit. Shared language-group bias requires provenance and subgroup evidence, since tools can agree in error (Cohen, 1960; Feinstein & Cicchetti, 1990; Hallgren, 2012).",
          zh: "κ 按边际分布校正一致度。须说明量尺和单位。判断共同语言偏差需来源与分组证据，因为两者可能一致出错 (Cohen, 1960; Feinstein & Cicchetti, 1990; Hallgren, 2012)。"
        }
      ],
      leadAnswer: {
        vi: "Sai số tính trên đoạn không tự chuyển thành sai số tính trên bài. Khi quy tắc là chỉ cần một đoạn bị gắn cờ thì cả bài phải xem xét, độ dài và quan hệ giữa các đoạn đều ảnh hưởng đến kết quả.",
        en: "Passage errors do not directly determine document errors. An any-flag rule depends on length and dependence.",
        zh: "段落误差不能直接当作整篇误差。任一段标记即复核全篇的规则受篇幅和相关性影响。"
      }
    },
    {
      id: "study-5",
      heading: {
        vi: "Từ cảnh báo đến một cuộc trao đổi công bằng",
        en: "From a flag to a fair conversation",
        zh: "从标记到公平沟通"
      },
      paragraphs: [
        {
          vi: "Giả sử một học phần cho phép kiểm tra ngữ pháp nhưng yêu cầu khai báo khi dùng công cụ tạo lập luận. Đoạn bị đánh dấu là phần giải thích tại sao chọn mẫu thuận tiện. Câu hỏi cần làm rõ là ai đã lựa chọn cách lấy mẫu, căn cứ nào khiến nhóm chấp nhận giới hạn ấy và đoạn giải thích được hình thành ra sao. Một báo cáo chỉ cho thấy ngôn ngữ trong đoạn có đặc điểm giống một lớp văn bản chưa trả lời được các câu hỏi về trình tự công việc.",
          en: "If grammar help is allowed but generated arguments require disclosure, examine who chose convenience sampling, why and how its justification developed. Textual similarity leaves these process questions open.",
          zh: "若允许语法辅助而生成论证须披露，应查谁选择便利抽样、原因及说明形成过程。文本相似性无法回答这些过程问题。"
        },
        {
          vi: "Trong xuất bản, hướng dẫn của Wiley phân biệt một số thao tác biên tập cơ bản với những cách dùng cần khai báo. ICMJE cũng phân biệt cách ghi nhận hỗ trợ viết với việc mô tả công cụ dùng cho phân tích. Hãy dùng những ví dụ này để nhận ra vì sao tên phần mềm chưa đủ mô tả hành động. Với một bài tập trên lớp, văn bản cần đọc trước tiên vẫn là yêu cầu của học phần và quy định của cơ sở áp dụng tại thời điểm giao bài (International Committee of Medical Journal Editors, n.d.-a; Wiley, n.d.).",
          en: "Wiley distinguishes basic edits from uses requiring disclosure. ICMJE differentiates writing assistance and analytical methods. Classroom review starts with the applicable course and institutional rules at assignment time (International Committee of Medical Journal Editors, n.d.-a; Wiley, n.d.).",
          zh: "Wiley 区分基础编辑和须披露的使用，ICMJE 区分写作辅助和分析方法。课程作业应先看布置时适用的课程和学校规定 (International Committee of Medical Journal Editors, n.d.-a; Wiley, n.d.)。"
        },
        {
          vi: "Một lời mời trao đổi có thể nêu rõ đoạn cần làm sáng tỏ, cách hệ thống mô tả điểm và việc chưa có kết luận. Đề nghị người viết chọn những tài liệu họ đã có như ghi chú đọc, bản phác thảo, lịch sử sửa hay phản hồi của giảng viên. Có người viết trên giấy rồi nhập toàn bộ một lần. Có người dùng phần mềm không lưu phiên bản. Việc thiếu một loại nhật ký cụ thể có nhiều nguyên nhân và cần được xem trong bối cảnh quy trình làm việc thực tế.",
          en: "Identify the passage and score definition and state that the matter remains open. Invite existing notes, drafts or feedback. Paper drafting and version-free tools can explain missing logs.",
          zh: "说明段落、分数含义和未下结论状态。邀请提供已有笔记、草稿或反馈。纸笔起草和无版本工具都可能造成记录缺失。"
        },
        {
          vi: "Khi xem các bản sửa, chọn một mệnh đề có ý nghĩa đối với kết luận. Chẳng hạn bản đầu ghi “khách hàng hài lòng hơn”, bản sau ghi “những người trả lời khảo sát báo cáo mức hài lòng cao hơn”. Hỏi điều gì khiến người viết thu hẹp phạm vi. Nếu họ dẫn lại phản hồi về sai lệch chọn mẫu và chỉ ra bảng có liên quan, nhóm có một chuỗi bằng chứng về quyết định đó. Chuỗi này có giá trị trong phạm vi mệnh đề đang xét, chưa giải thích mọi đoạn khác của bài.",
          en: "Trace one substantive revision, such as narrowing “customers” to “survey respondents”. Feedback on selection and a relevant table can support that particular decision without explaining the whole paper.",
          zh: "追踪一处关键修订，例如把“顾客”收窄为“问卷回答者”。抽样反馈和相关表格可支持这一决定，不能说明全文。"
        },
        {
          vi: "Trong cuộc trao đổi, tách khả năng trình bày miệng tức thời bằng tiếng Anh khỏi khả năng giải thích một lựa chọn nghiên cứu. Có thể cho người viết thời gian đọc lại nguồn hoặc trả lời bằng văn bản nếu thủ tục cho phép. Dùng cùng nhóm câu hỏi cốt lõi cho những trường hợp tương tự và lưu cả cách giải thích cạnh tranh. Nghiên cứu về biến thiên giữa người gán nhãn nhắc rằng người đánh giá có thể hiểu khác nhau cùng một dấu hiệu, đặc biệt với nhiệm vụ chủ quan (Mostafazadeh Davani et al., 2022; Plank, 2022).",
          en: "Distinguish spontaneous spoken English from research reasoning. Allow source review or writing where permitted, use consistent questions and record competing interpretations. Subjective judgements can differ (Mostafazadeh Davani et al., 2022; Plank, 2022).",
          zh: "区分即席英语口语与研究推理。程序允许时给查阅或书面回应机会，统一核心问题并保留不同解释。主观判断可能不同 (Mostafazadeh Davani et al., 2022; Plank, 2022)。"
        },
        {
          vi: "Nếu phát hiện một trích dẫn không tồn tại, kiểm tra riêng hiện tượng ấy. Tìm tên bài, tác giả, năm, định danh và đoạn mà tài liệu được cho là hỗ trợ. Nghiên cứu về tài liệu bịa trong câu trả lời của mô hình cho thấy rủi ro này có thật trong các điều kiện đã khảo sát. Một lỗi thư mục cũng có thể đến từ nhập sai dữ liệu hoặc ghép nhầm hai nguồn. Ghi điều xác minh được về tài liệu trước khi suy luận về công cụ đã tạo lỗi (Rashkin et al., 2023; Walters & Wilder, 2023).",
          en: "Verify missing references by title, author, year, identifier and supported claim. Model fabrication is documented, yet input mistakes and merged records also occur. Establish the error before attributing its origin (Rashkin et al., 2023; Walters & Wilder, 2023).",
          zh: "按题名、作者、年份、标识及支持论点核查引文。模型可能虚构，人工录错或合并记录也可能发生。先确认错误再判断来源 (Rashkin et al., 2023; Walters & Wilder, 2023)。"
        }
      ],
      leadAnswer: {
        vi: "Trước khi liên hệ người viết, hãy xác định điều khoản đang được xem xét, hành động cần làm rõ và tài liệu liên quan trực tiếp. Giữ riêng điểm của phần mềm, nhận định ban đầu của người đọc và bằng chứng về quá trình làm bài.",
        en: "Identify the applicable rule, disputed action and relevant material before contact. Separate scores, impressions and process evidence.",
        zh: "联系前明确适用规则、待查行为及相关资料。分开软件分数、初步印象与过程证据。"
      }
    },
    {
      id: "study-6",
      heading: {
        vi: "Lưu hồ sơ, giới hạn truy cập và sửa quyết định",
        en: "Records, access and reconsideration",
        zh: "记录、访问和复核"
      },
      paragraphs: [
        {
          vi: "Một bản thảo có thể chứa lời kể của người tham gia, nhận xét chưa công bố hoặc thông tin của bạn cùng nhóm. Trước khi gửi sang dịch vụ bên ngoài để kiểm tra lần nữa, xem quyền chia sẻ từng loại nội dung. Quy định bảo mật của APA đối với người phản biện minh họa rằng quyền đọc một bản thảo trong một vai trò chưa chắc bao gồm quyền chuyển tài liệu cho một bên khác. Ưu tiên xử lý trong hệ thống được đơn vị cho phép (American Psychological Association, n.d.; International Committee of Medical Journal Editors, n.d.-b).",
          en: "Drafts may contain participant accounts and confidential comments. APA’s reviewer rules illustrate how permission to read differs from permission to transfer. Use authorised systems (American Psychological Association, n.d.; International Committee of Medical Journal Editors, n.d.-b).",
          zh: "稿件可能包含参与者叙述和保密意见。APA 审稿规则说明阅读权限与转交权限有别。优先使用获准系统 (American Psychological Association, n.d.; International Committee of Medical Journal Editors, n.d.-b)。"
        },
        {
          vi: "Khi người viết cung cấp lịch sử chỉnh sửa, đề nghị họ giới hạn ở tệp và khoảng thời gian có liên quan. Một ảnh chụp toàn màn hình có thể để lộ thư cá nhân, tên những người khác hoặc tài liệu nghiên cứu chưa công bố. Xác định ai cần xem bản gốc và ai chỉ cần nhận bản tóm tắt đã lược thông tin. Ghi ngày xem xét lại nhu cầu lưu trữ, kể cả các bản sao tạo trong lúc trao đổi và thời gian cần thiết cho việc đề nghị xem xét lại (Information Commissioner’s Office, n.d.-b; UK Data Service, n.d.).",
          en: "Limit histories to relevant files and periods. Screenshots can expose private correspondence. Define original versus summary access and retention review dates, including copies and appeals (Information Commissioner’s Office, n.d.-b; UK Data Service, n.d.).",
          zh: "把历史限定到相关文件和时段。截图可能泄露私人通信。明确原件与摘要的访问权限及含副本和申诉期的保存复查时间 (Information Commissioner’s Office, n.d.-b; UK Data Service, n.d.)。"
        },
        {
          vi: "Một biên bản minh họa có thể ghi ba kết quả khác nhau. Công cụ đánh dấu đoạn phương pháp theo ngưỡng cài đặt. Bản nháp và nhận xét của người hướng dẫn cho thấy tác giả đã thay đổi cách mô tả mẫu trước khi nộp. Một trích dẫn có sai năm và cần sửa. Nếu chưa có bằng chứng về hành vi bị hạn chế, cả ba phát hiện trên vẫn có thể cùng đúng. Ghi riêng việc sửa năm để lỗi có thật được xử lý mà không làm tăng trọng lượng của một suy đoán khác.",
          en: "A flag, documented sampling revision and incorrect citation year can coexist without evidence of prohibited conduct. Correct the year separately.",
          zh: "标记、可追溯的抽样修订和引文年份错误可以并存，却未证明违规。年份问题单独更正。"
        },
        {
          vi: "Nếu người viết xác nhận có dùng AI, hãy mô tả đúng nhiệm vụ, phần đầu ra đã giữ, cách kiểm tra và phạm vi khai báo. Các mục báo cáo sử dụng AI trong nghiên cứu và cách mô tả đóng góp của thành viên giúp đặt câu hỏi có cấu trúc về ai đã làm gì. Sau đó đối chiếu từng hành động với điều khoản đã xác định ở đầu quy trình. Việc tự nguyện mô tả một bước hỗ trợ được phép không thể tự động được xem như thừa nhận một hành vi khác (EQUATOR Network, n.d.; NISO, n.d.).",
          en: "Record task, retained output, verification and disclosure. AI reporting and contribution frameworks help identify roles. Match each action to the applicable rule without treating permitted assistance as admission of another act (EQUATOR Network, n.d.; NISO, n.d.).",
          zh: "记录任务、保留输出、核验与披露。借助 AI 报告和贡献框架厘清角色，逐项对照规则，不把允许的辅助视为承认其他行为 (EQUATOR Network, n.d.; NISO, n.d.)。"
        },
        {
          vi: "Cuối cùng, nếu một quyết định dựa vào cách hiểu sai điểm số, cần ghi nhận phần diễn giải sai và những người đã nhận kết luận trước đó theo phạm vi được phép. Chẳng hạn, khi phát hiện tỷ lệ 60% chỉ áp dụng cho phần đủ điều kiện, sửa cả mô tả trong hồ sơ lẫn nhận định dựa trên mô tả ấy. Việc thông báo kết quả xem xét lại cho người viết cần nói rõ điều gì đã được xác nhận, điều gì đã được sửa và nội dung nào chưa thể kết luận.",
          en: "If 60% covered eligible text only, correct both the record and dependent judgements. Follow authorised notification procedures and distinguish confirmed, corrected and unresolved findings.",
          zh: "若六成只指适用文本，应修正记录及相关判断。按授权程序通知，区分确认、更正和未决事项。"
        }
      ],
      leadAnswer: {
        vi: "Hồ sơ nên cho phép một người có thẩm quyền khác dựng lại những gì đã được xem xét và hiểu vì sao đi đến kết luận. Chỉ giữ thông tin phục vụ mục đích ấy trong thời gian phù hợp với thủ tục đang áp dụng.",
        en: "Keep enough for authorised reconsideration, limited to relevant information and applicable retention periods.",
        zh: "仅保留授权复核所需资料，并遵守适用保留期限。"
      }
    }
  ],
  words: 3614
};

export default {
  abstract: {
    vi: "Một chương trình có thể chạy đến cuối, tạo bảng đẹp và lặp lại cùng một kết quả sai sau mỗi lần thực thi. Bài viết đề xuất cách kiểm tra mã phân tích do AI hỗ trợ bằng việc xác định trước đại lượng cần ước lượng, tạo dữ liệu nhỏ tính được bằng tay và theo dõi từng thay đổi của mẫu. Tình huống mô phỏng xoay quanh một chương trình hỗ trợ doanh nghiệp được triển khai ở các thời điểm khác nhau. Bài viết lần lượt kiểm tra giá trị thiếu, khóa nối bảng, cách tính trung bình, mốc thời gian và nhóm so sánh trong nghiên cứu sự kiện. Các phép thử dùng chung cho R, Python và Stata được diễn đạt bằng đầu vào và kết quả kỳ vọng để người đọc có thể triển khai trong môi trường của mình. Phần cuối phân biệt khả năng chạy lại, độ bền trước lựa chọn phân tích và căn cứ để diễn giải một hệ số theo nghĩa nhân quả.",
    en: "A program can reproduce the same wrong table. Using a fictional staggered business support scheme, we specify estimands and hand-checkable examples for missingness, joins, means, event timing and comparisons. Language-independent expectations can be implemented in R, Python or Stata. We distinguish rerunning code, robustness to analytical choices and causal interpretation.",
    zh: "程序可能反复生成同一张错误表。本文以分期实施的企业扶持计划为例，用手算样本检查缺失、连接、均值、事件时间和对照组。预期结果可在 R、Python 或 Stata 中实现，并区分重跑、分析稳健性和因果解释。"
  },
  sections: [
    {
      id: "study-1",
      heading: {
        vi: "Viết câu hỏi thành một phép tính trước khi viết lệnh",
        en: "Write the calculation before the command",
        zh: "先写计算再写命令"
      },
      paragraphs: [
        {
          vi: "Giả sử nhóm muốn biết doanh thu bình quân mỗi tháng của doanh nghiệp trong năm đầu được hỗ trợ. Doanh nghiệp A báo cáo hai tháng với doanh thu mười và hai mươi triệu đồng. Doanh nghiệp B chỉ báo cáo một tháng với doanh thu sáu mươi triệu đồng. Lấy tổng chín mươi chia cho ba cho kết quả ba mươi triệu đồng trên mỗi tháng có báo cáo của một doanh nghiệp. Nếu tính riêng trung bình của A và B rồi lấy trung bình hai con số ấy, kết quả là ba mươi bảy triệu rưỡi.",
          en: "A reports 10 and 20 million đồng, B reports 60 once. Mean observed firm-month revenue is 90/3 = 30 million. Averaging firm means of 15 and 60 gives 37.5 million.",
          zh: "甲报一千万与两千万越南盾，乙报一次六千万。按企业月平均为三千万，按两家企业均值再平均为三千七百五十万。"
        },
        {
          vi: "Phép tính đầu cho A trọng số hai phần ba vì A có hai kỳ báo cáo. Phép tính sau cho A và B trọng số bằng nhau, nhưng thông tin về B vẫn chỉ đến từ một tháng. Nếu tháng ấy trùng mùa bán hàng cao điểm, cả hai phép tính đều chưa đủ để mô tả trọn năm. Nhật ký kiểm tra cần nêu rõ tại sao nhóm chọn trọng số theo doanh nghiệp hay theo kỳ quan sát và tiêu chí nào khiến một doanh nghiệp được đưa vào bảng.",
          en: "The first weights A by two thirds. The second weights firms equally but B may only report peak season. Neither automatically describes a year. Document weighting and eligibility.",
          zh: "首种算法给甲三分之二权重，第二种企业等权，但乙可能只报旺季。两者都未必代表全年，应说明权重与入选规则。"
        },
        {
          vi: "Một đề bài gửi AI có thể yêu cầu trả về cả hai cột và đặt tên theo mẫu số. Cột thứ nhất mang nghĩa doanh thu trên một tháng quan sát, cột thứ hai mang nghĩa trung bình của các mức bình quân doanh nghiệp. Sau đó yêu cầu xuất số doanh nghiệp, số kỳ hợp lệ và phân bố số kỳ của từng doanh nghiệp. Nếu chỉ đưa cho công cụ câu “tính doanh thu trung bình”, mã hoàn toàn hợp lệ vẫn có thể thực hiện lựa chọn trọng số mà người nghiên cứu chưa cân nhắc.",
          en: "Ask for both columns named by denominator plus firm counts, valid periods and coverage per firm. A vague request for average revenue leaves weighting to the generated code.",
          zh: "要求按分母命名两列，并输出企业数、有效期数和各企业覆盖情况。笼统要求平均收入会让代码代替研究者选择权重。"
        },
        {
          vi: "Một nghiên cứu trường hợp về khả năng viết mã kinh tế lượng của ChatGPT trong kinh tế y tế ghi nhận tiềm năng hỗ trợ đồng thời nhấn mạnh vai trò diễn giải và xác minh của người sử dụng. Khi áp dụng vào dữ liệu doanh nghiệp, hãy chuyển kết quả đó thành câu hỏi kiểm tra cụ thể. Mã sinh ra có tạo đúng bảng trung gian mà phép tính tay yêu cầu hay chỉ trả về một hệ số có tên biến quen thuộc? (Winberg et al., 2026).",
          en: "A health economics coding study reports promise alongside the need for human validation. Check whether the generated workflow produces the required intermediate table, beyond a familiar coefficient label (Winberg et al., 2026).",
          zh: "卫生经济学编程研究显示辅助潜力并强调人工验证。应检查流程是否生成手算需要的中间表 (Winberg et al., 2026)。"
        },
        {
          vi: "Có thể giao đặc tả cho một đồng nghiệp đọc mà chưa cho xem mã. Nếu người này tính ra một con số khác, hãy xác định câu nào trong đặc tả cho phép hai cách hiểu. Các khuyến nghị về nghiên cứu có nhiều nhà phân tích cho thấy lợi ích của việc làm rõ các lựa chọn khi nhiều người tiếp cận cùng dữ liệu. Ở bước kiểm tra nhỏ này, mục tiêu là phát hiện chỗ mơ hồ trước khi nó lan sang hàng chục bảng kết quả (Aczel et al., 2021).",
          en: "Ask a colleague to calculate from the specification without seeing code. Differences reveal ambiguity. This adapts multi-analyst reasoning to early checks (Aczel et al., 2021).",
          zh: "让同事只看说明手算。不同答案可暴露歧义，这是把多分析者思路用于早期核查 (Aczel et al., 2021)。"
        }
      ],
      leadAnswer: {
        vi: "Một đặc tả phân tích nên chỉ ra đơn vị quan sát, thời điểm đủ điều kiện, mẫu số, đơn vị đo và cách xử lý trường hợp chưa biết. Hãy thử dùng đặc tả đó để tính một dòng kết quả mà chưa cần mở phần mềm.",
        en: "Specify observation unit, eligibility time, denominator, measurement units and treatment of unknowns. Compute one result before opening software.",
        zh: "明确观察单位、入选时间、分母、计量单位和未知值处理，先手算一行结果。"
      }
    },
    {
      id: "study-2",
      heading: {
        vi: "Giá trị thiếu đi qua từng bước như thế nào?",
        en: "Tracing missing values through the pipeline",
        zh: "沿流程追踪缺失值"
      },
      paragraphs: [
        {
          vi: "Xét một doanh nghiệp bắt đầu tham gia từ tháng ba. Tháng một và tháng hai không thuộc cửa sổ sau tham gia. Tháng ba có xác nhận đóng cửa sửa chữa và doanh thu bằng không. Tháng tư chưa gửi báo cáo. Tháng năm ghi hai mươi triệu đồng. Nếu dùng các tháng sau tham gia đã có số liệu, trung bình là mười triệu. Nếu loại cả tháng có doanh thu bằng không với lý do không hoạt động, trung bình thành hai mươi triệu và câu hỏi chuyển sang tháng có phát sinh doanh thu.",
          en: "A March entrant has zero during repairs, April missing and May at 20 million. Observed post-entry mean is 10 million. Dropping zero changes the question and returns 20 million. January and February precede entry.",
          zh: "三月加入，维修期零收入，四月缺报，五月两千万。加入后已报均值一千万。去掉零变为两千万，也改变问题。一二月属加入前。"
        },
        {
          vi: "Một tệp nguồn có thể dùng số âm để biểu thị chưa báo. Nếu chương trình đọc số đó như doanh thu âm, kết quả vẫn là một con số hợp lệ về mặt tính toán. Trước khi đổi mã, lập bảng tần số và đối chiếu từ điển dữ liệu của đúng đợt thu thập. Trong một số hệ thống, doanh thu thuần âm có thể xuất hiện khi hoàn trả vượt doanh số. Quy tắc đổi mọi số âm thành thiếu vì thế cần căn cứ vào định nghĩa biến và quy ước của từng tệp.",
          en: "Negative codes may mark missing reports or genuine net refunds. Tabulate values and check wave-specific documentation before recoding.",
          zh: "负数可能代表未报，也可能是退款超过销售。重编码前核对各轮数据字典和频数。"
        },
        {
          vi: "Vấn đề còn lại là doanh nghiệp nào có xu hướng ngừng báo cáo. Nếu các doanh nghiệp khó khăn thường gửi trễ, bảng hoàn chỉnh tại ngày khóa sổ có thể nghiêng về nhóm kinh doanh thuận lợi. Phân tích về cơ chế dữ liệu thiếu cho thấy điều kiện để suy luận hợp lệ phụ thuộc vào mối quan hệ giữa việc thiếu và các biến đã biết hoặc chưa quan sát. Việc thêm một lệnh loại ô trống chỉ xác định tập dữ liệu chương trình sử dụng (Heymans & Twisk, 2022).",
          en: "If struggling firms report late, complete cases may favour successful firms. Validity depends on how missingness relates to observed and unobserved data. Dropping missing entries only defines the analysed set (Heymans & Twisk, 2022).",
          zh: "经营困难者若迟报，完整记录可能偏向经营良好者。推断取决于缺失与已观测及未观测信息的联系，删除空值仅界定分析样本 (Heymans & Twisk, 2022)。"
        },
        {
          vi: "Để người đọc đánh giá mức ảnh hưởng, hãy lập bảng số doanh nghiệp ban đầu, số có ít nhất một báo cáo và số đủ mười hai kỳ theo dõi. Với mỗi bước, ghi lý do rời mẫu và đặc điểm trước khi tham gia của nhóm còn lại. Tài liệu giải thích STROBE cung cấp ví dụ về cách trình bày dòng người tham gia trong nghiên cứu quan sát. Khi chuyển sang đơn vị doanh nghiệp, cần ghi riêng số tổ chức và số dòng theo thời gian (Vandenbroucke et al., 2014).",
          en: "Report starting firms, any-report firms and twelve-period completers with reasons and baseline characteristics. Adapt STROBE flow reporting by separating organisations and longitudinal rows (Vandenbroucke et al., 2014).",
          zh: "列出起始企业、至少报告一次及满十二期者，说明原因与基线。借鉴 STROBE 流程展示，区分企业数与纵向记录数 (Vandenbroucke et al., 2014)。"
        }
      ],
      leadAnswer: {
        vi: "Giữ riêng ba trạng thái gồm doanh thu bằng không, doanh thu chưa được báo và tháng chưa thuộc thời gian theo dõi. Chúng có thể xuất hiện giống nhau trong tệp xuất từ hệ thống nhưng đòi hỏi các mẫu số khác nhau.",
        en: "Distinguish zero revenue, unreported revenue and months outside observation. Identical-looking cells may require different denominators.",
        zh: "区分零收入、未报收入与观察期外月份。外观相同的单元格可能需要不同分母。"
      }
    },
    {
      id: "study-3",
      heading: {
        vi: "Một phép nối bảng có thể tạo ra trọng số ngoài ý muốn",
        en: "Joins can introduce unintended weights",
        zh: "连接可能引入意外权重"
      },
      paragraphs: [
        {
          vi: "Bảng doanh thu có hai dòng cho cùng tháng, A ghi mười triệu và B ghi ba mươi triệu. Bảng hỗ trợ có hai khoản của A trị giá một và hai triệu, một khoản của B trị giá bốn triệu. Nối theo doanh nghiệp và tháng sẽ tạo ba dòng. Tổng hỗ trợ vẫn là bảy triệu, tổng doanh thu tăng từ bốn mươi lên năm mươi triệu. Nếu nhóm chỉ kiểm tra số tiền hỗ trợ, lỗi nhân đôi doanh thu của A có thể đi thẳng vào chỉ tiêu hiệu quả.",
          en: "Revenue A 10, B 30 million matches grants A 1 and 2, B 4. Joining creates three rows. Grants still total 7 but revenue rises from 40 to 50. Checking grants alone misses duplication.",
          zh: "甲乙收入一千万与三千万，甲补助一百万和两百万，乙四百万。连接后三行，补助仍七百万，收入从四千万涨到五千万。只查补助发现不了重复。"
        },
        {
          vi: "Nếu câu hỏi liên quan đến tổng mức hỗ trợ theo tháng, hãy cộng khoản hỗ trợ của A thành ba triệu trước khi nối. Bảng kỳ vọng sau đó có hai khóa duy nhất, doanh thu bốn mươi triệu và hỗ trợ bảy triệu. Nếu câu hỏi liên quan đến từng lần giải ngân, cần giữ bảng ba khoản và để doanh thu ở một bảng cấp doanh nghiệp theo tháng. Chia đều doanh thu của A cho hai khoản sẽ bảo toàn tổng tiền nhưng ngầm đặt giả định về phần doanh thu quy cho từng khoản.",
          en: "For monthly exposure, aggregate A’s grants to 3 first. Expect two keys, 40 revenue and 7 grants. For disbursements, keep separate grains. Splitting revenue equally preserves totals but assumes attribution.",
          zh: "月度分析先把甲补助合成三百万，预期两键、收入四千万、补助七百万。逐笔分析应保留不同层级。平分收入虽保总额却预设归属。"
        },
        {
          vi: "Thử thêm doanh nghiệp C có doanh thu nhưng chưa từng được hỗ trợ. Nếu chỉ giữ các dòng khớp từ hai phía, C biến mất. Trong nghiên cứu so sánh nhóm có hỗ trợ với nhóm chưa có, thao tác này có thể loại chính những đơn vị cần làm đối chứng. Cũng cần thử trường hợp C đã nhận hỗ trợ nhưng mã doanh nghiệp ở một bảng bị mất số không đầu tiên. Hai lỗi tạo cùng trạng thái không khớp và đòi hỏi hai quyết định xử lý trái ngược.",
          en: "A revenue-only C disappears under an inner join, potentially removing controls. A lost leading zero can create the same nonmatch for an actual recipient. Investigate both.",
          zh: "只保留匹配行会删掉未获补助的丙，可能丢失对照。已获补助者编号丢失前导零也会不匹配，处理却不同。"
        },
        {
          vi: "Tạo một bảng kiểm tra nhỏ gồm số dòng, số khóa riêng biệt, tổng tiền ở mỗi phía và danh sách khóa không khớp. Sắp xếp ngược thứ tự đầu vào rồi chạy lại. Nếu kết quả đổi vì chương trình giữ dòng đầu tiên trong nhóm trùng, truy tìm quy tắc quyết định dòng nào mới nhất và cách xử lý khi hai dòng có cùng thời gian cập nhật. Việc thiết kế một thay đổi đầu vào với kết quả mong đợi rõ ràng vận dụng nguyên lý kiểm thử hành vi (Ribeiro et al., 2020).",
          en: "Check rows, distinct keys, both sums and unmatched keys. Reverse input order to detect arbitrary first-row retention. Specify recency and tie rules. This adapts behavioural testing (Ribeiro et al., 2020).",
          zh: "检查行数、唯一键、两侧总额和未匹配键。倒序测试任意保留首行的问题，规定最新记录及并列规则。这是行为测试的应用 (Ribeiro et al., 2020)。"
        },
        {
          vi: "Có thể kiểm tra chính lời nhắc tạo mã bằng hai cách diễn đạt tương đương về quan hệ một dòng doanh thu với nhiều khoản chi. Sau đó đổi thứ tự hai ví dụ gồm một trường hợp khớp và một trường hợp thiếu khóa. Kết quả nghiên cứu về độ nhạy của lời nhắc và thứ tự ví dụ là lý do để thử biến đổi. Bằng chứng mã đúng vẫn phải đến từ bảng kết quả của từng phiên bản trên cùng dữ liệu và cùng quy tắc đã định (Chatterjee et al., 2024; Lu et al., 2022).",
          en: "Paraphrase join requirements and reorder matched and missing-key examples. Prompt sensitivity research motivates variations. Judge each version against the same fixtures (Chatterjee et al., 2024; Lu et al., 2022).",
          zh: "等义改写连接要求、调换匹配和缺键示例。提示敏感性研究提供动机，正确性仍用相同数据检验 (Chatterjee et al., 2024; Lu et al., 2022)。"
        }
      ],
      leadAnswer: {
        vi: "Trước khi nối hai bảng, phát biểu quan hệ kỳ vọng giữa các khóa. Khi một dòng doanh thu được phép khớp với nhiều khoản hỗ trợ, cần quyết định phân bổ hay tổng hợp khoản hỗ trợ trước khi cộng doanh thu sau phép nối.",
        en: "State expected key relationships. If one revenue row matches several grants, decide how to allocate or aggregate before summing joined revenue.",
        zh: "先说明键的预期关系。一条收入对应多笔补助时，汇总连接后收入前应决定分配或聚合方式。"
      }
    },
    {
      id: "study-4",
      heading: {
        vi: "Kiểm tra mốc can thiệp trước khi đọc đồ thị sự kiện",
        en: "Check treatment timing before reading event plots",
        zh: "看事件图前先查干预时点"
      },
      paragraphs: [
        {
          vi: "Giả sử A được phê duyệt vào tháng mười hai và nhận tiền vào tháng hai năm sau. Nếu lấy thời điểm nhận tiền làm gốc, tháng mười hai phải mang giá trị âm hai, tháng một âm một và tháng hai bằng không. Một phép trừ chỉ dùng số thứ tự tháng trong năm sẽ cho giá trị dương mười đối với tháng mười hai. Tạo chỉ số tháng liên tục từ năm và tháng giúp xử lý điểm chuyển năm. Thử thêm một quan sát sau đúng mười hai tháng để kiểm tra kỳ tròn năm.",
          en: "December approval and February payment imply −2, −1, 0 around payment. Month numbers alone give December +10. Use a continuous year-month index and test a full year later.",
          zh: "十二月批准、次年二月到账，事件时间应为负二、负一、零。只减月份会得到正十。用连续年月指标并测试满一年。"
        },
        {
          vi: "B được nhận tiền sau A ba tháng. Trong tháng A nhận tiền, B chưa nhận nhưng có thể đã biết quyết định phê duyệt và bắt đầu tuyển người. Nếu dùng B làm nhóm chưa chịu tác động, giả định về thời điểm phản ứng trở thành điểm cần biện minh. Hãy lập bảng cho từng tháng ghi nhóm nào chưa nộp, đã được duyệt, đã nhận tiền hoặc chưa từng tham gia. Bảng này làm rõ những so sánh mà nhãn trước và sau đang gộp chung.",
          en: "B receives funds three months later but may already hire after approval. Tabulate unsubmitted, approved, paid and never-participating states to assess anticipation in controls.",
          zh: "乙晚三个月到账，却可能获批即招聘。逐月列未申请、已批准、已到账和从未参与状态，检查对照组提前反应。"
        },
        {
          vi: "Sun và Abraham chỉ ra rằng khi thời điểm bắt đầu can thiệp khác nhau và tác động không đồng nhất, hệ số sớm hoặc trễ trong một số mô hình hiệu ứng cố định hai chiều có thể chịu ảnh hưởng của tác động ở những thời kỳ khác. Vì vậy một hệ số trước can thiệp khác không chưa tự nó xác định được nguyên nhân. Hãy xem xét cấu trúc so sánh, khả năng phản ứng sớm và cách mã hóa mốc trước khi diễn giải đường xu hướng (Sun & Abraham, 2021).",
          en: "Sun and Abraham show contamination across periods in certain two-way fixed effects event studies under heterogeneous effects and staggered timing. Examine contrasts, anticipation and coding before interpreting a nonzero lead (Sun & Abraham, 2021).",
          zh: "Sun 和 Abraham 指出，分期干预且效应异质时，某些双向固定效应模型的系数受其他时期影响。解释提前项前要检查比较结构、预期反应与编码 (Sun & Abraham, 2021)。"
        },
        {
          vi: "Một phép tính tay cho hai nhóm giúp xác định dấu của hệ số mong đợi trong thiết kế đơn giản. Doanh thu nhóm nhận tăng từ mười lên mười sáu, nhóm so sánh tăng từ tám lên mười một. Chênh lệch thay đổi bằng sáu trừ ba, tức ba triệu đồng. Đảo thứ tự nhóm cho âm ba. Thử đúng phép tính này trước khi thêm nhiều đợt tham gia. Kết quả khớp cho biết chiều lấy hiệu đã đúng trên bộ thử, còn giả định về xu hướng nếu không nhận hỗ trợ cần lập luận riêng.",
          en: "A rise from 10 to 16 against 8 to 11 yields 6 − 3 = 3 million. Reversing groups gives −3. This tests sign conventions, leaving counterfactual trends to substantive argument.",
          zh: "十到十六对八到十一，变化之差为六减三等于三，交换组别得负三。该测试验证符号，反事实趋势仍需论证。"
        },
        {
          vi: "Ở những tháng cách xa thời điểm nhận tiền, chỉ nhóm tham gia sớm có thể còn đủ dữ liệu theo dõi. Nếu tác động tháng thứ mười hai lớn hơn tháng thứ ba, kiểm tra số doanh nghiệp và các đợt tham gia đóng góp vào mỗi điểm. Tính thêm đường kết quả trên cùng nhóm có đủ cả hai mốc để xem vai trò của thay đổi thành phần. Phép so này cũng có thể chọn ra những doanh nghiệp tồn tại lâu hơn nên cần mô tả giới hạn khi trình bày.",
          en: "Late horizons may include only early cohorts. Show composition by event time and compare a common cohort, acknowledging survival selection.",
          zh: "远期可能只剩早期批次。按事件时间展示构成并比较共同样本，同时说明生存选择。"
        }
      ],
      leadAnswer: {
        vi: "Ngày nộp hồ sơ, ngày phê duyệt và ngày nhận tiền có thể cách nhau nhiều kỳ. Xác định sự kiện nào có khả năng làm doanh nghiệp thay đổi hành vi, rồi kiểm tra cách chương trình chuyển ngày đó thành thời gian tương đối.",
        en: "Application, approval and payment can span periods. Define the event relevant to behaviour, then test its conversion to relative time.",
        zh: "申请、批准和到账可能相隔多期。先确定影响行为的事件，再检查相对时间转换。"
      }
    },
    {
      id: "study-5",
      heading: {
        vi: "So ba phần mềm bằng kết quả trung gian",
        en: "Comparing three environments through intermediate results",
        zh: "用中间结果比较三种环境"
      },
      paragraphs: [
        {
          vi: "Trong R, Python và Stata, người viết có thể dùng các lệnh khác nhau nhưng cùng yêu cầu một kết quả gồm mã doanh nghiệp dạng văn bản, chỉ số tháng dạng số nguyên và doanh thu tính theo triệu đồng. Tạo một mã có số không ở đầu, một mã gồm chữ và số, một tên có dấu tiếng Việt và một ô trống. Mở tệp đầu ra để xác nhận bốn đặc điểm ấy còn được bảo toàn trước khi so các hệ số có nhiều chữ số thập phân.",
          en: "Across R, Python and Stata, specify text IDs, integer months and revenue in millions. Test a leading zero, alphanumeric ID, Vietnamese accents and a blank before comparing coefficients.",
          zh: "三种环境统一文本编号、整数月份及百万元单位。先测试前导零、字母数字混合编号、越南语重音和空值，再比较系数。"
        },
        {
          vi: "Nếu bảng sau làm sạch giống nhau mà mô hình dùng số quan sát khác nhau, hãy xuất cờ cho biết dòng nào thực sự được đưa vào ước lượng. Một biến kiểm soát thiếu ở vài tháng có thể làm mất dòng dù doanh thu đầy đủ. Một nhóm chỉ còn một quan sát sau lọc cũng có thể bị xử lý khác theo bộ ước lượng. So danh sách khóa giúp tìm đúng doanh nghiệp cần xem. Chỉ đối chiếu tổng số dòng sẽ bỏ sót trường hợp hai phần mềm cùng dùng một trăm dòng nhưng khác thành phần.",
          en: "Export estimation membership by key. Missing controls or singleton treatment can alter samples even when revenue is complete. Equal counts may hide different rows.",
          zh: "按键输出估计样本标记。控制变量缺失或单例处理可能改变样本。行数相同也可能成员不同。"
        },
        {
          vi: "Nếu hệ số giống nhau mà sai số chuẩn khác nhau, ghi cấp gom cụm, số cụm, cách hiệu chỉnh mẫu nhỏ và bậc tự do dùng để tính khoảng. Một doanh nghiệp xuất hiện mười hai lần chưa tạo thành mười hai doanh nghiệp độc lập. Hãy tạo bảng đếm số quan sát theo cụm và kiểm tra xem có mã nào dùng chung cho hai đơn vị sau khi bỏ số không đầu chuỗi hay không. Việc lựa chọn cấp phụ thuộc cần được giải thích bằng cơ chế tạo dữ liệu.",
          en: "For matching estimates but differing uncertainty, inspect clustering, cluster counts, small-sample corrections and degrees of freedom. Check identifier collisions and justify dependence assumptions.",
          zh: "系数相同而标准误不同时，核查聚类层级、数量、小样本修正和自由度。检查编号冲突并说明相关性假设。"
        },
        {
          vi: "Khi so sánh số thực, chọn sai số cho phép gắn với đơn vị đo và mục đích báo cáo. Chênh một phần triệu trong hệ số tính bằng triệu đồng tương ứng một đồng. Cùng chênh lệch số học trên biến tỷ lệ có ý nghĩa khác. Với khóa, số dòng và dấu của mốc thời gian trong bộ thử, hãy yêu cầu trùng chính xác. Lưu giá trị gốc trước khi làm tròn để biết hai bảng chỉ giống nhau trên màn hình hay thực sự khớp theo tiêu chí đã đặt.",
          en: "Set numeric tolerances in reported units. A millionth of a million đồng is one đồng. Require exact keys, counts and fixture time signs. Retain unrounded values.",
          zh: "按单位设容差。百万越南盾的百万分之一为一越南盾。键、行数和测试时间符号须完全相同，保留未舍入值。"
        }
      ],
      leadAnswer: {
        vi: "Hãy xuất cùng một bảng nhỏ sau mỗi bước đọc, làm sạch, nối và ước lượng. Khi kết quả cuối khác nhau, tìm bước đầu tiên mà hai bảng không còn giống nhau theo khóa, giá trị hoặc trạng thái thiếu.",
        en: "Export keyed tables after import, cleaning, joining and estimation. Locate the earliest difference in keys, values or missingness.",
        zh: "读取、清理、连接和估计后分别导出带键表，定位键、数值或缺失状态最早的差异。"
      }
    },
    {
      id: "study-6",
      heading: {
        vi: "Dựng lại từ đầu và xử lý khi nguồn thay đổi",
        en: "Rebuilding and responding to updated inputs",
        zh: "从头重建与处理来源更新"
      },
      paragraphs: [
        {
          vi: "Một sổ tay tính toán có thể hiện biểu đồ đúng dù ô tạo biến đã bị xóa sau lần chạy trước. Nghiên cứu của Samuel và Mietchen về chạy lại sổ tay Jupyter gắn với công bố y sinh cho thấy việc kiểm tra môi trường và khả năng thực thi là một vấn đề thực nghiệm. Có thể áp dụng bằng cách khởi động phiên làm việc mới, chạy theo thứ tự đã công bố và kiểm tra thời gian tạo từng đầu ra. Với tệp lệnh, cũng cần thử khi thư mục kết quả ban đầu trống (Samuel & Mietchen, 2024; Wilson et al., 2017).",
          en: "A notebook may display a plot after its variable cell was removed. Research on biomedical Jupyter reruns motivates fresh sessions, ordered execution, output timestamps and empty result directories (Samuel & Mietchen, 2024; Wilson et al., 2017).",
          zh: "笔记本删除变量单元后仍可能显示旧图。借鉴生物医学 Jupyter 重跑研究，用新会话、顺序执行、输出时间和空结果目录检查 (Samuel & Mietchen, 2024; Wilson et al., 2017)。"
        },
        {
          vi: "Khung AIRepr phân biệt vai trò thực hiện phân tích và vai trò kiểm tra khả năng tái lập quy trình do mô hình tạo. Trong nhóm nhỏ, một người có thể viết hướng dẫn chạy rồi nhờ đồng nghiệp chỉ sử dụng đúng tài liệu bàn giao. Mỗi lần phải nhắn hỏi vị trí tệp, cách chọn phiên bản hoặc ý nghĩa một tham số đều chỉ ra một điểm cần bổ sung. Ghi nhận đóng góp về phần mềm và xác minh theo công việc thực tế mà từng thành viên đảm nhiệm (NISO, n.d.; Zeng et al., 2025).",
          en: "AIRepr separates analysis from inspection. Ask a colleague to use only the handover materials and log every clarification. Credit actual software and validation contributions (NISO, n.d.; Zeng et al., 2025).",
          zh: "AIRepr 区分分析与检查。请同事只按交付资料操作，记录每次澄清，按实际工作标注软件和验证贡献 (NISO, n.d.; Zeng et al., 2025)。"
        },
        {
          vi: "Nếu dữ liệu gốc bị giới hạn truy cập, có thể chia sẻ bộ thử mô phỏng, lược đồ cột, kết quả kỳ vọng và quy trình xin quyền. Xem xét riêng người được phép truy cập, mục đích, môi trường và những bảng được phép đưa ra ngoài. Hướng dẫn chia sẻ dữ liệu của NIH nêu những tình huống cần cân nhắc kiểm soát truy cập dù dữ liệu đã loại nhận dạng. Khi dùng dữ liệu doanh nghiệp, phải đối chiếu thêm điều kiện của hợp đồng cung cấp dữ liệu cụ thể (National Institutes of Health, n.d.; UK Data Service, n.d.).",
          en: "For restricted data, share synthetic fixtures, schema, expectations and access procedures. Consider people, purposes, setting and outputs. NIH guidance illustrates controlled access after de-identification. Firm data agreements require separate review (National Institutes of Health, n.d.; UK Data Service, n.d.).",
          zh: "受限数据可共享模拟样本、结构、预期值与申请流程。评估人员、用途、环境和输出。NIH 提示去标识后仍可考虑受控访问，企业协议另查 (National Institutes of Health, n.d.; UK Data Service, n.d.)。"
        },
        {
          vi: "Khi lưu trữ, ghi định danh của đúng phiên bản mã và dữ liệu đã tạo ra bảng đang đọc. Với Zenodo, phân biệt liên kết chỉ một bản phát hành với liên kết đại diện cho nhiều phiên bản. Nếu đầu vào lấy từ công bố khác, kiểm tra cập nhật do nhà xuất bản đăng, kể cả qua Crossmark khi có. Một bảng đã sửa ở nguồn có thể làm đổi kết quả dù mọi dòng mã và tham số của nhóm vẫn giữ nguyên (Crossref, n.d.; Zenodo, n.d.).",
          en: "Identify the exact Zenodo release and check publisher updates, including Crossmark where present. Corrected inputs can change results with identical code (Crossref, n.d.; Zenodo, n.d.).",
          zh: "标明 Zenodo 具体版本，查看出版方更新及可用的 Crossmark。代码未变时源表更正也可改变结果 (Crossref, n.d.; Zenodo, n.d.)。"
        },
        {
          vi: "Ví dụ, nếu nhóm tổng hợp hệ số từ nhiều nghiên cứu và một bài đính chính sai số chuẩn, trọng số của bài ấy có thể thay đổi. Lập danh sách những bảng dùng giá trị cũ, chạy lại các bảng phụ thuộc và so sánh kết luận bằng lời trước khi quyết định cách thông báo. Tài liệu bàn về hệ quả của việc nguồn được sửa và hướng dẫn quản lý phiên bản công bố giúp phân biệt việc sửa thông tin thư mục với việc phải đánh giá lại một phát hiện định lượng (International Committee of Medical Journal Editors, n.d.-a; Lubowitz et al., 2021).",
          en: "A corrected standard error may change a synthesis weight. Trace dependent tables, rerun them and compare narrative conclusions before communicating corrections (International Committee of Medical Journal Editors, n.d.-a; Lubowitz et al., 2021).",
          zh: "标准误更正可能改变综合权重。追踪依赖表格、重跑并比较文字结论，再决定如何说明更正 (International Committee of Medical Journal Editors, n.d.-a; Lubowitz et al., 2021)。"
        },
        {
          vi: "Cuối cùng, chọn hướng dẫn báo cáo phù hợp với thiết kế. CONSORT 2025 có phần về khoa học mở dành cho báo cáo thử nghiệm ngẫu nhiên. Việc doanh nghiệp nhận hỗ trợ theo đợt chưa chứng minh có phân bổ ngẫu nhiên. Nếu dùng AI để tạo hoặc sửa mã phân tích, nêu nhiệm vụ, bước kiểm tra của con người và người chịu trách nhiệm về kết quả theo yêu cầu áp dụng tại nơi gửi bài. Mọi ví dụ tính tay trong chuyên khảo này là kết quả kỳ vọng để thử mã (Hopewell et al., 2025; International Committee of Medical Journal Editors, n.d.-b).",
          en: "CONSORT 2025 addresses open science in randomised trials. Staggered rollout alone establishes no randomisation. Report AI coding roles, checks and accountability. Hand examples are expected outputs for tests (Hopewell et al., 2025; International Committee of Medical Journal Editors, n.d.-b).",
          zh: "CONSORT 2025 涵盖随机试验开放科学。分批实施本身不能证明随机分配。说明 AI 编程角色、人工检查和责任。手算是测试预期值 (Hopewell et al., 2025; International Committee of Medical Journal Editors, n.d.-b)。"
        },
        {
          vi: "Trong biên bản bàn giao, dành một dòng riêng cho kết quả bất đồng chưa giải quyết. Chẳng hạn, hai chương trình cùng tính được ba triệu đồng nhưng số cụm lần lượt là mười chín và hai mươi. Người nhận có thể xác nhận phép tính điểm trên mẫu thử, đồng thời tạm hoãn sử dụng khoảng tin cậy cho đến khi tìm thấy cụm bị mất. Phân loại kết quả theo từng phần như vậy giúp đồng nghiệp biết bảng nào có thể dùng để kiểm tra tiếp và bảng nào chưa đủ căn cứ để trích trong bản thảo.",
          en: "Track unresolved discrepancies. Two programs may return three million yet count nineteen versus twenty clusters. Confirm the fixture estimate and defer interval reporting until the missing cluster is understood.",
          zh: "记录未解决差异。两程序都得三百万，聚类数却为十九和二十。可确认测试点估计，待查明遗漏后再报告区间。"
        }
      ],
      leadAnswer: {
        vi: "Một lần chạy lại độc lập bắt đầu từ trạng thái chưa có bảng kết quả, biến tạm hoặc tệp trung gian do người viết tạo thủ công. Hãy ghi rõ điều kiện nào cần được chuẩn bị trước và điều kiện nào quy trình tự tạo.",
        en: "Begin without result tables, temporary variables or manually prepared intermediates. Distinguish prerequisites from generated artefacts.",
        zh: "从无结果表、临时变量或手工中间文件的状态开始，区分先决条件和自动产物。"
      }
    }
  ],
  words: 3603
};

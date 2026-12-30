export default {
  abstract: {
    vi: "Một chương trình có thể chạy đến cuối, tạo bảng đẹp và lặp lại cùng một kết quả sai sau mỗi lần thực thi. Bài viết đề xuất cách kiểm tra mã phân tích do AI hỗ trợ bằng việc xác định trước đại lượng cần ước lượng, tạo dữ liệu nhỏ tính được bằng tay và theo dõi từng thay đổi của mẫu. Tình huống mô phỏng xoay quanh một chương trình hỗ trợ doanh nghiệp được triển khai ở các thời điểm khác nhau. Bài viết lần lượt kiểm tra giá trị thiếu, khóa nối bảng, cách tính trung bình, mốc thời gian và nhóm so sánh trong nghiên cứu sự kiện. Các phép thử dùng chung cho R, Python và Stata được diễn đạt bằng đầu vào và kết quả kỳ vọng để người đọc có thể triển khai trong môi trường của mình. Phần cuối phân biệt khả năng chạy lại, độ bền trước lựa chọn phân tích và căn cứ để diễn giải một hệ số theo nghĩa nhân quả.",
    en: "A program can run to the end, create a polished table, and repeat the same wrong result after each execution. The article proposes how to test AI-powered analysis code by specifying estimands in advance, creating small datasets that can be checked by hand, and tracking each sample change. The simulation scenario revolves around a business support program implemented at different times. The article examines missing values, join keys, averaging, time points, and comparison groups in event studies. Common tests for R, Python, and Stata are expressed in terms of inputs and expected results so readers can implement them in their environments. The final section distinguishes between reproducibility, robustness to analytical options, and grounds for interpreting a coefficient in a causal sense.",
    zh: "程序可以运行到最后，创建一个漂亮的表，并在每次执行后重复相同的错误结果。本文提出了如何通过预先确定要估计的数量、创建可手算核查的小型数据集以及跟踪每个样本变化来测试人工智能驱动的分析代码。模拟场景围绕在不同时间实施的企业扶持计划。本文研究了事件研究中的缺失值、连接键、平均值、时间点和比较组。R、Python 和 Stata 的常见测试以输入和预期结果表示，以便读者可以在自己的环境中实现它们。最后一部分区分了再现性、分析选项的稳健性以及从因果意义上解释系数的依据。"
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
          en: "Suppose the team wants to estimate average monthly revenue in the first year of business support. Firm A reports two months of revenue, ten and twenty million đồng. Firm B reports only one month, at sixty million đồng. Dividing the total of ninety million by three gives thirty million đồng per observed firm-month. Calculating the means for A and B separately and then averaging them gives thirty-seven and a half million đồng.",
          zh: "假设团队想知道企业获得扶持后第一年的月均营业收入。企业 A 报告了两个月的收入，分别为一千万和两千万越南盾。企业 B 只报告了一个月，收入为六千万越南盾。用总额九千万除以三，每个有报告的企业月平均收入为三千万越南盾。若分别计算 A 和 B 的月均收入，再取两者的平均值，结果为三千七百五十万越南盾。"
        },
        {
          vi: "Phép tính đầu cho A trọng số hai phần ba vì A có hai kỳ báo cáo. Phép tính sau cho A và B trọng số bằng nhau, nhưng thông tin về B vẫn chỉ đến từ một tháng. Nếu tháng ấy trùng mùa bán hàng cao điểm, cả hai phép tính đều chưa đủ để mô tả trọn năm. Nhật ký kiểm tra cần nêu rõ tại sao nhóm chọn trọng số theo doanh nghiệp hay theo kỳ quan sát và tiêu chí nào khiến một doanh nghiệp được đưa vào bảng.",
          en: "The first calculation gives A a two-thirds weight because A has two reporting periods. The following calculation gives A and B equal weight, but the information about B still only comes from one month. If that month coincides with peak sales season, both calculations are insufficient to describe the entire year. The audit log should clearly state why the team chose to weight by firm or by observation period and what criteria caused a firm to be included in the table.",
          zh: "第一个计算给予 A 三分之二的权重，因为 A 有两个报告期。下面的计算使A和B的权重相等，但B的信息仍然只来自一个月。如果该月恰逢销售旺季，则两种计算都不足以描述全年。审计日志应清楚地说明为什么团队选择按公司或观察期进行加权，以及是什么标准导致公司被包含在表中。"
        },
        {
          vi: "Một đề bài gửi AI có thể yêu cầu trả về cả hai cột và đặt tên theo mẫu số. Cột thứ nhất mang nghĩa doanh thu trên một tháng quan sát, cột thứ hai mang nghĩa trung bình của các mức bình quân doanh nghiệp. Sau đó yêu cầu xuất số doanh nghiệp, số kỳ hợp lệ và phân bố số kỳ của từng doanh nghiệp. Nếu chỉ đưa cho công cụ câu “tính doanh thu trung bình”, mã hoàn toàn hợp lệ vẫn có thể thực hiện lựa chọn trọng số mà người nghiên cứu chưa cân nhắc.",
          en: "A prompt for the AI may request that both columns be returned and named after the denominator. The first column means revenue per observed month, the second column means the average of enterprise averages. Then request to export the business number, valid period number and period number distribution of each enterprise. If the tool is simply given the sentence “calculate average revenue,” perfectly valid code can still make weighting choices that the researcher has not considered.",
          zh: "可以在给 AI 的提示中要求返回两列并以分母命名。第一列表示观察月的收入，第二列表示企业平均值。然后请求导出各企业的营业号、有效期号以及期号分布。如果该工具只是给出“计算平均收入”这句话，那么完全有效的代码仍然可以做出研究人员没有考虑到的权重选择。"
        },
        {
          vi: "Một nghiên cứu trường hợp về khả năng viết mã kinh tế lượng của ChatGPT trong kinh tế y tế ghi nhận tiềm năng hỗ trợ đồng thời nhấn mạnh vai trò diễn giải và xác minh của người sử dụng. Khi áp dụng vào dữ liệu doanh nghiệp, hãy chuyển kết quả đó thành câu hỏi kiểm tra cụ thể. Mã sinh ra có tạo đúng bảng trung gian mà phép tính tay yêu cầu hay chỉ trả về một hệ số có tên biến quen thuộc? (Winberg et al., 2026).",
          en: "A case study of ChatGPT's econometric coding capabilities in health economics documents its potential for support while emphasizing the role of user interpretation and verification. When applied to business data, turn those results into specific test questions. Does the generated code create the correct intermediate table that the hand calculation requires, or does it just return a coefficient with a familiar variable name? (Winberg et al., 2026).",
          zh: "ChatGPT 在卫生经济学中的计量经济学编码功能的案例研究记录了其支持潜力，同时强调了用户解释和验证的作用。当应用于业务数据时，将这些结果转化为具体的测试问题。生成的代码是否创建了手动计算所需的正确中间表，或者只是返回具有熟悉的变量名称的系数？ (Winberg et al., 2026)。"
        },
        {
          vi: "Có thể giao đặc tả cho một đồng nghiệp đọc mà chưa cho xem mã. Nếu người này tính ra một con số khác, hãy xác định câu nào trong đặc tả cho phép hai cách hiểu. Các khuyến nghị về nghiên cứu có nhiều nhà phân tích cho thấy lợi ích của việc làm rõ các lựa chọn khi nhiều người tiếp cận cùng dữ liệu. Ở bước kiểm tra nhỏ này, mục tiêu là phát hiện chỗ mơ hồ trước khi nó lan sang hàng chục bảng kết quả (Aczel et al., 2021).",
          en: "The specification can be given to a colleague to read without showing the code. If this person calculates a different number, determine which statement in the specification allows for two interpretations. Recommendations for multi-analyst research show the benefits of clarifying choices when multiple people have access to the same data. In this small checking step, the goal is to detect ambiguity before it spreads to dozens of result tables (Aczel et al., 2021).",
          zh: "该规范可以提供给同事阅读，而无需显示代码。如果此人计算出不同的数字，请确定规范中的哪个语句允许两种解释。对多分析师研究的建议表明，当多人可以访问相同的数据时，澄清选择的好处。在这个小检查步骤中，目标是在歧义蔓延到数十个结果表之前检测到歧义 (Aczel et al., 2021)。"
        }
      ],
      leadAnswer: {
        vi: "Một đặc tả phân tích nên chỉ ra đơn vị quan sát, thời điểm đủ điều kiện, mẫu số, đơn vị đo và cách xử lý trường hợp chưa biết. Hãy thử dùng đặc tả đó để tính một dòng kết quả mà chưa cần mở phần mềm.",
        en: "An analysis specification should indicate the unit of observation, qualifying time, denominator, unit of measure, and how to handle unknown cases. Try using that specification to calculate a line of results without opening the software.",
        zh: "分析规范应指明观察单位、限定时间、分母、测量单位以及如何处理未知情况。尝试使用该规范来计算一行结果，而无需打开软件。"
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
          en: "Consider a business that started participating in March. January and February are not part of the following participation window. In March there was confirmation of closure for repairs and zero revenue. April has not sent the report yet. In May, write twenty million dong. If we use the data from the following months of participation, the average is ten million. If the entire month has zero revenue for the reason of inactivity, the average becomes twenty million and the question changes to the month with revenue.",
          zh: "考虑一家于三月份开始参与的企业。一月和二月不属于以下参与窗口。3 月份，确认因维修而关闭，收入为零。April还没有寄出报告。五月，写两千万盾。如果我们使用接下来几个月的参与数据，平均数为一千万。如果由于不活动而导致整个月的收入为零，则平均值将变为两千万，并且问题将更改为有收入的月份。"
        },
        {
          vi: "Một tệp nguồn có thể dùng số âm để biểu thị chưa báo. Nếu chương trình đọc số đó như doanh thu âm, kết quả vẫn là một con số hợp lệ về mặt tính toán. Trước khi đổi mã, lập bảng tần số và đối chiếu từ điển dữ liệu của đúng đợt thu thập. Trong một số hệ thống, doanh thu thuần âm có thể xuất hiện khi hoàn trả vượt doanh số. Quy tắc đổi mọi số âm thành thiếu vì thế cần căn cứ vào định nghĩa biến và quy ước của từng tệp.",
          en: "A source file can use negative numbers to indicate unannounced. If the program reads that number as negative revenue, the result is still a computationally valid number. Before changing codes, create a frequency table and compare the data dictionary of the correct collection batch. In some systems, negative net sales can occur when reimbursements exceed sales. The rule for converting all negative numbers to missing numbers therefore needs to be based on the variable definition and convention of each file.",
          zh: "源文件可以使用负数来表示尚未填报。如果程序将该数字读取为负收入，则结果仍然是计算上有效的数字。在更改代码之前，创建频率表并比较正确采集批次的数据字典。在某些系统中，当报销超过销售额时，可能会出现负净销售额。因此，将所有负数转换为缺失数的规则需要基于每个文件的变量定义和约定。"
        },
        {
          vi: "Vấn đề còn lại là doanh nghiệp nào có xu hướng ngừng báo cáo. Nếu các doanh nghiệp khó khăn thường gửi trễ, bảng hoàn chỉnh tại ngày khóa sổ có thể nghiêng về nhóm kinh doanh thuận lợi. Phân tích về cơ chế dữ liệu thiếu cho thấy điều kiện để suy luận hợp lệ phụ thuộc vào mối quan hệ giữa việc thiếu và các biến đã biết hoặc chưa quan sát. Việc thêm một lệnh loại ô trống chỉ xác định tập dữ liệu chương trình sử dụng (Heymans & Twisk, 2022).",
          en: "The remaining issue is which businesses tend to stop reporting. If difficult businesses often submit late, the complete table at the closing date may lean towards the favorable business group. Analysis of the missing data mechanism shows that the condition for valid inference depends on the relationship between missingness and known or unobserved variables. Adding a command to drop missing values only specifies the data set the program uses (Heymans & Twisk, 2022).",
          zh: "剩下的问题是哪些企业倾向于停止报告。如果困难的企业经常迟交，截止日期的完整表格可能会倾向于有利的企业组。对缺失数据机制的分析表明，有效推断的条件取决于缺失与已知或未观察变量之间的关系。添加空单元格类型指令仅指定程序使用的数据集 (Heymans & Twisk, 2022)。"
        },
        {
          vi: "Để người đọc đánh giá mức ảnh hưởng, hãy lập bảng số doanh nghiệp ban đầu, số có ít nhất một báo cáo và số đủ mười hai kỳ theo dõi. Với mỗi bước, ghi lý do rời mẫu và đặc điểm trước khi tham gia của nhóm còn lại. Tài liệu giải thích STROBE cung cấp ví dụ về cách trình bày dòng người tham gia trong nghiên cứu quan sát. Khi chuyển sang đơn vị doanh nghiệp, cần ghi riêng số tổ chức và số dòng theo thời gian (Vandenbroucke et al., 2014).",
          en: "For the reader to evaluate the impact, create a table of the initial number of businesses, the number with at least one report, and the number with twelve follow-up periods. For each step, record the reason for leaving the sample and the pre-participation characteristics of the remaining group. The STROBE explainer provides an example of how to present participant flow in an observational study. When converting to a business unit, it is necessary to separately record the organization number and the chronological line number (Vandenbroucke et al., 2014).",
          zh: "为了让读者评估影响，请创建一个表格，其中包含初始企业数量、至少有一份报告的数量以及有 12 个后续周期的数量。对于每个步骤，记录离开样本的原因以及剩余组的参与前特征。STROBE 解释器提供了如何在观察性研究中呈现参与者流程的示例。转换为业务单位时，需要分别记录组织编号和时间行编号 (Vandenbroucke et al., 2014)。"
        }
      ],
      leadAnswer: {
        vi: "Giữ riêng ba trạng thái gồm doanh thu bằng không, doanh thu chưa được báo và tháng chưa thuộc thời gian theo dõi. Chúng có thể xuất hiện giống nhau trong tệp xuất từ hệ thống nhưng đòi hỏi các mẫu số khác nhau.",
        en: "Keep three separate states including zero revenue, unreported revenue and months not yet in the tracking period. They may appear the same in the file exported from the system but require different denominators.",
        zh: "保留三个单独的状态，包括零收入、未报告收入和尚未进入跟踪期的月份。它们在从系统导出的文件中可能看起来相同，但需要不同的分母。"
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
          en: "The revenue table has two rows for the same month. A reports ten million đồng and B reports thirty million. The grant table lists two grants to A worth one and two million and one grant to B worth four million. Joining on firm and month produces three rows. Total grants still equal seven million, but total revenue rises from forty to fifty million. Checking only the grant total could carry the double counting of A’s revenue straight into the performance measure.",
          zh: "收入表中同一个月有两行，A 记录一千万越南盾，B 记录三千万。补助表中，A 有两笔补助，分别为一百万和两百万，B 有一笔四百万的补助。按企业和月份连接后得到三行。补助总额仍为七百万，收入总额却从四千万增至五千万。若只核查补助总额，重复计算 A 收入的错误可能直接进入绩效指标。"
        },
        {
          vi: "Nếu câu hỏi liên quan đến tổng mức hỗ trợ theo tháng, hãy cộng khoản hỗ trợ của A thành ba triệu trước khi nối. Bảng kỳ vọng sau đó có hai khóa duy nhất, doanh thu bốn mươi triệu và hỗ trợ bảy triệu. Nếu câu hỏi liên quan đến từng lần giải ngân, cần giữ bảng ba khoản và để doanh thu ở một bảng cấp doanh nghiệp theo tháng. Chia đều doanh thu của A cho hai khoản sẽ bảo toàn tổng tiền nhưng ngầm đặt giả định về phần doanh thu quy cho từng khoản.",
          en: "If the question concerns total monthly support, sum A’s grants to three million before joining. The expected table has two distinct keys, forty million in revenue and seven million in grants. For a question about individual disbursements, keep all three grants in a separate table and revenue in a firm-month table. Dividing A’s revenue equally between the two grants preserves the total but implicitly assumes how much revenue is attributable to each grant.",
          zh: "若问题涉及月度补助总额，应在连接前先把 A 的补助合计为三百万。预期结果表有两个不同的键，收入四千万，补助七百万。若研究逐笔拨款，应保留三笔拨款的明细表，收入则另存于企业月度表。将 A 的收入均分给两笔补助虽能保持总额，但也隐含了对每笔补助所对应收入份额的假设。"
        },
        {
          vi: "Thử thêm doanh nghiệp C có doanh thu nhưng chưa từng được hỗ trợ. Nếu chỉ giữ các dòng khớp từ hai phía, C biến mất. Trong nghiên cứu so sánh nhóm có hỗ trợ với nhóm chưa có, thao tác này có thể loại chính những đơn vị cần làm đối chứng. Cũng cần thử trường hợp C đã nhận hỗ trợ nhưng mã doanh nghiệp ở một bảng bị mất số không đầu tiên. Hai lỗi tạo cùng trạng thái không khớp và đòi hỏi hai quyết định xử lý trái ngược.",
          en: "Try adding firm C that has revenue but has never been supported. If only matching lines from both sides are kept, C disappears. In a study comparing a group that has support with a group that does not, this operation can eliminate the units that need to be controls. Also try the case where C has received support but the business code in a table is missing the first zero. Two errors create the same mismatched state and require two opposite handling decisions.",
          zh: "尝试添加有收入但从未获得支持的企业 C。如果只保留两边的匹配线，C就会消失。在一项比较获得支持的群体与没有支持的群体的研究中，此操作可以消除需要控制的单位。还可以尝试一下 C 已获得支持但表中的企业编号缺少第一个零的情况。两个错误会产生相同的不匹配状态，并且需要两个相反的处理决策。"
        },
        {
          vi: "Tạo một bảng kiểm tra nhỏ gồm số dòng, số khóa riêng biệt, tổng tiền ở mỗi phía và danh sách khóa không khớp. Sắp xếp ngược thứ tự đầu vào rồi chạy lại. Nếu kết quả đổi vì chương trình giữ dòng đầu tiên trong nhóm trùng, truy tìm quy tắc quyết định dòng nào mới nhất và cách xử lý khi hai dòng có cùng thời gian cập nhật. Việc thiết kế một thay đổi đầu vào với kết quả mong đợi rõ ràng vận dụng nguyên lý kiểm thử hành vi (Ribeiro et al., 2020).",
          en: "Create a small audit table of row counts, unique key numbers, sums on each side, and a list of mismatched keys. Reverse the input order and run again. If the result changes because the program keeps the first line in the team as duplicate, find the rule for deciding which line is newest and how to handle when two lines have the same update time. Designing an input change with a clear expected outcome uses the principles of behavioral testing (Ribeiro et al., 2020).",
          zh: "创建一个包含行数、唯一键数、每侧总和以及不匹配键列表的小型清单。反转输入顺序并再次运行。如果由于程序将组中的第一行保留为重复而导致结果发生变化，请找到确定哪一行是最新的规则以及当两行具有相同更新时间时如何处理。使用行为测试的原理来设计具有明确预期结果的输入更改 (Ribeiro et al., 2020)。"
        },
        {
          vi: "Có thể kiểm tra chính lời nhắc tạo mã bằng hai cách diễn đạt tương đương về quan hệ một dòng doanh thu với nhiều khoản chi. Sau đó đổi thứ tự hai ví dụ gồm một trường hợp khớp và một trường hợp thiếu khóa. Kết quả nghiên cứu về độ nhạy của lời nhắc và thứ tự ví dụ là lý do để thử biến đổi. Bằng chứng mã đúng vẫn phải đến từ bảng kết quả của từng phiên bản trên cùng dữ liệu và cùng quy tắc đã định (Chatterjee et al., 2024; Lu et al., 2022).",
          en: "The code generation prompt itself can be tested with two equivalent expressions relating a revenue stream to multiple expenditures. Then reorder the two examples, including one matching case and one missing key case. The results of research on prompt sensitivity and example order are reasons to try variation. Proof of correct code must still come from the results table of each version on the same data and with the same specified rules (Chatterjee et al., 2024; Lu et al., 2022).",
          zh: "代码生成提示本身可以使用两个将收入流与多项支出相关联的等效表达式进行测试。然后对这两个示例重新排序，包括一个匹配的案例和一个丢失的关键案例。对提示敏感性和示例顺序的研究结果是尝试变化的原因。正确代码的证明仍然必须来自每个版本的相同数据和相同指定规则的结果表 (Chatterjee et al., 2024; Lu et al., 2022)。"
        }
      ],
      leadAnswer: {
        vi: "Trước khi nối hai bảng, phát biểu quan hệ kỳ vọng giữa các khóa. Khi một dòng doanh thu được phép khớp với nhiều khoản hỗ trợ, cần quyết định phân bổ hay tổng hợp khoản hỗ trợ trước khi cộng doanh thu sau phép nối.",
        en: "Before joining two tables, state the expected relationship between the keys. When a revenue stream is allowed to match multiple allowances, it is necessary to decide whether to allocate or aggregate the allowance before adding the revenue after the join.",
        zh: "在连接两个表之前，请说明键之间的预期关系。当一个收入流允许匹配多个配额时，需要在加入后添加收入之前决定是分配还是聚合配额。"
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
          en: "Let's say A gets approved in December and gets paid the following February. If we take the time of receiving money as the base, December must have a value of negative two, January negative one and February zero. A subtraction using only the month number of the year will give a positive value of ten for December. Creating a continuous month index from year and month helps handle year transitions. Try one more observation after exactly twelve months to check the full year period.",
          zh: "假设 A 在 12 月获得批准并在次年 2 月获得付款。如果以收款时间为基准，12 月的值必须是负 2，1 月的值必须是负 1，2 月的值必须是 0。仅使用一年中的月份数进行减法将得出 12 月的正值 10。根据年份和月份创建连续的月份索引有助于处理年份转换。正好十二个月后尝试再观察一次，以检查全年期间。"
        },
        {
          vi: "B được nhận tiền sau A ba tháng. Trong tháng A nhận tiền, B chưa nhận nhưng có thể đã biết quyết định phê duyệt và bắt đầu tuyển người. Nếu dùng B làm nhóm chưa chịu tác động, giả định về thời điểm phản ứng trở thành điểm cần biện minh. Hãy lập bảng cho từng tháng ghi nhóm nào chưa nộp, đã được duyệt, đã nhận tiền hoặc chưa từng tham gia. Bảng này làm rõ những so sánh mà nhãn trước và sau đang gộp chung.",
          en: "B receives the money three months after A. In the month A receives money, B has not received it yet but may already know the approval decision and start recruiting people. If B is used as the unaffected group, the assumption about the reaction time becomes a point to justify. Make a table for each month showing which groups have not yet submitted, been approved, received money, or have never participated. This table clarifies the comparisons where the before and after labels are conflating.",
          zh: "B在A收到钱的三个月后收到钱。在A收到钱的当月，B还没有收到钱，但可能已经知道审批决定并开始招聘人员。如果将 B 用作未受影响的组，则有关反应时间的假设就成为需要证明的点。每个月制作一个表格，显示哪些团体尚未提交、获得批准、收到资金或从未参与。此表阐明了前后标签混淆的比较。"
        },
        {
          vi: "Sun và Abraham chỉ ra rằng khi thời điểm bắt đầu can thiệp khác nhau và tác động không đồng nhất, hệ số sớm hoặc trễ trong một số mô hình hiệu ứng cố định hai chiều có thể chịu ảnh hưởng của tác động ở những thời kỳ khác. Vì vậy một hệ số trước can thiệp khác không chưa tự nó xác định được nguyên nhân. Hãy xem xét cấu trúc so sánh, khả năng phản ứng sớm và cách mã hóa mốc trước khi diễn giải đường xu hướng (Sun & Abraham, 2021).",
          en: "Sun and Abraham point out that when the starting time of the intervention is different and the impact is heterogeneous, the leading or lagged coefficients in some two-way fixed effects models may be influenced by the impact at other periods. Therefore, a non-zero pre-intervention coefficient does not by itself determine the cause. Consider comparison structure, early response, and benchmark encoding before interpreting the trend line (Sun & Abraham, 2021).",
          zh: "Sun和Abraham指出，当干预的起始时间不同、影响异质时，某些双向固定效应模型中的超前或滞后系数可能会受到其他时期影响的影响。因此，非零预干预系数本身并不能确定原因。在解释趋势线之前，请考虑比较结构、早期响应和基准编码 (Sun & Abraham, 2021)。"
        },
        {
          vi: "Một phép tính tay cho hai nhóm giúp xác định dấu của hệ số mong đợi trong thiết kế đơn giản. Doanh thu nhóm nhận tăng từ mười lên mười sáu, nhóm so sánh tăng từ tám lên mười một. Chênh lệch thay đổi bằng sáu trừ ba, tức ba triệu đồng. Đảo thứ tự nhóm cho âm ba. Thử đúng phép tính này trước khi thêm nhiều đợt tham gia. Kết quả khớp cho biết chiều lấy hiệu đã đúng trên bộ thử, còn giả định về xu hướng nếu không nhận hỗ trợ cần lập luận riêng.",
          en: "A hand calculation for two groups helps establish the expected sign in a simple design. Revenue rises from ten to sixteen for recipients and from eight to eleven for the comparison group. The difference in changes is six minus three, or three million đồng. Reversing the order of the groups gives minus three. Try this calculation before introducing staggered entry. A match confirms the direction of subtraction on the test data. The assumed trend in the absence of support still needs a separate justification.",
          zh: "对两组数据进行手算，有助于确定简单设计中预期系数的符号。受助组收入从一千万增至一千六百万，对照组从八百万增至一千一百万。两组增量之差为六百万减三百万，即三百万越南盾。交换两组顺序得到负三百万。在引入多批次参与之前先验证这个算例。结果吻合说明测试数据上的相减方向正确。若未获补助，收入会呈现何种趋势，仍须另行论证。"
        },
        {
          vi: "Ở những tháng cách xa thời điểm nhận tiền, chỉ nhóm tham gia sớm có thể còn đủ dữ liệu theo dõi. Nếu tác động tháng thứ mười hai lớn hơn tháng thứ ba, kiểm tra số doanh nghiệp và các đợt tham gia đóng góp vào mỗi điểm. Tính thêm đường kết quả trên cùng nhóm có đủ cả hai mốc để xem vai trò của thay đổi thành phần. Phép so này cũng có thể chọn ra những doanh nghiệp tồn tại lâu hơn nên cần mô tả giới hạn khi trình bày.",
          en: "In the months away from receiving payments, only the early participants may have enough tracking data left. If the twelfth month impact is greater than the third month, examine the number of firms and participating batches contributing to each point. Calculate the result line on the same group with both landmarks to see the role of component changes. This comparison can also select businesses that have existed longer, so limitations need to be described when presented.",
          zh: "在距离收到付款的几个月内，只有早期参与者可能还剩下足够的跟踪数据。如果第十二个月的影响大于第三个月，请检查对每个点做出贡献的公司和参与批次的数量。计算具有两个标志的同一组上的结果线，以查看组件变化的作用。这种比较还可以选择存在时间较长的企业，因此在提出时需要描述限制。"
        }
      ],
      leadAnswer: {
        vi: "Ngày nộp hồ sơ, ngày phê duyệt và ngày nhận tiền có thể cách nhau nhiều kỳ. Xác định sự kiện nào có khả năng làm doanh nghiệp thay đổi hành vi, rồi kiểm tra cách chương trình chuyển ngày đó thành thời gian tương đối.",
        en: "The application submission date, approval date and payment receipt date may be many periods apart. Determine which events are likely to cause a change in business behavior, then examine how the program converts that date into an approximate time.",
        zh: "申请提交日期、批准日期和付款收到日期可能相隔多个时期。确定哪些事件可能会导致业务行为发生变化，然后检查程序如何将该日期转换为大致时间。"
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
          en: "In R, Python and Stata, the writer can use different commands but require the same result including the business code as text, the month index as an integer and the revenue in millions of VND. Create a code with a leading zero, a code consisting of letters and numbers, a name with Vietnamese accents, and a blank cell. Open the output file to confirm that the four characteristics are preserved before comparing coefficients with many decimal places.",
          zh: "在 R、Python 和 Stata 中，编写者可以使用不同的命令，但需要相同的结果，包括文本形式的企业编号、整数形式的月份索引以及以百万越南盾为单位的收入。创建一个带有前导零的代码、一个由字母和数字组成的代码、一个带有越南语变音符号的名称以及一个空白单元格。在比较具有许多小数位的系数之前，打开输出文件以确认保留了四个特征。"
        },
        {
          vi: "Nếu bảng sau làm sạch giống nhau mà mô hình dùng số quan sát khác nhau, hãy xuất cờ cho biết dòng nào thực sự được đưa vào ước lượng. Một biến kiểm soát thiếu ở vài tháng có thể làm mất dòng dù doanh thu đầy đủ. Một nhóm chỉ còn một quan sát sau lọc cũng có thể bị xử lý khác theo bộ ước lượng. So danh sách khóa giúp tìm đúng doanh nghiệp cần xem. Chỉ đối chiếu tổng số dòng sẽ bỏ sót trường hợp hai phần mềm cùng dùng một trăm dòng nhưng khác thành phần.",
          en: "If the table after cleaning is the same but the model uses a different number of observations, output a flag indicating which row is actually included in the estimate. A missing control variable in a few months can cause the line to drop even if revenues are adequate. A group with only one observation remaining after filtering may also be treated differently by the estimator. Compare the key list to help find the right business to look at. Just comparing the total number of lines will miss cases where two pieces of software use the same hundred lines but have different components.",
          zh: "如果以下清理表相同，但模型使用不同数量的观测值，则输出一个标志，指示估计值中实际包含哪一行。即使收入充足，几个月内缺少控制变量也可能导致线路下降。过滤后仅剩下一个观察值的组也可能被估计器以不同的方式处理。比较关键列表以帮助找到合适的业务。仅比较总行数会漏掉两个软件使用相同的一百行但具有不同组件的情况。"
        },
        {
          vi: "Nếu hệ số giống nhau mà sai số chuẩn khác nhau, ghi cấp gom cụm, số cụm, cách hiệu chỉnh mẫu nhỏ và bậc tự do dùng để tính khoảng. Một doanh nghiệp xuất hiện mười hai lần chưa tạo thành mười hai doanh nghiệp độc lập. Hãy tạo bảng đếm số quan sát theo cụm và kiểm tra xem có mã nào dùng chung cho hai đơn vị sau khi bỏ số không đầu chuỗi hay không. Việc lựa chọn cấp phụ thuộc cần được giải thích bằng cơ chế tạo dữ liệu.",
          en: "If the coefficients are the same but the standard errors are different, write down the clustering level, number of clusters, small sample correction method and degrees of freedom used to calculate the range. A business appearing twelve times does not constitute twelve independent businesses. Create a table counting the number of observations in clusters and check to see if there is any common code for two units after removing the leading zero. The choice of dependency level needs to be justified by the data generation mechanism.",
          zh: "如果系数相同但标准误不同，请写出聚类级别、聚类数、小样本校正方法和用于计算区间的自由度。一个企业出现十二次并不构成十二个独立的企业。创建一个表来计算聚类中的观测值数量，并检查删除前导零后两个单元是否有任何公共代码。依赖级别的选择需要通过数据生成机制来证明其合理性。"
        },
        {
          vi: "Khi so sánh số thực, chọn sai số cho phép gắn với đơn vị đo và mục đích báo cáo. Chênh một phần triệu trong hệ số tính bằng triệu đồng tương ứng một đồng. Cùng chênh lệch số học trên biến tỷ lệ có ý nghĩa khác. Với khóa, số dòng và dấu của mốc thời gian trong bộ thử, hãy yêu cầu trùng chính xác. Lưu giá trị gốc trước khi làm tròn để biết hai bảng chỉ giống nhau trên màn hình hay thực sự khớp theo tiêu chí đã đặt.",
          en: "When comparing real numbers, choose the allowable error based on the unit of measurement and reporting purpose. The difference of one millionth in the coefficient in million VND corresponds to one VND. The same arithmetic difference on the ratio variable has a different meaning. Given the key, row count and sign of relative time in the test set, request an exact match. Save the original value before rounding to know whether the two tables are just similar on screen or actually match according to the set criteria.",
          zh: "比较实数时，根据测量单位和报告目的选择允许误差。以百万越南盾为单位的系数的百万分之一的差异相当于一个越南盾。比率变量上的相同算术差异具有不同的含义。给定测试集中的键、行数和相对时间的正负号，请求完全匹配。在舍入之前保存原始值，以了解两个表是否只是屏幕上相似或实际上根据设置的标准匹配。"
        }
      ],
      leadAnswer: {
        vi: "Hãy xuất cùng một bảng nhỏ sau mỗi bước đọc, làm sạch, nối và ước lượng. Khi kết quả cuối khác nhau, tìm bước đầu tiên mà hai bảng không còn giống nhau theo khóa, giá trị hoặc trạng thái thiếu.",
        en: "Output the same small table after each read, clean, join, and estimate step. When the final results are different, find the first step where the two tables are no longer identical by key, value, or missing state.",
        zh: "每次读取、清理、连接和估计步骤后输出相同的小表。当最终结果不同时，找到两个表的键、值或缺失状态不再相同的第一步。"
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
          en: "A computational notebook may display the correct graph even though the cell that created the variable was cleared after a previous run. Samuel and Mietchen's work on rerunning Jupyter notebooks associated with biomedical publishing shows that testing environments and performance is an empirical matter. This can be applied by starting a new session, running it in the published order, and checking the time taken to generate each output. With command files, also try when the output directory is initially empty (Samuel & Mietchen, 2024; Wilson et al., 2017).",
          zh: "即使创建变量的单元格在上次运行后已被清除，计算笔记本也可能会显示正确的图形。Samuel 和 Mietchen 在重新运行与生物医学出版相关的 Jupyter Notebook 方面所做的工作表明，测试环境和性能是一个经验问题。这可以通过启动一个新会话、按发布的顺序运行它并检查生成每个输出所需的时间来应用。对于命令文件，也请在输出目录最初为空时尝试 (Samuel & Mietchen, 2024; Wilson et al., 2017)。"
        },
        {
          vi: "Khung AIRepr phân biệt vai trò thực hiện phân tích và vai trò kiểm tra khả năng tái lập quy trình do mô hình tạo. Trong nhóm nhỏ, một người có thể viết hướng dẫn chạy rồi nhờ đồng nghiệp chỉ sử dụng đúng tài liệu bàn giao. Mỗi lần phải nhắn hỏi vị trí tệp, cách chọn phiên bản hoặc ý nghĩa một tham số đều chỉ ra một điểm cần bổ sung. Ghi nhận đóng góp về phần mềm và xác minh theo công việc thực tế mà từng thành viên đảm nhiệm (NISO, n.d.; Zeng et al., 2025).",
          en: "The AIRepr framework differentiates the role of performing analysis and the role of checking the reproducibility of the model-generated process. In a small group, one person might write a running manual and then ask colleagues to point to the correct handover documents. Every time a message asks for file location, version selection, or the meaning of a parameter, it points to a point that needs to be added. Record software contributions and verify them according to the actual work each member undertakes (NISO, n.d.; Zeng et al., 2025).",
          zh: "AIRepr 框架区分了执行分析的角色和检查模型生成过程的再现性的角色。在一个小组中，一个人可能会写一份运行手册，然后要求同事指出正确的移交文件。每次消息询问文件位置、版本选择或参数含义时，它都会指向需要添加的点。记录软件贡献并根据每个成员承担的实际工作进行验证 (NISO, n.d.; Zeng et al., 2025)。"
        },
        {
          vi: "Nếu dữ liệu gốc bị giới hạn truy cập, có thể chia sẻ bộ thử mô phỏng, lược đồ cột, kết quả kỳ vọng và quy trình xin quyền. Xem xét riêng người được phép truy cập, mục đích, môi trường và những bảng được phép đưa ra ngoài. Hướng dẫn chia sẻ dữ liệu của NIH nêu những tình huống cần cân nhắc kiểm soát truy cập dù dữ liệu đã loại nhận dạng. Khi dùng dữ liệu doanh nghiệp, phải đối chiếu thêm điều kiện của hợp đồng cung cấp dữ liệu cụ thể (National Institutes of Health, n.d.; UK Data Service, n.d.).",
          en: "If access to the original data is restricted, simulation test suites, column schemas, expected results, and permissions procedures can be shared. Consider separately who is allowed access, the purpose, the environment and the tables allowed to be exposed. NIH's data sharing guidance outlines situations where access control should be considered despite de-identified data. When using business data, you must also compare the conditions of the specific data supply contract (National Institutes of Health, n.d.; UK Data Service, n.d.).",
          zh: "如果对原始数据的访问受到限制，则可以共享模拟测试套件、列模式、预期结果和权限过程。分别考虑谁被允许访问、目的、环境和允许暴露的表。NIH 的数据共享指南概述了尽管数据已去识别化但仍应考虑访问控制的情况。在使用业务数据时，还必须比较具体数据供应合同的条件 (National Institutes of Health, n.d.; UK Data Service, n.d.)。"
        },
        {
          vi: "Khi lưu trữ, ghi định danh của đúng phiên bản mã và dữ liệu đã tạo ra bảng đang đọc. Với Zenodo, phân biệt liên kết chỉ một bản phát hành với liên kết đại diện cho nhiều phiên bản. Nếu đầu vào lấy từ công bố khác, kiểm tra cập nhật do nhà xuất bản đăng, kể cả qua Crossmark khi có. Một bảng đã sửa ở nguồn có thể làm đổi kết quả dù mọi dòng mã và tham số của nhóm vẫn giữ nguyên (Crossref, n.d.; Zenodo, n.d.).",
          en: "When storing, record the identification of the correct version of the code and data that created the table being read. With Zenodo, distinguish between links that refer to a single release from links that represent multiple versions. If input is from another publication, check for updates posted by the publisher, including via Crossmark when available. A modified table at the source can change the results even though every line of code and group parameters remain the same (Crossref, n.d.; Zenodo, n.d.).",
          zh: "存储时，记录创建正在读取的表的代码和数据的正确版本的标识。使用 Zenodo，区分引用单个版本的链接和代表多个版本的链接。如果输入来自其他出版物，请检查出版商发布的更新，包括通过 Crossmark（如果有）。即使每行代码和组参数保持不变，在源处修改的表也可能会更改结果 (Crossref, n.d.; Zenodo, n.d.)。"
        },
        {
          vi: "Ví dụ, nếu nhóm tổng hợp hệ số từ nhiều nghiên cứu và một bài đính chính sai số chuẩn, trọng số của bài ấy có thể thay đổi. Lập danh sách những bảng dùng giá trị cũ, chạy lại các bảng phụ thuộc và so sánh kết luận bằng lời trước khi quyết định cách thông báo. Tài liệu bàn về hệ quả của việc nguồn được sửa và hướng dẫn quản lý phiên bản công bố giúp phân biệt việc sửa thông tin thư mục với việc phải đánh giá lại một phát hiện định lượng (International Committee of Medical Journal Editors, n.d.-a; Lubowitz et al., 2021).",
          en: "For example, if the team aggregates coefficients from multiple studies and one article corrects the standard error, the weight of that article may change. Make a list of tables that use old values, rerun dependent tables, and compare your conclusions verbally before deciding how to report them. Documentation on the consequences of source corrections and guidance on version control distinguishes the correction of bibliographic information from the need to reassess a quantitative finding (International Committee of Medical Journal Editors, n.d.-a; Lubowitz et al., 2021).",
          zh: "例如，如果团队汇总多项研究的系数，并且一篇文章纠正了标准误差，则该文章的权重可能会发生变化。列出使用旧值的表格，重新运行相关表格，并在决定如何报告之前口头比较您的结论。关于源更正后果的文档和版本控制指南将书目信息的更正与重新评估定量发现的需要区分开来 (International Committee of Medical Journal Editors, n.d.-a; Lubowitz et al., 2021)。"
        },
        {
          vi: "Cuối cùng, chọn hướng dẫn báo cáo phù hợp với thiết kế. CONSORT 2025 có phần về khoa học mở dành cho báo cáo thử nghiệm ngẫu nhiên. Việc doanh nghiệp nhận hỗ trợ theo đợt chưa chứng minh có phân bổ ngẫu nhiên. Nếu dùng AI để tạo hoặc sửa mã phân tích, nêu nhiệm vụ, bước kiểm tra của con người và người chịu trách nhiệm về kết quả theo yêu cầu áp dụng tại nơi gửi bài. Mọi ví dụ tính tay trong chuyên khảo này là kết quả kỳ vọng để thử mã (Hopewell et al., 2025; International Committee of Medical Journal Editors, n.d.-b).",
          en: "Finally, choose reporting guidelines that fit the design. CONSORT 2025 has an open science section for randomized trial reporting. The fact that businesses receive support in batches has not proven that there is random allocation. If using AI to create or edit analysis code, state the tasks, human checks, and the person responsible for the results according to the requirements applicable at the place of posting. All hand calculation examples in this study are expected results for testing the code (Hopewell et al., 2025; International Committee of Medical Journal Editors, n.d.-b).",
          zh: "最后，选择适合设计的报告准则。CONSORT 2025 有一个用于随机试验报告的开放科学部分。企业分批获得支持的事实并不能证明存在随机分配。如果使用人工智能创建或编辑分析代码，请根据发布地点适用的要求说明任务、人工检查和结果负责人。本专著中的所有手工计算示例都是测试代码的预期结果 (Hopewell et al., 2025; International Committee of Medical Journal Editors, n.d.-b)。"
        },
        {
          vi: "Trong biên bản bàn giao, dành một dòng riêng cho kết quả bất đồng chưa giải quyết. Chẳng hạn, hai chương trình cùng tính được ba triệu đồng nhưng số cụm lần lượt là mười chín và hai mươi. Người nhận có thể xác nhận phép tính điểm trên mẫu thử, đồng thời tạm hoãn sử dụng khoảng tin cậy cho đến khi tìm thấy cụm bị mất. Phân loại kết quả theo từng phần như vậy giúp đồng nghiệp biết bảng nào có thể dùng để kiểm tra tiếp và bảng nào chưa đủ căn cứ để trích trong bản thảo.",
          en: "In the handover record, set aside a separate line for unresolved disagreements. For example, two programs both calculate three million VND but the number of clusters is nineteen and twenty respectively. The receiver can confirm the scoring calculation on the test sample, while holding off on using the confidence interval until the missing cluster is found. Categorizing the results into sections like this helps colleagues know which tables can be used for further checking and which tables do not have enough basis to quote in the manuscript.",
          zh: "在交接记录中，为未解决的分歧单独留出一行。例如，两个程序都计算 300 万越南盾，但簇数分别为十九和二十。接收者可以确认测试样本的点估计计算，同时推迟使用置信区间，直到找到丢失的簇。将结果分类为这样的部分可以帮助同事知道哪些表格可以用于进一步检查以及哪些表格没有足够的基础可以在手稿中引用。"
        }
      ],
      leadAnswer: {
        vi: "Một lần chạy lại độc lập bắt đầu từ trạng thái chưa có bảng kết quả, biến tạm hoặc tệp trung gian do người viết tạo thủ công. Hãy ghi rõ điều kiện nào cần được chuẩn bị trước và điều kiện nào quy trình tự tạo.",
        en: "An independent rerun starts from a state where there are no result tables, temporary variables, or intermediate files created manually by the writer. Specify which conditions need to be prepared in advance and which conditions the process creates itself.",
        zh: "独立重新运行从不存在由编写者手动创建的结果表、临时变量或中间文件的状态开始。指定哪些条件需要提前准备以及哪些条件由流程自行创建。"
      }
    }
  ],
  words: 3603
};

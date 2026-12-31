export default {
  "abstract": {
    "vi": "Một con số tuyển mẫu thiếu điều kiện có thể khiến nghiên cứu kết thúc mà chưa trả lời được câu hỏi ban đầu. Chuyên khảo dựng lại ví dụ mô phỏng về hai cách dạy đọc bảng, dùng chênh lệch trung bình sau một tuần làm mục tiêu. Chúng tôi đối chiếu phép tính gần đúng theo phân phối chuẩn với phép tính hai đuôi theo phân phối t không trung tâm, rồi lần lượt thay đổi chênh lệch quan tâm, độ lệch chuẩn và công suất. Với chênh lệch bốn điểm, độ lệch chuẩn mười, mức kiểm định 0,05 và mục tiêu 80%, cần 100 kết quả mỗi nhóm. Nếu kỳ vọng giữ được 85%, dự trù tuyển 118 người mỗi nhóm. Bài viết phân biệt số kỳ vọng với xác suất đạt chỉ tiêu, thảo luận phương sai khác nhau và cách diễn giải khoảng ước lượng sau thu thập. Các con số cơ sở chỉ áp dụng cho hai nhóm độc lập cân bằng theo mô hình đã nêu.",
    "en": "An unconditional recruitment count may leave the question unanswered. We simulate teaching table reading in two ways, targeting a mean difference after one week. We compare normal approximation with two-tailed noncentral t calculations, varying target, standard deviation and power. Four points, deviation ten, level 0.05 and 80% power require 100 outcomes per group. At 85% expected retention plan for 118 per group. We distinguish expected counts from target attainment probabilities and discuss unequal variances and postcollection intervals. Baseline figures apply only to balanced independent groups under the stated model.",
    "zh": "无条件人数可能让研究结束仍未回答原问题。本文模拟两种表格阅读教学，以一周后均值差为目标。比较正态近似与双尾非中心t计算，依次改变目标差异、标准差和检验力。差四分、标准差十、水平0.05、检验力80%时每组需100份结果。预计保留85%则每组招118人。区分期望人数与达标概率，讨论方差不等与事后区间解释。基准数字仅适用于所述模型的均衡独立两组。"
  },
  "sections": [
    {
      "id": "study-20-2",
      "heading": {
        "vi": "Chọn một chênh lệch đáng quan tâm",
        "en": "Choosing a difference that matters",
        "zh": "选择值得关注的差异"
      },
      "paragraphs": [
        {
          "vi": "Hình dung bài kiểm tra có 25 nhiệm vụ cùng trọng số. Làm đúng thêm một nhiệm vụ tương ứng bốn điểm. Nhóm cho rằng mức tăng trung bình như vậy đáng để thử thay giáo trình vì việc chuyển đổi cần thêm một buổi tập huấn. Đây là phán đoán mô phỏng của người ra quyết định. Nếu một nhiệm vụ chỉ kiểm tra việc nhớ vị trí nút bấm còn nhiệm vụ khác đòi hỏi đọc đúng mẫu số, cần cân nhắc xem một điểm trung bình chung có phản ánh đúng lợi ích hay không.",
          "en": "Imagine 25 equally weighted tasks. One additional correct answer earns four points. Given an extra training session for switching, the team judges that average gain worth exploring. This is a simulated value judgment. If one task tests button recall and another denominator interpretation, ask whether one overall mean captures the benefit.",
          "zh": "设有25道等权任务，多答对一道得四分。换教材需多开一次培训，团队认为平均增加一道值得尝试。这是模拟的价值判断。若一题只问按钮位置，另一题要求读懂分母，应考虑总均分能否体现收益。"
        },
        {
          "vi": "Kích thước tác động (effect size) chuẩn hóa dùng trong bài là d bằng chênh lệch trung bình tổng thể chia cho độ lệch chuẩn chung trong từng nhóm. Nếu độ lệch chuẩn là mười điểm thì bốn điểm tương ứng d bằng 0,40. Mẫu số này khác sai số chuẩn của trung bình và khác độ lệch chuẩn của chênh lệch trên cùng người. Chép d từ nghiên cứu trước sau đo lặp sang bài toán hai nhóm mà chưa xem công thức có thể làm thay đổi hoàn toàn số cần tuyển (Lakens, 2013).",
          "en": "The standardized effect size d divides the population mean difference by the common within-group standard deviation. Four points over ten gives 0.40. This denominator differs from a mean’s standard error and the standard deviation of paired changes. Importing repeated-measure d without checking its formula can transform recruitment needs (Lakens, 2013).",
          "zh": "标准化效应量d为总体均值差除以共同组内标准差。四分除以十分得0.40。分母不同于均值标准误及配对差的标准差。未查公式就从前后测移用d可能大幅改变招募量 (Lakens, 2013)。"
        },
        {
          "vi": "Các bảng quy ước giúp người mới học hình dung quan hệ giữa độ lớn chuẩn hóa và cỡ mẫu. Khi quyết định có thay giáo trình hay không, cần quay lại đơn vị điểm và hậu quả của việc bỏ sót lợi ích. Một tác động thường được gọi là nhỏ có thể quan trọng khi tài liệu được dùng cho nhiều khóa và chi phí chuyển đổi thấp. Ngược lại, một khác biệt lớn trên bài kiểm tra học thuộc có thể ít liên quan tới năng lực đọc số liệu mới (Cohen, 1992; Lakens, 2022).",
          "en": "Conventional tables illustrate how standardized magnitude relates to sample size. Curriculum decisions require points and consequences of missing benefits. A conventionally small effect may matter over many cohorts at low cost. A large difference on rote recall may say little about reading unfamiliar data (Cohen, 1992; Lakens, 2022).",
          "zh": "常用表格展示标准化大小与样本量的关系。换教材要回到分数和漏掉收益的后果。多届使用且成本低时，惯称的小效应也可能重要。背诵题上的大差异对解读陌生数据可能意义有限 (Cohen, 1992; Lakens, 2022)。"
        },
        {
          "vi": "Để chọn độ lệch chuẩn, hãy tìm lớp trước dùng cùng đề, cùng thời gian làm và cách chấm tương tự. Ghi rõ có loại người vắng thi, có cộng điểm thưởng và có giới hạn điểm đầu vào hay không. Nếu lớp trước toàn sinh viên đã qua vòng tuyển, mức phân tán có thể thấp hơn lớp mở. Hãy thử mười và mười hai điểm như hai kịch bản riêng rồi hỏi ở kịch bản nào quyết định tuyển thay đổi. Cả hai số trong bài đều do ban biên tập đặt.",
          "en": "Seek prior classes with matching test, duration and scoring. Record absentee exclusions, bonuses and admission restrictions. A selected class may vary less than open enrollment. Try ten and twelve points separately and ask when recruitment changes. Both are editorial assumptions.",
          "zh": "应找试卷、时长和评分相近的往届班级。记录缺考排除、加分和入学限制。筛选班的离散程度可能低于开放班。分别试十分和十二分，观察何时招募决定改变。两个数字均由编辑设定。"
        },
        {
          "vi": "Cần kiểm tra cả cách hình thành điểm. Chẳng hạn, nếu hai người chấm dùng tiêu chuẩn khác nhau, phần dao động do người chấm đi vào phương sai quan sát. Độ nhất quán giữa các câu trong cùng một bài làm chỉ phản ánh một phần vấn đề đo lường. Đừng lấy một hệ số alpha rồi tự ý chia hoặc nhân d để dự phòng mọi loại sai số. Hãy làm rõ điểm thực tế dùng trong phân tích và thử chấm chéo một số bài được phép sử dụng (McNeish, 2018).",
          "en": "Check score construction too. Inconsistent graders contribute observed variance. Within-test consistency addresses only part of measurement. Avoid mechanically multiplying or dividing d by alpha to cover every error. Identify the analyzed score and try double marking authorized scripts (McNeish, 2018).",
          "zh": "还应检查成绩形成过程。评分人标准不一会贡献观测方差。题间一致性只涉及部分测量问题。不能机械用α乘除d来包办所有误差。须明确分析分数，并对获准试卷试行双评 (McNeish, 2018)。"
        }
      ],
      "leadAnswer": {
        "vi": "Chọn chênh lệch trên thang điểm trước khi chuẩn hóa giúp người phụ trách đào tạo tham gia quyết định. Trong ví dụ này bốn điểm là mức thay đổi mà nhóm giả định muốn có khả năng phát hiện. Lý do chọn nó cần được xem xét riêng với dự đoán về kết quả.",
        "en": "Choosing a raw difference first lets course leaders participate. Four points is the change our hypothetical team wants to be able to detect. Its rationale deserves scrutiny separate from outcome predictions.",
        "zh": "先按原始分值选择差异便于教学负责人参与。假设团队希望能检出四分变化。选它的理由应与结果预测分开审查。"
      }
    },
    {
      "id": "study-20-3",
      "heading": {
        "vi": "Dựng lại phép tính từ sai số chuẩn",
        "en": "Rebuilding from the standard error",
        "zh": "从标准误还原计算"
      },
      "paragraphs": [
        {
          "vi": "Sai lầm loại I và loại II (type I and type II errors) ở đây lần lượt là bác bỏ giả thuyết hai trung bình bằng nhau khi nó đúng và không bác bỏ khi chênh lệch cụ thể thực sự tồn tại. Đặt mức kiểm định hai phía bằng 0,05, chia đều cho hai đuôi vì điểm có thể tăng hoặc giảm. Với chênh lệch bốn điểm, đặt xác suất sai lầm thứ hai tối đa 0,20. Nếu thực tế chênh lệch chỉ hai điểm thì xác suất bỏ sót sẽ khác.",
          "en": "Type I and type II errors here mean rejecting true equality and failing to reject under a particular difference. Split a two-sided level of 0.05 equally between gains and losses. At four points allow at most 0.20 probability of the second error. Missing a two-point effect has another probability.",
          "zh": "第一类错误与第二类错误分别是均值确实相等时拒绝，和存在特定差异时未拒绝。双侧水平0.05平分给升降两端。相差四分时允许第二种错误概率最多0.20。差两分时漏检概率会不同。"
        },
        {
          "vi": "Công suất thống kê (statistical power) bằng một trừ xác suất sai lầm thứ hai tại tình huống đã nêu. Hãy tưởng tượng lặp lại toàn bộ quy trình với nhiều khóa sinh viên do cùng cơ chế tạo ra. Với công suất 0,80, về lâu dài khoảng tám trong mười lần kiểm định sẽ bác bỏ nếu các giả định đúng. Từ phát biểu đó không thể tính ngay xác suất giáo án tốt hơn sau khi nhìn thấy một kết quả có ý nghĩa. Muốn đảo điều kiện cần thông tin khác (Cohen, 1992; Wasserstein & Lazar, 2016).",
          "en": "Statistical power is one minus the second error probability at the specified alternative. Imagine repeating the procedure across cohorts generated alike. At 0.80 about eight tests in ten will eventually reject under those assumptions. This does not give the probability of superior teaching after significance. Reversing the conditioning needs more information (Cohen, 1992; Wasserstein & Lazar, 2016).",
          "zh": "统计检验力为一减指定备择下第二类错误概率。想象对同一机制产生的多届学生重复程序。若假设成立，0.80意味着长期约十次有八次拒绝。显著后教学更优的概率无法由此直接得出，反转条件需要其他信息 (Cohen, 1992; Wasserstein & Lazar, 2016)。"
        },
        {
          "vi": "Gọi n là số người phân tích mỗi nhóm và σ là độ lệch chuẩn chung. Sai số chuẩn bằng σ nhân căn bậc hai của 2/n. Với n bằng 100 và σ bằng 10, giá trị này khoảng 1,414 điểm. Khi coi σ đã biết và dùng xấp xỉ chuẩn, ngưỡng phía trên nằm cách không khoảng 1,96 sai số chuẩn. Muốn khoảng 80% phân phối dưới giả thuyết thay thế nằm bên phải ngưỡng đó, đặt trung bình của nó xa hơn khoảng 0,842 sai số chuẩn nữa.",
          "en": "Let n be analyzed per group and σ the common deviation. The standard error is σ times the square root of 2/n, about 1.414 points for n of 100 and σ of 10. With known σ and normal approximation the upper cutoff is 1.96 standard errors above zero. To put about 80% of the alternative distribution beyond it, locate its mean another 0.842 standard errors higher.",
          "zh": "设n为每组分析人数，σ为共同标准差。标准误为σ乘2/n的平方根，n为100且σ为10时约1.414分。已知σ作正态近似，上界距零1.96个标准误。要让备择分布约80%落在其右，均值再向右移0.842个标准误。"
        },
        {
          "vi": "Từ d nhân căn của n/2 xấp xỉ 1,96 + 0,842, suy ra n xấp xỉ 2 × (1,96 + 0,842)² / d². Thay 0,40 ta được khoảng 98,14, làm tròn lên thành 99 người mỗi nhóm. Phép tính nhanh đã bỏ qua xác suất rất nhỏ vượt ngưỡng ở phía ngược lại dưới tác động dương và chưa tính bất định khi ước lượng phương sai. Chỉ cần rút 0,842 xuống 0,84, biểu thức cho đúng 98 theo số học thập phân. Đừng làm tròn giữa chừng để vừa ngân sách.",
          "en": "From d times the square root of n/2 near 1.96 + 0.842 obtain n near 2 × (1.96 + 0.842)² / d². At 0.40 this gives 98.14, rounded up to 99 per arm. This ignores the tiny opposite tail under a positive effect and variance estimation. Shortening 0.842 to 0.84 gives exactly 98 in decimal arithmetic. Avoid intermediate rounding to fit a budget.",
          "zh": "由d乘n/2的平方根约为1.96 + 0.842，得n约为2 × (1.96 + 0.842)² / d²。代入0.40得98.14，向上取99人。速算忽略正效应下另一尾的微小概率及方差估计。把0.842缩到0.84就恰得98。不要为迁就预算中途舍入。"
        },
        {
          "vi": "Nếu điểm độc lập theo phân phối chuẩn trong mỗi nhóm, phương sai chung chưa biết và được ước lượng gộp, kiểm định t của Student (Student’s t-test) có 2n − 2 bậc tự do. Lấy phân vị 0,975 của phân phối t trung tâm làm c. Khi chênh lệch thực là d theo đơn vị chuẩn hóa, thống kê có phân phối t không trung tâm với tham số d nhân căn của n/2. Cộng xác suất nhỏ hơn âm c và lớn hơn c rồi tìm số nguyên n nhỏ nhất đạt mục tiêu.",
          "en": "For independent normal scores with a common unknown pooled variance, Student’s t-test has 2n − 2 degrees of freedom. Set c at the central t quantile 0.975. Under standardized difference d the noncentral t parameter is d times the square root of n/2. Add probabilities below negative c and above c and seek the smallest integer n attaining target.",
          "zh": "若各组独立正态且合并估计未知共同方差，学生 t 检验自由度为2n − 2。取中心t的0.975分位数为c。标准化差异d下非中心t参数为d乘n/2的平方根。将低于负c及高于c的概率相加，找达标最小整数n。"
        },
        {
          "vi": "Để kiểm lại trong R, đặt v = 2*n - 2, c0 = qt(0.975,v), a = d*sqrt(n/2). Tính pt(-c0,v,ncp=a) + pt(c0,v,ncp=a,lower.tail=FALSE). Với d bằng 0,40, n bằng 99 cho khoảng 0,79968, còn 100 cho khoảng 0,80365. Nếu phần mềm hiển thị hai chữ số thập phân, cả hai đều trông như đạt mục tiêu. So sánh giá trị chưa làm tròn với 0,80 rồi mới định dạng kết quả là cách phát hiện khác biệt này.",
          "en": "To reproduce in R set v = 2*n - 2, c0 = qt(0.975,v), a = d*sqrt(n/2). Compute pt(-c0,v,ncp=a) + pt(c0,v,ncp=a,lower.tail=FALSE). At d of 0.40, n of 99 gives about 0.79968 and 100 gives 0.80365. Both look adequate at two decimals. Compare unrounded values to 0.80 before formatting.",
          "zh": "在R中设v = 2*n - 2，c0 = qt(0.975,v)，a = d*sqrt(n/2)。计算pt(-c0,v,ncp=a) + pt(c0,v,ncp=a,lower.tail=FALSE)。d为0.40时，n为99得约0.79968，100得0.80365。保留两位看似都达标。应先用未舍入值与0.80比较。"
        },
        {
          "vi": "Nếu đối chiếu với G*Power, hãy lưu ảnh hoặc bản xuất ghi họ kiểm định t, chênh lệch hai trung bình độc lập, tính trước thu thập, hai phía, tỷ lệ phân bổ một và đầu vào d. Đọc lại số mỗi nhóm và tổng số ở hai ô riêng. Tài liệu phần mềm bao gồm cả bài toán tương quan và hồi quy. Chỉ ghi “dùng G*Power” trong báo cáo chưa chỉ ra người khác cần mở thủ tục nào để tái lập con số (Faul et al., 2007; Faul et al., 2009).",
          "en": "For a G*Power comparison save a screen or export specifying t family, independent mean difference, a priori, two tails, allocation ratio one and d. Read group and total counts separately. Software papers also cover correlation and regression. Naming G*Power alone leaves the reproduction procedure unspecified (Faul et al., 2007; Faul et al., 2009).",
          "zh": "用G*Power核对时保存界面或输出，注明t类、独立均值差、事前、双侧、分配比一及d。分别读每组和总人数。软件文献还涉及相关和回归。只写G*Power无法指明复算程序 (Faul et al., 2007; Faul et al., 2009)。"
        }
      ],
      "leadAnswer": {
        "vi": "Với hai nhóm độc lập bằng nhau, phương sai chênh lệch bằng tổng phương sai của hai trung bình. Vì thế công thức tính số người mỗi nhóm có hệ số hai. Quên bước này sẽ khiến kế hoạch thiếu gần một nửa số quan sát trong ví dụ.",
        "en": "With balanced independent groups the difference variance sums both mean variances. Hence a factor of two enters the per-group formula. Omitting it leaves this plan nearly half short.",
        "zh": "独立等大两组的均值差方差等于两个均值方差之和。故每组人数公式带系数二。漏掉它会使本例少近一半观测。"
      }
    },
    {
      "id": "study-20-4",
      "heading": {
        "vi": "Khi thay một giả định, cần tuyển thêm bao nhiêu?",
        "en": "How much does one assumption cost?",
        "zh": "改一个假设要多招多少人？"
      },
      "paragraphs": [
        {
          "vi": "Giữ độ lệch chuẩn mười và hạ mức muốn phát hiện xuống ba điểm, ta có d bằng 0,30. Phép tính t cho 176 người mỗi nhóm, tức thêm 152 người có kết quả cho cả nghiên cứu. Tại 175 người mỗi nhóm công suất vẫn chỉ khoảng 0,79913. Quy luật gần đúng tỷ lệ nghịch với bình phương d giải thích vì sao giảm một phần tư chênh lệch lại cần tăng hơn một nửa số người. Chênh lệch càng nhỏ, cần ép sai số chuẩn xuống càng thấp để tách tín hiệu khỏi dao động.",
          "en": "Keep the deviation at ten and target three points. At d of 0.30 the t calculation requires 176 per group, 152 extra outcomes overall. At 175 power is only about 0.79913. Approximate inverse-square scaling explains why a quarter reduction demands over half as many people again. Smaller differences require smaller standard errors to separate them from fluctuation.",
          "zh": "标准差仍为十，目标改为三分。d为0.30，t计算每组176人，总共多152份结果。175人时检验力仅约0.79913。近似反平方关系解释为何差异减少四分之一，人数却要增加一半以上。差异越小，分辨波动所需标准误越低。"
        },
        {
          "vi": "Trở lại bốn điểm nhưng đổi độ lệch chuẩn thành mười hai. Dùng đúng phân số một phần ba cho d, ta cần 143 người mỗi nhóm thay vì 100. Nếu giữ cả bốn điểm và độ lệch chuẩn mười nhưng nâng công suất lên 0,90, số tương ứng là 133. Hai phương án giải quyết hai mối lo khác nhau. Tuyển 133 người để dự phòng điểm phân tán đến mười hai vẫn chưa đủ cho mục tiêu 0,80 ở trường hợp đó.",
          "en": "Return to four points with deviation twelve. Using exactly one third for d requires 143 instead of 100 per group. At four and ten but power 0.90 the count is 133. These address different concerns. Recruiting 133 against a deviation of twelve still misses 0.80 in that case.",
          "zh": "回到四分，标准差改十二。d精确取三分之一，每组需143人而非100人。四分和十分不变，检验力升至0.90则需133人。两方案处理不同问题。若为防标准差达十二而招133人，仍达不到该情形的0.80。"
        },
        {
          "vi": "Nếu dự kiến giữ được 85% người đã phân nhóm, chia từng số cần phân tích cho 0,85 và làm tròn lên. Bốn phương án theo thứ tự cơ sở, ba điểm, độ lệch chuẩn mười hai và công suất cao cần tuyển tương ứng 118, 208, 169 và 157 người mỗi nhóm. Cộng thẳng 15% vào 100 chỉ được 115. Với tỷ lệ giữ dự kiến, 115 người đóng góp trung bình 97,75 bản ghi có điểm, thấp hơn mục tiêu một trăm.",
          "en": "At expected retention of 85%, divide each required count by 0.85 and round up. Baseline, three points, deviation twelve and higher power require enrollment of 118, 208, 169 and 157 per group respectively. Adding 15% to 100 yields just 115, averaging 97.75 observed records, below one hundred.",
          "zh": "预计保留85%时，各分析人数除以0.85向上取整。基准、三分、标准差十二、高检验力依次每组招118、208、169、157人。直接给100加15%只得115，平均留下97.75条记录，低于一百。"
        },
        {
          "vi": "Ngay cả 118 cũng chỉ giải bài toán kỳ vọng. Nếu việc ở lại độc lập với cùng xác suất 0,85, số còn lại có phân phối nhị thức. Muốn biết khả năng cả hai nhóm cùng đạt ít nhất 100, tính xác suất một nhóm còn từ 100 trở lên rồi bình phương khi hai nhóm độc lập. Có thể tìm số tuyển khác nếu yêu cầu xác suất này đạt 0,90. Đừng nhầm xác suất đạt chỉ tiêu tuyển với công suất bác bỏ giả thuyết về điểm.",
          "en": "Even 118 addresses expectation alone. Independent retention at 0.85 gives binomial counts. For both groups to retain at least 100, square one group’s probability of 100 or more under independence. Seek a different enrollment if this probability must reach 0.90. Meeting enrollment targets and rejecting a score hypothesis are distinct events.",
          "zh": "118也只解决期望问题。若独立以0.85概率留存，人数服从二项分布。两组独立时，将一组至少留100人的概率平方即可。若要求该概率达0.90，可另求招募量。人数达标与拒绝分数假设是不同事件。"
        },
        {
          "vi": "Khi ngân sách cố định ở 100 điểm mỗi nhóm, đảo phép tính để tìm tác động tối thiểu có thể phát hiện (minimum detectable effect) tại công suất đã chọn. Thử các giá trị d tăng dần từ 0,30 tới 0,40. Ở đầu dưới công suất chỉ khoảng 0,560, ở đầu trên đã qua 0,80. Chia đôi khoảng nhiều lần sẽ cho ngưỡng gần 0,40. Một nghiên cứu cụ thể vẫn có thể bác bỏ ở tác động nhỏ hơn hoặc bỏ sót ở tác động lớn hơn.",
          "en": "At a fixed 100 scores per arm invert the calculation for the minimum detectable effect at target power. Increase d from 0.30 to 0.40. Power starts near 0.560 and ends above 0.80. Bisection gives a threshold near 0.40. A given study may still reject for smaller effects or miss larger ones.",
          "zh": "固定每组100份成绩时，可反求目标检验力下的最小可检测效应。d从0.30增至0.40，检验力从约0.560升至超过0.80。二分得到接近0.40的门槛。单次研究仍可能检出更小效应或漏掉更大效应。"
        }
      ],
      "leadAnswer": {
        "vi": "Bảng độ nhạy nên giữ nguyên quy tắc kiểm định trong khi lần lượt đổi chênh lệch, mức phân tán và công suất. Nhờ vậy người duyệt có thể xác định khoản tăng lớn nhất đến từ điều kiện nào và cần thu thêm thông tin gì trước khi phê duyệt.",
        "en": "Hold the test fixed in a sensitivity table while changing difference, spread and power in turn. Reviewers can then identify the costliest assumption and which information to collect before approval.",
        "zh": "敏感性表固定检验，依次改变差异、离散程度与检验力。审核者由此识别代价最大的条件以及批准前还需收集什么信息。"
      }
    },
    {
      "id": "study-20-5",
      "heading": {
        "vi": "Khi phép kiểm định thực tế khác phép tính mẫu",
        "en": "When the planned test changes",
        "zh": "实际检验改变时"
      },
      "paragraphs": [
        {
          "vi": "Kiểm định t của Welch (Welch’s t-test) dùng tổng hai tỷ số phương sai mẫu trên cỡ nhóm để ước lượng phương sai chênh lệch và điều chỉnh bậc tự do. Thảo luận phương pháp về việc chọn giữa hai phép kiểm định có cả bản đính chính. Ở đây chúng tôi dùng phân biệt về giả định phương sai, không dùng các con số mô phỏng từ bài có đính chính để cam kết mức sai lầm cụ thể cho lớp học. Hãy xác định trước quy tắc phân tích phù hợp với thiết kế (Delacre et al., 2017; Delacre et al., 2022; Welch, 1947).",
          "en": "Welch’s t-test estimates difference variance by summing each sample variance divided by its group size and adjusts degrees of freedom. The methodological comparison has a correction. We use the variance distinction without relying on its simulations to promise a classroom error rate. Prespecify a design-appropriate rule (Delacre et al., 2017; Delacre et al., 2022; Welch, 1947).",
          "zh": "韦尔奇 t 检验把各样本方差除以各组人数后相加，估计均值差方差并调整自由度。相关比较文献有更正。这里只采用方差假设的区别，不借其模拟承诺课堂错误率。应预定适合设计的分析规则 (Delacre et al., 2017; Delacre et al., 2022; Welch, 1947)。"
        },
        {
          "vi": "Ví dụ, cho nhóm mới độ lệch chuẩn mười hai, nhóm cũ tám. Khi mỗi nhóm có một trăm người, phương sai chênh lệch bằng 144/100 + 64/100 = 2,08. Nếu nhóm mới chỉ có tám mươi người và nhóm cũ có một trăm hai mươi, con số thành khoảng 2,333. Đảo hai cỡ nhóm lại cho kết quả 2,00. Cùng tổng hai trăm nhưng đặt ít người vào nhóm biến động hơn có thể làm giảm độ chính xác. Phép cộng này minh họa cơ chế, chưa tính công suất Welch.",
          "en": "Give the new arm deviation twelve and the old eight. At one hundred each the difference variance is 144/100 + 64/100 = 2.08. With eighty new and one hundred twenty old it becomes about 2.333. Reverse counts for 2.00. With two hundred overall, fewer people in the noisier arm may reduce precision. This illustrates the mechanism without calculating Welch power.",
          "zh": "新组标准差十二，旧组八。各百人时均值差方差144/100 + 64/100 = 2.08。新组八十、旧组一百二十时约2.333。调换人数得2.00。同为两百人，波动大的组人数少可能损失精度。这里只说明机制，尚未计算韦尔奇检验力。"
        },
        {
          "vi": "Để lập kế hoạch cho tình huống ấy, có thể mô phỏng hai dãy điểm theo các phân phối đã biện minh, áp quy tắc vắng thi và chạy đúng phép kiểm định sẽ dùng. Ghi hạt giống ngẫu nhiên, số lần lặp và số lần thủ tục không trả được kết quả. Với mười nghìn lượt độc lập và tỷ lệ bác bỏ gần 0,80, sai số chuẩn do mô phỏng xấp xỉ căn của 0,80 nhân 0,20 chia mười nghìn, tức 0,004. Chênh vài phần nghìn có thể chỉ là nhiễu tính toán.",
          "en": "Simulate two justified score distributions, impose absence rules and run the intended test. Record seed, replications and failures. For ten thousand independent runs near 0.80, Monte Carlo standard error is the square root of 0.80 times 0.20 divided by ten thousand, or 0.004. Differences of a few thousandths may be simulation noise.",
          "zh": "可按有依据的分布模拟两组分数，施加缺考规则，运行拟用检验。记录随机种子、重复次数和失败次数。一万次独立重复、拒绝率近0.80时，模拟标准误为0.80乘0.20除以一万后开方，即0.004。千分之几的差别可能只是模拟噪声。"
        },
        {
          "vi": "Cần chạy cả trường hợp hai trung bình bằng nhau để kiểm tra mức bác bỏ khi không có chênh lệch. Một quy trình có vẻ mạnh ở bốn điểm có thể cũng bác bỏ quá thường xuyên ở không điểm. Đặc biệt, nếu AI đề xuất xem kết quả sau mỗi lớp rồi dừng ngay khi đạt ý nghĩa, hãy mô phỏng cả chuỗi lần nhìn đó. Công thức một lần kiểm định ở cuối kỳ không mô tả được quy tắc dừng phụ thuộc vào kết quả (Simmons et al., 2011).",
          "en": "Also simulate equal means to check null rejection. A procedure strong at four points may reject too often at zero. If AI proposes checking after each class and stopping at significance, simulate that entire sequence. A single end-term test cannot represent outcome-dependent stopping (Simmons et al., 2011).",
          "zh": "也要模拟均值相等时的拒绝率。四分时看似很强的程序在零分时也可能拒绝过多。若AI建议每班结束就查看并在显著时停止，应模拟整个查看过程。期末一次检验无法描述依结果停止的规则 (Simmons et al., 2011)。"
        }
      ],
      "leadAnswer": {
        "vi": "Một bảng tính đúng có thể phục vụ sai mô hình. Nếu cách dạy mới giúp sinh viên yếu nhiều hơn sinh viên khá, độ phân tán cuối kỳ có thể đổi. Khi đó cần xét riêng hai phương sai và cách phân bổ người học trước khi giữ con số cũ.",
        "en": "Correct arithmetic can serve the wrong model. If weaker students benefit more, end-term spread may change. Reconsider both variances and allocation before keeping the count.",
        "zh": "算术正确也可能用错模型。若基础较弱者获益更多，期末离散程度可能改变。保留原人数前须分别考虑两组方差和分配。"
      }
    },
    {
      "id": "study-20-6",
      "heading": {
        "vi": "Từ bằng chứng công bố đến giả định địa phương",
        "en": "From published evidence to local assumptions",
        "zh": "从已发表证据到本地假设"
      },
      "paragraphs": [
        {
          "vi": "Bài viết tổng hợp có chủ đích các công trình tính mẫu, nghiên cứu phương pháp về chọn lọc kết quả, tài liệu phần mềm và hướng dẫn diễn giải. Chúng tôi chọn những nguồn có thể thay đổi một quyết định trong kế hoạch, từ định nghĩa d đến cách báo cáo kết quả âm tính. Khi chỉ tiếp cận tóm tắt, phát biểu giới hạn ở nội dung nêu rõ trong đó. Không có bước gộp tác động của các môn học khác nhau để dự báo điểm tại trường.",
          "en": "This purposive synthesis combines planning studies, selection research, software papers and interpretation guides that change a decision from defining d to reporting null findings. Abstract-only claims stay within explicit statements. We do not pool effects across subjects to predict school scores.",
          "zh": "本文有目的地综合样本规划、结果选择、软件和解释指南，选择能改变从定义d到报告阴性结果等决策的资料。仅见摘要时只用明确陈述。未跨学科合并效应来预测本校成绩。"
        },
        {
          "vi": "Button và cộng sự dùng 49 phân tích gộp trong khoa học thần kinh để khảo sát công suất, với con số trung vị thường được dẫn khoảng 21%. Ước lượng dựa vào mức tác động tham chiếu từ các phân tích gộp. Nếu nghiên cứu nhỏ có kết quả yếu ít được công bố, chính mức tham chiếu có thể lạc quan. Con số này minh họa sự phụ thuộc vào bằng chứng bên ngoài. Nó không cho biết xác suất thành công của chương trình đọc bảng và cũng không thay thế lựa chọn bốn điểm (Button et al., 2013).",
          "en": "Button and colleagues examined 49 neuroscience meta-analyses with a widely cited median power near 21%. Estimates depend on reference effects from those syntheses. Underpublication of weak small studies may make the reference optimistic. This illustrates dependence on external evidence without predicting program success or replacing the four-point choice (Button et al., 2013).",
          "zh": "Button等考察49项神经科学荟萃分析，常被引用的检验力中位数约21%。估计依赖合并效应作为参照。若弱结果的小研究较少发表，参照可能偏乐观。该数字说明对外部证据的依赖，无法预测课程成功或替代四分选择 (Button et al., 2013)。"
        },
        {
          "vi": "Bakker và cộng sự kết hợp mô phỏng với việc xem xét 13 phân tích gộp chứa 281 nghiên cứu tâm lý học. Nhóm báo cáo dấu hiệu thiên lệch hoặc thừa kết quả có ý nghĩa ở bảy phân tích. Dấu hiệu ở cấp tập hợp không xác định động cơ của từng tác giả. So với câu hỏi công suất ở công trình trước, ở đây trọng tâm là quá trình tạo ra tập kết quả mà người lập kế hoạch tương lai có thể nhìn thấy. Hai câu hỏi nối với nhau khi chọn d (Bakker et al., 2012).",
          "en": "Bakker and colleagues combined simulations with 13 meta-analyses of 281 psychology studies. Seven showed indications of bias or excess significance. Aggregate signals cannot establish individual intent. Where the previous study examined power, this one addresses production of the visible literature. The issues connect when choosing d (Bakker et al., 2012).",
          "zh": "Bakker等结合模拟与13项涵盖281个心理学研究的荟萃分析。七项出现偏差或显著结果过多的迹象。整体信号不能判定个人动机。前文研究检验力，此处侧重可见文献如何形成。选择d时两者相连 (Bakker et al., 2012)。"
        },
        {
          "vi": "Ngay trong một chương trình có lợi, vài lớp nhỏ có thể cho kết quả ngược chiều. Nếu chỉ chọn báo cáo đạt ý nghĩa trong số đó, độ lớn tuyệt đối được chọn có thể vượt xa giá trị thật. Phân tích nguy cơ sai dấu và phóng đại độ lớn yêu cầu đưa vào các mức tác động hợp lý từ bên ngoài. Hãy yêu cầu AI tạo thêm một cột ghi mức nào còn khả dĩ khi loại nghiên cứu có kết quả lớn nhất và giải thích nguồn cho từng mức (Gelman & Carlin, 2014).",
          "en": "Even beneficial programs can reverse direction in small classes. Selecting significant results may exaggerate absolute magnitude. Assessing sign and magnitude errors needs externally plausible effects. Ask AI to add a column of values still plausible after excluding the largest study result and justify each source (Gelman & Carlin, 2014).",
          "zh": "有效课程在个别小班也可能出现反向结果。只选显著者可能夸大绝对幅度。评估方向和幅度错误须用外部合理效应。请AI增加一栏，列出排除最大结果后仍合理的数值并交代依据 (Gelman & Carlin, 2014)。"
        }
      ],
      "leadAnswer": {
        "vi": "Các nghiên cứu về công suất thấp cảnh báo điều gì có thể xảy ra khi chỉ đọc kết quả nổi bật. Để chọn đầu vào cho trường, cần biết tác động nào có cơ hội được công bố và mức độ giống nhau giữa phép đo cũ với bài thi mới.",
        "en": "Low-power studies warn about reading only striking results. For local inputs ask which effects reach publication and how closely earlier measures match the new test.",
        "zh": "低检验力研究警示只读突出结果的风险。选择本校输入时要问哪些效应有机会发表，旧测量与新考试有多相似。"
      }
    },
    {
      "id": "study-20-7",
      "heading": {
        "vi": "Khóa kế hoạch và đọc kết quả chưa rõ",
        "en": "Fixing the plan and interpreting uncertainty",
        "zh": "锁定计划与解读不确定结果"
      },
      "paragraphs": [
        {
          "vi": "Một bản ghi cho kịch bản cơ sở có thể ấn định tuyển 118 người mỗi nhóm, phân ngẫu nhiên cân bằng, kiểm tra sau một tuần và chấm theo cùng đáp án. Ghi rõ điều kiện tham gia, cách giải quyết bài trùng, thời hạn thi bù và ai có quyền xem điểm khi tuyển chưa xong. Quy định trước sẽ báo cáo chênh lệch mới trừ cũ, khoảng tin cậy 95% và kiểm định hai phía gộp phương sai theo giả định mô phỏng. Nếu thực địa đòi hỏi Welch, tính lại trước khi chốt.",
          "en": "A baseline record might set 118 recruits per group, balanced random assignment, one-week testing and common scoring. Specify eligibility, duplicates, makeup deadlines and score access during recruitment. Prespecify new minus old, a 95% interval and two-sided pooled testing under the simulated assumptions. Recalculate before commitment if practice calls for Welch.",
          "zh": "基准记录可定每组招118人，均衡随机分配，一周后统一评分。写明资格、重复卷、补考期限和招募期成绩权限。预定报告新减旧、95%置信区间及模拟假设下双侧合并方差检验。若实际需韦尔奇检验，应定稿前重算。"
        },
        {
          "vi": "Với người thiếu điểm, lập bảng theo nhóm và lý do. Nếu báo cáo chính chỉ dùng người có điểm theo giả định việc thiếu độc lập với điểm trong từng nhóm, nói rõ giả định ấy và thử kịch bản người vắng có điểm trung bình thấp hơn. Cộng số dự phòng chỉ giúp bù số lượng. Nó không phục hồi kết quả của người tránh thi vì thấy bài quá khó. Nếu lý do vắng khác nhau rõ giữa hai nhóm, cần xem lại diễn giải cho toàn bộ người được phân.",
          "en": "Tabulate missing scores by arm and reason. If primary available-case analysis assumes missingness independent of scores within arms, state it and try lower absentee means. Extra enrollment restores counts alone. It cannot recover outcomes for students avoiding difficult tests. Different absence reasons warrant revisiting inference for all assigned.",
          "zh": "按组和原因列缺失。若主要分析仅用有成绩者且假定组内缺失与成绩独立，应明说并尝试缺考者均分更低的情形。多招只能补人数，无法恢复因题难而避考者的成绩。缺考原因明显不同时须重审全体分组者的推断。"
        },
        {
          "vi": "Giả sử báo cáo cuối có chênh lệch một điểm và khoảng tin cậy 95% từ âm hai đến bốn điểm. Kết quả không có ý nghĩa thống kê (statistically non-significant result) này vẫn tương thích với lợi ích sát mức nhóm quan tâm. Hãy đọc cả hai đầu khoảng và các giả định tạo ra khoảng đó. Tính công suất hậu nghiệm (post hoc power) bằng cách thế chính một điểm quan sát vào công thức sẽ lặp lại thông tin từ thống kê kiểm định trong thiết kế cố định (Cumming, 2014; Hoenig & Heisey, 2001).",
          "en": "Suppose the final estimate is one point with a 95% interval from minus two to four. This statistically non-significant result remains compatible with gains near the target. Read both limits and assumptions. Computing post hoc power by inserting the observed one point repeats test-statistic information in this fixed design (Cumming, 2014; Hoenig & Heisey, 2001).",
          "zh": "设最终差一分，95%置信区间从负二到四。这个统计不显著结果仍与接近目标的收益相容。应看两端及其假设。将观察到的一分代入计算事后功效，在固定设计中会重复检验统计量的信息 (Cumming, 2014; Hoenig & Heisey, 2001)。"
        },
        {
          "vi": "Nếu câu hỏi là hai cách có đủ gần nhau để chọn cách ít tốn kém, hãy xác định trước cả giới hạn thiệt hại và lợi ích có thể xem nhẹ. Với hai kiểm định một phía cùng mức 0,05 theo cách thông dụng, kiểm tra khoảng 90% tương ứng có nằm hoàn toàn trong hai biên hay không. Khoảng 95% chạm bốn điểm ở trên tự nó chưa trả lời phép kiểm tra này. Mục tiêu tương đương cần kế hoạch cỡ mẫu riêng và lý do lựa chọn từng biên (Lakens et al., 2018; Lakens, 2017).",
          "en": "If asking whether methods are close enough to choose the cheaper one, prespecify negligible harm and benefit bounds. For the usual two one-sided tests at 0.05 each check whether the corresponding 90% interval lies wholly inside. The 95% interval touching four does not itself answer that test. Equivalence needs its own sample plan and justified bounds (Lakens et al., 2018; Lakens, 2017).",
          "zh": "若问两方法是否足够接近以选择便宜者，应预定可忽略损失与收益边界。常用双单侧检验各取0.05，看相应90%区间是否完全在界内。上述触及四分的95%区间本身不能回答。等效目标须另做样本规划并论证边界 (Lakens et al., 2018; Lakens, 2017)。"
        },
        {
          "vi": "Trong buổi duyệt cuối, chỉ gửi cho trợ lý các giả định mô phỏng và yêu cầu trả lại bảng đầu vào kèm đơn vị. Người phụ trách đối chiếu từng ô với đề cương đã duyệt, tự chạy lại ở n và n trừ một rồi lưu đầu ra. Danh sách sinh viên, tình trạng vắng và điểm cá nhân cần được xử lý trong phạm vi đồng thuận và quyền truy cập. Một kế hoạch có thể tái lập từ những tham số công khai mà không cần tiết lộ ai đã đăng ký (Meyer, 2018).",
          "en": "At review send only simulated assumptions and request an input table with units. Compare every entry with the protocol, rerun at n and n minus one and save outputs. Handle rosters, absence and scores under consent and access limits. Public parameters can reproduce planning without identifying enrollees (Meyer, 2018).",
          "zh": "终审只发送模拟假设，要求返回带单位的输入表。负责人逐格对照方案，在n和n减一处重跑并保存。名单、缺考和成绩须按同意及权限处理。公开参数即可复算计划，无须透露报名者 (Meyer, 2018)。"
        },
        {
          "vi": "Câu trả lời gửi nhà trường vì thế cần kèm điều kiện. Hai trăm là số kết quả cần phân tích theo mô hình cơ sở, chia đều hai nhóm. Nếu giữ được trung bình 85%, dự trù tuyển 236 người đã đồng ý tham gia. Muốn tính số thư mời, còn cần tỷ lệ đủ điều kiện và chấp nhận lời mời. Chưa có hai tỷ lệ ấy thì nên để trống ô liên hệ ban đầu và ghi rõ ai sẽ cung cấp thông tin.",
          "en": "The school needs a conditional answer. Two hundred analyzed outcomes split equally meet the baseline model. At 85% expected retention budget for 236 consenting enrollees. Invitations still require eligibility and acceptance rates. Leave initial contacts blank until those arrive and name who will supply them.",
          "zh": "给学校的回答应带条件。基准模型需两组均分的两百份分析结果。预计保留85%时，计划招236名同意参加者。邀请数仍需合格率和接受率。资料未齐时初次联系数留空并注明提供者。"
        }
      ],
      "leadAnswer": {
        "vi": "Một kế hoạch phân tích đăng ký trước (preregistered analysis plan) cần đủ chi tiết để người khác biết khi nào dừng tuyển và cách tính kết quả chính. Ghi riêng thay đổi sau khi xem điểm để người đọc phân biệt dự đoán ban đầu với phân tích khám phá (Munafò et al., 2017; Nosek et al., 2018).",
        "en": "A preregistered analysis plan should let others identify recruitment stopping and primary computation. Record changes after viewing scores separately so readers can distinguish predictions from exploration (Munafò et al., 2017; Nosek et al., 2018).",
        "zh": "预注册分析计划应让别人知道何时停止招募及如何计算主要结果。查看成绩后的改动另记，区分原预测与探索 (Munafò et al., 2017; Nosek et al., 2018)。"
      }
    }
  ],
  "words": 3579
};

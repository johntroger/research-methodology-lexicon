export default {
  "abstract": {
    "vi": "Một địa phương cân nhắc mua phần mềm luyện đọc sau khi AI báo mức tăng trung bình ba điểm. Câu hỏi đầu tư đòi hỏi phân biệt tác động trung bình với tác động thực có thể gặp ở nơi mới. Chuyên khảo bắt đầu sau sàng lọc, đối chiếu nghiên cứu phương pháp với các phân tích gộp đã công bố và dựng lại từng bước bằng hai mươi nghiên cứu mô phỏng. Người đọc kiểm tra tính độc lập của từng hàng, dựng biểu đồ rừng, tính phương sai giữa các nghiên cứu và thử thay giả định về độ chính xác. Trong ví dụ, khoảng tin cậy theo chuẩn cho trung bình ngẫu nhiên từ 1,51 đến 4,49 điểm, trong khi khoảng dự báo xấp xỉ từ −3 đến 9 điểm. Mức tăng tối thiểu hai điểm vì thế chưa được bảo đảm. Dự báo còn đòi hỏi địa phương mới có điều kiện so sánh được với nơi đã khảo sát. Bài đề xuất kiểm tra thông tin triển khai trước khi quyết định.",
    "en": "A district considers reading software after AI reports a mean gain of three points. Investment requires distinguishing a mean from the true effect possible locally. Starting after screening, this monograph compares methods with published syntheses and reconstructs each step using twenty simulated studies. Readers audit independence, draw a forest plot, compute between-study variance and vary precision assumptions. The normal confidence interval for the random-effects mean is 1.51 to 4.49 points while the approximate prediction interval spans −3 to 9. A minimum gain of two points remains uncertain. Prediction also requires a comparable setting. We recommend checking implementation conditions before deciding.",
    "zh": "AI报告平均增益三分后，某地区考虑采购阅读软件。投资须区分平均效应与当地可能的真实效应。本文从筛选后开始，对照方法文献和已发表合并分析，用二十项模拟研究逐步重建。读者核查独立性、画森林图、计算研究间方差并改变精度假设。随机效应均值的正态置信区间为1.51至4.49分，预测区间约−3至9分。最低增益两分仍无保证。预测也要求当地情境可比。建议决策前核查实施条件。"
  },
  "sections": [
    {
      "id": "study-22-2",
      "heading": {
        "vi": "Mỗi dòng có đại diện cho một nghiên cứu độc lập?",
        "en": "Does each row represent an independent study?",
        "zh": "每行都代表一项独立研究吗？"
      },
      "paragraphs": [
        {
          "vi": "Tạo cột mã dự án riêng với cột mã bài báo. Một nhóm có thể đăng kết quả sau ba tháng trong kỷ yếu rồi công bố điểm cuối năm của cùng học sinh trên tạp chí. Đảo lại, một bài báo có thể mô tả hai thử nghiệm ở hai tỉnh độc lập. Nếu AI dùng số định danh bài báo làm khóa duy nhất, cả hai tình huống đều dễ bị xử lý sai. Lưu vị trí bảng, số trang, đơn vị phân nhóm và khoảng thời gian tuyển để người khác kiểm tra quyết định gộp hồ sơ (Page et al., 2021).",
          "en": "Separate project and publication identifiers. One team may report three months in proceedings and year-end results for the same children in a journal. Conversely one paper can report independent trials in two provinces. AI keyed only to publication IDs can mishandle both. Record table, page, assignment unit and recruitment window for audit (Page et al., 2021).",
          "zh": "分开项目号与论文号。同批学生的三个月结果可能见于会议论文，年终结果另发期刊。反之，一篇论文可含两省独立试验。AI只按论文号处理可能两种都错。保留表号、页码、分配单位和招募期以供核查 (Page et al., 2021)。"
        },
        {
          "vi": "Quy ước trong bài là lấy điểm cuối kỳ sau mười hai tuần ở nhóm được giao phần mềm trừ nhóm học như thường lệ. Điểm cao hơn biểu thị đọc tốt hơn. Nếu một báo cáo ghi số lỗi trên một trăm từ, nhân âm một có thể đổi chiều nhưng đơn vị vẫn là số lỗi. Không được âm thầm gắn nhãn điểm đọc cho cột ấy. Hãy chuyển dòng sang bảng chờ và tìm quy tắc quy đổi có căn cứ hoặc trình bày kết quả riêng với đúng tên gọi.",
          "en": "Use final scores after twelve weeks, assigned software minus usual instruction. Higher is better. Negating errors per hundred words reverses direction but leaves error units. Avoid silently labeling this reading points. Set the row aside pending justified conversion or report it separately in its own units.",
          "zh": "本文取十二周末软件分配组减常规组，高分表示读得好。每百词错误数乘负一能反向，单位仍是错误数。不可直接改称阅读分。应暂存该行，寻找有依据的换算或按原单位另报。"
        },
        {
          "vi": "Một dòng ghi trung bình 74 và 71 chưa đủ cho trọng số. Cần sai số chuẩn của chênh lệch hoặc dữ liệu đủ để dựng lại. Với hai mẫu độc lập đơn giản, có thể cộng hai phương sai mẫu sau khi mỗi phương sai đã chia cho số học sinh tương ứng rồi lấy căn. Nếu nhà nghiên cứu phân ngẫu nhiên theo lớp, cách tính ấy bỏ qua việc trẻ trong cùng lớp chia sẻ giáo viên. Hãy tìm ước lượng đã xử lý sự phụ thuộc ở cấp lớp cùng sai số chuẩn tương ứng.",
          "en": "Means of 74 and 71 cannot supply a weight. Obtain the difference standard error or inputs. For two simple independent samples sum each sample variance divided by its student count and take the square root. Classroom assignment makes this ignore shared teachers. Seek the class-adjusted estimate with its matching standard error.",
          "zh": "仅有均分74和71无法加权。须找差值标准误或计算资料。两个简单独立样本可将各组方差除以人数后相加开方。按班随机时这会忽略共用教师。应找考虑班内相关的估计及配套标准误。"
        },
        {
          "vi": "Một trường có thể cho mỗi trẻ thử cả hai phương pháp theo hai thứ tự. Khi đó chênh lệch trên cùng trẻ phụ thuộc vào tương quan giữa hai lần đo. Một nghiên cứu khác có thể dùng chung một nhóm đối chứng cho hai phiên bản phần mềm. Việc chép nguyên nhóm này vào hai hàng làm nó có tiếng nói quá lớn nếu phân tích coi hai hàng độc lập. Có thể chọn trước một đối chiếu theo câu hỏi chính hoặc dùng mô hình giữ lại quan hệ giữa các ước lượng (Curtin, 2017; van Houwelingen et al., 2002).",
          "en": "A school may try both methods per child in two orders. Within-child differences depend on repeated-score correlation. Elsewhere two versions share a control. Copying that control into independent rows gives it undue influence. Prespecify one relevant contrast or model dependence between estimates (Curtin, 2017; van Houwelingen et al., 2002).",
          "zh": "学校可能让儿童按两种顺序都试两法。同一儿童差值取决于重复测量相关。两版软件也可能共用对照。把对照复制进两行并视为独立会给它过大影响。可预定一个主要比较或建模估计之间的依赖 (Curtin, 2017; van Houwelingen et al., 2002)。"
        },
        {
          "vi": "Cuối cùng hãy hỏi các dòng có cùng cơ sở suy luận không. Một tỉnh bốc thăm trường nhận hỗ trợ, tỉnh khác cho trường có giáo viên tích cực tự đăng ký. Cùng ghi chênh lệch ba điểm vẫn có thể chứa mức chọn lọc khác nhau. Trước khi cho AI gộp mọi hàng có cùng tiêu đề cột, tách thiết kế, ghi cách kiểm soát khác biệt ban đầu và xem thử kết luận khi chỉ dùng các thử nghiệm phù hợp. Ví dụ sau giả định đã giải quyết các vấn đề ấy (Verde & Ohmann, 2015).",
          "en": "Ask whether rows support comparable inferences. One province randomizes schools while another lets motivated teachers volunteer. The same three points can reflect different selection. Separate designs, document baseline adjustment and check conclusions in eligible trials alone before pooling matching columns. The example assumes these issues resolved (Verde & Ohmann, 2015).",
          "zh": "还要问各行推断基础是否相同。一省抽签，另一省允许积极教师自愿报名。同样三分可能包含不同选择。先分设计、记录基线调整，只用适合的试验检查结论，再合并同名列。下例假定这些问题已解决 (Verde & Ohmann, 2015)。"
        }
      ],
      "leadAnswer": {
        "vi": "Hãy bắt đầu bằng cách chọn một dòng và lần ngược tới bảng gốc. Để chấp nhận dòng ấy, người kiểm tra phải xác định được hai nhóm nào được so, vào lúc nào, theo thang nào và sai số chuẩn đi kèm đã tính đến thiết kế lấy mẫu hay chưa.",
        "en": "Trace one row back to its source table. To accept it identify the two groups, time, scale and whether its standard error accounts for the sampling design.",
        "zh": "先把一行追溯至原表。接受之前须确认比较组别、时间、量表及标准误是否考虑抽样设计。"
      }
    },
    {
      "id": "study-22-3",
      "heading": {
        "vi": "Dựng biểu đồ trước khi xem con số gộp",
        "en": "Plot the studies before reading the summary",
        "zh": "先画研究，再读汇总"
      },
      "paragraphs": [
        {
          "vi": "Nhập mười số sau vào cột hiệu ứng theo thứ tự mã từ 01 đến 10, gồm −2, −1, 0, 1, 2, 4, 5, 6, 7 và 8. Với mã từ 11 đến 20 nhập lại cùng dãy. Gán sai số chuẩn hai điểm cho mỗi dòng. Các dòng được mô phỏng là độc lập dù trùng số, giống như hai địa bàn tình cờ báo cùng một ước lượng đã làm tròn. Không thêm một dòng ba điểm ở giữa. Nó sẽ làm sai số lượng nghiên cứu.",
          "en": "Enter −2, −1, 0, 1, 2, 4, 5, 6, 7 and 8 for IDs 01 through 10. Repeat for 11 through 20. Give every row standard error two. The simulated rows are independent despite ties, like sites reporting identical rounded estimates. Adding three in the middle would corrupt the study count.",
          "zh": "编号01至10依次输入−2、−1、0、1、2、4、5、6、7、8。11至20重复该序列。每行标准误二分。模拟行独立，数值重复如不同地点恰报相同舍入估计。中间不要加三，否则研究数会错。"
        },
        {
          "vi": "Để dựng một thanh ngang, lấy giá trị giữa cộng và trừ 1,96 lần sai số chuẩn. Nghiên cứu đầu tiên trải từ −5,92 tới 1,92. Nghiên cứu cuối trải từ 4,08 tới 11,92. Đây là các khoảng tin cậy xấp xỉ 95% theo chuẩn với sai số chuẩn được xem như đã biết. Nếu phần mềm vẽ thanh đầu có chiều dài một nửa thanh cuối, hãy kiểm tra cột đã nhập có trộn phương sai với sai số chuẩn hay có một ô bị hiểu thành văn bản.",
          "en": "Draw each bar by adding and subtracting 1.96 standard errors. The first spans −5.92 to 1.92 and the last 4.08 to 11.92. These approximate 95% normal intervals treat standard errors as known. If the first bar is half the last, check mixed variances and standard errors or text cells.",
          "zh": "横线用中心值加减1.96个标准误。首项从−5.92到1.92，末项从4.08到11.92。近似95%正态区间把标准误视为已知。若首条只有末条一半长，应查是否混用方差与标准误，或单元格被当作文本。"
        },
        {
          "vi": "Tám thanh của các mã 07 đến 10 và 17 đến 20 đều nằm bên phải số không. Hai thanh nữa ở mã 06 và 16 chỉ vừa qua số không vì cận dưới bằng 0,08. Mười thanh còn lại chạm hoặc cắt đường không. Nếu chỉ đếm công trình có kết quả dương rõ rồi chia cho hai mươi, ta đã thay câu hỏi về mức tăng bằng câu hỏi về số lần một thủ tục kiểm định vượt ngưỡng. Hai cách đọc có thể cho quyết định khác nhau.",
          "en": "Eight bars for 07 through 10 and 17 through 20 lie right of zero. Two more at 06 and 16 barely clear it with lower limits of 0.08. The other ten include zero. Counting clearly positive studies over twenty substitutes threshold crossings for gain magnitude. Decisions can differ.",
          "zh": "07至10与17至20的八条线都在零右侧。06和16的下限为0.08，勉强越过。另十条含零。仅数显著为正者除以二十，会把增益大小换成超过检验门槛的次数，决策可能不同。"
        }
      ],
      "leadAnswer": {
        "vi": "Biểu đồ rừng (forest plot) đặt mỗi chênh lệch lên cùng một trục với khoảng bất định của nó. Hãy dùng hình để phát hiện chiều điểm bị đảo, hàng thiếu độ chính xác và những cụm kết quả cần trở lại hồ sơ kiểm tra (Lewis & Clarke, 2001).",
        "en": "A forest plot puts differences and their uncertainty on one axis. Look for reversed direction, imprecise rows and clusters requiring a return to records (Lewis & Clarke, 2001).",
        "zh": "森林图把各差值及其不确定性放在同一轴上。用它查方向颠倒、精度低的行和需要回看档案的聚集 (Lewis & Clarke, 2001)。"
      }
    },
    {
      "id": "study-22-4",
      "heading": {
        "vi": "Vì sao cùng trung bình lại có hai sai số chuẩn?",
        "en": "Why can the same mean have two standard errors?",
        "zh": "为何相同均值有两种标准误？"
      },
      "paragraphs": [
        {
          "vi": "Trong cách hiểu có một tác động chung, mỗi nghiên cứu chỉ dao động quanh cùng một giá trị do sai số lấy mẫu. Dùng nghịch đảo phương sai trong nghiên cứu làm trọng số, ta có hai mươi trọng số bằng một phần tư. Tổng bằng năm. Tử số là tổng sáu mươi điểm chia bốn, tức mười lăm. Trung bình có trọng số bằng ba và sai số chuẩn bằng căn của một phần năm, gần 0,447. Khoảng theo chuẩn từ 2,12 đến 3,88 có vẻ rất thuận lợi cho quyết định đầu tư.",
          "en": "Under a common effect studies fluctuate around one value through sampling error. Inverse within-study variances give twenty weights of one quarter, totaling five. The numerator is sixty divided by four, or fifteen. The weighted mean is three and its standard error the square root of one fifth, about 0.447. A normal interval of 2.12 to 3.88 looks favorable for investment.",
          "zh": "共同效应下各研究仅因抽样误差围绕同一值波动。研究内方差倒数给二十个四分之一权重，和为五。分子六十除四为十五。加权均值三，标准误为五分之一开方约0.447。正态区间2.12至3.88看似很支持投资。"
        },
        {
          "vi": "Hãy kiểm tra xem mức dao động có phù hợp với câu chuyện trên. Tính dị biệt giữa các nghiên cứu (heterogeneity) liên quan đến phần khác nhau vượt ra ngoài biến động lấy mẫu. Lấy hiệu từng dòng so với ba, bình phương rồi cộng. Mỗi độ lệch tuyệt đối từ một đến năm xuất hiện bốn lần. Tổng bằng bốn lần tổng của 1, 4, 9, 16 và 25, tức 220. Nhân trọng số một phần tư cho thống kê Q bằng 55 với 19 bậc tự do khi dùng mô hình chung (Higgins & Thompson, 2002; Higgins et al., 2003).",
          "en": "Check whether the dispersion suits this account. Between-study heterogeneity concerns variation beyond sampling. Square deviations from three and add. Each absolute deviation from one to five occurs four times. Four times the sum of 1, 4, 9, 16 and 25 yields 220. Weighting by one quarter gives Q of 55 with 19 degrees of freedom under the common model (Higgins & Thompson, 2002; Higgins et al., 2003).",
          "zh": "检查离散是否符合上述解释。研究间异质性涉及超出抽样波动的差别。各行减三后平方求和。一至五的绝对偏差各出现四次。1、4、9、16、25之和乘四为220。乘四分之一得共同模型下Q为55，自由度19 (Higgins & Thompson, 2002; Higgins et al., 2003)。"
        },
        {
          "vi": "Thống kê I bình phương (I-squared) thường được tính bằng cách lấy Q trừ số bậc tự do rồi chia cho Q, chặn dưới ở không khi Q dương. Ở đây có 36 chia 55, khoảng 65,5%. Cách diễn đạt rằng 65,5% trường được hưởng lợi là sai đơn vị. Chỉ số tóm tắt sự không nhất quán tương đối trong các ước lượng. Nếu các trường tăng số học sinh và làm sai số chuẩn nhỏ đi, tỷ lệ này có thể tăng dù độ phân tán thực giữa địa phương vẫn vậy (Borenstein et al., 2017; von Hippel, 2015).",
          "en": "The I-squared statistic commonly takes Q minus degrees of freedom divided by Q, floored at zero for positive Q. Here 36 over 55 is about 65.5%. Saying 65.5% of schools benefit confuses units. It summarizes relative inconsistency. Larger student samples and smaller standard errors can raise it with unchanged true dispersion (Borenstein et al., 2017; von Hippel, 2015).",
          "zh": "I平方统计量常用Q减自由度再除以Q，Q为正时负值截为零。此处36除55约65.5%。说65.5%的学校受益混淆了单位。它概括相对不一致性。学生样本增大、标准误变小，即使真实离散不变也可能上升 (Borenstein et al., 2017; von Hippel, 2015)。"
        },
        {
          "vi": "Phương sai giữa các nghiên cứu (between-study variance) ký hiệu τ² đo trên đơn vị điểm bình phương. Với mọi phương sai lấy mẫu bằng bốn, ta có thể ước lượng bằng phương sai mẫu của hai mươi hiệu ứng trừ bốn, chặn tại không. Kết quả 220 chia 19 trừ bốn bằng khoảng 7,579. Căn bậc hai là 2,753 điểm. Nếu báo cáo gọi 7,579 là mức lệch điển hình tính bằng điểm, hãy yêu cầu sửa cả đơn vị và phần giải thích cho người ra quyết định (DerSimonian & Laird, 1986; Viechtbauer, 2005).",
          "en": "Between-study variance τ² uses squared points. With sampling variances all four, estimate it by the sample variance of twenty effects minus four, bounded below by zero. The result 220 over 19 minus four is about 7.579. Its root is 2.753 points. If 7.579 is described as typical deviation in points, correct both units and interpretation (DerSimonian & Laird, 1986; Viechtbauer, 2005).",
          "zh": "研究间方差τ²单位是分的平方。抽样方差均为四时，可用二十项效应样本方差减四，下限零。220除19减四约7.579，开方为2.753分。若报告称7.579为典型偏离分数，应同时改单位和解释 (DerSimonian & Laird, 1986; Viechtbauer, 2005)。"
        },
        {
          "vi": "Đây là trường hợp đặc biệt mà ước lượng hợp lý cực đại hạn chế (restricted maximum likelihood, REML) của mô hình chuẩn chỉ có hằng số cho cùng kết quả với cách trừ trên. Mọi trọng số mới bằng nghịch đảo của 4 cộng 7,579. Trung bình vẫn bằng ba vì tỷ trọng từng dòng vẫn là một phần hai mươi. Sai số chuẩn mới bằng căn của 11,579 chia hai mươi, khoảng 0,761. Khoảng tin cậy theo chuẩn cho trung bình trở thành 1,51 đến 4,49 và nay chứa cả hai điểm (Langan et al., 2019; Veroniki et al., 2016).",
          "en": "This special equal-variance, intercept-only normal model gives the same estimate under restricted maximum likelihood (REML). Each new weight is the reciprocal of 4 plus 7.579. Shares remain one twentieth, so the mean stays three. Its new standard error is the square root of 11.579 divided by twenty, about 0.761. The normal confidence interval for the mean becomes 1.51 to 4.49 and now includes two (Langan et al., 2019; Veroniki et al., 2016).",
          "zh": "在这一等方差且仅有截距的正态模型特例中，限制性极大似然估计（REML）结果相同。新权重都是4加7.579的倒数。各占二十分之一，均值仍为三。新标准误为11.579除二十后开方，约0.761。均值正态置信区间变为1.51至4.49，现在包含两分 (Langan et al., 2019; Veroniki et al., 2016)。"
        },
        {
          "vi": "Nếu có một nghiên cứu rất chính xác bên cạnh nhiều nghiên cứu nhỏ, việc cộng cùng một lượng vào mẫu số của mọi trọng số sẽ làm các tỷ trọng gần nhau hơn. Trung bình lúc ấy cũng có thể dịch chuyển. Cần đọc lại đặc điểm của các nghiên cứu được tăng ảnh hưởng tương đối, nhất là khi chỉ trường có nhân viên hỗ trợ riêng mới đủ sức tổ chức thử nghiệm nhỏ. Đổi mô hình vì thấy khoảng nào dễ thuyết phục hội đồng hơn sẽ làm mất ý nghĩa của phép so sánh (Borenstein et al., 2010).",
          "en": "When one precise study sits beside smaller ones, adding a common amount to weight denominators makes shares more equal. The mean may shift. Revisit studies gaining relative influence, especially if only schools with dedicated staff can conduct small trials. Choosing whichever interval persuades the board undermines the comparison (Borenstein et al., 2010).",
          "zh": "若一项精确研究旁有多项小研究，各分母同加一数会拉近权重份额，均值也可能改变。须回看相对影响上升的研究，尤其只有配专人的学校才做得起小试验时。按哪个区间易说服委员会来选模型，会破坏比较意义 (Borenstein et al., 2010)。"
        }
      ],
      "leadAnswer": {
        "vi": "So sánh mô hình tác động cố định và tác động ngẫu nhiên (fixed-effect and random-effects models) bắt đầu từ đại lượng muốn mô tả. Nếu cho phép tác động thực thay đổi giữa bối cảnh, độ chính xác của trung bình còn phụ thuộc số bối cảnh độc lập đã quan sát (Borenstein et al., 2010).",
        "en": "Comparing fixed-effect and random-effects models starts with the target. Allowing true effects to vary by setting makes precision of the mean depend also on how many independent settings we observe (Borenstein et al., 2010).",
        "zh": "比较固定效应与随机效应模型要从目标量出发。若真实效应随环境变化，均值精度还取决于观察到多少独立环境 (Borenstein et al., 2010)。"
      }
    },
    {
      "id": "study-22-5",
      "heading": {
        "vi": "Đặt địa phương mới vào phân bố tác động",
        "en": "Putting a new site into the distribution",
        "zh": "把新地点放回分布"
      },
      "paragraphs": [
        {
          "vi": "Chọn công thức minh họa của Higgins và cộng sự, dùng phân vị 0,975 của phân phối t với số bậc tự do bằng số nghiên cứu trừ hai. Ở đây hệ số xấp xỉ 2,101. Cộng phương sai giữa các nơi 7,579 với phương sai của trung bình 0,579 rồi lấy căn. Nhân với hệ số vừa tìm được cho nửa độ rộng khoảng sáu điểm. Lấy ba trừ và cộng sáu được hai đầu xấp xỉ −3 và 9. Các lựa chọn khác về bậc tự do có thể làm hai đầu đổi đi đôi chút (Higgins et al., 2009).",
          "en": "Use the illustrative Higgins and colleagues formula with the 0.975 t quantile on study count minus two degrees of freedom, about 2.101 here. Add between-site variance 7.579 and mean variance 0.579, take the square root and multiply by that quantile. Half-width is about six. Three minus and plus six gives about −3 and 9. Other degrees of freedom can shift endpoints slightly (Higgins et al., 2009).",
          "zh": "采用Higgins等的示例公式，自由度为研究数减二，t分布0.975分位数约2.101。地点间方差7.579与均值方差0.579相加开方再乘该系数，半宽约六。三减六与三加六约为−3和9。其他自由度选择会略改端点 (Higgins et al., 2009)。"
        },
        {
          "vi": "Hãy quay lại câu hỏi về một đợt thử tại địa phương. Nếu chính đợt thử dự kiến có sai số chuẩn hai điểm độc lập với dữ liệu cũ, dự báo cho ước lượng quan sát còn cần cộng thêm bốn vào biểu thức dưới căn. Giữ cùng hệ số để minh họa, nửa độ rộng lúc này khoảng 7,33 điểm. Trong hình chỉ có khoảng cho tác động thực. Nhầm hai loại khoảng có thể khiến người phụ trách coi một kết quả quan sát hơi ngoài khoảng đầu là bằng chứng chương trình vận hành bất thường.",
          "en": "For a local pilot with independent standard error two, predicting its observed estimate requires another four under the root. Holding the multiplier fixed for illustration gives half-width about 7.33. The figure shows only the true-effect prediction. Confusion could make a slightly outlying observed result look like abnormal implementation.",
          "zh": "当地试点若独立标准误为二，预测其观测估计还要在根号内加四。为示意沿用同一系数，半宽约7.33。图中只画真实效应预测。混淆两者可能把稍超前者的观测误判为实施异常。"
        },
        {
          "vi": "Có một cách tự kiểm tra trên hình. Đọc đường số không trước rồi nhìn đường hai điểm do phòng giáo dục đặt ra. Hình thoi của trung bình nằm hoàn toàn bên phải số không nhưng đầu trái vẫn ở dưới mục tiêu. Thanh dự báo dài hơn và cắt cả hai đường. Vì vậy, ngay cả khi chấp nhận mô hình, phát biểu trung bình có xu hướng dương và phát biểu địa phương mới chắc chắn đạt mục tiêu mang sức nặng bằng chứng rất khác nhau.",
          "en": "Read the zero line and then the district’s two-point line. The mean diamond lies right of zero but its left tip falls short of the target. The longer prediction bar crosses both. Even granting the model, evidence for a positive mean differs greatly from evidence of certain local success.",
          "zh": "先看零线，再看地方两分线。均值菱形全在零右边，左端仍低于目标。较长的预测线穿过两线。即使接受模型，平均为正与当地必定达标的证据强度也很不同。"
        },
        {
          "vi": "Để đối chiếu bằng phần mềm, tạo một bảng gồm cột hiệu ứng và cột phương sai với mỗi ô ở cột sau bằng bốn. Trong gói metafor của R, dùng hàm rma với yi là hiệu ứng, vi là phương sai và phương pháp REML. So ba đầu ra là trung bình, sai số chuẩn của trung bình và τ² trước khi gọi hàm dự báo. Ghi phiên bản gói và cách lấy phân vị. Nếu chỉ nhập số hai vào vi, phần mềm sẽ hiểu phương sai bằng hai và cho độ phân tán giữa nơi lớn hơn (Viechtbauer, 2010).",
          "en": "For software comparison make effect and variance columns, the latter all fours. In R’s metafor use rma with yi as effect, vi as variance and REML. Compare the mean, its standard error and τ² before prediction. Record package version and quantile method. Entering two into vi makes variance two and inflates estimated between-site spread (Viechtbauer, 2010).",
          "zh": "复核时建效应和方差列，后者全填四。用R的metafor包rma函数，yi为效应、vi为方差，方法REML。预测前核对均值、均值标准误和τ²。记录包版本与分位数规则。把二填入vi会令方差为二，高估地点间离散 (Viechtbauer, 2010)。"
        }
      ],
      "leadAnswer": {
        "vi": "Khoảng dự báo (prediction interval) cho tác động thực ở một nơi tương tự cần tính cả độ phân tán giữa nơi và sai số khi tìm trung bình. Nó có thể bao gồm kết quả âm ngay khi trung bình được ước lượng khá chắc là dương (Higgins et al., 2009).",
        "en": "A prediction interval for a comparable site’s true effect includes between-site spread and error in the estimated mean. Negative values may appear even when the mean is fairly clearly positive (Higgins et al., 2009).",
        "zh": "相似新地点真实效应的预测区间兼顾地点间离散与均值估计误差。即使均值较明确为正，区间也可能包含负值 (Higgins et al., 2009)。"
      }
    },
    {
      "id": "study-22-6",
      "heading": {
        "vi": "Đối chiếu với những lần gộp thực tế",
        "en": "Checking against actual syntheses",
        "zh": "对照真实合并研究"
      },
      "paragraphs": [
        {
          "vi": "IntHout và cộng sự xem xét các phân tích gộp trong cơ sở Cochrane giai đoạn 2009 đến 2013. Trong 479 phân tích có ý nghĩa theo mô hình ngẫu nhiên và có I² lớn hơn không, 72,4% cho khoảng dự báo 95% tương thích với tác động bằng không hoặc ngược chiều. Mẫu số đã loại những phân tích không thỏa điều kiện. Không thể lấy tỷ lệ trên nhân với hai mươi địa phương để suy ra bao nhiêu nơi sẽ thất bại khi dùng phần mềm đọc (IntHout et al., 2016).",
          "en": "IntHout and colleagues examined Cochrane analyses from 2009 to 2013. Among 479 significant random-effects analyses with I² above zero, 72.4% had 95% prediction intervals compatible with null or opposite effects. The denominator excludes ineligible analyses. Multiplying that percentage by twenty cannot predict how many districts will fail with reading software (IntHout et al., 2016).",
          "zh": "IntHout等考察2009至2013年的Cochrane分析。在随机效应显著且I²大于零的479项中，72.4%的95%预测区间容许零或反向效应。分母排除了不满足条件者。不能把比例乘二十来推算多少地区使用阅读软件会失败 (IntHout et al., 2016)。"
        },
        {
          "vi": "Langan và cộng sự lại biết giá trị sinh dữ liệu vì họ mô phỏng các phân tích gộp, so sánh chín cách ước lượng phương sai trong những tình huống kích thước nghiên cứu bằng nhau hoặc chênh lệch. Kết quả về độ ổn định của suy luận cho trung bình khi dùng cách Hartung–Knapp–Sidik–Jonkman trong nhiều kịch bản không đảm bảo chính ước lượng phương sai sẽ ổn định. Khi đọc một bảng ghi hai mô hình cho trung bình gần nhau, hãy tìm tiếp cột phương sai và khoảng dự báo (IntHout et al., 2014; Langan et al., 2019).",
          "en": "Langan and colleagues knew generating values in simulations comparing nine variance estimators with equal or unequal study sizes. Robust mean inference with Hartung–Knapp–Sidik–Jonkman in many scenarios does not guarantee stable variance estimates. Where two models show similar means, inspect variance and prediction intervals as well (IntHout et al., 2014; Langan et al., 2019).",
          "zh": "Langan等模拟等大和大小不同研究，已知生成值，比较九种方差估计法。许多情形下Hartung–Knapp–Sidik–Jonkman方法对均值推断稳健，不能保证方差估计稳定。两模型均值相近时还要看方差和预测区间 (IntHout et al., 2014; Langan et al., 2019)。"
        },
        {
          "vi": "Veroniki và cộng sự nhận diện mười sáu cách ước lượng phương sai giữa nghiên cứu. Đánh giá của họ cho thấy một quyết định thường bị ẩn khi người phân tích chỉ nói đã chọn tác động ngẫu nhiên. Cần ghi tên cách ước lượng, cách tính khoảng cho trung bình và cách tính khoảng cho nơi mới ở ba ô riêng. Bằng chứng từ các so sánh khác nhau không diễn ra trên cùng một bộ kịch bản nên bài này không xếp hạng toàn bộ phương pháp theo một chỉ tiêu duy nhất (Veroniki et al., 2016).",
          "en": "Veroniki and colleagues identified sixteen between-study variance estimators, exposing a choice hidden by reporting only random effects. Record estimator, mean interval and new-site interval methods separately. Comparisons used different scenarios, precluding a universal ranking by one criterion (Veroniki et al., 2016).",
          "zh": "Veroniki等识别十六种研究间方差估计法，揭示只写随机效应所隐藏的选择。分别记录估计法、均值区间和新地点区间方法。各比较情形不同，本文不按单一指标统一排名 (Veroniki et al., 2016)。"
        },
        {
          "vi": "Có thể thử độ nhạy rất đơn giản trước khi chạy thêm mô hình. Nếu thay sai số chuẩn của mọi dòng từ hai thành ba nhưng giữ nguyên hiệu ứng, phương sai quan sát vẫn là 11,579. Phần quy cho khác biệt thực giảm còn 2,579 vì nay mỗi dòng có phương sai lấy mẫu chín. Trong cấu trúc cân bằng đặc biệt này, sai số chuẩn của trung bình ngẫu nhiên giữ nguyên. Khoảng cho tác động thực ở một nơi mới lại hẹp đi. Đây là bài thử cách phân rã, không phải giấy phép sửa số đã trích.",
          "en": "For sensitivity replace each standard error of two by three holding effects fixed. Observed variance stays 11.579. True variation is assigned 2.579 since sampling variance is now nine. In this special balanced model the random mean standard error is unchanged while the true-effect prediction interval narrows. This probes decomposition without authorizing edits to extracted data.",
          "zh": "敏感性练习中保持效应不变，将标准误二改三。观测方差仍11.579，抽样方差变九，真实差异分得2.579。此平衡特例中随机均值标准误不变，而新地点真实效应预测变窄。这只检验分解，不能据此修改提取值。"
        }
      ],
      "leadAnswer": {
        "vi": "Một dự báo trải qua số không có thể gặp cả trong những tổng quan mà trung bình đạt ý nghĩa thống kê. Muốn hiểu mức phổ biến được báo cáo, hãy đọc điều kiện chọn tập tổng quan và phân biệt việc tính lại khoảng với việc theo dõi địa phương mới.",
        "en": "Prediction can cross zero in reviews with significant means. To understand reported frequency read review selection criteria and distinguish recomputing intervals from observing new sites.",
        "zh": "均值显著的综述也可能预测跨零。理解发生频率要读选择条件，并区分重算区间与追踪新地点。"
      }
    },
    {
      "id": "study-22-7",
      "heading": {
        "vi": "Khi AI phát hiện một nhóm trường đặc biệt",
        "en": "When AI flags a school subgroup",
        "zh": "当AI指出特殊学校群体"
      },
      "paragraphs": [
        {
          "vi": "Phân tích phân nhóm và hồi quy tổng hợp (subgroup analysis and meta-regression) có thể đặt câu hỏi liệu mức tăng có liên hệ với số giờ giáo viên được tập huấn. Phải có dữ liệu số giờ thực ở từng nơi. Nếu AI chia mười dòng có điểm cao vào nhóm được hỗ trợ nhiều rồi dùng chính chênh lệch để chứng minh hỗ trợ có ích, biến giải thích đã được tạo từ kết quả. Đưa danh sách đặc điểm cho một người chưa xem hiệu ứng mã hóa độc lập là cách kiểm tra hữu ích (Higgins & Thompson, 2004; Sun et al., 2010).",
          "en": "Subgroup analysis and meta-regression can examine gains against teacher training hours. Obtain actual hours per site. If AI labels the top ten rows highly supported and uses their advantage to prove support works, it constructed the predictor from outcomes. Independent coding by someone blind to effects helps check this (Higgins & Thompson, 2004; Sun et al., 2010).",
          "zh": "亚组分析与元回归可考察增益与教师培训时长的联系。须取得各地实际时数。若AI把最高十行标为支持多，再用优势证明支持有效，就是从结果构造解释变量。让未看效应者独立编码可核查 (Higgins & Thompson, 2004; Sun et al., 2010)。"
        },
        {
          "vi": "Ngay khi có số giờ thật, trường được tập huấn nhiều có thể đồng thời có mạng ổn định và lớp ít học sinh. Một mối liên hệ giữa các trường chưa cho biết điều gì sẽ xảy ra khi tăng giờ cho cùng một giáo viên. Hãy tìm nơi có số giờ tương đương nhưng kết quả khác xa và kiểm tra cách ghi thời gian. Có nơi tính cả giờ tự học, có nơi chỉ tính giờ dự lớp. Gộp hai cách ghi có thể tạo ra một khác biệt tưởng là do chương trình (Higgins & Thompson, 2004).",
          "en": "Even real hours may track stable connectivity and smaller classes. Between-school associations cannot tell what extra hours do for one teacher. Seek similar hours with divergent results and audit time logs. Some include self-study while others count classroom attendance only. Combining definitions may manufacture a program difference (Higgins & Thompson, 2004).",
          "zh": "真实时长也可能伴随稳定网络和小班。校际关联无法说明同一教师增加培训的效果。寻找时长相近而结果不同的地点，核查是否计入自学或仅计面授。混合定义可能制造貌似项目所致的差别 (Higgins & Thompson, 2004)。"
        },
        {
          "vi": "Thiên lệch xuất bản (publication bias) đặt một câu hỏi khác về những dự án không hiện diện trong bảng. Tìm mã đăng ký, đề cương, phụ lục và báo cáo của bên tài trợ để xem trường nào đã đo nhưng chưa báo điểm đọc. Một dự án có báo cáo chính vẫn có thể thiếu kết quả đúng tuần thứ mười hai. Đánh dấu riêng tình trạng chưa đo, đã đo nhưng chưa thấy số và đã liên hệ mà chưa được trả lời. Mỗi trạng thái cần một hành động khác nhau (Page et al., 2021; Rosenthal, 1979).",
          "en": "Publication bias raises another question about absent projects. Search registrations, protocols, supplements and sponsor reports for measured but unreported reading scores. Even a published project may omit week twelve. Distinguish unmeasured, measured but missing and unanswered inquiries. Each calls for different action (Page et al., 2021; Rosenthal, 1979).",
          "zh": "发表偏倚提示检查缺席项目。查注册、方案、附录及资助方报告，找已测未报成绩。即使有主文也可能漏报第十二周。区分未测、已测未见数值和已问未复，分别处理 (Page et al., 2021; Rosenthal, 1979)。"
        },
        {
          "vi": "Biểu đồ phễu (funnel plot) thường đặt hiệu ứng theo một thước đo độ chính xác hoặc sai số chuẩn. Với hai mươi dòng ở đây, tất cả có cùng sai số chuẩn nên chỉ tạo một hàng ngang nếu trục đứng là sai số chuẩn. Không có biến thiên theo trục ấy để nhận diện quan hệ với quy mô nghiên cứu. Khi dữ liệu thật có độ chính xác khác nhau, bất đối xứng vẫn có thể phản ánh khác biệt bối cảnh. Cần xem xét các cách giải thích này trước khi quy nguyên nhân cho công bố chọn lọc (Egger et al., 1997; Sterne et al., 2011).",
          "en": "A funnel plot typically relates effects to precision or standard error. With standard error on the vertical axis our twenty studies form one horizontal row. No variation along that axis can identify small-study patterns. With varying precision asymmetry can still reflect settings. Consider alternatives before attributing it to selective publication (Egger et al., 1997; Sterne et al., 2011).",
          "zh": "漏斗图常将效应与精度或标准误对应。此处纵轴若为标准误，二十项只形成一条横排。纵轴无变化，无法识别小研究模式。真实数据精度不同时，不对称仍可能来自情境差异。归因选择性发表前应考虑其他解释 (Egger et al., 1997; Sterne et al., 2011)。"
        }
      ],
      "leadAnswer": {
        "vi": "Một mô tả hấp dẫn về địa phương thành công cần được kiểm tra với thông tin đã ghi trước khi thấy điểm. Hãy yêu cầu trợ lý chỉ ra trường hợp trái với mô tả và đặc điểm mà nó đã không có cơ hội quan sát.",
        "en": "Check an appealing account of successful districts against information recorded before outcomes. Ask the assistant for counterexamples and features it could not observe.",
        "zh": "用看到成绩前的资料核查成功地区的动人解释。要求助手列出反例及它无法观察的特征。"
      }
    },
    {
      "id": "study-22-8",
      "heading": {
        "vi": "Viết lại đề nghị mua phần mềm",
        "en": "Rewriting the purchasing recommendation",
        "zh": "重写采购建议"
      },
      "paragraphs": [
        {
          "vi": "Lập phiếu địa phương trước khi chuyển bảng cho AI. Ghi tỷ lệ học sinh có thiết bị, số buổi dự kiến, cách hướng dẫn khi mất mạng và bài kiểm tra sẽ dùng. Với từng tiêu chí, tìm nghiên cứu gần nhất và ghi trường hợp khác nhiều nhất. Nếu tất cả nơi trong bảng đều có nhân viên kỹ thuật tại trường còn địa phương mới không có, khoảng dự báo vừa tính thiếu căn cứ để bao quát thay đổi ấy. Nên đề xuất thử ở quy mô nhỏ hoặc tìm bằng chứng phù hợp hơn.",
          "en": "Prepare a site sheet before AI sees the table. Record device access, planned sessions, offline guidance and test. For each identify closest and most different studies. If all sites had technicians and the new one lacks them, the prediction interval lacks support for that change. Recommend a pilot or more relevant evidence.",
          "zh": "交AI前先记当地设备覆盖、课次、断网指导和测验。逐项找最接近与差异最大的研究。若全部现场有技术员而当地没有，预测区间缺乏涵盖该变化的依据。可建议小试或寻找更贴切证据。"
        },
        {
          "vi": "Chỉ gửi dữ liệu tổng hợp được phép chia sẻ, vì tên trường ghép với mô tả lớp đặc biệt có thể tiết lộ nhóm trẻ rất nhỏ. Yêu cầu trợ lý trả lại mã dòng cho từng lý do và ghi thiếu khi bảng không có thông tin. Người kiểm tra đối chiếu với báo cáo gốc rồi tự tính lại hai đầu của một thanh, trung bình và khoảng dự báo. Lưu cả câu bị bác bỏ và lý do sửa để lần cập nhật sau biết cần tìm thêm dữ liệu nào.",
          "en": "Share only authorized aggregates since school names combined with rare class descriptions may identify small groups of children. Ask AI for row IDs per reason and missing flags. Review sources and recompute a bar’s endpoints, mean and prediction. Keep rejected wording and reasons to guide future data collection.",
          "zh": "只提供获准汇总数，校名结合特殊班描述可能识别少数儿童。要求每条理由附行号，缺失标明。核查原报告，复算一条横线两端、均值和预测。保留否决语句及理由供下次补资料。"
        },
        {
          "vi": "Bản nhận xét cuối cùng có thể viết rằng hai mươi nghiên cứu mô phỏng cho mức tăng trung bình ba điểm, nhưng một nơi tương tự vẫn có thể giảm điểm. Mục tiêu hai điểm nằm trong cả khoảng bất định của trung bình và khoảng dự báo. Chưa có căn cứ hứa mức tăng tối thiểu cho huyện. Quyết định tiếp theo là kiểm tra điều kiện vận hành và đo kết quả tại chỗ trước khi lấy ba điểm làm đầu vào cố định cho ngân sách.",
          "en": "The final note can say twenty simulated studies average three points gained yet a similar site could lose points. Two points lie inside both mean and prediction intervals. A minimum district gain cannot be promised. Check implementation and measure local outcomes before fixing three points in the budget.",
          "zh": "结语可写二十项模拟研究平均提高三分，但相似地点仍可能下降。两分落在均值区间和预测区间内。无法承诺当地最低增益。把三分固定写入预算前，先核查实施条件并测量本地结果。"
        }
      ],
      "leadAnswer": {
        "vi": "Hãy trả lại cho người ra quyết định ba thông tin có thể kiểm tra độc lập. Đó là mức tăng trung bình, phạm vi có thể gặp ở nơi tương tự và căn cứ coi trường trong huyện đủ giống những nơi đã thử. Mỗi phần có thể thất bại riêng.",
        "en": "Return three independently checkable items to decision makers, the mean gain, the range in similar places and grounds for local comparability. Each can fail separately.",
        "zh": "向决策者交付可分别核查的平均增益、相似地区可能范围和本地可比依据。三者各自都可能不成立。"
      }
    }
  ],
  "words": 3566
};

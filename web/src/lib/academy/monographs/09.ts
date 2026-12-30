export default {
  abstract: {
    vi: "Một nhóm khảo sát muốn biết khách hàng có chấp nhận trả thêm tiền cho dịch vụ giao hàng đúng giờ hay không. Trước khi tuyển người trả lời, họ tạo các hồ sơ giả định và nhờ mô hình chọn một phương án. Bài viết phân tích ba mục đích dễ bị lẫn trong thử nghiệm này gồm kiểm tra câu chữ, dự đoán phân bố trả lời và ước lượng hành vi của khách hàng. Qua ví dụ mô phỏng về mức sẵn lòng trả, bài viết chỉ ra cách số trung bình che khuất khác biệt ở hai đầu thang đo, cách trọng số thay đổi kết quả và vì sao nhiều lần sinh câu trả lời chưa giải quyết được sai lệch lựa chọn. Những kết quả nghiên cứu về mô phỏng khảo sát được đối chiếu theo đối tượng, thước đo và nguồn dữ liệu người thật. Bài viết đề xuất chuyển các lỗi do AI gợi ý thành câu hỏi phỏng vấn nhận thức trước khi quyết định sửa bảng hỏi.",
    en: "A survey team wanted to know whether customers would accept paying more for on-time delivery services. Before recruiting respondents, they created hypothetical profiles and asked the model to choose an option. The article analyzes three easily confused purposes in this test including testing question wording, predicting response distributions and estimating customer behavior. Through a simulated example of willingness to pay, the article shows how averages obscure differences at both ends of the scale, how weights change results, and why generating more responses does not resolve selection bias. Research results on survey simulation are compared by population, outcome measure and source of human data. The article proposes converting errors suggested by AI into cognitive interview questions before deciding to edit the questionnaire.",
    zh: "一个调查小组想知道客户是否愿意为准时送货服务支付更多费用。在招募受访者之前，他们创建了假设的个人资料，并要求模型选择一个选项。文章分析了该测试中三个容易混淆的目的，包括检查句子、预测答案分布和估计客户行为。通过模拟支付意愿的例子，文章展示了平均值如何掩盖量表两端的差异、权重如何改变结果，以及为什么多次生成答案不能解决选择偏差。按研究对象、测量指标和真实受访者的数据来源对调查模拟的研究结果进行比较。文章建议在决定编辑调查问卷之前，将人工智能提出的错误转化为认知访谈问题。"
  },
  sections: [
    {
      id: "study-1",
      heading: {
        vi: "Một hồ sơ giả định đại diện cho ai?",
        en: "Who does a fictional profile represent?",
        zh: "虚构档案代表谁？"
      },
      paragraphs: [
        {
          vi: "Giả sử hồ sơ đầu tiên là một người ba mươi tuổi ở Hà Nội, mua hàng trực tuyến mỗi tuần và sống cùng gia đình. Chưa có chi tiết nào cho biết người ấy ở nhà ban ngày, có bảo vệ nhận hàng hộ hay từng mất tiền vì giao hàng trễ. Nếu mô hình giải thích rằng họ sẵn lòng trả thêm vì công việc bận rộn, tính chất công việc vừa được đưa vào từ bên ngoài hồ sơ. Lời giải thích có thể giúp nhóm nghĩ đến một biến cần hỏi thêm trong khảo sát chính thức.",
          en: "Let's say the first profile is a thirty-year-old person in Hanoi who shops online every week and lives with his family. There are no details yet to say whether he was home during the day, had a security guard receiving goods for him, or ever lost money because of late delivery. If the model explains that they are willing to pay more because the job is busy, the nature of the job has just been entered from outside the profile. The explanation can help the team think of a variable that needs to be asked about in the official survey.",
          zh: "假设第一个档案是河内的一位三十岁的人，他每周都会在网上购物并与家人住在一起。目前还不清楚他白天是否在家，是否有保安替他收货，或者是否因延迟交货而损失过钱。如果模型解释说他们愿意支付更多的钱是因为工作很忙，则工作的性质刚刚从个人资料外部输入。这个解释可以帮助团队想到官方调查中需要询问的变量。"
        },
        {
          vi: "Thử tạo hồ sơ thứ hai chỉ khác ở chỗ có người nhận hộ miễn phí. Nếu đáp án đổi từ đồng ý sang từ chối, ta biết việc thêm thông tin ấy có thể làm thay đổi phản hồi của hệ thống trong lần chạy này. Để diễn giải thành tác động của dịch vụ nhận hộ lên nhu cầu giao đúng giờ của người thật, còn phải giải quyết việc hai nhóm khách hàng sống ở loại nhà khác nhau, có ngân sách khác nhau và có thể tự chọn nơi ở phù hợp với thói quen mua sắm.",
          en: "Try creating a second profile, the only difference is that there is a free recipient. If the answer changes from yes to no, we know that adding that information can change the system's response in this run. To interpret the impact of a pick-up service on real people's need for on-time delivery, it is also necessary to address the fact that two groups of customers live in different types of houses, have different budgets, and can choose their own accommodation that suits their shopping habits.",
          zh: "尝试创建第二个人物档案，唯一的区别是有一个免费的收件人。如果答案从“是”变为“否”，我们知道添加该信息可以改变系统在本次运行中的响应。要解读取货服务对真实人们准时送货需求的影响，还需要考虑到两组顾客居住在不同类型的房屋中，有不同的预算，并且可以选择适合自己购物习惯的住宿。"
        },
        {
          vi: "Nghiên cứu của Argyle và cộng sự về việc điều kiện hóa phản hồi bằng thuộc tính của các nhóm người mở ra câu hỏi liệu mô hình có thể tái hiện một số khuôn mẫu thái độ. Cần giữ nguyên đơn vị so sánh khi đọc kết quả. Mức khớp của phân bố trong một nhóm có thể cao dù mô hình không dự báo đúng lựa chọn của từng thành viên. Hai người có cùng đặc điểm được cung cấp vẫn có thể có lịch sử mua hàng và kỳ vọng trái ngược nhau (Argyle et al., 2023).",
          en: "Argyle et al.'s work on conditioning responses by the attributes of groups of people opens up the question of whether the model can reproduce some attitudinal patterns. It is necessary to keep the same unit of comparison when reading the results. The fit of the distribution within a group can be high even though the model does not correctly predict the choices of each member. Two people with the same offered characteristics can still have contrasting purchase histories and expectations (Argyle et al., 2023).",
          zh: "Argyle 等人通过人群属性来调节反应的研究提出了一个问题：该模型是否可以重现某些态度模式。读取结果时必须保持相同的比较单位。即使模型不能正确预测每个成员的选择，组内分布的拟合度也可能很高。具有相同特征的两个人仍然可能有不同的购买历史和期望 (Argyle et al., 2023)。"
        },
        {
          vi: "Trong một phép thử đối chiếu với dữ liệu khảo sát chính trị tại Hoa Kỳ, Bisbee và cộng sự báo cáo khác biệt về độ phân tán và các quan hệ hồi quy giữa câu trả lời tổng hợp và dữ liệu khảo sát. Điều này đặc biệt quan trọng khi mục tiêu của nhóm là tìm phân khúc nhạy cảm với phí giao hàng. Một mô phỏng có thể cho mức chấp nhận trung bình gần đúng mà vẫn xác định sai nhóm nào thay đổi mạnh nhất khi tăng giá (Bisbee et al., 2024).",
          en: "In a comparison test with political survey data in the United States, Bisbee and colleagues report differences in dispersion and regression relationships between aggregate responses and survey data. This is especially important when the team's goal is to find a segment that is sensitive to shipping fees. A simulation can approximate average acceptance levels and still incorrectly identify which groups change the most when prices increase (Bisbee et al., 2024).",
          zh: "在与美国政治调查数据的比较测试中，Bisbee 及其同事报告了总体响应与调查数据之间的离散度和回归关系的差异。当团队的目标是找到对运费敏感的细分市场时，这一点尤其重要。模拟可以近似平均接受水平，但仍然错误地识别出价格上涨时哪些群体变化最大 (Bisbee et al., 2024)。"
        },
        {
          vi: "Những đánh giá về đáp viên tổng hợp trong nghiên cứu người tiêu dùng cho thấy cần xét từng ứng dụng. Một nhóm chỉ muốn tìm lỗi ở câu hỏi có thể thu được giá trị từ một đáp án kỳ lạ duy nhất, miễn là sau đó kiểm tra được nguyên nhân. Một nhóm muốn mở tuyến giao hàng lại cần biết có bao nhiêu khách sẽ trả tiền trong địa bàn cụ thể. Chi phí sai quyết định và loại bằng chứng cần có khác nhau ngay cả khi hai nhóm nhập cùng một câu hỏi (Sarstedt et al., 2024).",
          en: "Assessments of synthetic respondents in consumer research suggest the need to consider each application. A group that just wants to find errors in a question may gain value from a single odd answer, as long as the cause is then examined. A group that wants to open a delivery route needs to know how many customers will pay in a specific area. The costs of wrong decisions and the type of evidence required vary even when the two groups enter the same question (Sarstedt et al., 2024).",
          zh: "消费者研究中的合成受访者研究表明需要考虑每项应用。一个只想找出问题中错误的小组可能会从一个奇怪的答案中获得价值，只要随后检查原因即可。想要开辟送货路线的团体需要知道有多少客户将在特定区域付款。即使两组提出相同的问题，错误决策的成本和所需的证据类型也会有所不同 (Sarstedt et al., 2024)。"
        }
      ],
      leadAnswer: {
        vi: "Một câu trả lời sinh từ mô tả khách hàng cho biết mô hình hoàn thành tình huống ấy như thế nào. Để suy ra điều khách hàng sẽ chọn, cần thêm bằng chứng về những người được mô tả và cách họ thực sự đối diện với lựa chọn.",
        en: "An answer generated from the customer description shows how the model accomplishes the situation. To infer what customers will choose, more evidence is needed about the people depicted and how they actually face the choice.",
        zh: "根据客户描述生成的答案显示了模型如何完成该情况。为了推断客户会选择什么，需要更多关于所描述的人以及他们实际上如何面对选择的证据。"
      }
    },
    {
      id: "study-2",
      heading: {
        vi: "Thử câu chữ trước khi thử thị trường",
        en: "Test wording before testing the market",
        zh: "先试措辞再试市场"
      },
      paragraphs: [
        {
          vi: "Câu “Bạn có đồng ý trả thêm hai mươi nghìn để giao hàng nhanh và đúng giờ không?” ghép hai lợi ích. Có khách muốn nhận ngay trong sáng nay nhưng chấp nhận bất kỳ thời điểm nào trong buổi sáng. Người khác sẵn sàng chờ ba ngày miễn là hàng đến trong mười lăm phút trước khi họ rời nhà. Khi hai người cùng đồng ý, nhóm chưa biết nên đầu tư vào tốc độ vận chuyển hay độ tin cậy của khung giờ đã hẹn.",
          en: "The question “Are you willing to pay an extra twenty thousand đồng for fast and on-time delivery?” combines two benefits. Some customers want delivery this morning but accept any time in the morning. Others are willing to wait three days as long as the delivery arrives fifteen minutes before they leave home. When two people agree, the team does not know whether to invest in the speed of delivery or the reliability of the scheduled time frame.",
          zh: "“您愿意为快速准时的交货额外支付两万越南盾吗？”结合两个好处。有些客户希望今天早上收到，但可以在早上的任何时间接受。其他人愿意等三天，只要送货在他们离开家前十五分钟到达即可。当两个人达成一致时，团队不知道是否要投资于交付速度或预定时间范围的可靠性。"
        },
        {
          vi: "Giữ thời gian chờ cố định ở hai ngày và so một khoảng giao hàng từ tám đến mười hai giờ với một khoảng từ chín đến mười giờ. Người trả lời vẫn có thể thấy phương án sau kém hấp dẫn vì khoảng chín đến mười giờ trùng lịch họp. Muốn đo riêng giá trị của việc thu hẹp khoảng chờ, có thể cho họ chọn trước một giờ thuận tiện rồi mở rộng khoảng giao hàng quanh cùng thời điểm đó. Cách sửa này làm thay đổi sản phẩm được mô tả nên cần ghi trong hồ sơ thử nghiệm.",
          en: "Keep the lead time constant at two days and compare a delivery window from 8 a.m. to noon with one from 9 to 10 a.m.. Respondents may still find the latter option unattractive because 9 to 10 a.m. coincides with a meeting. To specifically measure the value of narrowing the wait window, you can let them choose a convenient time in advance and then expand the delivery window around the same time. This correction changes the product being described so it needs to be recorded in the test records.",
          zh: "将交货时间保持在两天不变，并将八点至十二点的交货间隔与九点至十点的交货间隔进行比较。受访者可能仍然认为后一种选择没有吸引力，因为大约九点到十点的会议日程重叠。为了具体衡量缩小等待窗口的价值，您可以让他们提前选择一个方便的时间，然后在大约同一时间扩大交货窗口。此更正改变了所描述的产品，因此需要将其记录在测试记录中。"
        },
        {
          vi: "Tiếp theo, thử xem đơn vị thanh toán có rõ không. Một người đặt mười đơn mỗi tháng sẽ hiểu hai mươi nghìn mỗi đơn thành hai trăm nghìn mỗi tháng. Người nghĩ đến gói đăng ký lại chỉ trừ hai mươi nghìn khỏi ngân sách. Đừng giải thích ngay khi người thử dừng lại. Hãy hỏi họ vừa hình dung số tiền bị trừ ở bước nào, ai trả khoản đó và họ tính tổng trong một tháng ra sao. Phỏng vấn nhận thức chú ý đến quá trình hình thành đáp án như vậy (Centers for Disease Control and Prevention, 2024; Willis, 2006).",
          en: "Next, try to see if the billing unit is clear. A person placing ten orders per month will translate twenty thousand đồng per order into two hundred thousand đồng per month. The person who thought about the subscription package only deducted twenty thousand from the budget. Don't explain as soon as the tester stops. Ask them what step they just visualized the amount deducted, who paid it and how they calculated the total for a month. Cognitive interviews pay attention to the process of forming such answers (Centers for Disease Control and Prevention, 2024; Willis, 2006).",
          zh: "接下来，尝试看看计费单位是否清晰。一个人每月下十个订单，每个订单两万越南盾就相当于每月二十万越南盾。考虑订阅套餐的人只从预算中扣除了两万。试答者停顿时不要立即解释。询问他们刚刚看到的扣除金额是哪一步、谁支付的以及他们如何计算一个月的总额。认知访谈关注形成此类答案的过程 (Centers for Disease Control and Prevention, 2024; Willis, 2006)。"
        },
        {
          vi: "Hãy thêm một khách hàng thường nhận hàng miễn phí nhưng không biết đơn vị vận chuyển nào giao. Nếu bảng hỏi bắt buộc so với phí thông thường, người ấy có thể chọn điểm giữa để đi tiếp. Tạo đường đi riêng cho người không biết phí và cho người chưa từng có lựa chọn giờ giao. Một đáp án ở giữa thang chỉ có thể diễn giải là thái độ trung lập khi người trả lời thực sự có cơ hội bày tỏ rằng họ thiếu thông tin để đánh giá.",
          en: "Let's add a customer who usually receives free shipping but doesn't know which shipping company delivers it. If the mandatory questionnaire compares to the regular fee, the person can choose the midpoint to move forward. Create separate routes for people who don't know the fees and for people who have never had a choice of delivery times. A response in the middle of the scale can only be interpreted as neutral when the respondent actually has the opportunity to express that he or she lacks information to make an assessment.",
          zh: "让我们添加一位通常会享受免费送货服务但不知道哪家运输公司送货的客户。如果强制性调查问卷与常规费用进行比较，则该人可以选择中点继续前进。为不知道费用的人和从未选择送货时间的人创建单独的路线。只有当受访者实际上有机会表达他或她缺乏进行评估的信息时，量表中间的回答才能被解释为中性。"
        }
      ],
      leadAnswer: {
        vi: "Một cách dùng đáp viên ảo có thể kiểm tra được là tìm nhiều cách hiểu hợp lý của từng câu hỏi. Với mỗi cách hiểu, nhóm viết một câu hỏi dò ngắn để xác định người thuộc nhóm đích thực sự đã dùng cách nào.",
        en: "One way to use virtual respondents that can be tested is to find multiple reasonable interpretations of each question. For each interpretation, the team writes a short probe question to determine which approach people in the target group actually used.",
        zh: "使用可测试的虚拟受访者的一种方法是找到每个问题的多种合理解释。对于每种解释，研究团队都会写一个简短的探究问题，以确定目标群体中的人们实际使用的方法。"
      }
    },
    {
      id: "study-3",
      heading: {
        vi: "Một tỷ lệ đúng có thể che hai dự báo sai",
        en: "One correct rate can hide two wrong predictions",
        zh: "一个正确比例可掩盖两项错误预测"
      },
      paragraphs: [
        {
          vi: "Giả sử nhóm có một mẫu đối chiếu gồm tám mươi người có chỗ nhận hộ và hai mươi người phải tự nhận hàng. Trong nhóm đầu, mười sáu người đồng ý trả thêm. Trong nhóm sau, mười hai người đồng ý. Tỷ lệ chấp nhận lần lượt là 20% và 60%, tổng cộng hai mươi tám người trên một trăm. Những con số này chỉ mô tả một mẫu giả định đã được quan sát. Chúng chưa tính đến cách tuyển người, xác suất tham gia và mức độ phù hợp với địa bàn định triển khai.",
          en: "Suppose the team has a comparison sample of eighty people who have someone to accept deliveries for them and twenty who must receive them in person. In the first group, sixteen people agreed to pay more. In the latter group, twelve people agreed. The acceptance rates were 20% and 60% respectively, a total of twenty-eight people out of one hundred. These numbers only describe a hypothetical sample. They do not take into account how to recruit people, the probability of participation and the level of suitability for the intended deployment area.",
          zh: "假设研究团队有一个比较样本，其中有 80 个人有人代收，还有 20 个人必须亲自收货。在第一组中，有十六个人同意支付更多费用。在后一组中，有十二个人表示同意。接受率分别为20%和60%，总共一百人中有二十八人。这些数字仅描述了假设的观察到的模式。他们没有考虑如何招募人员、参与的概率以及对预定部署区域的适合程度。"
        },
        {
          vi: "Một hệ thống mô phỏng tạo ra hai mươi bốn lượt đồng ý trong tám mươi hồ sơ có chỗ nhận hộ và bốn lượt trong hai mươi hồ sơ tự nhận. Tổng vẫn bằng hai mươi tám. Nhưng dự báo của hai nhóm lần lượt là 30% và 20%. Chênh lệch tính bằng tỷ lệ tự nhận trừ tỷ lệ có người nhận hộ đã chuyển từ dương bốn mươi điểm phần trăm xuống âm mười điểm. Nếu dùng kết quả này để quyết định gửi ưu đãi cho ai trước, thứ tự ưu tiên sẽ đảo ngược.",
          en: "A simulation system generates twenty-four positive responses from eighty profiles with someone to accept deliveries and four from twenty profiles requiring personal receipt. The total is still twenty-eight. But the two groups' forecasts are 30% and 20%, respectively. The difference calculated by subtracting the acceptance rate among those with help from that among those receiving parcels in person has changed from positive forty percentage points to negative ten points. If you use this result to decide who to send the offer to first, the priority order will be reversed.",
          zh: "模拟系统在八十个有人代收的档案中生成二十四个同意回答，在二十个需要亲自收货的档案中生成四个同意回答。总数仍然是二十八。但两组的预测分别为 30% 和 20%。亲自收货组接受率减去有人代收组接受率计算出的差值，从正四十个百分点变成了负十个百分点。如果您使用此结果来决定首先向谁发送报价，则优先顺序将相反。"
        },
        {
          vi: "Bây giờ xét một khu dân cư có cơ cấu giả định chia đều cho hai nhóm. Nếu tạm giữ nguyên tỷ lệ trong từng nhóm, dự báo theo dữ liệu đối chiếu là một nửa của 20% cộng một nửa của 60%, tức 40%. Dự báo theo mô hình trở thành 25%. Sai số từng bị triệt tiêu trong mẫu đầu đã xuất hiện rõ khi đổi trọng số. Phép tính dựa trên giả định mạnh rằng tỷ lệ trong từng nhóm không thay đổi theo khu dân cư. Nó giúp kiểm tra độ nhạy của quyết định với cơ cấu khách hàng.",
          en: "Now consider a residential area with an assumed structure divided equally between two groups. If we temporarily keep the proportions in each group unchanged, the forecast based on the comparative data is half of 20% plus half of 60%, or 40%. The model forecast becomes 25%. The error that was suppressed in the first sample clearly appeared when changing the weights. The calculation is based on the strong assumption that the proportion within each group does not vary by neighborhood. It helps test the sensitivity of the decision to the customer mix.",
          zh: "现在考虑一个假设结构的住宅区，该住宅区平均分为两组。如果暂时保持各组比例不变，则根据对比数据预测为20%的一半加上60%的一半，即40%。模型预测变为 25%。当改变权重时，第一个样本中被抑制的误差明显出现。该计算基于这样一个强有力的假设：每个组内的比例不会因邻域而异。它有助于测试决策对客户组合的敏感性。"
        },
        {
          vi: "Ở thang điểm năm mức, hãy lưu số người ở từng điểm và xác định trước cách hiểu mức bốn. Một lựa chọn “có lẽ sẽ mua” khác với một đơn hàng đã thanh toán. Nếu sau này được phép nối với lịch sử giao dịch, có thể tính trong số người từng chọn mức bốn, bao nhiêu người thực sự dùng dịch vụ trong tháng tiếp theo khi có cơ hội. Người không có đơn hàng nào trong tháng đó cần được phân biệt với người có đơn nhưng chủ động từ chối mua thêm.",
          en: "On a five-level scale, save the number of people at each point and determine in advance how to understand level four. A “maybe buy” option is different from a paid order. If the transaction history is later allowed, it is possible to calculate how many of those who chose level four actually used the service in the following month when given the opportunity. People who have no orders that month need to be distinguished from people who have orders but actively refuse to buy more.",
          zh: "在五级尺度上，保存每个点的人数，并提前确定如何理解第四级。“也许购买”选项与付款订单不同。如果稍后允许交易历史记录，则可以计算出选择四级的人中有多少人在有机会的下个月实际使用了该服务。当月没有订单的人需要与有订单但主动拒绝购买更多的人区分开来。"
        },
        {
          vi: "Những công cụ so sánh bộ dữ liệu tổng hợp đưa ra nhiều cách đánh giá theo cột và theo toàn bảng. Với câu hỏi ở đây, nên thêm một phép kiểm tra tính nhất quán giữa các cột. Một hồ sơ trả lời chưa từng đặt hàng nhưng mô tả chính xác lần giao trễ gần nhất cần được xem lại đường đi qua bảng hỏi. Chấm từng cột riêng có thể bỏ qua mâu thuẫn vì cả hai giá trị đều hợp lệ trong danh sách đáp án của cột tương ứng (Coutinho-Almeida et al., 2022).",
          en: "Tools for comparing synthetic datasets offer a variety of column- and table-wide evaluations. Given the question here, it's a good idea to add a consistency check between columns. A record that responds to having never placed an order but accurately describes the most recent late delivery should be reviewed on its way through the questionnaire. Scoring each column separately can ignore conflicts because both values are valid in the answer list of the corresponding column (Coutinho-Almeida et al., 2022).",
          zh: "合成数据集比较工具提供各种列和表范围的评估。鉴于这里的问题，最好在列之间添加一致性检查。对于从未下过订单但准确描述最近延迟交货的记录，应在调查问卷中进行审查。对每一列单独评分可以忽略冲突，因为两个值在相应列的答案列表中都是有效的 (Coutinho-Almeida et al., 2022)。"
        }
      ],
      leadAnswer: {
        vi: "Hãy đối chiếu đồng thời mức chung, phân bố từng phương án và chênh lệch giữa các nhóm có liên quan đến quyết định. Chọn trước mức sai khác nào sẽ khiến nhóm đổi phương án kinh doanh để tránh chọn thước đo có lợi sau khi xem kết quả.",
        en: "Simultaneously compare the overall level, the distribution of each option and the differences between the groups involved in the decision. Choose in advance what level of difference will cause the team to change their business plan to avoid choosing a favorable measure after seeing the results.",
        zh: "同时比较总体水平、每个选项的分布以及参与决策的群体之间的差异。提前选择什么程度的差异会导致团队改变他们的商业计划，以避免看到结果后选择有利的措施。"
      }
    },
    {
      id: "study-4",
      heading: {
        vi: "Thử độ nhạy của chính người trả lời giả định",
        en: "Testing the simulated respondent’s sensitivity",
        zh: "测试模拟受访者的敏感性"
      },
      paragraphs: [
        {
          vi: "Có thể bắt đầu bằng ba cách cung cấp thông tin gồm một danh sách thuộc tính, một đoạn tự thuật dùng cùng dữ kiện và một đoạn tự thuật có thêm lịch sử giao hàng. So hai bản đầu để xem tác động của cách trình bày. So bản thứ hai và thứ ba để biết việc bổ sung trải nghiệm cụ thể làm thay đổi điều gì. Kết quả của Anamnesis về việc dùng bối cảnh cá nhân trong mô phỏng phân bố ý kiến cho thấy đây là một hướng đáng thử trên dữ liệu đối chiếu phù hợp (Yu et al., 2026).",
          en: "You can start with three ways of providing information including a list of attributes, a narrative paragraph using the same facts, and a narrative paragraph adding delivery history. Compare the first two versions to see the impact of presentation. Compare the second and third versions to see what the addition of a specific experience changes. Anamnesis's results on using personal context in simulating opinion distributions suggest that this is an approach worth trying on appropriate comparative data (Yu et al., 2026).",
          zh: "您可以从三种提供信息的方式开始，包括属性列表、使用相同事实的叙述段落以及添加传递历史记录的叙述段落。比较前两个版本以了解演示的影响。比较第二个和第三个版本，看看添加特定体验后会发生什么变化。Anamnesis 使用个人背景来模拟意见分布的结果表明，这是一种值得在适当的比较数据上尝试的方法 (Yu et al., 2026)。"
        },
        {
          vi: "Nếu cung cấp một vài câu trả lời mẫu, hãy kiểm tra liệu các ví dụ có vô tình đưa ra một mức giá tham chiếu. Một ví dụ chọn mười nghìn cho dịch vụ tương tự có thể làm hai mươi nghìn trở nên đắt trong ngữ cảnh đề bài. Thử đổi thứ tự, bỏ con số hoặc chỉ minh họa định dạng bằng một câu hỏi không liên quan đến giá. Các nghiên cứu về học từ ví dụ giúp đặt giả thuyết về tác dụng của định dạng và thứ tự, còn ảnh hưởng lên mức sẵn lòng trả cần đo riêng (Brown et al., 2020; Lu et al., 2022; Min et al., 2022).",
          en: "If providing a few sample answers, check that the examples do not unintentionally give a reference price. For example, choosing ten thousand for the same service might make twenty thousand expensive in the context of the problem. Try changing the order, omitting the numbers, or just illustrating the format with a question unrelated to price. Studies on learning from examples help hypothesize the effects of format and order, but the effect on willingness to pay needs to be measured separately (Brown et al., 2020; Lu et al., 2022; Min et al., 2022).",
          zh: "如果提供一些示例答案，请检查示例是否无意中给出了参考价格。例如，在问题的背景下，为同一服务选择一万个可能会导致两万个昂贵。尝试更改顺序、省略数字或仅用与价格无关的问题来说明格式。从例子中学习的研究有助于假设格式和顺序的影响，但对支付意愿的影响需要单独衡量 (Brown et al., 2020; Lu et al., 2022; Min et al., 2022)。"
        },
        {
          vi: "Với một hồ sơ dài, đặt cùng chi tiết “đã có người nhận hộ” ở đầu, giữa rồi cuối. Ghi nhận cả đáp án lẫn việc lý do được sinh ra có mâu thuẫn với chi tiết đó hay không. Thử thêm một cặp câu hỏi tương đương đã được người nghiên cứu thẩm định về nghĩa. Công trình về vị trí thông tin trong ngữ cảnh dài và độ nhạy với cách diễn đạt gợi ra hai nguồn biến động khác nhau mà một lần chạy duy nhất khó phát hiện (Chatterjee et al., 2024; Liu et al., 2024).",
          en: "In a long profile, place the detail “someone can accept deliveries on my behalf” at the beginning, middle and end. Note both the answer and whether the generated explanation contradicts that detail. Try adding another pair of equivalent questions that have been assessed for meaning by the researcher. Work on information location in long context and sensitivity to expression suggests two distinct sources of variability that are difficult to detect in a single run (Chatterjee et al., 2024; Liu et al., 2024).",
          zh: "对于较长的人物档案，请将“已有人代收”的详细信息放在开头、中间和结尾。请注意答案以及生成的理由是否与该细节相矛盾。尝试添加另一对已由研究人员评估其含义的等效问题。对长上下文中的信息定位和表达敏感性的研究表明，有两种不同的变异来源很难在单次运行中检测到 (Chatterjee et al., 2024; Liu et al., 2024)。"
        },
        {
          vi: "Một phép thử theo hành vi có thể dùng cùng một dịch vụ nhưng đổi cách ghi hai mươi nghìn đồng thành hai chục nghìn đồng. Trước khi chạy, ghi kỳ vọng hai cách nói biểu thị cùng số tiền. Nếu mô hình thay đổi đáp án, xem nó có hiểu sai đơn vị tiền hay chỉ thay đổi mức lựa chọn trong khi vẫn diễn giải giá đúng. Đưa cả hai cách nói vào buổi thử với người thật trước khi kết luận cách nào dễ hiểu hơn đối với khách hàng (Ribeiro et al., 2020).",
          en: "A behavioral test could use the same service but replace “hai mươi nghìn đồng” (twenty thousand đồng) with “hai chục nghìn đồng” (two tens of thousands of đồng). Before running, note the expectation that the two expressions represent the same amount of money. If the model changes its answer, see if it misinterprets the currency or just changes the choice while still interpreting the price correctly. Test both ways of speaking with real people before deciding which is easier for the customer to understand (Ribeiro et al., 2020).",
          zh: "行为测试可以使用相同的服务，但把“hai mươi nghìn đồng”改为“hai chục nghìn đồng”（越南语中表示两万越南盾的两种说法）。在运行之前，请注意两个表达式代表相同金额的期望。如果模型改变了答案，看看它是否误解了货币，或者只是改变了选择，但仍然正确解释了价格。与真人测试这两种说话方式，然后再决定哪种方式更容易让客户理解 (Ribeiro et al., 2020)。"
        },
        {
          vi: "Cuối cùng, ghi số lần hệ thống từ chối trả lời theo từng kiểu hồ sơ. Nghiên cứu mô phỏng thái độ với câu hỏi nhạy cảm cho thấy hành vi từ chối có thể thay đổi theo mô hình và thiết kế lời nhắc. Trong khảo sát giao hàng, chưa có căn cứ để gán cùng mức từ chối ấy. Điều cần mang sang là cách đặt mẫu số. Báo cáo số yêu cầu đã gửi, số đầu ra có thể đọc được, số câu trả lời hợp lệ và lý do từng nhóm bị loại (Perez et al., 2026).",
          en: "Finally, record the number of times the system refused to respond for each type of profile. Attitude simulation studies with sensitive questions show that refusal behavior can vary by model and prompt design. In the delivery survey, there is no basis to assign the same level of refusal. What needs to be carried over is how to set the denominator. Report the number of requests sent, the number of readable outputs, the number of valid responses, and the reason each group was eliminated (Perez et al., 2026).",
          zh: "最后，记录系统拒绝响应每种类型的人物档案的次数。对敏感问题的态度模拟研究表明，拒绝行为可能因模型和提示设计而异。在交付调查中，没有依据来分配相同的拒绝等级。需要延续的是如何设定分母。报告发送的请求数、可读输出数、有效响应数以及每组被淘汰的原因 (Perez et al., 2026)。"
        }
      ],
      leadAnswer: {
        vi: "Muốn biết điều gì làm thay đổi phản hồi, hãy giữ lại hồ sơ ban đầu và chỉ sửa một thành phần trong từng cặp thử. Tách biến động giữa các lần chạy khỏi thay đổi do cách mô tả hoặc do bộ câu hỏi.",
        en: "To see what changes the response, keep the original profile and fix only one component in each pair of trials. Separate between-run variation from variation due to description or question set.",
        zh: "要查看响应发生了什么变化，请保留原始人物档案并仅修复每对试验中的一个组件。将运行间变异与由于描述或问题集引起的变异分开。"
      }
    },
    {
      id: "study-5",
      heading: {
        vi: "Dùng số ít câu trả lời thật như thế nào?",
        en: "How should scarce human responses be used?",
        zh: "如何使用有限的真人回答？"
      },
      paragraphs: [
        {
          vi: "Trong công trình về mô phỏng khảo sát với dữ liệu người thật hạn chế, Krsteski và cộng sự xem xét vai trò của việc điều chỉnh dự báo bằng quan sát thực. Kết quả trong những điều kiện họ nghiên cứu gợi ý cần cân nhắc chi phí cơ hội khi dùng hết câu trả lời để tinh chỉnh mô hình. Nếu nhóm đã cung cấp cho máy toàn bộ tỷ lệ chấp nhận theo khu vực, việc máy nhắc lại các tỷ lệ ấy chỉ cho thấy nó sử dụng được thông tin đã nhận (Krsteski et al., 2026).",
          en: "In their work on survey simulations with limited real-person data, Krsteski and colleagues examine the role of calibrating forecasts with real observations. The results under the conditions they studied suggest the need to consider the opportunity cost of using up all responses to refine the model. If the team has provided the machine with the full regional acceptance rates, the machine's repetition of those rates only shows that it is using the information it has received (Krsteski et al., 2026).",
          zh: "在利用有限的真人数据进行调查模拟的工作中，Krsteski 和同事研究了用真实观察来校准预测的作用。他们研究条件下的结果表明，需要考虑用尽所有响应来完善模型的机会成本。如果该组向机器提供了完整的区域接受率，则机器重复这些率仅表明它正在使用收到的信息 (Krsteski et al., 2026)。"
        },
        {
          vi: "Có thể minh họa nguyên lý hiệu chỉnh bằng một ví dụ riêng. Mô hình dự đoán mức chấp nhận trung bình là 35% trên danh sách khách hàng có đủ thông tin. Trong một mẫu ngẫu nhiên đơn giản từ chính danh sách ấy, giả sử dự đoán trung bình của mô hình là 38% và mức trả lời có của người thật là 30%. Chênh lệch quan sát trừ dự đoán trong mẫu bằng âm tám điểm phần trăm. Cộng phần chênh lệch này vào mức dự đoán toàn danh sách cho ước lượng 27%.",
          en: "The principle of correction can be illustrated with a separate example. The model predicts an average adoption of 35% across a customer list with enough information. In a simple random sample from the same list, suppose the model's average prediction is 38% and real people's yes response is 30%. The observed minus predicted difference in the sample equals negative eight percentage points. Adding this difference to the overall roster estimate gives an estimate of 27%.",
          zh: "校正的原理可以通过一个单独的例子来说明。该模型预测，在拥有足够信息的客户列表中，平均采用率为 35%。在同一列表中的简单随机样本中，假设模型的平均预测为 38%，而真实的人的“是”响应为 30%。样本中观测到的差异减去预测的差异等于负八个百分点。将这一差异添加到总体名单估计中，得出的估计值为 27%。"
        },
        {
          vi: "Phép cộng trên tận dụng việc có dự đoán cho cả người trong và ngoài mẫu. Nó đòi hỏi dữ liệu đối chiếu được chọn theo cách cho phép ước lượng sai số trung bình của toàn danh sách và quy tắc dự đoán đã được cố định độc lập với câu trả lời dùng để đánh giá. Nếu chỉ người đang khiếu nại giao hàng tham gia trả lời, chênh lệch âm tám điểm có thể không áp dụng được cho người khác. Ngay cả khi lấy mẫu đúng, vẫn phải lượng hóa bất định của phần hiệu chỉnh.",
          en: "The above addition takes advantage of having predictions for both in- and out-of-sample people. It requires that the reference data be selected in a way that allows the average error of the entire list to be estimated and that the prediction rule is fixed independently of the response used for evaluation. If only the person who is complaining about the delivery responds, the negative difference of eight points may not be applicable to others. Even with correct sampling, the uncertainty in the correction must still be quantified.",
          zh: "上述添加利用了对样本内和样本外人员的预测。它要求以允许估计整个列表的平均误差的方式选择参考数据，并且独立于用于评估的响应来固定预测规则。如果只有抱怨送货的人做出回应，八分的负差可能不适用于其他人。即使采样正确，校正的不确定性仍然必须量化。"
        },
        {
          vi: "Một câu hỏi hữu ích là liệu các sai số cá nhân có ít biến động hơn bản thân câu trả lời hay không. Nếu mô hình dự đoán cùng một xác suất cho tất cả khách, phần cộng trừ sẽ triệt tiêu và kết quả trở về đúng trung bình mẫu người thật. Nếu những dự đoán thay đổi thất thường, sai số có thể phân tán hơn chính câu trả lời. Vì thế nên so với phương án chỉ dùng dữ liệu khảo sát khi đánh giá lợi ích của việc bổ sung mô phỏng.",
          en: "A useful question is whether individual errors are less variable than the response itself. If the model predicts the same probability for all guests, the addition and subtraction cancel out and the result returns to the real sample average. If predictions change erratically, the errors can be more dispersed than the answers themselves. Therefore, it is advisable to compare the option of using only survey data when evaluating the benefits of adding simulation.",
          zh: "一个有用的问题是，个体错误是否比响应本身的变化更小。如果模型预测所有客人的概率相同，则加法和减法相互抵消，结果返回到真实样本平均值。如果预测变化无常，错误可能比答案本身更加分散。因此，在评估添加模拟的好处时，建议比较仅使用调查数据的选项。"
        },
        {
          vi: "Khi một số người thật bỏ trống câu hỏi về thu nhập, đừng để đáp viên ảo tự điền cho đủ rồi coi thông tin mới như dữ kiện đã quan sát. Lý do bỏ trống có thể liên quan đến chính mức thu nhập hoặc cảm giác bị đánh giá. Tài liệu về dữ liệu thiếu lưu ý rằng cơ chế thiếu khác nhau dẫn đến những điều kiện suy luận khác nhau. Có thể thử một số giả định về nhóm bỏ trống rồi báo cáo kết luận nào thay đổi cùng giả định (Heymans & Twisk, 2022).",
          en: "When some real people leave a question about income blank, don't let the virtual respondents fill it out themselves and then treat the new information as observed data. Reasons for vacancy may be related to income level itself or a feeling of being judged. The literature on missing data notes that different missing mechanisms lead to different inference conditions. Maybe try some assumptions about the blank group and then report any conclusions that change along with the assumptions (Heymans & Twisk, 2022).",
          zh: "当一些真实的人将有关收入的问题留空时，不要让虚拟受访者自己填写，然后将新信息视为观察数据。空缺的原因可能与收入水平本身或被评判的感觉有关。关于缺失数据的文献指出，不同的缺失机制会导致不同的推理条件。也许可以尝试对空白组进行一些假设，然后报告随假设而变化的任何结论 (Heymans & Twisk, 2022)。"
        }
      ],
      leadAnswer: {
        vi: "Khi ngân sách hạn chế, hãy xác định phần dữ liệu nào dùng để phát triển bảng hỏi, phần nào dùng để điều chỉnh mô phỏng và phần nào dành để kiểm tra kết quả cuối. Một người đã góp ý sửa câu thường biết nhiều hơn người gặp câu ấy lần đầu.",
        en: "When budget is limited, determine which part of the data will be used to develop the questionnaire, which part will be used to adjust the simulation, and which part will be used to test the final results. A person who has commented on correcting a sentence usually knows more than the person who encountered the sentence for the first time.",
        zh: "在预算有限的情况下，确定哪部分数据用于制定调查问卷，哪部分数据用于调整模拟，哪部分数据用于测试最终结果。一个评论过纠正一个句子的人通常比第一次遇到这个句子的人知道得更多。"
      }
    },
    {
      id: "study-6",
      heading: {
        vi: "Quyết định sửa, giữ hay bỏ một câu hỏi",
        en: "Deciding whether to revise, retain or remove",
        zh: "决定修改、保留还是删除"
      },
      paragraphs: [
        {
          vi: "Giả sử công cụ báo tám điểm đáng ngờ, người phỏng vấn ghi nhận sáu vấn đề và hai danh sách có ba điểm chung. Tổng cộng có mười một vấn đề riêng biệt. Ba điểm chung có thể ưu tiên xem xét vì đã có lời kể cụ thể để thiết kế lại. Năm điểm chỉ máy nêu cần đánh giá tính hợp lý. Ba điểm chỉ người thật nêu cho biết điều mà quy trình mô phỏng chưa tìm thấy. Không thể coi sáu vấn đề từ một đợt thử nhỏ là toàn bộ lỗi có thể có.",
          en: "Suppose the instrument reports eight suspicious items, the interviewer notes six problems, and the two lists have three things in common. There are eleven separate issues in total. Three general points can be prioritized for consideration because there is a specific narrative for redesign. The five points indicated by the machine need to be evaluated for reasonableness. The three real-life points mentioned reveal what the simulation process did not find. Six problems from one small test cannot be considered the totality of possible errors.",
          zh: "假设仪器报告了八个可疑项目，访谈员指出了六个问题，并且两个列表有三个共同点。总共有十一个单独的问题。由于重新设计有特定的叙述，因此可以优先考虑三个一般要点。机器所指示的五个点需要评估其合理性。提到的三个现实点揭示了模拟过程没有发现的内容。一个小测试的六个问题不能被视为可能错误的总和。"
        },
        {
          vi: "Một vấn đề chỉ người thật nêu có thể là ngại thừa nhận mình thường nhờ hàng xóm nhận hộ. Chuyển từ phiếu giấy sang biểu mẫu điện tử chưa chắc làm biến mất xu hướng trình bày bản thân theo cách được xã hội chấp nhận. Phân tích tổng hợp về cách thực hiện thang tự báo cáo cho thấy cần thận trọng với kỳ vọng này. Có thể thử một lời dẫn trung tính liệt kê nhiều cách nhận hàng phổ biến rồi xem người tham gia có thấy phương án của mình được phản ánh hay không (Gnambs & Kaspar, 2017).",
          en: "One problem that only real people raise may be the reluctance to admit that they often ask their neighbors to pick things up for them. Switching from paper forms to electronic forms is unlikely to eliminate the tendency to present oneself in a socially acceptable way. Meta-analyses of self-report scale implementation suggest caution in this expectation. You might try a neutral prompt that lists a variety of common pickup methods and see if participants see their options reflected (Gnambs & Kaspar, 2017).",
          zh: "只有真正的人才会提出的一个问题可能是不愿承认他们经常要求邻居为他们收拾东西。从纸质表格转向电子表格不太可能消除以社会可接受的方式展示自己的趋势。对自我报告量表实施的荟萃分析表明，对这一预期持谨慎态度。您可以尝试使用中性提示，列出各种常见的接听方法，并查看参与者是否看到他们的选项得到反映 (Gnambs & Kaspar, 2017)。"
        },
        {
          vi: "Nếu hai nhà phân tích đề xuất hai cách gộp mức “chưa biết”, hãy tính kết quả song song theo cả hai cách và ghi lý do lựa chọn trước khi xem phương án nào thuận lợi hơn. Tư duy so sánh nhiều phân tích giúp nhìn thấy phần kết luận phụ thuộc vào quyết định xử lý. Lưu phiên bản bảng hỏi, quy tắc gộp, mã tính và bảng số đếm để người khác có thể làm lại từ dữ liệu đã được phép sử dụng (Aczel et al., 2021; Wilson et al., 2017).",
          en: "If two analysts suggest two ways to combine the “unknown” level, calculate the results in parallel in both ways and write down the reasons for your choice before deciding which option is more favorable. Comparative thinking of multiple analyzes helps to see the conclusion that depends on the treatment decision. Save your version of the questionnaire, aggregation rules, calculation code, and count table so that others can redo it from the authorized data (Aczel et al., 2021; Wilson et al., 2017).",
          zh: "如果两位分析师建议两种方法来组合“未知”水平，请并行计算两种方法的结果，并写下您选择的原因，然后再决定哪种选项更有利。多重分析的比较思维有助于得出取决于治疗决策的结论。保存您的调查问卷版本、聚合规则、计算代码和计数表，以便其他人可以根据授权数据重做 (Aczel et al., 2021; Wilson et al., 2017)。"
        },
        {
          vi: "Trong báo cáo, tách số người được mời, số tham gia và số trả lời từng câu khỏi số hồ sơ được tạo và số lần gọi mô hình. Nghiên cứu đánh giá việc báo cáo khảo sát theo CROSS cho thấy những thiếu sót có thể tồn tại ngay trong các bài đã xuất bản. Với phần mô phỏng, bổ sung thông tin về lời nhắc và cách xác minh theo GAMER. Khi chia sẻ hồ sơ mẫu, ưu tiên tình huống tự tạo và chỉ dùng những thuộc tính cần cho phép thử (EQUATOR Network, n.d.; Information Commissioner’s Office, n.d.; Newton et al., 2024).",
          en: "In the report, separate the number of invitees, participants, and responses to each question from the number of profiles created and the number of model calls. Research evaluating CROSS survey reporting shows that shortcomings can exist even in published articles. For simulation, additional information about prompts and verification according to GAMER. When sharing sample records, prioritize self-created scenarios and only use the attributes needed for testing (EQUATOR Network, n.d.; Information Commissioner’s Office, n.d.; Newton et al., 2024).",
          zh: "在报告中，将受邀者、参与者的数量以及对每个问题的回答与创建的人物档案数量和模型调用数量分开。评估 CROSS 调查报告的研究表明，即使在已发表的文章中也可能存在缺陷。对于模拟，根据 GAMER 提示和验证的附加信息。共享样本记录时，优先考虑自行创建的场景，仅使用测试所需的属性 (EQUATOR Network, n.d.; Information Commissioner’s Office, n.d.; Newton et al., 2024)。"
        },
        {
          vi: "Một quyết định kết thúc hợp lý có thể là bỏ từ “nhanh”, ghi rõ phí theo từng đơn, thêm lựa chọn chưa biết phí hiện tại và thử lại với người thường nhờ nhận hộ. Bốn thay đổi này đều có thể truy về một vấn đề cụ thể. Quyết định mở tuyến giao hàng vẫn phải chờ bằng chứng về nhu cầu tại địa bàn dự kiến. Như vậy nhóm biết chính xác khoản chi nào đã được tiết kiệm nhờ phát hiện lỗi sớm và khoản nào cần dành cho khảo sát thực địa.",
          en: "A reasonable closing decision might be to remove the word \"fast\", clearly state the fee per order, add the option of not knowing the current fee, and try again with the person who usually asks to receive it for you. These four changes can all be traced back to a specific problem. The decision to open a delivery route still has to wait for evidence of demand in the expected area. This way the team knows exactly which expenses have been saved thanks to early error detection and which ones need to be spent on field surveys.",
          zh: "合理的结束决定可能是删除“快速”一词，明确说明每个申请的费用，添加不知道当前费用的选项，然后与通常要求为您收取费用的人重试。这四个变化都可以追溯到一个具体的问题。开通送货路线的决定仍需等待预期区域的需求证据。这样，团队就可以准确地知道哪些费用由于早期错误检测而节省了哪些费用以及哪些费用需要用于现场调查。"
        }
      ],
      leadAnswer: {
        vi: "Hãy lập hai danh sách lỗi độc lập từ mô phỏng và từ người thử. Khi ghép lại, giữ cả vấn đề chỉ xuất hiện ở một bên. Chi phí của việc sửa một câu tốt đôi khi lớn hơn chi phí dành thêm một lượt thử.",
        en: "Make two independent error lists from the simulation and from the tester. When combining, keep the whole problem appearing on only one side. The cost of correcting a good sentence is sometimes greater than the cost of spending an extra try.",
        zh: "根据模拟和试答者制作两个独立的错误列表。组合时，让整个问题只出现在一侧。纠正一个好句子的成本有时比额外尝试的成本还要大。"
      }
    }
  ],
  words: 3583
};

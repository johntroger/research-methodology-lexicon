export default {
  abstract: {
    vi: "Một nhóm khảo sát muốn biết khách hàng có chấp nhận trả thêm tiền cho dịch vụ giao hàng đúng giờ hay không. Trước khi tuyển người trả lời, họ tạo các hồ sơ giả định và nhờ mô hình chọn một phương án. Bài viết phân tích ba mục đích dễ bị lẫn trong thử nghiệm này gồm kiểm tra câu chữ, dự đoán phân bố trả lời và ước lượng hành vi của khách hàng. Qua ví dụ mô phỏng về mức sẵn lòng trả, bài viết chỉ ra cách số trung bình che khuất khác biệt ở hai đầu thang đo, cách trọng số thay đổi kết quả và vì sao nhiều lần sinh câu trả lời chưa giải quyết được sai lệch lựa chọn. Những kết quả nghiên cứu về mô phỏng khảo sát được đối chiếu theo đối tượng, thước đo và nguồn dữ liệu người thật. Bài viết đề xuất chuyển các lỗi do AI gợi ý thành câu hỏi phỏng vấn nhận thức trước khi quyết định sửa bảng hỏi.",
    en: "A team simulates customers’ willingness to pay for timely delivery. We distinguish wording checks, prediction of responses and estimation of behaviour. Worked examples show how means hide tails, weights change conclusions and repeated generation leaves selection bias. We compare simulation studies by population, metric and human evidence, then turn suspected problems into cognitive interview probes before editing the survey.",
    zh: "团队模拟顾客为准时配送付费的意愿。本文区分措辞检查、回答分布预测和行为估计，用算例说明均值掩盖两端、权重改变结论及重复生成无法解决选择偏差。按人群、指标和真实数据比较研究，再把疑点转为认知访谈问题。"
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
          en: "A thirty-year-old weekly shopper in Hanoi living with family may or may not have daytime availability, a concierge or prior losses. A generated busy job adds an assumption and suggests a missing survey variable.",
          zh: "河内三十岁、每周网购、与家人同住，无法说明白天是否在家、能否代收或是否受过损失。模型补出的工作繁忙可提示遗漏变量。"
        },
        {
          vi: "Thử tạo hồ sơ thứ hai chỉ khác ở chỗ có người nhận hộ miễn phí. Nếu đáp án đổi từ đồng ý sang từ chối, ta biết việc thêm thông tin ấy có thể làm thay đổi phản hồi của hệ thống trong lần chạy này. Để diễn giải thành tác động của dịch vụ nhận hộ lên nhu cầu giao đúng giờ của người thật, còn phải giải quyết việc hai nhóm khách hàng sống ở loại nhà khác nhau, có ngân sách khác nhau và có thể tự chọn nơi ở phù hợp với thói quen mua sắm.",
          en: "Change only free parcel reception. A switch establishes sensitivity in that run. Housing, budget and residential selection still complicate causal claims about customers.",
          zh: "仅加入免费代收，答案变化说明本次模型对信息敏感。住房、预算和居住自选仍影响现实因果解释。"
        },
        {
          vi: "Nghiên cứu của Argyle và cộng sự về việc điều kiện hóa phản hồi bằng thuộc tính của các nhóm người mở ra câu hỏi liệu mô hình có thể tái hiện một số khuôn mẫu thái độ. Cần giữ nguyên đơn vị so sánh khi đọc kết quả. Mức khớp của phân bố trong một nhóm có thể cao dù mô hình không dự báo đúng lựa chọn của từng thành viên. Hai người có cùng đặc điểm được cung cấp vẫn có thể có lịch sử mua hàng và kỳ vọng trái ngược nhau (Argyle et al., 2023).",
          en: "Argyle and colleagues examine subgroup patterns under conditioning. Matching a group distribution need not predict individual choices among people with the same supplied attributes (Argyle et al., 2023).",
          zh: "Argyle 等研究条件化后的群体态度模式。拟合群体分布不保证预测属性相同者的个人选择 (Argyle et al., 2023)。"
        },
        {
          vi: "Trong một phép thử đối chiếu với dữ liệu khảo sát chính trị tại Hoa Kỳ, Bisbee và cộng sự báo cáo khác biệt về độ phân tán và các quan hệ hồi quy giữa câu trả lời tổng hợp và dữ liệu khảo sát. Điều này đặc biệt quan trọng khi mục tiêu của nhóm là tìm phân khúc nhạy cảm với phí giao hàng. Một mô phỏng có thể cho mức chấp nhận trung bình gần đúng mà vẫn xác định sai nhóm nào thay đổi mạnh nhất khi tăng giá (Bisbee et al., 2024).",
          en: "Bisbee and colleagues report differences in dispersion and regression relationships against US survey data. A close overall acceptance rate can still identify the wrong price-sensitive segment (Bisbee et al., 2024).",
          zh: "Bisbee 等与美国调查比较发现离散度和回归关系有差异。总体接受率接近也可能找错价格敏感群体 (Bisbee et al., 2024)。"
        },
        {
          vi: "Những đánh giá về đáp viên tổng hợp trong nghiên cứu người tiêu dùng cho thấy cần xét từng ứng dụng. Một nhóm chỉ muốn tìm lỗi ở câu hỏi có thể thu được giá trị từ một đáp án kỳ lạ duy nhất, miễn là sau đó kiểm tra được nguyên nhân. Một nhóm muốn mở tuyến giao hàng lại cần biết có bao nhiêu khách sẽ trả tiền trong địa bàn cụ thể. Chi phí sai quyết định và loại bằng chứng cần có khác nhau ngay cả khi hai nhóm nhập cùng một câu hỏi (Sarstedt et al., 2024).",
          en: "Consumer research calls for use-specific assessment. One unusual response can reveal a wording issue, while opening a delivery route requires local paying-demand evidence (Sarstedt et al., 2024).",
          zh: "消费者研究需分用途评估。一个异常回答可能揭示措辞问题，开通线路却需要当地实际付费需求证据 (Sarstedt et al., 2024)。"
        }
      ],
      leadAnswer: {
        vi: "Một câu trả lời sinh từ mô tả khách hàng cho biết mô hình hoàn thành tình huống ấy như thế nào. Để suy ra điều khách hàng sẽ chọn, cần thêm bằng chứng về những người được mô tả và cách họ thực sự đối diện với lựa chọn.",
        en: "A generated answer shows how a model completes the scenario. Inferring customer choice requires evidence about people and the decision they face.",
        zh: "生成回答反映模型如何补全情境。推断顾客选择还需了解真实人群和决策情境。"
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
          en: "“Pay 20,000 more for fast and punctual delivery?” combines speed and reliability. Morning flexibility and a precise window three days later can yield identical agreement but opposite investment priorities.",
          zh: "“多付两万越南盾换快速准时配送吗”混合速度与可靠性。今天上午随时收和三天后精确收都可能同意，投资方向却不同。"
        },
        {
          vi: "Giữ thời gian chờ cố định ở hai ngày và so một khoảng giao hàng từ tám đến mười hai giờ với một khoảng từ chín đến mười giờ. Người trả lời vẫn có thể thấy phương án sau kém hấp dẫn vì khoảng chín đến mười giờ trùng lịch họp. Muốn đo riêng giá trị của việc thu hẹp khoảng chờ, có thể cho họ chọn trước một giờ thuận tiện rồi mở rộng khoảng giao hàng quanh cùng thời điểm đó. Cách sửa này làm thay đổi sản phẩm được mô tả nên cần ghi trong hồ sơ thử nghiệm.",
          en: "Fix delivery at two days and compare 8–12 with 9–10. A meeting may confound window width. Centre both options on a chosen convenient time and record the changed product definition.",
          zh: "固定两天后送达，比较八至十二点和九至十点。会议可能干扰时段宽度判断。可围绕自选时间设置窗口，并记录产品定义变化。"
        },
        {
          vi: "Tiếp theo, thử xem đơn vị thanh toán có rõ không. Một người đặt mười đơn mỗi tháng sẽ hiểu hai mươi nghìn mỗi đơn thành hai trăm nghìn mỗi tháng. Người nghĩ đến gói đăng ký lại chỉ trừ hai mươi nghìn khỏi ngân sách. Đừng giải thích ngay khi người thử dừng lại. Hãy hỏi họ vừa hình dung số tiền bị trừ ở bước nào, ai trả khoản đó và họ tính tổng trong một tháng ra sao. Phỏng vấn nhận thức chú ý đến quá trình hình thành đáp án như vậy (Centers for Disease Control and Prevention, 2024; Willis, 2006).",
          en: "At ten orders, 20,000 per order becomes 200,000 monthly versus 20,000 by subscription. Probe billing point, payer and monthly arithmetic before explaining. This follows cognitive interviewing practice (Centers for Disease Control and Prevention, 2024; Willis, 2006).",
          zh: "十单每单两万即每月二十万，包月则两万。解释前先追问扣费环节、付款人和月合计，借鉴认知访谈 (Centers for Disease Control and Prevention, 2024; Willis, 2006)。"
        },
        {
          vi: "Hãy thêm một khách hàng thường nhận hàng miễn phí nhưng không biết đơn vị vận chuyển nào giao. Nếu bảng hỏi bắt buộc so với phí thông thường, người ấy có thể chọn điểm giữa để đi tiếp. Tạo đường đi riêng cho người không biết phí và cho người chưa từng có lựa chọn giờ giao. Một đáp án ở giữa thang chỉ có thể diễn giải là thái độ trung lập khi người trả lời thực sự có cơ hội bày tỏ rằng họ thiếu thông tin để đánh giá.",
          en: "A shopper unaware of usual fees may use the midpoint to proceed. Route unknown fees and no prior scheduling separately before interpreting neutrality.",
          zh: "不知道常规费用者可能为继续作答而选中点。应给不知费用和未预约过的人单独路径，再解释中立态度。"
        }
      ],
      leadAnswer: {
        vi: "Một cách dùng đáp viên ảo có thể kiểm tra được là tìm nhiều cách hiểu hợp lý của từng câu hỏi. Với mỗi cách hiểu, nhóm viết một câu hỏi dò ngắn để xác định người thuộc nhóm đích thực sự đã dùng cách nào.",
        en: "Elicit plausible readings, then write short probes to learn which interpretations actual respondents use.",
        zh: "列出合理理解，再用简短追问确认目标人群实际采用哪种理解。"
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
          en: "In a fictional benchmark, 16 of 80 with reception and 12 of 20 without agree. Rates are 20%, 60% and 28% overall. Recruitment and coverage still matter.",
          zh: "模拟样本中，可代收者八十人中十六人同意，自收者二十人中十二人同意。比例为两成、六成和总体百分之二十八，仍需考虑招募和覆盖。"
        },
        {
          vi: "Một hệ thống mô phỏng tạo ra hai mươi bốn lượt đồng ý trong tám mươi hồ sơ có chỗ nhận hộ và bốn lượt trong hai mươi hồ sơ tự nhận. Tổng vẫn bằng hai mươi tám. Nhưng dự báo của hai nhóm lần lượt là 30% và 20%. Chênh lệch tính bằng tỷ lệ tự nhận trừ tỷ lệ có người nhận hộ đã chuyển từ dương bốn mươi điểm phần trăm xuống âm mười điểm. Nếu dùng kết quả này để quyết định gửi ưu đãi cho ai trước, thứ tự ưu tiên sẽ đảo ngược.",
          en: "Simulated counts 24 and 4 also total 28. Rates of 30% and 20% change the self-reception contrast from +40 to −10 percentage points, reversing targeting.",
          zh: "模拟同意人数二十四与四，总数仍二十八。两组为三成和两成，自收减代收从正四十个百分点变成负十，目标排序逆转。"
        },
        {
          vi: "Bây giờ xét một khu dân cư có cơ cấu giả định chia đều cho hai nhóm. Nếu tạm giữ nguyên tỷ lệ trong từng nhóm, dự báo theo dữ liệu đối chiếu là một nửa của 20% cộng một nửa của 60%, tức 40%. Dự báo theo mô hình trở thành 25%. Sai số từng bị triệt tiêu trong mẫu đầu đã xuất hiện rõ khi đổi trọng số. Phép tính dựa trên giả định mạnh rằng tỷ lệ trong từng nhóm không thay đổi theo khu dân cư. Nó giúp kiểm tra độ nhạy của quyết định với cơ cấu khách hàng.",
          en: "With equal segment weights and unchanged within-group rates, reference uptake becomes 40% and simulated uptake 25%. Reweighting reveals cancellation and assumes stable conditional rates.",
          zh: "若新区两组各半且组内比例稳定，参照值为四成，模拟值为四分之一。重加权揭示原先抵消的偏差。"
        },
        {
          vi: "Ở thang điểm năm mức, hãy lưu số người ở từng điểm và xác định trước cách hiểu mức bốn. Một lựa chọn “có lẽ sẽ mua” khác với một đơn hàng đã thanh toán. Nếu sau này được phép nối với lịch sử giao dịch, có thể tính trong số người từng chọn mức bốn, bao nhiêu người thực sự dùng dịch vụ trong tháng tiếp theo khi có cơ hội. Người không có đơn hàng nào trong tháng đó cần được phân biệt với người có đơn nhưng chủ động từ chối mua thêm.",
          en: "Retain all five categories. For “probably buy”, link to permitted transactions and distinguish no opportunity next month from declining on an eligible order.",
          zh: "保留五档。对“可能购买”可在获准后关联交易，区分下月没有机会与有单却拒绝购买。"
        },
        {
          vi: "Những công cụ so sánh bộ dữ liệu tổng hợp đưa ra nhiều cách đánh giá theo cột và theo toàn bảng. Với câu hỏi ở đây, nên thêm một phép kiểm tra tính nhất quán giữa các cột. Một hồ sơ trả lời chưa từng đặt hàng nhưng mô tả chính xác lần giao trễ gần nhất cần được xem lại đường đi qua bảng hỏi. Chấm từng cột riêng có thể bỏ qua mâu thuẫn vì cả hai giá trị đều hợp lệ trong danh sách đáp án của cột tương ứng (Coutinho-Almeida et al., 2022).",
          en: "Dataset comparison includes column and table checks. A never-buyer describing the last late purchase flags routing problems even when each field is valid (Coutinho-Almeida et al., 2022).",
          zh: "数据比较可按列或整表进行。从未下单却描述最近一次延误说明跳转可能有问题，即使各列取值合法 (Coutinho-Almeida et al., 2022)。"
        }
      ],
      leadAnswer: {
        vi: "Hãy đối chiếu đồng thời mức chung, phân bố từng phương án và chênh lệch giữa các nhóm có liên quan đến quyết định. Chọn trước mức sai khác nào sẽ khiến nhóm đổi phương án kinh doanh để tránh chọn thước đo có lợi sau khi xem kết quả.",
        en: "Compare totals, response distributions and relevant subgroup differences. Specify decision-changing discrepancies before seeing results.",
        zh: "同时比较总体、选项分布与相关组间差异。事先规定哪些偏差会改变决策。"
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
          en: "Compare an attribute list, an equivalent narrative and a narrative with delivery history. Separate presentation from new information. Anamnesis motivates testing backstory conditioning against relevant benchmarks (Yu et al., 2026).",
          zh: "比较属性表、等义自述和增添配送史的自述，区分呈现与新增信息。Anamnesis 提示可用相关基准检验背景条件化 (Yu et al., 2026)。"
        },
        {
          vi: "Nếu cung cấp một vài câu trả lời mẫu, hãy kiểm tra liệu các ví dụ có vô tình đưa ra một mức giá tham chiếu. Một ví dụ chọn mười nghìn cho dịch vụ tương tự có thể làm hai mươi nghìn trở nên đắt trong ngữ cảnh đề bài. Thử đổi thứ tự, bỏ con số hoặc chỉ minh họa định dạng bằng một câu hỏi không liên quan đến giá. Các nghiên cứu về học từ ví dụ giúp đặt giả thuyết về tác dụng của định dạng và thứ tự, còn ảnh hưởng lên mức sẵn lòng trả cần đo riêng (Brown et al., 2020; Lu et al., 2022; Min et al., 2022).",
          en: "Examples can introduce price anchors. Reorder, remove prices or illustrate format on another topic. Few-shot studies motivate format and order checks, while willingness-to-pay effects require local testing (Brown et al., 2020; Lu et al., 2022; Min et al., 2022).",
          zh: "示例可能引入价格锚点。可换序、删价格或用无关问题演示格式。少样本研究支持检查格式与顺序，付费影响仍需实测 (Brown et al., 2020; Lu et al., 2022; Min et al., 2022)。"
        },
        {
          vi: "Với một hồ sơ dài, đặt cùng chi tiết “đã có người nhận hộ” ở đầu, giữa rồi cuối. Ghi nhận cả đáp án lẫn việc lý do được sinh ra có mâu thuẫn với chi tiết đó hay không. Thử thêm một cặp câu hỏi tương đương đã được người nghiên cứu thẩm định về nghĩa. Công trình về vị trí thông tin trong ngữ cảnh dài và độ nhạy với cách diễn đạt gợi ra hai nguồn biến động khác nhau mà một lần chạy duy nhất khó phát hiện (Chatterjee et al., 2024; Liu et al., 2024).",
          en: "Move free reception through a long profile, checking answers and contradictory rationales. Separately paraphrase equivalent questions to distinguish position from wording sensitivity (Chatterjee et al., 2024; Liu et al., 2024).",
          zh: "移动长档案中的代收信息，核查回答和理由矛盾。另测等义改写，区分位置和措辞敏感性 (Chatterjee et al., 2024; Liu et al., 2024)。"
        },
        {
          vi: "Một phép thử theo hành vi có thể dùng cùng một dịch vụ nhưng đổi cách ghi hai mươi nghìn đồng thành hai chục nghìn đồng. Trước khi chạy, ghi kỳ vọng hai cách nói biểu thị cùng số tiền. Nếu mô hình thay đổi đáp án, xem nó có hiểu sai đơn vị tiền hay chỉ thay đổi mức lựa chọn trong khi vẫn diễn giải giá đúng. Đưa cả hai cách nói vào buổi thử với người thật trước khi kết luận cách nào dễ hiểu hơn đối với khách hàng (Ribeiro et al., 2020).",
          en: "Try equivalent Vietnamese expressions for 20,000 đồng. Separate currency misreading from a changed preference despite correct arithmetic, then test both with customers (Ribeiro et al., 2020).",
          zh: "测试两种等价的两万越南盾说法，区分金额误读和金额正确时选择改变，再让真实顾客试答 (Ribeiro et al., 2020)。"
        },
        {
          vi: "Cuối cùng, ghi số lần hệ thống từ chối trả lời theo từng kiểu hồ sơ. Nghiên cứu mô phỏng thái độ với câu hỏi nhạy cảm cho thấy hành vi từ chối có thể thay đổi theo mô hình và thiết kế lời nhắc. Trong khảo sát giao hàng, chưa có căn cứ để gán cùng mức từ chối ấy. Điều cần mang sang là cách đặt mẫu số. Báo cáo số yêu cầu đã gửi, số đầu ra có thể đọc được, số câu trả lời hợp lệ và lý do từng nhóm bị loại (Perez et al., 2026).",
          en: "Sensitive polling research shows refusal varies across models and prompts. Transfer denominator reporting, not rates, to delivery research. Count requests, readable outputs, valid answers and exclusions (Perez et al., 2026).",
          zh: "敏感调查中的拒答随模型和提示变化。配送研究可借鉴分母记录，分别统计请求、可读输出、有效回答及排除原因 (Perez et al., 2026)。"
        }
      ],
      leadAnswer: {
        vi: "Muốn biết điều gì làm thay đổi phản hồi, hãy giữ lại hồ sơ ban đầu và chỉ sửa một thành phần trong từng cặp thử. Tách biến động giữa các lần chạy khỏi thay đổi do cách mô tả hoặc do bộ câu hỏi.",
        en: "Change one element per pair. Separate rerun variation from profile and questionnaire effects.",
        zh: "每对只改一个因素，分开重跑、档案和问卷效应。"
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
          en: "Krsteski and colleagues examine rectification using human observations. Spending all responses on tuning has an opportunity cost. Restating supplied local rates tests information use (Krsteski et al., 2026).",
          zh: "Krsteski 等考察借助真人观察校正预测。把全部回答用于调优有机会成本。复述已给地区比例只能测试信息使用 (Krsteski et al., 2026)。"
        },
        {
          vi: "Có thể minh họa nguyên lý hiệu chỉnh bằng một ví dụ riêng. Mô hình dự đoán mức chấp nhận trung bình là 35% trên danh sách khách hàng có đủ thông tin. Trong một mẫu ngẫu nhiên đơn giản từ chính danh sách ấy, giả sử dự đoán trung bình của mô hình là 38% và mức trả lời có của người thật là 30%. Chênh lệch quan sát trừ dự đoán trong mẫu bằng âm tám điểm phần trăm. Cộng phần chênh lệch này vào mức dự đoán toàn danh sách cho ước lượng 27%.",
          en: "Suppose mean predicted uptake is 35% on a customer list. In a simple random subsample, predictions average 38% and human acceptance 30%. Adding the −8 point residual to 35% yields 27%.",
          zh: "假设名单预测均值为百分之三十五。简单随机子样本预测为百分之三十八，真人为百分之三十。把负八个百分点的残差加回，得到百分之二十七。"
        },
        {
          vi: "Phép cộng trên tận dụng việc có dự đoán cho cả người trong và ngoài mẫu. Nó đòi hỏi dữ liệu đối chiếu được chọn theo cách cho phép ước lượng sai số trung bình của toàn danh sách và quy tắc dự đoán đã được cố định độc lập với câu trả lời dùng để đánh giá. Nếu chỉ người đang khiếu nại giao hàng tham gia trả lời, chênh lệch âm tám điểm có thể không áp dụng được cho người khác. Ngay cả khi lấy mẫu đúng, vẫn phải lượng hóa bất định của phần hiệu chỉnh.",
          en: "This requires fixed predictions and sampling that supports estimating list-wide residuals. Complainants alone may be unrepresentative. Quantify uncertainty in the correction even under sound sampling.",
          zh: "需固定预测规则并确保样本可估计全名单平均误差。仅投诉者回应可能缺乏代表性。即使抽样合理也须量化校正不确定性。"
        },
        {
          vi: "Một câu hỏi hữu ích là liệu các sai số cá nhân có ít biến động hơn bản thân câu trả lời hay không. Nếu mô hình dự đoán cùng một xác suất cho tất cả khách, phần cộng trừ sẽ triệt tiêu và kết quả trở về đúng trung bình mẫu người thật. Nếu những dự đoán thay đổi thất thường, sai số có thể phân tán hơn chính câu trả lời. Vì thế nên so với phương án chỉ dùng dữ liệu khảo sát khi đánh giá lợi ích của việc bổ sung mô phỏng.",
          en: "Compare residual spread with outcome spread. Constant predictions cancel, returning the human sample mean. Erratic predictions may increase variance. Include a survey-only baseline.",
          zh: "比较残差和回答的离散性。恒定预测相消后回到真人样本均值，波动无规律的预测甚至会增加方差。应设纯调查基准。"
        },
        {
          vi: "Khi một số người thật bỏ trống câu hỏi về thu nhập, đừng để đáp viên ảo tự điền cho đủ rồi coi thông tin mới như dữ kiện đã quan sát. Lý do bỏ trống có thể liên quan đến chính mức thu nhập hoặc cảm giác bị đánh giá. Tài liệu về dữ liệu thiếu lưu ý rằng cơ chế thiếu khác nhau dẫn đến những điều kiện suy luận khác nhau. Có thể thử một số giả định về nhóm bỏ trống rồi báo cáo kết luận nào thay đổi cùng giả định (Heymans & Twisk, 2022).",
          en: "Avoid treating generated incomes as observations. Missingness may depend on income itself. Vary assumptions about nonrespondents and report which conclusions change (Heymans & Twisk, 2022).",
          zh: "勿把生成收入当作观察值。缺失可能与收入本身有关，应改变对未答者的假设并报告结论变化 (Heymans & Twisk, 2022)。"
        }
      ],
      leadAnswer: {
        vi: "Khi ngân sách hạn chế, hãy xác định phần dữ liệu nào dùng để phát triển bảng hỏi, phần nào dùng để điều chỉnh mô phỏng và phần nào dành để kiểm tra kết quả cuối. Một người đã góp ý sửa câu thường biết nhiều hơn người gặp câu ấy lần đầu.",
        en: "Reserve separate data for questionnaire development, simulation adjustment and evaluation. Someone who edited a question knows more than a first-time respondent.",
        zh: "分别保留问卷开发、模拟校正及最终评估资料。参与改题者比首次作答者更了解题意。"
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
          en: "Eight machine and six human issues with three overlaps yield eleven distinct issues. Review the shared three, assess five machine-only concerns and learn from three human-only misses. Six observed issues are not exhaustive.",
          zh: "机器八项、真人六项、重叠三项，共十一项。优先看共同项，审查机器独有五项，研究真人独有三项。小规模试测无法穷尽问题。"
        },
        {
          vi: "Một vấn đề chỉ người thật nêu có thể là ngại thừa nhận mình thường nhờ hàng xóm nhận hộ. Chuyển từ phiếu giấy sang biểu mẫu điện tử chưa chắc làm biến mất xu hướng trình bày bản thân theo cách được xã hội chấp nhận. Phân tích tổng hợp về cách thực hiện thang tự báo cáo cho thấy cần thận trọng với kỳ vọng này. Có thể thử một lời dẫn trung tính liệt kê nhiều cách nhận hàng phổ biến rồi xem người tham gia có thấy phương án của mình được phản ánh hay không (Gnambs & Kaspar, 2017).",
          en: "People may hesitate to mention relying on neighbours. Evidence on self-report modes cautions against assuming digital forms remove desirability effects. Test a neutral list of common arrangements (Gnambs & Kaspar, 2017).",
          zh: "有人不愿提及请邻居代收。自报研究提示电子化未必消除社会赞许偏差。可试中性列举常见收货安排 (Gnambs & Kaspar, 2017)。"
        },
        {
          vi: "Nếu hai nhà phân tích đề xuất hai cách gộp mức “chưa biết”, hãy tính kết quả song song theo cả hai cách và ghi lý do lựa chọn trước khi xem phương án nào thuận lợi hơn. Tư duy so sánh nhiều phân tích giúp nhìn thấy phần kết luận phụ thuộc vào quyết định xử lý. Lưu phiên bản bảng hỏi, quy tắc gộp, mã tính và bảng số đếm để người khác có thể làm lại từ dữ liệu đã được phép sử dụng (Aczel et al., 2021; Wilson et al., 2017).",
          en: "Compare alternative treatments of “unsure”, documenting rationales before viewing preferred results. Preserve questionnaire versions, recodes, code and counts for authorised reproduction (Aczel et al., 2021; Wilson et al., 2017).",
          zh: "并行比较“不确定”的处理方式，预先记录理由。保存问卷版本、重编码、代码及计数以供授权复核 (Aczel et al., 2021; Wilson et al., 2017)。"
        },
        {
          vi: "Trong báo cáo, tách số người được mời, số tham gia và số trả lời từng câu khỏi số hồ sơ được tạo và số lần gọi mô hình. Nghiên cứu đánh giá việc báo cáo khảo sát theo CROSS cho thấy những thiếu sót có thể tồn tại ngay trong các bài đã xuất bản. Với phần mô phỏng, bổ sung thông tin về lời nhắc và cách xác minh theo GAMER. Khi chia sẻ hồ sơ mẫu, ưu tiên tình huống tự tạo và chỉ dùng những thuộc tính cần cho phép thử (EQUATOR Network, n.d.; Information Commissioner’s Office, n.d.; Newton et al., 2024).",
          en: "Separate invitations, participants and item responses from synthetic profiles and model calls. Draw on CROSS reporting assessments and GAMER. Share minimal fictional profiles (EQUATOR Network, n.d.; Information Commissioner’s Office, n.d.; Newton et al., 2024).",
          zh: "区分邀请数、参与人数、单题回答数与模拟档案及调用次数。参考 CROSS 报告评估和 GAMER，共享最少必要的虚构信息 (EQUATOR Network, n.d.; Information Commissioner’s Office, n.d.; Newton et al., 2024)。"
        },
        {
          vi: "Một quyết định kết thúc hợp lý có thể là bỏ từ “nhanh”, ghi rõ phí theo từng đơn, thêm lựa chọn chưa biết phí hiện tại và thử lại với người thường nhờ nhận hộ. Bốn thay đổi này đều có thể truy về một vấn đề cụ thể. Quyết định mở tuyến giao hàng vẫn phải chờ bằng chứng về nhu cầu tại địa bàn dự kiến. Như vậy nhóm biết chính xác khoản chi nào đã được tiết kiệm nhờ phát hiện lỗi sớm và khoản nào cần dành cho khảo sát thực địa.",
          en: "Remove “fast”, specify per-order fees, allow unknown fees and retest with reception users. Route investment still awaits local demand evidence.",
          zh: "删去“快速”，标清按单计费，增加未知费用选项，并找常用代收者复测。开通线路仍需当地需求证据。"
        }
      ],
      leadAnswer: {
        vi: "Hãy lập hai danh sách lỗi độc lập từ mô phỏng và từ người thử. Khi ghép lại, giữ cả vấn đề chỉ xuất hiện ở một bên. Chi phí của việc sửa một câu tốt đôi khi lớn hơn chi phí dành thêm một lượt thử.",
        en: "Build separate issue lists from simulation and human testing. Retain one-sided findings. Editing a sound question can cost more than another test.",
        zh: "分别整理模拟和真人问题，保留单边发现。误改好问题有时比再试一次代价更大。"
      }
    }
  ],
  words: 3583
};

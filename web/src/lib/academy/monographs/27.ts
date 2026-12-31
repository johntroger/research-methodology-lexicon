export default {
  "abstract": {
    "vi": "Hành khách sẵn lòng trả thêm bao nhiêu để bớt năm phút chờ? Chuyên khảo kết hợp hướng dẫn thiết kế thí nghiệm lựa chọn với nghiên cứu về hành vi đi xe và tổng hợp về sai lệch giữa ý định và hành vi. Ba thẻ mô phỏng cho phép giữ vé thường hoặc chọn một trong hai dịch vụ mới. Độc giả lập kế hoạch thử cách hiểu với hành khách, kiểm thứ tự thẻ và dựng dữ liệu dạng dài. Từ hai hệ số giả định, bài tính được mức đánh đổi 2.000 đồng, với khoảng xấp xỉ 95% từ 1.186 đến 2.814 đồng theo các giả định về phương sai. Bài so sánh mô hình hệ số chung và mô hình có sở thích khác nhau, chỉ ra rủi ro khi hệ số giá gần không và đề xuất đối chiếu giao dịch khi có dịch vụ thật. Các con số chỉ dùng để kiểm tra cách tính, chưa có khảo sát hành khách.",
    "en": "What would passengers pay to save five minutes? We combine choice design guidance, bus behaviour research and syntheses on intention versus behaviour. Three simulated cards allow current service or two alternatives. Readers plan passenger comprehension testing, check order and build long data. Two assumed coefficients imply VND 2,000 with an approximate 95% interval of VND 1,186 to 2,814 under stated variance assumptions. We compare common and heterogeneous preferences, examine near-zero fare slopes and propose purchase validation once services exist. These are calculation checks. No passengers have been surveyed.",
    "zh": "少等五分钟值多少？本文结合选择设计指南、公交行为研究与意向行为偏差综述。三张模拟卡允许保留普通票或选两种新服务。读者规划乘客理解测试、查顺序并建长表。两个假设系数给出2,000盾，按方差假设约95%区间为1,186至2,814盾。比较共同和异质偏好，讨论价格系数近零风险，建议开线后核对交易。数字仅供验算，尚未调查乘客。"
  },
  "sections": [
    {
      "id": "study-27-2",
      "heading": {
        "vi": "Ba thẻ để thử cách đọc",
        "en": "Three cards for testing comprehension",
        "zh": "三张卡试读"
      },
      "paragraphs": [
        {
          "vi": "Thẻ một ghi vé A giá 10.000 đồng, chờ bảy phút và vé B giá 11.000 đồng, chờ năm phút. Vé thường C giữ giá 8.000 đồng, chờ mười hai phút như hiện tại. Hỏi người đọc nếu chọn A thì ví tiền vơi bao nhiêu và so với C phải trả thêm bao nhiêu. Câu trả lời mong đợi cho phép tính là mười nghìn và hai nghìn. Nếu họ trả lời mười tám nghìn, chữ “tăng cường” có thể đã khiến họ hiểu phải mua thêm một vé sau khi trả tiền vé thường.",
          "en": "Card one offers A at 10,000 for seven minutes and B at 11,000 for five. Regular C stays 8,000 for twelve. Ask total A payment and extra over C. Expected arithmetic is ten thousand and two thousand. Eighteen thousand suggests “extra service” meant buying a second ticket after the regular one.",
          "zh": "卡一A一万等七分钟，B一万一等五分钟。普通C仍八千等十二分钟。问A总付及比C多付，算术答案一万与两千。答一万八可能把加班线理解为普通票外另购。"
        },
        {
          "vi": "Thẻ hai giữ A ở 10.000 đồng nhưng đổi thời gian chờ thành chín phút. Vé B giá 12.000 đồng và chờ bốn phút. Thẻ ba đưa A xuống 9.000 đồng với tám phút chờ, B giá 12.000 đồng với sáu phút chờ. C giữ nguyên trên cả ba thẻ. So A ở hai thẻ đầu giúp thấy một giá có thể đi với hai thời gian. So B ở hai thẻ cuối cho phép làm lại phép kiểm này tại một mức giá khác. Mỗi lần trình bày lại toàn bộ giá trị của C.",
          "en": "Card two keeps A at 10,000 with nine minutes. B costs 12,000 for four. Card three sets A at 9,000 for eight and B at 12,000 for six. C stays constant and fully displayed. Compare A across the first two and B across the last two to see two waits at each of two prices.",
          "zh": "卡二A一万等九分钟，B一万二等四分钟。卡三A九千等八分钟，B一万二等六分钟。每卡完整重显固定C。比前两卡A与后两卡B，可见两种价格各有不同等候。"
        },
        {
          "vi": "Đặt một chiếc bút lên cột giá và thử chọn chỉ dựa vào thời gian. Sau đó che thời gian và chọn theo giá. Nếu một vé thắng cả hai lượt xét và mọi thứ khác giữ nguyên, thẻ ấy có một phương án trội rõ. Một thẻ dễ có thể dùng kiểm tra cách hiểu nhưng nhiều thẻ như thế cho ít thông tin về sự đánh đổi. Khi người trả lời bỏ qua phương án trội, hỏi họ đã suy ra điều gì khác về dịch vụ trước khi gắn cờ mất tập trung.",
          "en": "Cover price and pick by time, then cover time and pick by price. A winner on both with all else fixed clearly dominates. One easy card may check comprehension, but many teach little about trade-offs. Ask what else riders inferred before flagging inattention when they reject dominance.",
          "zh": "遮价格按时间选，再遮时间按价格选。其余相同且两次均胜即明显占优。一张易卡可查理解，过多难学权衡。拒绝占优项时先问推断了什么，再考虑标不专心。"
        },
        {
          "vi": "Ba thẻ chỉ dùng để thử câu chữ. Để lập bộ chính thức, liệt kê các mức giá và thời gian khả thi với điều độ viên, loại tổ hợp không vận hành được rồi xây nhiều bộ theo mô hình định ước lượng. Kiểm tra hạng của ma trận chênh lệch thuộc tính trong từng bộ lựa chọn khi ghép các bộ lại. Nếu một cột luôn bằng hai lần cột khác thì không thể tách riêng hai hệ số. Kiểm thêm độ chính xác dự kiến bằng cách mô phỏng các kiểu khách có thể gặp (de Bekker-Grob et al., 2015; Johnson et al., 2013).",
          "en": "Three cards test wording only. For the field design agree feasible levels with dispatchers, remove impossible combinations and build sets for the intended model. Check the rank of stacked within-set attribute differences. A column always twice another precludes separate coefficients. Simulate plausible rider types to assess precision (de Bekker-Grob et al., 2015; Johnson et al., 2013).",
          "zh": "三卡仅试措辞。正式设计与调度定可行水平，删不可运营组合，按目标模型建多组。检查组内属性差堆叠矩阵的秩。某列恒为另一列两倍则不能分估。模拟可能的乘客类型检查精度 (de Bekker-Grob et al., 2015; Johnson et al., 2013)。"
        },
        {
          "vi": "Giữ vé thường cho phép từ chối dịch vụ mới. Người đi bộ về nhà hoặc gọi xe khác vẫn chưa có chỗ trong ba lựa chọn. Nếu mục tiêu là dự báo tổng lượng khách cho tuyến, cần thêm phương án không đi xe buýt với bối cảnh phù hợp và lấy mẫu cả người đang dùng phương tiện khác. Chỉ phỏng vấn người đang đứng ở trạm sẽ bỏ qua nhiều khách tiềm năng. Hãy ghi rõ phạm vi này lên đầu bảng dự báo để người lập ngân sách không nhân nhầm với dân số toàn thành phố.",
          "en": "Keeping regular service allows rejecting new offers. Walking or hiring a ride is still absent. Forecasting route demand requires an outside option and sampling other transport users. Stop interviews miss potential riders. Label forecast scope to prevent multiplying by city population.",
          "zh": "保留普通票可拒新服务，却不能步行或叫车。预测总客流需加不乘公交选项并纳入其他方式使用者。站点访谈漏潜在乘客。预测表注明范围，避免乘全市人口。"
        }
      ],
      "leadAnswer": {
        "vi": "Đưa cho mỗi người cùng một bối cảnh. Họ đã đến trạm để đi làm sáng thứ hai và phải chọn một trong ba dịch vụ đang mở bán. Mỗi vé dùng một lượt, cùng nơi xuống, cùng thời gian trên xe và cùng khả năng có chỗ ngồi. Giá ghi trên thẻ là tổng tiền phải trả.",
        "en": "Everyone has arrived for a Monday commute and must pick one of three available services. Tickets cover one trip with identical destination, ride time and seating chance. Each displayed fare is the full payment.",
        "zh": "统一情境为周一上班已到站，须选三项在售服务之一。单程同目的地、车内时间和有座概率。标价是总付款。"
      }
    },
    {
      "id": "study-27-3",
      "heading": {
        "vi": "Thử thẻ với người sẽ mua vé",
        "en": "Testing cards with potential buyers",
        "zh": "请潜在购票人试读"
      },
      "paragraphs": [
        {
          "vi": "Thử trước bằng bản giấy ở nơi không có nhân viên bán vé đứng cạnh. Đưa một thẻ mỗi lần và hỏi người tham gia hiểu thời gian chờ bắt đầu từ lúc nào. Có người tính từ khi mở ứng dụng ở nhà, có người tính từ khi quét vé. Quy định của bài tập là từ lúc tới trạm đến lúc bước lên xe. Nếu hai cách hiểu vẫn cùng xuất hiện, thêm hình một người đứng tại trạm và đồng hồ rồi thử phiên bản mới với người chưa từng xem thẻ cũ.",
          "en": "Test paper cards away from ticket staff. Present one at a time and ask when waiting begins. Some may count from opening an app at home, others from scanning. Define arrival at stop to boarding. If ambiguity persists, add a person at the stop and clock and retest with fresh participants.",
          "zh": "避开售票员逐张试纸卡。问何时开始等。有人从家里打开应用算，有人从扫码算。本例从到站至上车。若仍有歧义，加站台人物与钟，再请没见过旧卡的人试。"
        },
        {
          "vi": "Hỏi tiếp bảy phút là thời gian chắc chắn hay trung bình qua nhiều chuyến. Chờ đúng bảy phút mỗi sáng và có hôm chờ một phút, hôm khác chờ mười ba phút có thể cùng trung bình. Người phải chấm công đúng giờ có thể coi hai dịch vụ này khác hẳn nhau. Nếu độ tin cậy thường xuyên được nhắc tới, hãy cân nhắc đưa xác suất trễ vào thiết kế sau hoặc mô tả độ dao động giống nhau trên mọi vé. Ghi lại quyết định vì nó thay đổi cách hiểu hệ số thời gian.",
          "en": "Ask whether seven minutes is guaranteed or average. Exactly seven daily and alternating one and thirteen can share a mean. Clocking in on time makes them different. If reliability recurs, consider a lateness attribute later or specify equal variability. Document the decision because it changes the time coefficient’s meaning.",
          "zh": "再问七分钟是保证还是平均。每天七分钟与一天一分一天十三分均值相同，打卡者却可能区别对待。若常提可靠性，可另设晚点概率或说明波动相同。记录决定，它改变时间系数含义。"
        },
        {
          "vi": "Trong thiết kế trong chủ thể (within-subjects design), cùng người xem nhiều thẻ. Để cân bằng vị trí, chia người thử ngẫu nhiên vào ba thứ tự 123, 231 và 312 theo hình vuông Latinh. Mỗi thẻ xuất hiện một lần ở đầu, giữa và cuối trong ba chuỗi. Tuy vậy thẻ một luôn đứng trước thẻ hai khi chúng nối tiếp theo chiều đó trong vòng xoay. Thêm ba chuỗi đảo 321, 132 và 213 nếu cần cân bằng cả hai hướng tiếp nối trực tiếp. Theo dõi riêng vị trí trái phải của vé trên màn hình (Williams, 1949).",
          "en": "In a within-subjects design riders see multiple cards. Randomise to Latin square orders 123, 231 and 312. Each card occupies each position once, yet cyclic successors favour one direction, such as one then two. Add reversals 321, 132 and 213 to balance immediate transitions both ways. Track left-right ticket positions separately (Williams, 1949).",
          "zh": "被试内设计每人看多卡。随机分拉丁方顺序123、231、312，每卡各位置一次，但相邻方向偏向如一接二。加反序321、132、213可平衡双向紧邻。另记屏幕票种左右位置 (Williams, 1949)。"
        },
        {
          "vi": "Một nhân viên mặc đồng phục có thể khiến người trả lời muốn tỏ ra ủng hộ giao thông công cộng. Đó là một biểu hiện có thể có của thiên lệch mong muốn xã hội (social desirability bias). Một người khác lại đoán nhóm đang muốn chứng minh dịch vụ mới đáng tiền rồi cố chọn theo ý nhóm. Hiệu ứng kỳ vọng của người làm thí nghiệm (experimenter demand effects) cần được kiểm tra bằng cách thay đổi hướng dẫn hoặc người giới thiệu trong một thử nghiệm đã lên kế hoạch. Cùng một lựa chọn đắt tiền chưa đủ phân biệt hai cơ chế (Crowne & Marlowe, 1960; de Quidt et al., 2018; Zizzo, 2010).",
          "en": "A uniform may prompt visible support for transit through social desirability bias. Another rider infers the team wants premium service endorsed and complies. Test experimenter demand effects by planned variation in introductions or instructions. One costly choice cannot distinguish mechanisms (Crowne & Marlowe, 1960; de Quidt et al., 2018; Zizzo, 2010).",
          "zh": "制服可能通过社会期许偏差促人表态支持公交。另有人猜团队想证明新服务值得而迎合。可计划改变介绍者或说明检验实验者需求效应。一次选贵票无法区别机制 (Crowne & Marlowe, 1960; de Quidt et al., 2018; Zizzo, 2010)。"
        },
        {
          "vi": "Tính tương thích khuyến khích (incentive compatibility) đòi hỏi xem quy tắc thực hiện có làm người tham gia muốn bộc lộ lựa chọn họ thực sự mong muốn hay không. Nếu nói sẽ rút một thẻ để bán vé thật, cần bảo đảm mọi dịch vụ có thể cung cấp, giá đúng như công bố và người tham gia hiểu khả năng phải thanh toán trước khi đồng ý. Không hứa một chuyến tăng cường chưa tồn tại. Nếu chỉ khảo sát giả định, ghi rõ không thu tiền, tách thù lao tham gia khỏi giá vé và bàn nguy cơ trả lời khác lúc mua (Loomis, 2011).",
          "en": "Incentive compatibility asks whether implementation encourages revealing genuine choices. Drawing a binding ticket requires deliverable services, posted prices and informed agreement to possible payment. Never promise a nonexistent extra bus. For hypothetical surveys disclose no charge, separate participation payments from fares and discuss divergence at purchase (Loomis, 2011).",
          "zh": "激励相容性看执行规则是否鼓励真实选择。抽卡真售须能兑现服务、遵守价格并事先知情同意可能付款。不能许诺未开行班车。假设调查注明不收费，分开参与报酬与票价，讨论购买差异 (Loomis, 2011)。"
        }
      ],
      "leadAnswer": {
        "vi": "Bắt đầu thử nghiệm nhận thức (cognitive pretesting) bằng cách mời người thường xuyên đi xe, người ít đi và người từng bỏ tuyến kể lại lựa chọn theo cách của mình. Xin phép trước khi ghi âm và cho phép dừng bất kỳ lúc nào. Hỏi về cách hiểu sau khi họ chọn để giảm gợi ý (Beatty & Willis, 2007).",
        "en": "Start cognitive pretesting with regular, occasional and former riders describing decisions in their own words. Obtain recording consent and allow withdrawal. Probe after choice to limit cues (Beatty & Willis, 2007).",
        "zh": "认知预测试请常客、偶乘者与弃乘者自行描述。录音先获同意，可随时退出。选择后追问题意以减少提示 (Beatty & Willis, 2007)。"
      }
    },
    {
      "id": "study-27-4",
      "heading": {
        "vi": "Từ chín dòng dữ liệu đến xác suất chọn",
        "en": "From nine rows to choice probabilities",
        "zh": "从九行到选择概率"
      },
      "paragraphs": [
        {
          "vi": "Nếu một người chọn A, C rồi B thì cột chọn theo thứ tự A, B, C lần lượt là 100, 001 và 010 khi đọc ba ô liên tiếp trong từng thẻ. Tổng của từng bộ bằng một. Hai số một trong cùng bộ có thể do chạm màn hình hai lần. Ba số không có thể do mất kết nối. Hãy đối chiếu nhật ký và quy tắc xử lý bỏ dở đã định trước. Gán ba số không thành chọn C sẽ đẩy tỷ lệ giữ vé cũ lên bằng một quyết định của người nhập liệu (Nosek et al., 2018).",
          "en": "For choices A, C, B the successive A-B-C triples are 100, 001 and 010. Each sums to one. Two ones could reflect double taps. All zeros could mean disconnection. Check logs and prespecified incomplete-task rules. Coding zeros as C inflates retention by data-entry decision (Nosek et al., 2018).",
          "zh": "依次选A、C、B时按ABC排列为100、001、010，各和为一。两个一可能重复点击，全零可能断线。核对日志和预定中断规则。全零改C会人为抬高保留率 (Nosek et al., 2018)。"
        },
        {
          "vi": "Hồi quy logistic đa thức (multinomial logistic regression) thường được giới thiệu bằng các loại kết quả và đặc điểm của người chọn. Ở đây giá và phút thay đổi theo từng phương án nên cần đặc tả tiện ích theo thuộc tính vé trong từng bộ. Ở mô hình logit cơ sở, lấy hàm mũ của phần tiện ích quan sát được cho một vé rồi chia cho tổng ba hàm mũ trong thẻ đó. Một biến thu nhập cộng cùng lượng vào cả ba tiện ích sẽ bị triệt tiêu. Có thể cho thu nhập tương tác với giá để kiểm tra độ nhạy khác nhau (Hauber et al., 2016; Train, 2009).",
          "en": "Multinomial logistic regression is often introduced with outcome categories and chooser characteristics. Here specify utility by alternative attributes within sets. Basic logit divides each exponentiated observed utility by the sum over three. Identical income additions cancel. Interact income with price to investigate differential sensitivity (Hauber et al., 2016; Train, 2009).",
          "zh": "多项Logistic回归常从类别和个人特征讲起。这里按组内各票属性设效用。基本模型把某票可观测效用的指数除三项指数和。相同收入项会抵消，可设收入与价格交互查敏感性差异 (Hauber et al., 2016; Train, 2009)。"
        },
        {
          "vi": "Để tính tay, đặt mọi hằng số riêng của vé bằng không, hệ số mỗi phút là −0,08 và mỗi nghìn đồng là −0,20. Trên thẻ một, phần xác định của tiện ích A là −2,56, của B là −2,60 và của C là −2,56. Trừ cùng giá trị của C khỏi cả ba cho trọng số tương đối bằng một, khoảng 0,961 và một sau khi lấy hàm mũ. Chia từng trọng số cho tổng cho xác suất xấp xỉ 33,77%, 32,45% và 33,77%. Đây là dự báo theo giả định, chưa có lượt mua nào.",
          "en": "For hand calculation set ticket constants to zero, minute coefficient −0.08 and per thousand −0.20. Card one utilities are −2.56, −2.60 and −2.56. Subtract C and exponentiate for weights one, about 0.961 and one. Normalise to about 33.77%, 32.45% and 33.77%. These assumptions predict choices without observed purchases.",
          "zh": "手算各常数为零，每分钟系数−0.08、每千盾−0.20。卡一效用−2.56、−2.60、−2.56。减C再取指数得一、约0.961、一。归一化约33.77%、32.45%、33.77%。仅是假设预测，未观察购买。"
        },
        {
          "vi": "Giảm riêng thời gian A từ bảy xuống sáu phút làm trọng số của A tăng lên khoảng 1,083 khi so với C. Xác suất mới khoảng 35,6%, tăng gần 1,8 điểm phần trăm. Muốn tính tác động biên trung bình (average marginal effects, AME) cho thay đổi rời rạc này, tính hai dự báo trên từng bộ đủ điều kiện, lấy chênh lệch rồi bình quân theo đối tượng muốn mô tả. Nếu số thẻ hoàn thành khác nhau, bình quân theo người và bình quân theo thẻ có thể cho hai kết quả. Nêu rõ cách cân trọng số (Williams, 2012).",
          "en": "Reducing only A from seven to six minutes raises its weight to about 1.083 relative to C. Probability becomes about 35.6%, up nearly 1.8 percentage points. For average marginal effects of this discrete change compute paired predictions in each eligible set and average differences for the target population. Unequal completions make rider and card averages differ. Specify weighting (Williams, 2012).",
          "zh": "仅A从七分降至六分，相对C权重约1.083，概率约35.6%，升近1.8个百分点。求此离散变化的平均边际效应，应逐合格组预测两次并按目标对象平均差值。完成卡数不等时按人和按卡有别，须明示权重 (Williams, 2012)。"
        }
      ],
      "leadAnswer": {
        "vi": "Mỗi người làm ba thẻ, mỗi thẻ có ba vé nên tệp dạng dài có chín dòng cho một người hoàn thành. Ghi mã người, mã thẻ, mã vé, giá theo nghìn đồng, phút chờ và biến nhận giá trị một cho vé được chọn. Khóa bộ lựa chọn phải gồm cả người lẫn thẻ.",
        "en": "Three cards with three tickets yield nine long-format rows per completer. Record person, card, ticket, fare in thousands, wait minutes and a chosen indicator. Identify sets by person and card together.",
        "zh": "每人三卡每卡三票，完成者长表九行。记人、卡、票、千盾价格、等候分钟和选中标记。人和卡共同标识选择组。"
      }
    },
    {
      "id": "study-27-5",
      "heading": {
        "vi": "Khi nào hai nghìn đồng là mức đánh đổi hợp lý?",
        "en": "When does two thousand make sense?",
        "zh": "两千盾何时合理"
      },
      "paragraphs": [
        {
          "vi": "Viết hệ số thời gian là b và hệ số giá là c. Với một phút giảm đi, thay đổi tiện ích là âm b cộng c nhân số nghìn đồng trả thêm. Đặt tổng bằng không ta được b chia c, bằng 0,4 nghìn đồng mỗi phút. Nếu cột thời gian ban đầu được mã hóa là số phút tiết kiệm, hệ số kỳ vọng mang dấu dương và công thức cho một phút tăng ở cột đó phải đổi dấu. Kiểm lại bằng cách thế giá mới và thời gian mới vào hai tiện ích ban đầu.",
          "en": "Let b denote time and c price. One minute less changes utility by negative b plus c times extra thousands. Setting zero gives b over c, or 0.4 thousand per minute. Coding minutes saved instead yields an expected positive coefficient and reverses the sign for a unit increase. Substitute new fare and time into original utilities to check.",
          "zh": "记时间系数b、价格c。少等一分钟的变化为负b加c乘加付千盾数。令零得b除c，即每分钟0.4千盾。若编码节省分钟，预期系数为正，增加一分钟公式须换符号。代回新价与时间核对。"
        },
        {
          "vi": "Thử phá phép tính bằng cách nhập giá theo đồng thay vì nghìn đồng. Hệ số giá tương ứng phải thành −0,0002 mỗi đồng. Tỷ số cho năm phút bây giờ bằng 2.000 trực tiếp. Nếu chương trình vẫn nhân thêm một nghìn ở bước xuất bảng thì mức giá nhảy lên hai triệu đồng. Đây là lỗi có thể phát hiện trước khi thu một phiếu thật. Cho AI đọc tên cột cùng đơn vị và yêu cầu viết phép thế số ở cả hai thang đo, sau đó tự nhân lại.",
          "en": "Switch to dong instead of thousands. Price coefficient becomes −0.0002 per dong. Five minutes gives 2,000 directly. Another thousand multiplier in exports gives two million. Catch this before fieldwork. Supply AI column names and units, request substitution on both scales and multiply independently.",
          "zh": "改用盾，价格系数应为每盾−0.0002。五分钟直接得2,000。导表再乘千就成两百万。实测前即可发现。给AI列名与单位，要求按两种尺度代入，再自行复算。"
        },
        {
          "vi": "Nếu hệ số giá dương, hãy kiểm tra giá có vô tình đi cùng dịch vụ tốt chưa mô tả hoặc người trả lời có hiểu giá là tiền được hoàn hay không. Nếu hệ số gần không và khoảng ước lượng đi qua không, tỷ số có thể đổi dấu và lớn bất thường. Dừng công bố mức tiền duy nhất. Báo hệ số thành phần, kiểm tra lại phạm vi giá và xem dữ liệu có phân biệt được các lựa chọn theo tiền hay không. Không ép hệ số âm chỉ để tạo một kết quả dễ bán (Daly et al., 2012).",
          "en": "For a positive price slope check confounded service upgrades or perceived refunds. Near zero with an interval crossing zero, ratios can flip sign and explode. Withhold a single monetary value. Report components, inspect fare range and assess price discrimination in responses. Never force negativity for a marketable result (Daly et al., 2012).",
          "zh": "价格系数为正时查未写服务升级或被理解为退款。近零且区间跨零时比值可变号暴增。停止发布单一金额，报分量、查价格跨度和响应区分度。不能为推销强制负值 (Daly et al., 2012)。"
        }
      ],
      "leadAnswer": {
        "vi": "Giữ tiện ích dự kiến không đổi và giảm năm phút chờ. Phần lợi do thời gian bằng năm nhân 0,08 tức 0,40 đơn vị tiện ích. Mỗi nghìn đồng phải trả thêm lấy đi 0,20 đơn vị. Hai nghìn đồng vừa đủ bù phần lợi trong mô hình đã chọn.",
        "en": "Hold systematic utility fixed and cut five minutes. The gain is five times 0.08 or 0.40 utility units. Each extra thousand costs 0.20 units. Two thousand offsets the gain in this model.",
        "zh": "固定系统效用，少等五分钟获得五乘0.08即0.40效用单位。多付每千盾损失0.20。该模型下两千正好抵消。"
      }
    },
    {
      "id": "study-27-6",
      "heading": {
        "vi": "Độ bất định của một tỷ số",
        "en": "Uncertainty in a ratio",
        "zh": "比值的不确定性"
      },
      "paragraphs": [
        {
          "vi": "Mức tiền cho năm phút tính theo nghìn đồng là năm nhân b chia c. Đạo hàm theo b bằng năm chia c tức −25. Đạo hàm theo c bằng âm năm nhân b chia bình phương c tức 10. Theo xấp xỉ delta, cộng bình phương 25 nhân 0,01 bình phương với bình phương 10 nhân 0,04 bình phương rồi cộng hai lần tích của −25, 10 và 0,0001. Kết quả là 0,0625 cộng 0,16 trừ 0,05 bằng 0,1725. Bỏ hiệp phương sai sẽ làm sai kết quả ngay cả khi hai sai số chuẩn đều ghi đúng.",
          "en": "Five minutes in thousands is five b over c. Derivatives are five over c or −25 and negative five b over squared c or 10. The delta variance is 25 squared times 0.01 squared plus 10 squared times 0.04 squared plus twice −25 times 10 times 0.0001. That is 0.0625 plus 0.16 minus 0.05 or 0.1725. Omitting covariance distorts even correct standard errors.",
          "zh": "五分钟千盾数为五倍b除c。对b导数五除c即−25，对c为负五倍b除c平方即10。德尔塔法方差为25平方乘0.01平方加10平方乘0.04平方再加两倍−25乘10乘0.0001，即0.0625加0.16减0.05得0.1725。漏协方差即使标准误正确也会算错。"
        },
        {
          "vi": "Lấy căn được khoảng 0,4153 nghìn đồng. Cộng trừ 1,96 lần sai số này quanh hai nghìn cho khoảng xấp xỉ 95% từ 1.186 đến 2.814 đồng theo giả định chuẩn tiệm cận. Khoảng mô tả sai số ước lượng của đại lượng mô hình trong bài tập. Nó không nói rằng 95% hành khách sẵn lòng trả một số tiền trong khoảng này. Để trả lời câu hỏi phân bố giữa người đi xe cần mô tả sở thích khác nhau và kiểm tra giả định phân bố bằng dữ liệu thích hợp.",
          "en": "The square root is about 0.4153 thousand. Two thousand plus or minus 1.96 standard errors gives about VND 1,186 to 2,814 at 95% under asymptotic normality. This describes estimation uncertainty for the model quantity. It does not place 95% of riders inside. Between-rider distributions require modelling heterogeneity and checking distributional assumptions with suitable data.",
          "zh": "开方约0.4153千。两千加减1.96倍标准误，渐近正态下约95%区间1,186至2,814盾。它描述参数估计误差，并非95%乘客落在其中。人际分布需要建模偏好差异并用适当数据检查假设。"
        },
        {
          "vi": "Khi có mẫu người độc lập với nhiều câu trả lời lặp lại, thử thêm phương pháp bootstrap (rider-level bootstrap) theo người. Rút có hoàn lại mã người, lấy toàn bộ thẻ đi cùng mỗi lần rút, gán mã bản sao mới và ước lượng lại. Giữ số lần dự kiến, hạt giống ngẫu nhiên, số mô hình không hội tụ và số lần hệ số giá sát không. Nếu bỏ im lặng những lần cho tỷ số khổng lồ thì khoảng trông ổn định một cách giả tạo. Với mẫu tuyển theo trạm, cần xem lại cấp lấy mẫu và sự phụ thuộc giữa người (Efron, 1979).",
          "en": "For independent riders with repeated answers try a rider-level bootstrap. Resample IDs with replacement, carry all cards per draw, assign fresh copy IDs and refit. Retain planned replicates, seed, failures and near-zero price draws. Silently discarding huge ratios fakes stability. Station clustering requires revisiting sampling units and dependence (Efron, 1979).",
          "zh": "独立乘客重复回答时可按人自助法重抽样。有放回抽编号，带齐各卡，副本重新编号再拟合。留计划次数、种子、不收敛数和近零价格次数。静删巨比值会虚显稳定。按站抽样须复查层级和依赖 (Efron, 1979)。"
        }
      ],
      "leadAnswer": {
        "vi": "Giả sử để luyện tính rằng sai số chuẩn của b bằng 0,01, của c bằng 0,04 và hiệp phương sai bằng 0,0001. Cả ba là đầu vào mô phỏng bổ sung. Chúng không thể suy ra từ ba tấm thẻ chưa có người trả lời. Hãy ghi chúng cùng đơn vị trước khi lập khoảng.",
        "en": "Assume standard errors 0.01 for b and 0.04 for c with covariance 0.0001. These are extra simulated inputs unavailable from three unanswered cards. Record them and units before interval estimation.",
        "zh": "练习另设b标准误0.01、c为0.04、协方差0.0001。均为模拟输入，无法从三张未答卡推得。先记数值和单位再算区间。"
      }
    },
    {
      "id": "study-27-7",
      "heading": {
        "vi": "Sở thích khác nhau và giới hạn của dự báo",
        "en": "Preference differences and forecast limits",
        "zh": "偏好差异和预测边界"
      },
      "paragraphs": [
        {
          "vi": "Chẳng hạn, một nhóm giả định có hệ số thời gian −0,04 và giá −0,20. Nhóm kia có các hệ số −0,12 và −0,10. Mỗi nhóm chiếm một nửa. Năm phút lần lượt đáng một nghìn và sáu nghìn đồng, bình quân ba nghìn năm trăm. Nếu lấy hệ số trung bình −0,08 và −0,15 rồi mới chia, kết quả chỉ khoảng 2.667 đồng. Khi báo cáo giá trị trung bình, ghi rõ lấy trung bình ở bước nào. Ví dụ hai nhóm chỉ minh họa số học, chưa xác định được nhóm hành khách thật.",
          "en": "Imagine equal groups with time and fare slopes −0.04 and −0.20 versus −0.12 and −0.10. Five minutes yields one and six thousand, averaging 3,500. Dividing mean coefficients −0.08 and −0.15 instead gives about 2,667 for five minutes. State the averaging step. These groups illustrate arithmetic without identifying real segments.",
          "zh": "假设两等组时间和价格系数分别为−0.04与−0.20、−0.12与−0.10。五分钟值一千和六千，均值3,500。先平均系数−0.08与−0.15再算仅约2,667。注明平均步骤。两组仅演算，未识别真实群体。"
        },
        {
          "vi": "Khi chuyển sang ước lượng liên tục, thử đặc tả trực tiếp trong không gian mức sẵn lòng chi trả, nêu phân bố được chọn và lý do. Một phân bố hệ số giá cho nhiều khối lượng gần không có thể khiến trung bình tỷ số không tồn tại hữu hạn. So sánh cả trung vị và các phân vị, kiểm tra độ nhạy theo số lượt mô phỏng. Tránh đọc hệ số logit lớn hơn ở một mẫu khác như bằng chứng chắc chắn người trong mẫu đó coi trọng thời gian hơn vì thang sai số có thể thay đổi (Daly et al., 2012; Mood, 2010).",
          "en": "For continuous estimation try willingness-to-pay space directly and justify distributions. Price mass near zero can preclude a finite mean ratio. Compare median and quantiles and vary simulation draws. Larger logit coefficients in another sample need not mean greater time valuation because error scales can differ (Daly et al., 2012; Mood, 2010).",
          "zh": "连续估计可直接用支付意愿空间并论证分布。价格系数在零附近质量过多可能无有限比值均值。比较中位数和分位数，改变模拟次数。误差尺度可变，不能凭另一样本系数较大就认定更看重时间 (Daly et al., 2012; Mood, 2010)。"
        },
        {
          "vi": "Kiểm tra ngoài mẫu bằng cách ghi xác suất gán cho vé thực sự được chọn rồi tính trung bình của âm logarit xác suất đó trên tập giữ lại. Điểm thấp hơn cho thấy mô hình đặt nhiều xác suất hơn lên lựa chọn quan sát theo thước đo này. Xem riêng nhóm người luôn giữ vé C vì một cải thiện nhỏ trên toàn mẫu có thể che dự báo rất kém cho nhóm này. Chọn đúng vé trên thẻ giữ lại vẫn chỉ là kiểm tra trong môi trường giả định.",
          "en": "On holdout data average negative log probability assigned to chosen tickets. Lower loss rewards more probability on observed choices under this score. Inspect persistent C users because small overall improvements can hide poor prediction there. Correct held-out card predictions remain within hypothetical conditions.",
          "zh": "留出集算实际所选票概率的负对数均值。越低表示按此评分更支持观测选择。单看始终选C者，整体小改善可能掩盖该组预测差。留出卡预测仍在假设情境。"
        },
        {
          "vi": "Một tổng hợp về hàng tiêu dùng tập hợp 115 kích thước hiệu ứng từ 77 nghiên cứu trong 47 bài và báo cáo thiên lệch giả định trung bình khoảng 21%. Không lấy 21% trừ thẳng khỏi hai nghìn đồng. Loại hàng, cách hỏi và cơ chế chi tiền khác nhau. Dùng phát hiện này để đặt trước một câu hỏi kiểm chứng cụ thể hơn. Trong số người nói sẽ mua vé A khi chờ bảy phút, bao nhiêu người thực sự chọn A khi cả ba vé cùng được bán với đúng giá đã mô tả (Schmidt & Bijmolt, 2020)?",
          "en": "A consumer goods synthesis of 115 effects from 77 studies in 47 papers reported average hypothetical bias about 21%. Do not subtract 21% from two thousand. Products, elicitation and payment differ. Instead ask how many stating A at seven minutes buy A when all three sell at specified prices (Schmidt & Bijmolt, 2020).",
          "zh": "消费品综述汇47篇77项研究115个效应量，平均假设偏差约21%。不能从两千直接扣21%。商品、提问和付款机制有别。应问称选七分钟A者在三票按标价同时出售时多少真买A (Schmidt & Bijmolt, 2020)。"
        },
        {
          "vi": "Các tổng hợp trong y tế minh họa lý do phải đếm cả người từ chối. Tổng hợp trước ghi độ nhạy 88% và độ đặc hiệu 34%. Bản cập nhật có 14 nghiên cứu, mười nghiên cứu vào phân tích gộp, ước lượng tương ứng 89% và 52% với khoảng 95% lần lượt 77–95% và 32–72%, mức khác biệt giữa nghiên cứu lớn. Dự báo tốt người đồng ý không bảo đảm nhận ra người từ chối. Các tỷ lệ này thuộc bối cảnh y tế, không phải tham số hiệu chỉnh của tuyến xe (Quaife et al., 2018; Zhang et al., 2025).",
          "en": "Health syntheses illustrate counting refusals. Earlier sensitivity was 88% and specificity 34%. An update included 14 studies, ten pooled, yielding 89% and 52% with respective 95% intervals 77–95% and 32–72% and substantial heterogeneity. Predicting uptake well need not identify refusal. Health rates cannot calibrate this route (Quaife et al., 2018; Zhang et al., 2025).",
          "zh": "医疗综述说明须统计拒绝。早期灵敏度88%、特异度34%。更新纳14项合并十项，分别89%与52%，95%区间77–95%与32–72%，异质性高。善预测接受未必识别拒绝。医疗比率不能校准线路 (Quaife et al., 2018; Zhang et al., 2025)。"
        },
        {
          "vi": "Khi đơn vị thực sự có chuyến tăng cường, xin đồng ý riêng cho việc nối lựa chọn giả định với giao dịch bằng mã tạm thời. Xác định ngày xóa mã, giới hạn người được xem và ghi cả trường hợp chuyến bị hủy khiến khách không thể mua. Một lượt không mua vì hết vé khác với một lần từ chối giá. Cho tới khi hoàn tất bước này, câu trả lời có căn cứ là năm phút tương ứng hai nghìn đồng theo bộ hệ số minh họa. Quyết định mở bán cần bằng chứng từ hành khách và chi phí vận hành (Meyer, 2018).",
          "en": "Once service exists obtain separate consent for temporary linkage to purchases. Set deletion date, restrict access and record cancellations preventing purchase. A sellout differs from price refusal. Until then five minutes corresponds to two thousand under illustrative coefficients. Launch requires rider evidence and operating costs (Meyer, 2018).",
          "zh": "实际开线后另获同意，以临时代码匹配购买。规定删除日期、限制访问，记取消导致无法购买。售罄不同于拒价。此前仅能说示例系数下五分钟对应两千盾。开售还需乘客证据与运营成本 (Meyer, 2018)。"
        },
        {
          "vi": "Phiếu giao cho nhóm điều độ nên kèm ba thẻ gốc, bảng tính hai đơn vị tiền và một cột trống để điền số lượt mua đã kiểm chứng. Giữ cột này trống cho tới ngày thử bán. Nếu một đồng nghiệp nhìn bảng rồi đọc hai nghìn đồng thành phụ thu đã được khách chấp nhận, hãy sửa tiêu đề ngay trên bảng. Một chú thích ở cuối báo cáo khó đi theo con số khi người khác chụp riêng bảng để trình bày trong cuộc họp.",
          "en": "Give dispatchers the cards, calculation in both currency units and a blank verified purchases column until trial sales. If colleagues read two thousand as an accepted surcharge, fix the table title. Endnotes rarely follow screenshots into meetings.",
          "zh": "给调度原卡、两种货币单位计算和待填核实购买列，试售前留空。若同事误读两千为已接受附加费，立刻改表题。会议截图往往不带报告尾注。"
        }
      ],
      "leadAnswer": {
        "vi": "Mô hình logit hỗn hợp (mixed logit) cho phép hệ số khác nhau giữa người đi xe và giữ cùng một bộ hệ số của một người qua nhiều thẻ trong một lượt mô phỏng. Hãy so với mô hình chung bằng cách dự báo cho những người chưa dùng khi ước lượng. Chia tập theo người trước khi chia theo dòng (Train, 2009).",
        "en": "Mixed logit allows rider-specific coefficients fixed within a simulation draw across that rider’s cards. Compare with common coefficients on riders held out of estimation. Split people before rows (Train, 2009).",
        "zh": "混合Logit允许系数因人而异，一次模拟抽取内同一人的多卡共用。按人划分再分行，在未参与估计者上与共同系数模型比较 (Train, 2009)。"
      }
    }
  ],
  "words": 3562
};

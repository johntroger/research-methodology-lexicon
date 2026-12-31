export default {
  "abstract": {
    "vi": "Một tỷ lệ tính từ phản hồi trực tuyến có thể chính xác cho người hoàn tất nhưng thiếu căn cứ khi gán cho toàn tỉnh. Chuyên khảo dùng khung tổng sai số khảo sát để theo dõi một ví dụ mô phỏng từ năm mươi nghìn doanh nghiệp đang hoạt động đến mười nghìn phiếu hoàn tất. Chúng tôi phân biệt tình trạng ngoài danh sách, có tên nhưng không được chọn và được mời nhưng không hoàn tất. Dữ liệu giả định cho tỷ lệ nhận đơn điện tử 50% ở người hoàn tất. Khi áp dụng cơ cấu quy mô trong danh sách, kết quả là 42,5% với điều kiện đại diện trong từng tầng. Ngay cả nếu chấp nhận giá trị ấy cho khung, tỷ lệ toàn tỉnh vẫn có thể từ 34% đến 54% tùy nhóm ngoài danh sách. Bài hướng dẫn kiểm tra mẫu số, đánh giá kịch bản thiếu dữ liệu và tổ chức liên hệ bổ sung có giới hạn. Chưa thể xác định hướng thiên lệch từ số phiếu đơn thuần.",
    "en": "An online percentage accurate for completers may lack provincial support. Using total survey error we trace a simulation from fifty thousand active firms to ten thousand completes. We distinguish those outside the list, listed but unselected and invited without completion. Electronic ordering is 50% among completers. Applying frame size shares gives 42.5% assuming within-stratum representation. Even granting that frame value, provincial rates can range from 34% to 54% depending on unlisted firms. We show denominator checks, missing-data scenarios and limited follow-up. Counts alone cannot identify bias direction.",
    "zh": "在线比例可能准确描述完成者，却不足以代表全省。本文用总调查误差框架追踪从五万家在营企业到一万份完整卷的模拟过程。区分框外、在册未抽中及受邀未完成者。完成者中电子接单率50%。假设层内有代表性，按框内规模构成调整得42.5%。即使接受该框内值，全省仍可能因框外企业而在34%至54%之间。文章介绍分母核查、缺失情景与有限追访。单凭卷数无法确定偏差方向。"
  },
  "sections": [
    {
      "id": "study-21-2",
      "heading": {
        "vi": "Từ năm mươi nghìn đơn vị đến hai mươi nghìn lời mời",
        "en": "From fifty thousand firms to twenty thousand invitations",
        "zh": "从五万家企业到两万份邀请"
      },
      "paragraphs": [
        {
          "vi": "Giả định nguồn quản lý xác nhận năm mươi nghìn doanh nghiệp đang hoạt động. Sau đối chiếu mã trong môi trường được phép, mọi đơn vị trên danh sách hiệp hội đều thuộc quần thể, mỗi đơn vị chỉ xuất hiện một lần. Tỷ lệ được bao phủ là bốn mươi nghìn chia năm mươi nghìn, tức 80%. Nếu chưa kiểm tra phần giao giữa hai danh sách, phép chia số dòng đơn thuần có thể che việc doanh nghiệp đã đóng cửa bù đúng số doanh nghiệp mới bị bỏ sót.",
          "en": "Assume administrative confirmation of fifty thousand active firms. Authorized identifier matching verifies all association entries are eligible and unique. Coverage is forty thousand over fifty thousand, or 80%. Without checking overlap, raw row counts may conceal closures exactly offsetting omitted entrants.",
          "zh": "假设行政来源确认五万家在营企业。获准环境下匹配编码，证实名单中企业均合格且唯一。覆盖率四万除五万，即80%。若不核对交集，行数可能掩盖已注销企业恰好抵消漏列新企业。"
        },
        {
          "vi": "Sai số bao phủ (coverage error) của một tỷ lệ còn tùy kết quả ở hai phần. Nếu doanh nghiệp ngoài danh sách nhận đơn điện tử với tỷ lệ giống doanh nghiệp trong danh sách, chênh lệch về chỉ tiêu này do bỏ sót bằng không. Nếu họ chủ yếu mới thành lập và dùng hệ thống ngay từ đầu, hướng sai lệch có thể ngược dự đoán rằng người vắng mặt thường ít dùng công nghệ. Chưa biết đặc điểm nào trong hai khả năng đó từ bảng hoàn tất (Bethlehem, 2010).",
          "en": "Coverage error in a proportion depends on outcomes in both parts. Equal electronic ordering rates imply zero omission effect for this indicator. If missing firms are mostly new digital adopters, bias could run against expectations of lower use among absentees. Completed forms cannot distinguish these possibilities (Bethlehem, 2010).",
          "zh": "比例的覆盖误差还取决于两部分结果。若电子接单率相同，漏列对该指标影响为零。若漏列者多是创立即数字化的新企业，偏差方向可能与缺席者较少用技术的预期相反。完整问卷无法区分 (Bethlehem, 2010)。"
        },
        {
          "vi": "Bên trong danh sách, chọn mẫu xác suất (probability sampling) đòi hỏi chỉ ra cơ chế ngẫu nhiên và xác suất được chọn đã biết, dương cho mỗi đơn vị thuộc phạm vi suy luận theo thiết kế. Lưu bản danh sách tại lúc rút, quy tắc sắp xếp, mã chương trình và hạt giống nếu dùng. Chỉ căn cứ vào việc phần mềm có nút “ngẫu nhiên” sẽ khó kiểm tra doanh nghiệp được thêm muộn có thực sự nằm trong lần rút hay không (Baker et al., 2013).",
          "en": "Within the list, probability sampling requires an explicit random mechanism and known positive inclusion probabilities for each unit in the design inference domain. Save the draw-time list, ordering, code and seed if used. A random button alone cannot show whether late additions entered the draw (Baker et al., 2013).",
          "zh": "名单内的概率抽样要求明确随机机制，设计推断范围内每个单位都有已知正入样概率。保存抽取时名单、排序、代码及所用种子。仅凭随机按钮难以核实后加企业是否参与 (Baker et al., 2013)。"
        },
        {
          "vi": "Hãy dùng chọn mẫu ngẫu nhiên phân tầng (stratified random sampling) với hai nhóm quy mô đã xác định trước theo hồ sơ hiệp hội. Có ba mươi nghìn doanh nghiệp nhỏ và mười nghìn doanh nghiệp lớn. Rút ngẫu nhiên đơn không hoàn lại trong từng tầng lần lượt mười lăm nghìn và năm nghìn. Mỗi doanh nghiệp trong danh sách có xác suất một phần hai. Trọng số thiết kế là nghịch đảo xác suất đó, bằng hai. Tổng trọng số của hai mươi nghìn đơn vị được chọn khôi phục bốn mươi nghìn đơn vị trong danh sách.",
          "en": "Use stratified random sampling with two size groups predefined in association records. From thirty thousand small and ten thousand large firms draw simple random samples without replacement of fifteen thousand and five thousand respectively. Each listed firm has probability one half and reciprocal design weight two. Weights across twenty thousand selections restore forty thousand listed firms.",
          "zh": "按协会预定规模分层随机抽样。三万家小企业和一万家大企业中分别简单随机不放回抽取一万五千和五千。框内各企业概率二分之一，倒数设计权重为二。两万入样单位权重和还原四万家。"
        },
        {
          "vi": "Hai mươi nghìn doanh nghiệp còn lại trong khung không được mời do kết quả rút. Họ khác với mười nghìn doanh nghiệp ngoài khung vì nếu rút lại họ vẫn có cơ hội. Sai số chọn mẫu (sampling error) mô tả dao động do việc lấy một mẫu cụ thể thay cho quan sát toàn bộ khung. Khi tính phương sai theo thiết kế trong ví dụ này, cần chú ý tỷ phần rút tới một nửa mỗi tầng. Coi mỗi lần rút độc lập có hoàn lại sẽ bỏ qua thông tin về quy mô hữu hạn.",
          "en": "Twenty thousand listed firms were not drawn. Unlike ten thousand outside, they could enter a redraw. Sampling error reflects variation from selecting one sample instead of observing the frame. Design variance must consider the half sampled in each stratum. Independent draws with replacement ignore finite size.",
          "zh": "框内另两万家此次未抽中，与框外一万家不同，重抽时仍有机会。抽样误差反映抽取特定样本而非观察全框的波动。设计方差须考虑各层抽取一半。独立有放回假定会忽略有限规模。"
        }
      ],
      "leadAnswer": {
        "vi": "Khung mẫu (sampling frame) là tập đơn vị mà cơ chế chọn thực sự tiếp cận được. Trong ví dụ này có bốn mươi nghìn doanh nghiệp trên danh sách đã làm sạch. Mười nghìn doanh nghiệp khác thuộc quần thể đích đứng ngoài mọi lần rút từ danh sách đó.",
        "en": "The sampling frame contains units the selection mechanism can reach. The cleaned list holds forty thousand firms. Ten thousand other target firms stand outside every draw from it.",
        "zh": "抽样框是选择机制实际能触及的单位集合。清理后的名单有四万家企业。另有一万家目标企业在每一次名单抽取之外。"
      }
    },
    {
      "id": "study-21-3",
      "heading": {
        "vi": "Lập sổ kết quả cho từng lời mời",
        "en": "Recording each invitation outcome",
        "zh": "记录每次邀请的结果"
      },
      "paragraphs": [
        {
          "vi": "Trong tầng nhỏ, sáu nghìn doanh nghiệp hoàn tất, một nghìn trả lời dở, ba nghìn từ chối và năm nghìn không liên lạc được. Trong tầng lớn, các số tương ứng là bốn nghìn, hai trăm, ba trăm và năm trăm. Cộng ngang từng tầng phải khớp số đã mời. Mỗi đơn vị nhận đúng một trạng thái cuối. Một người nhấn đường dẫn ba lần rồi gửi phiếu đầy đủ được xếp hoàn tất một lần. Lượt mở liên kết được giữ ở nhật ký thao tác riêng.",
          "en": "Small firms yield six thousand completes, one thousand partials, three thousand refusals and five thousand noncontacts. Large counts are four thousand, two hundred, three hundred and five hundred. Rows must match invitations. Assign one final status per unit. Three clicks followed by completion count once. Keep clicks in a separate event log.",
          "zh": "小企业完成六千、部分一千、拒绝三千、未联系到五千。大企业依次四千、二百、三百、五百。行和须等于邀请数。各单位只有一个最终状态。点击三次后交卷只算完成一次。点击另存事件日志。"
        },
        {
          "vi": "Theo cách tính RR1 trong trường hợp giản lược này, chia mười nghìn phiếu hoàn tất cho hai mươi nghìn đơn vị, được 50%. Tầng nhỏ có 40% và tầng lớn có 80%. Nếu gộp cả một nghìn hai trăm phiếu dở đủ tiêu chí trả lời một phần vào tử số, kết quả là 56% theo RR2 trong cùng điều kiện. Ghi rõ phiên bản định nghĩa và điều kiện xếp loại trước khi so với khảo sát khác. Trường hợp chưa rõ tư cách cần được phân loại riêng (American Association for Public Opinion Research, 2023; Skalland, 2011).",
          "en": "Under RR1 in this simplified case ten thousand completes over twenty thousand units gives 50%. Small firms have 40% and large 80%. Including twelve hundred qualifying partials gives RR2 of 56% under the same conditions. Document definition edition and classification before comparing surveys. Unknown eligibility requires separate coding (American Association for Public Opinion Research, 2023; Skalland, 2011).",
          "zh": "简化情形按RR1，一万完整卷除两万单位得50%。小企业40%，大企业80%。若加上一千二百份符合部分回答标准的问卷，同条件RR2为56%。跨调查比较前记录定义版本及分类条件。资格未知须另编码 (American Association for Public Opinion Research, 2023; Skalland, 2011)。"
        },
        {
          "vi": "Mười nghìn phiếu hoàn tất còn cho một tỷ lệ 50% thứ hai. Có một nghìn tám trăm doanh nghiệp nhỏ và ba nghìn hai trăm doanh nghiệp lớn nhận đơn điện tử, cộng lại năm nghìn. Lần này mẫu số là số hoàn tất. Thử yêu cầu AI viết tử và mẫu bên cạnh mọi dấu phần trăm. Nếu nó dùng mười nghìn làm mẫu số khi mô tả phản hồi của người được mời, lỗi sẽ lộ ngay dù câu văn và tỷ lệ nhìn qua đều hợp lý.",
          "en": "Completes yield another 50%. Eighteen hundred small and thirty-two hundred large firms took electronic orders, totaling five thousand. This denominator is completes. Ask AI to put numerator and denominator beside every percentage. Ten thousand as denominator for response among invitees then stands out even if the prose and percentage seem plausible.",
          "zh": "完整卷另得一个50%。小企业一千八百、大企业三千二百接过电子订单，合计五千。此次分母是完成数。让AI在各百分比旁写出分子分母。若把一万当受邀应答率分母，即便文字和比例看似合理也能发现。"
        },
        {
          "vi": "Với một đường dẫn công khai trên mạng xã hội, người xem có thể tự chọn vào khảo sát. Nếu hiệp hội chỉ gom người dễ tiếp cận, đó là chọn mẫu thuận tiện (convenience sampling). Không có sổ lời mời duy nhất, số lần hiển thị bài đăng không cho biết có bao nhiêu doanh nghiệp đủ điều kiện đã được chọn. Có thể báo cáo số người vào trang và tỷ lệ hoàn tất trong số bắt đầu với định nghĩa rõ, đồng thời để trống tỷ lệ phản hồi theo thiết kế mời (Eysenbach, 2004; Murphy et al., 2014).",
          "en": "A public social link allows self-selection. Collecting accessible volunteers is convenience sampling. Without unique invitations, impressions cannot count selected eligible firms. Report defined visitors and completions among starters while leaving invitation-based response undefined (Eysenbach, 2004; Murphy et al., 2014).",
          "zh": "公开社交链接允许自选。只收容易接触的志愿者属于方便抽样。没有唯一邀请记录，展示次数无法给出抽中的合格企业数。可明确定义访客与开始后完成比例，邀请应答率留空 (Eysenbach, 2004; Murphy et al., 2014)。"
        },
        {
          "vi": "Đặt mục tiêu nhận đúng bảy nghìn năm trăm phiếu nhỏ và hai nghìn năm trăm phiếu lớn từ người tự nguyện là chọn mẫu hạn ngạch (quota sampling). Cơ cấu quy mô sẽ khớp khung, song trong mỗi tầng vẫn có thể tập trung người thường xuyên dùng mạng. Một danh sách trông cân đối sau khi thu thập có thể bắt nguồn từ nhiều cơ chế khác nhau. Khi nhận dữ liệu từ đối tác, cần hỏi họ đã làm gì khi một tầng đầy trước và ai bị chặn ở bước đó (Baker et al., 2013; Bethlehem, 2010).",
          "en": "Seeking exactly seventy-five hundred small and twenty-five hundred large volunteers is quota sampling. Size matches the frame yet frequent internet users may dominate each group. Balanced data can arise through many mechanisms. Ask partners what happened when one quota filled first and who was blocked (Baker et al., 2013; Bethlehem, 2010).",
          "zh": "志愿者中定收七千五百家小企业、两千五百家大企业是配额抽样。规模构成吻合抽样框，层内仍可能多为常上网者。平衡数据可来自不同机制。要问合作方某层先满时如何处理，谁被挡下 (Baker et al., 2013; Bethlehem, 2010)。"
        }
      ],
      "leadAnswer": {
        "vi": "Tỷ lệ phản hồi (response rate) chỉ có thể đọc đúng khi biết quy tắc phân loại phiếu dở dang và tình trạng đủ điều kiện. Ở đây mọi doanh nghiệp được mời đều đủ điều kiện và chỉ phiếu hoàn tất mới được tính vào tử số.",
        "en": "A response rate requires rules for partial cases and eligibility. Here all invited firms are eligible and only complete questionnaires enter the numerator.",
        "zh": "解读应答率须先知道部分回答和资格判定规则。本例所有受邀企业合格，仅完整问卷进入分子。"
      }
    },
    {
      "id": "study-21-4",
      "heading": {
        "vi": "Trọng số sửa được phần nào của chênh lệch?",
        "en": "Which part can weights address?",
        "zh": "权重能调整哪部分差异？"
      },
      "paragraphs": [
        {
          "vi": "Trong tầng nhỏ, một nghìn tám trăm chia sáu nghìn bằng 30%. Trong tầng lớn, ba nghìn hai trăm chia bốn nghìn bằng 80%. Nhân 30% với 0,75 và 80% với 0,25, ta được 22,5 cộng 20 bằng 42,5 điểm phần trăm trên thang một trăm. So với tỷ lệ thô, mức giảm là 7,5 điểm phần trăm. Đây là hiệu hai cách tổng hợp cùng câu trả lời. Chưa có giá trị thật để kết luận sai lệch đã giảm đúng từng ấy.",
          "en": "Small firms give eighteen hundred over six thousand, 30%. Large give thirty-two hundred over four thousand, 80%. Weight 30% by 0.75 and 80% by 0.25 to get 22.5 plus 20, or 42.5%. The 7.5 percentage point drop compares two summaries of the same answers. Without truth we cannot claim that much bias reduction.",
          "zh": "小企业一千八百除六千得30%，大企业三千二百除四千得80%。30%乘0.75，80%乘0.25，贡献22.5与20个百分点，合计42.5%。下降7.5个百分点是同批答案两种汇总之差。真值未知，不能认定偏差恰好减少这么多。"
        },
        {
          "vi": "Có thể kiểm tra lại bằng cách đặt trọng số bằng năm cho mỗi phiếu nhỏ và hai phẩy năm cho mỗi phiếu lớn. Đây là trọng số thiết kế hai chia cho tỷ lệ hoàn tất tương ứng 0,40 và 0,80. Tổng có trọng số của các câu có bằng chín nghìn cộng tám nghìn. Tổng mọi trọng số là bốn mươi nghìn. Nếu bảng tính đưa ra tám mươi nghìn, có thể ai đó đã nhân thêm trọng số thiết kế lần thứ hai sau khi dùng tỷ số số đơn vị khung trên số hoàn tất.",
          "en": "Check by weighting small completes five and large ones two and a half, design weight two divided by completion rates 0.40 and 0.80. Weighted yes counts sum to nine thousand plus eight thousand. Weights total forty thousand. Eighty thousand suggests applying design weights twice after using frame-to-complete ratios.",
          "zh": "小企业每卷权重五，大企业二点五，即设计权重二分别除以0.40和0.80。加权肯定数为九千加八千。权重和四万。若出现八万，可能在框数除完成数后又乘了一次设计权重。"
        },
        {
          "vi": "Hiệu chỉnh theo tổng phụ trợ có thể buộc các tổng có trọng số khớp những đại lượng đã biết. Khi có thêm ngành và địa bàn, cần kiểm tra nguồn tổng có cùng thời điểm, đơn vị và quy tắc phân loại hay không. Nếu một ô có doanh nghiệp trong khung nhưng không ai trả lời, không tồn tại trọng số hữu hạn nào nhân với số không để tạo ra số dương. Gộp ô, thay mô hình hoặc thu thêm dữ liệu đều cần lý do và phân tích độ nhạy (Deville & Särndal, 1992; Gelman, 2007).",
          "en": "Calibration can force weighted totals to known margins. For industry and area check dates, units and coding. A positive frame cell with no respondents cannot be reproduced by multiplying zero by any finite weight. Pooling, modeling or more collection each needs justification and sensitivity analysis (Deville & Särndal, 1992; Gelman, 2007).",
          "zh": "校准能使加权总量符合已知边际。增加行业和地区时须核查日期、单位和分类。框内有企业却无人回答的格，零乘任何有限权重也得不到正数。合并单元、建模或补采均须说明理由并分析敏感性 (Deville & Särndal, 1992; Gelman, 2007)。"
        },
        {
          "vi": "Thiên lệch không phản hồi (nonresponse bias) có thể còn ngay trong tầng nhỏ. Giả sử chín nghìn đơn vị nhỏ đã mời nhưng chưa hoàn tất chỉ có 10% nhận đơn điện tử. Khi ấy trong số được mời của tầng này có một nghìn tám trăm cộng chín trăm doanh nghiệp nhận đơn, chia mười lăm nghìn được 18%. Nếu một nghìn đơn vị lớn chưa hoàn tất vẫn đạt 80%, cả tập được mời có hai nghìn bảy trăm cộng bốn nghìn trên hai mươi nghìn, tức 33,5% (Groves et al., 2006; Groves, 2006).",
          "en": "Nonresponse bias may remain within small firms. Suppose only 10% of nine thousand invited small noncompleters took electronic orders. Then eighteen hundred plus nine hundred over fifteen thousand gives 18%. If one thousand large noncompleters still reach 80%, the invited set gives twenty-seven hundred plus four thousand over twenty thousand, or 33.5% (Groves et al., 2006; Groves, 2006).",
          "zh": "小企业层内仍可能有无响应偏差。假定九千家受邀未完成小企业中仅10%电子接单，则一千八百加九百除以一万五千为18%。若一千家未完成大企业仍为80%，全部受邀者为两千七百加四千除两万，即33.5% (Groves et al., 2006; Groves, 2006)。"
        },
        {
          "vi": "Giữ nguyên toàn bộ sổ liên hệ nhưng thay 10% bằng 50%. Phần nhỏ có thêm bốn nghìn năm trăm câu có thay vì chín trăm, nên toàn bộ người được mời đạt 51,5%. Hai kịch bản cho cùng tỷ lệ phản hồi ở từng tầng và cùng mười nghìn bản ghi quan sát. Vì vậy kết luận rằng người vắng mặt chắc chắn ít giao dịch trực tuyến đã đưa vào một thông tin chưa có. Cách trung thực là đặt hai kịch bản cạnh nhau và hỏi nguồn nào có thể phân biệt chúng.",
          "en": "Keep the log fixed but replace 10% with 50%. Small firms now add forty-five hundred yes answers instead of nine hundred, giving 51.5% overall among invitees. Both scenarios yield identical stratum response rates and ten thousand observed records. Claiming absentees certainly trade less adds unknown information. Present both and seek distinguishing evidence.",
          "zh": "联系日志不变，将10%换成50%。小企业增加四千五百个是而非九百，全部受邀者达51.5%。两情形层内应答率及一万份观测完全相同。断言缺席者一定较少在线交易就添加了未知信息。应并列情形并寻找鉴别证据。"
        }
      ],
      "leadAnswer": {
        "vi": "Trong số hoàn tất, doanh nghiệp lớn chiếm 40%, trong khi ở khung chỉ chiếm 25%. Nếu trong từng tầng người trả lời đại diện cho kết quả của cả tầng, có thể đưa hai tỷ lệ riêng về cơ cấu khung. Giả định ấy cần được kiểm tra bằng thông tin bổ sung.",
        "en": "Large firms form 40% of completes but 25% of the frame. If respondents represent outcomes within each stratum, combine stratum rates at frame shares. That assumption needs additional evidence.",
        "zh": "大企业占完成者40%，框内仅25%。若层内答卷者能代表全层结果，可按框内构成合并分层比例。该假设需要额外证据。"
      }
    },
    {
      "id": "study-21-5",
      "heading": {
        "vi": "Đặt giới hạn cho điều chưa biết",
        "en": "Bounding what remains unknown",
        "zh": "为未知部分定界"
      },
      "paragraphs": [
        {
          "vi": "Gọi q là tỷ lệ nhận đơn của doanh nghiệp ngoài danh sách, viết dưới dạng số từ không đến một. Tỷ lệ toàn tỉnh theo giả định trên bằng 0,80 × 0,425 + 0,20 × q. Nếu q bằng không, ta được 34%. Nếu q bằng một, ta được 54%. Khoảng từ 34% đến 54% chỉ thể hiện các khả năng do thiếu thông tin bao phủ khi cố định phần trong khung. Không có xác suất 95% đi cùng hai đầu mút này.",
          "en": "Let q be the ordering proportion outside, between zero and one. Under that assumption the province gives 0.80 × 0.425 + 0.20 × q. Zero gives 34%, one 54%. This range reflects only missing coverage information with the inside fixed. No 95% probability attaches to its endpoints.",
          "zh": "设名单外接单率q介于零和一。上述假设下全省比例为0.80 × 0.425 + 0.20 × q。零得34%，一得54%。此范围只反映固定框内部分后的覆盖未知，端点没有95%的概率含义。"
        },
        {
          "vi": "Nếu chương trình hỗ trợ chỉ mở rộng khi tỷ lệ toàn tỉnh vượt 45%, giải bất phương trình 0,34 + 0,20 × q lớn hơn 0,45. Cần q lớn hơn 0,55. Vậy một việc đáng làm là tìm bằng chứng về việc hơn 55% đơn vị ngoài danh sách có nhận đơn hay không. Nếu chưa đủ tin vào 42,5%, hãy lập lại phép tính với các tỷ lệ trong khung khác, ghi rõ mỗi lần đã thay giả định nào và vì sao.",
          "en": "If expansion requires more than 45% province-wide, solve 0.34 + 0.20 × q greater than 0.45. This requires q above 0.55. Seek evidence on whether more than 55% outside take orders. If 42.5% is uncertain repeat for other frame rates, recording changes and reasons.",
          "zh": "若全省超过45%才扩展项目，解0.34 + 0.20 × q大于0.45，需q大于0.55。应寻找框外是否超过55%接单的证据。若42.5%不稳，改用其他框内比例重算，记录假设改变及理由。"
        },
        {
          "vi": "Một phép kiểm tra cực đoan hơn là bỏ mọi giả định về người chưa quan sát, giữ tính đúng đắn của mười nghìn câu trả lời và danh tính đơn vị duy nhất. Toàn tỉnh ít nhất có năm nghìn doanh nghiệp nhận đơn và nhiều nhất có thêm bốn mươi nghìn doanh nghiệp như vậy. Chia cho năm mươi nghìn cho khoảng từ 10% đến 90%. Khoảng rộng khiến người đọc thấy chính xác bao nhiêu công việc suy luận đã được giao cho giả định về đại diện.",
          "en": "Drop assumptions about all unobserved firms while keeping ten thousand answers accurate and unique. There are at least five thousand ordering firms and at most forty thousand more. Dividing by fifty thousand yields 10% to 90%. The width reveals how much inference depends on representativeness assumptions.",
          "zh": "撤去所有未观测企业假设，只保留一万份回答准确且唯一。至少五千家接单，最多再加四万。除以五万得10%至90%。宽度显示推断有多依赖代表性假设。"
        }
      ],
      "leadAnswer": {
        "vi": "Ngay cả khi tạm coi 42,5% là tỷ lệ đúng trong khung, vẫn cần biết kết quả của một phần năm quần thể nằm ngoài khung. Tách riêng phần này cho thấy vì sao khoảng dao động do rút mẫu không thể mô tả mọi điều chưa chắc chắn.",
        "en": "Even granting 42.5% as correct within frame, we need outcomes for the fifth outside. Separating this part shows why sampling variation cannot describe all uncertainty.",
        "zh": "即使暂定框内42.5%正确，仍须知道框外五分之一的结果。将其单列可看出抽样波动无法涵盖全部不确定性。"
      }
    },
    {
      "id": "study-21-6",
      "heading": {
        "vi": "Những khảo sát thực tế cho biết gì?",
        "en": "What do real surveys show?",
        "zh": "真实调查提供什么证据？"
      },
      "paragraphs": [
        {
          "vi": "Chúng tôi chọn có chủ đích nghiên cứu đối chiếu mốc ngoài, thí nghiệm thay đổi cách liên hệ, phân tích gộp và tài liệu về hiệu chỉnh. Điều kiện chọn là có thể chỉ ra một khâu của quá trình tạo dữ liệu và nêu sai lệch nào còn lại. Với nguồn chỉ đọc được tóm tắt, bài chỉ sử dụng thông tin trong phần đó. Sự khác biệt giữa người dân, hộ và doanh nghiệp khiến việc lấy trung bình các mức sai lệch để sửa trực tiếp ví dụ của tỉnh thiếu căn cứ.",
          "en": "We purposively selected external comparisons, contact experiments, meta-analysis and adjustment papers identifying a data production stage and remaining bias. Abstract-only material supports only its stated claims. Differences between individuals, households and firms preclude averaging biases to correct the province directly.",
          "zh": "本文有目的地选取外部对照、联系实验、荟萃分析及调整文献，要求能指出数据产生环节与剩余偏差。仅见摘要时限于摘要陈述。个人、家庭和企业的差异使平均各项偏差来直接修正本省缺乏依据。"
        },
        {
          "vi": "Groves và Peytcheva tổng hợp 59 nghiên cứu phương pháp dùng nhiều cách để biết thêm về người không phản hồi, trong đó có ghép hồ sơ quản lý và liên hệ bổ sung. Cùng một khảo sát có thể cung cấp nhiều chỉ tiêu với liên hệ khác nhau với xu hướng tham gia. Đối với hiệp hội, khả năng trả lời qua mạng có thể gắn chặt với nhận đơn qua mạng nhưng ít liên quan hơn đến năm thành lập. Kiểm tra tốt năm thành lập vì thế chỉ là một phần bằng chứng (Groves & Peytcheva, 2008).",
          "en": "Groves and Peytcheva synthesized 59 methodological studies using administrative linkage, follow-up and other approaches. Indicators in one survey may relate differently to participation. Web response may track online orders more than founding year. Matching founding year supplies only partial evidence (Groves & Peytcheva, 2008).",
          "zh": "Groves和Peytcheva综合59项方法研究，包括行政匹配和追访。同一调查各指标与参与倾向的联系可能不同。线上应答或比成立年份更关联线上接单。成立年份吻合仅提供部分证据 (Groves & Peytcheva, 2008)。"
        },
        {
          "vi": "Keeter và cộng sự so sánh khảo sát điện thoại thông thường với một đợt triển khai kỹ hơn, kéo dài thời gian và đạt tỷ lệ phản hồi cao hơn. Với nhiều ước lượng trong bối cảnh ấy, khác biệt quan sát được hạn chế. Điều này đáng đặt cạnh nghiên cứu ghép nhật ký liên hệ của khảo sát tham gia thị trường lao động với dữ liệu quản lý. Trong nghiên cứu thứ hai, tăng số lần cố gắng liên hệ giảm thiên lệch không phản hồi, nhưng sai số bình phương trung bình của một chỉ tiêu lại tăng (Keeter et al., 2006; Kreuter et al., 2010).",
          "en": "Keeter and colleagues compared regular telephone fieldwork with a longer, more intensive effort achieving higher response. Many estimates differed little there. Compare a labor participation survey linking contact logs and administrative data. More contact attempts reduced nonresponse bias yet mean squared error rose for one indicator (Keeter et al., 2006; Kreuter et al., 2010).",
          "zh": "Keeter等比较常规电话调查与时间更长、应答率更高的强化调查，许多估计差别有限。对照另一项把劳动参与调查联系日志与行政资料匹配的研究，更多联系尝试减少未答偏差，但一个指标的均方误差反而增加 (Keeter et al., 2006; Kreuter et al., 2010)。"
        },
        {
          "vi": "Một lý do cần xét đồng thời nhiều nguồn sai số là hai thành phần lệch có thể bù nhau. Chẳng hạn, trong một ví dụ giả định, thiếu doanh nghiệp ít dùng mạng làm tỷ lệ cao thêm sáu điểm phần trăm, còn cách hỏi khiến người dùng hệ thống bên thứ ba trả lời không làm tỷ lệ thấp đi năm điểm. Kết quả ròng chỉ lệch một điểm. Nếu sửa hoàn toàn khâu tiếp cận và giữ nguyên câu hỏi, sai lệch ròng thành âm năm điểm. Quan sát gần mốc chuẩn chưa đủ xác nhận từng khâu đúng.",
          "en": "Bias components can offset. Suppose missing low-use firms adds six percentage points while wording makes third-party users answer no, subtracting five. Net bias is one. Fix access alone and net bias becomes minus five. Agreement with a benchmark cannot validate every stage.",
          "zh": "不同偏差可相抵。假设漏掉少用网络者使比例高六个百分点，措辞又令第三方系统用户回答否，低估五点。净偏一点。若只修复接触环节，净偏变为负五点。接近基准无法验证各环节。"
        },
        {
          "vi": "Bradley và cộng sự đối chiếu khảo sát lớn tại Hoa Kỳ với mốc hành chính về một chỉ tiêu tiêm chủng. Khảo sát Delphi–Facebook nhận khoảng 250.000 phản hồi mỗi tuần nhưng đến tháng 5 năm 2021 ước lượng vượt mốc khoảng 17 điểm phần trăm. Khi xét độ thiếu chính xác 5% của mốc, bài báo nêu khoảng 14 đến 20 điểm. Đó là kết quả so sánh trong một thời điểm và một hệ thống dữ liệu cụ thể. Giá trị chuyển sang ví dụ doanh nghiệp là cách kiểm tra mốc ngoài và sự bất định của chính mốc ấy (Bradley et al., 2021).",
          "en": "Bradley and colleagues compared large US surveys with an administrative vaccination benchmark. Delphi–Facebook received about 250,000 replies weekly yet overshot by about 17 percentage points in May 2021, with a reported range of 14 to 20 points allowing 5% benchmark imprecision. This reflects one period and data system. Firms can borrow the external check and assessment of benchmark uncertainty (Bradley et al., 2021).",
          "zh": "Bradley等把美国大型调查与接种行政基准比较。Delphi–Facebook每周约250,000份回复，2021年5月仍高估约17个百分点。考虑基准5%的不精确性，论文给出14至20点范围。这限于特定时期与系统。企业案例可借鉴外部核查及评估基准不确定性的方法 (Bradley et al., 2021)。"
        }
      ],
      "leadAnswer": {
        "vi": "Tỷ lệ phản hồi là dấu hiệu cần theo dõi trong quá trình thu thập. Mức sai lệch của từng chỉ tiêu còn phụ thuộc mối liên hệ giữa việc tham gia và nội dung được hỏi. Bằng chứng hữu ích nhất thường có thêm thông tin về những người không trả lời.",
        "en": "Response rates help monitor fieldwork. Indicator bias also depends on how participation relates to the topic. Particularly useful evidence includes information about nonrespondents.",
        "zh": "应答率有助监控现场工作。各指标偏差还取决于参与和主题的关系。特别有用的证据包含未答者信息。"
      }
    },
    {
      "id": "study-21-7",
      "heading": {
        "vi": "Thiết kế một lần kiểm tra bổ sung",
        "en": "Designing a follow-up check",
        "zh": "设计补充核查"
      },
      "paragraphs": [
        {
          "vi": "Trong chín nghìn doanh nghiệp nhỏ chưa hoàn tất, tách người đã từ chối khỏi người chưa liên hệ được và người bỏ dở. Tôn trọng yêu cầu dừng liên lạc. Trong tập còn được phép liên hệ, lấy ngẫu nhiên một phần theo trạng thái, thử khung giờ khác và hỏi một câu ngắn cùng kỳ tham chiếu. Ghi xác suất vào đợt bổ sung, kết quả từng lượt và quyền từ chối. Những người vẫn im lặng sau lần này tiếp tục là nguồn bất định, đặc biệt nếu họ ít có thời gian mở hệ thống.",
          "en": "Among nine thousand small noncompleters separate refusals, noncontacts and partials. Honor no-contact requests. Randomly subsample permitted cases by status, vary timing and ask one short question with the same period. Log follow-up probabilities, attempts and refusal rights. Persistent nonrespondents remain uncertain, especially those too busy to log in.",
          "zh": "九千家未完成小企业分为拒绝、未联系到和部分回答。尊重停止联系要求。在允许联系者中按状态随机抽取，换时段，用相同参照期问一个短问题。记录追访概率、尝试结果与拒绝权。仍沉默者继续带来不确定性，尤其无暇登录者。"
        },
        {
          "vi": "Đừng gán nhãn thiếu nghiêm túc cho người phản hồi sau nhiều lượt nhắc. Nghiên cứu về mức miễn cưỡng và chất lượng câu trả lời đặt ra khả năng những đặc điểm khác cùng liên quan đến cả hai. Có thể kiểm tra thời gian trả lời và sự nhất quán của câu hỏi liên quan như dấu hiệu cần xem lại. Một nhân viên phụ trách hệ thống có thể trả lời cực nhanh vì đang mở sẵn bảng đơn hàng, trong khi giám đốc cần hỏi lại nhân viên (Kaminska et al., 2010).",
          "en": "Avoid labeling late respondents careless. Research on reluctance and answer quality raises shared explanatory factors. Review duration and consistency as flags. A system operator may answer rapidly with records open while a director needs staff input (Kaminska et al., 2010).",
          "zh": "不要把多次提醒后回答者标为不认真。意愿与回答质量研究提示可能有共同影响因素。可把时长和相关题一致性作为复核线索。系统员工打开订单表就能快答，经理可能还要询问员工 (Kaminska et al., 2010)。"
        },
        {
          "vi": "Đối với phần ngoài khung, xin một cơ chế rút độc lập từ nguồn quản lý nếu quyền sử dụng cho phép. Nếu chỉ có bảng tổng cấp địa bàn, dùng nó để nhận diện nơi tỷ lệ có tên trong danh sách thấp và ưu tiên xác minh. Đặc trưng của địa bàn hỗ trợ chẩn đoán nhưng không tiết lộ từng doanh nghiệp đã nhận đơn hay chưa. Khi hai nguồn có giao nhau, cần xác định phần trùng và cách kết hợp trước khi cộng số quan sát hay tính trọng số (Ghosh-Dastidar et al., 2009; Johnson et al., 2006).",
          "en": "For uncovered firms seek an authorized independent draw from administrative records. Area totals alone can locate low listing rates for review. Local correlates diagnose without revealing individual orders. Identify overlap and combination rules before adding observations or weighting two sources (Ghosh-Dastidar et al., 2009; Johnson et al., 2006).",
          "zh": "框外部分可在获准时从行政来源独立抽取。仅有地区总量时可定位名单覆盖低的地区。地区特征有助诊断，无法透露每家接单情况。两来源重叠时，合计观测或加权前须确定重叠及组合规则 (Ghosh-Dastidar et al., 2009; Johnson et al., 2006)。"
        },
        {
          "vi": "Trước khi mở rộng phỏng vấn, đề nghị đại diện doanh nghiệp kể lại cách họ quyết định một giao dịch có phải đơn điện tử. Đưa hai tình huống giả định cùng giá trị tiền, một tình huống khách chỉ nhắn hỏi giá, tình huống kia khách đã nhấn xác nhận đặt. Ghi lại người trả lời tra sổ nào và hiểu chữ “tháng trước” là tháng lịch hay ba mươi ngày gần nhất. Nếu cách hiểu khác nhau giữa điện thoại và biểu mẫu, cần thử lại lời dẫn chung (Beatty & Willis, 2007).",
          "en": "Before expanding interviews ask representatives how they classify an electronic order. Use equal-value cases of a price inquiry and a confirmed order. Record which ledger they consult and whether “last month” means calendar month or last thirty days. Retest common wording if phone and form interpretations differ (Beatty & Willis, 2007).",
          "zh": "扩大访谈前请代表复述如何判断电子订单。用等额的询价与确认下单两情境。记录查何种账本及“上月”指自然月还是最近三十天。电话和表格理解不同时应重测统一说明 (Beatty & Willis, 2007)。"
        }
      ],
      "leadAnswer": {
        "vi": "Hãy ưu tiên nguồn thông tin giúp phân biệt hai kịch bản dẫn tới quyết định khác nhau. Với ví dụ của tỉnh, lần kiểm tra tiếp theo có thể tập trung vào doanh nghiệp nhỏ chưa hoàn tất và doanh nghiệp ngoài danh sách. Hai nhóm cần hai đường tiếp cận riêng.",
        "en": "Prioritize evidence distinguishing scenarios that change decisions. Check small noncompleters and unlisted firms next. They need separate access routes.",
        "zh": "优先寻找能区分不同决策情形的信息。下一轮可查未完成的小企业及框外企业。两组需要不同接触渠道。"
      }
    },
    {
      "id": "study-21-8",
      "heading": {
        "vi": "Giao việc gì cho AI và ký báo cáo nào?",
        "en": "What to delegate and what to sign",
        "zh": "交给AI什么，签发什么报告？"
      },
      "paragraphs": [
        {
          "vi": "Bắt đầu phiên làm việc với bảng số đếm mô phỏng. Yêu cầu trợ lý trả lại bốn dòng mang tên quần thể, khung, mẫu mời và phiếu hoàn tất. Bên cạnh mỗi dòng phải có số đơn vị, điều kiện để xuất hiện và nguồn kiểm tra. Sau đó yêu cầu đánh dấu mọi con số chưa quan sát bằng chữ “chưa biết”. Nếu công cụ tự điền 30% cho doanh nghiệp nhỏ chưa hoàn tất, hỏi lại con số thuộc quan sát hay giả định. Chỉ giữ ở cột kịch bản nếu đã ghi điều kiện.",
          "en": "Start with simulated aggregates. Request rows for population, frame, invitees and completes, with counts, entry criteria and verification sources. Mark unobserved values unknown. If AI inserts 30% for small noncompleters ask whether observed or assumed. Keep only as a conditional scenario.",
          "zh": "先输入模拟汇总数。要求返回总体、抽样框、受邀样本、完成卷四行，注明数量、进入条件和核查来源。未观测值标未知。若AI替未完成小企业填30%，追问是观察还是假设，只在注明条件后保留于情景栏。"
        },
        {
          "vi": "Với dữ liệu thật, tách khóa nối khỏi nội dung trả lời, giới hạn quyền truy cập và kiểm tra khả năng suy ra đơn vị từ ô hiếm trước khi chia sẻ. Tổ hợp ngành, huyện và tháng đăng ký có thể chỉ thuộc một doanh nghiệp. Không chuyển sổ liên hệ cho dịch vụ ngoài khi chưa xác định quyền xử lý. Không tạo người trả lời nhân tạo để lấp ô trống rồi tính họ như doanh nghiệp đã được phỏng vấn. Bài này chỉ xét phản hồi do người thật cung cấp (Meyer, 2018).",
          "en": "For real data separate linkage keys, restrict access and review rare cells before sharing. Industry, district and registration month may identify one firm. Keep contact logs away from external services without processing authority. Never create synthetic respondents and count them as interviewed firms. The method concerns human responses only (Meyer, 2018).",
          "zh": "真实数据应分开连接键与回答，限制权限，共享前检查稀有单元。行业、县和注册月组合可能识别一家企业。未确认处理权限不得外发联系簿。不得虚构答卷者填空并算作受访企业。此处仅讨论真人回答 (Meyer, 2018)。"
        },
        {
          "vi": "Bản báo cáo có thể kết thúc bằng ba câu. Trong mười nghìn doanh nghiệp hoàn tất giả định, một nửa đã nhận đơn điện tử. Khi áp cơ cấu quy mô của danh sách và giả định người hoàn tất đại diện trong từng tầng, ước lượng cho bốn mươi nghìn doanh nghiệp có tên là 42,5%. Chưa đủ thông tin để khẳng định tỷ lệ cho toàn tỉnh vượt 45% vì kết quả của nhóm ngoài danh sách và người chưa hoàn tất vẫn cần xác minh.",
          "en": "A three-sentence report follows. Half of ten thousand simulated completing firms took electronic orders. Applying list size shares and assuming representative completes within strata gives 42.5% for forty thousand listed firms. Evidence cannot establish that the province exceeds 45% because unlisted firms and noncompleters still need checking.",
          "zh": "报告可用三句话。一万家模拟完成企业中一半接过电子订单。按名单规模构成并假定层内完成者有代表性，四万家在册企业估计为42.5%。名单外及未完成者仍待核查，证据不足以断定全省超过45%。"
        }
      ],
      "leadAnswer": {
        "vi": "AI có thể kiểm tra tổng hàng, phát hiện mẫu số thay đổi và lập danh sách câu hỏi cần chuyển cho đội thực địa. Người chịu trách nhiệm phải quyết định bằng chứng đã đủ để mở rộng kết luận tới nhóm nào và những giới hạn nào cần đặt ngay cạnh con số.",
        "en": "AI can check rows, flag denominator shifts and list field questions. The accountable reviewer decides which groups the evidence supports and what limitations must accompany numbers.",
        "zh": "AI可核对行和、标出分母变化并列出现场问题。负责人决定证据支持推广到哪些群体以及数字旁须注明什么限制。"
      }
    }
  ],
  "words": 3611
};

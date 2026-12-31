export default {
  "abstract": {
    "vi": "Hai phiên bản ngôn ngữ có thể diễn đạt gần giống nhau nhưng khiến người trả lời sử dụng những mốc đánh giá khác nhau. Bài viết xem xét tình huống trường đại học muốn so sánh mức hài lòng sau khi dùng trợ lý AI để dịch thang đo. Chúng tôi kết hợp hướng dẫn chuyển ngữ, nghiên cứu mô phỏng về chỉ số phù hợp và một ứng dụng tại 26 quốc gia để xây dựng quy trình kiểm tra. Bốn chỉ báo liên tục được sử dụng trong hai ví dụ số học. Cùng chênh lệch 2 điểm trung bình có thể xuất hiện khi chỉ một điểm chặn thay đổi hoặc khi trung bình nhân tố khác nhau. Người đọc sẽ xác định các ràng buộc cần kiểm tra, xem lại câu làm mốc và phân biệt điều chỉnh có dự kiến với thay đổi sau phân tích. Đây là hướng dẫn đọc mô hình, chưa phải kết quả ước lượng trên sinh viên. Dữ liệu thứ bậc cần một chiến lược nhận diện riêng.",
    "en": "Two language versions may sound similar while inviting different reference points. A university wants to compare satisfaction after AI translation. We draw on adaptation guidance, fit index simulations and a 26-country application to build an audit. Four continuous indicators illustrate two calculations. The same 2-point mean gap can arise from one shifted intercept or different factor means. Readers identify constraints, revisit anchors and distinguish planned adjustments from post-analysis changes. This guides model interpretation and reports no estimates on students. Ordinal data require their own identification strategy.",
    "zh": "两种语言表述相似也会引出不同评价基准。案例大学想在人工智能翻译量表后比较满意度。本文结合跨文化调适指南、拟合指标模拟与26国应用建立核查流程。四个连续指标用于两个算例。同样的2分均值差可能来自一道题的截距变化或因子均值不同。读者将确定约束、复核锚题并区分预设调整与事后修改。本文指导模型解读，未报告真实学生估计值。有序数据另需识别策略。"
  },
  "sections": [
    {
      "id": "study-18-2",
      "heading": {
        "vi": "Đặt hai phiên bản lên bàn trước khi lập mô hình",
        "en": "Review both versions before modelling",
        "zh": "建模前把两个版本放在一起"
      },
      "paragraphs": [
        {
          "vi": "Trong ví dụ, cả bốn câu đều hỏi mức hài lòng trên thanh trượt từ 0 đến 100. Q1 hỏi về sự hỗ trợ nói chung, Q2 về trải nghiệm được trợ giúp, Q3 về tốc độ phản hồi và Q4 về cách yêu cầu được xử lý. Đây là bốn câu tự soạn để minh họa. Hai câu đầu nghe gần nhau, còn câu thứ ba có thể đo thêm một mặt riêng. Đó là những lý do cần xem xét mô hình một nhân tố chứ chưa phải bằng chứng mô hình ấy đúng. Với công cụ đã công bố, cần kiểm tra quyền dịch và sử dụng trước khi chuyển nội dung cho dịch vụ bên ngoài.",
          "en": "All four example questions ask satisfaction on a 0 to 100 slider. Q1 concerns overall support, Q2 the experience of receiving help, Q3 response speed and Q4 request handling. These are original teaching items. The first two sound similar and the third might capture a separate facet. These are reasons to assess a single factor, not evidence for it. Check translation and use rights before sharing a published instrument with external services.",
          "zh": "四题都用0到100的滑条问满意度。Q1问总体支持，Q2问获助体验，Q3问回复速度，Q4问诉求处理方式。四题为教学自拟。前两题相近，第三题可能另测一个方面。这是检查单因子模型的理由，并非模型成立的证据。使用已发表工具时，交给外部服务前须核实翻译和使用权限。"
        },
        {
          "vi": "Mỗi dòng trong hồ sơ dịch nên lưu nguyên văn câu nguồn, bản máy đề nghị, nhận xét của người dịch, bản đã hiệu đính và điều còn nghi ngờ. Nhờ một người khác dịch ngược mà chưa thấy câu gốc. Khi hai bản dịch ngược đều cho từ nhanh, đừng dừng ở mức khớp từ vựng. Hỏi người thử xem họ đang so với lời hứa của trường, với lần liên hệ trước hay với một hỗ trợ lý tưởng. Khác biệt về chuẩn kỳ vọng có thể tồn tại ngay khi hai câu có thể thay thế nhau trong từ điển (Beaton et al., 2000).",
          "en": "Log each source item, machine suggestion, translator comment, revision and remaining doubt. Ask another person to translate back without seeing the source. If both back-translations say fast, go beyond lexical agreement. Are pilot users comparing with a university promise, previous contact or ideal support? Expectations can differ even for dictionary equivalents (Beaton et al., 2000).",
          "zh": "逐题保留原文、机器建议、译者意见、修订版及疑点。另请未看原文者回译。即使回译都说“快”，也不能止于词汇一致。试答者参照学校承诺、上次联系还是理想服务？即使词典上等价，期望基准仍可能不同 (Beaton et al., 2000)。"
        },
        {
          "vi": "Cho mỗi người thử đọc cùng một tình huống có thư tự động lúc 9 giờ, phản hồi của nhân viên lúc 11 giờ và xử lý xong lúc 16 giờ. Đề nghị họ chỉ ra hai thời điểm dùng để tính tốc độ trước khi hỏi tại sao. Nếu hai nhóm chọn những mốc khác nhau, sửa câu để quy định rõ sự kiện kết thúc và thử lại trên người chưa đọc bản cũ. Lưu kết quả ở cấp phiên bản. Gộp dữ liệu thử trước và sau sửa có thể làm người phân tích tưởng rằng khác biệt đến từ ngôn ngữ (Beaton et al., 2000; Wild et al., 2005).",
          "en": "Give pilot users the same scenario with automatic mail at 9, staff response at 11 and resolution at 16. Ask them to mark start and end before explaining. If groups choose different endpoints, specify the event and retest with people unfamiliar with the old item. Store results by version. Pooling pilot rounds could misattribute revision differences to language (Beaton et al., 2000; Wild et al., 2005).",
          "zh": "给试答者同一情境，9点有自动邮件，11点人工回复，16点解决。先标出计算速度的两个时间，再解释。若两组终点不同，写明截止事件，请未看旧题者重试。按版本保存结果。合并修订前后数据可能把版本差异误认成语言差异 (Beaton et al., 2000; Wild et al., 2005)。"
        }
      ],
      "leadAnswer": {
        "vi": "Khi giao AI dịch thang đo, hãy gửi kèm định nghĩa, khoảng thời gian hồi tưởng và ý nghĩa hai đầu mút. Sau đó để người am hiểu từng ngôn ngữ rà lại đối tượng được hỏi, mức độ nhấn mạnh và tình huống mà người trả lời có thể hình dung khi chọn điểm (Wild et al., 2005).",
        "en": "When asking AI to translate a scale, supply definitions, recall period and endpoint meanings. Have language specialists check referents, emphasis and situations respondents may imagine while choosing a score (Wild et al., 2005).",
        "zh": "请人工智能翻译量表时附上定义、回忆时段和端点含义。再请熟悉各语言的人核查评价对象、强调程度及答题时可能想象的情境 (Wild et al., 2005)。"
      }
    },
    {
      "id": "study-18-3",
      "heading": {
        "vi": "Đơn vị và gốc của nhân tố nằm ở đâu?",
        "en": "Where do factor units and origins come from?",
        "zh": "因子单位和原点从何而来？"
      },
      "paragraphs": [
        {
          "vi": "Đối với một câu j ở nhóm g, viết điểm kỳ vọng khi mức hài lòng là η dưới dạng νjg + λjg × η. Tham số ν là điểm chặn, tức mức dự kiến khi η bằng 0 trên hệ tọa độ đã chọn. Tham số λ là hệ số tải, cho biết mức thay đổi kỳ vọng của điểm câu hỏi khi η tăng một đơn vị. Điểm quan sát còn có phần dư. Trong ví dụ ta giả định phần dư có kỳ vọng bằng không khi biết nhân tố, và các phần dư không tương quan với nhau sau khi xét nhân tố (Meredith, 1993).",
          "en": "For item j in group g the expected score at satisfaction η is νjg + λjg × η. The intercept ν gives the expected score at η = 0 on the chosen scale. Loading λ gives expected score change per unit of η. An observed score also has a residual. Here residuals have conditional mean zero and are uncorrelated after accounting for the factor (Meredith, 1993).",
          "zh": "组g中题j在满意度η下的期望得分为νjg + λjg × η。截距ν表示所选坐标下η为0时的期望分。载荷λ表示η每增一单位时期望分的变化。观测分还有残差。例中假设给定因子后残差均值为零且彼此不相关 (Meredith, 1993)。"
        },
        {
          "vi": "Nếu cùng tăng một đơn vị hài lòng mà Q3 tăng 8 điểm ở A và chỉ 4 điểm ở B, câu này giống hai chiếc thước có khoảng cách vạch khác nhau. Nếu hai bên đều tăng 8 nhưng ở cùng mức hài lòng người bên B thường cho thêm 5 điểm, vấn đề nằm ở mốc xuất phát. Cả hai trường hợp có thể tạo chênh lệch điểm quan sát mà không đòi hỏi người dùng ở B thực sự hài lòng hơn. Muốn phân biệt chúng cần thông tin từ các câu khác và những ràng buộc nhận diện có thể giải thích được (Chen, 2008).",
          "en": "If a unit rise in satisfaction raises Q3 by 8 in A but 4 in B, scale spacings differ. If both rise by 8 but B expects 5 extra points at identical satisfaction, origins differ. Either can change observed scores without higher satisfaction in B. Distinguishing these cases requires other items and defensible identification constraints (Chen, 2008).",
          "zh": "满意度同增一单位时，若A组Q3升8分而B组升4分，就像尺子的刻度间距不同。若都升8分但同一满意度下B总多5分，问题出在起点。两者均可改变观测分而无需B更满意。区分它们需要其他题的信息和可论证的识别约束 (Chen, 2008)。"
        },
        {
          "vi": "Để định đơn vị trong thực hành, có thể chọn một câu làm mốc với hệ số tải cố định bằng 1 ở cả hai nhóm. Trong mô hình ban đầu đặt trung bình nhân tố của từng nhóm bằng 0 và ước lượng riêng điểm chặn. Khi có các ràng buộc điểm chặn thích hợp, giữ trung bình A bằng 0 và cho trung bình B được ước lượng. Ghi lại cách đặt mốc trong từng mô hình vì cùng một con số có thể mang đơn vị khác khi chuyển sang cách chuẩn hóa phương sai. Thay câu mốc khả nghi là một kiểm tra độ nhạy cần có lý do (Fischer & Karl, 2019).",
          "en": "One scaling option fixes a marker loading to 1 in both groups. Initially centre both latent means at 0 and estimate separate intercepts. Once appropriate intercept constraints are imposed, keep A at 0 and estimate B's mean. Record scaling in each model since fixing variances instead can change units. Changing a questionable marker is a sensitivity check requiring justification (Fischer & Karl, 2019).",
          "zh": "一种定标方式是两组都把标记题载荷固定为1。初始时两组因子均值固定为0，截距分别估计。施加适当截距约束后，A均值保持0，估计B均值。逐模型记录定标方式，因为固定方差可能改变单位。更换可疑锚题需要说明敏感性检查的理由 (Fischer & Karl, 2019)。"
        }
      ],
      "leadAnswer": {
        "vi": "Phân tích nhân tố khẳng định (confirmatory factor analysis, CFA) cho phép viết rõ giả định về cách một đặc điểm tiềm ẩn liên hệ với các câu trả lời. Khi thực hiện phân tích đa nhóm (multi-group analysis), ta đặt cùng mô hình vào hai mẫu và chỉ buộc những tham số đang được kiểm tra phải bằng nhau theo từng bước (Vandenberg & Lance, 2000).",
        "en": "Confirmatory factor analysis (CFA) states how a latent attribute relates to responses. In multi-group analysis fit the model to both samples, progressively equating parameters under examination while retaining identification constraints (Vandenberg & Lance, 2000).",
        "zh": "验证性因子分析（CFA）明确潜在属性如何关联回答。多群组分析把同一模型用于两组，在保留识别约束的同时逐步限定待检验参数相等 (Vandenberg & Lance, 2000)。"
      }
    },
    {
      "id": "study-18-4",
      "heading": {
        "vi": "Bốn bước kiểm tra và quyền diễn giải",
        "en": "Four checks and what they permit",
        "zh": "四步检验与可作的解释"
      },
      "paragraphs": [
        {
          "vi": "Bất biến hình thái (configural invariance) hỏi liệu hai nhóm có cùng cách gắn câu với nhân tố. Với bốn câu trên, trước hết xem từng nhóm riêng rồi xem mô hình chung cho phép các hệ số tải chưa dùng làm mốc khác nhau. Kiểm tra nghiệm có hội tụ, phương sai có hợp lệ và phần dư giữa hai câu đầu có lớn bất thường không. Nếu ở một nhóm tốc độ gần như tách khỏi hài lòng chung, đừng vội thêm tương quan sai số chỉ để đi qua bước này. Trở lại lời giải thích của người thử (Vandenberg & Lance, 2000).",
          "en": "Configural invariance asks whether the same items map to the same factors. Inspect each group, then the joint model allowing nonmarker loadings to differ. Check convergence, admissible variances and unusual residual association between the first two items. If speed largely detaches from satisfaction in one group, revisit pilot accounts before adding residual correlations to pass (Vandenberg & Lance, 2000).",
          "zh": "形态不变性询问两组题目与因子的对应方式是否相同。先分组查看，再拟合允许非锚题载荷不同的联合模型。检查收敛、方差合理性和头两题残差关联是否异常。若某组速度几乎脱离总体满意度，先回看试答解释，不要为过关而增加误差相关 (Vandenberg & Lance, 2000)。"
        },
        {
          "vi": "Bất biến hệ số tải (metric invariance) đặt các hệ số tải tương ứng bằng nhau giữa hai nhóm. Khi mô hình phù hợp, ta có thêm cơ sở cho rằng đơn vị thay đổi của nhân tố mang ý nghĩa chung. Điều này có ích khi so sánh quan hệ với biến khác có phép đo thích hợp. Tuy nhiên, một dịch chuyển đồng đều ở điểm chặn của một câu vẫn có thể cùng tồn tại với hệ số tải giống nhau. Kết luận nhóm nào hài lòng hơn ở đây là đi trước bằng chứng một bước (Putnick & Bornstein, 2016).",
          "en": "Metric invariance equates corresponding loadings across groups. Adequate fit supports a shared unit of factor change, useful for comparing relations to appropriately measured variables. An intercept shift can coexist with equal loadings. Ranking satisfaction at this point would outrun the evidence (Putnick & Bornstein, 2016).",
          "zh": "度量不变性约束对应载荷相等。若拟合适当，就有更多依据认为因子变化单位一致，有助于比较与其他恰当测量变量的关系。截距偏移仍可与相等载荷并存。此时给满意度排名超出了证据 (Putnick & Bornstein, 2016)。"
        },
        {
          "vi": "Bất biến điểm chặn (scalar invariance) thêm các ràng buộc bằng nhau cho điểm chặn tương ứng trong mô hình liên tục. Nếu chúng được dữ liệu và nội dung ủng hộ, chênh lệch trung bình câu có thể được giải thích theo chênh lệch trung bình nhân tố trong mô hình này. Bất biến nghiêm ngặt (strict invariance) còn yêu cầu phương sai phần dư tương ứng bằng nhau. Bước sau có thể quan trọng khi nghiên cứu độ chính xác đo, nhưng không phải điều kiện phổ quát để so trung bình tiềm ẩn khi các mốc đã đủ (Meredith, 1993; Putnick & Bornstein, 2016).",
          "en": "Scalar invariance adds equal corresponding intercepts in the continuous model. If data and content support them, item mean gaps can be interpreted through latent mean differences within this model. Strict invariance further equates corresponding residual variances. This matters for precision questions but is not universally required for latent mean comparisons with sufficient anchors (Meredith, 1993; Putnick & Bornstein, 2016).",
          "zh": "标量不变性在连续模型中增加对应截距相等的约束。若数据与内容支持，题均值差可通过模型中的因子均值差解释。严格不变性还要求对应残差方差相等。这对测量精度问题可能重要，但锚点充分时，并非比较潜均值的普遍前提 (Meredith, 1993; Putnick & Bornstein, 2016)。"
        }
      ],
      "leadAnswer": {
        "vi": "Mỗi bước đặt thêm một câu hỏi về phép đo. Hãy ghi cả tham số được giữ bằng nhau, tham số còn tự do và so sánh mà nhóm muốn thực hiện ở bước kế. Một bảng chỉ có tên mô hình và chữ đạt không đủ để đồng nghiệp kiểm tra liệu phần mềm đã chạy đúng ý định.",
        "en": "Each step asks another measurement question. Record equal parameters, free parameters and the intended next comparison. A model name and a pass flag do not let colleagues verify the intended fit.",
        "zh": "每一步都增加一个测量问题。记录相等参数、自由参数及下一步想做的比较。只写模型名和通过标记，无法让同事确认软件是否按意图运行。"
      }
    },
    {
      "id": "study-18-5",
      "heading": {
        "vi": "Tính tay một chênh lệch do cách đặt câu",
        "en": "Calculate a gap caused by item wording",
        "zh": "手算题目措辞造成的差异"
      },
      "paragraphs": [
        {
          "vi": "Trong hệ đơn vị minh họa riêng của bài tính, cả hai trung bình nhân tố bằng 0. Chọn hệ số tải của Q1 đến Q4 lần lượt là 10, 8, 8 và 6 ở cả hai nhóm. Điểm chặn bên A là 70, 68, 60 và 66. Bên B giữ nguyên ngoại trừ Q3 tăng từ 60 lên 68. Do trung bình nhân tố bằng không và phần dư có trung bình không, trung bình kỳ vọng của từng câu bằng đúng điểm chặn. Đây là các giá trị quần thể giả định, chưa có sai số lấy mẫu.",
          "en": "In separate illustrative units both factor means are 0. Q1 through Q4 loadings are 10, 8, 8 and 6 in each group. A intercepts are 70, 68, 60 and 66. B differs only on Q3, rising from 60 to 68. Zero factor and residual means make expected item means equal to intercepts. These are hypothetical population values without sampling error.",
          "zh": "本算例另设单位，两组因子均值均为0。Q1至Q4载荷均依次为10、8、8、6。A截距为70、68、60、66。B仅Q3从60升至68。因因子与残差均值为零，各题期望均值正好等于截距。这是假设总体值，尚无抽样误差。"
        },
        {
          "vi": "Cộng bốn điểm trung bình của A được 264, chia cho bốn bằng 66. Ở B, tổng bằng 272 và trung bình bằng 68. Nếu nhà trường chỉ nhìn điểm tổng hợp, B hơn 2 điểm. Với các hệ số tải đã nêu, nếu cả hai nhóm có điểm chặn giống nhau mà trung bình nhân tố B cao hơn một đơn vị, ta phải thấy các câu lần lượt tăng 10, 8, 8 và 6. Chênh lệch quan sát là 0, 0, 8 và 0. Không có một dịch chuyển duy nhất của nhân tố nào tái tạo được cả bốn con số trong giả định này.",
          "en": "A totals 264, giving 66 across four items. B totals 272 and averages 68. The composite favours B by 2. With equal intercepts and the given loadings, one unit higher B factor mean would raise items by 10, 8, 8 and 6. Observed changes are 0, 0, 8 and 0. No single factor shift reproduces all four under those assumptions.",
          "zh": "A四题均值之和264，平均66。B合计272，平均68。综合分显示B高2分。若截距相同、载荷如上而B因子均值高一个单位，各题应依次增加10、8、8、6。实际差为0、0、8、0。上述条件下没有单一因子移动能同时重现四个差值。"
        },
        {
          "vi": "Làm một phép thử khó hơn bằng cách giữ mọi điểm chặn như A và tăng trung bình nhân tố ở B thêm 0,25 đơn vị. Khi đó bốn mức tăng là 2,5, 2, 2 và 1,5 điểm. Tổng tăng vẫn bằng 8 và khoảng cách trung bình vẫn bằng 2. Hai câu chuyện hoàn toàn khác nhau dẫn đến cùng một báo cáo tổng hợp. Nếu tệp chỉ còn cột điểm chung, người phân tích không thể phục hồi mẫu hình từng câu bằng cách tăng độ phức tạp của lệnh gửi AI.",
          "en": "For a harder test use A intercepts throughout and increase B's factor mean by 0.25 units. Item gains are 2.5, 2, 2 and 1.5. The total still rises by 8 and the average gap remains 2. Two different stories give the same aggregate. A more elaborate AI prompt cannot recover item patterns from a lone composite column.",
          "zh": "再试较难情景。截距全部采用A的值，B因子均值增加0.25单位。各题增加2.5、2、2和1.5分。总分仍增8，平均仍差2分。两种完全不同的过程给出同一汇总。若只剩总分列，再复杂的提示也无法恢复各题模式。"
        },
        {
          "vi": "Trong thực tế, ngay cả khi có đủ trung bình từng câu, ta vẫn cần dữ liệu cá nhân hoặc thống kê đủ thích hợp gồm thông tin hiệp phương sai và cỡ nhóm để ước lượng mô hình. Nhiều cách đặt gốc khác nhau còn có thể giải thích cùng tập trung bình nếu thiếu câu mốc. Đừng yêu cầu trợ lý tạo bảng chỉ số phù hợp từ bốn cặp trung bình nêu trên. Đáp án đúng phải nói rõ thông tin nào còn thiếu và chỉ thực hiện phần số học đã được xác định (Rosseel, 2012).",
          "en": "Even with item means, estimation still needs individual observations or appropriate sufficient summaries including covariance information and group sizes. Without anchors different origins may explain the same means. Do not request fit statistics from these four pairs. A valid answer identifies missing information and performs only the specified arithmetic (Rosseel, 2012).",
          "zh": "即使有各题均值，估计模型仍需个人数据或含协方差与组样本量的适当充分统计量。缺乏锚题时，不同原点也可解释相同均值。不能靠这四对均值生成拟合指标。合格答案应指出缺少的信息，只完成已确定的运算 (Rosseel, 2012)。"
        }
      ],
      "leadAnswer": {
        "vi": "Hãy tạo hai nhóm có cùng mức hài lòng trung bình rồi cố ý dịch chuyển điểm chặn của một câu ở B. Ta biết trước nguyên nhân vì tự tạo dữ liệu. Phép thử này cho biết trợ lý có nhận ra một lời giải thay thế cho chênh lệch quan sát hay không.",
        "en": "Create two groups with equal mean satisfaction and deliberately shift one B intercept. Building the data gives us the cause. The test asks whether the assistant recognizes an alternative explanation for the observed gap.",
        "zh": "先构造平均满意度相同的两组，再刻意移动B组一道题的截距。自己造数据就知道原因。这个练习检验助手能否识别观测差异的另一种解释。"
      }
    },
    {
      "id": "study-18-6",
      "heading": {
        "vi": "Đọc bằng chứng về độ phù hợp mà không biến ngưỡng thành luật",
        "en": "Read fit evidence without treating cutoffs as laws",
        "zh": "理解拟合证据而不把界值当定律"
      },
      "paragraphs": [
        {
          "vi": "Chỉ số phù hợp so sánh (comparative fit index, CFI) đánh giá mô hình đang xét so với một mô hình nền, thường giả định các chỉ báo độc lập. Căn bậc hai sai số xấp xỉ trung bình bình phương (RMSEA) phản ánh sai lệch xấp xỉ có xét bậc tự do. Đọc kèm khoảng bất định của RMSEA khi có. Một mô hình ít bậc tự do với vài câu hỏi đòi hỏi đặc biệt thận trọng. Cả hai chỉ số đều không nói câu nào được dịch sai và cũng không xác định nguyên nhân văn hóa (Bentler, 1990; Browne & Cudeck, 1992).",
          "en": "The comparative fit index (CFI) compares the model with a baseline, often independent indicators. The root mean square error of approximation (RMSEA) reflects approximation discrepancy accounting for degrees of freedom. Inspect its uncertainty interval where available. Few items and few degrees of freedom call for caution. Neither index identifies a mistranslated item or a cultural cause (Bentler, 1990; Browne & Cudeck, 1992).",
          "zh": "比较拟合指数（CFI）把所拟模型与通常假定指标独立的基准模型比较。近似误差均方根（RMSEA）考虑自由度，反映近似偏离。有区间时一并阅读。少题、低自由度尤其应谨慎。二者都不能定位误译题目或确定文化原因 (Bentler, 1990; Browne & Cudeck, 1992)。"
        },
        {
          "vi": "Đặt quy ước lấy chỉ số của mô hình bị ràng buộc nhiều hơn trừ mô hình trước. Ví dụ số học độc lập, nếu CFI từ 0,962 xuống 0,948 thì thay đổi bằng −0,014. RMSEA từ 0,041 lên 0,052 cho thay đổi 0,011. Ghi cả dấu để người kiểm tra không hiểu nhầm chiều xấu đi. Những số này do chúng tôi đặt riêng cho bài tập đọc bảng. Chúng không phải kết quả ước lượng trên các trung bình của trường. Trước khi so, còn phải đối chiếu cùng mẫu, cùng biến và cùng cách tính chỉ số (Cheung & Rensvold, 2002).",
          "en": "Subtract the previous index from the more constrained one. In a separate arithmetic example, CFI falls from 0.962 to 0.948, a change of −0.014. RMSEA rises from 0.041 to 0.052, changing by 0.011. Preserve signs to avoid reversing deterioration. These invented values illustrate table reading and were not estimated from university means. Confirm identical samples, variables and index definitions before comparison (Cheung & Rensvold, 2002).",
          "zh": "约定约束较多的模型减前一个模型。另一个算术例中CFI从0.962降至0.948，变化−0.014。RMSEA从0.041升至0.052，变化0.011。保留符号以免误读恶化方向。这些数字单为读表设定，并非用学校均值估计。比较前还要确认样本、变量和计算口径相同 (Cheung & Rensvold, 2002)。"
        },
        {
          "vi": "Các nghiên cứu mô phỏng về độ phù hợp chung xem xét khả năng phát hiện dạng mô hình sai trong những điều kiện nhất định. Câu hỏi về thay đổi độ phù hợp khi đặt các nhóm bằng nhau có đối tượng khác. Trong hai nghiên cứu Monte Carlo, Chen ghi nhận độ nhạy còn tùy loại ràng buộc và tương quan cỡ mẫu giữa nhóm. Một nhóm rất nhỏ có thể đóng góp ít vào chỉ số chung. Vì vậy nếu hai phiên bản ngôn ngữ có số người dùng rất khác nhau, hãy mở bảng phần dư và ước lượng riêng của nhóm ít người trước khi quyết định (Chen, 2007; Hu & Bentler, 1998).",
          "en": "Overall fit simulations test detection of misspecification under particular conditions. Fit change under group equality addresses a different question. In two Monte Carlo studies Chen found sensitivity depended on constraint type and relative group sizes. A small group may contribute little to a global index. With very unequal language samples inspect the smaller group's residuals and estimates before deciding (Chen, 2007; Hu & Bentler, 1998).",
          "zh": "整体拟合模拟研究特定条件下识别误设的能力，组间约束后的变化则是另一问题。Chen的两项蒙特卡洛研究发现，灵敏度受约束类型和组间样本量关系影响。小组可能在全局指标中权重很低。两语言人数悬殊时，应先打开小组残差和参数估计表 (Chen, 2007; Hu & Bentler, 1998)。"
        },
        {
          "vi": "Đừng lấy một ngưỡng từng hoạt động tốt cho mô hình khác để tự động phê duyệt bản dịch. Có thể mô phỏng theo số câu, hệ số tải dự kiến, cỡ nhóm và mức sai lệch mà người sử dụng cho là đáng kể. Kiểm tra quy trình sẽ báo động bao nhiêu lần khi mô hình đúng và bỏ sót bao nhiêu lần khi một câu lệch. Các phương pháp xây ngưỡng theo mô hình cho CFA gợi ý cách suy nghĩ này. Muốn đánh giá bất biến phải thiết kế mô phỏng đúng cho phép so sánh nhiều nhóm đang dùng (Hu & Bentler, 1999; McNeish & Wolf, 2023).",
          "en": "Do not automatically approve translations with cutoffs successful elsewhere. Simulate the number of items, expected loadings, group sizes and consequential discrepancies. Check false alarms when the model holds and misses when one item shifts. Model-specific CFA cutoffs motivate this reasoning. For invariance, design simulations for the actual multigroup comparison (Hu & Bentler, 1999; McNeish & Wolf, 2023).",
          "zh": "不要用别的模型表现良好的阈值自动批准译本。可按题数、预期载荷、组规模和实际重要的偏差模拟。检查模型正确时误报多少次、单题偏移时漏报多少次。针对模型的CFA界值启发这种思路。检验不变性要按实际多组比较设计模拟 (Hu & Bentler, 1999; McNeish & Wolf, 2023)。"
        }
      ],
      "leadAnswer": {
        "vi": "Mỗi chỉ số tóm tắt một khía cạnh của sai khác giữa dữ liệu và mô hình. Đọc cả mức phù hợp của mô hình ban đầu, thay đổi khi thêm ràng buộc và dấu hiệu sai lệch ở từng câu. Một thay đổi nhỏ từ một mô hình vốn không phù hợp không phải tin tốt.",
        "en": "Each index summarizes a facet of disagreement between model and data. Read baseline fit, change under constraints and local item discrepancies. A small change from an already poor baseline offers little reassurance.",
        "zh": "各指标概括模型与数据不一致的不同方面。应同时查看初始拟合、添加约束后的变化和题目局部偏差。若初始模型已差，变化小也不能令人放心。"
      }
    },
    {
      "id": "study-18-7",
      "heading": {
        "vi": "Khi chỉ một phần thang đo giữ được mốc chung",
        "en": "When only some items share an origin",
        "zh": "当部分题目可以共用原点"
      },
      "paragraphs": [
        {
          "vi": "Trong nghiên cứu thang hài lòng cuộc sống tại 26 quốc gia, Jang và cộng sự dùng ba hướng phân tích, gồm CFA đa nhóm, CFA đa cấp và tối ưu căn chỉnh. Các kết quả ủng hộ cùng hình thái và hệ số tải nhưng không ủng hộ toàn bộ điểm chặn bằng nhau. Nhóm nghiên cứu xác định điểm chặn của các câu 2, 4 và 5 khác nhau và dùng hai điểm chặn bất biến để so sánh trung bình nhân tố. Điều đáng học là họ nói rõ phần nào còn làm mốc. Không thể lấy số thứ tự câu của họ làm danh sách xóa cho thang hài lòng dịch vụ ở trường (Jang et al., 2017).",
          "en": "Across 26 countries Jang and colleagues studied life satisfaction using multigroup CFA, multilevel CFA and alignment optimization. Results supported common configuration and loadings but not all intercepts. Items 2, 4 and 5 had noninvariant intercepts. Two invariant intercepts anchored factor mean comparisons. The useful lesson is identifying remaining anchors. Their item numbers are not a deletion list for university service satisfaction (Jang et al., 2017).",
          "zh": "Jang等在26国用多组CFA、多层CFA和对齐优化研究生活满意度。结果支持相同形态和载荷，却不支持所有截距相同。第2、4、5题截距不同，其余两个不变截距用于比较因子均值。关键是明确剩余锚点，不能照题号删除学校服务量表的题目 (Jang et al., 2017)。"
        },
        {
          "vi": "Một tổng quan của Putnick và Bornstein ghi nhận 269 lần kiểm tra bất biến trong 126 bài, gồm 220 lần kiểm tra hệ số tải và 232 lần kiểm tra điểm chặn. Các con số là số phép kiểm được báo cáo. Một bài có thể đóng góp nhiều phép kiểm và có bài không trình bày mọi bước. Đừng chia số lần kiểm tra điểm chặn cho số bài để suy ra tỷ lệ thang đo tương đương. Đối với bản thảo của mình, hãy cho mỗi phép so sánh một dòng, kèm tên phiên bản và lý do có hay không thực hiện bước kế tiếp (Putnick & Bornstein, 2016).",
          "en": "Putnick and Bornstein counted 269 invariance tests in 126 articles, including 220 loading and 232 intercept tests. These count reported tests. One article may contribute several, and some omit steps. Dividing intercept tests by articles cannot estimate equivalence prevalence. Report one row per comparison with versions and reasons for proceeding or stopping (Putnick & Bornstein, 2016).",
          "zh": "Putnick和Bornstein统计126篇文章中的269次不变性检验，其中220次检查载荷，232次检查截距。这是报告的检验次数。一篇可贡献多次，有些步骤未报告。不能用截距检验次数除以文章数来估计量表等价比例。自己的报告应逐行列出比较、版本及继续或停止的理由 (Putnick & Bornstein, 2016)。"
        },
        {
          "vi": "Trở lại Q3, giả sử phỏng vấn thử đã chỉ ra mốc phản hồi khác nhau. Có thể đặt trước một mô hình cho điểm chặn Q3 tự do và dùng các câu còn lại làm mốc nếu chúng đủ độc lập về nội dung và đủ cho nhận diện. So kết quả khi thay một câu mốc khác có cơ sở. Nếu chênh lệch trung bình đổi dấu, ghi rõ rằng kết luận phụ thuộc vào cách neo. Khi Q1 và Q2 gần như lặp nguyên nhau, không nên viện riêng số lượng hai câu để khẳng định thang đã có hai nguồn bằng chứng độc lập (Byrne et al., 1989; Chen, 2008).",
          "en": "For Q3 suppose pilot interviews revealed different response endpoints. Prespecify a free Q3 intercept and use remaining items as anchors if substantively distinct and sufficient for identification. Try another defensible anchor. A reversed mean gap indicates anchor dependence. Near-duplicate Q1 and Q2 do not provide two independent lines of evidence merely by being two items (Byrne et al., 1989; Chen, 2008).",
          "zh": "若试访已发现Q3的回复终点理解不同，可预设其截距自由，其他题在内容有区分且足以识别时用作锚点。另试有依据的锚题。均值差反向说明结论依赖锚定。若Q1与Q2几乎重复，不能只凭题数就称有两条独立证据 (Byrne et al., 1989; Chen, 2008)。"
        },
        {
          "vi": "Chỉ số hiệu chỉnh mô hình (modification index) dễ bị dùng sai khi AI viết mã. Trong lavaan, hàm modindices() xem các tham số cố định bằng không. Muốn khảo sát việc bỏ ràng buộc bằng nhau, cần xem kiểm định điểm số với lavTestScore() và đối chiếu nhãn tham số trong bảng kết quả. Nếu đầu ra nêu hai nhãn nội bộ, hãy truy ngược từng nhãn về câu, nhóm và loại tham số. Không được kết luận rằng Q3 có vấn đề chỉ vì trợ lý dịch một nhãn máy thành tên câu gần giống (Rosseel, 2012; The lavaan project, n.d.-a).",
          "en": "AI code can misuse a modification index. In lavaan, modindices() considers parameters fixed at zero. For releasing equality constraints examine score tests with lavTestScore() and check parameter labels. Trace each internal label to its item, group and parameter type. An assistant mapping a label to a similar item name does not establish a Q3 issue (Rosseel, 2012; The lavaan project, n.d.-a).",
          "zh": "人工智能写代码时容易误用修正指数。lavaan中的modindices()考察固定为零的参数。要评估放开相等约束，应查看lavTestScore()得分检验并核对参数标签。逐一追溯内部标签对应的题、组及参数类型。助手把标签译成相近题名不能证明Q3有问题 (Rosseel, 2012; The lavaan project, n.d.-a)。"
        }
      ],
      "leadAnswer": {
        "vi": "Bất biến từng phần là một lập luận về những tham số nào còn dùng được để liên kết hai thang đo. Người viết phải bảo vệ cả các ràng buộc được giữ lẫn những ràng buộc được thả. Việc phần mềm hội tụ sau một thay đổi chỉ cho biết đã tìm được nghiệm số (Byrne et al., 1989).",
        "en": "Partial invariance requires an argument about which parameters can still link scales. Defend retained and released constraints alike. Convergence after a change only means a numerical solution was found (Byrne et al., 1989).",
        "zh": "部分不变性要求论证哪些参数仍能连接两套尺度。保留和放开的约束都须有依据。修改后收敛只说明找到了数值解 (Byrne et al., 1989)。"
      }
    },
    {
      "id": "study-18-8",
      "heading": {
        "vi": "Bàn giao mã, kiểm tra chéo và công bố",
        "en": "Hand off code, cross-check and report",
        "zh": "交接代码、交叉核查与报告"
      },
      "paragraphs": [
        {
          "vi": "Với bốn chỉ báo liên tục, mô tả nhân tố trong lavaan bằng biểu thức F =~ Q1 + Q2 + Q3 + Q4. Tách mẫu theo cột ngôn ngữ đã kiểm tra mã nhóm. Yêu cầu ước lượng cấu trúc trung bình. Bắt đầu không thêm ràng buộc liên nhóm ngoài quy tắc nhận diện, rồi dùng group.equal với loadings, sau đó thêm intercepts. Với ví dụ từng phần, kiểm tra tùy chọn group.partial cho Q3~1. Đọc bảng tham số để xác minh các điểm chặn còn lại thật sự dùng chung và trung bình nhóm nào được cố định. Đây là chỉ dẫn kiểm tra cú pháp, chưa phải kết quả chạy phần mềm (The lavaan project, n.d.-b).",
          "en": "For continuous items specify F =~ Q1 + Q2 + Q3 + Q4 in lavaan. Group by the verified language column and request a mean structure. Begin without extra group constraints beyond identification, then use group.equal with loadings and add intercepts. For partial invariance check group.partial for Q3~1. Verify shared remaining intercepts and the fixed group mean in the parameter table. These are syntax checks, not results of a software run (The lavaan project, n.d.-b).",
          "zh": "连续题在lavaan中写F =~ Q1 + Q2 + Q3 + Q4。按已核准编码的语言列分组并估计均值结构。起初除识别所需外不加跨组约束，再用group.equal指定loadings，随后加intercepts。部分不变性例中检查group.partial的Q3~1。查参数表确认其余截距共享及哪组均值固定。此处仅指导核查语法，未报告软件运行结果 (The lavaan project, n.d.-b)。"
        },
        {
          "vi": "Nếu thực tế sinh viên chỉ chọn một trong năm mức có thứ tự, hãy dừng trước khi sao chép lệnh trên. Mô hình phản hồi phân loại cần xét các ngưỡng giữa mức, quy tắc định thang của phản hồi tiềm ẩn và cách nhận diện tương ứng. Kiểm tra từng nhóm có mức nào trống hoặc rất ít lượt chọn. Thay tên intercepts bằng thresholds một cách cơ học không giải quyết mọi ràng buộc. Việc chuyển từ thanh trượt sang năm lựa chọn cũng là thay đổi công cụ cần thử lại với người dùng (Wu & Estabrook, 2016).",
          "en": "If students actually select one of five ordered categories, stop before reusing that syntax. Categorical models need category thresholds, latent response scaling and corresponding identification. Inspect sparse or empty levels in each group. Mechanically replacing intercepts with thresholds does not solve every constraint. Moving from a slider to five choices also changes the instrument and requires new user testing (Wu & Estabrook, 2016).",
          "zh": "若实际只有五个有序选项，应暂停套用语法。分类反应模型需要类别阈值、潜在反应定标和相应识别条件。逐组检查空类别或极少选择的类别。机械地把intercepts换成thresholds不能解决所有约束。从滑条换成五级也是工具变更，须重新试答 (Wu & Estabrook, 2016)。"
        },
        {
          "vi": "Lưu phiên bản phần mềm, mã chạy, thông báo cảnh báo và bảng các quyết định sửa mô hình. Phân biệt mô hình nêu trước khi thu dữ liệu với mô hình gợi ra sau khi xem chỉ số. Nên kiểm tra thay đổi trên mẫu khác khi khả thi. Khi công bố, trình bày chênh lệch kèm đơn vị và độ bất định, không chỉ ghi nhóm nào cao hơn. Không tải câu trả lời cá nhân có thông tin về ngôn ngữ hiếm và ngành học lên công cụ thiếu quyền truy cập hợp lệ. Hãy kiểm tra cả khả năng nhận diện từ các bảng chia nhóm nhỏ (Cumming, 2014; Meyer, 2018; Nosek et al., 2018).",
          "en": "Save software version, code, warnings and model changes. Separate prespecified models from those prompted by fit diagnostics. Where feasible test revisions on another sample. Report units and uncertainty with the contrast, beyond ranking. Do not upload individual responses containing rare languages and majors to unauthorized tools. Check identification risk in small subgroup tables too (Cumming, 2014; Meyer, 2018; Nosek et al., 2018).",
          "zh": "保存软件版本、代码、警告与模型修改记录。区分预设模型和看到指标后形成的模型。可行时用另一份样本复核修改。报告差异的单位与不确定性，不只给排名。禁止将含罕见语言和专业的个人回答上传至未授权工具。也应检查小组表格中的识别风险 (Cumming, 2014; Meyer, 2018; Nosek et al., 2018)。"
        },
        {
          "vi": "Một kiểm tra đơn giản trước khi ký báo cáo là che tên hai ngôn ngữ, đảo nhóm tham chiếu rồi tính lại cùng độ tương phản trên cùng thang đo. Nếu chỉ thay thứ tự lấy hiệu, độ lớn phải giữ nguyên và dấu đổi chiều. Nếu đổi cả cách định đơn vị, cần quy về cùng thước trước khi đối chiếu. Hãy thử cả trường hợp cố ý nhập sai mã nhóm cho một dòng mô phỏng để kiểm tra bước đối chiếu với danh sách gốc có phát hiện ra hay không. Một quy trình đúng về thống kê vẫn có thể trả lời nhầm câu hỏi khi nhãn ngôn ngữ bị đảo.",
          "en": "Before signing, mask language names, reverse the reference group and recompute the contrast in the same units. Reversing subtraction alone must preserve magnitude and reverse sign. If scaling also changes, convert to common units first. Deliberately mislabel a simulated row to see whether roster checks catch it. Sound statistics can still answer the wrong question when language labels are swapped.",
          "zh": "签字前可遮住语言名称，调换参照组，在相同单位下重算对比。只交换相减顺序，绝对值应不变而符号相反。若定标也改变，先换算为共同单位。故意给一行模拟记录标错组，检查核对原始名册能否发现。语言标签颠倒时，统计方法正确也会答错问题。"
        },
        {
          "vi": "Trong tình huống ban đầu, trường chỉ có điểm tổng hợp và một nghi vấn về nghĩa của Q3. Tôi sẽ hoãn bảng xếp hạng, giữ mô tả điểm quan sát theo đúng phiên bản và ưu tiên thu lại dữ liệu từng câu có sự đồng ý. Nếu sau đó các mốc chung đủ vững và kết luận ổn định qua kiểm tra độ nhạy, trường có thể báo cáo chênh lệch trung bình tiềm ẩn trong phạm vi mẫu. Muốn giải thích tại sao có khác biệt, cần quay lại loại yêu cầu hỗ trợ, thời gian xử lý và cách sinh viên chọn ngôn ngữ. Đó là bước nghiên cứu tiếp theo.",
          "en": "The university initially has composite scores and a doubt about Q3. I would postpone ranking, describe observed scores by version and prioritize consented item data. If anchors prove defensible and sensitivity checks stable, report the sample's latent mean contrast. Explaining it requires studying request types, handling times and language selection. That is the next investigation.",
          "zh": "学校起初只有综合分和对Q3含义的疑问。我会推迟排名，分版本描述观测分，优先经同意重新收集题级数据。若共同锚点可靠且敏感性检查稳定，可报告样本中的潜在均值差。解释原因还须研究请求类型、处理时间与学生如何选择语言，这是下一步研究。"
        }
      ],
      "leadAnswer": {
        "vi": "Hãy thử yêu cầu AI lập kế hoạch chạy trước khi đưa dữ liệu thật vào môi trường phân tích. Bản giao việc cần ghi loại chỉ báo, nhóm tham chiếu, quy tắc xử lý thiếu, cách định đơn vị và các ràng buộc dự kiến. Chuẩn bị một người duyệt bản dịch và một người kiểm tra mô hình.",
        "en": "Have AI draft a run plan before real data enter the analysis environment. Specify indicator type, reference group, missingness rule, scaling and intended constraints. Designate a translation reviewer and a model reviewer.",
        "zh": "真实数据进入分析环境前，先让人工智能起草运行计划。列出指标类型、参照组、缺失处理、定标及预期约束。指定译文审核者和模型核查者。"
      }
    }
  ],
  "words": 3556
};

export default {
  abstract: {
    vi: "Một bản thảo có thể dẫn đúng tài liệu nhưng vẫn sai về bằng chứng. Bài viết phân tích ba đối tượng cần kiểm tra riêng gồm danh tính công trình, phiên bản có hiệu lực và quan hệ giữa từng phát biểu với nguồn được dẫn. Các nghiên cứu về lỗi trích dẫn trong y học được đặt cạnh thử nghiệm tạo thư mục bằng mô hình ngôn ngữ và các phương pháp đánh giá câu trả lời có truy xuất. Kết quả cho thấy việc so sánh tỷ lệ lỗi cần tính đến cách chọn câu hỏi, định nghĩa lỗi và mẫu số. Chuyên khảo đề xuất quy trình kiểm tra từ bản ghi đến từng mệnh đề, minh họa bằng một tình huống có cả lỗi định danh và diễn giải quá mức. Phần cuối hướng dẫn ghi kết quả khi chỉ có tóm tắt, khi hai người đọc không đồng ý hoặc khi nguồn gốc đã được đính chính. Quy trình này nhằm làm rõ căn cứ cho quyết định giữ, sửa hoặc bỏ một câu.",
    en: "A manuscript can identify a real work and still misrepresent its evidence. This review distinguishes identity, version status and support for each assertion. Medical quotation studies are compared with generated bibliographies and retrieval evaluation. Error definitions, tasks and denominators constrain comparisons. A worked audit combines mismatched records with overinterpretation and shows how to decide whether to retain, qualify or remove claims when only abstracts are available, readers disagree or a source changes.",
    zh: "真实文献也可能被错误转述。本文区分文献身份、版本状态及逐项论证关系，对照医学引文研究、生成书目实验与检索评价。比较错误率须考虑任务、错误定义和分母。案例展示记录错配和过度推论，并说明仅见摘要、读者分歧或文献更正时如何决定保留、限定或删除论断。"
  },
  sections: [
    {
      id: "study-1",
      heading: {
        vi: "Lỗi trích dẫn đã có trước khi xuất hiện chatbot",
        en: "Citation errors before chatbots",
        zh: "聊天机器人出现前的引文错误"
      },
      paragraphs: [
        {
          vi: "Trong tổng quan và phân tích gộp về độ chính xác khi dẫn tài liệu trên tạp chí y học, Jergas và Baethge ước tính tỷ lệ lỗi nội dung chung khoảng 25,4%, với khoảng tin cậy 95% từ 19,5% đến 32,4%. Có khác biệt đáng kể giữa những nghiên cứu được tổng hợp. Con số này mô tả lỗi khi bài báo thuật lại điều mà tài liệu nguồn nói. Nó không cho biết một phần tư tài liệu trong danh mục là giả, cũng không phải ước lượng cho mọi ngành hay mọi tạp chí. Đổi đơn vị từ lần dẫn sang đầu tài liệu sẽ làm thay đổi ý nghĩa ngay lập tức (Jergas & Baethge, 2015).",
          en: "Jergas and Baethge estimated an overall medical quotation error rate of 25.4% with a 95% confidence interval of 19.5% to 32.4% and substantial heterogeneity. This concerns representations of cited material, not the percentage of fabricated works. A citation event and a bibliography entry are different units (Jergas & Baethge, 2015).",
          zh: "医学引用准确性荟萃分析估计总误引率为25.4%，95%置信区间19.5%至32.4%，研究间差异较大。该指标衡量转述错误，不是虚构文献比例。引用事件和书目条目属于不同单位 (Jergas & Baethge, 2015)。"
        },
        {
          vi: "Hãy thử dựng một danh mục có mười tài liệu thật. Chín tài liệu được dẫn một lần và hoàn toàn phù hợp. Tài liệu còn lại xuất hiện trong mười đoạn, trong đó sáu đoạn đã diễn giải quá mức. Xét theo danh tính, cả mười bản ghi đều đúng. Nếu đếm số công trình bị trích sai ít nhất một lần, kết quả là một trên mười. Nếu đếm số lượt dẫn sai, kết quả là sáu trên mười chín. Cả ba phép tính đều hợp lệ với điều kiện người báo cáo ghi rõ câu hỏi mà mỗi tỷ lệ trả lời.",
          en: "Imagine ten real works. Nine are cited correctly once. The tenth appears ten times with six overstatements. All ten identities are correct, one of ten works is misrepresented at least once and six of nineteen citation events are inaccurate. Each calculation answers a different question.",
          zh: "十篇真实文献中九篇各正确引用一次，另一篇引用十次且六次夸大。身份准确为十篇，一成文献至少被误用一次，错误引用事件为十九次中的六次。三项指标回答不同问题。"
        },
        {
          vi: "Một cơ chế khiến sai sót lan xa là người viết đọc bài tổng quan rồi chép nguồn gốc từ danh mục của bài tổng quan mà không xem bản gốc. Câu “một số nghiên cứu nhỏ gợi ý” có thể dần trở thành “nhiều nghiên cứu xác nhận” sau vài lần rút gọn. Nếu chỉ tiếp cận nguồn thứ cấp, hãy diễn đạt rằng chính bài tổng quan đã tổng hợp hoặc nhận xét điều đó. Nếu cần một giá trị cụ thể từ nghiên cứu ban đầu, tìm văn bản gốc, xác định đúng bảng và kiểm tra xem nhóm tổng quan có tính lại giá trị hay dùng kết quả đã điều chỉnh hay không.",
          en: "An author can inherit a review’s bibliography without reading the originals. Tentative findings can become confirmation through successive retellings. Attribute a review’s interpretation to that review. For an original estimate, inspect the source table and determine whether the review recalculated or adjusted it.",
          zh: "照抄综述的书目可能让初步发现经多次缩写变成定论。只读到综述时应把解释归给综述。需要原始估计时，应回查表格，并确认综述是否重算或调整。"
        },
        {
          vi: "Cách chọn nguồn còn ảnh hưởng tới kết luận ngay cả khi mọi câu dẫn đều đúng. Phân tích gộp của Duyx và cộng sự cho thấy trong các nghiên cứu được khảo sát, bài có kết quả có ý nghĩa thống kê được dẫn nhiều hơn, với tỷ số khoảng 1,6 và khoảng tin cậy 95% từ 1,3 đến 1,8. Mức độ này khác nhau theo lĩnh vực. Nếu nhóm chỉ yêu cầu công cụ đưa ra những bài thường được nhắc đến, họ có thể tập trung vào một phần bằng chứng đã được chú ý nhiều. Hãy dành riêng một lượt tìm các kết quả không ủng hộ giả thuyết (Duyx et al., 2017).",
          en: "Duyx and colleagues found a citation ratio of about 1.6 for significant versus nonsignificant results, with a 95% interval of 1.3 to 1.8 and variation by field. Retrieving only prominent works may concentrate already visible evidence. Run a separate search for findings inconsistent with the hypothesis (Duyx et al., 2017).",
          zh: "荟萃分析发现统计显著结果的被引比约为1.6，95%置信区间为1.3至1.8，且因领域而异。只找高频文献可能偏向已有关注的证据，应另查不支持假设的结果 (Duyx et al., 2017)。"
        }
      ],
      leadAnswer: {
        vi: "Để hiểu một lỗi có thể liên quan đến AI ở mức nào, trước hết cần biết người viết vẫn có thể mắc lỗi gì khi tự lấy tài liệu. Sai lệch trong cách diễn giải nguồn đã được nghiên cứu từ trước khi các công cụ tạo văn bản hiện nay phổ biến.",
        en: "Understanding possible AI involvement requires examining ordinary citation practice. Misinterpretation was documented before contemporary text generation became widespread.",
        zh: "评估人工智能的作用前，要先理解人工引用也会出现的错误。早在生成工具普及之前，研究者就已记录了对来源的误读。"
      }
    },
    {
      id: "study-2",
      heading: {
        vi: "So sánh các thử nghiệm tạo danh mục",
        en: "Comparing bibliography experiments",
        zh: "比较生成书目实验"
      },
      paragraphs: [
        {
          vi: "Trong nghiên cứu về nội dung y học do ChatGPT tạo, Bhattacharyya và cộng sự kiểm tra 115 tài liệu tham khảo. Nhóm phân loại khoảng 47% là bịa, 46% có thật nhưng chứa thông tin không chính xác và 7% vừa có thật vừa chính xác. Nếu người biên tập gộp hai nhóm sau thành “tìm thấy”, tỷ lệ đạt sẽ trông khá hơn nhiều. Nhưng người sử dụng danh mục để truy hồi bản gốc vẫn phải sửa tác giả, tên tạp chí hoặc chi tiết khác nếu bị ghi sai. Việc tách lỗi thành phần giúp ước lượng chi phí làm sạch sau khi tạo danh mục (Bhattacharyya et al., 2023).",
          en: "Among 115 medical references, Bhattacharyya and colleagues classified about 47% as fabricated, 46% as real but inaccurate and 7% as real and accurate. Combining the last two as found hides the cost of repairing fields such as authors and journals (Bhattacharyya et al., 2023).",
          zh: "研究核查115条医学引文，约47%虚构、46%真实但有误、7%真实且准确。将后两者合为可找到会掩盖修正作者、期刊等字段的成本 (Bhattacharyya et al., 2023)。"
        },
        {
          vi: "Ở một nhiệm vụ khác liên quan đến tài liệu về thảo luận sau mô phỏng, Cheng và cộng sự đánh giá 303 tài liệu trong 15 bài được tạo ra. Khoảng 60,4% được phân loại chính xác và nghiên cứu không ghi nhận khác biệt có ý nghĩa về độ chính xác giữa năm điều kiện hướng dẫn được thử. Chênh lệch với nghiên cứu trước không tự chứng minh rằng một kỹ thuật hướng dẫn tốt hơn. Muốn kiểm định giả thuyết đó, cần dùng chung bộ câu hỏi, phạm vi năm, cách xử lý tài liệu mơ hồ và quy tắc chấp nhận một bản ghi (Cheng et al., 2025).",
          en: "Cheng and colleagues assessed 303 references from 15 generated articles on debriefing. About 60.4% were classified as accurate. Accuracy did not differ significantly across five tested conditions. Comparing this with another task cannot isolate prompting effects without common questions, years and matching criteria (Cheng et al., 2025).",
          zh: "另一项模拟后讨论研究核查15篇生成文章中的303条文献，60.4%被判准确，五种条件间差异未达显著。跨研究差别不能直接归因于提示技巧，需统一问题、年限和匹配标准 (Cheng et al., 2025)。"
        },
        {
          vi: "Một bài thử nội bộ nên bao gồm tài liệu cùng tên, bài có phiên bản trước công bố, văn bản của tổ chức và trường hợp không tồn tại câu trả lời trong kho. Nếu mọi ví dụ đều có DOI rõ ràng và nhan đề độc nhất, phép thử chủ yếu đánh giá khả năng chép lại chuỗi ký tự. Với các trường hợp chưa xác định, cho phép trả lời “chưa đủ bằng chứng” và chấm riêng khả năng từ chối có căn cứ. Một công cụ không đưa ra nguồn nào sẽ ít bịa nhưng cũng có thể không giúp nhóm giải quyết nhiệm vụ tìm tài liệu.",
          en: "Include ambiguous titles, preprints, organizational documents and questions unanswerable from the collection. Allow justified abstention and score it separately. A tool that supplies no references avoids fabrications while offering little retrieval value.",
          zh: "内部测试纳入同名文献、预印本、机构文件及库内无答案的问题。允许有理由的弃答并单独评分。始终不提供文献虽少虚构，却无助于检索。"
        }
      ],
      leadAnswer: {
        vi: "Tỷ lệ trích dẫn có vấn đề thay đổi theo nhiệm vụ, phiên bản mô hình, lĩnh vực và quy tắc xác minh. Thay vì xếp hạng công cụ bằng một con số lấy từ mỗi bài, hãy dựng bảng cho biết đầu vào, tiêu chí chấm và những gì người đánh giá thực sự đối chiếu.",
        en: "Error rates vary by task, model, field and verification rule. Compare inputs, criteria and actual checks before ranking tools by figures drawn from different studies.",
        zh: "错误率随任务、模型、领域和核查规则变化。跨研究排名之前，应比较输入、标准及实际核查项目。"
      }
    },
    {
      id: "study-3",
      heading: {
        vi: "Đơn vị kiểm tra là một mệnh đề",
        en: "Auditing one proposition at a time",
        zh: "逐个命题核查"
      },
      paragraphs: [
        {
          vi: "FActScore chia văn bản dài thành những phát biểu đơn lẻ rồi đánh giá tỷ lệ được một nguồn đáng tin hỗ trợ. Khi vận dụng ý tưởng này vào một bản thảo, hãy quy định trước thế nào là một phát biểu. Chẳng hạn, “trong các doanh nghiệp nhỏ, chi phí giảm mười phần trăm sau sáu tháng” cần giữ cùng nhau đối tượng, thời gian, hướng và độ lớn để không biến một con số không có bối cảnh thành bằng chứng. Ngược lại, vế tiếp theo “nhờ nhân viên làm việc hiệu quả hơn” là một giải thích cơ chế có thể tách ra để đánh giá riêng (Min et al., 2023).",
          en: "FActScore evaluates the proportion of atomic claims supported by a reliable source. Keep the population, interval and size attached to a ten-percent cost decrease in small firms after six months. Split off the proposed mechanism of staff efficiency for separate review (Min et al., 2023).",
          zh: "FActScore计算可靠来源支持的原子事实比例。小企业六个月后成本下降百分之十应保留群体、时点及幅度，而把员工效率提高这一机制另行核实 (Min et al., 2023)。"
        },
        {
          vi: "Khung AIS đặt câu hỏi liệu người đọc có thể quy một phát biểu cho nguồn độc lập đã cung cấp hay không. Trước khi so với nguồn, thử đọc riêng câu và xác định từ “họ”, “nhóm này”, “giai đoạn sau” chỉ điều gì. Nếu hai người kiểm tra hiểu khác nhau về đại từ, bất đồng có thể xuất hiện ngay cả khi họ đọc cùng một bảng. Viết lại câu với chủ thể và thời gian rõ ràng rồi mới đánh giá mức độ hỗ trợ. Không nên biến mọi bất đồng thành lỗi đọc tài liệu của người chấm (Rashkin et al., 2023).",
          en: "AIS asks whether a claim is attributable to an independent supplied source. Resolve pronouns and vague intervals first. If two auditors identify different groups in “they,” disagreement may reflect ambiguous wording rather than source interpretation (Rashkin et al., 2023).",
          zh: "AIS考察论断能否归于所提供的独立来源。先明确代词和时段。核查人对“他们”的指代理解不同，分歧可能来自句子歧义而非阅读能力 (Rashkin et al., 2023)。"
        },
        {
          vi: "Một kết quả kiểm tra hợp lý có thể là “hỗ trợ một phần”. Với câu về chi phí, bảng nguồn cho thấy mức giảm trung bình mười phần trăm ở các doanh nghiệp trả lời đủ hai đợt khảo sát. Bản thảo dùng từ “mọi doanh nghiệp nhỏ”. Có thể sửa bằng cách giữ nguyên đại lượng, bổ sung điều kiện tham gia cả hai đợt và bỏ từ “mọi”. Nếu tác giả muốn giữ phạm vi rộng, họ cần lập luận thêm về tính đại diện và khả năng những đơn vị ngừng trả lời có diễn biến khác. Chỉ thay nguồn khác có nhan đề tương tự chưa giải quyết được vấn đề này.",
          en: "A source might report a ten-percent mean decline among firms responding twice. Qualify the sample and remove “all small firms.” A wider claim needs evidence on representativeness and nonresponse, not a similarly titled replacement citation.",
          zh: "若来源仅报告两次均应答企业的平均下降幅度，应限定样本并删除“所有”。扩大范围需代表性与无应答分析，不能仅替换相似题名。"
        },
        {
          vi: "Trong nghiên cứu về công cụ tìm kiếm tạo sinh, Liu và cộng sự phân biệt mức độ bao phủ của trích dẫn với tỷ lệ trích dẫn thực sự phù hợp. Một đoạn văn có thể có nhiều nguồn đặt ở cuối nhưng một số nguồn không đóng góp bằng chứng cho câu đó. Ngược lại, tác giả có thể dẫn rất đúng cho hai nhận định và để năm nhận định còn lại hoàn toàn thiếu nguồn. Đánh giá hai khía cạnh riêng sẽ chỉ ra nên giảm các nguồn không liên quan hay bổ sung bằng chứng cho những câu đang bị bỏ trống (Liu et al., 2023).",
          en: "Liu and colleagues distinguish citation coverage from the precision of supplied citations. A long cluster can contain irrelevant links. Two perfect citations can coexist with five unsupported assertions. Assess each dimension before deciding whether to remove or add sources (Liu et al., 2023).",
          zh: "生成搜索研究区分引文覆盖与精确程度。成串来源可能含无关文献，两条准确引文也可能伴随五条无据论断。分开评价才能决定删减还是补充 (Liu et al., 2023)。"
        }
      ],
      leadAnswer: {
        vi: "Một câu có thể đồng thời nêu đối tượng, hướng tác động, độ lớn và giải thích nguyên nhân. Khi nguồn chỉ hỗ trợ một số thành phần, gắn một dấu xác nhận cho cả câu sẽ làm mất thông tin cần sửa. Hãy bắt đầu từ phần nhỏ nhất có thể được kiểm tra độc lập.",
        en: "A sentence may specify population, direction, size and cause. One approval mark conceals partial support. Start with the smallest proposition that can be verified independently.",
        zh: "一句话可能同时描述对象、方向、大小和原因。整体通过会掩盖部分支持，应从能独立核实的最小命题开始。"
      }
    },
    {
      id: "study-4",
      heading: {
        vi: "Truy được văn bản chưa chắc đã hiểu đúng văn bản",
        en: "Retrieval does not settle interpretation",
        zh: "检索成功仍需核对解读"
      },
      paragraphs: [
        {
          vi: "Nghiên cứu về truy xuất đoạn bằng biểu diễn đặc cho thấy có thể dùng bộ mã hóa câu hỏi và đoạn văn để tìm thông tin liên quan trong tác vụ hỏi đáp mở. Mối liên hệ về nội dung là một tín hiệu hữu ích để tìm ứng viên. Tuy vậy, câu “công cụ có làm giảm bỏ học không” có thể đưa tới cả đoạn “không quan sát thấy giảm bỏ học”. Người kiểm tra phải đọc từ phủ định, đối tượng so sánh và khoảng bất định. Thứ hạng cao trong danh sách kết quả không phải bằng chứng về hướng tác động (Karpukhin et al., 2020).",
          en: "Dense passage retrieval can encode questions and passages for open-domain QA. Relatedness identifies candidates, including a passage reporting no observed drop in dropout rates. Examine negation, comparator and uncertainty. Rank alone carries no effect direction (Karpukhin et al., 2020).",
          zh: "稠密检索可用问题与段落编码寻找候选。关于降低辍学率的提问可能命中“未观察到下降”。必须查否定、比较组和不确定性，排序不表示效应方向 (Karpukhin et al., 2020)。"
        },
        {
          vi: "Khung RAGAs phân tách những thuộc tính liên quan đến truy xuất, mức bám sát ngữ cảnh và chất lượng đầu ra. Bộ dữ liệu RAGTruth còn hỗ trợ xem xét sai lệch ở phạm vi từ ngữ. Với người biên tập, bài học là nên đánh dấu phần nhỏ đã thay đổi. Chỉ một chữ “đã” thay cho “có thể” cũng đủ đổi một khả năng thành sự kiện. Một số khác biệt đòi hỏi xem cả bảng, như khi bản tóm tắt giữ đúng giá trị 12 nhưng đổi từ tháng theo dõi thành số người bỏ cuộc. Không thể phát hiện lỗi cuối chỉ bằng cách đếm số lần xuất hiện của con số (Es et al., 2024; Niu et al., 2024).",
          en: "RAGAs separates retrieval, grounding and generation dimensions. RAGTruth supports word-level analysis. Mark the smallest change, such as possibility turned into actuality. A retained number can also change units from months to dropouts. Checking numeral occurrence alone misses this error (Es et al., 2024; Niu et al., 2024).",
          zh: "RAGAs区分检索、依据和生成维度，RAGTruth支持词级分析。应标出从可能到已经的改变。数字12也可能从月份误变成人数，仅查数字是否出现无法发现 (Es et al., 2024; Niu et al., 2024)。"
        },
        {
          vi: "Nghiên cứu về tóm tắt diễn giải của Maynez và cộng sự phân biệt tính trung thành với văn bản nguồn và tính đúng của thông tin. Một câu có thể đúng theo một tài liệu khác nhưng không được bài đang dẫn hỗ trợ. Lúc này, đừng vội xóa một nhận định có ích. Hãy tìm nguồn phù hợp thực sự chứa bằng chứng, đọc lại điều kiện và dẫn nguồn đó. Nếu chỉ có nhận định hợp lý theo kiến thức chung nhưng chưa có căn cứ cho trường hợp cụ thể, chuyển thành giả thuyết hoặc câu hỏi cho phần thảo luận (Maynez et al., 2020).",
          en: "Maynez and colleagues distinguish source faithfulness from factuality. A claim can be true elsewhere yet unsupported by its cited paper. Locate the actual source and check its conditions. Otherwise mark the statement as a hypothesis or discussion question (Maynez et al., 2020).",
          zh: "摘要研究区分忠于原文与事实正确。论断可能在别处成立，却不受所引论文支持。应寻找真正依据并核对条件，否则改为假设或讨论问题 (Maynez et al., 2020)。"
        },
        {
          vi: "Khi nguồn quá dài, thử yêu cầu người kiểm tra mở đúng vị trí bằng liên kết, sau đó đọc thêm đoạn trước và đoạn sau. Các thử nghiệm về ngữ cảnh dài cho thấy vị trí thông tin có thể ảnh hưởng đến khả năng khai thác của mô hình. Một câu nêu kết quả ở đầu mục thường được giải thích thêm trong phần phân tích độ nhạy nằm xa hơn. Hãy tìm những từ báo hiệu ngoại lệ, điều kiện loại trừ hoặc khác biệt giữa phân tích chính và phân tích bổ sung trước khi rút gọn kết luận thành một dòng (Liu et al., 2024).",
          en: "Long-context performance can vary by evidence position. Inspect the linked location and its surroundings, then search for remote sensitivity analyses and exceptions before condensing a finding into one line (Liu et al., 2024).",
          zh: "长文本中证据位置可能影响提取。检查定位段落及上下文，再查较远的敏感性分析与例外，最后压缩结论 (Liu et al., 2024)。"
        }
      ],
      leadAnswer: {
        vi: "Khi một trợ lý trả lời bằng các đoạn đã tìm được, hãy kiểm tra đường đi qua ba bước. Tài liệu cần thiết có mặt trong kho không, đoạn phù hợp có được chọn không, và câu trả lời có giữ căn cứ cùng giới hạn của đoạn đó không? Mỗi bước có một dấu hiệu lỗi khác nhau.",
        en: "Check collection coverage, passage retrieval and preservation of evidence in the answer. Different failures require different repairs.",
        zh: "依次核对资料库覆盖、片段选择和回答是否保留证据条件。不同错误需要不同修复。"
      }
    },
    {
      id: "study-5",
      heading: {
        vi: "Dựng lại đường dẫn từ bản thảo đến bản gốc",
        en: "Reconstructing the path to a source",
        zh: "还原原始出处"
      },
      paragraphs: [
        {
          vi: "Chọn một câu có ảnh hưởng lớn đến kết luận và đánh số, chẳng hạn M12. Tạo một hàng cho mỗi nguồn gắn với câu này. Trong hàng, ghi chuỗi tìm kiếm đã dùng, nơi tìm thấy bản ghi, thời điểm truy cập, tiêu đề đúng như trên trang xuất bản và mã định danh. Khi phải dùng bản lưu của tác giả, ghi thêm trạng thái của văn bản đó. Cách ghi này mượn nguyên tắc minh bạch tìm kiếm từ PRISMA-S, nhưng hồ sơ kiểm tra một câu văn có mục đích hẹp hơn báo cáo chiến lược tìm tài liệu cho toàn bộ tổng quan (Rethlefsen et al., 2021).",
          en: "Assign a consequential claim an ID such as M12. Record each associated source, query, database, date, exact title, identifier and manuscript status. This adapts search transparency from PRISMA-S to a narrower claim audit, without claiming a systematic search (Rethlefsen et al., 2021).",
          zh: "给关键论断分配编号如M12。逐个记录检索式、平台、日期、题名、标识符和版本状态。此处借鉴PRISMA-S的透明原则，不代表进行了系统检索 (Rethlefsen et al., 2021)。"
        },
        {
          vi: "Nếu tìm nguyên nhan đề không ra, kiểm tra các khả năng có thể sửa được trước. Một dấu gạch nối thay đổi, tên hội nghị viết tắt, tác giả đổi họ hoặc thời điểm xuất bản trực tuyến và bản in khác nhau đều có thể làm phép so sánh ký tự thất bại. Thử lại với hai cụm từ đặc trưng và họ tác giả đầu, sau đó tìm theo số tập và trang. Nghiên cứu về phối hợp cơ sở dữ liệu của Bramer và cộng sự cho thấy ngay trong các tổng quan đã công bố, có những tài liệu chỉ tìm thấy ở một cơ sở trong số các nguồn được xét. Không thấy ở một nơi chưa đủ căn cứ kết luận không tồn tại (Bramer et al., 2017).",
          en: "When a title search fails, try title fragments, surname, volume and page. Hyphenation, abbreviated venues or print dates can differ. Bramer and colleagues found some included records in only one searched database. A single failed lookup is inconclusive (Bramer et al., 2017).",
          zh: "完整题名无结果时，尝试关键词、姓氏、卷页。连字符、会议简称及出版时间可能不同。数据库组合研究发现部分纳入记录仅见于一个库，单次失败不能判定不存在 (Bramer et al., 2017)。"
        },
        {
          vi: "Trở lại bản ghi gán nhầm ở đầu bài. DOI 10.1002/mar.22029 dẫn tới nghiên cứu về hoạt động từ thiện. Một người đang kiểm tra bằng chứng về mô phỏng người tiêu dùng phải loại bỏ liên kết này khỏi cặp luận điểm và nguồn, dù mã có thể phân giải bình thường. Sau khi tìm được bài phù hợp của Sarstedt và cộng sự, cần thay cả danh sách tác giả, nhan đề, tập, số và trang. Bước cuối cùng là đọc lại nội dung. Bài tổng hợp bàn về các lĩnh vực có kết quả khác nhau nên không thể dùng để chứng minh một hiệu quả đồng nhất (Sarstedt et al., 2024).",
          en: "The DOI 10.1002/mar.22029 resolves to a philanthropy study. Remove it from a consumer simulation claim, replace the complete record with the relevant Sarstedt paper and reassess the text. The review describes cross-domain variation, not uniform effects (Sarstedt et al., 2024).",
          zh: "原标识符10.1002/mar.22029指向慈善研究。应替换整条作者、题名、卷期页并重新阅读正确的消费者模拟综述。跨领域差异不能支持一致效果 (Sarstedt et al., 2024)。"
        },
        {
          vi: "Khi hai bản cùng tên có số mẫu khác nhau, không tự chọn bản có mẫu lớn hơn. Xem lịch sử sửa đổi và lời giải thích về các tiêu chí loại. Với bộ dữ liệu được phát hành theo phiên bản, Zenodo cho phép xác định một lần phát hành cụ thể. Hãy ghi cả phiên bản mã đã phân tích tệp đó. Nếu tác giả báo cáo một bảng ở bản trước công bố còn bài chính thức đã rút bảng đó, phải giải thích cho độc giả biết đang nói tới bản nào và vì sao dùng thông tin không còn ở bản sau (Zenodo, n.d.).",
          en: "Do not automatically prefer the larger sample when versions disagree. Examine exclusions and revision history. Cite a specific dataset release where supported, as on Zenodo, with its analysis code. Identify any preprint-only table and explain why it remains relevant (Zenodo, n.d.).",
          zh: "不同版本样本量不同时，不应自动选大样本。检查排除标准和修改史，在Zenodo等平台引用具体数据版本并注明代码。若表格只见于预印本，要解释原因 (Zenodo, n.d.)。"
        }
      ],
      leadAnswer: {
        vi: "Cần lưu một dấu vết mà người khác có thể kiểm tra lại sau khi nhóm đã chuyển sang công việc khác. Với một nguồn thay đổi theo thời gian, chỉ lưu đường dẫn tới trang chủ sẽ không cho biết phiên bản nào đã được dùng để ra quyết định.",
        en: "Leave an audit trail that can be checked later. A homepage alone cannot identify which version informed a decision.",
        zh: "应保存日后可核对的路径。仅保留主页无法确认作决定时使用的版本。"
      }
    },
    {
      id: "study-6",
      heading: {
        vi: "Khi nguồn thay đổi sau ngày kiểm tra",
        en: "When evidence changes after verification",
        zh: "核验后来源发生变化"
      },
      paragraphs: [
        {
          vi: "Khi nhà xuất bản tham gia Crossmark, thông tin cập nhật có thể liên kết bài với thông báo sửa hoặc rút. Hướng dẫn kiểm soát phiên bản của ICMJE cũng đề cập mối liên hệ giữa thông báo và bài ban đầu. Kiểm tra cả trang xuất bản và văn bản thông báo. Nếu một nhà xuất bản không có nút kiểm tra trạng thái hoặc bản ghi chưa hiện quan hệ cập nhật, không nên ghi “không có đính chính” mà thiếu ngày và phạm vi tra cứu. Cách ghi chính xác hơn là “chưa thấy thông báo trên trang đã kiểm tra vào ngày ghi trong phiếu” (Crossref, n.d.; International Committee of Medical Journal Editors, n.d.).",
          en: "Crossmark can link updates to participating publications. ICMJE also addresses linked corrections. Inspect both landing page and notice. Where status information is absent, state which pages were checked and when, rather than asserting there is no correction (Crossref, n.d.; International Committee of Medical Journal Editors, n.d.).",
          zh: "参与Crossmark的出版物可关联更新，医学期刊指南也讨论更正关联。核对页面和通知。若无状态信息，应写明查阅页面和日期，不能直接断言没有更正 (Crossref, n.d.; International Committee of Medical Journal Editors, n.d.)。"
        },
        {
          vi: "Một bài xã luận về ảnh hưởng của đính chính tới bài đã dẫn nguồn nêu tình huống cần tính lại phân tích gộp nếu lỗi làm thay đổi kết quả. Hãy dựng ví dụ với hai nghiên cứu có trọng số bằng nhau, lần lượt báo cáo chênh lệch 2 và 6 điểm. Trung bình đơn giản là 4. Nếu giá trị thứ hai thật ra là âm 6, trung bình chuyển thành âm 2. Đây chỉ là phép tính minh họa cho cơ chế lan truyền lỗi. Khi trọng số phụ thuộc sai số chuẩn và sai số chuẩn cũng thay đổi, cần cập nhật trọng số cùng mô hình thay vì chỉ thay một ô và lấy lại trung bình (Lubowitz et al., 2021).",
          en: "A correction may require recomputing a synthesis. With equal weights, 2 and 6 average 4. Correcting 6 to negative 6 changes the mean to negative 2. This illustrates propagation only. If standard errors change, update the weights and model too (Lubowitz et al., 2021).",
          zh: "更正可能要求重算综合结果。等权下2和6均值为4，若6应为负6，则均值为负2。此例仅展示错误传递，标准误变化时还需更新权重与模型 (Lubowitz et al., 2021)。"
        },
        {
          vi: "Hướng dẫn của COPE giúp phân biệt việc thông báo một công trình không còn đáng tin với việc sửa một chi tiết. Khi một nguồn bị rút, hãy mở thông báo để xem lý do. Nếu công trình là đối tượng phân tích về lịch sử sai sót, việc nhắc đến có thể cần thiết và phải gắn trạng thái rõ ràng. Nếu bản thảo đang dùng kết quả đó làm bằng chứng cho một phương pháp, cần xem lại kết luận khi loại nguồn. Ghi cả thay đổi lẫn trường hợp kết luận vẫn giữ nguyên và lý do (Committee on Publication Ethics, 2025).",
          en: "COPE guidance distinguishes serious reliability issues from limited corrections. Read the retraction notice. A history of errors may need to discuss a clearly marked retracted paper. A method claim relying on its results needs reassessment without it. Document changed and unchanged conclusions (Committee on Publication Ethics, 2025).",
          zh: "查阅撤稿原因。研究错误史可在明确标注状态后讨论撤稿文献，依靠其结果的方法论断则须排除该来源后重新评估，并记录结论变化与理由 (Committee on Publication Ethics, 2025)。"
        },
        {
          vi: "Kết thúc kiểm tra bằng một lượt đọc không nhìn danh mục. Gạch dưới mọi con số, phát biểu về nhân quả và từ ngữ biểu thị mức độ chắc chắn. Đối chiếu từng dấu với hàng đã ghi trong phiếu. Sau đó làm ngược lại từ danh mục về thân bài, loại mục không còn được dùng sau biên tập. Khi bàn giao, ghi rõ còn bao nhiêu câu chỉ được kiểm tra qua tóm tắt, bao nhiêu điểm đang chờ bản toàn văn và những câu nào đã bỏ vì chưa đủ bằng chứng. Nhờ vậy, người tiếp nhận có thể bắt đầu từ phần rủi ro còn lại.",
          en: "Read the text without its bibliography. Mark numbers, causal language and certainty terms, then reconcile each with the audit. Reverse the check and remove unused entries. Hand over counts of abstract-only claims, pending full texts and removed statements.",
          zh: "先不看书目，标出数字、因果及确定性表述并逐项核对。再反向删除未使用条目，交接时记录仅查摘要、待查全文和已删除论断的数量。"
        }
      ],
      leadAnswer: {
        vi: "Một đính chính xuất hiện trong thời gian bài đang bình duyệt có thể ảnh hưởng đến cả bảng bằng chứng, phần tóm tắt và kết luận. Hãy dùng mã nguồn tài liệu để tìm tất cả nơi đã sử dụng, sau đó phân loại ảnh hưởng theo từng nhận định thay vì sửa một dòng trong danh mục rồi dừng.",
        en: "A correction during review may affect tables, abstract and conclusions. Use the reference ID to find every affected assertion and classify impacts separately.",
        zh: "审稿期间的更正可能影响表格、摘要和结论。按文献编号查找所有使用位置，分别判断影响。"
      }
    },
    {
      id: "study-7",
      heading: {
        vi: "Một phép thử cho nhóm biên tập",
        en: "An editorial calibration exercise",
        zh: "编辑校准练习"
      },
      paragraphs: [
        {
          vi: "Nếu một người viết “tỷ lệ nghỉ việc giảm ở doanh nghiệp áp dụng chương trình” còn người kia viết “chương trình làm giảm nghỉ việc”, hãy tìm chi tiết thiết kế có thể phân biệt hai cách đọc. Có phân bổ ngẫu nhiên hay không? Nhóm so sánh được chọn như thế nào? Cùng thời điểm có thay đổi chế độ lương không? Một bảng chỉ nêu tỷ lệ trước và sau thường chưa trả lời được các câu hỏi đó. Khi chưa có căn cứ nhận dạng tác động, có thể giữ phát biểu mô tả và đưa giải thích nhân quả vào phần giả thuyết cần kiểm tra tiếp.",
          en: "“Turnover fell at adopting firms” differs from “the program lowered turnover.” Inspect assignment, comparator selection and simultaneous pay changes. A before–after table alone rarely settles these issues. Preserve description and treat causation as a hypothesis where identification is insufficient.",
          zh: "实施企业离职率下降与项目导致下降不同。核查分配方式、比较组及同期薪酬变化。单纯前后表通常不足，识别不足时保留描述并将因果视为待检假设。"
        },
        {
          vi: "Ghi bất đồng theo lý do thay vì chỉ lưu hai nhãn khác nhau. Có thể một người chưa tìm thấy phụ lục, một người đã xem bản sửa, hoặc cả hai có quan điểm khác nhau về cách diễn đạt mức độ chắc chắn. Danh sách nguyên nhân đó cho biết nên cải thiện quyền tiếp cận tài liệu, quản lý phiên bản hay tiêu chí biên tập. Đây cũng là cách dùng kết quả kiểm tra để giảm sai sót trong lần viết kế tiếp.",
          en: "Classify disagreements by cause. Missing supplements, different versions and different certainty standards call for different interventions. Use those causes to revise the next audit.",
          zh: "按原因记录分歧。缺少附录、版本不同、确定性标准有别需要不同处理，下一轮核查据此调整。"
        }
      ],
      leadAnswer: {
        vi: "Hãy để hai người đọc cùng một đoạn tài liệu mà chưa xem đánh giá của nhau. Yêu cầu mỗi người viết ra một câu mạnh nhất có thể bảo vệ từ đoạn đó. So sánh chủ thể, thời gian, đối tượng đối chiếu và động từ trong hai câu trước khi xem ai chấm đạt hay không đạt.",
        en: "Have two readers independently write the strongest defensible statement from one passage. Compare subjects, dates, comparators and verbs before looking at their ratings.",
        zh: "请两人独立写出同一段证据所能支持的最强论断，先比较主体、时间、比较对象与动词，再看评分。"
      }
    }
  ],
  words: 3650
};

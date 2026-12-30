export default {
  abstract: {
    vi: "Hệ thống tạo sinh có truy xuất có thể đưa người đọc đến một đoạn hữu ích trong vài giây, nhưng một tổng quan hệ thống còn phải giải thích tập nghiên cứu hình thành thế nào. Chuyên khảo tách quá trình này thành tìm kiếm, tuyển chọn, liên kết báo cáo, trích xuất và tổng hợp. Bài viết đối chiếu hướng dẫn báo cáo với nghiên cứu về truy xuất đoạn văn, học chủ động và đánh giá câu trả lời, từ đó xác định đơn vị kiểm tra thích hợp cho từng bước. Tình huống mô phỏng về làm việc từ xa minh họa vì sao một hệ thống tìm đúng nhiều đoạn vẫn có thể đánh giá sai sự bền vững của tác động. Bài viết trình bày cách xây dựng bộ thử có đối chứng, phân tích lỗi bỏ sót, đo khối lượng đọc và lưu thông tin cho lần cập nhật. Những phép thử này có ý nghĩa trong phạm vi kho đã đánh giá, chưa đủ để khẳng định bao phủ toàn bộ tài liệu liên quan.",
    en: "Retrieval can quickly locate useful passages, but systematic reviewers must explain how the study set was assembled. This article separates discovery, selection, report linkage, extraction and synthesis. It compares reporting guidance with passage retrieval, active learning and answer evaluation research. A remote-work case illustrates how relevant passages can still misrepresent persistence of effects. It develops controlled tests, omission analysis, workload measures and an update log. Performance within a collection does not establish comprehensive coverage of the literature.",
    zh: "检索可以快速找到有用片段，但系统综述还需说明研究集合如何形成。本文区分发现、筛选、报告关联、提取与综合，对照报告指南、片段检索、主动学习和答案评价研究。远程办公案例说明，检索出相关片段仍可能误判效应持续性。文中设计对照测试、遗漏分析、工作量指标和更新记录，库内表现不代表全部文献覆盖。"
  },
  sections: [
    {
      id: "study-1",
      heading: {
        vi: "Trước khi lập chỉ mục, xác định điều gì phải tìm thấy",
        en: "Defining targets before indexing",
        zh: "建索引前界定目标"
      },
      paragraphs: [
        {
          vi: "Trong ví dụ làm việc từ xa, nhóm muốn biết việc được chọn nơi làm việc có ảnh hưởng đến quyết định rời tổ chức trong vòng một năm hay không. Một khảo sát về ý định nghỉ việc có thể hữu ích để giải thích cơ chế nhưng chưa đo sự kiện rời tổ chức. Một thử nghiệm cho phép chọn hai ngày ở nhà khác một đợt đóng cửa văn phòng bắt buộc. Nếu đưa tất cả vào cùng một câu hỏi rồi yêu cầu công cụ “tóm tắt tác động”, người đọc không còn biết mỗi kết quả đang nói về một thay đổi tự nguyện hay một điều kiện bất đắc dĩ.",
          en: "For remote work, distinguish the choice of workplace from mandatory closure and actual departure within a year from turnover intentions. A survey can inform mechanisms without measuring resignation. Pooling these in one prompt obscures the intervention and outcome.",
          zh: "远程办公研究应区分自主选择和强制关闭办公室，区分一年内实际离职与离职意愿。问卷可解释机制却未测实际离职。合并提问会模糊干预和结局。"
        },
        {
          vi: "PRISMA-P là điểm tham chiếu để lập một đề cương có thể được người khác đọc và đánh giá. Với công cụ tìm đoạn, nên bổ sung một phụ lục mô tả bước nào dùng hệ thống, những trường nào vẫn phải đọc bằng mắt và nhóm sẽ xử lý báo cáo không lập chỉ mục được ra sao. Viết trước điều kiện thay đổi quy trình. Chẳng hạn, nếu tài liệu quét ảnh thiếu dữ liệu trong bảng, nhóm sẽ đọc thủ công toàn bộ bảng của nhóm tệp đó. Ghi lý do và ngày thực hiện mỗi thay đổi để tách quyết định ban đầu khỏi phản ứng sau khi nhìn kết quả (Moher et al., 2015).",
          en: "Use PRISMA-P to structure the protocol. Add where retrieval operates, which fields require inspection and how unindexable reports are handled. Prespecify manual reading of tables in failed scans. Date amendments to distinguish planned decisions from responses to results (Moher et al., 2015).",
          zh: "参照PRISMA-P编写方案，补充检索环节、人工核对字段与无法建索引报告的处理。预设扫描表格提取失败时人工阅读，标记修订日期以区分事前和事后决定 (Moher et al., 2015)。"
        },
        {
          vi: "Một bản đề cương còn cần chỉ rõ điều gì được tính là một phát hiện độc lập. Một doanh nghiệp có thể phát hành báo cáo thử nghiệm sau ba tháng, một bài báo sau một năm và một bản phân tích bổ sung riêng cho người chăm con nhỏ. Ba báo cáo cho ba câu hỏi khác nhau nhưng không cung cấp ba lần lặp độc lập của cùng một thử nghiệm. Tạo mã nghiên cứu trước, sau đó nối từng báo cáo và mỗi mốc đo vào mã. Khi chưa chắc hai báo cáo có chung mẫu, giữ cờ chờ xác minh thay vì gộp bằng tên tác giả đầu.",
          en: "One employer may issue a three-month report, a one-year paper and a caregiver subgroup analysis. Link reports and time points to one study ID. Where overlap remains uncertain, flag it instead of merging on first author alone.",
          zh: "同一企业可能发布三月报告、一年论文与照护者亚组分析。应关联到同一研究编号和不同时间点。样本重叠不明时标记待查，不能仅凭第一作者合并。"
        }
      ],
      leadAnswer: {
        vi: "Hãy viết câu hỏi tổng quan thành một tập quyết định về người tham gia, điều kiện so sánh, kết quả và thời gian. Nếu hai người đọc chưa thống nhất một nghiên cứu giả định có đủ điều kiện hay không, việc điều chỉnh bộ truy xuất theo đánh giá của họ sẽ thiếu một đích rõ ràng.",
        en: "Translate the review question into population, comparator, outcome and timing decisions. Resolve hypothetical eligibility disputes before tuning retrieval to reviewer labels.",
        zh: "将综述问题转为人群、对照、结局与时间决策。先解决假设案例的纳入分歧，再按标注调整检索。"
      }
    },
    {
      id: "study-2",
      heading: {
        vi: "Đo những gì đã mất trước khi AI đọc",
        en: "Measuring omissions upstream of AI",
        zh: "模型阅读前的遗漏"
      },
      paragraphs: [
        {
          vi: "Trong nghiên cứu tiến cứu về phối hợp các cơ sở dữ liệu, Bramer và cộng sự xem xét 58 tổng quan đã công bố. Có 291 tài liệu được đưa vào chỉ được tìm thấy ở một trong các cơ sở được khảo sát. Kết quả này cho thấy các nguồn có thể bổ sung cho nhau trong mẫu đó. Không nên chuyển thẳng danh sách cơ sở phù hợp với nghiên cứu y sinh thành yêu cầu cho một tổng quan quản trị nhân lực. Với ví dụ làm việc từ xa, hãy giải thích nơi có khả năng lập chỉ mục tạp chí tổ chức, tài liệu kinh tế lao động và báo cáo của cơ quan sử dụng lao động (Bramer et al., 2017).",
          en: "Across 58 published reviews Bramer and colleagues identified 291 included records retrieved in only one searched database. Complementarity in that sample does not dictate a human-resources search. Justify sources for organization studies, labor economics and employer reports (Bramer et al., 2017).",
          zh: "对58篇综述的研究发现291条纳入文献只在一个库检出。这说明来源可互补，却不能直接规定人力资源研究用库。应分别解释组织研究、劳动经济与雇主报告的来源 (Bramer et al., 2017)。"
        },
        {
          vi: "Hướng dẫn PRESS cung cấp cách tổ chức phản biện chiến lược tìm điện tử. Một đồng nghiệp có thể kiểm tra xem mỗi khái niệm đã có từ đồng nghĩa, toán tử và biến thể chính tả thích hợp chưa. Với chủ đề trên, hãy thử những bài dùng thuật ngữ cũ về làm việc qua mạng, bài mô tả chế độ kết hợp và báo cáo chỉ nói đến quyền tự chọn lịch làm. Nếu một bài mốc bị bỏ sót, xác định nguyên nhân thuộc từ ngữ, trường tìm kiếm hay giới hạn thời gian trước khi nhờ mô hình mở rộng thêm hàng chục từ khóa (McGowan et al., 2016).",
          en: "PRESS supports structured peer review of search strategies. Test historical terms for telecommuting, hybrid schedules and work autonomy. When a known study is missed, inspect vocabulary, fields and date limits before generating more keywords (McGowan et al., 2016).",
          zh: "PRESS支持结构化同行检查。测试远程通勤旧称、混合工作和自主安排。漏掉已知研究时先查用词、字段和年份限制，再决定是否扩展关键词 (McGowan et al., 2016)。"
        },
        {
          vi: "Trong một đánh giá hồi cứu trên mười tổng quan đã hoàn thành, Swab so sánh các chiến lược rộng và hẹp với công cụ sàng lọc học chủ động. Mức chênh về thời gian để đạt độ bao phủ mục tiêu thay đổi tùy loại tổng quan. Mẫu thuận tiện và cách thay đổi một chiến lược trong mỗi tổng quan giới hạn suy rộng. Nhóm nghiên cứu có thể tự đo bằng cách giữ nguyên các quyết định đủ điều kiện đã được kiểm tra, chạy hai phương án tìm trên cùng một ngày và so sánh danh sách bài mất đi khi thêm giới hạn (Swab, 2026).",
          en: "Swab retrospectively compared broad and narrow searches with active learning in a convenience sample of ten reviews. Workload differences varied by review type. Locally, compare same-day strategies against fixed verified eligibility decisions and inspect losses from restrictions (Swab, 2026).",
          zh: "一项对十篇既有综述的便利样本研究比较宽窄检索配合主动学习，时间差随综述类型变化。可在同日固定纳入判断，比较添加限制后丢失的研究 (Swab, 2026)。"
        },
        {
          vi: "Một phép đối chiếu đơn giản là lập sổ số lượng theo từng nguồn. Nếu hệ thống tìm được 840 bản ghi, tệp xuất có 820 dòng và sau nhập phần mềm chỉ hiện 805 bản, cần giải thích cả hai khoảng chênh. Chẳng hạn, hai mươi bản bị bỏ do chỉ xuất trang đầu của một tập kết quả, còn mười lăm bản thiếu trường bắt buộc. Nếu ghi chung là loại trùng, số lượng có thể khép kín trên sơ đồ nhưng những tài liệu chưa từng được xét sẽ biến mất khỏi hồ sơ. Hãy giữ danh sách các mã thất bại và xử lý trước khi khử trùng lặp.",
          en: "Reconcile 840 search hits, 820 exported rows and 805 imported records. Pagination might lose twenty, while fifteen lack mandatory fields. Calling all losses duplicates balances the diagram while hiding unreviewed records. Preserve failed IDs before deduplication.",
          zh: "840条命中、820条导出、805条导入需要解释两次差异。分页可能丢20条，字段缺失再丢15条。统一记为重复会掩盖未审记录，应先保留失败编号。"
        }
      ],
      leadAnswer: {
        vi: "Không một phương pháp xếp hạng trong kho nào có thể tìm được một bài chưa được đưa vào kho. Vì vậy phải kiểm tra riêng sự lựa chọn nguồn tìm kiếm, cách dịch câu hỏi thành truy vấn và những bước làm mất bản ghi giữa lúc xuất tệp và lúc nhập dữ liệu.",
        en: "Within-collection ranking cannot recover an absent paper. Audit source selection, query translation and records lost during export or import separately.",
        zh: "库内排序无法找回未入库文献。需分别检查来源选择、问题转检索式及导入导出损失。"
      }
    },
    {
      id: "study-3",
      heading: {
        vi: "Một đoạn tìm thấy có đủ để trích số liệu không?",
        en: "When is a retrieved passage sufficient?",
        zh: "检索片段足以提取数据吗？"
      },
      paragraphs: [
        {
          vi: "Phương pháp truy xuất đặc có thể học biểu diễn riêng cho câu hỏi và đoạn tài liệu. Karpukhin và cộng sự báo cáo kết quả thuận lợi trên các bộ hỏi đáp mở so với một hệ thống tìm kiếm dựa trên từ khóa. Đối với tổng quan, thay vì mặc định chọn một cách, hãy thử hai loại câu hỏi. Một loại cần khớp tên chương trình, ký hiệu thang đo hoặc số đăng ký chính xác. Loại còn lại cần tìm cùng một ý được diễn đạt khác nhau. Ghi lại những tài liệu chỉ một trong hai hệ thống tìm thấy rồi đọc để biết cách kết hợp có đáng chi phí hay không (Karpukhin et al., 2020).",
          en: "Dense passage retrieval learns representations of questions and passages. Karpukhin and colleagues reported gains over lexical retrieval on open QA. In a review, separately test exact registration IDs or scale names and paraphrased concepts. Inspect unique hits to assess whether combining methods is worthwhile (Karpukhin et al., 2020).",
          zh: "稠密检索分别表示问题和段落，开放问答研究显示其相对词项检索的优势。综述应分别测试注册号、量表名等精确匹配与概念改写，检查独有命中再判断是否组合 (Karpukhin et al., 2020)。"
        },
        {
          vi: "Cách chia tài liệu cũng là một quyết định phương pháp. Giả sử một bảng trải qua hai trang. Trang đầu ghi tên nhóm, trang sau ghi số người bỏ việc và một chú thích loại người nghỉ hưu. Nếu phần mềm chia theo số ký tự, đoạn được tìm có thể chỉ còn con số. Một giải pháp là lưu mỗi bảng cùng tiêu đề, đơn vị, nhãn hàng, cột và ghi chú liên quan, đồng thời giữ mã trang để người kiểm tra mở lại. Nếu phải tách bảng lớn, lặp lại thông tin đầu cột trong mỗi phần và ghi rõ dòng nào đã xuất hiện ở phần liền trước.",
          en: "A table split across pages can lose group headings or a retirement exclusion in a footnote. Preserve title, units, row labels, column headers, notes and page IDs. When splitting is unavoidable, repeat headers and record overlapping rows.",
          zh: "跨页表可能丢失组名或排除退休人员的脚注。保留标题、单位、行列标签、注释和页码。大表必须切分时重复表头并注明重叠行。"
        },
        {
          vi: "RAGAs phân biệt độ liên quan của ngữ cảnh với khả năng câu trả lời sử dụng đúng ngữ cảnh đó. Có thể vận dụng bằng hai cột đánh giá. Cột thứ nhất ghi câu trả lời có thể được tạo ra đầy đủ từ các đoạn đã chọn hay chưa. Cột thứ hai ghi câu thực sự được tạo có khớp với các đoạn đó không. Khi cột đầu đạt mà cột sau trượt, việc tăng số đoạn truy xuất có thể không giúp ích. Hãy xem lại cách yêu cầu mô hình tách nhóm, giữ nguyên đơn vị và trả về trạng thái thiếu dữ liệu (Es et al., 2024).",
          en: "RAGAs distinguishes context relevance and faithful use. Score separately whether retrieved passages suffice and whether the answer uses them correctly. If only the latter fails, more retrieval may not help. Inspect instructions for group separation, units and missing values (Es et al., 2024).",
          zh: "RAGAs区分语境相关性和忠实使用。分别评估片段是否足够、答案是否正确使用。若仅后者失败，增加片段未必有效，应检查分组、单位和缺失规则 (Es et al., 2024)。"
        },
        {
          vi: "RAGTruth cho phép nghiên cứu việc một phần câu có thể trái với ngữ cảnh dù phần còn lại đúng. Trong tình huống đang xét, hệ thống có thể chép đúng số 12 nhưng gán cho nhóm làm việc tại nhà thay vì nhóm đối chứng. Buộc đầu ra kèm mã nhóm và nguyên văn nhãn hàng ở cột kế bên giúp người đọc nhận ra sự đảo nhóm. Nếu hai bản báo cáo dùng tên nhóm khác nhau, hãy giữ nguyên hai nhãn gốc và thêm một cột chuẩn hóa có quy tắc đối chiếu. Không nên thay mất nhãn gốc ngay từ lần trích đầu (Niu et al., 2024).",
          en: "RAGTruth supports localized error analysis. A correct count of 12 can be assigned to the wrong arm. Keep original row labels and arm IDs beside values. If reports use different terms, add a separate normalized field instead of overwriting the labels (Niu et al., 2024).",
          zh: "RAGTruth支持定位局部错误。数字12可能正确却分错组。保留原始行名与组编号。报告用语不一致时另设标准化字段，不覆盖原标签 (Niu et al., 2024)。"
        }
      ],
      leadAnswer: {
        vi: "Chất lượng truy xuất phải được đánh giá trên đơn vị mà người nghiên cứu cần sử dụng. Nếu mục tiêu là lấy đúng tỷ lệ nghỉ việc sau một năm theo nhóm làm việc, một đoạn chỉ nêu kết quả chung của công ty chưa đủ cho dù nó đứng đầu danh sách và chứa mọi từ khóa.",
        en: "Judge retrieval against the required unit. A top-ranked paragraph about company-wide turnover is insufficient for one-year turnover by work arrangement even if it matches every keyword.",
        zh: "应按所需信息单位评价检索。即使关键词齐全且排名第一，公司总体离职率也不能替代按工作方式分组的一年离职率。"
      }
    },
    {
      id: "study-4",
      heading: {
        vi: "Sàng lọc theo thứ tự ưu tiên và cái giá của dừng sớm",
        en: "Prioritization and the price of early stopping",
        zh: "优先排序与提前停止的代价"
      },
      paragraphs: [
        {
          vi: "Bài báo giới thiệu Rayyan mô tả một môi trường hỗ trợ nhóm rà soát làm việc với kết quả tìm kiếm. Nghiên cứu về ASReview lại nhấn mạnh thứ tự ưu tiên thích nghi từ các quyết định trước. Khi kết hợp các chức năng, hãy ghi ai nhìn thấy nhãn dự đoán và khi nào. Một người được báo trước “ít liên quan” có thể đọc theo cách khác với người chưa được xem gợi ý. Muốn đánh giá riêng ảnh hưởng của việc hiện nhãn, hãy dành một phần hồ sơ để đọc độc lập trước khi mở gợi ý, sau đó phân tích cả trường hợp AI làm thay đổi quyết định đúng và sai (Ouzzani et al., 2016; van de Schoot et al., 2021).",
          en: "Rayyan supports collaborative screening while ASReview emphasizes adaptive priority. Record who saw predictions and when. Compare decisions made before revealing suggestions and after, tracking changes toward and away from the adjudicated answer (Ouzzani et al., 2016; van de Schoot et al., 2021).",
          zh: "Rayyan支持协作筛选，ASReview强调自适应优先级。记录预测标签向谁、何时展示。先独立判断再显示建议，对照裁决结果检查改善和恶化 (Ouzzani et al., 2016; van de Schoot et al., 2021)。"
        },
        {
          vi: "Khraisha và cộng sự cho thấy đánh giá GPT-4 trong sàng lọc và trích xuất chịu ảnh hưởng của sự mất cân bằng giữa hồ sơ đủ và không đủ điều kiện, cùng mức trùng hợp do ngẫu nhiên. Trong kho có 980 bài không phù hợp và 20 bài cần giữ, một bộ phân loại luôn loại đạt độ chính xác chung 98% nhưng độ nhạy bằng không. Ví dụ giả lập này giải thích vì sao cần báo cáo từng ô của bảng phân loại. Hãy ghi riêng cả hồ sơ thiếu tóm tắt vì đây có thể là nơi công cụ thường xuyên phải từ chối đưa ra quyết định (Khraisha et al., 2024).",
          en: "Khraisha and colleagues highlight class imbalance and chance agreement in evaluating GPT-4. With 980 irrelevant and 20 eligible records, rejecting all yields 98% accuracy and zero sensitivity. Report every cell and flag records lacking abstracts separately (Khraisha et al., 2024).",
          zh: "研究指出类别不平衡与偶然一致影响评价。980条无关、20条合格时，全部排除准确率98%而敏感度为零。报告完整交叉表并单列缺摘要记录 (Khraisha et al., 2024)。"
        },
        {
          vi: "Giả sử nhóm đã đọc 700 trong 1.000 hồ sơ và giữ 18. Từ 300 hồ sơ còn lại, người phụ trách chọn ngẫu nhiên 60 để kiểm tra, phát hiện thêm hai bài đủ điều kiện. Nếu việc chọn thật sự đồng xác suất, ước lượng điểm cho số bài đủ điều kiện trong cả phần cuối là 300 nhân với hai chia 60, tức mười. Hai bài đã phát hiện nằm trong mười bài ước lượng đó. Số ước lượng còn chưa tìm thấy là tám. Không được cộng hai lần hai bài vừa phát hiện, và cũng không thể báo cáo mười như một số đã quan sát.",
          en: "After 700 of 1,000 records yield 18 eligible studies, a random 60 of the remaining 300 yield two. Under equal probability sampling the estimated eligible tail is 300 × 2/60 = 10, including those two. Eight remain estimated unseen. Ten is an estimate, not a count.",
          zh: "1000条已读700条纳入18条，余下300条等概率抽60条发现2条。尾部估计合格300 × 2/60 = 10条，含已发现2条，估计仍漏8条。不能重复计入或当作实际观察数。"
        },
        {
          vi: "Nếu người kiểm tra chọn 60 bản đứng cao nhất trong số còn lại, phép nhân trên không còn cơ sở lấy mẫu như trước. Hơn nữa, một mẫu ngẫu nhiên chỉ có hai ca dương tính mang độ bất định lớn. Với một tổng quan dùng cho quyết định có hậu quả đáng kể, có thể cần quay lại đọc hết phần đuôi. Nhóm nên định trước hành động khi phép kiểm tra phát hiện dù chỉ một bài có thể thay đổi kết luận, thay vì hạ tiêu chuẩn sau khi thấy thời gian sắp hết.",
          en: "Choosing the highest-ranked 60 invalidates that simple expansion. Two positives also imply substantial uncertainty. For consequential reviews, full tail review may be warranted. Prespecify what happens when an omitted study could reverse the conclusion.",
          zh: "若选余下排名最高的60条，简单外推失去依据。两例阳性不确定性很大。后果重大的综述可能需读完整个尾部，应预设发现关键遗漏后的行动。"
        }
      ],
      leadAnswer: {
        vi: "Xếp thứ tự đọc, dự đoán nhãn và tự động loại là ba hành động có hệ quả khác nhau. Trong quy trình đầu, người đọc có thể vẫn xem mọi hồ sơ. Trong quy trình cuối, một sai sót của bộ phân loại có thể khiến bài đủ điều kiện không bao giờ được đọc.",
        en: "Prioritization, prediction and exclusion have different consequences. A ranked queue can still receive full human review. Automated exclusion can permanently hide eligible studies.",
        zh: "排序、预测标签和自动排除后果不同。排序后仍能人工全读，自动排除则可能永久隐藏合格文献。"
      }
    },
    {
      id: "study-5",
      heading: {
        vi: "Đối chiếu câu tổng hợp với từng nghiên cứu",
        en: "Auditing synthesis against individual studies",
        zh: "逐项核查综合结论"
      },
      paragraphs: [
        {
          vi: "Một cách làm lấy cảm hứng từ FActScore và khung quy thuộc nguồn AIS là chia nhận định thành các mệnh đề có thể được bảo vệ bằng bằng chứng xác định. Xét câu “làm việc kết hợp làm giảm nghỉ việc mà không ảnh hưởng đến năng suất”. Nhóm cần một hàng cho nghỉ việc, một hàng cho năng suất, và còn phải kiểm tra liệu cả hai có được đo trên cùng đối tượng trong cùng khoảng thời gian hay không. Nếu nghiên cứu thứ nhất theo dõi nhân sự văn phòng còn nghiên cứu thứ hai khảo sát lập trình viên trong một tuần, việc nối hai vế có thể khiến độc giả hiểu nhầm cùng một can thiệp đạt đồng thời cả hai kết quả (Min et al., 2023; Rashkin et al., 2023).",
          en: "Inspired by FActScore and AIS, split “hybrid work reduces turnover without affecting output” into separate claims. Check that both outcomes were assessed in comparable populations over comparable intervals. Joining an office retention study to a one-week programming study can imply simultaneous benefits never established together (Min et al., 2023; Rashkin et al., 2023).",
          zh: "借鉴原子事实和来源归属框架，拆分混合办公降低离职且不影响产出的陈述。核对两种结局的人群与时间。办公室留任研究和程序员一周研究不能直接合成同时实现两种效果的结论 (Min et al., 2023; Rashkin et al., 2023)。"
        },
        {
          vi: "Một phát hiện không có ý nghĩa thống kê về năng suất cũng chưa đủ để viết “không ảnh hưởng”. Giả sử khoảng ước lượng tương thích với mức giảm 8% lẫn mức tăng 6%. Nếu doanh nghiệp cho rằng giảm quá 3% là không thể chấp nhận, dữ kiện hiện có vẫn chưa loại trừ thiệt hại đáng kể theo tiêu chí đó. Hãy trình bày khoảng ước lượng, giải thích vì sao biên 3% được quan tâm và ghi rõ biên đó được quy định từ đầu hay chỉ đặt ra khi thảo luận. Một câu trả lời ngắn của hệ thống rất dễ bỏ mất giới hạn này.",
          en: "A nonsignificant productivity change does not establish equivalence. An interval from an 8% loss to a 6% gain still admits a loss exceeding a 3% tolerance. Explain the margin, its timing and the interval. Short generated summaries may omit this distinction.",
          zh: "生产率差异不显著不等于等效。若区间涵盖下降8%至增加6%，仍不能排除超出3%容忍界限的损失。解释界限依据、设定时点和区间。"
        },
        {
          vi: "Nghiên cứu về sai lệch trích dẫn cho thấy kết quả có ý nghĩa thống kê có thể được nhắc tới nhiều hơn. Để kiểm tra ảnh hưởng lên bản tổng hợp, hãy tạo thêm một truy vấn mô tả trường hợp không thay đổi, kết quả có hại hoặc tác động khác nhau giữa nhóm. Đừng chỉ thêm chữ “không” trước một truy vấn khẳng định, vì tài liệu có thể diễn đạt sự thiếu chắc chắn bằng khoảng ước lượng rộng hoặc dữ liệu không đủ. Mở lại những nghiên cứu đã đủ điều kiện mà không được mô hình sử dụng. Đối chiếu đặc điểm của chúng với các nghiên cứu nổi bật trong câu trả lời (Duyx et al., 2017).",
          en: "Citation bias may favor significant results. Search for null, harmful and heterogeneous findings, including language about imprecision. Inspect eligible studies absent from the answer and compare them with frequently cited ones (Duyx et al., 2017).",
          zh: "引文偏差可能偏向显著结果。另查无变化、不利和异质性发现，包括不精确的表述。重读被忽略的合格研究，与高频引用研究比较 (Duyx et al., 2017)。"
        },
        {
          vi: "Đánh giá chất lượng trích dẫn trong hệ thống tìm kiếm tạo sinh phân biệt câu được dẫn đủ với liên kết dẫn đúng. Thêm hai cột vào bảng tổng hợp, một cột đếm mệnh đề có nguồn thực sự hỗ trợ, cột kia đếm nghiên cứu đủ điều kiện xuất hiện ở đâu trong phần tổng hợp. Một bản trả lời có thể được dẫn đầy đủ theo nghĩa mọi câu đều có nguồn đúng, nhưng chỉ phản ánh ba trong số hai mươi nghiên cứu. Mười bảy nghiên cứu còn lại cần có vị trí trong hồ sơ tổng hợp hoặc lời giải thích vì sao chúng không đóng góp cho kết quả đang xét (Liu et al., 2023).",
          en: "Distinguish supported statements and the representation of eligible studies. Every sentence can have an accurate citation yet reflect only three of twenty studies. Account for the other seventeen in the synthesis record or explain their irrelevance to that outcome (Liu et al., 2023).",
          zh: "分别统计有据论断和纳入研究覆盖。每句话都引对也可能只代表二十项中的三项。须在综合记录中说明其余十七项的去向或与该结局无关的理由 (Liu et al., 2023)。"
        }
      ],
      leadAnswer: {
        vi: "Một kết luận của tổng quan có thể dựa trên nhiều nghiên cứu và nhiều thời điểm. Hãy yêu cầu nhóm giải thích đóng góp của từng báo cáo cho mỗi vế của kết luận, rồi kiểm tra xem có nghiên cứu nào đáng lẽ phải được dẫn nhưng đã không xuất hiện trong câu trả lời.",
        en: "A synthesis can span studies and time points. Explain each report’s contribution to each clause and identify relevant studies absent from the answer.",
        zh: "综合结论常跨研究和时点。逐项解释报告对各分句的贡献，同时查找缺席的相关证据。"
      }
    },
    {
      id: "study-6",
      heading: {
        vi: "Một lần cập nhật có thể thay đổi điều gì?",
        en: "What changes during an update?",
        zh: "更新时会改变什么？"
      },
      paragraphs: [
        {
          vi: "Một tổng hợp các tổng quan về công cụ AI trong quy trình tổng hợp bằng chứng đã nhận diện 46 công cụ từ 21 nghiên cứu được xem xét. Có công cụ hỗ trợ nhiều công đoạn, trong khi bằng chứng hiệu năng cần đọc theo từng chức năng. Nếu phần mềm được cập nhật đồng thời bộ tách PDF và mô hình trả lời, hãy thử lại trước tiên trên các tệp mà nhóm đã biết kết quả chuẩn. Một hệ thống có tên thương mại không đổi vẫn có thể xử lý phụ lục khác trước (Wei et al., 2026).",
          en: "A review of reviews identified 46 tools across 21 studies. Workflow coverage and validated performance should be examined separately. When PDF extraction and generation change together, replay known documents before processing new studies (Wei et al., 2026).",
          zh: "综述之综述从21项研究识别46种工具。覆盖环节和验证表现要分开看。解析和生成同时更新时先重跑已知文档 (Wei et al., 2026)。"
        },
        {
          vi: "Lập ba lần đối chiếu nhỏ. Lần thứ nhất dùng bộ tệp cũ và cấu hình cũ, nếu còn khả năng truy cập, để biết sai khác giữa những lần chạy vốn có. Lần thứ hai thay cấu hình nhưng giữ tệp cũ. Lần thứ ba thêm tệp mới với cấu hình vừa thay. Đối với mỗi câu hỏi, lưu danh sách đoạn được chọn, câu trả lời và quyết định của người đọc. Nếu không thể chạy lại cấu hình cũ, sử dụng đầu ra đã lưu làm mốc và ghi rõ rằng chưa ước lượng được biến thiên giữa những lần chạy cũ (Sandve et al., 2013).",
          en: "Replay old files and settings when possible, then new settings on old files, then new files under the updated configuration. Save passages, answers and human decisions. If the old software is unavailable, use archived outputs and state that baseline variability is unknown (Sandve et al., 2013).",
          zh: "依次试旧文件旧配置、旧文件新配置及新增文件新配置。保存片段、回答和人工判断。旧环境不可用时用归档输出，并注明原始运行变异未知 (Sandve et al., 2013)。"
        },
        {
          vi: "Quản lý tệp theo các bước có thể thực hiện lại giúp giảm khó khăn khi thay thành viên. Lưu bản kê tài liệu, quy tắc đặt mã, phiên bản công cụ, mã xử lý và bảng lỗi dưới dạng có thể đọc ngoài phần mềm chuyên biệt. Nếu quyền sử dụng không cho phép phân phối toàn văn, chia sẻ thông tin thư mục và quy tắc để người có quyền truy cập có thể dựng lại kho. Với bộ kiểm tra công khai, có thể cung cấp phiên bản riêng cho từng đợt và dẫn đúng bản đã dùng khi báo cáo chỉ số (Wilson et al., 2017; Zenodo, n.d.).",
          en: "Keep a portable manifest, ID rules, software versions, scripts and error table. Where full texts cannot be shared, provide reconstruction instructions for authorized readers. Cite the precise public test-set release underlying each metric (Wilson et al., 2017; Zenodo, n.d.).",
          zh: "保留通用格式的清单、编号规则、软件版本、脚本和错误表。全文不可分发时给有权限者重建说明，报告指标要引用具体测试集版本 (Wilson et al., 2017; Zenodo, n.d.)。"
        },
        {
          vi: "Cuối cùng, diễn tập một yêu cầu của phản biện. Họ chọn một con số trong phần kết quả và hỏi vì sao một nghiên cứu vắng mặt. Người trả lời cần truy ngược từ dòng tổng hợp đến biểu mẫu trích xuất, quyết định đủ điều kiện, báo cáo liên quan và kết quả tìm ban đầu. Nếu không tìm được một chặng, ghi chính xác chặng nào bị thiếu. Một bản nhật ký dài ghi toàn bộ cuộc hội thoại với công cụ nhưng không chứa mã hồ sơ sẽ khó trả lời câu hỏi này hơn một bảng vài cột liên kết tốt (EQUATOR Network, n.d.).",
          en: "Rehearse a reviewer asking why a study is missing from a numerical result. Trace synthesis, extraction, eligibility, report and search record. Name any missing link. A short linked table can outperform a long conversation log with no identifiers (EQUATOR Network, n.d.).",
          zh: "模拟审稿人询问某研究为何未计入结果。逆查综合、提取、纳入、报告与检索记录，注明缺失环节。有编号的短表比无关联的长对话更有用 (EQUATOR Network, n.d.)。"
        }
      ],
      leadAnswer: {
        vi: "Để biết kết luận thay đổi vì có thêm nghiên cứu hay vì công cụ thay đổi, hãy lưu kết quả từng chặng của lần chạy cũ. Khi cập nhật, tách việc thêm dữ liệu khỏi việc đổi mô hình và kiểm tra từng thay đổi trên cùng một tập câu hỏi.",
        en: "Preserve the outputs of each stage. During updates, separate additional studies from model changes and test both against a fixed set of questions.",
        zh: "保留各阶段输出，更新时区分新增研究与模型更换，在固定问题上分别测试。"
      }
    },
    {
      id: "study-7",
      heading: {
        vi: "Một quyết định triển khai cụ thể",
        en: "A concrete deployment decision",
        zh: "具体部署决定"
      },
      paragraphs: [
        {
          vi: "Giả sử đọc thủ công một tập bài mất tám giờ. Với hệ thống mới, lập kho mất hai giờ, rà vị trí bằng chứng mất ba giờ, xử lý lỗi bảng mất hai giờ và xử lý vấn đề quyền truy cập mất thêm hai giờ. Tổng cộng là chín giờ, dù màn hình báo tác vụ tìm đoạn hoàn thành trong vài giây. Nếu có nhiều câu hỏi dùng chung kho, hai giờ thiết lập ban đầu có thể phân bổ cho nhiều lần sử dụng. Ngược lại, nếu mỗi lần cập nhật đều cần đọc lại toàn bộ phụ lục, không nên tính khoản tiết kiệm giả định đó vào báo cáo. Hãy đo cả thời gian làm lại của người kiểm tra trước khi quyết định mở rộng.",
          en: "Eight hours of manual reading may compare with two hours indexing, three checking, two fixing tables and two resolving access, totaling nine. Setup can be amortized across questions, but repeated supplement checks cannot. Include rework before scaling.",
          zh: "人工阅读八小时，新流程建库两小时、核查三小时、修表两小时、处理权限两小时，共九小时。建库可分摊，反复核查附录不能省略，应计入返工再决定是否推广。"
        }
      ],
      leadAnswer: {
        vi: "Trước khi đưa công cụ vào quy trình chính, hãy yêu cầu nhóm tự viết một tiêu chí để tiếp tục và một tiêu chí để dừng. Mỗi tiêu chí cần chỉ rõ người kiểm tra và dữ liệu dùng để ra quyết định. Tiết kiệm thời gian chỉ hữu ích khi nhóm biết thời gian được tiết kiệm ở khâu nào.",
        en: "Write explicit go and stop criteria with responsible reviewers and evidence. Identify exactly where time is saved.",
        zh: "事先写明继续与停止条件、核查人和依据，并确定节省时间的具体环节。"
      }
    }
  ],
  words: 3578
};

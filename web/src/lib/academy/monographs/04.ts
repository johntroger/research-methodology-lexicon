export default {
  abstract: {
    vi: "Hệ thống tạo sinh có truy xuất có thể đưa người đọc đến một đoạn hữu ích trong vài giây, nhưng một tổng quan hệ thống còn phải giải thích tập nghiên cứu hình thành thế nào. Chuyên khảo tách quá trình này thành tìm kiếm, tuyển chọn, liên kết báo cáo, trích xuất và tổng hợp. Bài viết đối chiếu hướng dẫn báo cáo với nghiên cứu về truy xuất đoạn văn, học chủ động và đánh giá câu trả lời, từ đó xác định đơn vị kiểm tra thích hợp cho từng bước. Tình huống mô phỏng về làm việc từ xa minh họa vì sao một hệ thống tìm đúng nhiều đoạn vẫn có thể đánh giá sai sự bền vững của tác động. Bài viết trình bày cách xây dựng bộ thử có đối chứng, phân tích lỗi bỏ sót, đo khối lượng đọc và lưu thông tin cho lần cập nhật. Những phép thử này có ý nghĩa trong phạm vi kho đã đánh giá, chưa đủ để khẳng định bao phủ toàn bộ tài liệu liên quan.",
    en: "A generative system with retrieval can take the reader to a useful passage in a few seconds, but a systematic review must also explain how the study set came to be. The monograph separates this process into search, screening, linking reports from the same study, extraction and synthesis. The article compares reporting instructions with research on passage retrieval, active learning, and response assessment, thereby identifying appropriate testing units for each step. The remote work simulation illustrates why a system that correctly finds many segments can still misjudge how long the effect lasts. This article presents how to build a controlled test set, analyze omission errors, measure screening workload, and save information for updates. These tests are meaningful within the scope of the evaluated repository, but are not sufficient to confirm coverage of all relevant documents.",
    zh: "具有检索功能的生成系统可以在几秒钟内将读者带到有用的段落，但系统综述还必须解释研究集是如何形成的。该专著将这一过程分为搜索、选择、关联同一研究的多份报告、提取和综合。本文将报告说明与段落检索、主动学习和回答评估的研究进行了对比，从而为每个步骤确定了适当的测试单元。远程工作模拟说明了为什么正确找到许多段落的系统仍然会误判影响的可持续性。本文介绍如何构建受控测试集、分析遗漏错误、衡量阅读工作量以及保存信息以供更新。这些测试在评估的存储库范围内是有意义的，但不足以确认所有相关文档的覆盖范围。"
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
          en: "In the remote work example, the team wanted to know whether having a choice of where to work influenced their decision to leave the organization within a year. A survey of turnover intentions may be useful to explain the mechanism but does not measure the event of leaving the organization. One experiment allowed choosing two days at home other than a mandatory office closure. If you put them all together in the same question and then ask the tool to “summarize the impact,” the reader no longer knows whether each result is talking about a voluntary change or a forced condition.",
          zh: "在远程工作示例中，团队想知道选择工作地点是否会影响他们在一年内离开组织的决定。对离职意向的调查可能有助于解释该机制，但不能衡量离开组织的事件。一项实验允许选择在家呆两天，而不是强制关闭办公室。如果你把它们放在同一个问题中，然后要求工具“总结影响”，读者就不再知道每个结果是在谈论自愿改变还是被迫条件。"
        },
        {
          vi: "PRISMA-P là điểm tham chiếu để lập một đề cương có thể được người khác đọc và đánh giá. Với công cụ tìm đoạn, nên bổ sung một phụ lục mô tả bước nào dùng hệ thống, những trường nào vẫn phải đọc bằng mắt và nhóm sẽ xử lý báo cáo không lập chỉ mục được ra sao. Viết trước điều kiện thay đổi quy trình. Chẳng hạn, nếu tài liệu quét ảnh thiếu dữ liệu trong bảng, nhóm sẽ đọc thủ công toàn bộ bảng của nhóm tệp đó. Ghi lý do và ngày thực hiện mỗi thay đổi để tách quyết định ban đầu khỏi phản ứng sau khi nhìn kết quả (Moher et al., 2015).",
          en: "PRISMA-P is the reference point for developing a review protocol that can be read and evaluated by others. For the paragraph finder, an appendix should be added that describes which steps the system uses, which fields still have to be read by eye, and how the team will handle non-indexable reports. Write down the process change conditions in advance. For example, if a scanned image document is missing data in a table, the team will manually read the entire table of that file group. Record the reason and date of each change to separate the initial decision from the reaction after seeing the results (Moher et al., 2015).",
          zh: "PRISMA-P 是创建可供其他人阅读和评估的大纲的参考点。对于段落查找器，应添加一个附录，描述系统使用哪些步骤、哪些字段仍需要肉眼阅读，以及团队将如何处理不可索引的报告。提前写下工艺变更条件。例如，如果扫描的图像文档缺少表中的数据，团队将手动读取该文件组的整个表。记录每次更改的原因和日期，以将最初的决定与看到结果后的反应分开 (Moher et al., 2015)。"
        },
        {
          vi: "Một bản đề cương còn cần chỉ rõ điều gì được tính là một phát hiện độc lập. Một doanh nghiệp có thể phát hành báo cáo thử nghiệm sau ba tháng, một bài báo sau một năm và một bản phân tích bổ sung riêng cho người chăm con nhỏ. Ba báo cáo cho ba câu hỏi khác nhau nhưng không cung cấp ba lần lặp độc lập của cùng một thử nghiệm. Tạo mã nghiên cứu trước, sau đó nối từng báo cáo và mỗi mốc đo vào mã. Khi chưa chắc hai báo cáo có chung mẫu, giữ cờ chờ xác minh thay vì gộp bằng tên tác giả đầu.",
          en: "A protocol also needs to specify what counts as an independent discovery. A business can release a test report after three months, an article after a year, and a separate additional analysis for caregivers. Three reports for three different questions but do not provide three independent replicates of the same experiment. Create the study code first, then append each report and each benchmark to the code. When it is not certain that two reports have the same template, keep the flag pending verification instead of merging by first author's name.",
          zh: "综述方案还需要指定什么才算是独立发现。企业可以在三个月后发布测试报告，一年后发布文章，并为护理人员提供单独的附加分析。针对三个不同问题的三份报告，但不提供同一实验的三个独立重复。首先创建研究代码，然后将每个报告和每个基准附加到代码中。当不确定两个报告是否具有相同的模板时，请保留该标记等待验证，而不是按第一作者的姓名进行合并。"
        }
      ],
      leadAnswer: {
        vi: "Hãy viết câu hỏi tổng quan thành một tập quyết định về người tham gia, điều kiện so sánh, kết quả và thời gian. Nếu hai người đọc chưa thống nhất một nghiên cứu giả định có đủ điều kiện hay không, việc điều chỉnh bộ truy xuất theo đánh giá của họ sẽ thiếu một đích rõ ràng.",
        en: "Translate the review question into a set of decisions about participants, comparison conditions, outcomes, and timing. If two readers cannot agree whether a hypothetical study is eligible or not, tailoring the retriever to their judgment will lack a clear target.",
        zh: "将综述问题转化为有关参与者、比较条件、结果和时间安排的决策集中。如果两个读者不能就假设的研究是否合格达成一致，那么根据他们的判断定制检索器将缺乏明确的目标。"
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
          en: "In a prospective study of combined databases, Bramer and colleagues reviewed 58 published reviews. There were 291 included documents found in only one of the facilities surveyed. This result suggests that the sources may complement each other in that sample. The list of facilities suitable for biomedical research should not be translated directly into a requirement for a human resource management overview. With the telework example, explain where there is the possibility of indexing organizational journals, labor economics documents, and employer agency reports (Bramer et al., 2017).",
          zh: "在一项综合数据库的前瞻性研究中，Bramer 及其同事回顾了 58 篇已发表的评论。仅在其中一所接受调查的设施中就发现了 291 份文件。这一结果表明，该样本中的来源可能是相互补充的。适合生物医学研究的设施清单不应直接转化为人力资源管理概述的要求。以远程办公为例，解释哪里可以对组织期刊、劳动经济学文档和雇主机构报告进行索引 (Bramer et al., 2017)。"
        },
        {
          vi: "Hướng dẫn PRESS cung cấp cách tổ chức phản biện chiến lược tìm điện tử. Một đồng nghiệp có thể kiểm tra xem mỗi khái niệm đã có từ đồng nghĩa, toán tử và biến thể chính tả thích hợp chưa. Với chủ đề trên, hãy thử những bài dùng thuật ngữ cũ về làm việc qua mạng, bài mô tả chế độ kết hợp và báo cáo chỉ nói đến quyền tự chọn lịch làm. Nếu một bài mốc bị bỏ sót, xác định nguyên nhân thuộc từ ngữ, trường tìm kiếm hay giới hạn thời gian trước khi nhờ mô hình mở rộng thêm hàng chục từ khóa (McGowan et al., 2016).",
          en: "The PRESS Guide provides a way to organize a critical review of electronic search strategies. A colleague can check that each concept has appropriate synonyms, operators, and spelling variations. With the above topic, try articles that use old terminology about working online, articles that describe hybrid modes, and reports that only talk about the right to choose your own work schedule. If a landmark article is missed, determine whether the cause is in the wording, search field, or time limit before asking the model to expand by dozens of keywords (McGowan et al., 2016).",
          zh: "PRESS 指南提供了一种组织电子检索策略批判性审查的方法。同事可以检查每个概念是否具有适当的同义词、运算符和拼写变体。通过上述主题，尝试使用有关在线工作的旧术语的文章、描述混合模式的文章以及仅谈论选择自己的工作时间表的权利的报告。如果错过了一篇具有里程碑意义的文章，请在要求模型扩展数十个关键字之前确定原因是否在措辞、搜索字段或时间限制中 (McGowan et al., 2016)。"
        },
        {
          vi: "Trong một đánh giá hồi cứu trên mười tổng quan đã hoàn thành, Swab so sánh các chiến lược rộng và hẹp với công cụ sàng lọc học chủ động. Mức chênh về thời gian để đạt độ bao phủ mục tiêu thay đổi tùy loại tổng quan. Mẫu thuận tiện và cách thay đổi một chiến lược trong mỗi tổng quan giới hạn suy rộng. Nhóm nghiên cứu có thể tự đo bằng cách giữ nguyên các quyết định đủ điều kiện đã được kiểm tra, chạy hai phương án tìm trên cùng một ngày và so sánh danh sách bài mất đi khi thêm giới hạn (Swab, 2026).",
          en: "In a retrospective assessment of ten completed reviews, Swab compared broad and narrow search strategies used with an active learning screening tool. The time difference in reaching target recall varied by review type. Convenience sampling and the way one strategy was modified in each review limit generalisation. Teams can make their own comparison by keeping verified eligibility decisions fixed, running both searches on the same day and checking which papers disappear when a restriction is added (Swab, 2026).",
          zh: "Swab 回顾了十篇已完成的综述，比较了配合主动学习筛选工具使用的宽泛与狭窄检索策略。达到目标召回率的时间差因综述类型而异。便利抽样以及每篇综述中修改一种策略的方式限制了结果的推广。团队可固定已经核实的纳入判定，在同一天运行两种检索方案，比较增加限制后漏掉了哪些文献 (Swab, 2026)。"
        },
        {
          vi: "Một phép đối chiếu đơn giản là lập sổ số lượng theo từng nguồn. Nếu hệ thống tìm được 840 bản ghi, tệp xuất có 820 dòng và sau nhập phần mềm chỉ hiện 805 bản, cần giải thích cả hai khoảng chênh. Chẳng hạn, hai mươi bản bị bỏ do chỉ xuất trang đầu của một tập kết quả, còn mười lăm bản thiếu trường bắt buộc. Nếu ghi chung là loại trùng, số lượng có thể khép kín trên sơ đồ nhưng những tài liệu chưa từng được xét sẽ biến mất khỏi hồ sơ. Hãy giữ danh sách các mã thất bại và xử lý trước khi khử trùng lặp.",
          en: "A simple reconciliation method is to keep a count log for each source. If the system finds 840 records, the export contains 820 rows and only 805 records appear after import, explain both discrepancies. For example, exporting only the first page of a set of results might lose twenty records, while another fifteen might lack required fields. Reporting all these losses as duplicate removals may balance the flow diagram while concealing documents that were never assessed. Keep the IDs of failed records and resolve the issues before deduplication.",
          zh: "一个简单的核对办法是按来源登记数量。若系统检出 840 条记录，导出文件有 820 行，导入软件后只见 805 条记录，就需要解释两处差额。例如，只导出某组结果的第一页导致遗漏二十条，另有十五条缺少必填字段。若把两者都记作去重，流程图上的数字虽能对上，却会掩盖从未经过评估的文献。应保留失败记录的编号，在去重前处理问题。"
        }
      ],
      leadAnswer: {
        vi: "Không một phương pháp xếp hạng trong kho nào có thể tìm được một bài chưa được đưa vào kho. Vì vậy phải kiểm tra riêng sự lựa chọn nguồn tìm kiếm, cách dịch câu hỏi thành truy vấn và những bước làm mất bản ghi giữa lúc xuất tệp và lúc nhập dữ liệu.",
        en: "No repository ranking method can find an article that has not yet been placed in the repository. Therefore, the choice of search source, the way the question is translated into a query, and the steps to lose records between exporting the file and importing the data must be examined separately.",
        zh: "没有存储库排名方法可以找到尚未放入存储库的文章。因此，搜索源的选择、问题转换为查询的方式以及导出文件和导入数据之间丢失记录的步骤必须单独检查。"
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
          en: "The dense retrieval method can learn separate representations for questions and document fragments. Karpukhin et al reported favorable results on open Q&A compared to a keyword-based search system. For a review, instead of defaulting to one, try two question types. A type needs to match the exact program name, scale symbol or registration number. The other type needs to find the same idea expressed differently. Make a note of the documents found by only one of the two systems and then read them to see if the combination is worth the cost (Karpukhin et al., 2020).",
          zh: "密集检索方法可以学习问题和文档片段的单独表示。Karpukhin 等人报告称，与基于关键字的搜索系统相比，开放式问答系统取得了良好的结果。为了获得概述，不要默认使用一种问题，而是尝试两种问题类型。类型需要与确切的程序名称、比例符号或注册号匹配。另一种类型需要找到以不同方式表达的相同想法。记下两个系统中仅一个系统找到的文档，然后阅读它们以查看该组合是否值得花费成本 (Karpukhin et al., 2020)。"
        },
        {
          vi: "Cách chia tài liệu cũng là một quyết định phương pháp. Giả sử một bảng trải qua hai trang. Trang đầu ghi tên nhóm, trang sau ghi số người bỏ việc và một chú thích loại người nghỉ hưu. Nếu phần mềm chia theo số ký tự, đoạn được tìm có thể chỉ còn con số. Một giải pháp là lưu mỗi bảng cùng tiêu đề, đơn vị, nhãn hàng, cột và ghi chú liên quan, đồng thời giữ mã trang để người kiểm tra mở lại. Nếu phải tách bảng lớn, lặp lại thông tin đầu cột trong mỗi phần và ghi rõ dòng nào đã xuất hiện ở phần liền trước.",
          en: "How the document is divided is also a methodological decision. Suppose a table spans two pages. The first page lists the group name. The next page gives the number of employees who left and a footnote excluding retirees. If the software divides by the number of characters, the searched segment may only be a number. One solution is to save each table with its title, units, row labels, columns, and associated notes, and keep the page code for the auditor to reopen. If you must split a large table, repeat the column header information in each section and clearly state which row appeared in the previous section.",
          zh: "文件如何划分也是方法论上的决定。假设一个表格跨越两页。第一页列出了该团体的名称，下一页列出离职人数，并以脚注说明已排除退休者。如果软件按字符数切分，则搜索到的段可能只是一个数字。一种解决方案是保存每个表及其标题、单位、行标签、列和相关注释，并保留页面代码以供审核员重新打开。如果必须拆分一个大表，请在每个部分中重复列标题信息，并清楚地说明上一部分中出现的行。"
        },
        {
          vi: "RAGAs phân biệt độ liên quan của ngữ cảnh với khả năng câu trả lời sử dụng đúng ngữ cảnh đó. Có thể vận dụng bằng hai cột đánh giá. Cột thứ nhất ghi câu trả lời có thể được tạo ra đầy đủ từ các đoạn đã chọn hay chưa. Cột thứ hai ghi câu thực sự được tạo có khớp với các đoạn đó không. Khi cột đầu đạt mà cột sau trượt, việc tăng số đoạn truy xuất có thể không giúp ích. Hãy xem lại cách yêu cầu mô hình tách nhóm, giữ nguyên đơn vị và trả về trạng thái thiếu dữ liệu (Es et al., 2024).",
          en: "RAGAS distinguishes the relevance of context from the likelihood that the answer uses that context correctly. Can be applied using two evaluation columns. The first column records whether the answer can be fully generated from the selected passages. The second column records whether the actual sentence created matches those paragraphs. When the first column reaches but the second column fails, increasing the number of retrieval segments may not help. Let's review how to ask the model to ungroup, preserve units, and return missing data (Es et al., 2024).",
          zh: "RAGAS 将上下文的相关性与答案正确使用该上下文的可能性区分开来。可以使用两个评估列进行应用。第一列记录是否可以从所选段落中完全生成答案。第二列记录实际创建的句子是否与这些段落匹配。当第一列到达但第二列失败时，增加检索段的数量可能没有帮助。让我们回顾一下如何要求模型取消分组、保留单位并返回丢失的数据 (Es et al., 2024)。"
        },
        {
          vi: "RAGTruth cho phép nghiên cứu việc một phần câu có thể trái với ngữ cảnh dù phần còn lại đúng. Trong tình huống đang xét, hệ thống có thể chép đúng số 12 nhưng gán cho nhóm làm việc tại nhà thay vì nhóm đối chứng. Buộc đầu ra kèm mã nhóm và nguyên văn nhãn hàng ở cột kế bên giúp người đọc nhận ra sự đảo nhóm. Nếu hai bản báo cáo dùng tên nhóm khác nhau, hãy giữ nguyên hai nhãn gốc và thêm một cột chuẩn hóa có quy tắc đối chiếu. Không nên thay mất nhãn gốc ngay từ lần trích đầu (Niu et al., 2024).",
          en: "RAGTruth allows studying the fact that part of a sentence may be out of context even though the rest is correct. In the situation under consideration, the system may copy the correct number 12 but assign it to the team working from home instead of the control group. Forcing the output to include the team code and the full text of the row label in the next column helps readers recognize the team reversal. If the two reports use different group names, keep the original labels and add a normalized column with matching rules. You should not change the original label right from the first extraction (Niu et al., 2024).",
          zh: "RAGTruth 允许研究这样一个事实：句子的一部分可能脱离上下文，即使其余部分是正确的。在所考虑的情况下，系统可以复制正确的数字12，但将其分配给在家工作的组而不是对照组。强制输出在下一列中包含组代码和行标签的全文有助于读者识别组反转。如果两个报告使用不同的组名称，请保留原始标签并添加具有匹配规则的规范化列。从第一次提取开始，您就不应该更改原始标签 (Niu et al., 2024)。"
        }
      ],
      leadAnswer: {
        vi: "Chất lượng truy xuất phải được đánh giá trên đơn vị mà người nghiên cứu cần sử dụng. Nếu mục tiêu là lấy đúng tỷ lệ nghỉ việc sau một năm theo nhóm làm việc, một đoạn chỉ nêu kết quả chung của công ty chưa đủ cho dù nó đứng đầu danh sách và chứa mọi từ khóa.",
        en: "Retrieval quality must be evaluated in terms of the units the researcher needs to use. If the goal is to get the right turnover rate after one year by work group, a paragraph that simply states the company's overall results is not enough even if it is at the top of the list and contains every keyword.",
        zh: "检索质量必须根据研究人员需要使用的单位进行评估。如果工作组的目标是在一年后获得正确的流动率，那么仅仅说明公司总体结果的一段文字是不够的，即使它位于列表顶部并包含每个关键字。"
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
          en: "The article introducing Rayyan describes an environment that supports review teams working with search results. ASReview research emphasizes adaptive prioritization from previous decisions. When combining functions, record who sees the prediction label and when. A person who has been forewarned of “little relevance” may read it differently than someone who has not seen the suggestion. If you want to separately evaluate the impact of displaying labels, set aside a section of the profile to read independently before opening suggestions, then analyze both cases where AI changes correct and incorrect decisions (Ouzzani et al., 2016; van de Schoot et al., 2021).",
          zh: "介绍 Rayyan 的文章描述了支持审核团队处理搜索结果的环境。ASReview 研究强调根据之前的决策进行自适应优先级排序。组合函数时，记录谁看到预测标签以及何时看到。一个被预先警告过“无关紧要”的人可能会与没有看到该建议的人有不同的解读。如果您想单独评估显示标签的影响，请在打开建议之前留出个人资料的一部分来独立阅读，然后分析人工智能改变正确和错误决策的两种情况 (Ouzzani et al., 2016; van de Schoot et al., 2021)。"
        },
        {
          vi: "Khraisha và cộng sự cho thấy đánh giá GPT-4 trong sàng lọc và trích xuất chịu ảnh hưởng của sự mất cân bằng giữa hồ sơ đủ và không đủ điều kiện, cùng mức trùng hợp do ngẫu nhiên. Trong kho có 980 bài không phù hợp và 20 bài cần giữ, một bộ phân loại luôn loại đạt độ chính xác chung 98% nhưng độ nhạy bằng không. Ví dụ giả lập này giải thích vì sao cần báo cáo từng ô của bảng phân loại. Hãy ghi riêng cả hồ sơ thiếu tóm tắt vì đây có thể là nơi công cụ thường xuyên phải từ chối đưa ra quyết định (Khraisha et al., 2024).",
          en: "Khraisha et al showed that GPT-4 assessment in screening and extraction is influenced by imbalance between qualified and ineligible records, and the degree of coincidence due to chance. In the warehouse there are 980 inappropriate articles and 20 articles that need to be kept. A classifier always rejects with an overall accuracy of 98% but a sensitivity of zero. This simulation explains why each cell of the classification table needs to be reported. Note separately records that lack summaries as this may be where the tool frequently refuses to make a decision (Khraisha et al., 2024).",
          zh: "Khraisha 等人表明，筛选和提取中的 GPT-4 评估受到合格记录和不合格记录之间的不平衡以及偶然的重合程度的影响。仓库内有不适当物品980件，需保留物品20件。分类器总是以 98% 的总体准确率拒绝，但灵敏度为零。该模拟解释了为什么需要报告分类表的每个单元格。单独注意缺乏摘要的记录，因为这可能是工具经常拒绝做出决定的地方 (Khraisha et al., 2024)。"
        },
        {
          vi: "Giả sử nhóm đã đọc 700 trong 1.000 hồ sơ và giữ 18. Từ 300 hồ sơ còn lại, người phụ trách chọn ngẫu nhiên 60 để kiểm tra, phát hiện thêm hai bài đủ điều kiện. Nếu việc chọn thật sự đồng xác suất, ước lượng điểm cho số bài đủ điều kiện trong cả phần cuối là 300 nhân với hai chia 60, tức mười. Hai bài đã phát hiện nằm trong mười bài ước lượng đó. Số ước lượng còn chưa tìm thấy là tám. Không được cộng hai lần hai bài vừa phát hiện, và cũng không thể báo cáo mười như một số đã quan sát.",
          en: "Suppose the team screens 700 of 1,000 records and retains 18. The reviewer randomly checks 60 of the remaining 300 and finds two more eligible papers. If every remaining record has the same selection probability, the estimated total number of eligible records in that entire remainder is 300 times two divided by 60, or ten. The two just found are included in that estimate, leaving an estimated eight still undiscovered. Do not count those two twice or present ten as an observed count.",
          zh: "假设团队读了 1,000 条记录中的 700 条，保留 18 条。负责人从剩下的 300 条中随机抽查 60 条，又找到两篇合格文献。若每条记录被抽中的概率确实相等，则剩余部分合格记录总数的点估计为 300 乘以 2 再除以 60，即 10 条。刚找到的两条已计入这十条，估计尚有八条未被发现。不能重复计算这两条，也不能把十条当成实际观察数。"
        },
        {
          vi: "Nếu người kiểm tra chọn 60 bản đứng cao nhất trong số còn lại, phép nhân trên không còn cơ sở lấy mẫu như trước. Hơn nữa, một mẫu ngẫu nhiên chỉ có hai ca dương tính mang độ bất định lớn. Với một tổng quan dùng cho quyết định có hậu quả đáng kể, có thể cần quay lại đọc hết phần đuôi. Nhóm nên định trước hành động khi phép kiểm tra phát hiện dù chỉ một bài có thể thay đổi kết luận, thay vì hạ tiêu chuẩn sau khi thấy thời gian sắp hết.",
          en: "If the reviewer instead selects the 60 highest-ranked records among those remaining, that extrapolation loses its original sampling basis. Even with random sampling, observing just two positive cases leaves considerable uncertainty. A review informing a consequential decision may require screening the entire remainder. Specify in advance what to do if an audit finds even one study that might change the conclusion, rather than lowering the standard when time runs short.",
          zh: "若审核者挑选余下记录中排名最高的 60 条，上述推算就失去了原来的抽样依据。即使随机抽样，只观察到两个阳性案例也会带来很大的不确定性。若综述用于后果重大的决策，可能需要回头读完全部剩余文献。团队应预先规定，哪怕只查出一篇可能改变结论的研究也要如何处理，以免时间紧迫时降低标准。"
        }
      ],
      leadAnswer: {
        vi: "Xếp thứ tự đọc, dự đoán nhãn và tự động loại là ba hành động có hệ quả khác nhau. Trong quy trình đầu, người đọc có thể vẫn xem mọi hồ sơ. Trong quy trình cuối, một sai sót của bộ phân loại có thể khiến bài đủ điều kiện không bao giờ được đọc.",
        en: "Reading ordering, label prediction, and automatic classification are three actions with different consequences. During the initial process, readers can still view all records. In the final process, a mistake by the classifier can cause an eligible article to never be read.",
        zh: "阅读顺序、标签预测和自动分类是具有不同后果的三个动作。在初始过程中，读者仍然可以查看所有记录。在最后的过程中，分类器的错误可能会导致符合条件的文章永远不会被阅读。"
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
          en: "One approach inspired by FActScore and the AIS source attribution framework is to divide the statement into propositions that can be defended by deterministic evidence. Consider the statement “combined working reduces absenteeism without affecting productivity”. The team needed one row for absenteeism, one row for productivity, and also had to check whether both were measured on the same subjects over the same time period. If the first study tracks office workers and the second studies programmers for a week, connecting the two could mislead readers into thinking the same intervention achieves both outcomes at the same time (Min et al., 2023; Rashkin et al., 2023).",
          zh: "受 FActScore 和 AIS 来源归因框架启发的一种方法是将陈述划分为可由确定性证据辩护的命题。考虑一下“联合工作减少缺勤而不影响生产力”这一说法。研究团队需要一行表示缺勤，一行表示生产力，并且还必须检查两者是否在同一时间段内对同一主题进行测量。如果第一项研究跟踪办公室工作人员，第二项研究跟踪程序员一周，那么将两者联系起来可能会误导读者，让他们认为相同的干预措施可以同时实现两种结果 (Min et al., 2023; Rashkin et al., 2023)。"
        },
        {
          vi: "Một phát hiện không có ý nghĩa thống kê về năng suất cũng chưa đủ để viết “không ảnh hưởng”. Giả sử khoảng ước lượng tương thích với mức giảm 8% lẫn mức tăng 6%. Nếu doanh nghiệp cho rằng giảm quá 3% là không thể chấp nhận, dữ kiện hiện có vẫn chưa loại trừ thiệt hại đáng kể theo tiêu chí đó. Hãy trình bày khoảng ước lượng, giải thích vì sao biên 3% được quan tâm và ghi rõ biên đó được quy định từ đầu hay chỉ đặt ra khi thảo luận. Một câu trả lời ngắn của hệ thống rất dễ bỏ mất giới hạn này.",
          en: "A statistically non-significant finding on productivity is not enough to write “no effect.” Suppose the interval estimate is compatible with both an 8% decrease and a 6% increase. If the business believes that a reduction of more than 3% is unacceptable, the available data still does not rule out substantial harm under that criterion. State the estimate, explain why the 3% margin is of interest, and clearly state whether the margin was set at the beginning or only raised during discussion. A short response from the system can easily miss this limitation.",
          zh: "对生产力的统计上不显著的发现不足以写出“没有影响”。假设估计范围兼容 8% 的下降和 6% 的增长。如果企业认为超过3%的减少是不可接受的，现有数据仍然不排除在该标准下造成重大损害。说明估算结果，解释为什么 3% 的利润率很重要，并明确说明利润率是在开始时设定的还是仅在讨论期间提出的。系统的简短响应很容易忽略此限制。"
        },
        {
          vi: "Nghiên cứu về sai lệch trích dẫn cho thấy kết quả có ý nghĩa thống kê có thể được nhắc tới nhiều hơn. Để kiểm tra ảnh hưởng lên bản tổng hợp, hãy tạo thêm một truy vấn mô tả trường hợp không thay đổi, kết quả có hại hoặc tác động khác nhau giữa nhóm. Đừng chỉ thêm chữ “không” trước một truy vấn khẳng định, vì tài liệu có thể diễn đạt sự thiếu chắc chắn bằng khoảng ước lượng rộng hoặc dữ liệu không đủ. Mở lại những nghiên cứu đã đủ điều kiện mà không được mô hình sử dụng. Đối chiếu đặc điểm của chúng với các nghiên cứu nổi bật trong câu trả lời (Duyx et al., 2017).",
          en: "Research on citation bias shows that statistically significant results are more likely to be cited. To examine the impact on the rollup, create an additional query describing the case of no change, adverse outcome, or differential impact across groups. Don't just add “no” before a positive query, because the document may express lack of certainty with a wide estimate or insufficient data. Reopen eligible studies that are not used by the model. Contrast their characteristics with the research highlighted in the answer (Duyx et al., 2017).",
          zh: "对引用偏差的研究表明，具有统计意义的结果更有可能被引用。要检查对汇总的影响，请创建一个附加查询，描述无变化、不良结果或跨组影响不同的情况。不要只是在肯定查询前添加“否”，因为文档可能会因估计范围广泛或数据不足而表达缺乏确定性。重新打开模型未使用的符合条件的研究。将它们的特征与答案中强调的研究进行对比 (Duyx et al., 2017)。"
        },
        {
          vi: "Đánh giá chất lượng trích dẫn trong hệ thống tìm kiếm tạo sinh phân biệt câu được dẫn đủ với liên kết dẫn đúng. Thêm hai cột vào bảng tổng hợp, một cột đếm mệnh đề có nguồn thực sự hỗ trợ, cột kia đếm nghiên cứu đủ điều kiện xuất hiện ở đâu trong phần tổng hợp. Một bản trả lời có thể được dẫn đầy đủ theo nghĩa mọi câu đều có nguồn đúng, nhưng chỉ phản ánh ba trong số hai mươi nghiên cứu. Mười bảy nghiên cứu còn lại cần có vị trí trong hồ sơ tổng hợp hoặc lời giải thích vì sao chúng không đóng góp cho kết quả đang xét (Liu et al., 2023).",
          en: "Evaluating citation quality in a generative search system distinguishes sufficiently cited sentences from properly cited links. Add two columns to the summary table, one counting the propositions that are actually supported by the source, the other counting where qualified research appears in the synthesis. A response may be fully cited in the sense that every sentence has a correct source, but only reflects three out of twenty studies. The remaining seventeen studies required a place in the synthesis or an explanation of why they did not contribute to the results in question (Liu et al., 2023).",
          zh: "评估生成搜索系统中的引用质量可以区分充分引用的句子和正确引用的链接。在汇总表中添加两列，一列计算来源实际支持的命题，另一列计算综合中出现的合格研究。一个回复可能会被完全引用，因为每个句子都有正确的来源，但只反映了二十项研究中的三项。其余十七项研究需要在综合中占有一席之地，或者解释为什么它们对相关结果没有贡献 (Liu et al., 2023)。"
        }
      ],
      leadAnswer: {
        vi: "Một kết luận của tổng quan có thể dựa trên nhiều nghiên cứu và nhiều thời điểm. Hãy yêu cầu nhóm giải thích đóng góp của từng báo cáo cho mỗi vế của kết luận, rồi kiểm tra xem có nghiên cứu nào đáng lẽ phải được dẫn nhưng đã không xuất hiện trong câu trả lời.",
        en: "A review's conclusions can be based on multiple studies and multiple points in time. Ask the team to explain the contribution each statement makes to each part of the conclusion, then check for any research that should have been cited but didn't appear in the answer.",
        zh: "综述的结论可以基于多项研究和多个时间点。要求小组解释每个陈述对结论的每个部分的贡献，然后检查是否有任何应该引用但没有出现在答案中的研究。"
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
          en: "A review of AI tool reviews in the evidence synthesis process identified 46 tools from 21 studies reviewed. There are tools that support many stages, while performance proofs need to be read for each function. If the software is updating the PDF extractor and response model at the same time, retry first on files for which the team already knows the standard results. A system with a constant trade name can still process a different addendum first (Wei et al., 2026).",
          zh: "对证据合成过程中AI 工具审查的审查从 21 项审查的研究中确定了 46 种工具。有些工具支持多个阶段，而每个功能都需要阅读性能证明。如果软件同时更新 PDF 提取器和响应模型，请首先对团队已经知道标准结果的文件进行重试。具有恒定商品名称的系统仍然可以首先处理不同的附录 (Wei et al., 2026)。"
        },
        {
          vi: "Lập ba lần đối chiếu nhỏ. Lần thứ nhất dùng bộ tệp cũ và cấu hình cũ, nếu còn khả năng truy cập, để biết sai khác giữa những lần chạy vốn có. Lần thứ hai thay cấu hình nhưng giữ tệp cũ. Lần thứ ba thêm tệp mới với cấu hình vừa thay. Đối với mỗi câu hỏi, lưu danh sách đoạn được chọn, câu trả lời và quyết định của người đọc. Nếu không thể chạy lại cấu hình cũ, sử dụng đầu ra đã lưu làm mốc và ghi rõ rằng chưa ước lượng được biến thiên giữa những lần chạy cũ (Sandve et al., 2013).",
          en: "Make three small comparisons. The first time uses the old file set and old configuration, if still accessible, to see the differences between the original runs. The second time, I changed the configuration but kept the old files. The third time add a new file with the newly changed configuration. For each question, save a list of selected passages, answers, and reader decisions. If it is not possible to rerun the old configuration, use the saved output as a reference and state that the variation between the old runs has not been estimated (Sandve et al., 2013).",
          zh: "做三个小比较。第一次使用旧文件集和旧配置（如果仍然可以访问）来查看原始运行之间的差异。第二次，我更改了配置但保留了旧文件。第三次使用新更改的配置添加新文件。对于每个问题，保存所选段落、答案和读者决定的列表。如果无法重新运行旧配置，请使用保存的输出作为参考，并声明尚未估计旧运行之间的变化 (Sandve et al., 2013)。"
        },
        {
          vi: "Quản lý tệp theo các bước có thể thực hiện lại giúp giảm khó khăn khi thay thành viên. Lưu bản kê tài liệu, quy tắc đặt mã, phiên bản công cụ, mã xử lý và bảng lỗi dưới dạng có thể đọc ngoài phần mềm chuyên biệt. Nếu quyền sử dụng không cho phép phân phối toàn văn, chia sẻ thông tin thư mục và quy tắc để người có quyền truy cập có thể dựng lại kho. Với bộ kiểm tra công khai, có thể cung cấp phiên bản riêng cho từng đợt và dẫn đúng bản đã dùng khi báo cáo chỉ số (Wilson et al., 2017; Zenodo, n.d.).",
          en: "Managing files in reproducible steps reduces the difficulty of replacing members. Saves the documentation list, coding rules, tool versions, handler codes, and error tables in a form that can be read outside of specialized software. If usage rights do not permit full-text distribution, share bibliographic information and rules so that those with access can rebuild the repository. With a public test suite, it is possible to provide a separate version for each batch and cite the exact version used when reporting metrics (Wilson et al., 2017; Zenodo, n.d.).",
          zh: "以可重复的步骤管理文件降低了更换成员的难度。以可以在专用软件外部读取的形式保存文档列表、编码规则、工具版本、处理程序代码和错误表。如果使用权限不允许全文分发，请共享书目信息和规则，以便具有访问权限的人员可以重建存储库。通过公共测试套件，可以为每个批次提供单独的版本，并在报告指标时引用使用的确切版本 (Wilson et al., 2017; Zenodo, n.d.)。"
        },
        {
          vi: "Cuối cùng, diễn tập một yêu cầu của phản biện. Họ chọn một con số trong phần kết quả và hỏi vì sao một nghiên cứu vắng mặt. Người trả lời cần truy ngược từ dòng tổng hợp đến biểu mẫu trích xuất, quyết định đủ điều kiện, báo cáo liên quan và kết quả tìm ban đầu. Nếu không tìm được một chặng, ghi chính xác chặng nào bị thiếu. Một bản nhật ký dài ghi toàn bộ cuộc hội thoại với công cụ nhưng không chứa mã hồ sơ sẽ khó trả lời câu hỏi này hơn một bảng vài cột liên kết tốt (EQUATOR Network, n.d.).",
          en: "Finally, rehearse a review request. They picked a number from the results section and asked why a study was absent. Respondents need to trace back from the summary line to the extraction form, eligibility determination, related reports, and initial findings. If a leg cannot be found, write down exactly which leg is missing. A long log recording the entire conversation with the tool but containing no profile code will be more difficult to answer this question than a well-connected few-column table (EQUATOR Network, n.d.).",
          zh: "最后，演练审查请求。他们从结果部分挑选了一个数字，并询问为什么缺少一项研究。受访者需要从摘要行追溯到提取表、资格确定、相关报告和初步调查结果。如果找不到一条腿，请准确记下缺少哪条腿。记录与该工具的整个对话但不包含配置文件代码的长日志将比连接良好的几列表更难以回答这个问题 (EQUATOR Network, n.d.)。"
        }
      ],
      leadAnswer: {
        vi: "Để biết kết luận thay đổi vì có thêm nghiên cứu hay vì công cụ thay đổi, hãy lưu kết quả từng chặng của lần chạy cũ. Khi cập nhật, tách việc thêm dữ liệu khỏi việc đổi mô hình và kiểm tra từng thay đổi trên cùng một tập câu hỏi.",
        en: "To see if your conclusions have changed because of more research or because your tools have changed, save the leg-by-leg results of your old run. When updating, separate adding data from changing models and test each change on the same set of questions.",
        zh: "要查看您的结论是否由于更多研究或因为您的工具发生变化而发生了变化，请保存您以前运行的逐条结果。更新时，将添加数据与更改模型分开，并在同一组问题上测试每个更改。"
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
          en: "Let's say manual reading of a set of problems takes eight hours. With the new system, creating an inventory takes two hours, locating evidence takes three hours, resolving board errors takes two hours, and dealing with access issues takes another two hours. A total of nine hours, although the screen says the section search task is completed in a few seconds. If multiple questions share the same repository, the initial two hours of setup can be spread over multiple uses. Conversely, if each update requires re-reading the entire appendix, that hypothetical savings should not be included in the report. Measure tester rework times before deciding to expand.",
          zh: "假设手动阅读一组问题需要八个小时。使用新系统，创建库存需要两个小时，查找证据需要三个小时，解决板错误需要两个小时，处理访问问题需要另外两个小时。一共九个小时，虽然屏幕上显示章节搜索任务几秒钟就完成了。如果多个问题共享同一个存储库，则最初两个小时的设置可以分摊多次使用。相反，如果每次更新都需要重新阅读整个附录，则假设的节省不应包含在报告中。在决定扩展之前测量测试人员的返工时间。"
        }
      ],
      leadAnswer: {
        vi: "Trước khi đưa công cụ vào quy trình chính, hãy yêu cầu nhóm tự viết một tiêu chí để tiếp tục và một tiêu chí để dừng. Mỗi tiêu chí cần chỉ rõ người kiểm tra và dữ liệu dùng để ra quyết định. Tiết kiệm thời gian chỉ hữu ích khi nhóm biết thời gian được tiết kiệm ở khâu nào.",
        en: "Before introducing the tool into the main pipeline, ask the team to write themselves one criterion for continuing and one criterion for stopping. Each criterion should clearly identify the tester and the data used to make the decision. Saving time is only useful when the team knows where the time is saved.",
        zh: "在将该工具引入主要工作流程之前，要求团队为自己编写一项继续的标准和一项停止的标准。每个标准应清楚地标识测试人员和用于做出决策的数据。只有当团队知道时间被节省到哪里时，节省时间才有用。"
      }
    }
  ],
  words: 3578
};

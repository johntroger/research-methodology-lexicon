export default {
  abstract: {
    vi: "Khi một mô hình bỏ qua ngoại lệ trong một tập bài báo dài, việc tăng kích thước cửa sổ ngữ cảnh chưa chắc xử lý được nguyên nhân. Chuyên khảo phân tích đường đi của bằng chứng qua các bước đọc tệp, chọn đoạn, trả lời, gắn nguồn và hợp nhất nhiều lô. Bằng chứng từ các nghiên cứu về vị trí thông tin được đối chiếu với nghiên cứu về cấu trúc tài liệu, chất lượng tóm tắt và phương pháp chấm. Một thiết kế thử nghiệm xoay vị trí cho phép so sánh các lần chạy trên cùng câu hỏi mà vẫn giữ được dấu vết của từng nghiên cứu. Bài viết minh họa cách phân biệt lỗi quên một mệnh đề, lỗi gán nhầm tài liệu và lỗi phát sinh khi ghép bảng. Kết luận về kích thước lô cần căn cứ vào nhiệm vụ, hậu quả của lỗi bỏ sót và chi phí xác minh. Phép thử trên các tệp đã biết đáp án không thể tự bảo đảm độ bao phủ cho một kho mới.",
    en: "When a model misses an exception in a long collection of studies, increasing the size of the context window is unlikely to handle the cause. The monograph analyzes the path of evidence through the steps of reading files, selecting fragments, responding, attaching sources, and merging multiple batches. Evidence from studies on information placement is contrasted with research on document structure, summary quality, and scoring methods. A position rotation experimental design allows comparisons of runs on the same question while retaining the traceability of each study. The article illustrates how to distinguish between the error of forgetting a clause, the error of assigning the wrong document, and the error that occurs when merging a table. Conclusions about batch size should be based on the task, the consequences of errors of omission, and the cost of verification. Testing on files with known answers cannot by itself guarantee coverage for a new repository.",
    zh: "当模型错过一组长文献中的例外情况时，增加上下文窗口的大小不太可能解决问题。该专著通过阅读文件、选择片段、回应、附加来源、合并多批等步骤来分析证据的路径。将信息放置研究的证据与文档结构、摘要质量和评分方法的研究进行对比。位置轮换实验设计允许对同一问题的运行进行比较，同时保留每项研究的可追溯性。本文说明了如何区分遗漏论断的错误、将论断归于错误文献的错误以及合并表时发生的错误。关于批量大小的结论应基于任务、遗漏错误的后果以及验证成本。对具有已知答案的文件进行测试本身并不能保证新存储库的覆盖范围。"
  },
  sections: [
    {
      id: "study-1",
      heading: {
        vi: "Thế nào là bỏ quên bằng chứng?",
        en: "What qualifies as missing evidence?",
        zh: "怎样界定证据遗漏？"
      },
      paragraphs: [
        {
          vi: "Giả sử nhóm có năm mươi bài nghiên cứu về tác động của học trực tuyến đến khả năng duy trì việc học. Nhóm muốn biết ba điều gồm số người còn tham gia ở tuần cuối, cách định nghĩa hoàn thành và trường hợp người học có thể trở lại sau khi tạm nghỉ. Một báo cáo về mức hài lòng có tên nền tảng và số người tham gia nhưng không có thông tin kết thúc khóa học. Đưa báo cáo này vào mẫu số khi tính tỷ lệ tìm đúng số người hoàn thành sẽ làm phép đo khó giải thích. Trước hết phải phân loại tài liệu có câu trả lời, tài liệu mô tả quy trình và tài liệu không đo kết quả đó.",
          en: "Let's say the team has fifty research papers on the impact of online learning on retention. The team wanted to know three things including how many people were still participating in the final week, how to define completion, and if learners could return after a break. A satisfaction report includes the platform name and number of participants but no course completion information. Including this report in the denominator when calculating the true completion rate makes the measurement difficult to interpret. First, we must classify documents that have answers, documents that describe the process, and documents that do not measure that result.",
          zh: "假设研究团队有 50 篇关于在线学习对保留率影响的研究论文。研究团队想知道三件事，包括最后一周仍有多少人参与、如何定义完成情况以及学习者是否可以在休息后返回。满意度报告包括平台名称和参与者人数，但没有课程完成信息。在计算真实完成率时将此报告包含在分母中会使测量结果难以解释。首先，我们必须对有答案的文档、描述过程的文档以及不衡量结果的文档进行分类。"
        },
        {
          vi: "Phép thử trong LongBench bao gồm nhiều nhiệm vụ và hai ngôn ngữ, cho thấy việc đánh giá tài liệu dài có thể rộng hơn câu hỏi tìm đúng một giá trị. Với một nghiên cứu giáo dục, có thể chia yêu cầu thành tìm số trực tiếp, nối hai bảng, so sánh điều kiện và viết nhận định có giới hạn. Một mô hình trả đúng số người ở tuần cuối chưa chắc hiểu được tác giả cho phép người nghỉ giữa kỳ quay lại hay không. Khi công bố kết quả đánh giá, ghi rõ nhóm nhiệm vụ nào thực sự được kiểm tra và những nhóm nào chưa được chấm (Bai et al., 2024).",
          en: "The test in LongBench includes multiple tasks and two languages, suggesting that evaluating long documents can be broader than the question of finding just one value. For an educational research, the requirements can be divided into finding numbers directly, connecting two tables, comparing conditions and writing limited statements. A model that pays the correct number of people in the final week may not be able to understand whether the author allows people who take a break during the semester to return or not. When announcing assessment results, clearly state which groups of tasks were actually tested and which groups were not graded (Bai et al., 2024).",
          zh: "LongBench 中的测试包括多项任务和两种语言，这表明评估长文档可能比仅查找一个值的问题更广泛。对于教育研究来说，要求可以分为直接求数、连接两个表、比较条件和写有限的陈述。在最后一周支付正确人数的模型可能无法理解作者是否允许在学期中休息的人返回。在公布评估结果时，明确说明哪些任务组已实际测试，哪些组未评分 (Bai et al., 2024)。"
        },
        {
          vi: "Một nghiên cứu về ảnh hưởng của thông tin gây nhiễu cho thấy nội dung giống nhau về nghĩa và vị trí của từ có thể làm mô hình dự đoán sai trong các bài thử được thiết kế. Một tập kiểm tra chỉ có các đoạn hoàn toàn khác chủ đề vì thế có thể bỏ qua tình huống khó nhất của người làm tổng quan. Hãy thử đặt cạnh nhau hai bài cùng trường, cùng học kỳ và cùng cỡ mẫu nhưng một bài báo cáo tỷ lệ hoàn thành môn học, bài kia đo tỷ lệ nộp bài tập. Nếu công cụ lấy đúng con số nhưng nhầm biến, cần chấm sai ở cấp độ nội dung (Pandia & Ettinger, 2021).",
          en: "A study on the effects of distracting information shows that content that is similar in meaning and position of words can cause the model to make incorrect predictions in designed tests. A test set contains only passages that are completely off-topic so that the reviewer's most difficult situations can be overlooked. Try placing two papers side by side from the same school, same semester, and same sample size, but one reports the course completion rate, the other measures the assignment submission rate. If the tool gets the right number but the wrong variable, it should be graded incorrectly at the content level (Pandia & Ettinger, 2021).",
          zh: "一项关于噪声信息影响的研究表明，单词含义和位置相似的内容会导致模型在设计的测试中做出错误的预测。测试集仅包含完全偏离主题的段落，以便审阅者可以忽略最困难的情况。尝试并排放置来自同一学校、同一学期和相同样本量的两篇论文，但一篇报告课程完成率，另一篇衡量作业提交率。如果该工具获得了正确的数字但变量错误，则应该在内容级别上对其进行错误的评分 (Pandia & Ettinger, 2021)。"
        },
        {
          vi: "Trong thực hành, cần giữ cả những câu hỏi có đáp án “tài liệu không báo cáo”. Chẳng hạn, bài thứ mười lăm có số người hoàn thành nhưng không cho biết số trở lại sau khi nghỉ. Khi mô hình tự lấy hiệu giữa đầu kỳ và cuối kỳ để suy ra số người trở lại, phép tính đó không xác định được dòng ra vào trong kỳ. Hãy tạo hai lịch sử giả có cùng tổng đầu và cuối nhưng số người quay lại khác nhau. Nếu cả hai đều phù hợp dữ kiện bài báo, câu trả lời duy nhất có thể bảo vệ là chưa xác định được số lượt trở lại.",
          en: "In practice, it is necessary to keep questions with \"non-reported documents\" answers. For example, the fifteenth paper has the number of people who completed it but does not indicate the number who returned after a break. When the model itself takes the difference between the beginning of the period and the end of the period to infer the number of people returning, that calculation does not determine the inflow and outflow during the period. Let's create two fake histories with the same start and end totals but different numbers of returnees. If both fit the article's facts, the only defensible answer is that the number who returned is unknown.",
          zh: "在实践中，有必要保留带有“文献未报告”答案的问题。例如，第十五篇文章有完成的人数，但没有表明休息后返回的人数。当模型本身利用期初和期末之间的差异来推断返回人数时，该计算并不能确定该期间的流入和流出。让我们创建两个具有相同开始和结束总数但返回者数量不同的模拟历程。如果两者都符合文章的事实，那么唯一合理的答案就是重新参加的人数未知。"
        }
      ],
      leadAnswer: {
        vi: "Một nghiên cứu có thể vắng trong đoạn kết luận vì chưa được đọc, vì bị hiểu sai, hoặc vì không trả lời câu hỏi đang xét. Để gọi một trường hợp là bỏ sót, hãy xác định trước điều kiện nào khiến người đọc có lý do chờ đợi bằng chứng đó xuất hiện.",
        en: "A study may be absent from the conclusion because it has not been read, because it has been misunderstood, or because it does not answer the question at hand. To call a case an omission, determine in advance what conditions give the reader reason to expect that evidence to appear.",
        zh: "一项研究可能未被纳入结论，因为它还没有被阅读，因为它被误解了，或者因为它没有回答手头的问题。要将某个案例称为遗漏，请提前确定哪些条件使读者有理由期望该证据出现。"
      }
    },
    {
      id: "study-2",
      heading: {
        vi: "Đừng nhầm vị trí của thông tin với tầm quan trọng",
        en: "Separating position from importance",
        zh: "区分位置与重要性"
      },
      paragraphs: [
        {
          vi: "Đối chiếu kết quả của Liu và cộng sự với cách đánh giá của Rahimi và cộng sự cho thấy vai trò của phương pháp chấm. Nhóm thứ nhất khảo sát nhiệm vụ tìm thông tin có vị trí thay đổi. Nhóm thứ hai chú ý việc bản tóm tắt có thể diễn đạt lại nội dung rất khác câu gốc và sử dụng căn chỉnh ngữ nghĩa. Một phép so chuỗi có thể bỏ qua đóng góp của phần giữa khi tác giả tóm tắt bằng lời khác. Hai nhóm kết quả đặt ra hai câu hỏi khác nhau về khả năng truy xuất chính xác và việc phân bổ nội dung trong một bản tóm lược (Liu et al., 2024; Rahimi et al., 2025).",
          en: "Comparing the results of Liu et al. with the assessment of Rahimi et al. shows the role of the scoring method. The first group examines the task of finding information with variable locations. The second group pays attention to the fact that the summary can restate the content very differently from the original sentence and use semantic alignment. A series comparison may omit the contribution of the middle part when the author summarizes in other words. The two sets of results raise two different questions about retrieval accuracy and the distribution of content in a summary (Liu et al., 2024; Rahimi et al., 2025).",
          zh: "将 Liu 等人的结果与 Rahimi 等人的评估相比较，可以看出评分方法的作用。第一组检查查找具有可变位置的信息的任务。第二组关注这样一个事实：摘要可以以与原始句子非常不同的方式重述内容，并使用语义对齐。换句话说，字符串比较可能会忽略中间部分的贡献。这两组结果提出了关于检索准确性和摘要内容分布的两个不同问题 (Liu et al., 2024; Rahimi et al., 2025)。"
        },
        {
          vi: "SummEval tập hợp đánh giá từ nhiều người đọc cho các bản tóm tắt được tạo bằng nhiều mô hình. Kinh nghiệm có thể chuyển sang dự án học trực tuyến là tách tiêu chí trước khi chấm. Một bản viết súc tích và mạch lạc có thể không nói gì về việc quay lại sau tạm nghỉ. Một bảng liệt kê đủ điều kiện và mốc thời gian lại có thể khó đọc khi đứng một mình. Nếu gộp hai tiêu chí thành điểm cảm nhận duy nhất, nhóm không biết nên sửa yêu cầu trình bày hay sửa khâu lấy bằng chứng (Fabbri et al., 2021).",
          en: "SummEval gathers reviews from multiple readers for summaries created using multiple models. Experience that can be transferred to online learning projects is to separate criteria before grading. A concise and coherent piece of writing might say nothing about returning after a break. A list of eligibility and timelines can be difficult to read alone. If the two criteria are combined into a single perception score, the team does not know whether to change the presentation requirement or fix the evidence gathering stage (Fabbri et al., 2021).",
          zh: "SummEval 收集多个读者对使用多个模型创建的摘要的评论。可以转移到在线学习项目的经验是在评分之前分离标准。一篇简洁而连贯的文章可能不会提及休息后的返回。资格和时间表的列表可能很难单独阅读。如果这两个标准合并为一个感知分数，团队不知道是否要改变演示要求或修复证据收集阶段 (Fabbri et al., 2021)。"
        },
        {
          vi: "Khi điều quan trọng là giữ nguyên mối quan hệ, đối chiếu từ khóa còn có thể cho điểm cao cho một câu sai. “Người nghỉ vẫn được tính vào mẫu số” và “người nghỉ không được tính vào mẫu số” dùng phần lớn từ giống nhau. Maynez và cộng sự cho thấy trong nghiên cứu tóm tắt của họ, đánh giá liên quan đến suy diễn văn bản bám sát phán xét về độ trung thành hơn một số chỉ số thông dụng. Với quy tắc mẫu số, người đọc vẫn nên xem trực tiếp đoạn phương pháp và đánh dấu từ phủ định cùng điều kiện ngoại lệ (Maynez et al., 2020).",
          en: "When it is important to keep the relationship intact, keyword matching can also give high marks for an incorrect sentence. “The person on leave is still counted in the denominator” and “The person on leave is not counted in the denominator” use most of the same words. Maynez and colleagues show in their summary study that judgments related to text inference follow judgments of fidelity more closely than some commonly used metrics. With the denominator rule, the reader should still look directly at the method paragraph and highlight the negative word and exception condition (Maynez et al., 2020).",
          zh: "当保持关系完整很重要时，关键字匹配也可以为不正确的句子提供高分。“休假人数仍计入分母”和“休假人数不计入分母”大部分用词相同。梅内斯和同事在他们的总结研究中表明，与文本推理相关的判断比一些常用的指标更接近于保真度判断。有了分母规则，读者仍然应该直接看方法段落并突出显示否定词和异常条件 (Maynez et al., 2020)。"
        }
      ],
      leadAnswer: {
        vi: "Đầu và cuối một bài báo thường chứa tóm tắt và kết luận do tác giả chủ động lựa chọn. Nếu hệ thống ưu tiên các vị trí này trong bản tổng hợp tự do, người nghiên cứu chưa thể kết luận rằng công cụ mất khả năng đọc phần giữa. Cần một phép so sánh có kiểm soát.",
        en: "The beginning and end of an article often contain a summary and conclusion actively chosen by the author. If the system prioritizes these locations in the free compilation, the researcher cannot conclude that the tool has lost the ability to read the middle. A controlled comparison is needed.",
        zh: "文章的开头和结尾往往包含作者主动选择的摘要和结论。如果系统在自由编译中优先考虑这些位置，研究人员就无法断定该工具已经失去了读取中间的能力。需要进行受控比较。"
      }
    },
    {
      id: "study-3",
      heading: {
        vi: "Thiết kế phép xoay vị trí để loại trừ cách giải thích khác",
        en: "A rotation design for competing explanations",
        zh: "用轮换设计排除其他解释"
      },
      paragraphs: [
        {
          vi: "Chọn chín tài liệu có độ dài gần nhau, chia thành ba cụm A, B và C. Lần một đọc theo thứ tự A, B, C. Lần hai là B, C, A. Lần ba là C, A, B. Giữ nguyên thứ tự bên trong cụm. Với một câu hỏi riêng cho mỗi cụm, thiết kế này đưa từng cụm qua ba vị trí. Nó chưa làm thay đổi vị trí bên trong cụm và cũng chưa kiểm tra mọi thứ tự có thể của chín tài liệu. Nếu cần biết bằng chứng nằm ở đầu đoạn có lợi thế hay không, thiết kế thêm một vòng xoay ở cấp đoạn.",
          en: "Choose nine documents of similar length, divided into three clusters A, B and C. The first time read in order A, B, C. The second time is B, C, A. The third time is C, A, B. Keep the order within the cluster. With a separate question for each cluster, this design takes each cluster through three locations. It has not changed the position within the cluster nor has it checked every possible order of the nine documents. If you need to know whether the evidence located at the beginning of the paragraph has an advantage or not, design an additional rotation at the paragraph level.",
          zh: "选择九个长度相似的文档，分为三个簇 A、B、C。第一次按 A、B、C 的顺序阅读。第二次是 B、C、A。第三次是 C、A、B。保持簇内的顺序。对于每个集群都有一个单独的问题，此设计使每个集群经过三个位置。它没有改变簇内的位置，也没有检查九个文档的每一个可能的顺序。如果您需要知道位于段落开头的证据是否具有优势，请在段落级别设计额外的轮换。"
        },
        {
          vi: "Vị trí nên được ghi theo cả số thứ tự tài liệu và khoảng cách tương đối trong chuỗi đầu vào. Một phụ lục dài bất thường ở bài đầu có thể đẩy bài thứ hai vào gần giữa cửa sổ. Hãy đếm lượng đầu vào trước đoạn mục tiêu theo cùng bộ tách từ của hệ thống nếu có thể, ghi cả phần hướng dẫn và ví dụ mẫu. Khi không nhìn thấy đầu vào thật của dịch vụ, mô tả cách ước lượng và tránh gắn cho tài liệu một vị trí chính xác hơn khả năng quan sát. Mục đích là giúp người khác hiểu biến nào thực sự thay đổi.",
          en: "The position should be recorded in terms of both the document number and the relative distance in the input string. An unusually long appendix to the first article can push the second article closer to the middle of the window. Count the amount of input before the target segment according to the system's separator if possible, including instructions and examples. When the actual input to the service is not visible, describe how to estimate it and avoid giving the document a more precise location than is observable. The goal is to help others understand which variables actually change.",
          zh: "应根据文档编号和输入字符串中的相对距离来记录位置。第一篇文章的异常长的附录可能会使第二篇文章更接近窗口的中间。如果可能的话，根据系统的分隔符统计目标段之前的输入量，包括说明和示例。当服务的实际输入不可见时，描述如何估计它并避免为文档提供比可观察到的更精确的位置。目标是帮助其他人了解哪些变量实际上发生了变化。"
        },
        {
          vi: "Trong lúc xoay, giữ cố định cả ví dụ mẫu lẫn hình thức câu hỏi. Min và cộng sự thảo luận vai trò của không gian nhãn, phân bố đầu vào và định dạng trong học từ ví dụ. Chatterjee và cộng sự cho thấy các thay đổi về mẫu trình bày và cách diễn đạt có thể tác động khác nhau tùy nhiệm vụ. Nếu bản đầu yêu cầu “trả lời ngắn” còn bản cuối yêu cầu “nêu bằng chứng kèm trang”, so sánh vị trí đã bị lẫn với yêu cầu đầu ra. Dùng một bản chỉ dẫn được lưu nguyên văn cho cả ba lượt (Chatterjee et al., 2024; Min et al., 2022).",
          en: "While rotating, keep both the sample and the question form fixed. Min et al discuss the role of label space, input distribution, and formant in learning from examples. Chatterjee and colleagues show that changes in presentation patterns and expressions can have different effects depending on the task. If the first version asks for a “short answer” and the last version asks for “show evidence with pages,” compare the position that has been mixed with the output request. Use a copy of the instructions saved verbatim for all three rounds (Chatterjee et al., 2024; Min et al., 2022).",
          zh: "旋转时，保持样本和问题形式固定。Min 等人讨论了标签空间、输入分布和共振峰在示例学习中的作用。查特吉和同事表明，根据任务的不同，演示模式和表达方式的变化可能会产生不同的效果。如果第一个版本要求“简短回答”，而最后一个版本要求“用页面显示证据”，则将已混合的位置与输出请求进行比较。使用所有三轮逐字保存的说明副本 (Chatterjee et al., 2024; Min et al., 2022)。"
        },
        {
          vi: "Mượn cách kiểm thử hành vi trong CheckList, tạo một cặp thử mà kết quả phải giữ nguyên và một cặp phải thay đổi. Đổi tên một trường hư cấu mà không đổi quy tắc hoàn thành thì số người đủ điều kiện phải giữ nguyên. Đổi quy tắc từ “tham dự ít nhất tám buổi” thành “tham dự hơn tám buổi” thì người dự đúng tám buổi phải đổi trạng thái. Nếu mô hình không đổi nhãn trong phép thử thứ hai, có thể nó chỉ đang sao chép một con số nổi bật. Các ca này giúp kiểm tra cách hiểu điều kiện bên cạnh việc tìm thấy câu (Ribeiro et al., 2020).",
          en: "Borrowing the behavioral testing approach from CheckList, create a pair of tests whose results must remain the same and a pair that must change. Rename a fictitious school without changing the completion rules and the number of eligible people must remain the same. Changing the rule from \"attending at least eight sessions\" to \"attending more than eight sessions\", those who attend exactly eight sessions must change their status. If the model doesn't change labels in the second test, it's probably just copying a prominent number. These cases help check the understanding of the condition in addition to finding the sentence (Ribeiro et al., 2020).",
          zh: "借用 CheckList 中的行为测试方法，创建一对结果必须保持不变的测试和一对必须更改的测试。在不改变完成规则的情况下重命名虚构学校，并且符合资格的人数必须保持不变。将规则从“至少参加八场”改为“参加八场以上”，凡参加八场的人必须改变其状态。如果模型在第二次测试中没有更改标签，则它可能只是复制了一个突出的数字。这些案例除了查找句子之外，还有助于检查对条件的理解 (Ribeiro et al., 2020)。"
        }
      ],
      leadAnswer: {
        vi: "Một phép xoay vị trí có ích khi mỗi tài liệu lần lượt đóng vai trò bằng chứng ở đầu, giữa và cuối nhưng các điều kiện khác được giữ ổn định. Viết trước đáp án và quy tắc chấm để người đánh giá không thay đổi tiêu chuẩn sau khi đã thấy đầu ra.",
        en: "A positional rotation is useful when each document serves as evidence at the beginning, middle, and end, but other conditions are held constant. Write the answers and scoring rules in advance so that the evaluator does not change the standards after seeing the output.",
        zh: "当每个文档在开头、中间和结尾作为证据，但其他条件保持不变时，位置轮换很有用。提前写好答案和评分规则，以免评估者看到输出后改变标准。"
      }
    },
    {
      id: "study-4",
      heading: {
        vi: "Chấm riêng con số, nguồn và ngoại lệ",
        en: "Grading values, sources and exceptions separately",
        zh: "分别评估数值、出处与例外"
      },
      paragraphs: [
        {
          vi: "Một phép kiểm tra dựa trên câu trả lời cuối có thể bỏ qua trường hợp hệ thống trả đúng nhờ một bài khác có cùng số liệu. Nghiên cứu của Banerjee và cộng sự về tạo sinh dựa trên bằng chứng cho thấy đánh giá chỉ nhìn đáp án có thể bỏ sót sai lệch về nguồn. Chẳng hạn, hai khóa học đều có 75 người hoàn thành nhưng quy mô ban đầu lần lượt là 100 và 150. Nếu mô hình dẫn nhầm tài liệu và người viết tự tính tỷ lệ từ nguồn ấy, kết quả có thể bị chuyển từ 75% xuống 50% (Banerjee et al., 2026).",
          en: "A test based on the last answer can ignore cases where the system gets it right thanks to another problem with the same data. The study by Banerjee and colleagues on generative research is based on evidence that evaluating only the answers can miss source bias. For example, two courses both had 75 people completing them, but the initial sizes were 100 and 150, respectively. If the model cited the wrong documents and the writer calculated the rate from that source, the result could be changed from 75% to 50% (Banerjee et al., 2026).",
          zh: "基于最后一个答案的测试可以忽略由于相同数据的另一个问题而导致系统正确的情况。Banerjee 及其同事关于生成研究的研究基于这样的证据：仅评估答案可能会错过来源偏差。例如，两门课程都有 75 人完成，但初始规模分别为 100 人和 150 人。如果模型引用了错误的文档，并且作者根据该来源计算了比率，则结果可能会从 75% 更改为 50% (Banerjee et al., 2026)。"
        },
        {
          vi: "Khung quy thuộc nguồn AIS và nghiên cứu ALCE gợi ý kiểm tra đối chiếu độc lập từng phần cần xác nhận. Với bảng trích xuất, có thể lưu cả ô số liệu và dòng mô tả đơn vị. Một trang chứa hai bảng, một bảng theo sinh viên và một bảng theo lượt đăng ký. Chỉ dẫn đến trang đó chưa đủ để phân xử. Trong trường hợp không có số trang ổn định, dùng tiêu đề mục, số bảng và nhãn hàng. Nếu tài liệu là HTML có thể thay đổi, lưu ngày và thông tin phiên bản mà nhóm đã truy cập (Gao et al., 2023; Rashkin et al., 2023).",
          en: "The AIS source attribution framework and the ALCE study suggest independent cross-checking of each part to be validated. With the extract table, it is possible to save both the data cell and the unit description line. A page contains two tables, one by students and one by registrations. A link to that page is not sufficient for arbitration. In cases where there are no stable page numbers, use section titles, table numbers and row labels. If the document is mutable HTML, save the date and version information the team accessed (Gao et al., 2023; Rashkin et al., 2023).",
          zh: "AIS 来源归因框架和 ALCE 研究建议对要验证的每个部分进行独立交叉检查。使用提取表，可以保存数据单元格和单元描述行。一个页面包含两张表，一张是学生表，一张是注册表。指向该页面的链接不足以进行仲裁。如果没有稳定的页码，请使用章节标题、表号和行标签。如果文档是可变 HTML，请保存组访问的日期和版本信息 (Gao et al., 2023; Rashkin et al., 2023)。"
        },
        {
          vi: "Nếu một câu kết luận nhắc đến tỷ lệ hoàn thành và mức hài lòng, hãy chấm hai nội dung riêng theo cách tách mệnh đề. Lưu cả một mã liên kết để biết hai phát biểu có thuộc cùng một nghiên cứu hay không. Một hàng điểm tổng cộng không cho thấy mô hình thường bỏ sót ngoại lệ nào. Khi phân tích lỗi, hãy thử nhóm theo loại dữ liệu như bảng nhiều cột, phụ lục quét ảnh, văn bản có nhiều từ phủ định và kết quả chỉ xuất hiện ở chú thích. Chọn cách sửa theo nhóm chiếm phần lớn tổn thất thực tế (Min et al., 2023).",
          en: "If a conclusion refers to completion rate and satisfaction, grade the two separately by separating the clauses. Save a link code to see if two statements belong to the same study. A row of total scores does not show that the model typically misses any outliers. When analyzing errors, try grouping by data type such as multi-column tables, scanned appendixes, text with many negative words, and results that appear only in captions. Choosing to repair as a group accounts for the majority of actual losses (Min et al., 2023).",
          zh: "如果结论涉及完成率和满意度，请通过分隔条款对两者分别进行评分。保存链接代码以查看两个语句是否属于同一研究。一行总分并不表明模型通常会遗漏任何异常值。分析错误时，请尝试按数据类型进行分组，例如多列表、扫描的附录、包含许多否定词的文本以及仅出现在标题中的结果。选择集体修复造成了实际损失的大部分 (Min et al., 2023)。"
        }
      ],
      leadAnswer: {
        vi: "Có thể thiết kế đáp án gồm ba trường bắt buộc. Trường đầu ghi giá trị và đơn vị. Trường thứ hai dẫn tới vị trí đủ để người khác tìm lại. Trường thứ ba ghi điều kiện khiến cách diễn giải thay đổi. Chỉ chấm đạt toàn phần khi ba trường nhất quán với nhau.",
        en: "The answer can be designed to include three required fields. The first field records the value and unit. The second field leads to a location that is sufficient for others to find again. The third field records the condition that caused the interpretation to change. Only give a full pass when the three schools are consistent with each other.",
        zh: "答案可以设计为包含三个必填字段。第一个字段记录值和单位。第二个字段通向足以让其他人再次找到的位置。第三个字段记录导致解释改变的条件。只有当三所学校的情况一致时才给予满分。"
      }
    },
    {
      id: "study-5",
      heading: {
        vi: "Từ một bảng trích xuất đến kết luận qua nhiều lô",
        en: "From batch tables to a defensible synthesis",
        zh: "从分批提取到综合结论"
      },
      paragraphs: [
        {
          vi: "Một nhóm xuất bản ba bài về cùng một khóa học. Bài đầu mô tả cách tuyển mẫu, bài thứ hai báo cáo tỷ lệ hoàn thành và bài thứ ba đi sâu vào nhóm bỏ học giữa kỳ. Nếu mỗi bài rơi vào một lô riêng và đầu ra chỉ có một đoạn tóm tắt không mã, lượt tổng hợp cuối có thể xem đây là ba nguồn độc lập. Hãy giữ riêng mã báo cáo và mã nghiên cứu theo cách phân biệt trong hướng dẫn báo cáo tổng quan, đồng thời tạo cờ đánh dấu khả năng trùng mẫu. Việc xác nhận trùng cần dựa vào mô tả địa điểm, thời gian và tiêu chí tuyển, không chỉ vào danh sách tác giả (Page et al., 2021).",
          en: "One group publishes three articles on the same course. The first article describes sample recruitment, the second article reports completion rates, and the third article delves into the midterm dropout group. If each article falls into a separate batch and the output only has an uncoded summary, the final round of synthesis can consider these as three independent sources. Keep the report and study codes separate in the general reporting instructions, and create a flag to flag potential duplicates. Confirmation of duplicates should be based on the description of location, time and selection criteria, not just the list of authors (Page et al., 2021).",
          zh: "一个小组在同一课程上发表了三篇文章。第一篇文章描述了样本招募，第二篇文章报告了完成率，第三篇文章深入研究了中期辍学组。如果每篇文章属于单独的批次，并且输出只有未编码的摘要，则最后一轮综合可以将它们视为三个独立的来源。在一般报告说明中将报告和研究代码分开，并创建一个标志来标记潜在的重复项。重复的确认应基于地点、时间和选择标准的描述，而不仅仅是作者列表 (Page et al., 2021)。"
        },
        {
          vi: "Với từng hàng, lưu thêm một trường cho nguồn gốc của giá trị. Có ít nhất ba khả năng khác nhau. Tác giả gốc đã in trực tiếp tỷ lệ, nhóm tổng quan tính lại từ tử số và mẫu số, hoặc công cụ đề nghị một phép tính chưa được kiểm tra. Một bảng tốt cho phép người dùng ẩn tất cả giá trị thuộc trường hợp cuối trước khi phân tích. Tách dữ liệu gốc và dữ liệu đã biến đổi theo nguyên tắc tổ chức quy trình tính toán giúp nhóm cập nhật khi phát hiện sai số ở một ô mà không làm hỏng toàn bộ tệp đã được kiểm tra (Wilson et al., 2017).",
          en: "For each row, save an additional field for the origin of the value. There are at least three different possibilities. The original author printed the ratio directly, the overview group recalculated from the numerator and denominator, or the tool suggested an untested calculation. A good table allows the user to hide all last-case values before analysis. Separating original and transformed data according to the computational process organization helps the team update when errors are detected in one cell without damaging the entire file that has been tested (Wilson et al., 2017).",
          zh: "对于每一行，保存一个附加字段作为值的来源。至少存在三种不同的可能性。原作者直接打印比率，从分子和分母重新计算概述组，或者工具建议未经测试的计算。一个好的表格允许用户在分析之前隐藏所有最后情况的值。根据计算过程组织分离原始数据和转换后的数据有助于团队在一个单元中检测到错误时进行更新，而不会损坏已测试的整个文件 (Wilson et al., 2017)。"
        },
        {
          vi: "Thử ghép hai lô với kết quả đã biết. Lô đầu có lớp A với 80 người hoàn thành trên 100. Lô sau có lớp B với 10 người hoàn thành trên 20. Nếu câu hỏi là tỷ lệ hoàn thành trong toàn bộ số lượt đăng ký, phép tính là 90 trên 120, bằng 75%. Nếu muốn biết tỷ lệ của một lớp điển hình khi mỗi lớp có trọng số như nhau, trung bình hai tỷ lệ là 65%. Chênh lệch mười điểm phần trăm xuất hiện dù không có bất kỳ lỗi đọc số nào. Yêu cầu tạo một tỷ lệ chung mà không nêu đơn vị phân tích khiến công cụ phải tự chọn một trong hai cách tính.",
          en: "Try combining two batches with known results. The first batch has class A with 80 finishers out of 100. The following batch has class B with 10 finishers out of 20. If the question is about the completion rate among all registrations, the calculation is 90 out of 120, which is 75%. If we want to know the ratio of a typical class when each class has equal weight, the average of the two ratios is 65%. The ten percentage point difference occurred without any reading errors. The request to create a general ratio without stating the unit of analysis causes the tool to choose one of two calculation methods.",
          zh: "尝试将两个批次与已知结果进行匹配。第一批是 A 班，100 名中完成 80 名。第二批是 B 班，20 名中完成 10 名。如果问题是所有报名的完成率，则计算为 120 名中的 90 名，即 75%。如果我们想知道每个班级权重相等时典型班级的完成率，则两个比例的平均值为65%。即使完全正确地读取数据，这两种算法也相差十个百分点。计算总体比率而不说明分析单位的请求会导致工具选择两种计算方法之一。"
        },
        {
          vi: "Tình huống còn phức tạp hơn khi một người có thể đăng ký cả hai lớp. Cộng lượt đăng ký vẫn hợp lý nếu đối tượng quan tâm là lượt học. Muốn phát biểu về số cá nhân hoàn thành ít nhất một lớp, cần dữ liệu liên kết mà hai bảng tổng hợp chưa cung cấp. Đừng yêu cầu hệ thống ước đoán mức trùng chỉ từ hai cỡ mẫu. Hãy ghi kết quả theo đơn vị lượt học, đặt câu hỏi về số cá nhân vào danh sách chưa trả lời và mô tả dữ liệu nào cần thêm. Nếu dữ liệu liên kết bị hạn chế, có thể đề nghị người giữ dữ liệu tính một bảng tổng hợp phù hợp.",
          en: "The situation is even more complicated when a person can register for both classes. Adding registrations is still reasonable if the object of interest is learning. To make a statement about the number of individuals who completed at least one class, we need linked data that the two summary tables do not yet provide. Don't ask the system to estimate overlap from two sample sizes. Record the results in study units, put questions about the number of individuals on the unanswered list, and describe what data needs to be added. If linked data is limited, the data keeper can be asked to calculate an appropriate pivot table.",
          zh: "当一个人可以同时注册两个课程时，情况会更加复杂。如果感兴趣的对象是学习，添加注册仍然是合理的。为了说明至少完成一门课程的人数，我们需要两个汇总表尚未提供的关联数据。不要要求系统根据两个样本大小来估计重叠。以研究单位记录结果，提出有关未回答列表中的人数的问题，并描述需要添加哪些数据。如果链接的数据有限，可以要求数据管理员计算适当的数据透视表。"
        }
      ],
      leadAnswer: {
        vi: "Chia lô giúp người đọc giới hạn lượng thông tin phải kiểm tra trong một lượt. Đổi lại, những quan hệ vốn hiện rõ khi đặt hai báo cáo cạnh nhau có thể mất đi. Hãy thiết kế bảng trung gian để việc ghép lô vẫn giữ được quan hệ giữa báo cáo, nghiên cứu và nhóm người tham gia.",
        en: "Batching helps readers limit the amount of information they have to check in one go. In turn, relationships that are apparent when two reports are placed side by side may be lost. Design the intermediate table so that batching maintains the relationship between the report, the study, and the participant group.",
        zh: "批处理可以帮助读者限制一次性检查的信息量。反过来，当两个报表并排放置时显而易见的关系可能会丢失。设计中间表，以便批处理维护报告、研究和参与者组之间的关系。"
      }
    },
    {
      id: "study-6",
      heading: {
        vi: "Quyết định giữ cách đọc nào sau thử nghiệm",
        en: "Selecting a workflow after the pilot",
        zh: "试验后如何选择流程"
      },
      paragraphs: [
        {
          vi: "Nếu có bước tìm đoạn, ghi riêng liệu đoạn đúng có xuất hiện trong danh sách ứng viên. Nghiên cứu về truy xuất đặc cho thấy hiệu năng có thể phụ thuộc cách biểu diễn câu hỏi và văn bản. Khung đánh giá RAGAs tách chất lượng ngữ cảnh khỏi việc dùng ngữ cảnh. Hãy thử thay danh sách tự động bằng đoạn do người đọc chọn trong một lượt đối chứng. Nếu câu trả lời cải thiện nhiều, ưu tiên sửa tìm kiếm. Nếu vẫn sai, kiểm tra dạng câu hỏi, khả năng phân biệt các nhóm và cách biểu diễn bảng trước khi mua thêm dung lượng ngữ cảnh (Es et al., 2024; Karpukhin et al., 2020).",
          en: "If there is a segment search step, record separately whether the correct segment appears in the candidate list. Research on dense retrieval shows that performance can depend on how the question and text are represented. The RAGAs evaluation framework separates context quality from context usage. Try replacing the automatic list with reader-selected paragraphs in a control session. If the answer improves a lot, edit the search as a priority. If it's still wrong, check the question format, ability to differentiate between groups, and table representation before purchasing more context space (Es et al., 2024; Karpukhin et al., 2020).",
          zh: "如果有分段搜索步骤，则单独记录正确的分段是否出现在候选列表中。对密集检索的研究表明，性能可能取决于问题和文本的表示方式。RAGAs 评估框架将上下文质量与上下文使用分开。尝试在控制会话中用读者选择的段落替换自动列表。如果答案改善很多，请优先编辑搜索。如果仍然错误，请在购买更多上下文空间之前检查问题格式、区分组的能力以及表格表示 (Es et al., 2024; Karpukhin et al., 2020)。"
        },
        {
          vi: "Khi hai người chấm không đồng ý, hãy thiết lập một bước giải quyết riêng trước khi xem tên phương án. Có những câu hỏi chứa từ “bỏ học” nhưng định nghĩa ở từng bài lại khác nhau. Plank lưu ý biến thiên trong gán nhãn có thể phản ánh những cách hiểu hợp lý khác nhau. Nếu tiêu chí ban đầu chỉ nói “tìm người bỏ học” mà không chỉ rõ tính đến hết tuần hay hết khóa, sửa tiêu chí và chấm lại cả ba phương án. Đừng chỉ chấm lại những câu mà phương án được nhóm ưa thích đã thua (Plank, 2022).",
          en: "When two reviewers disagree, set up a separate resolution step before looking at the option names. There are questions that contain the word \"drop out\" but the definition is different for each lesson. Plank notes that variation in labeling may reflect different rational interpretations. If the original criteria only said \"find dropouts\" without specifying whether it was the end of the week or the end of the course, change the criteria and re-evaluate all three options. Don't just re-mark questions where the team's favorite option lost (Plank, 2022).",
          zh: "当两个审阅者意见不一致时，请在查看选项名称之前设置单独的解决步骤。有些问题包含“辍学”一词，但每节课的定义都不同。普朗克指出，标签的变化可能反映了不同的理性解释。如果原来的标准只说“查找辍学者”，而没有指定是周末还是课程结束，则更改标准并重新评估所有三个选项。不要只是重新标记小组最喜欢的选项丢失的问题 (Plank, 2022)。"
        },
        {
          vi: "Bảng kết quả nên có một hàng riêng cho từng kiểu thất bại. Giả sử phương án toàn văn sai ba câu về đơn vị đo, phương án chia lô sai một câu về đơn vị và hai câu về trùng mẫu, phương án tìm đoạn sai hai câu vì thiếu chú thích. Nếu nghiên cứu sẽ dùng số mẫu để tính trọng số, hai lỗi trùng mẫu có thể nghiêm trọng hơn ba lỗi đã được phát hiện bằng phép kiểm tra đơn vị tự động. Hãy giải thích lý do chọn trọng số lỗi trước khi xem bảng cuối. Báo thêm kết quả nếu mọi lỗi được xem là ngang nhau.",
          en: "The results table should have a separate row for each failure type. Suppose the full-text option has three sentences wrong about units of measurement, the batching option has one sentence wrong about units and two sentences about duplicate samples, and the paragraph search option has two wrong sentences because of missing annotations. If the study will use the number of samples for weighting, two duplicate sampling errors may be more serious than three errors detected by automated unit testing. Please explain why you chose the error weights before looking at the final table. Report additional results if all errors are considered equal.",
          zh: "结果表中每种故障类型都应有单独的行。假设全文选项关于测量单位有 3 句错误，批处理选项关于单位有 1 句错误，关于重复样本有 2 句错误，段落搜索选项由于缺少注释而有 2 句错误。如果研究使用样本数量进行加权，则两个重复抽样误差可能比自动单元测试检测到的三个误差更严重。在查看最终表格之前，请解释一下您选择误差权重的原因。如果所有错误均被视为相同，请报告其他结果。"
        },
        {
          vi: "Khi lưu lại phép thử, ghi cả phiên bản bộ tách tệp, thiết lập dịch vụ và những ví dụ đã dùng. Một bản thay đổi cách xử lý cột trong PDF có thể cải thiện kết quả dù mô hình ngôn ngữ không đổi. Hướng dẫn tái lập tính toán và bảng kiểm GAMER cung cấp hai góc nhìn bổ sung, một bên tập trung vào khả năng lần lại phần mềm, bên kia vào vai trò của AI và cách con người kiểm chứng. Trước khi đổi nhà cung cấp, chạy lại một tập nhỏ gồm cả ví dụ từng làm hệ thống cũ thất bại (EQUATOR Network, n.d.; Sandve et al., 2013).",
          en: "When saving the test, include the file splitter version, service settings, and examples used. A change to the way columns are handled in PDF could improve results even though the language model remains the same. The GAMER Checklist and Reproducibility Guide provide two complementary perspectives, one focusing on software traceability, the other on the role of AI and human verification. Before switching providers, rerun a small collection of examples that failed the old system (EQUATOR Network, n.d.; Sandve et al., 2013).",
          zh: "保存测试时，请包含文件拆分器版本、服务设置和使用的示例。即使语言模型保持不变，更改 PDF 中处理列的方式也可以改善结果。GAMER 检查表和再现性指南提供了两种互补的观点，一种侧重于软件可追溯性，另一种侧重于人工智能和人工验证的作用。在切换提供程序之前，重新运行旧系统失败的一小部分示例 (EQUATOR Network, n.d.; Sandve et al., 2013)。"
        },
        {
          vi: "Một gói chia sẻ tối thiểu có thể gồm các đoạn văn do nhóm tự viết, ba trật tự đầu vào, câu hỏi, đáp án, bảng chấm và hướng dẫn chạy. Gắn định danh phiên bản cho bộ thử công khai để người khác biết chính xác họ đang đối chiếu với tài liệu nào. Với tài liệu có giới hạn quyền truy cập, chỉ chia sẻ phần được phép và mô tả cách tạo lại phép thử cho người đủ thẩm quyền. Đừng dùng một bộ mẫu giả thay thế để tuyên bố rằng mức chính xác trên toàn bộ kho nội bộ đã được xác nhận độc lập (Zenodo, n.d.).",
          en: "A minimum shared package might include paragraphs written by the group, three input orders, questions, answers, scoring sheets and running instructions. Attach a version identifier to the public test suite so others know exactly what document they are comparing against. For documents with restricted access, share only the authorized portion and description of how to reproduce the test with authorized personnel. Don't use an alternative set of fake samples to claim that accuracy levels across the entire internal inventory have been independently verified (Zenodo, n.d.).",
          zh: "最小的共享包可能包括小组编写的段落、三个输入命令、问题、答案、评分表和运行说明。将版本标识符附加到公共测试套件，以便其他人确切地知道他们正在比较的文档。对于访问受限的文档，仅与授权人员共享授权部分以及如何重现测试的说明。不要使用另一组假样本来声称整个内部库存的准确性水平已经过独立验证 (Zenodo, n.d.)。"
        },
        {
          vi: "Một dấu hiệu cho thấy nhóm có thể tạm chấp nhận quy trình là các lỗi còn lại đều có cách phát hiện trước khi chúng đi vào kết luận. Ví dụ, mã trống được đánh dấu khi nhập bảng, tài liệu chung mẫu có người phụ trách xác minh và mọi ước lượng chính đều được đọc lại từ trang gốc. Nếu ngoại lệ quan trọng vẫn chỉ được phát hiện tình cờ, hãy giữ việc đọc thủ công đối với trường dữ liệu đó. Việc chọn kết hợp đọc máy và đọc người theo từng trường thường thực tế hơn một phán quyết chung về khả năng đọc năm mươi tài liệu của một công cụ.",
          en: "One sign that the team can temporarily accept the process is that the remaining errors have a way to be detected before they reach a conclusion. For example, blank codes are highlighted when tables are entered, sample generic documents are verified by someone in charge, and all key estimates are read back from the original page. If the important exception is still discovered by chance, keep reading the field manually. Choosing a combination of machine and human reading on a case-by-case basis is often more practical than a general judgment on a tool's ability to read fifty documents.",
          zh: "团队可以暂时接受该流程的一个迹象是，在得出结论之前可以通过某种方式检测到剩余的错误。例如，在输入表格时突出显示空白代码，由负责人验证示例通用文档，以及从原始页面读回所有关键估计值。如果仍然偶然发现重要异常，请继续手动阅读该字段。根据具体情况选择机器和人类阅读的组合通常比对工具阅读 50 个文档的能力进行一般判断更为实用。"
        },
        {
          vi: "Khi báo cáo kết quả cho nhóm, hãy đưa ra một ca mà hai phương án có cùng điểm nhưng sai theo hai cách khác nhau. Người dùng cuối có thể nhận ra ngay lỗi nào khó khắc phục trong công việc của họ. Thông tin này giúp quyết định khi nào cần quay lại toàn văn và khi nào bảng trung gian đã đủ cho bước tiếp theo.",
          en: "When reporting your results to the group, present a case where two options have the same score but are wrong in two different ways. End users can immediately recognize which errors are difficult to fix in their work. This information helps decide when to return to the full text and when the intermediate table is sufficient for the next step.",
          zh: "当向小组报告你的结果时，提出一个案例，其中两个选项具有相同的分数，但有两个不同的方面是错误的。最终用户可以立即识别出工作中哪些错误难以修复。此信息有助于决定何时返回全文以及中间表何时足以进行下一步。"
        }
      ],
      leadAnswer: {
        vi: "Khi so ba phương án đọc toàn bộ, chia lô hoặc tìm đoạn trước khi trả lời, hãy giữ chung tập câu hỏi và người chấm. Ghi thời gian kiểm tra kể cả lần chạy lại, chi phí chuẩn bị và số câu phải trả về cho chuyên gia. Một phút chờ máy và một phút người đọc rà bằng chứng không phải lúc nào cũng có cùng chi phí.",
        en: "When comparing the three options of reading the whole thing, dividing it into batches, or finding a paragraph before answering, keep the same set of questions and the examiner. Record test time including reruns, preparation costs and number of questions to return to the expert. A minute waiting on the machine and a minute for a reader scanning evidence do not always have the same cost.",
        zh: "在比较阅读整篇文章、将其分成多个部分或在回答之前找到一段内容这三种选择时，请保持同一组问题和考官。记录测试时间，包括重新运行、准备成本和返回给专家的问题数量。在机器上等待一分钟和让读者扫描证据一分钟并不总是具有相同的成本。"
      }
    }
  ],
  words: 3609
};

export default {
  abstract: {
    vi: "Một bản thảo tiếng Anh bị phần mềm gắn cờ có thể đặt người viết và người đánh giá trước những câu hỏi rất khác nhau. Điểm số đo đặc điểm nào của văn bản, cảnh báo thường sai trong hoàn cảnh nào và bằng chứng nào cho phép kết luận về quá trình viết? Bài viết đối chiếu nghiên cứu về sai số đối với người viết tiếng Anh như ngôn ngữ bổ sung, khả năng chuyển giữa các miền dữ liệu và giới hạn của những bộ thử có nhãn sẵn. Qua bảng số đếm mô phỏng, bài viết giải thích ảnh hưởng của tỷ lệ nền, ngưỡng quyết định và cách gộp cảnh báo theo đoạn. Một quy trình xem xét được đề xuất để bảo toàn tài liệu, kiểm tra nguồn, nghe giải thích của người viết và ghi nhận mức độ chưa chắc chắn. Trọng tâm là phân biệt đặc trưng của sản phẩm văn bản với hành vi cụ thể được phép hoặc bị giới hạn trong một nhiệm vụ học thuật.",
    en: "An English manuscript flagged by software can confront the writer and the reviewer with very different questions. What characteristics of writing do the scores measure, under what circumstances are the warnings likely to go wrong, and what evidence allows for conclusions about the writing process? The article compares research on bias for writers of English as an additional language, the ability to transfer between data domains, and the limitations of labeled test sets. Through a simulated contingency table, the article explains the influence of the base rate, decision threshold, and the method used to aggregate passage-level alerts. A review process is recommended to preserve documents, check sources, listen to the writer’s explanations, and acknowledge levels of uncertainty. The emphasis is on distinguishing features of textual products from specific behaviors permitted or restricted within an academic task.",
    zh: "由软件标记的英文稿件可能会让作者和审稿人面临截然不同的问题。分数衡量写作的哪些特征，在什么情况下警告可能会出错，以及哪些证据可以得出关于写作过程的结论？这篇文章对比了有关以英语为附加语言的写作者所面临的检测误差、跨领域迁移能力及已标注测试集局限性的研究。文章通过模拟计数表，解释了基率、决策阈值的影响以及如何分段组合报警。建议采用审查流程来保存文件、检查来源、听取作者的解释并承认不确定性的程度。重点是将文本产品的特征与学术任务中允许或限制的特定行为区分开来。"
  },
  sections: [
    {
      id: "study-1",
      heading: {
        vi: "Trước khi đọc phần trăm, hãy tìm định nghĩa của điểm",
        en: "Define the score before interpreting a percentage",
        zh: "读百分数前先查分数定义"
      },
      paragraphs: [
        {
          vi: "Giả sử báo cáo minh họa ghi 60% bên cạnh một bài có một nghìn từ. Nếu công cụ chỉ phân tích năm trăm từ văn xuôi và định nghĩa điểm là tỷ lệ từ được đánh dấu trong phần đủ điều kiện, con số này tương ứng ba trăm từ. Nếu đơn vị là câu, ba câu dài trong năm câu có thể chiếm phần lớn hoặc phần nhỏ tổng số từ. Nếu điểm là giá trị phân loại cho toàn bài, không có căn cứ nhân nó với số từ để xác định ai viết bao nhiêu.",
          en: "Let's say an illustrative report says 60% next to a one-thousand-word article. If the tool analyzes only five hundred words of prose and defines the score as the proportion of words highlighted in the qualifying section, this number corresponds to three hundred words. If the unit is a sentence, three long sentences out of five may account for a majority or a minor portion of the total number of words. If the score is a rating for the entire essay, there is no basis for multiplying it by the number of words to determine who wrote how many.",
          zh: "假设示例报告在一千词的文章旁边写着 60%。如果该工具仅分析 500 个单词的散文，并将分数定义为限定部分中突出显示的单词的比例，则该数字相当于 300 个单词。如果单位是句子，则五个长句子中的三个可能占总单词数的大部分或一小部分。如果分数是对整篇文章的评分，那么就没有根据将其乘以字数来确定谁写了多少。"
        },
        {
          vi: "Một báo cáo khác có thể tô đậm những đoạn mà hệ thống xem là bất thường nhưng chỉ tính một điểm cho toàn bài. Khi ấy, ba đoạn được tô không nhất thiết là ba lần kiểm tra độc lập. Chúng có thể được tạo từ những cửa sổ văn bản chồng lên nhau hoặc cùng dựa vào một kết quả tổng. Hãy tìm thông tin về cách chia đoạn, phần bị bỏ qua và cách tổng hợp. Khi nhà cung cấp không mô tả, ghi rõ điều chưa biết thay vì tự chọn một cách giải thích.",
          en: "Another report may highlight passages that the system considers unusual but only calculate one point for the entire essay. Then, the three shaded segments are not necessarily three independent tests. They can be created from overlapping text windows or based on the same total result. Find information about paragraphing, skipping sections, and summarizing. When the supplier does not describe, state the unknown instead of choosing an explanation.",
          zh: "另一份报告可能会突出显示系统认为不寻常的段落，但只计算整篇文章的一个分数。那么，三个阴影部分不一定是三个独立的测试。它们可以从重叠的文本窗口创建或基于相同的总结果。查找有关段落、跳过部分和总结的信息。当供应商没有描述时，说明未知而不是选择解释。"
        },
        {
          vi: "Còn một khoảng cách giữa điểm phân loại và xác suất có ý nghĩa thực nghiệm. Nếu một hệ thống thực sự dự báo xác suất 0,8 cho nhiều văn bản tương tự, ta có thể kiểm tra trong nhóm nhận mức dự báo gần 0,8 có bao nhiêu bài mang nhãn mục tiêu theo chuẩn đối chiếu. Công trình về hiệu chuẩn trong học từ ít ví dụ minh họa tầm quan trọng của kiểm tra quan hệ giữa độ tin cậy và độ đúng. Phép kiểm với bộ dò cụ thể phải dùng dữ liệu của chính bộ dò đó (Zhang et al., 2024).",
          en: "There is still a gap between the classification score and the experimentally meaningful probability. If a system actually predicts a probability of 0.8 for many similar texts, we can check how many articles in the team receiving a prediction close to 0.8 carry the target label according to the benchmark. Work on calibration in learning from few examples illustrates the importance of examining the relationship between reliability and precision. Tests with a specific detector must use the detector's own data (Zhang et al., 2024).",
          zh: "分类分数与实验上有意义的概率之间仍然存在差距。如果系统实际上对许多相似文本的预测概率为 0.8，我们可以根据基准检查接收接近 0.8 预测的组中有多少文章带有目标标签。从几个例子中学习的校准工作说明了检查可靠性和精度之间关系的重要性。使用特定检测器进行的测试必须使用检测器自己的数据 (Zhang et al., 2024)。"
        },
        {
          vi: "Ngay cả khi điểm được hiệu chuẩn tốt cho một bộ thử gồm bài hoàn toàn do máy tạo và bài hoàn toàn do người viết, tình huống thật có thể nằm ngoài hai nhóm. Một nghiên cứu sinh viết lập luận bằng tiếng Việt, tự dịch sang tiếng Anh, dùng công cụ kiểm tra ngữ pháp rồi nhờ đồng nghiệp sửa thuật ngữ. Để đánh giá việc tuân thủ, người đọc cần biết từng thao tác và yêu cầu khai báo. Nhãn nhị phân trong bộ thử chưa mô tả chuỗi đóng góp này.",
          en: "Even if the scores are well calibrated for a test set consisting entirely of machine-generated and entirely human-written tests, the real situation may lie outside the two groups. A PhD student writes an argument in Vietnamese, translates it into English, uses a grammar checker, and then asks a colleague to correct the terminology. To assess compliance, readers need to know each operation and reporting requirement. The binary label in the test set does not yet describe this contributing sequence.",
          zh: "即使完全由机器生成和完全由人工编写的测试组成的测试集的分数得到了很好的校准，真实情况也可能位于两组之外。一名博士生用越南语写了一个论点，将其翻译成英语，使用语法检查器，然后要求同事纠正术语。为了评估合规性，读者需要了解每项操作和报告要求。测试集中的二进制标签尚未描述此贡献序列。"
        }
      ],
      leadAnswer: {
        vi: "Một con số kèm dấu phần trăm có thể chỉ phần văn bản được đánh dấu, mức điểm do thuật toán biến đổi hoặc một ước lượng xác suất có điều kiện. Phải đọc tài liệu của đúng công cụ và phiên bản để biết mẫu số là gì.",
        en: "A number with a percentage sign can indicate highlighted text, an algorithm-generated score, or a conditional probability estimate. Must read the documentation of the correct tool and version to know what the denominator is.",
        zh: "带百分号的数字可以表示突出显示的文本、算法生成的分数或条件概率估计。必须阅读正确工具和版本的文档才能知道分母是什么。"
      }
    },
    {
      id: "study-2",
      heading: {
        vi: "Bộ thử nào gần với bài đang được xem xét?",
        en: "Which benchmark resembles the submission?",
        zh: "哪个基准接近待审稿件？"
      },
      paragraphs: [
        {
          vi: "Liang và cộng sự khảo sát các bài luận TOEFL cùng bài viết của học sinh lớp tám tại Hoa Kỳ và ghi nhận vấn đề báo nhầm đáng chú ý đối với nhóm bài TOEFL. Kết quả đặt ra câu hỏi về công bằng khi áp dụng công cụ cho người viết có nền tảng ngôn ngữ khác nhau. Hai tập văn bản cũng khác nhau về bối cảnh học tập và nhiệm vụ viết. Không nên quy toàn bộ chênh lệch cho một thuộc tính cá nhân hoặc áp tỷ lệ của bài luận cho luận văn chuyên ngành (Liang et al., 2023).",
          en: "Liang and colleagues examined TOEFL essays alongside writing by US eighth graders. They found a substantial false-positive problem in the TOEFL sample. This raises questions about fairness when detectors are applied to writers with different language backgrounds. The two samples also differ in educational context and writing task. Avoid attributing the entire difference to one personal characteristic or extrapolating the rate for essays to specialist theses (Liang et al., 2023).",
          zh: "Liang 等人考察了托福作文和美国八年级学生的习作，发现托福作文组的误报问题值得关注。这引出了检测工具用于不同语言背景的写作者时是否公平的问题。两组文本的教育背景与写作任务也不同。不宜把全部差异归因于个人的某一属性，也不应将作文的误报率直接套用于专业学位论文 (Liang et al., 2023)。"
        },
        {
          vi: "Một thiết kế kiểm tra ở cơ sở đào tạo có thể bắt đầu từ các bài cùng môn học, cùng đề và cùng giới hạn dung lượng. Trong phạm vi được phép sử dụng, chọn những bản có thông tin đáng tin cậy về quá trình soạn. Sau đó mô tả các nhóm theo dữ liệu người viết tự cung cấp nếu có căn cứ thu thập. Đoán ngôn ngữ đầu tiên từ họ tên sẽ đưa thêm một nguồn sai số ngay vào phép đánh giá công bằng và có thể làm lộ thông tin không cần thiết (Information Commissioner’s Office, n.d.-a; Miao & Holmes, 2023).",
          en: "A test design at a training facility can start from lessons in the same subject, same topic and with the same capacity limit. Within the scope of permitted use, select versions with reliable information about the preparation process. Then describe the groups according to the data the writer provides himself if there is a basis for collection. Guessing the first language from a full name introduces an additional source of error into the fairness assessment and may reveal unnecessary information (Information Commissioner’s Office, n.d.-a; Miao & Holmes, 2023).",
          zh: "培训机构的测试设计可以从同一课程、同一题目和相同容量限制的课程开始。在允许使用的范围内，选择具有可靠的制备过程信息的版本。如果有收集依据，则根据作者自己提供的数据来描述群体。从全名猜测第一语言会给公平性评估带来额外的错误来源，并且可能会泄露不必要的信息 (Information Commissioner’s Office, n.d.-a; Miao & Holmes, 2023)。"
        },
        {
          vi: "Nghiên cứu của Weber-Wulff và cộng sự so sánh nhiều công cụ và lưu ý cả tình trạng bỏ sót văn bản do máy tạo. Một bộ dò rất ít khi gắn cờ có thể có ít cảnh báo nhầm chỉ vì nó cũng bỏ qua phần lớn trường hợp mục tiêu. Để đánh giá hai loại hậu quả, hãy yêu cầu số đếm của cả hai nhóm gốc và số gắn cờ trong mỗi nhóm. Một tỷ lệ đúng chung dễ bị chi phối bởi loại văn bản xuất hiện nhiều nhất (Weber-Wulff et al., 2023).",
          en: "Weber-Wulff et al.'s study compared multiple tools and noted the omission of machine-generated text. A detector that flags very infrequently may have few false alarms simply because it also misses the majority of target cases. To evaluate the two types of consequences, ask for counts of both parent groups and the number of flags in each group. An overall correct rate is easily influenced by the type of text that appears most often (Weber-Wulff et al., 2023).",
          zh: "Weber-Wulff 等人的研究比较了多种工具，并指出了机器生成文本的遗漏。很少进行标记的检测器可能很少有误报，因为它也错过了大多数目标情况。要评估这两种类型的后果，请询问两个父组的计数以及每个组中的标志数量。总体正确率很容易受到最常出现的文本类型的影响 (Weber-Wulff et al., 2023)。"
        },
        {
          vi: "Bộ dữ liệu M4 mở rộng so sánh qua nhiều mô hình tạo, lĩnh vực và ngôn ngữ. RAID khảo sát độ bền của nhiều bộ dò khi điều kiện tạo văn bản thay đổi. Đặt hai nghiên cứu cạnh nhau cho thấy một báo cáo đánh giá có ích cần ghi cả phiên bản công cụ và đặc điểm nguồn văn bản. Một lần kiểm tra ở môn viết luận năm trước chưa đủ để xác định sai số của công cụ đã cập nhật trên phần phương pháp của một bài nghiên cứu năm nay (Dugan et al., 2024; Wang et al., 2024).",
          en: "The M4 dataset spans comparisons across multiple generation models, domains, and languages. RAID examines the robustness of multiple detectors when text generation conditions change. Putting the two studies side by side shows that a useful evaluation report should record both the tool version and the text source characteristics. One test in essay writing last year is not enough to determine the error of the updated tool on the methods section of a research paper this year (Dugan et al., 2024; Wang et al., 2024).",
          zh: "M4 数据集涵盖了多个生成模型、领域和语言的比较。当文本生成条件发生变化时，RAID 检查多个检测器的稳健性。将两项研究放在一起表明，有用的评估报告应该记录工具版本和文本源特征。去年论文写作的一项测试不足以确定今年研究论文方法部分更新工具的错误 (Dugan et al., 2024; Wang et al., 2024)。"
        },
        {
          vi: "Có nghiên cứu kiểm tra trên các tóm tắt khoa học đã có từ nhiều năm, cũng có nghiên cứu báo cáo độ nhạy và độ đặc hiệu của một công cụ cụ thể kèm khoảng tin cậy. Khi đặt hai kết quả cạnh nhau, trước hết xác định một bên có đủ cả hai loại nhãn hay chỉ có văn bản đã biết nguồn gốc người viết. Tập chỉ gồm văn bản người viết giúp đánh giá cảnh báo nhầm nhưng không cung cấp mẫu số để tính tỷ lệ phát hiện bài do máy tạo (Habibzadeh, 2023; Rashidi et al., 2023).",
          en: "There are studies that test scientific abstracts that have been around for many years, and there are also studies that report the sensitivity and specificity of a particular tool with confidence intervals. When placing two results side by side, first determine whether one side has both types of labels or only the text whose origin is known. The set of only human-written text helps evaluate false alarms but does not provide a denominator to calculate the detection rate of machine-generated articles (Habibzadeh, 2023; Rashidi et al., 2023).",
          zh: "有些研究测试已经存在多年的科学摘要，还有一些研究报告特定工具的敏感性和特异性以及置信区间。并排放置两个结果时，首先确定一侧是否具有两种类型的标签或仅具有已知来源的文本。这组仅由人类编写的文本有助于评估误报，但不提供分母来计算机器生成文章的检测率 (Habibzadeh, 2023; Rashidi et al., 2023)。"
        }
      ],
      leadAnswer: {
        vi: "Khi đọc một nghiên cứu về bộ dò, ghi lại ai viết văn bản, bằng ngôn ngữ nào, thuộc thể loại gì, nhãn được xác nhận ra sao và tác giả nghiên cứu đặt ngưỡng ở đâu. Thiếu một trong những thông tin này có thể làm sai cách so sánh.",
        en: "When reading a detector study, note who wrote the text, in what language, what genre, how the labels were validated, and where the study author set the threshold. Missing one of these pieces of information may cause the comparison to be incorrect.",
        zh: "阅读检测器研究时，请注意文本的作者、语言、体裁、标签的验证方式以及研究作者设置阈值的位置。缺少这些信息之一可能会导致比较不正确。"
      }
    },
    {
      id: "study-3",
      heading: {
        vi: "Dựng lại bảng số đếm từ một nghìn bản thảo",
        en: "Reconstructing a table of one thousand manuscripts",
        zh: "重建一千篇稿件的计数表"
      },
      paragraphs: [
        {
          vi: "Giả sử trong một nghìn bài có năm mươi bài thuộc loại máy tạo theo định nghĩa hẹp của phép thử. Độ nhạy 80% có nghĩa bốn mươi trong số năm mươi bài này bị đánh dấu, mười bài còn lại đi qua. Trong chín trăm năm mươi bài do người viết, tỷ lệ báo nhầm 4% tạo ra ba mươi tám cảnh báo. Chín trăm mười hai bài còn lại được xếp đúng. Cộng cả bốn ô cho một nghìn là phép kiểm tra đơn giản để phát hiện mẫu số bị dùng hai lần.",
          en: "Suppose that out of a thousand articles, fifty are machine-generated according to the narrow definition of the test. A sensitivity of 80% means that forty out of these fifty articles are flagged, the remaining ten pass. In nine hundred fifty human-written articles, a 4% false positive rate generated thirty-eight warnings. The remaining nine hundred and twelve articles were classified correctly. Checking that the four cells sum to one thousand is a simple test to detect if the denominator is being used twice.",
          zh: "假设根据测试的狭义定义，在 1000 篇文章中，有 50 篇属于机器生成文本。80% 的敏感度意味着这 50 篇文章中的 40 篇被标记，其余 10 篇通过。在 950 篇人工撰写的文章中，4% 的误报率产生了 38 条警告。剩下的九百一十二篇文章分类正确。核对四格之和是否为一千是一个简单的测试，用于检测分母是否被使用两次。"
        },
        {
          vi: "Nếu chỉ nhìn vào bảy mươi tám bài bị gắn cờ, phần thuộc nhóm máy tạo là bốn mươi chia bảy mươi tám, xấp xỉ 51,3%. Trong chín trăm hai mươi hai bài còn lại, mười bài thuộc nhóm máy tạo, xấp xỉ 1,1%. Phép tính dùng cùng nguyên lý xác suất có điều kiện thường gặp khi phân biệt độ nhạy và giá trị dự báo của phép thử. Việc mượn cách tính từ tài liệu phương pháp chỉ nhằm làm rõ mẫu số trong ví dụ phân loại văn bản (Akobeng, 2007).",
          en: "If we look only at the seventy-eight flagged articles, the fraction that belongs to the machine-generated group is forty to seventy-eight, approximately 51.3%. Of the remaining nine hundred and twenty-two articles, ten belong to the generator group, approximately 1.1%. The calculation uses the same principles of conditional probability that are commonly encountered when distinguishing between the sensitivity and predictive value of a test. Borrowing the calculation from the method document is only to clarify the denominator in the text classification example (Akobeng, 2007).",
          zh: "如果我们只看 78 篇被标记的文章，属于机器生成组的比例是 40/78，大约为 51.3%。其余 922 篇文章中，有 10 篇属于机器生成组，约占 1.1%。该计算使用区分测试的敏感性和预测值时常见的相同条件概率原理。借用方法文档中的计算只是为了澄清文本分类示例中的分母 (Akobeng, 2007)。"
        },
        {
          vi: "Hãy giữ nguyên hai tỷ lệ sai số nhưng đổi sang một tập có mười bài do máy tạo trong một nghìn. Số cảnh báo đúng dự kiến là tám, số cảnh báo nhầm dự kiến là 39,6. Con số thập phân mô tả trung bình kỳ vọng qua nhiều tập tương tự. Tỷ lệ dự báo dương tính theo các xác suất giả định khi ấy chỉ khoảng 16,8%. Với một hiện tượng hiếm, ngay cả một tỷ lệ báo nhầm tưởng như nhỏ cũng có thể tạo khối lượng xem xét lớn hơn số trường hợp mục tiêu.",
          en: "Keep the two error rates the same but change to a set of ten machine-generated texts per thousand. The expected number of true alarms is eight, the expected number of false alarms is 39.6. The decimal number describes the expected average over many similar sets. The positive predictive value according to the assumed probabilities at that time was only about 16.8%. For a rare phenomenon, even a seemingly small false positive rate can generate a review volume greater than the target number of cases.",
          zh: "保持两个错误率相同，但更改为每千篇中有十篇机器生成的文章。预期真警报数为 8，预期误警报数为 39.6。小数表示许多相似集合的预期平均值。根据当时假设的概率，阳性预测值仅为16.8%左右。对于罕见现象，即使看似很小的误报率也可能产生大于目标文本数的审查量。"
        },
        {
          vi: "Có thể đặt câu hỏi ngược để lên kế hoạch. Với độ nhạy 80% và tỷ lệ báo nhầm 4%, ở tỷ lệ nền nào số cảnh báo đúng kỳ vọng ngang số cảnh báo sai? Gọi tỷ lệ nền là p. Giải phương trình 0,8 nhân p bằng 0,04 nhân phần còn lại là một trừ p, ta được p bằng một phần hai mươi mốt, xấp xỉ 4,76%. Ngưỡng này mô tả điểm cân bằng số lượng trong mô hình giả định. Nó chưa tính hậu quả của một cáo buộc sai.",
          en: "For planning purposes, reverse the question. With 80% sensitivity and a 4% false-positive rate, at what base rate would the expected number of true alerts equal the expected number of false alerts? Let p denote the base rate. Solving 0.8p = 0.04(1 − p) gives p = 1/21, approximately 4.76%. This point balances the counts in the hypothetical model. It takes no account of the consequences of a false accusation.",
          zh: "为了规划工作量，可以反过来问。当灵敏度为 80%、误报率为 4% 时，基率达到多少，预期的正确警报数才与误报警报数相等？设基率为 p。解方程 0.8p = 0.04(1 − p)，得 p = 1/21，约为 4.76%。这只是所设模型中两类警报数量的平衡点，尚未考虑错误指控的后果。"
        },
        {
          vi: "Không thể ước lượng tỷ lệ nền của toàn trường chỉ từ những bài đã được chuyển đến hội đồng vì có dấu hiệu đáng ngờ. Quá trình chuyển hồ sơ có thể dựa một phần vào chính điểm bộ dò. Nếu muốn đánh giá công cụ, cần một tập được lấy theo thiết kế riêng, có cách xác lập nhãn độc lập và bao gồm cả các bài không bị gắn cờ. Có thể tham khảo cách STARD yêu cầu mô tả lựa chọn mẫu và chuẩn đối chiếu khi thiết kế báo cáo kiểm định (Bossuyt et al., 2015).",
          en: "It is not possible to estimate the base rate for the entire school just from the papers that have been referred to the board as suspicious. The profile transfer process can be partly based on the detector point itself. If you want to evaluate the tool, you need a collection that is specifically designed, has independent labeling, and includes articles that have not been flagged. You can refer to how STARD requires a description of sample selection and reference standard when designing an inspection report (Bossuyt et al., 2015).",
          zh: "仅根据委员会认为可疑的文件来估计整个学校的基本比率是不可能的。轮廓传输过程可以部分基于检测器点本身。如果您想评估该工具，您需要一个专门设计的、具有独立标签并包含尚未标记的文章的集合。您可以参考STARD在设计检验报告时如何要求描述样品选择和参考标准 (Bossuyt et al., 2015)。"
        }
      ],
      leadAnswer: {
        vi: "Bắt đầu từ một nhóm văn bản giả định đã biết nguồn gốc rồi đếm cảnh báo đúng và sai trong từng hàng. Sau đó đọc theo cột cảnh báo để trả lời câu hỏi của người đang cầm một báo cáo dương tính.",
        en: "Start from a hypothetical group of texts whose origin is known and then count the correct and incorrect warnings in each row. Then read along the warning column to answer the question of the person holding a positive report.",
        zh: "从一组已知来源的假设文本开始，然后计算每行中正确和错误的警告。然后沿着警告栏阅读，回答持有阳性报告的人的问题。"
      }
    },
    {
      id: "study-4",
      heading: {
        vi: "Một bài có nhiều đoạn bị kiểm tra",
        en: "When a document has many tested passages",
        zh: "一篇文章检验多段时"
      },
      paragraphs: [
        {
          vi: "Giả sử một công cụ giả định báo nhầm 4% trên mỗi đoạn do người viết và mười đoạn được kiểm tra độc lập. Xác suất cả mười đều không bị báo nhầm là 0,96 lũy thừa mười, xấp xỉ 66,5%. Phần bù cho xác suất có ít nhất một cảnh báo nhầm là khoảng 33,5%. Đây là một bài tập thay đổi đơn vị phân tích. Tỷ lệ 4% trong phần trước được giả định cho toàn bài nên không thể đồng thời dùng làm bằng chứng thực nghiệm cho phép tính theo đoạn này.",
          en: "Suppose a hypothetical detector has a 4% false-positive rate per human-written passage and tests ten passages independently. The probability of no false positives in all ten is 0.96 raised to the tenth power, approximately 66.5%. The complementary probability of at least one false alert is about 33.5%. This exercise changes the unit of analysis. The 4% in the previous section was assumed for entire documents and supplies no empirical evidence for this passage-level calculation.",
          zh: "假设某工具对每个人工撰写的段落有 4% 的误报概率，且独立检测十个段落。十段均未误报的概率是 0.96 的十次方，约为 66.5%。取补集就得到至少一次误报的概率，约为 33.5%。这个练习改变了分析单位。上一节假设的 4% 针对整篇文章，不能同时用作这项段落计算的实证依据。"
        },
        {
          vi: "Nếu cả mười đoạn luôn bị đánh dấu cùng nhau vì chia sẻ một đặc điểm chung, xác suất có ít nhất một cảnh báo chỉ còn 4% theo giả định từng đoạn như trên. Ở cực khác, nếu không bao giờ có hai đoạn cùng bị đánh dấu trong một bài, xác suất có một đoạn bị đánh dấu bằng tổng mười xác suất, tức 40%. Hai tình huống biên cho thấy lý do cần đo trực tiếp quy tắc gộp trên tập bài hoàn chỉnh thay vì tự giả định độc lập.",
          en: "If all ten segments are always flagged together because they share a common feature, the probability of having at least one warning is only 4% under the segment-by-segment assumption above. At the other extreme, if there are never two passages marked in the same article, the probability of one passage being marked is equal to a total of ten probabilities, or 40%. The two boundary situations show why it is necessary to directly measure the aggregation rule on the complete set of problems instead of assuming independence.",
          zh: "如果所有 10 个段由于具有共同特征而始终被标记在一起，则在上述逐段假设下，出现至少一个警告的概率仅为 4%。在另一个极端，如果同一篇文章中从来没有标记过两个段落，则一个段落被标记的概率等于总共 10 个概率，即 40%。这两种边界情况说明了为什么有必要直接测量完整问题集的聚合规则而不是假设独立性。"
        },
        {
          vi: "Khi hai bộ dò cùng gắn cờ, có người muốn nhân hai tỷ lệ báo nhầm để tính khả năng cùng sai. Phép nhân ấy đòi hỏi tính độc lập có điều kiện trong nhóm văn bản do người viết. Nếu cả hai phản ứng với cùng đặc điểm thể loại, cảnh báo có thể xuất hiện cùng nhau thường xuyên hơn dự tính. Hãy lập bảng chéo hai công cụ riêng trong nhóm đã biết nguồn gốc và đếm số lần cả hai cùng sai trước khi đề xuất dùng công cụ thứ hai để xác nhận.",
          en: "When two detectors flag the same text, someone wants to multiply the two false positive rates to calculate the possibility of both being false. That multiplication requires conditional independence in the team of texts written by the author. If both react to the same category characteristics, warnings may appear together more often than expected. Cross-tabulate two separate tools in a group of known origins and count the number of times they are both wrong before recommending using a second tool for confirmation.",
          zh: "当两个检测器都标记同一文本时，有人想要将两个误报率相乘来计算两者都为误报的可能性。这种乘法要求作者所写的文本组具有条件独立性。如果两者对相同类别特征做出反应，则警告一起出现的频率可能会比预期更高。在建议使用第二个工具进行确认之前，对一组已知来源中的两个单独的工具进行交叉制表，并计算它们都错误的次数。"
        },
        {
          vi: "Một hệ số đồng thuận như kappa có thể mô tả mức hai công cụ đưa ra cùng nhãn sau khi hiệu chỉnh theo phân bố biên. Phương pháp đo độ tin cậy giữa người chấm cũng nhắc người nghiên cứu xác định loại thang đo và đơn vị được chấm. Nhưng nếu mục tiêu là xem hai công cụ có cùng thiên lệch với một nhóm ngôn ngữ hay không, bảng cần thêm nhãn nguồn gốc và phân nhóm phù hợp. Đồng thuận cao vẫn có thể xuất hiện khi cả hai cùng sai (Cohen, 1960; Feinstein & Cicchetti, 1990; Hallgren, 2012).",
          en: "A coefficient of agreement such as kappa can describe the extent to which two instruments give the same label after correction for the marginal distribution. The method of measuring inter-rater reliability also prompts the researcher to determine the type of scale and the unit being scored. But if the goal is to see whether two tools have the same bias toward the same language group, the table needs to add appropriate origin and grouping labels. High consensus can still occur when both are wrong (Cohen, 1960; Feinstein & Cicchetti, 1990; Hallgren, 2012).",
          zh: "一致性系数（例如 kappa）可以描述两个工具在修正边际分布后给出相同标签的程度。测量评估者间可靠性的方法还促使研究人员确定量表的类型和评分单位。但如果目标是查看两个工具是否对同一语言组有相同的偏见，则该表需要添加适当的来源和分组标签。当双方都错的时候，仍然可以达成高度共识 (Cohen, 1960; Feinstein & Cicchetti, 1990; Hallgren, 2012)。"
        }
      ],
      leadAnswer: {
        vi: "Sai số tính trên đoạn không tự chuyển thành sai số tính trên bài. Khi quy tắc là chỉ cần một đoạn bị gắn cờ thì cả bài phải xem xét, độ dài và quan hệ giữa các đoạn đều ảnh hưởng đến kết quả.",
        en: "The error calculated on the paragraph does not automatically translate into the error calculated on the article. When the rule is that if only one paragraph is flagged, the whole article must be considered, the length and relationship between paragraphs all affect the results.",
        zh: "在段落上计算的误差不会自动转化为在文章上计算的误差。当规则是如果只标记一个段落时，必须考虑整篇文章，段落的长度和段落之间的关系都会影响结果。"
      }
    },
    {
      id: "study-5",
      heading: {
        vi: "Từ cảnh báo đến một cuộc trao đổi công bằng",
        en: "From a flag to a fair conversation",
        zh: "从标记到公平沟通"
      },
      paragraphs: [
        {
          vi: "Giả sử một học phần cho phép kiểm tra ngữ pháp nhưng yêu cầu khai báo khi dùng công cụ tạo lập luận. Đoạn bị đánh dấu là phần giải thích tại sao chọn mẫu thuận tiện. Câu hỏi cần làm rõ là ai đã lựa chọn cách lấy mẫu, căn cứ nào khiến nhóm chấp nhận giới hạn ấy và đoạn giải thích được hình thành ra sao. Một báo cáo chỉ cho thấy ngôn ngữ trong đoạn có đặc điểm giống một lớp văn bản chưa trả lời được các câu hỏi về trình tự công việc.",
          en: "Suppose a course allows grammar checks but requires disclosure when a tool generates arguments. The flagged passage explains the choice of convenience sampling. The questions are who selected the sampling method, why the team accepted its limitations and how the explanation developed. A report showing that the language resembles a particular class of texts cannot answer these questions about the sequence of work.",
          zh: "假设某门课程允许检查语法，但要求在使用工具生成论证时作出声明。被标记的段落解释了为什么选择便利抽样。需要查明谁选择了这种抽样方法、团队基于什么理由接受其局限，以及这段解释如何形成。仅仅显示该段语言与某一类文本特征相似的报告，无法回答这些有关写作过程的问题。"
        },
        {
          vi: "Trong xuất bản, hướng dẫn của Wiley phân biệt một số thao tác biên tập cơ bản với những cách dùng cần khai báo. ICMJE cũng phân biệt cách ghi nhận hỗ trợ viết với việc mô tả công cụ dùng cho phân tích. Hãy dùng những ví dụ này để nhận ra vì sao tên phần mềm chưa đủ mô tả hành động. Với một bài tập trên lớp, văn bản cần đọc trước tiên vẫn là yêu cầu của học phần và quy định của cơ sở áp dụng tại thời điểm giao bài (International Committee of Medical Journal Editors, n.d.-a; Wiley, n.d.).",
          en: "In publishing, Wiley's guidelines distinguish some basic editorial operations from declared uses. ICMJE also distinguishes how to document writing support from describing tools used for analysis. Use these examples to see why the software name is not enough to describe the action. With a class assignment, the text that needs to be read first is still the requirement of the course and the institution's regulations applied at the time of assignment (International Committee of Medical Journal Editors, n.d.-a; Wiley, n.d.).",
          zh: "在出版方面，Wiley 的指南将一些基本的编辑操作与声明的用途区分开来。ICMJE 还区分了如何记录写作支持和描述用于分析的工具。使用这些示例来了解为什么软件名称不足以描述操作。对于课堂作业，需要首先阅读的文本仍然是课程的要求以及作业时适用的机构规定 (International Committee of Medical Journal Editors, n.d.-a; Wiley, n.d.)。"
        },
        {
          vi: "Một lời mời trao đổi có thể nêu rõ đoạn cần làm sáng tỏ, cách hệ thống mô tả điểm và việc chưa có kết luận. Đề nghị người viết chọn những tài liệu họ đã có như ghi chú đọc, bản phác thảo, lịch sử sửa hay phản hồi của giảng viên. Có người viết trên giấy rồi nhập toàn bộ một lần. Có người dùng phần mềm không lưu phiên bản. Việc thiếu một loại nhật ký cụ thể có nhiều nguyên nhân và cần được xem trong bối cảnh quy trình làm việc thực tế.",
          en: "An invitation to discuss can clearly state the paragraph that needs clarification, how the system describes the points, and the lack of conclusions. Ask writers to choose materials they already have, such as reading notes, drafts, revision history, or instructor feedback. Some people write on paper and then type it all at once. There are software users who do not save versions. The lack of a specific log type has many causes and needs to be viewed in the context of the actual workflow.",
          zh: "邀请讨论可以清楚地说明需要澄清的段落、系统如何描述要点以及缺乏结论。要求作者选择他们已有的材料，例如阅读笔记、草稿、修订历史或教师反馈。有些人写在纸上，然后一次性打印出来。有些软件用户不保存版本。缺少特定日志类型的原因有很多，需要结合实际工作流程来查看。"
        },
        {
          vi: "Khi xem các bản sửa, chọn một mệnh đề có ý nghĩa đối với kết luận. Chẳng hạn bản đầu ghi “khách hàng hài lòng hơn”, bản sau ghi “những người trả lời khảo sát báo cáo mức hài lòng cao hơn”. Hỏi điều gì khiến người viết thu hẹp phạm vi. Nếu họ dẫn lại phản hồi về sai lệch chọn mẫu và chỉ ra bảng có liên quan, nhóm có một chuỗi bằng chứng về quyết định đó. Chuỗi này có giá trị trong phạm vi mệnh đề đang xét, chưa giải thích mọi đoạn khác của bài.",
          en: "When looking at the edits, choose a statement that makes sense for the conclusion. For example, the first version says “customers are more satisfied”, the second version says “survey respondents reported higher satisfaction”. Ask what caused the writer to narrow the scope. If they provide feedback about sampling bias and point to the relevant table, the team has a chain of evidence for that decision. This string is valid within the scope of the clause under consideration, and does not explain every other paragraph of the article.",
          zh: "查看编辑时，选择对结论有意义的陈述。例如，第一个版本说“客户更满意”，第二个版本说“调查受访者表示满意度更高”。询问是什么导致作者缩小范围。如果他们提供有关抽样偏差的反馈并指出相关表格，团队就拥有该决定的一系列证据。该字符串在所考虑的条款范围内有效，并且不解释文章的所有其他段落。"
        },
        {
          vi: "Trong cuộc trao đổi, tách khả năng trình bày miệng tức thời bằng tiếng Anh khỏi khả năng giải thích một lựa chọn nghiên cứu. Có thể cho người viết thời gian đọc lại nguồn hoặc trả lời bằng văn bản nếu thủ tục cho phép. Dùng cùng nhóm câu hỏi cốt lõi cho những trường hợp tương tự và lưu cả cách giải thích cạnh tranh. Nghiên cứu về biến thiên giữa người gán nhãn nhắc rằng người đánh giá có thể hiểu khác nhau cùng một dấu hiệu, đặc biệt với nhiệm vụ chủ quan (Mostafazadeh Davani et al., 2022; Plank, 2022).",
          en: "During the exchange, separate the ability to make an immediate oral presentation in English from the ability to explain a research choice. The writer can be given time to re-read the source or respond in writing if procedures allow. Use the same core set of questions for similar situations and save competing explanations as well. Research on inter-rater variation reminds that raters can interpret the same sign differently, especially with subjective tasks (Mostafazadeh Davani et al., 2022; Plank, 2022).",
          zh: "在交流过程中，将立即用英语进行口头陈述的能力与解释研究选择的能力分开。如果程序允许，作者可以有时间重新阅读源代码或以书面形式回复。对于类似的情况使用相同的核心问题集，并保存相互竞争的解释。对评估者间差异的研究提醒我们，评估者可能会以不同的方式解释相同的信号，尤其是在主观任务中 (Mostafazadeh Davani et al., 2022; Plank, 2022)。"
        },
        {
          vi: "Nếu phát hiện một trích dẫn không tồn tại, kiểm tra riêng hiện tượng ấy. Tìm tên bài, tác giả, năm, định danh và đoạn mà tài liệu được cho là hỗ trợ. Nghiên cứu về tài liệu bịa trong câu trả lời của mô hình cho thấy rủi ro này có thật trong các điều kiện đã khảo sát. Một lỗi thư mục cũng có thể đến từ nhập sai dữ liệu hoặc ghép nhầm hai nguồn. Ghi điều xác minh được về tài liệu trước khi suy luận về công cụ đã tạo lỗi (Rashkin et al., 2023; Walters & Wilder, 2023).",
          en: "If a citation is detected that does not exist, check for that phenomenon separately. Find the title, author, year, identifier, and paragraph the document is said to support. Research on fabricated documents in model responses shows that this risk is real under the conditions examined. A directory error can also come from incorrectly entering data or mispairing two sources. Record what is verifiable about the document before reasoning about the tool that created the error (Rashkin et al., 2023; Walters & Wilder, 2023).",
          zh: "如果检测到不存在的引文，请单独检查该现象。查找该文档支持的标题、作者、年份、标识符和段落。对模型响应中捏造文档的研究表明，在所检查的条件下，这种风险是真实存在的。参考文献错误也可能来自错误输入数据或错误配对两个源。在推理造成错误的工具之前，记录文档中可验证的内容 (Rashkin et al., 2023; Walters & Wilder, 2023)。"
        }
      ],
      leadAnswer: {
        vi: "Trước khi liên hệ người viết, hãy xác định điều khoản đang được xem xét, hành động cần làm rõ và tài liệu liên quan trực tiếp. Giữ riêng điểm của phần mềm, nhận định ban đầu của người đọc và bằng chứng về quá trình làm bài.",
        en: "Before contacting the writer, identify the terms under review, the action that needs clarification, and the documents directly involved. Keep the software's score, the reader's initial judgment, and evidence of the test process separate.",
        zh: "在联系作者之前，请确定正在审查的条款、需要澄清的操作以及直接涉及的文件。将软件的分数、读者的初步判断和测试过程的证据分开。"
      }
    },
    {
      id: "study-6",
      heading: {
        vi: "Lưu hồ sơ, giới hạn truy cập và sửa quyết định",
        en: "Records, access and reconsideration",
        zh: "记录、访问和复核"
      },
      paragraphs: [
        {
          vi: "Một bản thảo có thể chứa lời kể của người tham gia, nhận xét chưa công bố hoặc thông tin của bạn cùng nhóm. Trước khi gửi sang dịch vụ bên ngoài để kiểm tra lần nữa, xem quyền chia sẻ từng loại nội dung. Quy định bảo mật của APA đối với người phản biện minh họa rằng quyền đọc một bản thảo trong một vai trò chưa chắc bao gồm quyền chuyển tài liệu cho một bên khác. Ưu tiên xử lý trong hệ thống được đơn vị cho phép (American Psychological Association, n.d.; International Committee of Medical Journal Editors, n.d.-b).",
          en: "A manuscript may contain participant accounts, unpublished comments, or information from teammates. Before sending to an external service for another check, view the sharing permissions for each type of content. APA's privacy policy for reviewers illustrates that the right to read a manuscript in one role does not necessarily include the right to transfer the material to another party. Priority is given to processing in the system permitted by the unit (American Psychological Association, n.d.; International Committee of Medical Journal Editors, n.d.-b).",
          zh: "手稿可能包含参与者的叙述、未发表的评论或来自队友的信息。在发送到外部服务进行另一次检查之前，请查看每种内容类型的共享权限。APA 的审稿人隐私政策表明，以某一角色阅读稿件的权利并不一定包括将材料转让给另一方的权利。优先在单位允许的系统中处理 (American Psychological Association, n.d.; International Committee of Medical Journal Editors, n.d.-b)。"
        },
        {
          vi: "Khi người viết cung cấp lịch sử chỉnh sửa, đề nghị họ giới hạn ở tệp và khoảng thời gian có liên quan. Một ảnh chụp toàn màn hình có thể để lộ thư cá nhân, tên những người khác hoặc tài liệu nghiên cứu chưa công bố. Xác định ai cần xem bản gốc và ai chỉ cần nhận bản tóm tắt đã lược thông tin. Ghi ngày xem xét lại nhu cầu lưu trữ, kể cả các bản sao tạo trong lúc trao đổi và thời gian cần thiết cho việc đề nghị xem xét lại (Information Commissioner’s Office, n.d.-b; UK Data Service, n.d.).",
          en: "When writers provide an edit history, ask them to limit it to the file and time period involved. A full screen shot may reveal personal messages, names of other people, or unpublished research papers. Determine who needs to see the original and who only needs to receive a stripped-down summary. Record the date of review of the archival need, including copies created during the exchange and the time required for the request for reconsideration (Information Commissioner’s Office, n.d.-b; UK Data Service, n.d.).",
          zh: "当作者提供编辑历史记录时，要求他们将其限制为所涉及的文件和时间段。全屏截图可能会显示个人信息、其他人的姓名或未发表的研究论文。确定谁需要查看原件，谁只需要收到精简摘要。记录归档需求的审查日期，包括交换期间创建的副本以及请求重新考虑所需的时间 (Information Commissioner’s Office, n.d.-b; UK Data Service, n.d.)。"
        },
        {
          vi: "Một biên bản minh họa có thể ghi ba kết quả khác nhau. Công cụ đánh dấu đoạn phương pháp theo ngưỡng cài đặt. Bản nháp và nhận xét của người hướng dẫn cho thấy tác giả đã thay đổi cách mô tả mẫu trước khi nộp. Một trích dẫn có sai năm và cần sửa. Nếu chưa có bằng chứng về hành vi bị hạn chế, cả ba phát hiện trên vẫn có thể cùng đúng. Ghi riêng việc sửa năm để lỗi có thật được xử lý mà không làm tăng trọng lượng của một suy đoán khác.",
          en: "An illustrative record can record three different outcomes. Method segment marking tool according to set threshold. The draft and instructor comments indicate that the author changed the way the sample was described before submission. One citation has the wrong year and needs to be corrected. If there is no evidence of restrained behavior, all three findings may still be true. Record the year correction separately so that the actual error is addressed without giving weight to another speculation.",
          zh: "说明性记录可以记录三种不同的结果。方法分段标记工具根据设定的阈值。草稿和讲师评论表明作者在提交之前更改了示例的描述方式。有一次引文年份错误，需要更正。如果没有克制行为的证据，所有这三个发现可能仍然是正确的。单独记录年份更正，以便在不考虑其他猜测的情况下解决实际错误。"
        },
        {
          vi: "Nếu người viết xác nhận có dùng AI, hãy mô tả đúng nhiệm vụ, phần đầu ra đã giữ, cách kiểm tra và phạm vi khai báo. Các mục báo cáo sử dụng AI trong nghiên cứu và cách mô tả đóng góp của thành viên giúp đặt câu hỏi có cấu trúc về ai đã làm gì. Sau đó đối chiếu từng hành động với điều khoản đã xác định ở đầu quy trình. Việc tự nguyện mô tả một bước hỗ trợ được phép không thể tự động được xem như thừa nhận một hành vi khác (EQUATOR Network, n.d.; NISO, n.d.).",
          en: "If the writer confirms using AI, please properly describe the task, the output kept, how it is tested, and the scope of the declaration. Sections reporting the use of AI in research and describing member contributions help to ask structured questions about who did what. Then match each action to the terms identified at the beginning of the process. Voluntary description of a permissible assistive step cannot automatically be viewed as an admission of another conduct (EQUATOR Network, n.d.; NISO, n.d.).",
          zh: "如果作者确认使用人工智能，请正确描述该任务、保留的输出、测试方式以及声明的范围。报告人工智能在研究中的使用和描述成员贡献的部分有助于提出有关谁做了什么的结构化问题。然后将每个操作与流程开始时确定的术语进行匹配。自愿描述允许的辅助步骤不能自动被视为承认其他行为 (EQUATOR Network, n.d.; NISO, n.d.)。"
        },
        {
          vi: "Cuối cùng, nếu một quyết định dựa vào cách hiểu sai điểm số, cần ghi nhận phần diễn giải sai và những người đã nhận kết luận trước đó theo phạm vi được phép. Chẳng hạn, khi phát hiện tỷ lệ 60% chỉ áp dụng cho phần đủ điều kiện, sửa cả mô tả trong hồ sơ lẫn nhận định dựa trên mô tả ấy. Việc thông báo kết quả xem xét lại cho người viết cần nói rõ điều gì đã được xác nhận, điều gì đã được sửa và nội dung nào chưa thể kết luận.",
          en: "Finally, if a decision is based on a misinterpretation of a score, the misinterpretation and previous recipients should be recorded to the extent permitted. For example, when you discover that the 60% rate only applies to the qualifying portion, edit both the description in the case file and the judgment based on that description. Notifying the review result to the writer should clearly state what has been confirmed, what has been corrected, and what content cannot be concluded.",
          zh: "最后，如果决定是基于对分数的误解，则应在允许的范围内记录误解和先前的接收者。例如，当您发现 60% 的税率仅适用于合格部分时，请编辑申请中的描述以及基于该描述的判断。向作者通知审查结果时应明确说明哪些内容已确认、哪些内容已纠正、哪些内容无法得出结论。"
        }
      ],
      leadAnswer: {
        vi: "Hồ sơ nên cho phép một người có thẩm quyền khác dựng lại những gì đã được xem xét và hiểu vì sao đi đến kết luận. Chỉ giữ thông tin phục vụ mục đích ấy trong thời gian phù hợp với thủ tục đang áp dụng.",
        en: "The record should enable another authorised reviewer to reconstruct what was considered and understand how the conclusions were reached. Keep information for that purpose only for a period of time consistent with the applicable procedures.",
        zh: "该记录应使其他有权限的人员能够重建所考虑的内容并了解如何得出结论。仅在符合适用程序的一段时间内为此目的保留信息。"
      }
    }
  ],
  words: 3614
};

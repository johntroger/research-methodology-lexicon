import type { AiResearchArticle } from "./ai-articles-types.ts";

export const AI_ARTICLES_PART_3: AiResearchArticle[] = [
  {
    "id": "ai-art-13",
    "slug": "thu-nghiem-ab-ai-khoa-hoc-truc-tuyen-mat-dau",
    "category": "ai-prompt-design",
    "paradigm": "causal",
    "level": "masters",
    "readingTimeMin": 20,
    "publishedAt": "2026-12-31",
    "updatedAt": "2026-12-31",
    "title": {
      "vi": "AI thiết kế thử nghiệm A/B cho khóa học trực tuyến. Khi học viên bỏ cuộc, ta còn so sánh được gì?",
      "en": "An AI-designed A/B test for an online course. What can we compare after dropout?",
      "zh": "人工智能设计的在线课程A/B试验，学员退出后还能比较什么？"
    },
    "keywords": {
      "vi": "thử nghiệm ngẫu nhiên có đối chứng, làm mù, không tuân thủ, phân tích theo ý định điều trị, hao hụt mẫu, biến kết quả",
      "en": "randomized controlled trial, blinding, non-compliance, intention to treat analysis, differential attrition, outcome variable",
      "zh": "随机对照试验, 盲法, 不依从, 意向性分析, 差异性流失, 结果变量"
    },
    "revisionNote": {
      "vi": "Phiên bản 1.0. Codex hỗ trợ soạn thảo và dịch. Ví dụ tự xây dựng, chưa qua phản biện độc lập.",
      "en": "Version 1.0. Codex assisted drafting and translation. Original worked example, no independent review yet.",
      "zh": "版本1.0。Codex辅助起草与翻译。原创示例，尚未经独立评审。"
    },
    "abstractSummary": {
      "vi": "Kiểm tra thử nghiệm A/B do AI đề xuất bằng 200 hồ sơ mô phỏng. Tự tính tác động của mất dấu đến quyết định mua dịch vụ nhắc học.",
      "en": "Audit an AI-proposed A/B test with 200 simulated records. Calculate how missing outcomes change a reminder purchase decision.",
      "zh": "用200份模拟记录核查人工智能提出的A/B试验，计算结果缺失如何影响学习提醒服务的采购决策。"
    },
    "directAnswer": {
      "vi": "Vẫn có thể so sánh hai chính sách gửi thư theo nhóm ban đầu nếu xác định rõ kết quả. Tách người đã biết không nộp khỏi người chưa rõ tình trạng. Khi dữ liệu thiếu có thể đảo chiều kết luận, hãy báo cáo các kịch bản trước khi chọn chính sách.",
      "en": "Compare sending policies by original assignment with a clear endpoint. Separate known non-submission from unknown status. If missing data could reverse the conclusion, report scenarios before choosing a policy.",
      "zh": "明确结果后仍可按原分组比较两种发送政策。区分确认未交者和状态未知者。若缺失数据可能逆转结论，应先报告情景再选择政策。"
    },
    "executiveTakeaways": [
      {
        "vi": "Phân nhóm là mốc đối chiếu cho quyết định mua dịch vụ.",
        "en": "Assignment anchors the purchasing comparison.",
        "zh": "采购比较以原分组为准。"
      },
      {
        "vi": "Không mở thư vẫn có thể nộp bài.",
        "en": "Learners can submit without opening mail.",
        "zh": "未读邮件也可提交。"
      },
      {
        "vi": "Khôi phục biên nhận có thể làm thay đổi quyết định.",
        "en": "Recovering receipts can change the decision.",
        "zh": "恢复回执可能改变决策。"
      }
    ],
    "comparisonTable": {
      "caption": {
        "vi": "Bảng 1. Trạng thái bài cuối do ban biên tập mô phỏng, tính theo người",
        "en": "Table 1. Final task status by learner, simulated by the editors",
        "zh": "表1. 编辑模拟的个人最终作业状态"
      },
      "headers": [
        {
          "vi": "Trạng thái",
          "en": "Status",
          "zh": "状态"
        },
        {
          "vi": "Nhóm A",
          "en": "Arm A",
          "zh": "A组"
        },
        {
          "vi": "Nhóm B",
          "en": "Arm B",
          "zh": "B组"
        }
      ],
      "rows": [
        [
          {
            "vi": "Đã nộp",
            "en": "Submitted",
            "zh": "已交"
          },
          {
            "vi": "54 người",
            "en": "54 people",
            "zh": "54人"
          },
          {
            "vi": "56 người",
            "en": "56 people",
            "zh": "56人"
          }
        ],
        [
          {
            "vi": "Xác nhận không nộp",
            "en": "Confirmed non-submission",
            "zh": "确认未交"
          },
          {
            "vi": "36 người",
            "en": "36 people",
            "zh": "36人"
          },
          {
            "vi": "24 người",
            "en": "24 people",
            "zh": "24人"
          }
        ],
        [
          {
            "vi": "Chưa rõ",
            "en": "Unknown",
            "zh": "未知"
          },
          {
            "vi": "10 người",
            "en": "10 people",
            "zh": "10人"
          },
          {
            "vi": "20 người",
            "en": "20 people",
            "zh": "20人"
          }
        ]
      ]
    },
    "sections": [
      {
        "id": "study-13-1",
        "heading": {
          "vi": "Khi một ô trống làm thay đổi quyết định",
          "en": "When a blank changes the decision",
          "zh": "一个空格如何改变决策"
        },
        "paragraphs": [
          {
            "vi": "Hãy hình dung một lớp phân tích dữ liệu kéo dài bốn tuần. Đêm trước hạn nộp, nhóm A nhận lịch chung, nhóm B nhận cùng lịch kèm đường dẫn mở lại bài đang làm. Sáng hôm sau, quản lý hỏi liệu có nên mua dịch vụ gửi đường dẫn cho khóa tới. Một trợ lý AI tải bảng hoạt động, bỏ những dòng thiếu điểm rồi báo rằng B vượt xa A. Người phụ trách lớp nhớ ra học viên chỉ được chấm sau khi nộp. Vậy thao tác làm sạch đã loại khỏi phép so sánh chính những người mà dịch vụ muốn giúp.",
            "en": "Imagine a four-week data analysis course. The night before the deadline, A receives a general schedule and B the same schedule with a link to resume unfinished work. Next morning the manager asks whether to buy the linking service for the next cohort. An AI assistant loads an activity table, removes rows without grades and reports that B is far ahead. The instructor recalls that grading only follows submission. Cleaning has removed precisely the people the service was meant to help.",
            "zh": "设想一门为期四周的数据分析课。截止日前一晚，A组收到统一日程，B组收到相同日程和一个继续完成作业的链接。次日经理询问下期是否购买这项服务。人工智能助手读取活动表，删除缺少分数的行，报告B组遥遥领先。教师想起只有交了作业才会有成绩。清理数据的操作恰好排除了服务想帮助的人。"
          },
          {
            "vi": "Trong thiết kế thực nghiệm (experimental design), câu hỏi mua dịch vụ gắn với quyền được nhận đường dẫn trong điều kiện vận hành thực tế. Nếu thư vào mục rác thì chính sách vẫn phải chịu hậu quả đó. Ngược lại, một nhà thiết kế giao diện có thể chỉ muốn biết người đã mở trang có tìm thấy nút tiếp tục hay không. Câu hỏi thứ hai đòi hỏi một phép thử khác, chẳng hạn phân phiên bản ngay khi người học vào trang. Một tệp nhật ký duy nhất có thể khiến hai người tưởng mình cùng hỏi một điều (Angrist et al., 1996).",
            "en": "In experimental design, the purchase question concerns being offered the link under actual operating conditions. Spam filtering is part of how the policy performs. An interface designer may instead ask whether people already on the page can find the resume button. That requires another test, perhaps assigning versions on page entry. A single log can make two people think they are asking the same question (Angrist et al., 1996).",
            "zh": "从实验设计来看，采购问题关注真实运行条件下提供链接的效果。邮件被当作垃圾邮件也是政策表现的一部分。界面设计者可能只想知道已打开页面的人能否找到继续按钮。这需要另一个试验，例如进入页面时再分配版本。同一个日志文件容易让两人误以为彼此问的是同一件事 (Angrist et al., 1996)。"
          },
          {
            "vi": "Bài này theo một thử nghiệm ngẫu nhiên có đối chứng (randomized controlled trial), phân từng học viên vào một trong hai phương án. Các con số của lớp học đều do ban biên tập đặt ra. Để kiểm tra cách suy luận, chúng tôi chọn có chủ đích các thử nghiệm giáo dục trực tuyến, nghiên cứu về mất dấu và hướng dẫn báo cáo có thể chuyển sang bối cảnh này. Việc chọn nguồn phục vụ so sánh phương pháp. Người đọc không nên dùng nhóm tài liệu đó để tính tác động trung bình của thư nhắc trên mọi nền tảng (Hopewell et al., 2025).",
            "en": "We follow a randomized controlled trial assigning individual learners to two options. All classroom numbers are invented by the editors. To examine the reasoning, we purposively selected online education trials, work on loss to follow-up and transferable reporting guidance. This selection supports methodological comparison. Readers should not use it to estimate an average reminder effect across platforms (Hopewell et al., 2025).",
            "zh": "本文跟踪一项以学员个人为单位分配两种方案的随机对照试验。课堂数字均由编辑虚构。为检验推理，我们有目的地选取在线教育试验、失访研究和可移用于此的报告指南。选材旨在比较方法，不宜据此估算各平台提醒服务的平均效果 (Hopewell et al., 2025)。"
          }
        ],
        "leadAnswer": {
          "vi": "Một trung tâm đào tạo có thể biết chắc học viên chưa nộp bài dù họ đã ngừng mở thư. Cũng có người nộp đúng hạn nhưng bản ghi không đến được máy chủ. Trước khi nhờ AI so sánh hai nhóm, hãy tìm xem hệ thống có phân biệt được hai tình huống ấy hay không.",
          "en": "A training centre may know that someone never submitted work even after they stopped opening emails. Another learner may have submitted on time without the record reaching the server. Before asking AI to compare groups, check whether the system can tell these situations apart.",
          "zh": "培训中心可能确知某位学员没有交作业，尽管其早已不再打开邮件。另一位学员可能按时提交了作业，记录却未到达服务器。请在让人工智能比较两组之前，先检查系统能否区分这两种情况。"
        }
      }
    ],
    "samplePrompt": {
      "title": {
        "vi": "Kiểm toán hai nhánh",
        "en": "Audit the two arms",
        "zh": "核查两组"
      },
      "modelParams": {
        "vi": "Bài tập cho trợ lý văn bản. Dùng phiên mới, tắt truy xuất ngoài, đặt nhiệt độ 0 nếu có. Ghi công cụ, phiên bản và ngày chạy. Đáp án tính tay.",
        "en": "Text assistant exercise. Use a fresh session, no external retrieval and temperature 0 if supported. Record tool, version and date. Manual answer key.",
        "zh": "文本助手练习。新建会话，关闭外部检索，支持时设温度0。记录工具、版本和日期。答案人工推导。"
      },
      "promptText": {
        "vi": "A và B mỗi nhóm 100 người. Số đã nộp, không nộp, chưa rõ lần lượt là A (54, 36, 10), B (56, 24, 20). Kiểm tra tổng, tính tỷ lệ trên hồ sơ đã rõ rồi tính hai cực trị B trừ A trên toàn nhóm. Nêu giả định.",
        "en": "A and B each contain 100 learners. Submitted, not submitted and unknown are A (54, 36, 10), B (56, 24, 20). Check totals, calculate rates for known records and bound B minus A for full groups. State assumptions.",
        "zh": "A和B各100人，已交、未交、未知分别为A (54, 36, 10)、B (56, 24, 20)。核对总数，计算已知记录比例，再求全组B减A的两个极值。说明假设。"
      },
      "hitlCheck": {
        "vi": "Tự tính lại hai biên và thử a = 6, b = 4.",
        "en": "Recompute both bounds and try a = 6, b = 4.",
        "zh": "手算上下界并试a = 6、b = 4。"
      }
    },
    "checklist": [
      {
        "vi": "Đã khóa thời điểm nộp chưa?",
        "en": "Is the deadline fixed?",
        "zh": "截止时间已固定吗？"
      },
      {
        "vi": "Mỗi người có đúng một dòng sau phép nối?",
        "en": "One row per learner after joining?",
        "zh": "连接后每人只有一行吗？"
      },
      {
        "vi": "Quyết định có bền qua các kịch bản?",
        "en": "Does the decision survive all scenarios?",
        "zh": "不同情景下决策稳定吗？"
      }
    ],
    "faq": [
      {
        "q": {
          "vi": "Có thể loại người không mở thư?",
          "en": "Can we drop non-openers?",
          "zh": "可删除未读信者吗？"
        },
        "a": {
          "vi": "Giữ họ ở nhánh ban đầu khi đánh giá chính sách gửi.",
          "en": "Keep them in their assigned arm to evaluate sending policy.",
          "zh": "评估发送政策时保留原组。"
        }
      },
      {
        "q": {
          "vi": "Mọi ô trống đều là không nộp?",
          "en": "Does blank mean no submission?",
          "zh": "空白都表示未交吗？"
        },
        "a": {
          "vi": "Chỉ khi quy tắc ghi nhận và nguồn độc lập xác nhận điều đó.",
          "en": "Only if recording rules and independent evidence establish it.",
          "zh": "只有记录规则和独立证据确认时才可以。"
        }
      },
      {
        "q": {
          "vi": "Hai biên có phải khoảng tin cậy?",
          "en": "Are the bounds a confidence interval?",
          "zh": "界限是置信区间吗？"
        },
        "a": {
          "vi": "Không. Chúng xét các giá trị còn thiếu trong chính lớp này.",
          "en": "No. They vary the missing values in this cohort.",
          "zh": "不是。它们反映本班缺失值的可能范围。"
        }
      }
    ],
    "keyReferences": [
      {
        "cite": "Akl et al., 2012",
        "apa": "Akl, E. A., Briel, M., You, J. J., Sun, X., Johnston, B. C., Busse, J. W., Mulla, S., Lamontagne, F., Bassler, D., Vera, C., Alshurafa, M., Katsios, C. M., Zhou, Q., Cukierman-Yaffe, T., Gangji, A., Mills, E. J., Walter, S. D., Cook, D. J., Schunemann, H. J., … Guyatt, G. H. (2012). Potential impact on estimated treatment effects of information lost to follow-up in randomised controlled trials (LOST-IT): Systematic review. BMJ, 344, Article e2809.",
        "url": "https://doi.org/10.1136/bmj.e2809"
      },
      {
        "cite": "Angrist et al., 1996",
        "apa": "Angrist, J. D., Imbens, G. W., & Rubin, D. B. (1996). Identification of causal effects using instrumental variables. Journal of the American Statistical Association, 91(434), 444–455.",
        "url": "https://doi.org/10.1080/01621459.1996.10476902"
      },
      {
        "cite": "Baker et al., 2016",
        "apa": "Baker, R., Evans, B., & Dee, T. (2016). A randomized experiment testing the efficacy of a scheduling nudge in a massive open online course (MOOC). AERA Open, 2(4), Article 2332858416674007.",
        "url": "https://doi.org/10.1177/2332858416674007"
      },
      {
        "cite": "Cohen, 1992",
        "apa": "Cohen, J. (1992). A power primer. Psychological Bulletin, 112(1), 155–159.",
        "url": "https://doi.org/10.1037/0033-2909.112.1.155"
      },
      {
        "cite": "Cumming, 2014",
        "apa": "Cumming, G. (2014). The new statistics: Why and how. Psychological Science, 25(1), 7–29.",
        "url": "https://doi.org/10.1177/0956797613504966"
      },
      {
        "cite": "Eysenbach, 2005",
        "apa": "Eysenbach, G. (2005). The law of attrition. Journal of Medical Internet Research, 7(1), Article e11.",
        "url": "https://doi.org/10.2196/jmir.7.1.e11"
      },
      {
        "cite": "Hollis & Campbell, 1999",
        "apa": "Hollis, S., & Campbell, F. (1999). What is meant by intention to treat analysis? Survey of published randomised controlled trials. BMJ, 319(7211), 670–674.",
        "url": "https://doi.org/10.1136/bmj.319.7211.670"
      },
      {
        "cite": "Hopewell et al., 2025",
        "apa": "Hopewell, S., Chan, A.-W., Collins, G. S., Hróbjartsson, A., Moher, D., Schulz, K. F., Tunn, R., Aggarwal, R., Berkwits, M., Berlin, J. A., Bhandari, N., Butcher, N. J., Campbell, M. K., Chidebe, R. C. W., Elbourne, D., Farmer, A., Fergusson, D. A., Golub, R. M., Goodman, S. N., … Boutron, I. (2025). CONSORT 2025 statement: Updated guideline for reporting randomised trials. BMJ, 389, Article e081123.",
        "url": "https://doi.org/10.1136/bmj-2024-081123"
      },
      {
        "cite": "Kizilcec et al., 2020",
        "apa": "Kizilcec, R. F., Reich, J., Yeomans, M., Dann, C., Brunskill, E., Lopez, G., Turkay, S., Williams, J. J., & Tingley, D. (2020). Scaling up behavioral science interventions in online education. Proceedings of the National Academy of Sciences, 117(26), 14900–14905.",
        "url": "https://doi.org/10.1073/pnas.1921417117"
      },
      {
        "cite": "Kizilcec et al., 2017",
        "apa": "Kizilcec, R. F., Saltarelli, A. J., Reich, J., & Cohen, G. L. (2017). Closing global achievement gaps in MOOCs. Science, 355(6322), 251–252.",
        "url": "https://doi.org/10.1126/science.aag2063"
      },
      {
        "cite": "Lakens et al., 2018",
        "apa": "Lakens, D., Scheel, A. M., & Isager, P. M. (2018). Equivalence testing for psychological research: A tutorial. Advances in Methods and Practices in Psychological Science, 1(2), 259–269.",
        "url": "https://doi.org/10.1177/2515245918770963"
      },
      {
        "cite": "Little et al., 2012",
        "apa": "Little, R. J., D'Agostino, R., Cohen, M. L., Dickersin, K., Emerson, S. S., Farrar, J. T., Frangakis, C., Hogan, J. W., Molenberghs, G., Murphy, S. A., Neaton, J. D., Rotnitzky, A., Scharfstein, D., Shih, W. J., Siegel, J. P., & Stern, H. (2012). The prevention and treatment of missing data in clinical trials. New England Journal of Medicine, 367(14), 1355–1360.",
        "url": "https://doi.org/10.1056/nejmsr1203730"
      },
      {
        "cite": "Meyer, 2018",
        "apa": "Meyer, M. N. (2018). Practical tips for ethical data sharing. Advances in Methods and Practices in Psychological Science, 1(1), 131–144.",
        "url": "https://doi.org/10.1177/2515245917747656"
      },
      {
        "cite": "Nosek et al., 2018",
        "apa": "Nosek, B. A., Ebersole, C. R., DeHaven, A. C., & Mellor, D. T. (2018). The preregistration revolution. Proceedings of the National Academy of Sciences, 115(11), 2600–2606.",
        "url": "https://doi.org/10.1073/pnas.1708274114"
      },
      {
        "cite": "Schulz et al., 2010",
        "apa": "Schulz, K. F., Altman, D. G., & Moher, D. (2010). CONSORT 2010 statement: Updated guidelines for reporting parallel group randomised trials. BMJ, 340, Article c332.",
        "url": "https://doi.org/10.1136/bmj.c332"
      },
      {
        "cite": "Simmons et al., 2011",
        "apa": "Simmons, J. P., Nelson, L. D., & Simonsohn, U. (2011). False-positive psychology: Undisclosed flexibility in data collection and analysis allows presenting anything as significant. Psychological Science, 22(11), 1359–1366.",
        "url": "https://doi.org/10.1177/0956797611417632"
      },
      {
        "cite": "Sterne et al., 2009",
        "apa": "Sterne, J. A. C., White, I. R., Carlin, J. B., Spratt, M., Royston, P., Kenward, M. G., Wood, A. M., & Carpenter, J. R. (2009). Multiple imputation for missing data in epidemiological and clinical research: Potential and pitfalls. BMJ, 338, Article b2393.",
        "url": "https://doi.org/10.1136/bmj.b2393"
      },
      {
        "cite": "Sterne et al., 2016",
        "apa": "Sterne, J. A., Hernán, M. A., Reeves, B. C., Savović, J., Berkman, N. D., Viswanathan, M., Henry, D., Altman, D. G., Ansari, M. T., Boutron, I., Carpenter, J. R., Chan, A.-W., Churchill, R., Deeks, J. J., Hróbjartsson, A., Kirkham, J., Jüni, P., Loke, Y. K., Pigott, T. D., … Higgins, J. P. (2016). ROBINS-I: A tool for assessing risk of bias in non-randomised studies of interventions. BMJ, 355, Article i4919.",
        "url": "https://doi.org/10.1136/bmj.i4919"
      },
      {
        "cite": "White, Horton, et al., 2011",
        "apa": "White, I. R., Horton, N. J., Carpenter, J., statistics, R. I. M. A. S., & Pocock, S. J. (2011). Strategy for intention to treat analysis in randomised trials with missing outcome data. BMJ, 342, Article d40.",
        "url": "https://doi.org/10.1136/bmj.d40"
      },
      {
        "cite": "White, Royston, et al., 2011",
        "apa": "White, I. R., Royston, P., & Wood, A. M. (2011). Multiple imputation using chained equations: Issues and guidance for practice. Statistics in Medicine, 30(4), 377–399.",
        "url": "https://doi.org/10.1002/sim.4067"
      }
    ],
    "dictionarySlugs": [
      "experimental-design",
      "randomized-controlled-trial",
      "experimenter-bias",
      "blinding",
      "manipulation-check-measure",
      "diffusion-of-treatments",
      "treatment-non-compliance",
      "intention-to-treat-analysis",
      "differential-attrition-experiments",
      "dependent-variable"
    ],
    "relatedArticleIds": [
      "ai-art-14",
      "ai-art-10",
      "ai-art-06"
    ],
    "actionLabHref": "/thi-nghiem",
    "actionLabLabel": {
      "vi": "Thực hành thiết kế thử nghiệm",
      "en": "Practise experimental design",
      "zh": "练习实验设计"
    }
  },
  {
    "id": "ai-art-14",
    "slug": "tu-goi-y-ai-den-gia-thuyet-co-the-bac-bo",
    "category": "ai-prompt-design",
    "paradigm": "foundations",
    "level": "masters",
    "readingTimeMin": 20,
    "publishedAt": "2026-12-31",
    "updatedAt": "2026-12-31",
    "title": {
      "vi": "Từ gợi ý của AI đến giả thuyết có thể bác bỏ",
      "en": "From an AI suggestion to a falsifiable hypothesis",
      "zh": "从人工智能建议到可证伪假设"
    },
    "keywords": {
      "vi": "giả thuyết khoa học, khung lý thuyết, điều kiện biên, lập luận diễn dịch, khả bác, HARKing",
      "en": "hypothesis, theoretical framework, boundary condition, deductive reasoning, falsifiability, HARKing",
      "zh": "科学假设, 理论框架, 边界条件, 演绎推理, 可证伪性, HARKing"
    },
    "revisionNote": {
      "vi": "Phiên bản 1.0. Codex hỗ trợ soạn thảo và dịch. Ví dụ tự xây dựng, chưa qua phản biện độc lập.",
      "en": "Version 1.0. Codex assisted drafting and translation. Original worked example, no independent review yet.",
      "zh": "版本1.0。Codex辅助起草与翻译。原创示例，尚未经独立评审。"
    },
    "abstractSummary": {
      "vi": "Dùng hai cách giải thích ý định nghỉ việc để kiểm tra giả thuyết AI gợi ý, đặt ngưỡng trước khi xem dữ liệu và nhận ra kết quả chưa phân xử được.",
      "en": "Use rival explanations of turnover intention to audit AI hypotheses, set thresholds before seeing data and spot inconclusive results.",
      "zh": "借离职意向的两种解释检验人工智能假设，在看数据前设置阈值并识别无法判别的结果。"
    },
    "directAnswer": {
      "vi": "Yêu cầu AI đưa ra hai cơ chế có dự đoán khác nhau trong cùng điều kiện. Chốt biến đo, thời hạn, hướng, độ lớn và quy tắc đánh giá trước khi xem kết quả. Dành một phương án cho trường hợp chưa đủ bằng chứng và một phương án khi cả hai dự đoán đều gặp khó.",
      "en": "Ask AI for two mechanisms predicting different outcomes under identical conditions. Fix measure, timing, direction, magnitude and evaluation rules before seeing results. Allow for insufficient evidence and for both predictions failing.",
      "zh": "请人工智能给出相同条件下预测不同的两个机制。查看结果前确定测量、期限、方向、大小与评价规则。保留证据不足和两项预测均受挑战的可能。"
    },
    "executiveTakeaways": [
      {
        "vi": "Một danh sách biến chưa giải thích cơ chế.",
        "en": "A variable list does not explain a mechanism.",
        "zh": "变量清单无法解释机制。"
      },
      {
        "vi": "Độ chính xác ảnh hưởng khả năng phân xử.",
        "en": "Precision affects discrimination.",
        "zh": "精度影响判别能力。"
      },
      {
        "vi": "Ghi thời điểm tiếp cận kết quả.",
        "en": "Record when results became accessible.",
        "zh": "记录接触结果的时间。"
      }
    ],
    "comparisonTable": {
      "caption": {
        "vi": "Bảng 1. Chênh lệch D và khoảng 90% theo điểm ý định, ban biên tập mô phỏng",
        "en": "Table 1. D and 90% intervals in intention points, editorial simulation",
        "zh": "表1. 意向分差D与90%区间，编辑模拟"
      },
      "headers": [
        {
          "vi": "Cách đọc",
          "en": "Interpretation",
          "zh": "解读"
        },
        {
          "vi": "Chênh lệch D",
          "en": "Difference D",
          "zh": "差值D"
        },
        {
          "vi": "Khoảng 90%",
          "en": "90% interval",
          "zh": "90%区间"
        }
      ],
      "rows": [
        [
          {
            "vi": "Ưu tiên dự đoán thủ tục",
            "en": "Favours procedure",
            "zh": "较支持程序预测"
          },
          {
            "vi": "−0,70 điểm",
            "en": "−0.70 points",
            "zh": "−0.70分"
          },
          {
            "vi": "[−0,865, −0,536] điểm",
            "en": "[−0.865, −0.536] points",
            "zh": "[−0.865, −0.536]分"
          }
        ],
        [
          {
            "vi": "Trong biên tương đương",
            "en": "Within equivalence bounds",
            "zh": "在等效界内"
          },
          {
            "vi": "0,02 điểm",
            "en": "0.02 points",
            "zh": "0.02分"
          },
          {
            "vi": "[−0,1116, 0,1516] điểm",
            "en": "[−0.1116, 0.1516] points",
            "zh": "[−0.1116, 0.1516]分"
          }
        ],
        [
          {
            "vi": "Chưa phân xử",
            "en": "Inconclusive",
            "zh": "未能判别"
          },
          {
            "vi": "−0,30 điểm",
            "en": "−0.30 points",
            "zh": "−0.30分"
          },
          {
            "vi": "[−0,7935, 0,1935] điểm",
            "en": "[−0.7935, 0.1935] points",
            "zh": "[−0.7935, 0.1935]分"
          }
        ],
        [
          {
            "vi": "Thách thức cả hai",
            "en": "Challenges both",
            "zh": "挑战两者"
          },
          {
            "vi": "−0,30 điểm",
            "en": "−0.30 points",
            "zh": "−0.30分"
          },
          {
            "vi": "[−0,3658, −0,2342] điểm",
            "en": "[−0.3658, −0.2342] points",
            "zh": "[−0.3658, −0.2342]分"
          }
        ]
      ]
    },
    "sections": [
      {
        "id": "study-14-1",
        "heading": {
          "vi": "Một câu nghe hợp lý có thể sai ở đâu?",
          "en": "Where could a plausible statement fail?",
          "zh": "一句看似合理的话可能错在哪里？"
        },
        "paragraphs": [
          {
            "vi": "Một chuỗi cửa hàng đang thử cho nhân viên góp ý trước khi chốt lịch trực. Người quản lý tin rằng có tiếng nói sẽ khiến nhân viên muốn ở lại. Người phụ trách tiền lương lại thấy những người góp ý thường nhận được ca thuận tiện hơn. Nếu cả hai cùng đúng về những gì đã nhìn thấy, vì sao họ tranh luận? Tuần tới công ty chỉ đủ nguồn lực làm một việc. Họ có thể trả lời từng đề nghị bằng văn bản hoặc thuê thêm người để tăng số ca đổi được. Hai cách giải thích dẫn tới hai khoản chi khác nhau.",
            "en": "A retail chain invites comments before finalizing shifts. The manager believes voice makes employees want to stay. Payroll notices that those commenting often get better shifts. Why argue if both observations are accurate? Next week the firm can fund either written replies to each request or extra staff to enable swaps. The explanations imply different spending.",
            "zh": "一家连锁店在排班确定前征求员工意见。经理认为发言机会使员工愿意留下，薪酬主管却发现提意见的人常能拿到更合适的班次。两人的观察都可能准确，为何还要争论？公司下周只能选择书面逐一回复，或增聘员工以便换班。两种解释对应两笔不同支出。"
          },
          {
            "vi": "Hãy thử yêu cầu AI viết phần mở đầu. Nó có thể nhắc đến sự công bằng, niềm tin, gắn kết, hài lòng rồi đặt năm mũi tên cùng hướng vào ý định nghỉ việc. Sơ đồ trông phong phú nhưng người duyệt ngân sách vẫn chưa biết nên can thiệp ở đâu. Khoảng cách giữa liệt kê các yếu tố liên quan và giải thích vì sao một thay đổi tạo ra hệ quả là điểm xuất phát của chuyên khảo này. Động cơ nghiên cứu nằm ở quyết định có thể đổi khi ta hiểu rõ cơ chế hơn (Grant & Pollock, 2011; Sutton & Staw, 1995).",
            "en": "Ask AI to draft an introduction. It might mention fairness, trust, commitment and satisfaction, then draw five arrows towards turnover intention. The rich diagram still leaves the budget holder unsure where to intervene. We begin with the gap between listing correlates and explaining why a change produces an outcome. The motivation lies in a decision that better understanding could change (Grant & Pollock, 2011; Sutton & Staw, 1995).",
            "zh": "让人工智能起草引言，它可能提到公平、信任、承诺和满意度，再画五条指向离职意向的箭头。图虽丰富，预算负责人仍不知道从哪里干预。本文从罗列相关因素与解释变化为何导致后果之间的距离出发。研究的动机在于理解机制后可能改变的决策 (Grant & Pollock, 2011; Sutton & Staw, 1995)。"
          },
          {
            "vi": "Chúng tôi chọn các bài phương pháp về xây dựng lý thuyết và đăng ký trước, hai tổng hợp nghiên cứu tổ chức cùng những thử nghiệm minh họa giới hạn của việc tạo ý tưởng và kiểm tra lại phát hiện. Đây là một bài phân tích phương pháp có ví dụ giả định. Chúng tôi không tổng hợp hiệu quả thực tế của việc đổi ca và không đề nghị dùng mô hình để dự báo cá nhân nào sắp nghỉ. Đối tượng cần kiểm tra là một cặp dự đoán ở cấp nhóm với thời hạn xác định.",
            "en": "We selected methodological work on theory construction and preregistration, two organizational research syntheses and experiments illustrating limits of idea generation and retesting. This methodological analysis uses a hypothetical example. We neither pool actual shift changes nor propose predicting which individuals will leave. We test a pair of group-level predictions over a defined period.",
            "zh": "我们选取理论构建和预注册方法文献、两项组织研究综合以及说明创意生成与复验局限的实验。本文用假设案例分析方法，不汇总换班的实际效果，也不建议预测哪些人会离职。待检验的是在限定时段内对群体提出的一对预测。"
          }
        ],
        "leadAnswer": {
          "vi": "Một giả thuyết khoa học (hypothesis) hữu ích buộc người viết cam kết trước về điều sẽ quan sát trong một hoàn cảnh xác định. Khi AI đề nghị rằng nhân viên được lắng nghe sẽ ít muốn nghỉ việc, hãy hỏi kết quả nào khiến chính người đề xuất phải thay đổi cách giải thích.",
          "en": "A useful scientific hypothesis commits its author to an observation under specified circumstances. When AI suggests that employees who feel heard will be less inclined to quit, ask what result would make the proponent change that explanation.",
          "zh": "有用的科学假设要求作者预先说明在特定条件下会观察到什么。当人工智能提出被倾听的员工较少想离职时，应追问什么结果会让提出者改变解释。"
        }
      }
    ],
    "samplePrompt": {
      "title": {
        "vi": "Thử giả thuyết cạnh tranh",
        "en": "Test rival hypotheses",
        "zh": "检验竞争假设"
      },
      "modelParams": {
        "vi": "Bài tập cho trợ lý văn bản. Dùng phiên mới, tắt truy xuất ngoài, đặt nhiệt độ 0 nếu có. Ghi công cụ, phiên bản và ngày chạy. Đáp án tính tay.",
        "en": "Text assistant exercise. Use a fresh session, no external retrieval and temperature 0 if supported. Record tool, version and date. Manual answer key.",
        "zh": "文本助手练习。新建会话，关闭外部检索，支持时设温度0。记录工具、版本和日期。答案人工推导。"
      },
      "promptText": {
        "vi": "Lịch cố định. D là điểm ý định nghỉ việc khi được giải thích trừ điểm khi nhận thư chuẩn. So D ≤ −0,5 với trị tuyệt đối của D ≤ 0,2. Với D = −0,30 và sai số chuẩn lần lượt 0,30 và 0,04, dùng hệ số 1,645. Nêu điều chưa thể kết luận.",
        "en": "Schedules fixed. D is turnover intention after explanation minus standard reply. Compare D ≤ −0.5 with absolute D ≤ 0.2. For D = −0.30 and standard errors 0.30 and 0.04 use 1.645. State limits.",
        "zh": "排班固定。D为解释组离职意向减标准信组。比较D ≤ −0.5和D绝对值≤ 0.2。D = −0.30，标准误分别为0.30和0.04，使用系数1.645。指出限制。"
      },
      "hitlCheck": {
        "vi": "Đảo nhãn rồi kiểm tra thứ tự phép trừ.",
        "en": "Swap labels and check subtraction order.",
        "zh": "交换标签并检查相减顺序。"
      }
    },
    "checklist": [
      {
        "vi": "Đã định nghĩa quần thể và thời hạn?",
        "en": "Population and time defined?",
        "zh": "已定义总体和时间吗？"
      },
      {
        "vi": "Mỗi cơ chế loại trừ kết quả nào?",
        "en": "What does each mechanism exclude?",
        "zh": "每种机制排除什么？"
      },
      {
        "vi": "Đã tách giả thuyết phát sinh sau phân tích?",
        "en": "Are post-analysis hypotheses separate?",
        "zh": "分析后提出的假设已分开吗？"
      }
    ],
    "faq": [
      {
        "q": {
          "vi": "Có thể sửa ngưỡng sau khi xem kết quả?",
          "en": "May thresholds change after inspection?",
          "zh": "看结果后能改阈值吗？"
        },
        "a": {
          "vi": "Ghi thành phân tích khám phá và thử trên dữ liệu mới.",
          "en": "Label it exploratory and test on new data.",
          "zh": "标为探索性并用新数据检验。"
        }
      },
      {
        "q": {
          "vi": "Không có ý nghĩa thống kê nghĩa là tương đương?",
          "en": "Does nonsignificance imply equivalence?",
          "zh": "不显著就等效吗？"
        },
        "a": {
          "vi": "Không. Phải xét biên và độ chính xác đã định.",
          "en": "No. Consider prespecified bounds and precision.",
          "zh": "不是。要考虑预设界值和精度。"
        }
      },
      {
        "q": {
          "vi": "Đo ý định có đủ tính số người ở lại?",
          "en": "Can intentions count actual retention?",
          "zh": "意向能给出实际留任人数吗？"
        },
        "a": {
          "vi": "Cần theo dõi hành vi trong thời hạn phù hợp.",
          "en": "Follow behaviour over an appropriate period.",
          "zh": "需要在合适期限内追踪行为。"
        }
      }
    ],
    "keyReferences": [
      {
        "cite": "Camerer et al., 2018",
        "apa": "Camerer, C. F., Dreber, A., Holzmeister, F., Ho, T.-H., Huber, J., Johannesson, M., Kirchler, M., Nave, G., Nosek, B. A., Pfeiffer, T., Altmejd, A., Buttrick, N., Chan, T., Chen, Y., Forsell, E., Gampa, A., Heikensten, E., Hummer, L., Imai, T., … Wu, H. (2018). Evaluating the replicability of social science experiments in Nature and Science between 2010 and 2015. Nature Human Behaviour, 2(9), 637–644.",
        "url": "https://doi.org/10.1038/s41562-018-0399-z"
      },
      {
        "cite": "Cohen, 1992",
        "apa": "Cohen, J. (1992). A power primer. Psychological Bulletin, 112(1), 155–159.",
        "url": "https://doi.org/10.1037/0033-2909.112.1.155"
      },
      {
        "cite": "Colquitt et al., 2001",
        "apa": "Colquitt, J. A., Conlon, D. E., Wesson, M. J., Porter, C. O. L. H., & Ng, K. Y. (2001). Justice at the millennium: A meta-analytic review of 25 years of organizational justice research. Journal of Applied Psychology, 86(3), 425–445.",
        "url": "https://doi.org/10.1037/0021-9010.86.3.425"
      },
      {
        "cite": "Cumming, 2014",
        "apa": "Cumming, G. (2014). The new statistics: Why and how. Psychological Science, 25(1), 7–29.",
        "url": "https://doi.org/10.1177/0956797613504966"
      },
      {
        "cite": "Doshi & Hauser, 2024",
        "apa": "Doshi, A. R., & Hauser, O. P. (2024). Generative AI enhances individual creativity but reduces the collective diversity of novel content. Science Advances, 10(28), Article eadn5290.",
        "url": "https://doi.org/10.1126/sciadv.adn5290"
      },
      {
        "cite": "Grant & Pollock, 2011",
        "apa": "Grant, A. M., & Pollock, T. G. (2011). Publishing in AMJ—Part 3: Setting the hook. Academy of Management Journal, 54(5), 873–879.",
        "url": "https://doi.org/10.5465/amj.2011.4000"
      },
      {
        "cite": "Kerr, 1998",
        "apa": "Kerr, N. L. (1998). HARKing: Hypothesizing after the results are known. Personality and Social Psychology Review, 2(3), 196–217.",
        "url": "https://doi.org/10.1207/s15327957pspr0203_4"
      },
      {
        "cite": "Lakens et al., 2018",
        "apa": "Lakens, D., Scheel, A. M., & Isager, P. M. (2018). Equivalence testing for psychological research: A tutorial. Advances in Methods and Practices in Psychological Science, 1(2), 259–269.",
        "url": "https://doi.org/10.1177/2515245918770963"
      },
      {
        "cite": "Mayer et al., 1995",
        "apa": "Mayer, R. C., Davis, J. H., & Schoorman, F. D. (1995). An integrative model of organizational trust. Academy of Management Review, 20(3), 709–734.",
        "url": "https://doi.org/10.2307/258792"
      },
      {
        "cite": "Meyer, 2018",
        "apa": "Meyer, M. N. (2018). Practical tips for ethical data sharing. Advances in Methods and Practices in Psychological Science, 1(1), 131–144.",
        "url": "https://doi.org/10.1177/2515245917747656"
      },
      {
        "cite": "Morrison, 2014",
        "apa": "Morrison, E. W. (2014). Employee voice and silence. Annual Review of Organizational Psychology and Organizational Behavior, 1(1), 173–197.",
        "url": "https://doi.org/10.1146/annurev-orgpsych-031413-091328"
      },
      {
        "cite": "Nosek et al., 2018",
        "apa": "Nosek, B. A., Ebersole, C. R., DeHaven, A. C., & Mellor, D. T. (2018). The preregistration revolution. Proceedings of the National Academy of Sciences, 115(11), 2600–2606.",
        "url": "https://doi.org/10.1073/pnas.1708274114"
      },
      {
        "cite": "Simmons et al., 2011",
        "apa": "Simmons, J. P., Nelson, L. D., & Simonsohn, U. (2011). False-positive psychology: Undisclosed flexibility in data collection and analysis allows presenting anything as significant. Psychological Science, 22(11), 1359–1366.",
        "url": "https://doi.org/10.1177/0956797611417632"
      },
      {
        "cite": "Stanford, 2023",
        "apa": "Stanford, K. (2023). Underdetermination of scientific theory. In E. N. Zalta & U. Nodelman (Eds.), The Stanford encyclopedia of philosophy. Metaphysics Research Lab, Stanford University.",
        "url": "https://plato.stanford.edu/entries/scientific-underdetermination/"
      },
      {
        "cite": "Stroebe & Strack, 2014",
        "apa": "Stroebe, W., & Strack, F. (2014). The alleged crisis and the illusion of exact replication. Perspectives on Psychological Science, 9(1), 59–71.",
        "url": "https://doi.org/10.1177/1745691613514450"
      },
      {
        "cite": "Sutton & Staw, 1995",
        "apa": "Sutton, R. I., & Staw, B. M. (1995). What theory is not. Administrative Science Quarterly, 40(3), 371–384.",
        "url": "https://doi.org/10.2307/2393788"
      },
      {
        "cite": "Tett & Meyer, 1993",
        "apa": "Tett, R. P., & Meyer, J. P. (1993). Job satisfaction, organizational commitment, turnover intention, and turnover: Path analyses based on meta‐analytic findings. Personnel Psychology, 46(2), 259–293.",
        "url": "https://doi.org/10.1111/j.1744-6570.1993.tb00874.x"
      },
      {
        "cite": "Thornton, 2026",
        "apa": "Thornton, S. (2026). Karl Popper. In E. N. Zalta & U. Nodelman (Eds.), The Stanford encyclopedia of philosophy. Metaphysics Research Lab, Stanford University.",
        "url": "https://plato.stanford.edu/entries/popper/"
      },
      {
        "cite": "Wang et al., 2023",
        "apa": "Wang, H., Fu, T., Du, Y., Gao, W., Huang, K., Liu, Z., Chandak, P., Liu, S., Van Katwyk, P., Deac, A., Anandkumar, A., Bergen, K., Gomes, C. P., Ho, S., Kohli, P., Lasenby, J., Leskovec, J., Liu, T.-Y., Manrai, A., … Zitnik, M. (2023). Scientific discovery in the age of artificial intelligence. Nature, 620(7972), 47–60.",
        "url": "https://doi.org/10.1038/s41586-023-06221-2"
      },
      {
        "cite": "Weick, 1989",
        "apa": "Weick, K. E. (1989). Theory construction as disciplined imagination. Academy of Management Review, 14(4), 516–531.",
        "url": "https://doi.org/10.2307/258556"
      },
      {
        "cite": "Whetten, 1989",
        "apa": "Whetten, D. A. (1989). What constitutes a theoretical contribution? Academy of Management Review, 14(4), 490–495.",
        "url": "https://doi.org/10.2307/258554"
      }
    ],
    "dictionarySlugs": [
      "conceptual-framework-vs-theoretical-framework",
      "cau-truc-ly-thuyet-khoa-hoc-theory-architecture",
      "constructs",
      "dinh-nghia-khai-niem-hoc-thuat-construct-conceptualization",
      "boundary-condition-variable",
      "hypothesis",
      "deductive-reasoning",
      "popper-s-falsifiability-criterion",
      "underdetermination-of-theory-by-data",
      "harking-hypothesizing-after-results-are-known"
    ],
    "relatedArticleIds": [
      "ai-art-15",
      "ai-art-06",
      "ai-art-11"
    ],
    "actionLabHref": "/ai-nghien-cuu/prompt",
    "actionLabLabel": {
      "vi": "Thử câu lệnh nghiên cứu",
      "en": "Try a research prompt",
      "zh": "练习研究提示词"
    }
  },
  {
    "id": "ai-art-15",
    "slug": "ai-tich-hop-khao-sat-phong-van-nghien-cuu-hon-hop",
    "category": "ai-qualitative-coding",
    "paradigm": "qualitative",
    "level": "masters",
    "readingTimeMin": 20,
    "publishedAt": "2026-12-31",
    "updatedAt": "2026-12-31",
    "title": {
      "vi": "Khảo sát cho thấy hài lòng, phỏng vấn lại đầy phàn nàn. AI có thể giúp đọc hai nguồn thế nào?",
      "en": "High survey ratings and complaints in interviews. How can AI help interpret both?",
      "zh": "问卷满意度高，访谈却满是抱怨。人工智能如何帮助解读两类资料？"
    },
    "keywords": {
      "vi": "nghiên cứu phương pháp hỗn hợp, thiết kế hội tụ, thiết kế giải thích tuần tự, bảng hiển thị tích hợp, so sánh song hành, tích hợp mẫu",
      "en": "mixed methods research, convergent design, explanatory sequential design, joint display, side-by-side comparison, sample integration",
      "zh": "混合方法研究, 汇聚式设计, 解释性序列设计, 联合展示表, 并列比较, 样本整合"
    },
    "revisionNote": {
      "vi": "Phiên bản 1.0. Codex hỗ trợ soạn thảo và dịch. Ví dụ tự xây dựng, chưa qua phản biện độc lập.",
      "en": "Version 1.0. Codex assisted drafting and translation. Original worked example, no independent review yet.",
      "zh": "版本1.0。Codex辅助起草与翻译。原创示例，尚未经独立评审。"
    },
    "abstractSummary": {
      "vi": "Đối chiếu 100 phiếu khảo sát và tám cuộc phỏng vấn mô phỏng. Học cách lập bảng tích hợp và phát hiện nơi AI suy diễn quá bằng chứng.",
      "en": "Compare 100 simulated surveys and eight interviews. Build a joint display and catch AI inferences that exceed the evidence.",
      "zh": "比较100份模拟问卷与八次访谈，制作联合展示表，发现人工智能推断超出证据之处。"
    },
    "directAnswer": {
      "vi": "Trước khi nhờ AI so sánh, xác định hai nguồn có cùng người, cùng thời điểm và cùng tiêu chí hay không. Chỉ nối hồ sơ khi được phép. Dùng bảng tích hợp để giữ cả bằng chứng trái chiều và ghi rõ kết luận nào phải rút nếu không thể nối.",
      "en": "Before AI comparison check people, timing and criteria. Link only with permission. Preserve conflicting evidence in a joint display and state what must be withdrawn without linkage.",
      "zh": "使用人工智能比较前先核对人员、时间与标准。只有获准时才关联。用联合展示保留相反证据，说明无法关联时须撤回哪些推断。"
    },
    "executiveTakeaways": [
      {
        "vi": "Điểm cao có thể đi cùng trải nghiệm khó khăn.",
        "en": "High ratings can coexist with difficulty.",
        "zh": "高分可与困难并存。"
      },
      {
        "vi": "Không kể khác với khẳng định không gặp lỗi.",
        "en": "Silence differs from explicitly denying trouble.",
        "zh": "未提及不同于明确否认故障。"
      },
      {
        "vi": "Mẫu chủ đích không cho biết tỷ lệ toàn trường.",
        "en": "A purposive sample cannot give a campus rate.",
        "zh": "目的样本不能给出全校比例。"
      }
    ],
    "comparisonTable": {
      "caption": {
        "vi": "Bảng 1. Trở ngại được kể theo nhóm điểm, tám hồ sơ mô phỏng của ban biên tập",
        "en": "Table 1. Reported friction by score, eight editorial simulations",
        "zh": "表1. 按评分分组的阻碍叙述，编辑模拟八份记录"
      },
      "headers": [
        {
          "vi": "Tình trạng",
          "en": "Status",
          "zh": "状况"
        },
        {
          "vi": "Điểm 4–5",
          "en": "Score 4–5",
          "zh": "4–5分"
        },
        {
          "vi": "Điểm 1–3",
          "en": "Score 1–3",
          "zh": "1–3分"
        }
      ],
      "rows": [
        [
          {
            "vi": "Có kể trở ngại",
            "en": "Reported friction",
            "zh": "提到阻碍"
          },
          {
            "vi": "3 người",
            "en": "3 people",
            "zh": "3人"
          },
          {
            "vi": "3 người",
            "en": "3 people",
            "zh": "3人"
          }
        ],
        [
          {
            "vi": "Phủ định rõ",
            "en": "Explicit negative",
            "zh": "明确否认"
          },
          {
            "vi": "1 người",
            "en": "1 person",
            "zh": "1人"
          },
          {
            "vi": "0 người",
            "en": "0 people",
            "zh": "0人"
          }
        ],
        [
          {
            "vi": "Thiếu thông tin",
            "en": "Insufficient information",
            "zh": "信息不足"
          },
          {
            "vi": "0 người",
            "en": "0 people",
            "zh": "0人"
          },
          {
            "vi": "1 người",
            "en": "1 person",
            "zh": "1人"
          }
        ]
      ]
    },
    "sections": [
      {
        "id": "study-15-1",
        "heading": {
          "vi": "Một cuộc họp có hai kết luận",
          "en": "One meeting, two conclusions",
          "zh": "一次会议，两种结论"
        },
        "paragraphs": [
          {
            "vi": "Trong một tình huống mô phỏng, trường đại học vừa chuyển sang cổng đăng ký học phần mới. Phòng đào tạo muốn gia hạn hợp đồng vì 80 trong 100 người trả lời hài lòng. Hội sinh viên đưa đến tám bản phỏng vấn, sáu người kể phải thử nhiều lần hoặc nhờ bạn giữ chỗ. Một bản tóm tắt tự động kết luận đa số hài lòng và chỉ một thiểu số gặp trục trặc. Cụm từ thiểu số nghe hợp tai nhưng người soạn đã ngầm dùng mẫu nào để đếm những người gặp lỗi?",
            "en": "In a simulation, a university launches a course registration portal. Administrators want to renew because 80 of 100 respondents are satisfied. The student union brings eight interviews. Six participants describe repeated attempts or asking friends to hold places. An automatic summary says most are satisfied and only a minority have trouble. “Minority” sounds plausible, but which sample supplied the count of people encountering errors?",
            "zh": "模拟中，一所大学改用新选课平台。教务部门想续约，因为100名答卷者中80人满意。学生会带来八份访谈，六人提到反复尝试或请朋友占位。自动摘要说多数满意，只有少数遇到困难。“少数”听来合理，可撰写者究竟用哪个样本统计遇到故障者？"
          },
          {
            "vi": "Câu hỏi của hiệu trưởng cụ thể hơn. Nếu chỉ đủ tiền thay một tính năng trước kỳ đăng ký tới, có nên ưu tiên màn hình xác nhận giữ chỗ? Trả lời cần biết người dùng hiểu thế nào là thành công, dấu hiệu nào khiến họ bấm lại và lỗi đó xuất hiện ở đâu trong quy trình. Một tỷ lệ hài lòng chung khó chỉ ra màn hình nào cần sửa. Tám câu chuyện có thể giúp xác định thao tác đáng thử, nhưng chưa cho biết bao nhiêu người sẽ hưởng lợi nếu sửa thao tác đó.",
            "en": "The rector asks a narrower question. With money for one change before registration, should the place confirmation screen come first? We need users' definitions of success, what prompts repeated clicks and where the error occurs. Overall satisfaction rarely locates a screen. Eight accounts may identify an action to test without telling how many people would benefit.",
            "zh": "校长的问题更具体。下次选课前只能改一项功能，是否优先改占位确认页面？这需要知道用户如何理解成功、什么迹象促使反复点击以及问题出现在哪个环节。总体满意率难以定位页面。八个故事可以帮助找到待测操作，却不能说明有多少人会受益。"
          },
          {
            "vi": "Trong nghiên cứu phương pháp hỗn hợp (mixed methods research), câu trả lời cuối cần chỉ ra mỗi nguồn thay đổi cách hiểu nguồn còn lại ra sao. Chuyên khảo này chọn các khung thiết kế, nghiên cứu về thực hành tích hợp và hướng dẫn báo cáo có thể chuyển từ giáo dục và dịch vụ y tế sang ví dụ trên. Chúng tôi giới hạn phân tích ở cách xây dựng kết luận có thể kiểm tra từ hai nguồn. Việc đo độ chính xác của mô hình ngôn ngữ trong phân loại cảm xúc là một câu hỏi thực nghiệm riêng (Johnson et al., 2007; Miller et al., 2013).",
            "en": "In mixed methods research the answer should show how each source changes interpretation of the other. We select design frameworks, studies of integration practice and reporting guidance transferable from education and health services. We focus on auditable conclusions from two sources. Accuracy of language models in sentiment classification is a separate empirical question (Johnson et al., 2007; Miller et al., 2013).",
            "zh": "在混合方法研究中，最终答案应显示每项来源如何改变对另一项的理解。本文选取可从教育和医疗服务移用的设计框架、整合实践研究及报告指南，限于如何用两类资料形成可核查结论。语言模型判断情感的准确度属于另一实证问题 (Johnson et al., 2007; Miller et al., 2013)。"
          }
        ],
        "leadAnswer": {
          "vi": "Khảo sát và phỏng vấn có thể cùng phản ánh đúng trải nghiệm mà vẫn dẫn đến hai kiến nghị khác nhau. Trước khi nhờ AI hòa giải, hãy viết đầy đủ mỗi nhận định với chủ thể, việc được đánh giá, thời điểm và tập người mà nhóm muốn nói tới. Đôi khi chỉ bước đó đã giải được phần lớn bất đồng.",
          "en": "Surveys and interviews may both accurately reflect experience yet lead to different recommendations. Before asking AI to reconcile them, specify who is speaking, what was assessed, when, and to whom each claim should apply. That alone can resolve much of the disagreement.",
          "zh": "问卷和访谈可能都准确反映体验，却导向不同建议。请人工智能调和之前，写清每个判断的主体、评价对象、时间和拟适用的人群。有时仅此一步便能化解大部分分歧。"
        }
      }
    ],
    "samplePrompt": {
      "title": {
        "vi": "Thử bảng tích hợp",
        "en": "Test a joint display",
        "zh": "测试联合展示表"
      },
      "modelParams": {
        "vi": "Bài tập cho trợ lý văn bản. Dùng phiên mới, tắt truy xuất ngoài, đặt nhiệt độ 0 nếu có. Ghi công cụ, phiên bản và ngày chạy. Đáp án tính tay.",
        "en": "Text assistant exercise. Use a fresh session, no external retrieval and temperature 0 if supported. Record tool, version and date. Manual answer key.",
        "zh": "文本助手练习。新建会话，关闭外部检索，支持时设温度0。记录工具、版本和日期。答案人工推导。"
      },
      "promptText": {
        "vi": "Điểm S1 đến S8 là 5, 4, 4, 5, 3, 2, 2, 1. S4 mô tả suôn sẻ, S8 chỉ nói về học phí, những người khác kể trở ngại. Chia theo ngưỡng 4, đếm ba trạng thái, không tạo lời trích. Nếu cấm nối, rút kết luận nào?",
        "en": "S1 to S8 score 5, 4, 4, 5, 3, 2, 2, 1. S4 reports ease, S8 mentions only tuition, others report friction. Split at 4, count three states, invent no quotes. What must go without linkage?",
        "zh": "S1至S8评分为5、4、4、5、3、2、2、1。S4说顺利，S8只谈学费，其余讲述阻碍。以4为界统计三种状态，勿编造引文。不能关联时须撤回什么？"
      },
      "hitlCheck": {
        "vi": "So từng mã với bản gốc, đặc biệt S8.",
        "en": "Check each ID against the original, especially S8.",
        "zh": "对照原文核实每个编号，尤其是S8。"
      }
    },
    "checklist": [
      {
        "vi": "Hai nguồn có hỏi cùng một việc?",
        "en": "Do both sources ask the same thing?",
        "zh": "两来源问的是同一件事吗？"
      },
      {
        "vi": "Có quyền ghép từng người?",
        "en": "Is individual linkage permitted?",
        "zh": "允许个人关联吗？"
      },
      {
        "vi": "Đã giữ trường hợp trái chiều?",
        "en": "Are contrary cases retained?",
        "zh": "保留反例了吗？"
      }
    ],
    "faq": [
      {
        "q": {
          "vi": "Có thể dùng 6/8 cho cả trường?",
          "en": "Does 6/8 apply campus-wide?",
          "zh": "6/8适用于全校吗？"
        },
        "a": {
          "vi": "Không. Tám người được chọn có chủ đích.",
          "en": "No. The eight were purposively selected.",
          "zh": "不适用。八人是有目的选取的。"
        }
      },
      {
        "q": {
          "vi": "Phiếu ẩn danh còn dùng được không?",
          "en": "Are anonymous forms useful?",
          "zh": "匿名问卷还有用吗？"
        },
        "a": {
          "vi": "Có thể đối chiếu chủ đề chung khi được phép, tránh ghép cá nhân.",
          "en": "Compare shared themes where authorized without matching people.",
          "zh": "获准时可比较共同主题，不关联个人。"
        }
      },
      {
        "q": {
          "vi": "AI có thể tạo trích dẫn từ tóm tắt?",
          "en": "Can AI quote from summaries?",
          "zh": "人工智能能从摘要生成原话吗？"
        },
        "a": {
          "vi": "Chỉ ghi diễn giải. Trích nguyên văn cần có bản gốc.",
          "en": "Paraphrase only. Verbatim quotes require originals.",
          "zh": "只能转述。逐字引用须有原文。"
        }
      }
    ],
    "keyReferences": [
      {
        "cite": "Castro et al., 2010",
        "apa": "Castro, F. G., Kellison, J. G., Boyd, S. J., & Kopak, A. (2010). A methodology for conducting integrative mixed methods research and data analyses. Journal of Mixed Methods Research, 4(4), 342–360.",
        "url": "https://doi.org/10.1177/1558689810382916"
      },
      {
        "cite": "Cumming, 2014",
        "apa": "Cumming, G. (2014). The new statistics: Why and how. Psychological Science, 25(1), 7–29.",
        "url": "https://doi.org/10.1177/0956797613504966"
      },
      {
        "cite": "Denscombe, 2008",
        "apa": "Denscombe, M. (2008). Communities of practice: A research paradigm for the mixed methods approach. Journal of Mixed Methods Research, 2(3), 270–283.",
        "url": "https://doi.org/10.1177/1558689808316807"
      },
      {
        "cite": "Fetters et al., 2013",
        "apa": "Fetters, M. D., Curry, L. A., & Creswell, J. W. (2013). Achieving integration in mixed methods designs—Principles and practices. Health Services Research, 48(6, Pt. 2), 2134–2156.",
        "url": "https://doi.org/10.1111/1475-6773.12117"
      },
      {
        "cite": "Gale et al., 2013",
        "apa": "Gale, N. K., Heath, G., Cameron, E., Rashid, S., & Redwood, S. (2013). Using the framework method for the analysis of qualitative data in multi-disciplinary health research. BMC Medical Research Methodology, 13(1), Article 117.",
        "url": "https://doi.org/10.1186/1471-2288-13-117"
      },
      {
        "cite": "Greene et al., 1989",
        "apa": "Greene, J. C., Caracelli, V. J., & Graham, W. F. (1989). Toward a conceptual framework for mixed-method evaluation designs. Educational Evaluation and Policy Analysis, 11(3), 255–274.",
        "url": "https://doi.org/10.3102/01623737011003255"
      },
      {
        "cite": "Guetterman et al., 2015",
        "apa": "Guetterman, T. C., Fetters, M. D., & Creswell, J. W. (2015). Integrating quantitative and qualitative results in health science mixed methods research through joint displays. Annals of Family Medicine, 13(6), 554–561.",
        "url": "https://doi.org/10.1370/afm.1865"
      },
      {
        "cite": "Hsieh & Shannon, 2005",
        "apa": "Hsieh, H.-F., & Shannon, S. E. (2005). Three approaches to qualitative content analysis. Qualitative Health Research, 15(9), 1277–1288.",
        "url": "https://doi.org/10.1177/1049732305276687"
      },
      {
        "cite": "Johnson et al., 2007",
        "apa": "Johnson, R. B., Onwuegbuzie, A. J., & Turner, L. A. (2007). Toward a definition of mixed methods research. Journal of Mixed Methods Research, 1(2), 112–133.",
        "url": "https://doi.org/10.1177/1558689806298224"
      },
      {
        "cite": "Johnson et al., 2019",
        "apa": "Johnson, R. B., Russo, F., & Schoonenboom, J. (2019). Causation in mixed methods research: The meeting of philosophy, science, and practice. Journal of Mixed Methods Research, 13(2), 143–162.",
        "url": "https://doi.org/10.1177/1558689817719610"
      },
      {
        "cite": "Levitt et al., 2018",
        "apa": "Levitt, H. M., Bamberg, M., Creswell, J. W., Frost, D. M., Josselson, R., & Suárez-Orozco, C. (2018). Journal article reporting standards for qualitative primary, qualitative meta-analytic, and mixed methods research in psychology: The APA Publications and Communications Board task force report. American Psychologist, 73(1), 26–46.",
        "url": "https://doi.org/10.1037/amp0000151"
      },
      {
        "cite": "Malterud et al., 2016",
        "apa": "Malterud, K., Siersma, V. D., & Guassora, A. D. (2016). Sample size in qualitative interview studies: Guided by information power. Qualitative Health Research, 26(13), 1753–1760.",
        "url": "https://doi.org/10.1177/1049732315617444"
      },
      {
        "cite": "Meyer, 2018",
        "apa": "Meyer, M. N. (2018). Practical tips for ethical data sharing. Advances in Methods and Practices in Psychological Science, 1(1), 131–144.",
        "url": "https://doi.org/10.1177/2515245917747656"
      },
      {
        "cite": "Miller et al., 2013",
        "apa": "Miller, W. L., Crabtree, B. F., Harrison, M. I., & Fennell, M. L. (2013). Integrating mixed methods in health services and delivery system research. Health Services Research, 48(6, Pt. 2), 2125–2133.",
        "url": "https://doi.org/10.1111/1475-6773.12123"
      },
      {
        "cite": "Nosek et al., 2018",
        "apa": "Nosek, B. A., Ebersole, C. R., DeHaven, A. C., & Mellor, D. T. (2018). The preregistration revolution. Proceedings of the National Academy of Sciences, 115(11), 2600–2606.",
        "url": "https://doi.org/10.1073/pnas.1708274114"
      },
      {
        "cite": "O'Cathain et al., 2010",
        "apa": "O'Cathain, A., Murphy, E., & Nicholl, J. (2010). Three techniques for integrating data in mixed methods studies. BMJ, 341, Article c4587.",
        "url": "https://doi.org/10.1136/bmj.c4587"
      },
      {
        "cite": "O'Cathain et al., 2009",
        "apa": "O'Cathain, A., Nicholl, J., & Murphy, E. (2009). Structural issues affecting mixed methods studies in health research: A qualitative study. BMC Medical Research Methodology, 9(1), Article 82.",
        "url": "https://doi.org/10.1186/1471-2288-9-82"
      },
      {
        "cite": "Reeves et al., 2008",
        "apa": "Reeves, S., Albert, M., Kuper, A., & Hodges, B. D. (2008). Why use theories in qualitative research? BMJ, 337, Article a949.",
        "url": "https://doi.org/10.1136/bmj.a949"
      },
      {
        "cite": "Tashakkori & Creswell, 2007",
        "apa": "Tashakkori, A., & Creswell, J. W. (2007). Editorial: Exploring the nature of research questions in mixed methods research. Journal of Mixed Methods Research, 1(3), 207–211.",
        "url": "https://doi.org/10.1177/1558689807302814"
      },
      {
        "cite": "Tong et al., 2007",
        "apa": "Tong, A., Sainsbury, P., & Craig, J. (2007). Consolidated criteria for reporting qualitative research (COREQ): A 32-item checklist for interviews and focus groups. International Journal for Quality in Health Care, 19(6), 349–357.",
        "url": "https://doi.org/10.1093/intqhc/mzm042"
      }
    ],
    "dictionarySlugs": [
      "mixed-methods-research",
      "mixed-methods-question",
      "convergent-parallel-design",
      "explanatory-sequential-design",
      "integration-at-the-level-of-design",
      "integration-at-the-level-of-methods",
      "sample-integration-legitimation",
      "joint-display",
      "side-by-side-comparison",
      "integration-statement"
    ],
    "relatedArticleIds": [
      "ai-art-13",
      "ai-art-08",
      "ai-art-09"
    ],
    "actionLabHref": "/phuong-phap-nghien-cuu/soan-phuong-phap",
    "actionLabLabel": {
      "vi": "Thử soạn phương pháp nghiên cứu",
      "en": "Draft a methods section",
      "zh": "练习撰写研究方法"
    }
  }
];

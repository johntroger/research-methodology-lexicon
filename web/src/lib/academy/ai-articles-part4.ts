import type { AiResearchArticle } from "./ai-articles-types.ts";

export const AI_ARTICLES_PART_4: AiResearchArticle[] = [
  {
    "id": "ai-art-16",
    "slug": "ai-bien-kiem-soat-dag-dao-tao-va-thu-nhap",
    "category": "ai-quantitative-code",
    "paradigm": "causal",
    "level": "masters",
    "readingTimeMin": 20,
    "publishedAt": "2026-12-31",
    "updatedAt": "2026-12-31",
    "title": {
      "vi": "AI đề nghị thêm biến kiểm soát. Biến nào có thể làm lệch ước lượng?",
      "en": "AI suggests more controls. Which ones could bias the estimate?",
      "zh": "人工智能建议增加控制变量。哪些会使估计偏离目标？"
    },
    "keywords": {
      "vi": "đồ thị nhân quả, tiêu chuẩn cửa sau, biến trung gian, sai lệch biến va chạm, phản thực, biến bị bỏ sót",
      "en": "causal graph, backdoor criterion, mediator, collider bias, counterfactual, omitted variable",
      "zh": "因果图, 后门准则, 中介变量, 碰撞偏误, 反事实, 遗漏变量"
    },
    "revisionNote": {
      "vi": "Phiên bản 1.0. Codex hỗ trợ soạn thảo và dịch. Ví dụ tự xây dựng, chưa qua phản biện độc lập.",
      "en": "Version 1.0. Codex assisted drafting and translation. Original worked example, no independent review yet.",
      "zh": "版本1.0。Codex辅助起草与翻译。原创示例，尚未经独立评审。"
    },
    "abstractSummary": {
      "vi": "Kiểm tra biến kiểm soát do AI chọn bằng hai sơ đồ nhân quả. Tính lại chênh lệch thu nhập khi đổi thời điểm đo chức vụ hoặc lọc mẫu dự án.",
      "en": "Audit AI-selected controls with two causal diagrams. Revisit earnings gaps as grade timing and project selection change.",
      "zh": "用两张因果图核查人工智能选取的控制变量，考察职级时间与项目筛选如何改变收入差。"
    },
    "directAnswer": {
      "vi": "Muốn đo tác động tổng của đào tạo, hãy kiểm tra chức vụ trước khi học như một nguyên nhân chung có thể cần điều chỉnh. Tránh giữ cố định chức vụ do đào tạo tạo ra và kiểm tra liệu tệp có chỉ chứa người được chọn vào dự án hay không.",
      "en": "For total training effects check baseline grade as a possible common cause requiring adjustment. Avoid holding training-induced promotions fixed and check whether the file includes only selected project members.",
      "zh": "估计培训总效应时，考察先前职级是否为需要调整的共同原因。避免固定培训带来的晋升，并检查档案是否仅含项目入选者。"
    },
    "executiveTakeaways": [
      {
        "vi": "Ghi ngày có hiệu lực của từng biến.",
        "en": "Record each variable's effective date.",
        "zh": "记录每个变量的生效日期。"
      },
      {
        "vi": "Xác định đường bị chặn hoặc mở khi điều chỉnh.",
        "en": "Identify paths blocked or opened by adjustment.",
        "zh": "找出调整阻断或打开的路径。"
      },
      {
        "vi": "Kiểm tra ai đã biến mất trước khi nhận tệp.",
        "en": "Check who disappeared before delivery.",
        "zh": "检查交付前哪些人已被排除。"
      }
    ],
    "comparisonTable": {
      "caption": {
        "vi": "Bảng 1. Quyết định cho tác động tổng trong các sơ đồ mô phỏng của ban biên tập",
        "en": "Table 1. Total effect decisions in editorial simulations",
        "zh": "表1. 编辑模拟图中的总效应决策"
      },
      "headers": [
        {
          "vi": "Biến",
          "en": "Variable",
          "zh": "变量"
        },
        {
          "vi": "Vai trò",
          "en": "Role",
          "zh": "角色"
        },
        {
          "vi": "Quyết định",
          "en": "Decision",
          "zh": "决定"
        }
      ],
      "rows": [
        [
          {
            "vi": "Chức vụ cũ C",
            "en": "Prior grade C",
            "zh": "原职级C"
          },
          {
            "vi": "Nguyên nhân chung",
            "en": "Common cause",
            "zh": "共同原因"
          },
          {
            "vi": "Điều chỉnh theo C",
            "en": "Adjust for C",
            "zh": "调整C"
          }
        ],
        [
          {
            "vi": "Chức vụ mới M",
            "en": "New grade M",
            "zh": "新职级M"
          },
          {
            "vi": "Trung gian",
            "en": "Mediator",
            "zh": "中介"
          },
          {
            "vi": "Giữ đường qua M mở",
            "en": "Keep M path open",
            "zh": "保持M路径开放"
          }
        ],
        [
          {
            "vi": "Danh sách S",
            "en": "Selection S",
            "zh": "入选S"
          },
          {
            "vi": "Điểm va chạm",
            "en": "Collider",
            "zh": "碰撞点"
          },
          {
            "vi": "Tránh lọc theo S",
            "en": "Avoid filtering on S",
            "zh": "避免按S筛选"
          }
        ]
      ]
    },
    "sections": [
      {
        "id": "study-16-1",
        "heading": {
          "vi": "Một cột chức vụ, hai câu hỏi",
          "en": "One job title, two questions",
          "zh": "一个职级字段，两个问题"
        },
        "paragraphs": [
          {
            "vi": "Một doanh nghiệp trả học phí cho khóa phân tích dữ liệu. Cuối năm, phòng nhân sự nhờ trợ lý AI tìm xem người học có tăng thu nhập hay không. Tệp lương có các cột thâm niên, chức vụ, phòng ban, số dự án mới và đánh giá của quản lý. Trợ lý chọn tất cả vì chúng giúp dự báo lương. Sau khi chạy lại, hệ số của việc đi học gần bằng không. Một giám đốc định cắt ngân sách. Trước khi gửi báo cáo, nhà phân tích hỏi một câu rất cụ thể. Nếu người học được đề bạt nhờ kỹ năng mới, khoản tăng lương do đề bạt có được tính vào lợi ích chương trình không?",
            "en": "A firm pays for a data analysis course. At year end HR asks an AI assistant whether training raised earnings. Payroll lists tenure, grade, department, new projects and manager ratings. The assistant selects all of them to predict pay. The training coefficient then approaches zero. A director plans budget cuts. Before reporting, the analyst asks whether raises from promotions earned through new skills should count as programme benefits.",
            "zh": "企业资助数据分析课程。年末人事部请人工智能判断培训是否提高收入。工资表有工龄、职级、部门、新项目数和主管评分。助手为预测工资选了全部字段，培训系数随即接近零。主管打算削减预算。提交报告前，分析者问，若员工靠新技能晋升，升职带来的加薪算不算项目收益？"
          },
          {
            "vi": "Giả sử câu trả lời là có. Đối tượng của bài toán là mọi nhân viên đủ điều kiện vào ngày mở lớp. Phương án thứ nhất cho mỗi người bắt đầu khóa học trong tuần đó, phương án thứ hai hoãn việc học đến sau kỳ theo dõi. Kết quả là tổng thu nhập từ lao động trong sáu tháng kế tiếp, kể cả ở nơi làm mới nếu có thể thu thập hợp lệ. Chênh lệch trung bình giữa hai phương án là tác động tổng cần tìm. Việc giữ nguyên chức vụ suốt sáu tháng chưa bao giờ nằm trong hai phương án (Hernán & Robins, 2016).",
            "en": "Suppose yes. The target population is all employees eligible when the course opens. One strategy starts each employee that week. The other postpones training beyond follow-up. The outcome is total labour earnings over the next six months, including new employers where lawfully observable. The average contrast is the total effect sought. Neither strategy requires grade to remain fixed for six months (Hernán & Robins, 2016).",
            "zh": "假定算。目标人群为开课时所有符合条件的员工。一个方案让每人在当周开始学习，另一个推迟至随访结束。结果是随后六个月的劳动总收入，合法可得时包括新雇主的工资。两方案的平均差就是目标总效应。两个方案都没要求职级六个月不变 (Hernán & Robins, 2016)。"
          },
          {
            "vi": "Với một người đã học, mức thu nhập nếu hoãn học là kết quả phản thực (counterfactual). Ta không thể quan sát cùng người ấy đi theo cả hai lịch trong cùng kỳ. Đó là vấn đề cơ bản của suy luận nhân quả (fundamental problem of causal inference). Mức lương năm trước có thể hữu ích để tìm người so sánh nhưng không tự đóng vai thu nhập mà người ấy sẽ nhận năm nay nếu hoãn. Thị trường lao động và chính sách thưởng đều có thể đã thay đổi (Pearl, 2009).",
            "en": "For a learner, earnings under postponement are a counterfactual outcome. We cannot observe that person following both schedules over the same period. This is the fundamental problem of causal inference. Last year's pay can help identify comparators but cannot automatically stand in for this year's earnings without training. Labour markets and bonuses may have changed (Pearl, 2009).",
            "zh": "对已参训者而言，推迟培训时的收入是反事实结果。无法同时观察同一人在同期执行两个方案，这正是因果推断的基本问题。去年工资可帮助寻找对照，却不能自动替代今年推迟培训时的收入。劳动力市场和奖金政策都可能改变 (Pearl, 2009)。"
          },
          {
            "vi": "Đây là phân tích phương pháp dựa trên nguồn chọn có chủ đích về đồ thị, đánh giá chương trình và sai lệch chọn mẫu. Các con số của doanh nghiệp đều là mô phỏng. Bài viết giới hạn ở một lần bắt đầu học, một kỳ đo và tác động trung bình trong nhóm đủ điều kiện. Mục tiêu là để người đọc kiểm tra đề xuất điều chỉnh của AI trước khi mở bảng kết quả, sau đó biết điều gì còn phải xác minh khi hai mô hình cho kết luận khác nhau.",
            "en": "This methodological analysis draws selectively on graph theory, programme evaluation and selection bias. All company figures are simulated. We consider one training start, one observation period and the average effect among eligible workers. Readers will audit AI adjustment advice before opening results and know what to verify when models disagree.",
            "zh": "本文有目的地选取图模型、项目评估和选择偏差文献进行方法分析。企业数字均为模拟。范围限于一次开课、一个观察期及合资格者平均效应。读者可在查看结果前核查人工智能的调整建议，并在模型结论不同时明确还要核实什么。"
          }
        ],
        "leadAnswer": {
          "vi": "Chỉ nên thêm biến kiểm soát sau khi xác định tác động cần đo và vai trò của biến trong quá trình tạo dữ liệu. Với cùng tên cột chức vụ, thông tin lưu trước khi đăng ký học có thể giúp so sánh công bằng hơn. Chức vụ cập nhật sau khóa học lại có thể ghi nhận chính thành quả cần đo (Cinelli et al., 2024).",
          "en": "Add a control only after defining the effect and the variable's role in data generation. Under the same job title heading, a record from before enrolment may improve comparability. The title updated after training could record exactly the benefit of interest (Cinelli et al., 2024).",
          "zh": "先界定目标效应与变量在数据形成过程中的作用，再决定是否控制。同一个职级字段，报名前的记录可能改善可比性，培训后更新的职级却可能恰是要衡量的成果 (Cinelli et al., 2024)。"
        }
      }
    ],
    "samplePrompt": {
      "title": {
        "vi": "Kiểm tra đường điều chỉnh",
        "en": "Audit adjustment paths",
        "zh": "核查调整路径"
      },
      "modelParams": {
        "vi": "Bài tập cho trợ lý văn bản. Dùng phiên mới, tắt truy xuất ngoài, đặt nhiệt độ 0 nếu có. Ghi công cụ, phiên bản và ngày chạy. Đáp án tính tay.",
        "en": "Text assistant exercise. Use a fresh session, no external retrieval and temperature 0 if supported. Record tool, version and date. Manual answer key.",
        "zh": "文本助手练习。新建会话，关闭外部检索，支持时设温度0。记录工具、版本和日期。答案人工推导。"
      },
      "promptText": {
        "vi": "T là bắt đầu học, Y là thu nhập. Xét C → T, C → Y, T → M, M → Y, T → Y. Liệt kê đường cửa sau và tập điều chỉnh tối thiểu cho tác động tổng. Lặp lại khi U không đo được gây ra cả T và Y.",
        "en": "T is starting training and Y earnings. Use C → T, C → Y, T → M, M → Y, T → Y. List backdoor paths and a minimal total effect adjustment set. Repeat with unmeasured U causing T and Y.",
        "zh": "T为参训，Y为收入。给定C → T、C → Y、T → M、M → Y、T → Y。列后门路径和总效应最小调整集。再加未测U同时导致T与Y重做。"
      },
      "hitlCheck": {
        "vi": "Đối chiếu với sơ đồ 2 rồi thêm U, không chấp nhận gợi ý dùng M thay U.",
        "en": "Check diagram 2 then add U. Reject substitution of M for U.",
        "zh": "核对图2后加入U，不能用M替代U。"
      }
    },
    "checklist": [
      {
        "vi": "Đã chốt đại lượng đích?",
        "en": "Target defined?",
        "zh": "目标已确定吗？"
      },
      {
        "vi": "Còn đối chứng trong mỗi tầng?",
        "en": "Controls in every stratum?",
        "zh": "每层都有对照吗？"
      },
      {
        "vi": "Có thể tái tạo danh sách ban đầu?",
        "en": "Can the original roster be reconstructed?",
        "zh": "能重建原始名单吗？"
      }
    ],
    "faq": [
      {
        "q": {
          "vi": "Dự báo tốt hơn là ít sai lệch hơn?",
          "en": "Does prediction imply less bias?",
          "zh": "预测更好就偏差更小吗？"
        },
        "a": {
          "vi": "Không. Kiểm tra đường nhân quả bị thay đổi.",
          "en": "No. Inspect affected causal paths.",
          "zh": "不一定。检查受影响的路径。"
        }
      },
      {
        "q": {
          "vi": "Xóa cột chọn mẫu có đủ không?",
          "en": "Is deleting selection enough?",
          "zh": "删除选择列就够了吗？"
        },
        "a": {
          "vi": "Không thể khôi phục hàng đã bị loại bằng cách bỏ cột.",
          "en": "Deleting a column cannot restore excluded rows.",
          "zh": "删列不能恢复被排除的行。"
        }
      },
      {
        "q": {
          "vi": "Nếu chỉ có chức vụ hiện tại?",
          "en": "What if only current grade exists?",
          "zh": "只有现职级怎么办？"
        },
        "a": {
          "vi": "Tìm lịch sử quyết định trước khi dùng làm biến nền.",
          "en": "Recover historical decisions before treating it as baseline.",
          "zh": "先查历史再当基线。"
        }
      }
    ],
    "keyReferences": [
      {
        "cite": "Angrist et al., 1996",
        "apa": "Angrist, J. D., Imbens, G. W., & Rubin, D. B. (1996). Identification of causal effects using instrumental variables. Journal of the American Statistical Association, 91(434), 444–455.",
        "url": "https://doi.org/10.1080/01621459.1996.10476902"
      },
      {
        "cite": "Cinelli et al., 2024",
        "apa": "Cinelli, C., Forney, A., & Pearl, J. (2024). A crash course in good and bad controls. Sociological Methods & Research, 53(3), 1071–1104.",
        "url": "https://doi.org/10.1177/00491241221099552"
      },
      {
        "cite": "Cumming, 2014",
        "apa": "Cumming, G. (2014). The new statistics: Why and how. Psychological Science, 25(1), 7–29.",
        "url": "https://doi.org/10.1177/0956797613504966"
      },
      {
        "cite": "Dehejia & Wahba, 1999",
        "apa": "Dehejia, R. H., & Wahba, S. (1999). Causal effects in nonexperimental studies: Reevaluating the evaluation of training programs. Journal of the American Statistical Association, 94(448), 1053–1062.",
        "url": "https://doi.org/10.1080/01621459.1999.10473858"
      },
      {
        "cite": "Dehejia & Wahba, 2002",
        "apa": "Dehejia, R. H., & Wahba, S. (2002). Propensity score-matching methods for nonexperimental causal studies. Review of Economics and Statistics, 84(1), 151–161.",
        "url": "https://doi.org/10.1162/003465302317331982"
      },
      {
        "cite": "Ferguson et al., 2020",
        "apa": "Ferguson, K. D., McCann, M., Katikireddi, S. V., Thomson, H., Green, M. J., Smith, D. J., & Lewsey, J. D. (2020). Evidence synthesis for constructing directed acyclic graphs (ESC-DAGs): A novel and systematic method for building directed acyclic graphs. International Journal of Epidemiology, 49(1), 322–329.",
        "url": "https://doi.org/10.1093/ije/dyz150"
      },
      {
        "cite": "Funk et al., 2011",
        "apa": "Funk, M. J., Westreich, D., Wiesen, C., Stürmer, T., Brookhart, M. A., & Davidian, M. (2011). Doubly robust estimation of causal effects. American Journal of Epidemiology, 173(7), 761–767.",
        "url": "https://doi.org/10.1093/aje/kwq439"
      },
      {
        "cite": "Greenland et al., 1999",
        "apa": "Greenland, S., Pearl, J., & Robins, J. M. (1999). Causal diagrams for epidemiologic research:. Epidemiology, 10(1), 37–48.",
        "url": "https://doi.org/10.1097/00001648-199901000-00008"
      },
      {
        "cite": "Griffith et al., 2020",
        "apa": "Griffith, G. J., Morris, T. T., Tudball, M. J., Herbert, A., Mancano, G., Pike, L., Sharp, G. C., Sterne, J., Palmer, T. M., Davey Smith, G., Tilling, K., Zuccolo, L., Davies, N. M., & Hemani, G. (2020). Collider bias undermines our understanding of COVID-19 disease risk and severity. Nature Communications, 11(1), Article 5749.",
        "url": "https://doi.org/10.1038/s41467-020-19478-2"
      },
      {
        "cite": "Hernán & Robins, 2016",
        "apa": "Hernán, M. A., & Robins, J. M. (2016). Using big data to emulate a target trial when a randomized trial is not available: Table 1. American Journal of Epidemiology, 183(8), 758–764.",
        "url": "https://doi.org/10.1093/aje/kwv254"
      },
      {
        "cite": "Hernán et al., 2004",
        "apa": "Hernán, M. A., Hernández-Díaz, S., & Robins, J. M. (2004). A structural approach to selection bias:. Epidemiology, 15(5), 615–625.",
        "url": "https://doi.org/10.1097/01.ede.0000135174.63482.43"
      },
      {
        "cite": "Imai et al., 2010",
        "apa": "Imai, K., Keele, L., & Yamamoto, T. (2010). Identification, inference and sensitivity analysis for causal mediation effects. Statistical Science, 25(1), 51–71.",
        "url": "https://doi.org/10.1214/10-sts321"
      },
      {
        "cite": "Meyer, 2018",
        "apa": "Meyer, M. N. (2018). Practical tips for ethical data sharing. Advances in Methods and Practices in Psychological Science, 1(1), 131–144.",
        "url": "https://doi.org/10.1177/2515245917747656"
      },
      {
        "cite": "Myers et al., 2011",
        "apa": "Myers, J. A., Rassen, J. A., Gagne, J. J., Huybrechts, K. F., Schneeweiss, S., Rothman, K. J., Joffe, M. M., & Glynn, R. J. (2011). Effects of adjusting for instrumental variables on bias and precision of effect estimates. American Journal of Epidemiology, 174(11), 1213–1222.",
        "url": "https://doi.org/10.1093/aje/kwr364"
      },
      {
        "cite": "Naimi et al., 2017",
        "apa": "Naimi, A. I., Cole, S. R., & Kennedy, E. H. (2017). An introduction to G methods. International Journal of Epidemiology, 46(2), 756–762.",
        "url": "https://doi.org/10.1093/ije/dyw323"
      },
      {
        "cite": "Nosek et al., 2018",
        "apa": "Nosek, B. A., Ebersole, C. R., DeHaven, A. C., & Mellor, D. T. (2018). The preregistration revolution. Proceedings of the National Academy of Sciences, 115(11), 2600–2606.",
        "url": "https://doi.org/10.1073/pnas.1708274114"
      },
      {
        "cite": "Pearl, 2009",
        "apa": "Pearl, J. (2009). Causal inference in statistics: An overview. Statistics Surveys, 3, 96–146.",
        "url": "https://doi.org/10.1214/09-ss057"
      },
      {
        "cite": "Rosenbaum & Rubin, 1983",
        "apa": "Rosenbaum, P. R., & Rubin, D. B. (1983). The central role of the propensity score in observational studies for causal effects. Biometrika, 70(1), 41–55.",
        "url": "https://doi.org/10.1093/biomet/70.1.41"
      },
      {
        "cite": "Schisterman et al., 2009",
        "apa": "Schisterman, E. F., Cole, S. R., & Platt, R. W. (2009). Overadjustment bias and unnecessary adjustment in epidemiologic studies. Epidemiology, 20(4), 488–495.",
        "url": "https://doi.org/10.1097/ede.0b013e3181a819a1"
      },
      {
        "cite": "Tennant et al., 2021",
        "apa": "Tennant, P. W. G., Murray, E. J., Arnold, K. F., Berrie, L., Fox, M. P., Gadd, S. C., Harrison, W. J., Keeble, C., Ranker, L. R., Textor, J., Tomova, G. D., Gilthorpe, M. S., & Ellison, G. T. H. (2021). Use of directed acyclic graphs (DAGs) to identify confounders in applied health research: Review and recommendations. International Journal of Epidemiology, 50(2), 620–632.",
        "url": "https://doi.org/10.1093/ije/dyaa213"
      },
      {
        "cite": "Textor et al., 2016",
        "apa": "Textor, J., van der Zander, B., Gilthorpe, M. S., Liśkiewicz, M., & Ellison, G. T. H. (2016). Robust causal inference using directed acyclic graphs: The R package ‘dagitty’. International Journal of Epidemiology, 45(6), 1887–1894.",
        "url": "https://doi.org/10.1093/ije/dyw341"
      },
      {
        "cite": "VanderWeele, 2016",
        "apa": "VanderWeele, T. J. (2016). Explanation in causal inference: Developments in mediation and interaction. International Journal of Epidemiology, 45(6), 1904–1908.",
        "url": "https://doi.org/10.1093/ije/dyw277"
      },
      {
        "cite": "VanderWeele, 2019",
        "apa": "VanderWeele, T. J. (2019). Principles of confounder selection. European Journal of Epidemiology, 34(3), 211–219.",
        "url": "https://doi.org/10.1007/s10654-019-00494-6"
      }
    ],
    "dictionarySlugs": [
      "directed-acyclic-graphs-dags",
      "causal-graphical-models-judea-pearl",
      "backdoor-criterion-pearl",
      "d-separation",
      "collider-bias",
      "mediator",
      "overcontrol-bias",
      "omitted-variable-bias-ovb",
      "counterfactual",
      "fundamental-problem-of-causal-inference"
    ],
    "relatedArticleIds": [
      "ai-art-13",
      "ai-art-10",
      "ai-art-18"
    ],
    "actionLabHref": "/phuong-phap-nghien-cuu/kiem-toan-csv",
    "actionLabLabel": {
      "vi": "Kiểm tra dữ liệu CSV",
      "en": "Audit CSV data",
      "zh": "核查CSV数据"
    }
  },
  {
    "id": "ai-art-17",
    "slug": "ai-bao-hoa-ly-thuyet-khi-nao-dung-phong-van",
    "category": "ai-qualitative-coding",
    "paradigm": "qualitative",
    "level": "masters",
    "readingTimeMin": 20,
    "publishedAt": "2026-12-31",
    "updatedAt": "2026-12-31",
    "title": {
      "vi": "AI đã tóm tắt hết bản ghi. Đã đến lúc dừng phỏng vấn chưa?",
      "en": "AI has summarized every transcript. Is it time to stop interviewing?",
      "zh": "人工智能已总结全部记录。该停止访谈了吗？"
    },
    "keywords": {
      "vi": "lý thuyết nền, chọn mẫu lý thuyết, so sánh liên tục, mã hóa mở, mã hóa trục, mã hóa chọn lọc, bão hòa lý thuyết",
      "en": "grounded theory, theoretical sampling, constant comparison, open coding, axial coding, selective coding, theoretical saturation",
      "zh": "扎根理论, 理论抽样, 持续比较, 开放式编码, 主轴编码, 选择性编码, 理论饱和"
    },
    "revisionNote": {
      "vi": "Phiên bản 1.0. Codex hỗ trợ soạn thảo và dịch. Ví dụ tự xây dựng, chưa qua phản biện độc lập.",
      "en": "Version 1.0. Codex assisted drafting and translation. Original worked example, no independent review yet.",
      "zh": "版本1.0。Codex辅助起草与翻译。原创示例，尚未经独立评审。"
    },
    "abstractSummary": {
      "vi": "Từ sáu hồ sơ cửa hàng mô phỏng, tìm trường hợp trái chiều, viết bản ghi nhớ và quyết định nên mời ai tiếp theo khi AI không còn tìm thấy mã mới.",
      "en": "Use six simulated shop records to find exceptions, write a memo and choose the next interview when AI finds no new codes.",
      "zh": "用六份模拟店铺档案找反例、写备忘录，在人工智能找不到新编码时决定接下来访谈谁。"
    },
    "directAnswer": {
      "vi": "Chưa nên dừng chỉ vì AI đã tóm tắt hết và không tìm thêm mã. Hãy xác định quan hệ nào còn yếu, tìm người có thể kể ngoại lệ và ghi điều làm nhóm đổi ý. Nếu hết kinh phí trước khi kiểm tra, hãy công khai giới hạn đó.",
      "en": "Do not stop solely because AI summarized everything without new codes. Identify weak relationships, seek people with exceptions and log what changes the account. Disclose when funding ends before testing.",
      "zh": "不能仅因人工智能总结完且无新编码就停止。找出薄弱关系，寻找能讲述例外的人，记录改变解释的依据。若检验前经费耗尽，须披露限制。"
    },
    "executiveTakeaways": [
      {
        "vi": "Mã lặp vẫn có thể mang nghĩa mới.",
        "en": "Repeated codes can carry new meanings.",
        "zh": "重复编码仍可有新意义。"
      },
      {
        "vi": "Mỗi lời mời cần gắn với một câu hỏi đang mở.",
        "en": "Link each invitation to an open question.",
        "zh": "每次邀请对应一个未决问题。"
      },
      {
        "vi": "Ghi riêng lý do dừng và điều kiện mở lại.",
        "en": "Separate stopping reasons from reopening criteria.",
        "zh": "分开记录停止理由和重启条件。"
      }
    ],
    "comparisonTable": {
      "caption": {
        "vi": "Bảng 1. Ba lần chọn trường hợp tiếp theo, ban biên tập mô phỏng",
        "en": "Table 1. Three simulated sampling decisions by the editors",
        "zh": "表1. 编辑模拟的三次抽样决策"
      },
      "headers": [
        {
          "vi": "Hồ sơ",
          "en": "Record",
          "zh": "档案"
        },
        {
          "vi": "Điều cần xét",
          "en": "Question",
          "zh": "问题"
        },
        {
          "vi": "Tìm tiếp",
          "en": "Seek next",
          "zh": "继续寻找"
        }
      ],
      "rows": [
        [
          {
            "vi": "P1 chờ duyệt",
            "en": "P1 waits",
            "zh": "P1待批"
          },
          {
            "vi": "Có cần giấy?",
            "en": "Is paper needed?",
            "zh": "一定要纸吗？"
          },
          {
            "vi": "Nơi có bản nháp số",
            "en": "A shop with digital drafts",
            "zh": "有电子草稿的店"
          }
        ],
        [
          {
            "vi": "P4 lưu nháp",
            "en": "P4 saves drafts",
            "zh": "P4存草稿"
          },
          {
            "vi": "Giấy còn tác dụng gì?",
            "en": "Other paper uses?",
            "zh": "纸还有何用途？"
          },
          {
            "vi": "Nơi cần giữ chữ ký",
            "en": "Where signatures matter",
            "zh": "须留签字的店"
          }
        ],
        [
          {
            "vi": "P6 chốt trước",
            "en": "P6 finalizes first",
            "zh": "P6先结单"
          },
          {
            "vi": "Miễn phạt có đáng tin?",
            "en": "Is the waiver credible?",
            "zh": "免责可信吗？"
          },
          {
            "vi": "Nơi không tin cam kết",
            "en": "Where promises are doubted",
            "zh": "不信承诺的店"
          }
        ]
      ]
    },
    "sections": [
      {
        "id": "study-17-1",
        "heading": {
          "vi": "Sáu bản tóm tắt giống nhau",
          "en": "Six summaries that sound alike",
          "zh": "六份相似的摘要"
        },
        "paragraphs": [
          {
            "vi": "Một nhóm nghiên cứu tìm hiểu vì sao các cửa hàng nhỏ quay lại sổ giấy sau vài tháng dùng phần mềm quản lý đơn. Đến tối thứ sáu, sáu bản tóm tắt nằm cạnh nhau trên bàn. Bản nào cũng có ba cụm từ dễ học, sợ mất dữ liệu và ngại nhập hai lần. Trợ lý đề nghị đóng tuyển mẫu. Một thành viên từng bán hàng hỏi tại sao cửa hàng đông khách nhất vẫn duy trì cả hai hệ thống dù chủ tiệm than phiền nhiều nhất về việc nhập lặp. Không ai trả lời được từ các bản tóm tắt.",
            "en": "A team asks why small shops return to paper after months with order software. By Friday night six summaries lie side by side. All mention ease of learning, fear of data loss and reluctance to enter twice. The assistant suggests closing recruitment. A former salesperson asks why the busiest shop keeps both systems although its owner complains most about duplication. The summaries offer no answer.",
            "zh": "研究小组想知道小店为何在使用订单软件几个月后重回纸账。周五晚桌上摆着六份摘要，都提到易学、担心丢数据和不愿重复录入。助手建议结束招募。做过销售的成员问，最忙的店主最反感重复录入，为何仍保留两套系统？摘要无法回答。"
          },
          {
            "vi": "Thử mở lại biên bản. Chủ tiệm nói nhân viên có thể ghi đơn lên giấy ngay khi khách đổi ý, còn trên phần mềm chỉ tài khoản chủ mới có quyền sửa giá. Tờ giấy ở đây giúp giữ quyết định ở trạng thái có thể thay đổi cho tới khi người chịu trách nhiệm quay về. Nếu gọi tất cả là ngại dùng công nghệ, nhóm sẽ khuyên đào tạo lại nhân viên. Nếu lời giải liên quan đến quyền sửa sai, điều cần thử lại là cách phân quyền. Khác biệt giữa hai lời khuyên là lý do đáng để đầu tư thêm một cuộc phỏng vấn.",
            "en": "Reopen the record. Staff can note an order on paper when customers change their minds, but only the owner account can revise prices. Paper keeps a decision reversible until the responsible person returns. Labelling everything technology reluctance suggests retraining staff. If authority to correct errors matters, permissions deserve testing. The difference justifies another interview.",
            "zh": "重读记录。顾客改变主意时店员可以先记在纸上，但软件只有店主账号能改价。纸让决定在负责人回来前保持可改。把这一切叫作抗拒技术，就会建议再培训。若关键在纠错权限，值得试验的是权限分配。两条建议的差别足以支持再做一次访谈。"
          },
          {
            "vi": "Câu chuyện và mã hồ sơ dưới đây đều do ban biên tập dựng để thực hành. Chuyên khảo chọn có chủ đích các công trình về lý thuyết nền (grounded theory), những nghiên cứu trực tiếp xem xét diễn tiến bão hòa và các hướng dẫn minh bạch hóa phương pháp. Đơn vị phân tích là lần xử lý một đơn hàng có thay đổi. Một người có thể kể nhiều lần như vậy. Ta muốn giải thích lúc nào sổ giấy được giữ lại, chưa có mục tiêu đếm tỷ lệ doanh nghiệp nhỏ quay về cách làm cũ (Corbin & Strauss, 1990).",
            "en": "All accounts and IDs below are editorial simulations. We purposively select grounded theory scholarship, empirical investigations of saturation over time and reporting guidance. Our unit is an incident involving a changed order. One person may report several incidents. We aim to explain when paper is retained, without estimating how many small firms return to old practices (Corbin & Strauss, 1990).",
            "zh": "下文故事与编号均为编辑模拟。本文有目的地选取扎根理论文献、直接考察饱和过程的研究与透明报告指南。分析单位是一次处理有变动订单的事件。一个人可叙述多次事件。目标是解释何时保留纸账，暂不估计小企业恢复旧做法的比例 (Corbin & Strauss, 1990)。"
          }
        ],
        "leadAnswer": {
          "vi": "Có thể dừng một đợt phỏng vấn khi nhóm đã kiểm tra được những quan hệ quan trọng trong lời giải thích và biết rõ giới hạn của chúng. Việc trợ lý AI không tìm ra từ khóa mới chỉ cho thấy một đặc điểm của cách đọc hiện tại. Hãy thử đổi người được hỏi hoặc đổi tình huống để xem lời giải có đứng vững không (Saunders et al., 2018).",
          "en": "Consider ending an interview round when the team has examined key explanatory relationships and knows their limits. An AI assistant finding no new keywords tells us something about current reading practices. Change the person or situation to see whether the explanation holds (Saunders et al., 2018).",
          "zh": "当小组已检验解释中的关键关系并明确边界时，可考虑结束一轮访谈。人工智能助手没有发现新关键词，只反映当前阅读方式的一个特点。换个受访者或情境，看看解释是否仍成立 (Saunders et al., 2018)。"
        }
      }
    ],
    "samplePrompt": {
      "title": {
        "vi": "Tìm trường hợp trái chiều",
        "en": "Find contrary cases",
        "zh": "寻找反例"
      },
      "modelParams": {
        "vi": "Bài tập cho trợ lý văn bản. Dùng phiên mới, tắt truy xuất ngoài, đặt nhiệt độ 0 nếu có. Ghi công cụ, phiên bản và ngày chạy. Đáp án tính tay.",
        "en": "Text assistant exercise. Use a fresh session, no external retrieval and temperature 0 if supported. Record tool, version and date. Manual answer key.",
        "zh": "文本助手练习。新建会话，关闭外部检索，支持时设温度0。记录工具、版本和日期。答案人工推导。"
      },
      "promptText": {
        "vi": "P4 không có quyền sửa và lưu nháp. P5 có quyền nhưng giữ giấy ký. P6 thiếu quyền nhưng chốt trước vì được miễn phạt. Tìm phản chứng cho hai mệnh đề dùng giấy luôn thiếu quyền và thiếu quyền luôn chờ. Nêu người nên hỏi tiếp.",
        "en": "P4 lacks rights and saves drafts. P5 has rights and keeps signed paper. P6 lacks rights but finalizes under a waiver. Challenge two claims, paper users always lack rights and those lacking rights always wait. Who next?",
        "zh": "P4无权修改而存草稿，P5有权限仍留签字纸，P6无权限却因免责先结单。找出反驳用纸者必无权限及无权限者必等待的案例。下一步问谁？"
      },
      "hitlCheck": {
        "vi": "Mở lại P5 và P6, đối chiếu quyền với hành động.",
        "en": "Reopen P5 and P6 to compare authority with action.",
        "zh": "回查P5与P6的权限及行动。"
      }
    },
    "checklist": [
      {
        "vi": "Có bằng chứng cho mỗi mã?",
        "en": "Evidence for every code?",
        "zh": "各编码都有依据吗？"
      },
      {
        "vi": "Trường hợp nào làm đổi quan hệ?",
        "en": "Which case changed a relationship?",
        "zh": "哪个案例改变了关系？"
      },
      {
        "vi": "Có ghi lý do dừng thực tế?",
        "en": "Actual reason for stopping logged?",
        "zh": "记录真实停止原因了吗？"
      }
    ],
    "faq": [
      {
        "q": {
          "vi": "Có phải phỏng vấn đủ 12 người?",
          "en": "Are 12 interviews required?",
          "zh": "一定要访谈12人吗？"
        },
        "a": {
          "vi": "Không có mốc chung cho mọi mục tiêu và quần thể.",
          "en": "No count applies to all aims and populations.",
          "zh": "没有适用于所有目标与人群的次数。"
        }
      },
      {
        "q": {
          "vi": "Có thể chỉ giữ bản tóm tắt?",
          "en": "Keep only summaries?",
          "zh": "只留摘要吗？"
        },
        "a": {
          "vi": "Cần đường đối chiếu bằng chứng trong giới hạn đồng thuận và thời hạn lưu.",
          "en": "Retain an audit path within consent and retention limits.",
          "zh": "在同意与保存期限内保留核查路径。"
        }
      },
      {
        "q": {
          "vi": "Phản đối của người tham gia có giá trị gì?",
          "en": "What does participant disagreement add?",
          "zh": "参与者的异议有什么价值？"
        },
        "a": {
          "vi": "Dùng để xem lại bối cảnh và góc nhìn của người kể.",
          "en": "Revisit context and perspective.",
          "zh": "借此重看情境和叙述角度。"
        }
      }
    ],
    "keyReferences": [
      {
        "cite": "Birt et al., 2016",
        "apa": "Birt, L., Scott, S., Cavers, D., Campbell, C., & Walter, F. (2016). Member checking: A tool to enhance trustworthiness or merely a nod to validation? Qualitative Health Research, 26(13), 1802–1811.",
        "url": "https://doi.org/10.1177/1049732316654870"
      },
      {
        "cite": "Corbin & Strauss, 1990",
        "apa": "Corbin, J. M., & Strauss, A. (1990). Grounded theory research: Procedures, canons, and evaluative criteria. Qualitative Sociology, 13(1), 3–21.",
        "url": "https://doi.org/10.1007/bf00988593"
      },
      {
        "cite": "Gale et al., 2013",
        "apa": "Gale, N. K., Heath, G., Cameron, E., Rashid, S., & Redwood, S. (2013). Using the framework method for the analysis of qualitative data in multi-disciplinary health research. BMC Medical Research Methodology, 13(1), Article 117.",
        "url": "https://doi.org/10.1186/1471-2288-13-117"
      },
      {
        "cite": "Gioia et al., 2013",
        "apa": "Gioia, D. A., Corley, K. G., & Hamilton, A. L. (2013). Seeking qualitative rigor in inductive research: Notes on the gioia methodology. Organizational Research Methods, 16(1), 15–31.",
        "url": "https://doi.org/10.1177/1094428112452151"
      },
      {
        "cite": "Glaser, 1965",
        "apa": "Glaser, B. G. (1965). The constant comparative method of qualitative analysis. Social Problems, 12(4), 436–445.",
        "url": "https://doi.org/10.2307/798843"
      },
      {
        "cite": "Guest et al., 2006",
        "apa": "Guest, G., Bunce, A., & Johnson, L. (2006). How many interviews are enough? An experiment with data saturation and variability. Field Methods, 18(1), 59–82.",
        "url": "https://doi.org/10.1177/1525822x05279903"
      },
      {
        "cite": "Guest et al., 2020",
        "apa": "Guest, G., Namey, E., & Chen, M. (2020). A simple method to assess and report thematic saturation in qualitative research. PLOS ONE, 15(5), Article e0232076.",
        "url": "https://doi.org/10.1371/journal.pone.0232076"
      },
      {
        "cite": "Hennink et al., 2017",
        "apa": "Hennink, M. M., Kaiser, B. N., & Marconi, V. C. (2017). Code saturation versus meaning saturation: How many interviews are enough? Qualitative Health Research, 27(4), 591–608.",
        "url": "https://doi.org/10.1177/1049732316665344"
      },
      {
        "cite": "Hennink & Kaiser, 2022",
        "apa": "Hennink, M., & Kaiser, B. N. (2022). Sample sizes for saturation in qualitative research: A systematic review of empirical tests. Social Science & Medicine, 292, Article 114523.",
        "url": "https://doi.org/10.1016/j.socscimed.2021.114523"
      },
      {
        "cite": "Hsieh & Shannon, 2005",
        "apa": "Hsieh, H.-F., & Shannon, S. E. (2005). Three approaches to qualitative content analysis. Qualitative Health Research, 15(9), 1277–1288.",
        "url": "https://doi.org/10.1177/1049732305276687"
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
        "cite": "O’Brien et al., 2014",
        "apa": "O’Brien, B. C., Harris, I. B., Beckman, T. J., Reed, D. A., & Cook, D. A. (2014). Standards for reporting qualitative research: A synthesis of recommendations. Academic Medicine, 89(9), 1245–1251.",
        "url": "https://doi.org/10.1097/acm.0000000000000388"
      },
      {
        "cite": "O’Reilly & Parker, 2013",
        "apa": "O’Reilly, M., & Parker, N. (2013). ‘Unsatisfactory saturation’: A critical exploration of the notion of saturated sample sizes in qualitative research. Qualitative Research, 13(2), 190–197.",
        "url": "https://doi.org/10.1177/1468794112446106"
      },
      {
        "cite": "Ralph et al., 2015",
        "apa": "Ralph, N., Birks, M., & Chapman, Y. (2015). The methodological dynamism of grounded theory. International Journal of Qualitative Methods, 14(4), Article 1609406915611576.",
        "url": "https://doi.org/10.1177/1609406915611576"
      },
      {
        "cite": "Saunders et al., 2018",
        "apa": "Saunders, B., Sim, J., Kingstone, T., Baker, S., Waterfield, J., Bartlam, B., Burroughs, H., & Jinks, C. (2018). Saturation in qualitative research: Exploring its conceptualization and operationalization. Quality & Quantity, 52(4), 1893–1907.",
        "url": "https://doi.org/10.1007/s11135-017-0574-8"
      },
      {
        "cite": "Sbaraini et al., 2011",
        "apa": "Sbaraini, A., Carter, S. M., Evans, R. W., & Blinkhorn, A. (2011). How to do a grounded theory study: A worked example of a study of dental practices. BMC Medical Research Methodology, 11(1), Article 128.",
        "url": "https://doi.org/10.1186/1471-2288-11-128"
      },
      {
        "cite": "Tong et al., 2007",
        "apa": "Tong, A., Sainsbury, P., & Craig, J. (2007). Consolidated criteria for reporting qualitative research (COREQ): A 32-item checklist for interviews and focus groups. International Journal for Quality in Health Care, 19(6), 349–357.",
        "url": "https://doi.org/10.1093/intqhc/mzm042"
      },
      {
        "cite": "Tracy, 2010",
        "apa": "Tracy, S. J. (2010). Qualitative quality: Eight “big-tent” criteria for excellent qualitative research. Qualitative Inquiry, 16(10), 837–851.",
        "url": "https://doi.org/10.1177/1077800410383121"
      },
      {
        "cite": "Vasileiou et al., 2018",
        "apa": "Vasileiou, K., Barnett, J., Thorpe, S., & Young, T. (2018). Characterising and justifying sample size sufficiency in interview-based studies: Systematic analysis of qualitative health research over a 15-year period. BMC Medical Research Methodology, 18(1), Article 148.",
        "url": "https://doi.org/10.1186/s12874-018-0594-7"
      },
      {
        "cite": "Walker & Myrick, 2006",
        "apa": "Walker, D., & Myrick, F. (2006). Grounded theory: An exploration of process and procedure. Qualitative Health Research, 16(4), 547–559.",
        "url": "https://doi.org/10.1177/1049732305285972"
      }
    ],
    "dictionarySlugs": [
      "grounded-theory",
      "straussian-grounded-theory",
      "theoretical-sampling",
      "constant-comparative-method",
      "open-coding",
      "axial-coding",
      "selective-coding",
      "memos",
      "data-saturation-vs-theoretical-saturation",
      "theoretical-sensitivity"
    ],
    "relatedArticleIds": [
      "ai-art-15",
      "ai-art-08",
      "ai-art-16"
    ],
    "actionLabHref": "/phuong-phap-nghien-cuu/soan-phuong-phap",
    "actionLabLabel": {
      "vi": "Soạn phần phương pháp",
      "en": "Draft the methods section",
      "zh": "撰写方法部分"
    }
  },
  {
    "id": "ai-art-18",
    "slug": "ai-dich-thang-do-bat-bien-do-luong-cfa-da-nhom",
    "category": "ai-quantitative-code",
    "paradigm": "quantitative",
    "level": "masters",
    "readingTimeMin": 20,
    "publishedAt": "2026-12-31",
    "updatedAt": "2026-12-31",
    "title": {
      "vi": "Có thể so sánh điểm hài lòng giữa hai nhóm ngôn ngữ sau khi AI dịch thang đo?",
      "en": "Can we compare satisfaction across language groups after AI translation?",
      "zh": "人工智能翻译量表后，可以比较两个语言群体的满意度吗？"
    },
    "keywords": {
      "vi": "bất biến đo lường, CFA, phân tích đa nhóm, hệ số tải, điểm chặn, CFI, RMSEA",
      "en": "measurement invariance, CFA, multi-group analysis, factor loading, intercept, CFI, RMSEA",
      "zh": "测量不变性, CFA, 多群组分析, 因子载荷, 截距, CFI, RMSEA"
    },
    "revisionNote": {
      "vi": "Phiên bản 1.0. Codex hỗ trợ soạn thảo và dịch. Ví dụ tự xây dựng, chưa qua phản biện độc lập.",
      "en": "Version 1.0. Codex assisted drafting and translation. Original worked example, no independent review yet.",
      "zh": "版本1.0。Codex辅助起草与翻译。原创示例，尚未经独立评审。"
    },
    "abstractSummary": {
      "vi": "Kiểm tra thang đo AI dịch bằng CFA đa nhóm. Tính tay hai kịch bản cùng chênh 2 điểm và quyết định khi nào nên hoãn so sánh trung bình.",
      "en": "Audit AI translation with multigroup CFA. Calculate two different scenarios with a 2-point gap and decide when to defer mean comparisons.",
      "zh": "用多组CFA核查人工智能译本，手算两种同差2分的情景，判断何时应暂缓均值比较。"
    },
    "directAnswer": {
      "vi": "Hãy hoãn so sánh trung bình tiềm ẩn nếu mới có bản dịch và điểm tổng. Kiểm tra nội dung, cấu trúc nhân tố, hệ số tải và điểm chặn. Khi chỉ một phần thang đo tương đương, cần giải thích cách chọn câu làm mốc và mức nhạy của kết luận.",
      "en": "Defer latent mean comparisons based only on translations and totals. Check content, factor structure, loadings and intercepts. For partial equivalence justify anchors and report sensitivity.",
      "zh": "若只有译文与总分，应暂缓比较潜均值。核查内容、因子结构、载荷和截距。部分等价时说明锚题选择与结论敏感性。"
    },
    "executiveTakeaways": [
      {
        "vi": "Cùng điểm tổng có thể do nhiều cơ chế.",
        "en": "Different mechanisms yield the same composite.",
        "zh": "不同机制可产生相同总分。"
      },
      {
        "vi": "Chỉ số phù hợp không định vị lỗi dịch.",
        "en": "Fit indices cannot locate translation errors.",
        "zh": "拟合指标不能定位翻译错误。"
      },
      {
        "vi": "Phải giữ dữ liệu từng câu khi được phép.",
        "en": "Preserve authorized item data.",
        "zh": "在授权范围内保留题级数据。"
      }
    ],
    "comparisonTable": {
      "caption": {
        "vi": "Bảng 1. Mức tăng điểm B so với A trong hai kịch bản do ban biên tập mô phỏng",
        "en": "Table 1. B minus A score changes in two editorial simulations",
        "zh": "表1. 编辑模拟的两种情景下B减A的分差"
      },
      "headers": [
        {
          "vi": "Chỉ báo",
          "en": "Indicator",
          "zh": "指标"
        },
        {
          "vi": "Đổi điểm chặn",
          "en": "Intercept shift",
          "zh": "截距变化"
        },
        {
          "vi": "Đổi trung bình nhân tố",
          "en": "Factor mean shift",
          "zh": "因子均值变化"
        }
      ],
      "rows": [
        [
          {
            "vi": "Câu Q1",
            "en": "Item Q1",
            "zh": "题Q1"
          },
          {
            "vi": "0 điểm",
            "en": "0 points",
            "zh": "0分"
          },
          {
            "vi": "2,5 điểm",
            "en": "2.5 points",
            "zh": "2.5分"
          }
        ],
        [
          {
            "vi": "Câu Q2",
            "en": "Item Q2",
            "zh": "题Q2"
          },
          {
            "vi": "0 điểm",
            "en": "0 points",
            "zh": "0分"
          },
          {
            "vi": "2 điểm",
            "en": "2 points",
            "zh": "2分"
          }
        ],
        [
          {
            "vi": "Câu Q3",
            "en": "Item Q3",
            "zh": "题Q3"
          },
          {
            "vi": "8 điểm",
            "en": "8 points",
            "zh": "8分"
          },
          {
            "vi": "2 điểm",
            "en": "2 points",
            "zh": "2分"
          }
        ],
        [
          {
            "vi": "Câu Q4",
            "en": "Item Q4",
            "zh": "题Q4"
          },
          {
            "vi": "0 điểm",
            "en": "0 points",
            "zh": "0分"
          },
          {
            "vi": "1,5 điểm",
            "en": "1.5 points",
            "zh": "1.5分"
          }
        ]
      ]
    },
    "sections": [
      {
        "id": "study-18-1",
        "heading": {
          "vi": "Một bản dịch trôi chảy có thể đổi mốc đánh giá",
          "en": "A fluent translation can shift the reference point",
          "zh": "流畅的译文也会改变评价基准"
        },
        "paragraphs": [
          {
            "vi": "Một trường đại học muốn biết sinh viên dùng hai phiên bản ngôn ngữ của cổng hỗ trợ có hài lòng như nhau không. Nhóm khảo sát soạn câu hỏi về cảm nhận sau lần liên hệ gần nhất. Trợ lý AI chuyển câu về tốc độ thành một cách diễn đạt có nghĩa gần với được giúp ngay khi cần. Có người tính thời gian tới thư xác nhận đầu tiên. Có người đợi đến khi vấn đề được giải quyết mới dừng tính. Cùng một dịch vụ phản hồi sau mười phút nhưng mất hai ngày để sửa lỗi có thể nhận hai điểm rất khác nhau.",
            "en": "A university asks whether students using two language versions of a support portal are equally satisfied. Questions cover the latest contact. AI renders a speed item as getting help immediately when needed. Some count time to the first acknowledgement. Others wait until resolution. The same service responding in ten minutes but fixing an error in two days may earn quite different ratings.",
            "zh": "大学想知道使用两个语言版本服务门户的学生是否同样满意。问卷询问最近一次联系后的感受。人工智能把速度题译成接近“需要时立即得到帮助”。有人算到收到首封确认信，有人算到问题解决。同一服务十分钟回复、两天修复，可能得到截然不同的评分。"
          },
          {
            "vi": "Trước khi xem điểm, hãy hỏi nhà trường sẽ làm gì nếu nhóm B thấp hơn nhóm A. Nếu mục đích là xác định một câu có cách hiểu mơ hồ, ta có thể xử lý ngay bằng phỏng vấn nhận thức. Nếu định chuyển ngân sách vì tin rằng một nhóm nhận dịch vụ tệ hơn, cần thêm bằng chứng về mức độ tương đương của phép đo và nguyên nhân của chênh lệch. Ngay cả thang đo hoàn toàn tương đương cũng không cho biết chuyển ngôn ngữ có làm một sinh viên cụ thể hài lòng hơn không (Chen, 2008).",
            "en": "Before inspecting scores ask what the university would do if B scored below A. Cognitive interviews can address ambiguity directly. Moving funds on the belief that one group gets worse service requires evidence about measurement equivalence and causes of the gap. Even perfect equivalence cannot say whether changing language would make a particular student happier (Chen, 2008).",
            "zh": "看分数前先问校方，若B组比A组低会怎样。若为发现歧义，可直接做认知访谈。若因认定某组服务较差而调拨预算，还需测量等价和差异成因的证据。即使量表完全等价，也无法说明给某个学生换语言是否会提高满意度 (Chen, 2008)。"
          },
          {
            "vi": "Bài viết chọn các nghiên cứu phương pháp về bất biến đo lường (measurement invariance), mô phỏng chỉ số phù hợp và một ứng dụng đa quốc gia để kiểm tra quy trình. Ví dụ của trường là giả định. Bốn câu được coi là chỉ báo liên tục cho một nhân tố. Ta tập trung vào so sánh trung bình tiềm ẩn của hai mẫu độc lập, không ước lượng ảnh hưởng nhân quả của ngôn ngữ và không chuyển nguyên quy trình sang dữ liệu phân loại. Ở cuối bài, người đọc sẽ phải quyết định có nên công bố bảng xếp hạng hay chỉ mô tả từng nhóm (Fischer & Karl, 2019).",
            "en": "We select measurement invariance research, fit index simulations and a cross-national application to audit a procedure. The university is hypothetical. Four items are treated as continuous indicators of one factor. We compare latent means in two independent samples, without estimating causal language effects or transferring this procedure unchanged to categorical data. Readers decide whether to publish rankings or describe groups separately (Fischer & Karl, 2019).",
            "zh": "本文选取测量不变性研究、拟合指标模拟与跨国应用审查流程。大学案例为假设，四道题作为单一因子的连续指标。重点比较两个独立样本的潜在均值，不估计语言的因果效应，也不把流程原样移给分类数据。最后读者须决定公布排名还是分组描述 (Fischer & Karl, 2019)。"
          }
        ],
        "leadAnswer": {
          "vi": "Có thể so sánh trung bình hài lòng tiềm ẩn khi có đủ căn cứ cho rằng hai nhóm dùng chung đơn vị và gốc đo trên những câu làm mốc. Đọc lại bản dịch là bước đầu. Tiếp theo cần kiểm tra cách người trả lời hiểu câu hỏi và mô hình liên hệ giữa từng câu với khái niệm cần đo (Meredith, 1993; Vandenberg & Lance, 2000).",
          "en": "Compare latent satisfaction means once there is evidence that both groups share a unit and origin on anchor items. Reviewing the translation comes first. Then check how respondents interpret the questions and how each item relates to the intended construct (Meredith, 1993; Vandenberg & Lance, 2000).",
          "zh": "有充分证据表明两组在锚题上共用单位与原点时，才适合比较潜在满意度均值。先审阅译文，再检查受访者如何理解问题，以及各题与目标构念的关系 (Meredith, 1993; Vandenberg & Lance, 2000)。"
        }
      }
    ],
    "samplePrompt": {
      "title": {
        "vi": "Tách hai nguồn chênh lệch",
        "en": "Separate two sources of difference",
        "zh": "区分两种差异来源"
      },
      "modelParams": {
        "vi": "Bài tập cho trợ lý văn bản. Dùng phiên mới, tắt truy xuất ngoài, đặt nhiệt độ 0 nếu có. Ghi công cụ, phiên bản và ngày chạy. Đáp án tính tay.",
        "en": "Text assistant exercise. Use a fresh session, no external retrieval and temperature 0 if supported. Record tool, version and date. Manual answer key.",
        "zh": "文本助手练习。新建会话，关闭外部检索，支持时设温度0。记录工具、版本和日期。答案人工推导。"
      },
      "promptText": {
        "vi": "Tải là 10, 8, 8, 6. Kịch bản đầu chỉ tăng điểm chặn Q3 thêm 8 ở B. Kịch bản sau chỉ tăng trung bình nhân tố B thêm 0,25. Tính chênh lệch từng câu và trung bình. Nêu dữ liệu còn thiếu để chạy CFA.",
        "en": "Loadings are 10, 8, 8, 6. First increase only B's Q3 intercept by 8. Then instead increase B's factor mean by 0.25. Calculate item and average gaps. What else does CFA require?",
        "zh": "载荷10、8、8、6。情景一仅提高B的Q3截距8分，情景二仅提高B因子均值0.25。计算各题与平均差，列出CFA缺少的资料。"
      },
      "hitlCheck": {
        "vi": "Tự kiểm tra tổng bằng 8 ở cả hai cột. Không chấp nhận CFI do máy tự tạo.",
        "en": "Verify both columns sum to 8. Reject fabricated CFI.",
        "zh": "两列合计均应为8。拒绝虚构的CFI。"
      }
    },
    "checklist": [
      {
        "vi": "Các nhóm có hiểu cùng thời hạn?",
        "en": "Do groups share a timeframe?",
        "zh": "各组理解的时限相同吗？"
      },
      {
        "vi": "Đã kiểm tra từng ràng buộc?",
        "en": "Constraints checked individually?",
        "zh": "逐项核对约束了吗？"
      },
      {
        "vi": "Đổi mốc có làm đảo kết luận?",
        "en": "Do anchors change the conclusion?",
        "zh": "换锚点会逆转结论吗？"
      }
    ],
    "faq": [
      {
        "q": {
          "vi": "Dịch ngược giống nhau là đủ?",
          "en": "Is similar back-translation enough?",
          "zh": "回译相近就够吗？"
        },
        "a": {
          "vi": "Cần thêm thử nghiệm cách hiểu và kiểm tra mô hình.",
          "en": "Check comprehension and model fit too.",
          "zh": "还需试答和检验模型。"
        }
      },
      {
        "q": {
          "vi": "Cần bất biến nghiêm ngặt để so trung bình tiềm ẩn?",
          "en": "Is strict invariance needed for latent means?",
          "zh": "比较潜均值需要严格不变吗？"
        },
        "a": {
          "vi": "Không bắt buộc nếu có đủ mốc chung và mô hình phù hợp.",
          "en": "Not necessarily with sufficient anchors and adequate fit.",
          "zh": "有足够共同锚点且模型合适时未必需要。"
        }
      },
      {
        "q": {
          "vi": "Có thể dùng ngay cho thang thứ bậc?",
          "en": "Can we apply this directly to ordinal responses?",
          "zh": "可直接用于有序量表吗？"
        },
        "a": {
          "vi": "Phải xem lại ngưỡng, cách định thang và nhận diện.",
          "en": "Revisit thresholds, scaling and identification.",
          "zh": "须重新考虑阈值、定标与识别。"
        }
      }
    ],
    "keyReferences": [
      {
        "cite": "Beaton et al., 2000",
        "apa": "Beaton, D. E., Bombardier, C., Guillemin, F., & Ferraz, M. B. (2000). Guidelines for the process of cross-cultural adaptation of self-report measures:. Spine, 25(24), 3186–3191.",
        "url": "https://doi.org/10.1097/00007632-200012150-00014"
      },
      {
        "cite": "Bentler, 1990",
        "apa": "Bentler, P. M. (1990). Comparative fit indexes in structural models. Psychological Bulletin, 107(2), 238–246.",
        "url": "https://doi.org/10.1037/0033-2909.107.2.238"
      },
      {
        "cite": "Browne & Cudeck, 1992",
        "apa": "Browne, M. W., & Cudeck, R. (1992). Alternative ways of assessing model fit. Sociological Methods & Research, 21(2), 230–258.",
        "url": "https://doi.org/10.1177/0049124192021002005"
      },
      {
        "cite": "Byrne et al., 1989",
        "apa": "Byrne, B. M., Shavelson, R. J., & Muthén, B. (1989). Testing for the equivalence of factor covariance and mean structures: The issue of partial measurement invariance. Psychological Bulletin, 105(3), 456–466.",
        "url": "https://doi.org/10.1037/0033-2909.105.3.456"
      },
      {
        "cite": "Chen, 2007",
        "apa": "Chen, F. F. (2007). Sensitivity of goodness of fit indexes to lack of measurement invariance. Structural Equation Modeling: A Multidisciplinary Journal, 14(3), 464–504.",
        "url": "https://doi.org/10.1080/10705510701301834"
      },
      {
        "cite": "Chen, 2008",
        "apa": "Chen, F. F. (2008). What happens if we compare chopsticks with forks? The impact of making inappropriate comparisons in cross-cultural research. Journal of Personality and Social Psychology, 95(5), 1005–1018.",
        "url": "https://doi.org/10.1037/a0013193"
      },
      {
        "cite": "Cheung & Rensvold, 2002",
        "apa": "Cheung, G. W., & Rensvold, R. B. (2002). Evaluating goodness-of-fit indexes for testing measurement invariance. Structural Equation Modeling: A Multidisciplinary Journal, 9(2), 233–255.",
        "url": "https://doi.org/10.1207/s15328007sem0902_5"
      },
      {
        "cite": "Cumming, 2014",
        "apa": "Cumming, G. (2014). The new statistics: Why and how. Psychological Science, 25(1), 7–29.",
        "url": "https://doi.org/10.1177/0956797613504966"
      },
      {
        "cite": "Fischer & Karl, 2019",
        "apa": "Fischer, R., & Karl, J. A. (2019). A primer to (cross-cultural) multi-group invariance testing possibilities in R. Frontiers in Psychology, 10, Article 1507.",
        "url": "https://doi.org/10.3389/fpsyg.2019.01507"
      },
      {
        "cite": "Hu & Bentler, 1998",
        "apa": "Hu, L.-T., & Bentler, P. M. (1998). Fit indices in covariance structure modeling: Sensitivity to underparameterized model misspecification. Psychological Methods, 3(4), 424–453.",
        "url": "https://doi.org/10.1037/1082-989x.3.4.424"
      },
      {
        "cite": "Hu & Bentler, 1999",
        "apa": "Hu, L., & Bentler, P. M. (1999). Cutoff criteria for fit indexes in covariance structure analysis: Conventional criteria versus new alternatives. Structural Equation Modeling: A Multidisciplinary Journal, 6(1), 1–55.",
        "url": "https://doi.org/10.1080/10705519909540118"
      },
      {
        "cite": "Jang et al., 2017",
        "apa": "Jang, S., Kim, E. S., Cao, C., Allen, T. D., Cooper, C. L., Lapierre, L. M., O’Driscoll, M. P., Sanchez, J. I., Spector, P. E., Poelmans, S. A. Y., Abarca, N., Alexandrova, M., Antoniou, A.-S., Beham, B., Brough, P., Carikci, I., Ferreiro, P., Fraile, G., Geurts, S., … Woo, J.-M. (2017). Measurement invariance of the Satisfaction With Life Scale across 26 countries. Journal of Cross-Cultural Psychology, 48(4), 560–576.",
        "url": "https://doi.org/10.1177/0022022117697844"
      },
      {
        "cite": "McNeish & Wolf, 2023",
        "apa": "McNeish, D., & Wolf, M. G. (2023). Dynamic fit index cutoffs for confirmatory factor analysis models. Psychological Methods, 28(1), 61–88.",
        "url": "https://doi.org/10.1037/met0000425"
      },
      {
        "cite": "Meredith, 1993",
        "apa": "Meredith, W. (1993). Measurement invariance, factor analysis and factorial invariance. Psychometrika, 58(4), 525–543.",
        "url": "https://doi.org/10.1007/bf02294825"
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
        "cite": "Putnick & Bornstein, 2016",
        "apa": "Putnick, D. L., & Bornstein, M. H. (2016). Measurement invariance conventions and reporting: The state of the art and future directions for psychological research. Developmental Review, 41, 71–90.",
        "url": "https://doi.org/10.1016/j.dr.2016.06.004"
      },
      {
        "cite": "Rosseel, 2012",
        "apa": "Rosseel, Y. (2012). lavaan: An R package for structural equation modeling. Journal of Statistical Software, 48(2), 1–36.",
        "url": "https://doi.org/10.18637/jss.v048.i02"
      },
      {
        "cite": "The lavaan project, n.d.-a",
        "apa": "The lavaan project. (n.d.-a). Modification indices. lavaan.",
        "url": "https://lavaan.ugent.be/tutorial/modindices.html"
      },
      {
        "cite": "The lavaan project, n.d.-b",
        "apa": "The lavaan project. (n.d.-b). Multiple groups. lavaan.",
        "url": "https://lavaan.ugent.be/tutorial/groups.html"
      },
      {
        "cite": "Vandenberg & Lance, 2000",
        "apa": "Vandenberg, R. J., & Lance, C. E. (2000). A review and synthesis of the measurement invariance literature: Suggestions, practices, and recommendations for organizational research. Organizational Research Methods, 3(1), 4–70.",
        "url": "https://doi.org/10.1177/109442810031002"
      },
      {
        "cite": "Wild et al., 2005",
        "apa": "Wild, D., Grove, A., Martin, M., Eremenco, S., McElroy, S., Verjee-Lorenz, A., & Erikson, P. (2005). Principles of good practice for the translation and cultural adaptation process for patient-reported outcomes (PRO) measures: Report of the ISPOR task force for translation and cultural adaptation. Value in Health, 8(2), 94–104.",
        "url": "https://doi.org/10.1111/j.1524-4733.2005.04054.x"
      },
      {
        "cite": "Wu & Estabrook, 2016",
        "apa": "Wu, H., & Estabrook, R. (2016). Identification of confirmatory factor analysis models of different levels of invariance for ordered categorical outcomes. Psychometrika, 81(4), 1014–1045.",
        "url": "https://doi.org/10.1007/s11336-016-9506-0"
      }
    ],
    "dictionarySlugs": [
      "measurement-invariance",
      "confirmatory-factor-analysis",
      "multi-group-analysis",
      "configural-invariance",
      "metric-invariance-weak-invariance",
      "scalar-invariance-strong-invariance",
      "strict-factorial-invariance",
      "comparative-fit-index",
      "root-mean-square-error-of-approximation",
      "modification-indices-mi"
    ],
    "relatedArticleIds": [
      "ai-art-17",
      "ai-art-15",
      "ai-art-14"
    ],
    "actionLabHref": "/phuong-phap-nghien-cuu/chon-kiem-dinh",
    "actionLabLabel": {
      "vi": "Chọn phương pháp kiểm định",
      "en": "Select a testing method",
      "zh": "选择检验方法"
    }
  }
];

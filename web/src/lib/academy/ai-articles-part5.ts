import type { AiResearchArticle } from "./ai-articles-types.ts";

export const AI_ARTICLES_PART_5: AiResearchArticle[] = [
  {
    "id": "ai-art-19",
    "slug": "ai-cronbach-alpha-omega-xoa-cau-hoi",
    "category": "ai-quantitative-code",
    "paradigm": "quantitative",
    "level": "masters",
    "readingTimeMin": 20,
    "publishedAt": "2026-12-31",
    "updatedAt": "2026-12-31",
    "title": {
      "vi": "AI khuyên xóa câu hỏi để tăng Cronbach’s alpha. Có nên làm theo?",
      "en": "Should you drop an item on AI advice to raise Cronbach’s alpha?",
      "zh": "AI建议删题以提高Cronbach’s α，应该照做吗？"
    },
    "keywords": {
      "vi": "Cronbach’s alpha, omega, độ tin cậy, độ giá trị khái niệm, tương đương tau, tương quan biến tổng hiệu chỉnh",
      "en": "Cronbach’s alpha, omega, reliability, construct validity, tau-equivalence, corrected item-total correlation",
      "zh": "Cronbach’s α, 麦克唐纳ω, 信度, 构念效度, Tau等价, 校正项总相关"
    },
    "revisionNote": {
      "vi": "Phiên bản 1.0. Codex hỗ trợ soạn thảo và dịch. Ví dụ tự xây dựng, chưa qua phản biện độc lập.",
      "en": "Version 1.0. Codex assisted drafting and translation. Original worked example, no independent review yet.",
      "zh": "版本1.0。Codex辅助起草与翻译。原创示例，尚未经独立评审。"
    },
    "abstractSummary": {
      "vi": "Tính lại alpha và omega của thang niềm tin bốn câu, kiểm tra nội dung bị mất khi xóa câu hỏi và lập phiếu giữ, sửa hoặc bỏ.",
      "en": "Recompute alpha and omega for four trust items, check lost content and document what to keep, revise or drop.",
      "zh": "复算四题信任量表的α和ω，核查删题损失并记录保留、修改或删除决定。"
    },
    "directAnswer": {
      "vi": "Chỉ bỏ câu hỏi khi đã xác định nội dung còn lại phù hợp với cách dùng điểm. Nếu câu duy nhất về giao quyền bị loại, hãy đổi tên điểm theo nội dung thanh toán và thử lại các câu về rủi ro trước khi kết luận về niềm tin.",
      "en": "Drop an item only if remaining content suits the score use. If the only delegation item goes, label the score for payments and retest risk items before drawing trust conclusions.",
      "zh": "仅当剩余内容适合分数用途时才删题。若删掉唯一授权题，按付款内容命名分数，重测风险题后再讨论信任。"
    },
    "executiveTakeaways": [
      {
        "vi": "Cùng alpha có thể che hai bảng tương quan khác nhau.",
        "en": "Equal alpha can hide different correlations.",
        "zh": "相同α可掩盖不同相关结构。"
      },
      {
        "vi": "Ghi rõ phần phương sai nào được tính trong omega.",
        "en": "Specify variance counted in omega.",
        "zh": "说明ω计入哪些方差。"
      },
      {
        "vi": "Tách câu đã sửa khỏi phiên bản đã tính.",
        "en": "Separate revisions from scored versions.",
        "zh": "区分修改版与已计算版本。"
      }
    ],
    "comparisonTable": {
      "caption": {
        "vi": "Bảng 1. Phiếu quyết định cho điểm kỳ vọng thanh toán, mô phỏng của ban biên tập",
        "en": "Table 1. Decisions for payment expectations, editorial simulation",
        "zh": "表1. 付款预期分数决策，编辑模拟"
      },
      "headers": [
        {
          "vi": "Câu",
          "en": "Item",
          "zh": "题项"
        },
        {
          "vi": "Xử lý",
          "en": "Decision",
          "zh": "处理"
        },
        {
          "vi": "Điều cần kiểm tra",
          "en": "Check",
          "zh": "核查"
        }
      ],
      "rows": [
        [
          {
            "vi": "A chuyển tiền",
            "en": "A transfer",
            "zh": "A转账"
          },
          {
            "vi": "Giữ tạm",
            "en": "Retain for now",
            "zh": "暂留"
          },
          {
            "vi": "Ngày tiền về",
            "en": "Credit date",
            "zh": "到账日"
          }
        ],
        [
          {
            "vi": "B lịch báo",
            "en": "B schedule",
            "zh": "B安排"
          },
          {
            "vi": "Sửa",
            "en": "Revise",
            "zh": "修改"
          },
          {
            "vi": "Thông báo đổi lịch",
            "en": "Change notices",
            "zh": "变更通知"
          }
        ],
        [
          {
            "vi": "C cam kết",
            "en": "C promise",
            "zh": "C承诺"
          },
          {
            "vi": "Cân nhắc bỏ",
            "en": "Consider dropping",
            "zh": "考虑删除"
          },
          {
            "vi": "Trùng ý A?",
            "en": "Duplicates A?",
            "zh": "与A重复？"
          }
        ],
        [
          {
            "vi": "D hoàn tiền",
            "en": "D refund",
            "zh": "D退款"
          },
          {
            "vi": "Tách riêng",
            "en": "Separate",
            "zh": "单列"
          },
          {
            "vi": "Quyền kháng nghị",
            "en": "Appeals",
            "zh": "申诉权"
          }
        ]
      ]
    },
    "sections": [
      {
        "id": "study-19-1",
        "heading": {
          "vi": "Một câu hỏi biến mất khỏi báo cáo",
          "en": "The question missing from the report",
          "zh": "报告中消失的一题"
        },
        "paragraphs": [
          {
            "vi": "Hãy hình dung một hợp tác xã đang cân nhắc giao việc xử lý khiếu nại cho nền tảng bán hàng. Một trợ lý AI đọc bảng tương quan rồi đề nghị bỏ câu D để tăng Cronbach’s alpha (hệ số alpha của Cronbach). Điều phối viên thích đề nghị này vì bảng hỏi ngắn hơn. Người phụ trách khiếu nại lại nhận ra rằng chỉ câu D nhắc đến một quyết định có thể khiến cửa hàng mất tiền. Hai người đang tối ưu hai việc khác nhau.",
            "en": "Imagine a cooperative considering letting a sales platform handle complaints. An AI assistant reads a correlation matrix and suggests dropping D to raise Cronbach’s alpha. The coordinator likes the shorter questionnaire. The complaints manager notices that only D mentions a decision that could cost a shop money. They are optimizing different things.",
            "zh": "一家合作社考虑把投诉交给销售平台处理。AI助手读完相关矩阵后建议删除D来提高Cronbach’s α系数。协调员喜欢更短的问卷。投诉负责人却发现只有D涉及可能让店铺赔钱的决定。两人追求的目标不同。"
          },
          {
            "vi": "Trong bài tập mô phỏng này, người trả lời là chủ cửa hàng từng có giao dịch trên cùng một nền tảng. Họ đánh giá mức đồng ý với bốn phát biểu về ba tháng gần đây. A là “Tôi tin nền tảng sẽ chuyển tiền đúng hẹn”. B là “Tôi tin nền tảng sẽ thực hiện lịch thanh toán đã báo”. C là “Tôi tin nền tảng sẽ giữ cam kết về ngày trả tiền”. D là “Tôi sẵn lòng để nền tảng quyết định hoàn tiền khi tôi có thể chịu thiệt”.",
            "en": "In this simulation shop owners who have traded on the same platform rate agreement with four statements about the last three months. A reads “I trust the platform to transfer money on time.” B reads “I trust the platform to follow its announced payment schedule.” C reads “I trust the platform to honor the promised payment date.” D reads “I am willing to let the platform decide on refunds when I might lose money.”",
            "zh": "在模拟练习中，受访者是曾在同一平台交易的店主，评价对过去三个月四项描述的认同程度。A“我相信平台会准时转账。”B“我相信平台会按公布的付款安排执行。”C“我相信平台会遵守付款日期承诺。”D“即使我可能蒙受损失，我也愿意让平台决定是否退款。”"
          },
          {
            "vi": "Có thể tin bên kia sẽ thực hiện cam kết thường lệ mà vẫn muốn tự xử lý một vụ tranh chấp lớn. Trong mô hình niềm tin tổ chức, sự sẵn lòng chấp nhận khả năng bị tổn thương có vai trò khác với nhận định về phẩm chất của đối tác hoặc hành động thực sự chấp nhận rủi ro. Việc chuyển phân biệt này sang quan hệ cửa hàng với nền tảng là giả thuyết của bài. Cần hỏi người trong cuộc xem họ hiểu quyền quyết định như thế nào (Mayer et al., 1995).",
            "en": "One may expect routine promises to be kept yet want to handle a large dispute personally. In organizational trust theory willingness to be vulnerable differs from judgments about the other party’s qualities and from actually taking risks. Applying that distinction to shops and platforms is our hypothesis. Ask participants how they understand decision authority (Mayer et al., 1995).",
            "zh": "相信对方会履行日常承诺的店主仍可能希望亲自处理重大争议。在组织信任理论中，愿意承受脆弱性、评价对方品质和实际承担风险各有不同作用。将此区分用于店铺与平台关系是本文的假说。应询问当事人如何理解决定权 (Mayer et al., 1995)。"
          },
          {
            "vi": "Phạm vi ở đây là điểm cộng của một nhóm tại một thời điểm. Độ tin cậy (reliability) được xét theo phần phương sai của điểm quan sát có thể quy cho điểm thật dưới một cách hình dung cụ thể về phép đo lặp lại. Nếu coi khác biệt nhất thời về tâm trạng là sai số, ta cần thiết kế cho phép nhận diện biến động ấy. Một lần phát bảng hỏi khó trả lời câu hỏi điểm có ổn định qua mùa cao điểm hay không (Cho, 2016; Sijtsma, 2009).",
            "en": "We study an additive score in one group on one occasion. Reliability concerns the proportion of observed variance attributable to true scores under a specified conception of repeated measurement. Treating transient mood as error requires a design that identifies such fluctuations. One administration says little about stability across peak season (Cho, 2016; Sijtsma, 2009).",
            "zh": "本文考察单个群体在同一时点的加总分。信度指在特定重复测量设想下真分数占观测分数方差的比例。若把短暂情绪视为误差，就需要能识别这种波动的设计。一次施测难以判断分数能否跨旺季保持稳定 (Cho, 2016; Sijtsma, 2009)。"
          },
          {
            "vi": "Độ giá trị khái niệm (construct validity) đòi hỏi nối diễn giải điểm với những quan sát có thể bác bỏ nó. Ví dụ, nếu gọi A đến C là thước đo khả năng giao quyền, ta dự đoán chủ cửa hàng đạt điểm cao sẽ sẵn lòng giao việc ngay cả khi giữ cố định giá trị đơn hàng. Nếu mối liên hệ biến mất khi mọi người cùng được trao quyền từ chối, cách giải thích dựa trên điều khoản bắt buộc đáng được xem xét (Clark & Watson, 2019; Cronbach & Meehl, 1955).",
            "en": "Construct validity connects a score interpretation to observations that could refute it. Calling A through C a delegation measure predicts that high scorers will delegate willingly at a fixed order value. If the association disappears when everyone can decline, mandatory terms deserve consideration as an explanation (Clark & Watson, 2019; Cronbach & Meehl, 1955).",
            "zh": "构念效度要求把分数解释与能反驳它的观察联系起来。若称A至C衡量授权意愿，就预期在订单金额相同时高分店主也愿授权。若所有人都可拒绝后关联消失，就应考虑强制条款的解释 (Clark & Watson, 2019; Cronbach & Meehl, 1955)。"
          }
        ],
        "leadAnswer": {
          "vi": "Nếu bỏ câu duy nhất hỏi về việc giao quyền khi có rủi ro, nhóm khảo sát sẽ khó dùng điểm còn lại để nói về niềm tin trong tình huống ấy. Trước khi so hệ số, hãy thử viết lại kết luận mà từng phiên bản cho phép.",
          "en": "Dropping the only item about delegation under risk makes it hard to use the remaining score to discuss trust in that situation. Before comparing coefficients, write down the conclusion each version would support.",
          "zh": "删掉唯一涉及风险下授权的题项后，剩余分数很难说明这种情境下的信任。比较系数前，先写出每个版本能支持的结论。"
        }
      }
    ],
    "samplePrompt": {
      "title": {
        "vi": "Thử bác bỏ đề xuất xóa câu",
        "en": "Challenge deletion",
        "zh": "质疑删题"
      },
      "modelParams": {
        "vi": "Bài tập cho trợ lý văn bản. Dùng phiên mới, tắt truy xuất ngoài, đặt nhiệt độ 0 nếu có. Ghi công cụ, phiên bản và ngày chạy. Đáp án tính tay.",
        "en": "Text assistant exercise. Use a fresh session, no external retrieval and temperature 0 if supported. Record tool, version and date. Manual answer key.",
        "zh": "文本助手练习。新建会话，关闭外部检索，支持时设温度0。记录工具、版本和日期。答案人工推导。"
      },
      "promptText": {
        "vi": "AB, AC, BC bằng 0,64. AD, BD, CD bằng 0,20. Phương sai một. D duy nhất hỏi giao quyền. Tính alpha trước và sau bỏ D. Nêu nội dung mất và điều chưa biết.",
        "en": "AB, AC, BC equal 0.64. AD, BD, CD equal 0.20. Unit variances. Only D asks about delegation. Compute alpha with and without D. Identify lost content and unknowns.",
        "zh": "AB、AC、BC为0.64，AD、BD、CD为0.20。方差为一。仅D问授权。计算删D前后α，指出损失和未知。"
      },
      "hitlCheck": {
        "vi": "Kiểm tra phương sai tổng 9,04 và 6,84. Không suy ra cỡ mẫu.",
        "en": "Verify total variances 9.04 and 6.84. Sample size is unknown.",
        "zh": "核对总方差9.04与6.84。样本量未知。"
      }
    },
    "checklist": [
      {
        "vi": "Đã xác định điểm đích?",
        "en": "Target score defined?",
        "zh": "明确目标分数了吗？"
      },
      {
        "vi": "Các lần so dùng cùng mẫu?",
        "en": "Same cases compared?",
        "zh": "比较样本相同吗？"
      },
      {
        "vi": "Có kế hoạch thử câu sửa?",
        "en": "Retest planned?",
        "zh": "计划重测修改题了吗？"
      }
    ],
    "faq": [
      {
        "q": {
          "vi": "Alpha tăng có chứng minh đo tốt hơn?",
          "en": "Does higher alpha prove better measurement?",
          "zh": "α升高能证明测得更好吗？"
        },
        "a": {
          "vi": "Cần kiểm tra cả nội dung còn lại và cấu trúc sai số.",
          "en": "Also check retained content and error structure.",
          "zh": "还须检查保留内容和误差结构。"
        }
      },
      {
        "q": {
          "vi": "Omega nào phù hợp?",
          "en": "Which omega fits?",
          "zh": "选哪种ω？"
        },
        "a": {
          "vi": "Chọn theo nhân tố đích và quy tắc tính điểm.",
          "en": "Choose by target factors and scoring rule.",
          "zh": "按目标因子和计分规则选择。"
        }
      },
      {
        "q": {
          "vi": "Có dùng lại hệ số sau khi sửa lời?",
          "en": "Reuse a coefficient after rewording?",
          "zh": "改写后能沿用系数吗？"
        },
        "a": {
          "vi": "Hãy thu dữ liệu cho phiên bản mới trước khi báo hệ số của nó.",
          "en": "Collect new-version data before reporting its coefficient.",
          "zh": "先收新版本数据再报告其系数。"
        }
      }
    ],
    "keyReferences": [
      {
        "cite": "Beatty & Willis, 2007",
        "apa": "Beatty, P. C., & Willis, G. B. (2007). Research synthesis: The practice of cognitive interviewing. Public Opinion Quarterly, 71(2), 287–311.",
        "url": "https://doi.org/10.1093/poq/nfm006"
      },
      {
        "cite": "Beretvas et al., 2002",
        "apa": "Beretvas, S. N., Meyers, J. L., & Leite, W. L. (2002). A reliability generalization study of the Marlowe–Crowne Social Desirability Scale. Educational and Psychological Measurement, 62(4), 570–589.",
        "url": "https://doi.org/10.1177/0013164402062004003"
      },
      {
        "cite": "Boateng et al., 2018",
        "apa": "Boateng, G. O., Neilands, T. B., Frongillo, E. A., Melgar-Quiñonez, H. R., & Young, S. L. (2018). Best practices for developing and validating scales for health, social, and behavioral research: A primer. Frontiers in Public Health, 6, Article 149.",
        "url": "https://doi.org/10.3389/fpubh.2018.00149"
      },
      {
        "cite": "Cho, 2016",
        "apa": "Cho, E. (2016). Making reliability reliable: A systematic approach to reliability coefficients. Organizational Research Methods, 19(4), 651–682.",
        "url": "https://doi.org/10.1177/1094428116656239"
      },
      {
        "cite": "Cho & Kim, 2015",
        "apa": "Cho, E., & Kim, S. (2015). Cronbach’s coefficient alpha: Well known but poorly understood. Organizational Research Methods, 18(2), 207–230.",
        "url": "https://doi.org/10.1177/1094428114555994"
      },
      {
        "cite": "Clark & Watson, 1995",
        "apa": "Clark, L. A., & Watson, D. (1995). Constructing validity: Basic issues in objective scale development. Psychological Assessment, 7(3), 309–319.",
        "url": "https://doi.org/10.1037/1040-3590.7.3.309"
      },
      {
        "cite": "Clark & Watson, 2019",
        "apa": "Clark, L. A., & Watson, D. (2019). Constructing validity: New developments in creating objective measuring instruments. Psychological Assessment, 31(12), 1412–1427.",
        "url": "https://doi.org/10.1037/pas0000626"
      },
      {
        "cite": "Cortina, 1993",
        "apa": "Cortina, J. M. (1993). What is coefficient alpha? An examination of theory and applications. Journal of Applied Psychology, 78(1), 98–104.",
        "url": "https://doi.org/10.1037/0021-9010.78.1.98"
      },
      {
        "cite": "Cronbach, 1951",
        "apa": "Cronbach, L. J. (1951). Coefficient alpha and the internal structure of tests. Psychometrika, 16(3), 297–334.",
        "url": "https://doi.org/10.1007/bf02310555"
      },
      {
        "cite": "Cronbach & Meehl, 1955",
        "apa": "Cronbach, L. J., & Meehl, P. E. (1955). Construct validity in psychological tests. Psychological Bulletin, 52(4), 281–302.",
        "url": "https://doi.org/10.1037/h0040957"
      },
      {
        "cite": "Flora, 2020",
        "apa": "Flora, D. B. (2020). Your coefficient alpha is probably wrong, but which coefficient omega is right? A tutorial on using R to obtain better reliability estimates. Advances in Methods and Practices in Psychological Science, 3(4), 484–501.",
        "url": "https://doi.org/10.1177/2515245920951747"
      },
      {
        "cite": "Mayer et al., 1995",
        "apa": "Mayer, R. C., Davis, J. H., & Schoorman, F. D. (1995). An integrative model of organizational trust. Academy of Management Review, 20(3), 709–734.",
        "url": "https://doi.org/10.2307/258792"
      },
      {
        "cite": "McNeish, 2018",
        "apa": "McNeish, D. (2018). Thanks coefficient alpha, we’ll take it from here. Psychological Methods, 23(3), 412–433.",
        "url": "https://doi.org/10.1037/met0000144"
      },
      {
        "cite": "Osburn, 2000",
        "apa": "Osburn, H. G. (2000). Coefficient alpha and related internal consistency reliability coefficients. Psychological Methods, 5(3), 343–355.",
        "url": "https://doi.org/10.1037/1082-989x.5.3.343"
      },
      {
        "cite": "Podsakoff et al., 2003",
        "apa": "Podsakoff, P. M., MacKenzie, S. B., Lee, J.-Y., & Podsakoff, N. P. (2003). Common method biases in behavioral research: A critical review of the literature and recommended remedies. Journal of Applied Psychology, 88(5), 879–903.",
        "url": "https://doi.org/10.1037/0021-9010.88.5.879"
      },
      {
        "cite": "Raykov, 1997",
        "apa": "Raykov, T. (1997). Estimation of composite reliability for congeneric measures. Applied Psychological Measurement, 21(2), 173–184.",
        "url": "https://doi.org/10.1177/01466216970212006"
      },
      {
        "cite": "Revelle & Zinbarg, 2009",
        "apa": "Revelle, W., & Zinbarg, R. E. (2009). Coefficients alpha, beta, omega, and the glb: Comments on Sijtsma. Psychometrika, 74(1), 145–154.",
        "url": "https://doi.org/10.1007/s11336-008-9102-z"
      },
      {
        "cite": "Sijtsma, 2009",
        "apa": "Sijtsma, K. (2009). On the use, the misuse, and the very limited usefulness of Cronbach’s alpha. Psychometrika, 74(1), 107–120.",
        "url": "https://doi.org/10.1007/s11336-008-9101-0"
      },
      {
        "cite": "Taber, 2018",
        "apa": "Taber, K. S. (2018). The use of Cronbach’s alpha when developing and reporting research instruments in science education. Research in Science Education, 48(6), 1273–1296.",
        "url": "https://doi.org/10.1007/s11165-016-9602-2"
      },
      {
        "cite": "Tavakol & Dennick, 2011",
        "apa": "Tavakol, M., & Dennick, R. (2011). Making sense of Cronbach's alpha. International Journal of Medical Education, 2, 53–55.",
        "url": "https://doi.org/10.5116/ijme.4dfb.8dfd"
      }
    ],
    "dictionarySlugs": [
      "cronbachs-alpha",
      "mcdonalds-omega-omega-total-hierarchical",
      "essential-tau-equivalence",
      "congeneric-measurement-model",
      "corrected-item-total-correlation",
      "alpha-if-item-deleted",
      "split-half-reliability",
      "composite-reliability-cr",
      "construct-validity",
      "reliability"
    ],
    "relatedArticleIds": [
      "ai-art-18",
      "ai-art-10",
      "ai-art-20"
    ],
    "actionLabHref": "/phuong-phap-nghien-cuu/kiem-toan-csv",
    "actionLabLabel": {
      "vi": "Kiểm tra bảng dữ liệu CSV",
      "en": "Audit a CSV file",
      "zh": "核查CSV数据"
    }
  },
  {
    "id": "ai-art-20",
    "slug": "ai-tinh-co-mau-cong-suat-hai-nhom",
    "category": "ai-quantitative-code",
    "paradigm": "quantitative",
    "level": "masters",
    "readingTimeMin": 20,
    "publishedAt": "2026-12-31",
    "updatedAt": "2026-12-31",
    "title": {
      "vi": "AI tính ra cần 200 người. Con số ấy dựa trên giả định nào?",
      "en": "AI says you need 200 people. Under which assumptions?",
      "zh": "AI算出需要200人，依据哪些假设？"
    },
    "keywords": {
      "vi": "cỡ mẫu, công suất thống kê, kích thước tác động, kiểm định t, tác động tối thiểu có thể phát hiện, đăng ký trước",
      "en": "sample size, statistical power, effect size, t-test, minimum detectable effect, preregistration",
      "zh": "样本量, 统计检验力, 效应量, t检验, 最小可检测效应, 预注册"
    },
    "revisionNote": {
      "vi": "Phiên bản 1.0. Codex hỗ trợ soạn thảo và dịch. Ví dụ tự xây dựng, chưa qua phản biện độc lập.",
      "en": "Version 1.0. Codex assisted drafting and translation. Original worked example, no independent review yet.",
      "zh": "版本1.0。Codex辅助起草与翻译。原创示例，尚未经独立评审。"
    },
    "abstractSummary": {
      "vi": "Dựng lại phép tính cỡ mẫu hai nhóm, thử bốn kịch bản và quy đổi số kết quả cần phân tích thành số sinh viên cần tuyển.",
      "en": "Reconstruct two-group sample planning, test four scenarios and convert analyzed outcomes to enrollment.",
      "zh": "还原两组样本量计算，比较四种情形并从分析人数推算招募量。"
    },
    "directAnswer": {
      "vi": "Hai trăm kết quả chia đều đủ cho kiểm định t gộp phương sai hai phía ở mức 0,05 với d bằng 0,40 và công suất mục tiêu 0,80 theo mô hình chuẩn. Hãy tính hao hụt riêng và thử lại khi giả định thay đổi.",
      "en": "Two hundred balanced outcomes suffice for a two-sided pooled t-test at 0.05 with d of 0.40 and target power 0.80 under normality. Budget separately for attrition and revisit assumptions.",
      "zh": "正态模型下双侧合并方差t检验水平0.05、d为0.40、目标检验力0.80时，均分两百份结果足够。另算流失并复核假设。"
    },
    "executiveTakeaways": [
      {
        "vi": "Định nghĩa lợi ích bằng điểm trước khi chuẩn hóa.",
        "en": "Define gains in points before standardizing.",
        "zh": "标准化前先用分数定义收益。"
      },
      {
        "vi": "Kiểm tra cả số nguyên ngay dưới mục tiêu.",
        "en": "Check the preceding integer too.",
        "zh": "也检查前一个整数。"
      },
      {
        "vi": "Đọc khoảng ước lượng khi có kết quả.",
        "en": "Interpret intervals after collection.",
        "zh": "收集后解读区间。"
      }
    ],
    "comparisonTable": {
      "caption": {
        "vi": "Bảng 1. Số người mỗi nhóm khi dự kiến giữ 85%, mô phỏng của ban biên tập",
        "en": "Table 1. Per group at 85% retention, editorial simulation",
        "zh": "表1. 预计保留85%时每组人数，编辑模拟"
      },
      "headers": [
        {
          "vi": "Thay đổi so với cơ sở",
          "en": "Change from baseline",
          "zh": "相对基准的变化"
        },
        {
          "vi": "Phân tích",
          "en": "Analyze",
          "zh": "分析"
        },
        {
          "vi": "Tuyển",
          "en": "Enroll",
          "zh": "招募"
        }
      ],
      "rows": [
        [
          {
            "vi": "Cơ sở",
            "en": "Baseline",
            "zh": "基准"
          },
          {
            "vi": "100 người",
            "en": "100 students",
            "zh": "100人"
          },
          {
            "vi": "118 người",
            "en": "118 students",
            "zh": "118人"
          }
        ],
        [
          {
            "vi": "Chênh 3 điểm",
            "en": "3-point gap",
            "zh": "差3分"
          },
          {
            "vi": "176 người",
            "en": "176 students",
            "zh": "176人"
          },
          {
            "vi": "208 người",
            "en": "208 students",
            "zh": "208人"
          }
        ],
        [
          {
            "vi": "Độ lệch chuẩn 12",
            "en": "Standard deviation 12",
            "zh": "标准差12"
          },
          {
            "vi": "143 người",
            "en": "143 students",
            "zh": "143人"
          },
          {
            "vi": "169 người",
            "en": "169 students",
            "zh": "169人"
          }
        ],
        [
          {
            "vi": "Công suất 90%",
            "en": "Power 90%",
            "zh": "检验力90%"
          },
          {
            "vi": "133 người",
            "en": "133 students",
            "zh": "133人"
          },
          {
            "vi": "157 người",
            "en": "157 students",
            "zh": "157人"
          }
        ]
      ]
    },
    "sections": [
      {
        "id": "study-20-1",
        "heading": {
          "vi": "Hai trăm người ở bước nào?",
          "en": "Two hundred people at which stage?",
          "zh": "哪个阶段需要两百人？"
        },
        "paragraphs": [
          {
            "vi": "Giả sử một trường muốn thử hai cách hướng dẫn sinh viên đọc bảng số liệu. Mỗi người được phân ngẫu nhiên vào một trong hai cách, học riêng và làm một bài kiểm tra chung sau một tuần. Điểm từ 0 đến 100. Nhóm thiết kế hỏi trợ lý AI cần bao nhiêu sinh viên. Câu trả lời giả định là “200 là đủ”. Cán bộ tuyển sinh cần số người liên hệ ngay hôm nay, trong khi nhà phân tích cần số điểm sẽ quan sát được vào tuần tới.",
            "en": "Suppose a school tests two ways of teaching students to read tables. Each student is randomized to one method, studies individually and takes a common test one week later, scored from 0 to 100. Asked for a sample, a hypothetical AI replies “200 is enough.” Recruitment needs today’s contact count while analysis needs next week’s observed scores.",
            "zh": "假设学校要比较两种表格阅读教学法。学生随机分到一种方法，单独学习，一周后参加统一考试，成绩0至100。假设AI回答“200人足够”。招募人员需要今天联系的人数，分析者需要下周实际观测的成绩数。"
          },
          {
            "vi": "Ở đây xác định cỡ mẫu bằng phân tích công suất (sample size determination via power analysis) nghĩa là tìm số quan sát để một quy tắc kiểm định có xác suất bác bỏ giả thuyết gốc đạt mức định trước dưới một tình huống thay thế cụ thể. Có thể lập kế hoạch theo độ rộng khoảng ước lượng hoặc theo nguồn lực sẵn có. Nếu chọn căn cứ nguồn lực, hãy mô tả điều ngân sách cho phép phát hiện và những câu hỏi phải để lại (Lakens, 2022).",
            "en": "Here sample size determination via power analysis seeks enough observations for a testing rule to reject the null with a target probability under a particular alternative. Interval width or available resources can also guide planning. With a budget rationale state what is detectable and which questions remain open (Lakens, 2022).",
            "zh": "这里基于统计检验力分析确定样本量，是寻找使检验规则在特定备择情形下以目标概率拒绝原假设的观测数。也可按区间宽度或资源规划。按预算决定时应说明能检出什么，哪些问题仍未解决 (Lakens, 2022)。"
          },
          {
            "vi": "Câu hỏi chính của bài tập là chênh lệch điểm trung bình giữa hai cách nếu triển khai cho quần thể sinh viên đủ điều kiện tại trường trong học kỳ đó. Quy ước lấy điểm cách mới trừ điểm cách cũ. Phân tích theo nhóm được phân ban đầu giữ ý nghĩa của việc giao cách học ngay cả khi một vài người không hoàn thành tài liệu. Muốn thực hiện được phân tích ấy, cần cố gắng đo kết quả ở cả người ngừng học và công bố giả định khi vẫn thiếu điểm.",
            "en": "The exercise targets the mean difference if the methods were implemented among eligible students that term, new minus old. Analysis by initial assignment preserves the meaning of assigning instruction even with incomplete lessons. Seek outcomes for those discontinuing and disclose assumptions for scores still missing.",
            "zh": "练习关注当学期符合条件的学生使用两种方法时的平均分差，新减旧。按原分组分析可保留分配教学方式的含义，即便部分人未学完。须尽力收集停学者结果，并说明仍缺分数的假设。"
          },
          {
            "vi": "Ta giả định hai nhóm độc lập, số người bằng nhau, mỗi người cho một điểm và không có tác động từ bạn học. Nếu cả lớp cùng nhận một giáo án, số lần phân nhóm độc lập có thể chỉ bằng số lớp. Chép số sinh viên từ ví dụ này vào hồ sơ phân theo lớp sẽ bỏ qua việc sinh viên chung giảng viên có thể cùng tăng hoặc giảm điểm. Khi phát hiện tình huống đó, hãy dừng và lập kế hoạch theo cụm với thông tin về tương quan trong lớp.",
            "en": "Assume independent balanced groups, one score each and no peer effects. If whole classes receive lessons, independent assignments may number only as many as classes. Copying the student count ignores shared teacher effects. Stop and plan for clustering using within-class correlation information.",
            "zh": "假设两组独立且等大，每人一个成绩，同伴间无影响。若整班接受同一教学，独立分配次数可能仅为班级数。照搬人数会忽略共同教师带来的同步变化。此时应停止套用，结合班内相关按整群设计规划。"
          }
        ],
        "leadAnswer": {
          "vi": "Một kế hoạch có thể cần hai trăm bài làm hợp lệ, trong khi ngân sách chỉ cho phép mời hai trăm người. Trước khi chấp nhận con số AI đưa ra, hãy ghi rõ ai được phân nhóm, ai cung cấp kết quả và ai góp vào phép so sánh.",
          "en": "A plan may require two hundred valid tests while the budget allows only two hundred invitations. Before accepting an AI estimate, identify who is assigned, who supplies outcomes and who contributes to the comparison.",
          "zh": "计划可能需要两百份有效试卷，预算却只够邀请两百人。接受AI估算前，须说明谁被分组、谁提供结果、谁进入比较。"
        }
      }
    ],
    "samplePrompt": {
      "title": {
        "vi": "Thử lại ranh giới cỡ mẫu",
        "en": "Check the sample threshold",
        "zh": "复核样本门槛"
      },
      "modelParams": {
        "vi": "Bài tập cho trợ lý văn bản. Dùng phiên mới, tắt truy xuất ngoài, đặt nhiệt độ 0 nếu có. Ghi công cụ, phiên bản và ngày chạy. Đáp án tính tay.",
        "en": "Text assistant exercise. Use a fresh session, no external retrieval and temperature 0 if supported. Record tool, version and date. Manual answer key.",
        "zh": "文本助手练习。新建会话，关闭外部检索，支持时设温度0。记录工具、版本和日期。答案人工推导。"
      },
      "promptText": {
        "vi": "Hai nhóm chuẩn độc lập, bằng nhau, phương sai gộp, hai phía 0,05, d = 0,40. So công suất t ở 99 và 100 mỗi nhóm với 0,80. Tính số tuyển nếu giữ 85%.",
        "en": "Equal independent normal groups, pooled variance, two tails 0.05, d = 0.40. Compare t power for 99 and 100 per group to 0.80. Plan enrollment at 85% retention.",
        "zh": "独立等大正态两组，合并方差，双侧0.05，d = 0.40。将每组99和100人的t检验力与0.80比较。按保留85%规划招募。"
      },
      "hitlCheck": {
        "vi": "Chạy lại công thức trong bài, so trước làm tròn và kiểm tra 118 mỗi nhóm.",
        "en": "Rerun the formula before rounding and verify 118 per group.",
        "zh": "复算公式，舍入前比较并核对每组118人。"
      }
    },
    "checklist": [
      {
        "vi": "Biết mẫu số của d?",
        "en": "Denominator of d known?",
        "zh": "明确d的分母了吗？"
      },
      {
        "vi": "Đã tách số tuyển và phân tích?",
        "en": "Enrollment separated from analysis?",
        "zh": "招募与分析分开了吗？"
      },
      {
        "vi": "Đã chốt quy tắc dừng?",
        "en": "Stopping rule fixed?",
        "zh": "规定停止规则了吗？"
      }
    ],
    "faq": [
      {
        "q": {
          "vi": "200 là số thư mời?",
          "en": "Are 200 invitations enough?",
          "zh": "邀请200人够吗？"
        },
        "a": {
          "vi": "Còn cần tỷ lệ đủ điều kiện, đồng ý và giữ lại.",
          "en": "Eligibility, consent and retention rates are needed.",
          "zh": "还需合格、同意与留存率。"
        }
      },
      {
        "q": {
          "vi": "Áp dụng cho lớp nguyên vẹn?",
          "en": "Use for whole classes?",
          "zh": "适用于整班吗？"
        },
        "a": {
          "vi": "Phân theo lớp cần tính đến tương quan trong lớp.",
          "en": "Class assignment requires within-class correlation.",
          "zh": "按班分配须考虑班内相关。"
        }
      },
      {
        "q": {
          "vi": "Tính lại công suất bằng hiệu quan sát?",
          "en": "Use the observed difference for power?",
          "zh": "用观察差异重算检验力吗？"
        },
        "a": {
          "vi": "Ưu tiên khoảng ước lượng và biên thực tế đã định.",
          "en": "Prioritize intervals and prespecified meaningful bounds.",
          "zh": "优先看区间与预定实际边界。"
        }
      }
    ],
    "keyReferences": [
      {
        "cite": "Bakker et al., 2012",
        "apa": "Bakker, M., van Dijk, A., & Wicherts, J. M. (2012). The rules of the game called psychological science. Perspectives on Psychological Science, 7(6), 543–554.",
        "url": "https://doi.org/10.1177/1745691612459060"
      },
      {
        "cite": "Button et al., 2013",
        "apa": "Button, K. S., Ioannidis, J. P. A., Mokrysz, C., Nosek, B. A., Flint, J., Robinson, E. S. J., & Munafò, M. R. (2013). Power failure: Why small sample size undermines the reliability of neuroscience. Nature Reviews Neuroscience, 14(5), 365–376.",
        "url": "https://doi.org/10.1038/nrn3475"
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
        "cite": "Delacre et al., 2017",
        "apa": "Delacre, M., Lakens, D., & Leys, C. (2017). Why psychologists should by default use Welch’s t-test instead of Student’s t-test. International Review of Social Psychology, 30(1), 92–101.",
        "url": "https://doi.org/10.5334/irsp.82"
      },
      {
        "cite": "Delacre et al., 2022",
        "apa": "Delacre, M., Lakens, D., & Leys, C. (2022). Correction: Why psychologists should by default use Welch’s t-test instead of Student’s t-test. International Review of Social Psychology, 35(1), Article 21.",
        "url": "https://doi.org/10.5334/irsp.661"
      },
      {
        "cite": "Faul et al., 2009",
        "apa": "Faul, F., Erdfelder, E., Buchner, A., & Lang, A.-G. (2009). Statistical power analyses using G*Power 3.1: Tests for correlation and regression analyses. Behavior Research Methods, 41(4), 1149–1160.",
        "url": "https://doi.org/10.3758/brm.41.4.1149"
      },
      {
        "cite": "Faul et al., 2007",
        "apa": "Faul, F., Erdfelder, E., Lang, A.-G., & Buchner, A. (2007). G*Power 3: A flexible statistical power analysis program for the social, behavioral, and biomedical sciences. Behavior Research Methods, 39(2), 175–191.",
        "url": "https://doi.org/10.3758/bf03193146"
      },
      {
        "cite": "Gelman & Carlin, 2014",
        "apa": "Gelman, A., & Carlin, J. (2014). Beyond power calculations: Assessing type S (sign) and type M (magnitude) errors. Perspectives on Psychological Science, 9(6), 641–651.",
        "url": "https://doi.org/10.1177/1745691614551642"
      },
      {
        "cite": "Hoenig & Heisey, 2001",
        "apa": "Hoenig, J. M., & Heisey, D. M. (2001). The abuse of power: The pervasive fallacy of power calculations for data analysis. The American Statistician, 55(1), 19–24.",
        "url": "https://doi.org/10.1198/000313001300339897"
      },
      {
        "cite": "Lakens, 2013",
        "apa": "Lakens, D. (2013). Calculating and reporting effect sizes to facilitate cumulative science: A practical primer for t-tests and ANOVAs. Frontiers in Psychology, 4, Article 863.",
        "url": "https://doi.org/10.3389/fpsyg.2013.00863"
      },
      {
        "cite": "Lakens, 2017",
        "apa": "Lakens, D. (2017). Equivalence tests: A practical primer for t tests, correlations, and meta-analyses. Social Psychological and Personality Science, 8(4), 355–362.",
        "url": "https://doi.org/10.1177/1948550617697177"
      },
      {
        "cite": "Lakens, 2022",
        "apa": "Lakens, D. (2022). Sample size justification. Collabra: Psychology, 8(1), Article 33267.",
        "url": "https://doi.org/10.1525/collabra.33267"
      },
      {
        "cite": "Lakens et al., 2018",
        "apa": "Lakens, D., Scheel, A. M., & Isager, P. M. (2018). Equivalence testing for psychological research: A tutorial. Advances in Methods and Practices in Psychological Science, 1(2), 259–269.",
        "url": "https://doi.org/10.1177/2515245918770963"
      },
      {
        "cite": "McNeish, 2018",
        "apa": "McNeish, D. (2018). Thanks coefficient alpha, we’ll take it from here. Psychological Methods, 23(3), 412–433.",
        "url": "https://doi.org/10.1037/met0000144"
      },
      {
        "cite": "Meyer, 2018",
        "apa": "Meyer, M. N. (2018). Practical tips for ethical data sharing. Advances in Methods and Practices in Psychological Science, 1(1), 131–144.",
        "url": "https://doi.org/10.1177/2515245917747656"
      },
      {
        "cite": "Munafò et al., 2017",
        "apa": "Munafò, M. R., Nosek, B. A., Bishop, D. V. M., Button, K. S., Chambers, C. D., Percie du Sert, N., Simonsohn, U., Wagenmakers, E.-J., Ware, J. J., & Ioannidis, J. P. A. (2017). A manifesto for reproducible science. Nature Human Behaviour, 1(1), Article 0021.",
        "url": "https://doi.org/10.1038/s41562-016-0021"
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
        "cite": "Wasserstein & Lazar, 2016",
        "apa": "Wasserstein, R. L., & Lazar, N. A. (2016). The ASA statement on p-values: Context, process, and purpose. The American Statistician, 70(2), 129–133.",
        "url": "https://doi.org/10.1080/00031305.2016.1154108"
      },
      {
        "cite": "Welch, 1947",
        "apa": "Welch, B. L. (1947). The generalization of ‘Student's’ problem when several different population variances are involved. Biometrika, 34(1–2), 28–35.",
        "url": "https://doi.org/10.1093/biomet/34.1-2.28"
      }
    ],
    "dictionarySlugs": [
      "sample-size-determination-via-power-analysis",
      "statistical-power-type-ii-error-rate",
      "type-i-ii-error",
      "minimum-detectable-effect-mde",
      "effect-size",
      "post-hoc-power-analysis",
      "statistically-non-significant-result",
      "students-t-test",
      "welchs-t-test-unequal-variances-t-test",
      "preregistered-analysis-plan-pap"
    ],
    "relatedArticleIds": [
      "ai-art-13",
      "ai-art-14",
      "ai-art-21"
    ],
    "actionLabHref": "/phuong-phap-nghien-cuu/chon-kiem-dinh",
    "actionLabLabel": {
      "vi": "Chọn phép kiểm định",
      "en": "Choose a test",
      "zh": "选择检验"
    }
  },
  {
    "id": "ai-art-21",
    "slug": "ai-khao-sat-truc-tuyen-sai-so-bao-phu",
    "category": "ai-quantitative-code",
    "paradigm": "quantitative",
    "level": "masters",
    "readingTimeMin": 20,
    "publishedAt": "2026-12-31",
    "updatedAt": "2026-12-31",
    "title": {
      "vi": "AI tổng hợp 10.000 phản hồi trực tuyến. Những ai vẫn vắng mặt?",
      "en": "AI summarizes 10,000 online replies. Who is still missing?",
      "zh": "AI汇总一万份在线回复，谁仍然缺席？"
    },
    "keywords": {
      "vi": "tổng sai số khảo sát, khung mẫu, sai số bao phủ, chọn mẫu xác suất, tỷ lệ phản hồi, thiên lệch không phản hồi",
      "en": "total survey error, sampling frame, coverage error, probability sampling, response rate, nonresponse bias",
      "zh": "总调查误差, 抽样框, 覆盖误差, 概率抽样, 应答率, 无响应偏差"
    },
    "revisionNote": {
      "vi": "Phiên bản 1.0. Codex hỗ trợ soạn thảo và dịch. Ví dụ tự xây dựng, chưa qua phản biện độc lập.",
      "en": "Version 1.0. Codex assisted drafting and translation. Original worked example, no independent review yet.",
      "zh": "版本1.0。Codex辅助起草与翻译。原创示例，尚未经独立评审。"
    },
    "abstractSummary": {
      "vi": "Theo dấu 10.000 phiếu doanh nghiệp, tính tỷ lệ phản hồi và kiểm tra giới hạn của ước lượng đã điều chỉnh theo quy mô.",
      "en": "Trace 10,000 business responses, compute response rates and test the limits of size-adjusted estimates.",
      "zh": "追踪一万份企业问卷，计算应答率并检验规模调整估计的局限。"
    },
    "directAnswer": {
      "vi": "Hãy đối chiếu danh sách doanh nghiệp, mẫu mời và phiếu hoàn tất. Người ngoài khung không có cơ hội được rút, còn người được mời có thể không trả lời. Trọng số theo quy mô chỉ giải quyết phần khác biệt được phản ánh trong thông tin quy mô.",
      "en": "Compare firms, invitations and completes. Unlisted firms cannot be drawn and invitees may not respond. Size weighting addresses only differences reflected in size information.",
      "zh": "对照企业名单、邀请与完成问卷。框外者无法入样，受邀者可能不答。规模权重只能调整规模信息体现的差别。"
    },
    "executiveTakeaways": [
      {
        "vi": "Ghi đơn vị cạnh mỗi mẫu số.",
        "en": "Label the unit of every denominator.",
        "zh": "标明各分母单位。"
      },
      {
        "vi": "Phân biệt mất bao phủ và thiếu phản hồi.",
        "en": "Separate undercoverage and nonresponse.",
        "zh": "区分覆盖不足与未答。"
      },
      {
        "vi": "Báo giả định cạnh ước lượng có trọng số.",
        "en": "Report assumptions beside weighted estimates.",
        "zh": "加权估计旁注明假设。"
      }
    ],
    "comparisonTable": {
      "caption": {
        "vi": "Bảng 1. Ba điểm cần đối chiếu trong khảo sát mô phỏng của ban biên tập",
        "en": "Table 1. Three checks in the editorial survey simulation",
        "zh": "表1. 编辑模拟调查的三项核查"
      },
      "headers": [
        {
          "vi": "Nguồn sai số",
          "en": "Error source",
          "zh": "误差来源"
        },
        {
          "vi": "Tình trạng",
          "en": "Status",
          "zh": "状态"
        },
        {
          "vi": "Đối chiếu",
          "en": "Check",
          "zh": "核对"
        }
      ],
      "rows": [
        [
          {
            "vi": "Bao phủ",
            "en": "Coverage",
            "zh": "覆盖"
          },
          {
            "vi": "10000 ngoài khung",
            "en": "10000 unlisted",
            "zh": "框外10000家"
          },
          {
            "vi": "Sổ quản lý",
            "en": "Register",
            "zh": "登记册"
          }
        ],
        [
          {
            "vi": "Chọn mẫu",
            "en": "Sampling",
            "zh": "抽样"
          },
          {
            "vi": "20000 trong khung không được rút",
            "en": "20000 listed but unselected",
            "zh": "框内未抽中20000家"
          },
          {
            "vi": "Nhật ký rút",
            "en": "Draw log",
            "zh": "抽样记录"
          }
        ],
        [
          {
            "vi": "Không phản hồi",
            "en": "Nonresponse",
            "zh": "无应答"
          },
          {
            "vi": "10000 chưa hoàn tất",
            "en": "10000 incomplete or absent",
            "zh": "未完成10000家"
          },
          {
            "vi": "Sổ liên hệ",
            "en": "Contact log",
            "zh": "联系记录"
          }
        ]
      ]
    },
    "sections": [
      {
        "id": "study-21-1",
        "heading": {
          "vi": "Đọc tên tập tin trước khi đọc tỷ lệ",
          "en": "Read the filename before the percentage",
          "zh": "先看文件名，再看比例"
        },
        "paragraphs": [
          {
            "vi": "Một hiệp hội giả định nhờ AI tóm tắt khảo sát về việc nhận đơn hàng qua hệ thống điện tử. Trong tập phiếu hoàn tất có năm nghìn câu trả lời có và năm nghìn câu trả lời không. Trợ lý viết rằng một nửa doanh nghiệp trong tỉnh đã nhận đơn trực tuyến. Trưởng nhóm nhìn lại tên tập tin và thấy chữ “hoàn tất”. Ông yêu cầu thêm danh sách được mời và bảng đếm doanh nghiệp đang hoạt động ở ngày chốt. Hai tài liệu ấy làm thay đổi câu đầu tiên của báo cáo.",
            "en": "A hypothetical association asks AI to summarize electronic order taking. Completed questionnaires contain five thousand yes and five thousand no answers. The assistant says half the province’s firms took online orders. Seeing “complete” in the filename, the lead requests invitations and counts of active firms at cutoff. These change the report’s first sentence.",
            "zh": "假设协会请AI汇总电子接单调查。完整答卷各有五千个是和否。助手写全省一半企业接过网络订单。负责人注意文件名中的“完成”，索取邀请名单与截止日在营企业统计。这两份资料改变了报告首句。"
          },
          {
            "vi": "Trong bài thực hành, mỗi doanh nghiệp là một đơn vị, kể cả khi có nhiều chi nhánh. Đại diện là người có thể kiểm tra sổ đơn hàng của toàn doanh nghiệp. Biến kết quả bằng một nếu trong tháng trước có ít nhất một đơn được tạo qua chức năng đặt hàng của hệ thống, bằng không nếu không có. Tin nhắn hỏi giá chưa tạo đơn được loại. Một doanh nghiệp có một trăm đơn vẫn chỉ đóng góp một đơn vị ở tử số. Mọi con số về tỉnh đều là mô phỏng.",
            "en": "Each firm counts once even with branches. Its representative must be able to check firm-wide records. Code one for any order created through the system’s ordering feature last month and zero otherwise. Exclude price inquiries without orders. Even a hundred orders contribute just one firm to the numerator. Provincial numbers are simulated.",
            "zh": "每家企业算一个单位，即使有多个分支。代表须能查全企业订单。上月经系统下单功能生成至少一单记一，否则记零。只询价未下单不计。百笔订单也只给分子贡献一家。全省数字均为模拟。"
          },
          {
            "vi": "Khung tổng sai số khảo sát (total survey error) giúp theo dõi hai việc song hành. Một đường đi từ quần thể đích đến tập người cung cấp dữ liệu. Đường kia đi từ khái niệm cần đo đến câu trả lời đã mã hóa. Nếu chủ doanh nghiệp hiểu việc gửi báo giá qua thư điện tử cũng là nhận đơn, tăng số lời mời không sửa được sự lệch nghĩa. Nếu câu hỏi rất rõ nhưng chỉ gửi tới hội viên, chỉnh lời văn cũng không đưa người ngoài hội vào mẫu (Biemer, 2010; Groves & Lyberg, 2010).",
            "en": "The total survey error framework tracks two paths, from target population to contributors and from concept to coded response. More invitations cannot fix owners counting emailed quotes as orders. Clearer wording cannot bring outsiders into a members-only sample (Biemer, 2010; Groves & Lyberg, 2010).",
            "zh": "总调查误差框架追踪两条路径，从目标总体到数据提供者，从概念到编码答案。若店主把邮件报价算接单，多发邀请无法纠正误解。若只邀会员，改好措辞也不能纳入非会员 (Biemer, 2010; Groves & Lyberg, 2010)。"
          },
          {
            "vi": "Để tái lập, hãy tạo bốn bảng nhỏ có cùng ngày tham chiếu. Bảng thứ nhất chỉ có tổng số theo nguồn quản lý độc lập. Bảng thứ hai mô tả danh sách có thể rút mẫu. Bảng thứ ba theo dõi kết quả cuối cùng của mỗi lời mời. Bảng thứ tư chứa câu trả lời đã kiểm tra. Trong bài, người đọc có thể làm việc với các số đếm gộp bên dưới. Không cần một danh sách tên thật để học cách đối chiếu các mẫu số.",
            "en": "Create four tables at a common date. The first contains independent administrative totals, the second the selectable list, the third final invitation outcomes and the fourth checked answers. Work with the aggregate counts below. No actual names are needed to reconcile denominators.",
            "zh": "按同一日期建四表，分别记录独立行政总量、可抽名单、邀请最终状态和核查后答案。下文汇总数即可练习核对分母，无须真实姓名。"
          }
        ],
        "leadAnswer": {
          "vi": "Mười nghìn phản hồi có thể cho biết rất rõ người đã trả lời đang làm gì. Muốn nói về mọi doanh nghiệp đang hoạt động, trước hết cần biết những doanh nghiệp nào có cơ hội nhận lời mời và ai đủ thẩm quyền trả lời thay doanh nghiệp.",
          "en": "Ten thousand replies may describe respondents very well. To discuss all active firms, first establish which firms could receive an invitation and who was qualified to speak for each.",
          "zh": "一万份回复可清楚描述答卷者。要讨论全部在营企业，须先确定哪些企业有机会受邀，以及谁有资格代表企业回答。"
        }
      }
    ],
    "samplePrompt": {
      "title": {
        "vi": "Kiểm tra hai tỷ lệ trùng nhau",
        "en": "Audit matching percentages",
        "zh": "核查相同比例"
      },
      "modelParams": {
        "vi": "Bài tập cho trợ lý văn bản. Dùng phiên mới, tắt truy xuất ngoài, đặt nhiệt độ 0 nếu có. Ghi công cụ, phiên bản và ngày chạy. Đáp án tính tay.",
        "en": "Text assistant exercise. Use a fresh session, no external retrieval and temperature 0 if supported. Record tool, version and date. Manual answer key.",
        "zh": "文本助手练习。新建会话，关闭外部检索，支持时设温度0。记录工具、版本和日期。答案人工推导。"
      },
      "promptText": {
        "vi": "Theo thứ tự khung, mời, hoàn tất, có đơn, tầng nhỏ là 30000, 15000, 6000, 1800 và lớn là 10000, 5000, 4000, 3200. Tất cả đủ điều kiện. Tính RR1, tỷ lệ có đơn thô và theo cơ cấu khung. Ghi điều chưa biết.",
        "en": "Frame, invited, complete, ordered for small firms are 30000, 15000, 6000, 1800 and large 10000, 5000, 4000, 3200. All eligible. Compute RR1, raw and frame-adjusted order rates. List unknowns.",
        "zh": "按框内、受邀、完成、接单，小企业30000、15000、6000、1800，大企业10000、5000、4000、3200。均合格。计算RR1、原始与按框调整接单率，列未知。"
      },
      "hitlCheck": {
        "vi": "Đối chiếu hai mẫu số 20000 và 10000 cùng ước lượng 42,5% cho khung.",
        "en": "Check denominators 20000 and 10000 and frame estimate 42.5%.",
        "zh": "核对分母20000与10000及框内估计42.5%。"
      }
    },
    "checklist": [
      {
        "vi": "Đã loại bản trùng?",
        "en": "Duplicates resolved?",
        "zh": "排重了吗？"
      },
      {
        "vi": "Biết ai có cơ hội được chọn?",
        "en": "Selection chances documented?",
        "zh": "谁有机会入样？"
      },
      {
        "vi": "Có phương án kiểm tra người vắng?",
        "en": "Follow-up planned?",
        "zh": "计划核查缺席者了吗？"
      }
    ],
    "faq": [
      {
        "q": {
          "vi": "50% nào là tỷ lệ phản hồi?",
          "en": "Which 50% is response?",
          "zh": "哪个50%是应答率？"
        },
        "a": {
          "vi": "10000 hoàn tất trên 20000 lời mời đủ điều kiện.",
          "en": "10000 completes over 20000 eligible invitations.",
          "zh": "10000份完成除以20000个合格邀请。"
        }
      },
      {
        "q": {
          "vi": "42,5% có đại diện toàn tỉnh?",
          "en": "Does 42.5% cover the province?",
          "zh": "42.5%代表全省吗？"
        },
        "a": {
          "vi": "Còn thiếu dữ liệu ngoài khung và cần kiểm tra giả định trong tầng.",
          "en": "Unlisted data are missing and within-stratum assumptions need checking.",
          "zh": "缺少框外数据且须核查层内假设。"
        }
      },
      {
        "q": {
          "vi": "34% đến 54% là khoảng tin cậy?",
          "en": "Is 34% to 54% a confidence interval?",
          "zh": "34%至54%是置信区间吗？"
        },
        "a": {
          "vi": "Đây là giới hạn theo kịch bản cố định tỷ lệ trong khung.",
          "en": "These are bounds holding the frame rate fixed.",
          "zh": "这是固定框内比例时的界限。"
        }
      }
    ],
    "keyReferences": [
      {
        "cite": "American Association for Public Opinion Research, 2023",
        "apa": "American Association for Public Opinion Research. (2023). Standard definitions: Final dispositions of case codes and outcome rates for surveys (10th ed.).",
        "url": "https://aapor.org/wp-content/uploads/2024/03/Standards-Definitions-10th-edition.pdf"
      },
      {
        "cite": "Baker et al., 2013",
        "apa": "Baker, R., Brick, J. M., Bates, N. A., Battaglia, M., Couper, M. P., Dever, J. A., Gile, K. J., & Tourangeau, R. (2013). Summary report of the AAPOR task force on non-probability sampling. Journal of Survey Statistics and Methodology, 1(2), 90–143.",
        "url": "https://doi.org/10.1093/jssam/smt008"
      },
      {
        "cite": "Beatty & Willis, 2007",
        "apa": "Beatty, P. C., & Willis, G. B. (2007). Research synthesis: The practice of cognitive interviewing. Public Opinion Quarterly, 71(2), 287–311.",
        "url": "https://doi.org/10.1093/poq/nfm006"
      },
      {
        "cite": "Bethlehem, 2010",
        "apa": "Bethlehem, J. (2010). Selection bias in web surveys. International Statistical Review, 78(2), 161–188.",
        "url": "https://doi.org/10.1111/j.1751-5823.2010.00112.x"
      },
      {
        "cite": "Biemer, 2010",
        "apa": "Biemer, P. P. (2010). Total survey error: Design, implementation, and evaluation. Public Opinion Quarterly, 74(5), 817–848.",
        "url": "https://doi.org/10.1093/poq/nfq058"
      },
      {
        "cite": "Bradley et al., 2021",
        "apa": "Bradley, V. C., Kuriwaki, S., Isakov, M., Sejdinovic, D., Meng, X.-L., & Flaxman, S. (2021). Unrepresentative big surveys significantly overestimated US vaccine uptake. Nature, 600(7890), 695–700.",
        "url": "https://doi.org/10.1038/s41586-021-04198-4"
      },
      {
        "cite": "Deville & Särndal, 1992",
        "apa": "Deville, J.-C., & Särndal, C.-E. (1992). Calibration estimators in survey sampling. Journal of the American Statistical Association, 87(418), 376–382.",
        "url": "https://doi.org/10.1080/01621459.1992.10475217"
      },
      {
        "cite": "Eysenbach, 2004",
        "apa": "Eysenbach, G. (2004). Improving the quality of web surveys: The checklist for reporting results of Internet E-Surveys (CHERRIES). Journal of Medical Internet Research, 6(3), Article e34.",
        "url": "https://doi.org/10.2196/jmir.6.3.e34"
      },
      {
        "cite": "Gelman, 2007",
        "apa": "Gelman, A. (2007). Struggles with survey weighting and regression modeling. Statistical Science, 22(2), 153–164.",
        "url": "https://doi.org/10.1214/088342306000000691"
      },
      {
        "cite": "Ghosh-Dastidar et al., 2009",
        "apa": "Ghosh-Dastidar, B., Elliott, M. N., Haviland, A. M., & Karoly, L. A. (2009). Composite estimates from incomplete and complete frames for minimum-MSE estimation in a rare population. Public Opinion Quarterly, 73(4), 761–784.",
        "url": "https://doi.org/10.1093/poq/nfp064"
      },
      {
        "cite": "Groves, 2006",
        "apa": "Groves, R. M. (2006). Nonresponse rates and nonresponse bias in household surveys. Public Opinion Quarterly, 70(5), 646–675.",
        "url": "https://doi.org/10.1093/poq/nfl033"
      },
      {
        "cite": "Groves & Lyberg, 2010",
        "apa": "Groves, R. M., & Lyberg, L. (2010). Total survey error: Past, present, and future. Public Opinion Quarterly, 74(5), 849–879.",
        "url": "https://doi.org/10.1093/poq/nfq065"
      },
      {
        "cite": "Groves & Peytcheva, 2008",
        "apa": "Groves, R. M., & Peytcheva, E. (2008). The impact of nonresponse rates on nonresponse bias: A meta-analysis. Public Opinion Quarterly, 72(2), 167–189.",
        "url": "https://doi.org/10.1093/poq/nfn011"
      },
      {
        "cite": "Groves et al., 2006",
        "apa": "Groves, R. M., Couper, M. P., Presser, S., Singer, E., Tourangeau, R., Acosta, G. P., & Nelson, L. (2006). Experiments in producing nonresponse bias. Public Opinion Quarterly, 70(5), 720–736.",
        "url": "https://doi.org/10.1093/poq/nfl036"
      },
      {
        "cite": "Johnson et al., 2006",
        "apa": "Johnson, T. P., Cho, Y. I., Campbell, R. T., & Holbrook, A. L. (2006). Using community-level correlates to evaluate nonresponse effects in a telephone survey. Public Opinion Quarterly, 70(5), 704–719.",
        "url": "https://doi.org/10.1093/poq/nfl032"
      },
      {
        "cite": "Kaminska et al., 2010",
        "apa": "Kaminska, O., McCutcheon, A. L., & Billiet, J. (2010). Satisficing among reluctant respondents in a cross-national context. Public Opinion Quarterly, 74(5), 956–984.",
        "url": "https://doi.org/10.1093/poq/nfq062"
      },
      {
        "cite": "Keeter et al., 2006",
        "apa": "Keeter, S., Kennedy, C., Dimock, M., Best, J., & Craighill, P. (2006). Gauging the impact of growing nonresponse on estimates from a national RDD telephone survey. Public Opinion Quarterly, 70(5), 759–779.",
        "url": "https://doi.org/10.1093/poq/nfl035"
      },
      {
        "cite": "Kreuter et al., 2010",
        "apa": "Kreuter, F., Muller, G., & Trappmann, M. (2010). Nonresponse and measurement error in employment research: Making use of administrative data. Public Opinion Quarterly, 74(5), 880–906.",
        "url": "https://doi.org/10.1093/poq/nfq060"
      },
      {
        "cite": "Meyer, 2018",
        "apa": "Meyer, M. N. (2018). Practical tips for ethical data sharing. Advances in Methods and Practices in Psychological Science, 1(1), 131–144.",
        "url": "https://doi.org/10.1177/2515245917747656"
      },
      {
        "cite": "Murphy et al., 2014",
        "apa": "Murphy, J., Link, M. W., Childs, J. H., Tesfaye, C. L., Dean, E., Stern, M., Pasek, J., Cohen, J., Callegaro, M., & Harwood, P. (2014). Social media in public opinion research: Executive summary of the AAPOR task force on emerging technologies in public opinion research. Public Opinion Quarterly, 78(4), 788–794.",
        "url": "https://doi.org/10.1093/poq/nfu053"
      },
      {
        "cite": "Skalland, 2011",
        "apa": "Skalland, B. (2011). An alternative to the response rate for measuring a survey's realization of the target population. Public Opinion Quarterly, 75(1), 89–98.",
        "url": "https://doi.org/10.1093/poq/nfq072"
      }
    ],
    "dictionarySlugs": [
      "total-survey-error-tse",
      "sampling-frame",
      "coverage-error",
      "probability-sampling",
      "stratified-random-sampling",
      "convenience-sampling",
      "quota-sampling",
      "non-response-bias",
      "sampling-error",
      "active-response-rate"
    ],
    "relatedArticleIds": [
      "ai-art-15",
      "ai-art-09",
      "ai-art-19"
    ],
    "actionLabHref": "/phuong-phap-nghien-cuu/soan-phuong-phap",
    "actionLabLabel": {
      "vi": "Soạn phần phương pháp",
      "en": "Draft the methods",
      "zh": "撰写方法"
    }
  }
];

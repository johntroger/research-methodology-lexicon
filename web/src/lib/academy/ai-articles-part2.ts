import type { AiResearchArticle } from "./ai-articles-types.ts";

export const AI_ARTICLES_PART_2: AiResearchArticle[] = [
  {
    id: "ai-art-07",
    slug: "llm-as-a-coder-ma-hoa-dinh-tinh-va-krippendorff-alpha",
    category: "ai-qualitative-coding",
    paradigm: "qualitative",
    level: "phd",
    readingTimeMin: 20,
    publishedAt: "2026-12-26",
    updatedAt: "2026-12-30",
    title: {
      vi: "Khi người và AI cùng mã hóa, 90% đồng thuận có đủ không?",
      en: "Is 90% agreement enough for human and AI coding?",
      zh: "人机编码一致率达到90%就够了吗？"
    },
    keywords: {
      vi: "mã hóa, đồng thuận, kappa, alpha, độ tin cậy",
      en: "coding, agreement, kappa, alpha, reliability",
      zh: "编码, 一致性, 卡帕系数, 阿尔法系数, 信度"
    },
    revisionNote: {
      vi: "Đã bỏ yêu cầu chung về tỷ lệ mẫu và ngưỡng 0,80 để được nhận đăng. Bổ sung ví dụ κ bằng 0.",
      en: "Removed universal sample and 0.80 publication cutoffs. Added a zero-kappa example.",
      zh: "删除统一样本比例与0.80发表门槛，补充零卡帕算例。"
    },
    abstractSummary: {
      vi: "Trong phân tích khiếu nại, nhóm cần phát hiện phát ngôn đe dọa. Nếu đa số câu vô hại, một mô hình luôn đoán “không” vẫn trông đáng tin khi chỉ tính phần trăm trùng nhãn.",
      en: "A complaints study needs to detect threats. If most statements are harmless, always answering no can look convincing on raw agreement.",
      zh: "投诉分析要识别威胁。若多数语句无害，全部判断为无威胁也可能得到很高的一致率。"
    },
    directAnswer: {
      vi: "Độ đồng thuận 90% có thể che việc bỏ sót toàn bộ nhãn hiếm. Hãy đọc bảng chéo trước khi chọn hệ số, xác định đơn vị mã hóa và phân biệt sự nhất trí với độ đúng so với một bộ nhãn đã được thẩm định.",
      en: "Agreement of 90% can conceal every rare case being missed. Inspect the cross-tabulation, define the coding unit and distinguish inter-coder agreement from accuracy against a validated reference.",
      zh: "90%的一致率可能掩盖全部稀有类别被漏掉。先看交叉表、确定编码单位，再区分编码一致性与对照标注的准确性。"
    },
    executiveTakeaways: [
      {
        vi: "Xem nhãn hiếm trước khi tính hệ số.",
        en: "Inspect rare labels before coefficients.",
        zh: "先检查稀有标签。"
      },
      {
        vi: "Báo cáo đồng thuận trước khi hòa giải.",
        en: "Report agreement before adjudication.",
        zh: "报告裁决前的一致率。"
      },
      {
        vi: "Phân biệt bất đồng và sai nhãn.",
        en: "Separate disagreement from error.",
        zh: "区分分歧与错误。"
      }
    ],
    comparisonTable: {
      caption: {
        vi: "Bảng 1. Rủi ro và cách kiểm tra",
        en: "Table 1. Risks and checks",
        zh: "表1 风险与核查"
      },
      headers: [
        {
          vi: "Khâu",
          en: "Stage",
          zh: "环节"
        },
        {
          vi: "Rủi ro",
          en: "Risk",
          zh: "风险"
        },
        {
          vi: "Cách kiểm tra",
          en: "Check",
          zh: "核查方法"
        }
      ],
      rows: [
        [
          {
            vi: "Đơn vị",
            en: "Unit",
            zh: "单位"
          },
          {
            vi: "Ranh giới khác nhau",
            en: "Different boundaries",
            zh: "边界不同"
          },
          {
            vi: "Khóa quy tắc tách câu",
            en: "Freeze segmentation",
            zh: "固定分句规则"
          }
        ],
        [
          {
            vi: "Đồng thuận",
            en: "Agreement",
            zh: "一致性"
          },
          {
            vi: "Mất nhãn hiếm",
            en: "Missing rare labels",
            zh: "漏掉稀有标签"
          },
          {
            vi: "Đọc các ô bất đồng",
            en: "Inspect discordant cells",
            zh: "查看分歧格"
          }
        ],
        [
          {
            vi: "Độ đúng",
            en: "Accuracy",
            zh: "准确性"
          },
          {
            vi: "Chọn chuẩn thiên lệch",
            en: "Biased reference",
            zh: "参照偏差"
          },
          {
            vi: "Xác định nguồn nhãn chuẩn",
            en: "Identify reference labels",
            zh: "核实参照标签"
          }
        ]
      ]
    },
    sections: [
      {
        id: "evidence",
        heading: {
          vi: "Đọc bảng chéo trước khi đọc hệ số",
          en: "Read the cross-tabulation first",
          zh: "先读交叉表"
        },
        leadAnswer: {
          vi: "Với hai người hoặc hệ thống gán nhãn danh nghĩa, κ của Cohen hiệu chỉnh theo mức trùng kỳ vọng từ tỷ lệ nhãn của từng bên. Tính κ bằng cách lấy đồng thuận quan sát trừ đồng thuận kỳ vọng rồi chia cho một trừ đồng thuận kỳ vọng (Cohen, 1960).",
          en: "For two nominal coders, Cohen’s kappa adjusts for agreement expected from each coder’s label proportions. Divide observed minus expected agreement by one minus expected agreement (Cohen, 1960).",
          zh: "两个编码者进行名义分类时，卡帕系数根据边际比例校正偶然一致。用观察一致率减期望一致率，再除以一减期望一致率。 (Cohen, 1960)"
        },
        paragraphs: [
          {
            vi: "Một nghiên cứu trên bốn mẫu gồm 6.183 bài đăng Twitter và bài báo ghi nhận ChatGPT vượt người làm nhiệm vụ trên nền tảng cộng đồng ở một số tác vụ chú giải. Kết quả không trả lời câu hỏi về bản ghi phỏng vấn tiếng Việt hoặc chuyên gia ngành (Gilardi et al., 2023).",
            en: "Across four samples totaling 6,183 tweets and news articles, ChatGPT outperformed crowd workers on several annotation tasks. This does not settle performance on Vietnamese interviews or against specialists (Gilardi et al., 2023).",
            zh: "在四组共6183条推文和新闻材料中，模型在若干标注任务上优于众包人员。该结果不能直接推广到越南语访谈或领域专家。 (Gilardi et al., 2023)"
          },
          {
            vi: "Khi số người mã hóa khác nhau giữa các đơn vị, có thể cân nhắc α của Krippendorff và nêu cách xử lý thiếu cùng thang đo. Không được biến một ngưỡng quen dùng thành điều kiện nhận đăng chung cho mọi ngành (Krippendorff, 2004).",
            en: "When coder counts vary, consider Krippendorff’s alpha and document missingness and measurement level. A conventional cutoff cannot guarantee publication (Krippendorff, 2004).",
            zh: "各单位编码人数不同时可考虑克里彭多夫系数，说明缺失处理和测量尺度。惯用阈值不能保证发表。 (Krippendorff, 2004)"
          }
        ]
      },
      {
        id: "example",
        heading: {
          vi: "Ví dụ mô phỏng",
          en: "Worked example with simulated data",
          zh: "模拟案例"
        },
        leadAnswer: {
          vi: "Trong 100 câu, người mã hóa đánh dấu 10 câu có đe dọa, AI đánh dấu 0. Hai bên cùng ghi “không” ở 90 câu. Mức trùng kỳ vọng là 0,10 × 0 + 0,90 × 1 = 0,90. Do đó κ = (0,90 − 0,90)/(1 − 0,90) = 0.",
          en: "Of 100 statements a human flags ten and AI flags none. Both say no on 90. Expected agreement is 0.10 × 0 + 0.90 × 1 = 0.90. Thus κ = (0.90 − 0.90)/(1 − 0.90) = 0.",
          zh: "100句中人工标出10句，模型未标出任何一句。双方在90句上均否定。期望一致率为0.10 × 0 + 0.90 × 1 = 0.90，因此卡帕系数为0。"
        },
        paragraphs: [
          {
            vi: "Thử thay dữ liệu bằng bảng cân bằng hơn. Hai bên cùng ghi có ở 45 câu, cùng ghi không ở 45 câu và bất đồng mỗi chiều ở 5 câu. Tỷ lệ trùng vẫn là 90% nhưng mức kỳ vọng là 50%, do đó κ bằng 0,80. Sự khác biệt nằm ở phân phối biên.",
            en: "Now both mark 45 positives and 45 negatives in common, with five disagreements each way. Agreement stays at 90%, expected agreement drops to 50% and κ becomes 0.80. The margins changed.",
            zh: "双方同判正例45句、负例45句，两个方向各分歧5句。一致率仍为90%，期望一致率为50%，卡帕为0.80。差异来自边际分布。"
          }
        ]
      },
      {
        id: "application",
        heading: {
          vi: "Cách áp dụng và giới hạn",
          en: "Application and limits",
          zh: "应用与局限"
        },
        leadAnswer: {
          vi: "Chọn câu hay đoạn làm đơn vị, ghi ví dụ sát ranh giới và khóa sổ tay mã. Hai bên làm độc lập. Lưu bảng chéo trước hòa giải, sau đó nhờ người có chuyên môn đọc lại từng bất đồng và ghi lý do chỉnh nhãn.",
          en: "Choose sentences or passages, document boundary cases and freeze the codebook. Code independently. Save the pre-adjudication table, then have a specialist justify resolutions.",
          zh: "确定句或段为单位，记录边界案例并冻结手册。独立编码，先存裁决前交叉表，再由专家说明分歧处理。"
        },
        paragraphs: [
          {
            vi: "Một người đọc cũng có thể nhầm. Nếu chưa có nhãn chuẩn độc lập, chỉ nói “bất đồng ở 10 câu”. Khi cả hai luôn chọn cùng một nhãn, mẫu số của κ bằng 0 và hệ số không xác định.",
            en: "A human can err too. Without independent reference labels, report ten disagreements. If both always assign the same single label, kappa is undefined because its denominator vanishes.",
            zh: "人工也会出错。没有独立参照时只能说有10处分歧。若双方始终只选同一类别，分母为零，系数无定义。"
          }
        ]
      },
      {
        id: "reporting",
        heading: {
          vi: "Khi nào cần giữ lại bất đồng?",
          en: "When should disagreements be preserved?",
          zh: "何时保留分歧？"
        },
        leadAnswer: {
          vi: "Trong các tác vụ chủ quan, nhiều nhãn có thể hợp lý. Plank lập luận rằng biến thiên giữa người gán nhãn có thể mang thông tin. Trước khi ép chọn một nhãn duy nhất, hãy xác định nhóm đang đo hành vi quan sát được hay cảm nhận của người đọc (Plank, 2022).",
          en: "For subjective tasks, several labels may be defensible. Plank argues that label variation can carry information. Ask whether the target is observable conduct or reader perception before forcing consensus (Plank, 2022).",
          zh: "主观任务可能有多个合理标签。标注差异本身可能有信息。强求一致前先明确测量行为还是感受。 (Plank, 2022)"
        },
        paragraphs: [
          {
            vi: "Một câu “rồi anh sẽ thấy” có thể là cảnh báo, đe dọa hoặc lời hẹn tùy ngữ cảnh. Nếu thiếu lượt thoại trước, cho phép nhãn “thiếu thông tin”. Khi báo cáo, ghi số câu thuộc nhóm này, cách tính hệ số khi có nhãn đó và thay đổi nếu loại chúng khỏi phân tích.",
            en: "“You’ll see” may be a warning, threat or promise. Allow insufficient context when earlier turns are absent. Report that count, its treatment in the coefficient and sensitivity to exclusion.",
            zh: "一句“你等着看”可能是警告、威胁或承诺。缺前文时允许语境不足标签，报告数量、计算方式及剔除后的变化。"
          }
        ]
      },
      {
        id: "conclusion",
        heading: {
          vi: "Kết luận",
          en: "Conclusion",
          zh: "结论"
        },
        leadAnswer: {
          vi: "Quyết định giao việc cho mô hình cần dựa vào hậu quả của nhãn bị bỏ sót. Khi nhãn hiếm quyết định hành động, hãy kiểm tra riêng nhóm đó và giữ đường chuyển cho người đọc.",
          en: "Base delegation to the model on the consequences of missing a label. When a rare label determines what action follows, evaluate that group separately and retain a route to human review.",
          zh: "应根据漏标的后果决定把哪些工作交给模型。若罕见标签决定后续行动，请单独核查这一组并保留转交人工复核的途径。"
        },
        paragraphs: []
      }
    ],
    samplePrompt: {
      title: {
        vi: "Bài tập với prompt mẫu",
        en: "Practice prompt",
        zh: "提示词练习"
      },
      modelParams: {
        vi: "Ghi công cụ, phiên bản, ngày chạy và thiết lập thực tế. Chỉ dùng dữ liệu được phép.",
        en: "Record tool, version, date and actual settings. Use authorized inputs only.",
        zh: "记录工具、版本、日期和实际设置，仅用获准数据。"
      },
      promptText: {
        vi: "Mã hóa [câu giả lập] theo [sổ tay]. Ghi mã, cụm từ hỗ trợ và trường hợp không đủ ngữ cảnh. Không xem nhãn người đọc.",
        en: "Code [synthetic statements] using [codebook]. Return label, supporting span and insufficient context flags. Do not inspect human labels.",
        zh: "按手册标注模拟语句，给出标签、证据和语境不足标记，不查看人工标签。"
      },
      hitlCheck: {
        vi: "Đối chiếu từng kết quả với dữ liệu đầu vào. Ghi lại lỗi và quyết định sửa của người phụ trách.",
        en: "Check each result against the inputs. Record errors and the responsible person’s corrections.",
        zh: "逐项核对输入，记录错误和负责人作出的修正。"
      }
    },
    checklist: [
      {
        vi: "Khóa quy tắc tách câu",
        en: "Freeze segmentation",
        zh: "固定分句规则"
      },
      {
        vi: "Đọc các ô bất đồng",
        en: "Inspect discordant cells",
        zh: "查看分歧格"
      },
      {
        vi: "Xác định nguồn nhãn chuẩn",
        en: "Identify reference labels",
        zh: "核实参照标签"
      }
    ],
    faq: [
      {
        q: {
          vi: "κ thấp có nghĩa AI sai?",
          en: "Does low kappa implicate AI?",
          zh: "低系数说明模型错吗？"
        },
        a: {
          vi: "Cần chuẩn độc lập để quy lỗi.",
          en: "Attribution needs independent labels.",
          zh: "需独立参照。"
        }
      },
      {
        q: {
          vi: "Tính sau hòa giải?",
          en: "After adjudication?",
          zh: "裁决后计算吗？"
        },
        a: {
          vi: "Báo cáo độ tin cậy trước hòa giải.",
          en: "Report reliability beforehand.",
          zh: "报告裁决前信度。"
        }
      },
      {
        q: {
          vi: "Lấy bao nhiêu mẫu?",
          en: "How large a sample?",
          zh: "样本多大？"
        },
        a: {
          vi: "Cân nhắc tần suất nhãn hiếm và độ chính xác cần đạt.",
          en: "Plan around rare labels and desired precision.",
          zh: "考虑稀有标签频率和精度。"
        }
      }
    ],
    keyReferences: [
      {
        cite: "Bakeman & Goodman, 2020",
        apa: "Bakeman, R., & Goodman, S. H. (2020). Interobserver reliability in clinical research: Current issues and discussion of how to establish best practices. Journal of Abnormal Psychology, 129(1), 5–13.",
        url: "https://doi.org/10.1037/abn0000487"
      },
      {
        cite: "Braun & Clarke, 2021",
        apa: "Braun, V., & Clarke, V. (2021). One size fits all? What counts as quality practice in (reflexive) thematic analysis? Qualitative Research in Psychology, 18(3), 328–352.",
        url: "https://doi.org/10.1080/14780887.2020.1769238"
      },
      {
        cite: "Braun & Clarke, 2023",
        apa: "Braun, V., & Clarke, V. (2023). Is thematic analysis used well in health psychology? A critical review of published research, with recommendations for quality practice and reporting. Health Psychology Review, 17(4), 695–718.",
        url: "https://doi.org/10.1080/17437199.2022.2161594"
      },
      {
        cite: "Chatterjee et al., 2024",
        apa: "Chatterjee, A., Renduchintala, H. S. V. N. S. K., Bhatia, S., & Chakraborty, T. (2024). POSIX: A Prompt Sensitivity Index For Large Language Models. In Findings of the Association for Computational Linguistics: EMNLP 2024 (pp. 14550–14565). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2024.findings-emnlp.852"
      },
      {
        cite: "Cohen, 1960",
        apa: "Cohen, J. (1960). A coefficient of agreement for nominal scales. Educational and Psychological Measurement, 20(1), 37–46.",
        url: "https://doi.org/10.1177/001316446002000104"
      },
      {
        cite: "EQUATOR Network, n.d.",
        apa: "EQUATOR Network. (n.d.). GAMER checklist. Retrieved December 30, 2026, from",
        url: "https://equator-network.org/reporting-guidelines/gamer/gamer-checklist.html"
      },
      {
        cite: "Feinstein & Cicchetti, 1990",
        apa: "Feinstein, A. R., & Cicchetti, D. V. (1990). High agreement but low kappa: I. The problems of two paradoxes. Journal of Clinical Epidemiology, 43(6), 543–549.",
        url: "https://doi.org/10.1016/0895-4356(90)90158-l"
      },
      {
        cite: "Garfinkel, 2015",
        apa: "Garfinkel, S. L.. (2015). De-identification of personal information (NISTIR 8053). National Institute of Standards and Technology.",
        url: "https://csrc.nist.gov/pubs/ir/8053/final"
      },
      {
        cite: "Gilardi et al., 2023",
        apa: "Gilardi, F., Alizadeh, M., & Kubli, M. (2023). ChatGPT outperforms crowd workers for text-annotation tasks. Proceedings of the National Academy of Sciences, 120(30), e2305016120.",
        url: "https://doi.org/10.1073/pnas.2305016120"
      },
      {
        cite: "Gioia et al., 2013",
        apa: "Gioia, D. A., Corley, K. G., & Hamilton, A. L. (2013). Seeking qualitative rigor in inductive research: Notes on the Gioia methodology. Organizational Research Methods, 16(1), 15–31.",
        url: "https://doi.org/10.1177/1094428112452151"
      },
      {
        cite: "Hallgren, 2012",
        apa: "Hallgren, K. A. (2012). Computing Inter-Rater Reliability for Observational Data: An Overview and Tutorial. Tutorials in Quantitative Methods for Psychology, 8(1), 23–34.",
        url: "https://doi.org/10.20982/tqmp.08.1.p023"
      },
      {
        cite: "Jiang et al., 2023",
        apa: "Jiang, N.-J., Tan, C., & de Marneffe, M.-C. (2023). Ecologically Valid Explanations for Label Variation in NLI. In Findings of the Association for Computational Linguistics: EMNLP 2023 (pp. 10622–10633). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2023.findings-emnlp.712"
      },
      {
        cite: "Krippendorff, 2004",
        apa: "Krippendorff, K. (2004). Reliability in content analysis: Some common misconceptions and recommendations. Human Communication Research, 30(3), 411–433.",
        url: "https://doi.org/10.1111/j.1468-2958.2004.tb00738.x"
      },
      {
        cite: "Lu et al., 2022",
        apa: "Lu, Y., Bartolo, M., Moore, A., Riedel, S., & Stenetorp, P. (2022). Fantastically ordered prompts and where to find them: Overcoming few-shot prompt order sensitivity. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Vol. 1, pp. 8086–8098). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2022.acl-long.556"
      },
      {
        cite: "Mehta et al., 2025",
        apa: "Mehta, S. D., Paul, S., Awiti, E., Young, S., Zulaika, G., Otieno, F. O., Phillips-Howard, P. A., Mason, L., & Bhaumik, R. (2025). Evaluation of large language models within GenAI in qualitative research. Scientific Reports, 15(1), 34993.",
        url: "https://doi.org/10.1038/s41598-025-18969-w"
      },
      {
        cite: "Min et al., 2022",
        apa: "Min, S., Lyu, X., Holtzman, A., Artetxe, M., Lewis, M., Hajishirzi, H., & Zettlemoyer, L. (2022). Rethinking the Role of Demonstrations: What Makes In-Context Learning Work? In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing (pp. 11048–11064). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2022.emnlp-main.759"
      },
      {
        cite: "Mostafazadeh Davani et al., 2022",
        apa: "Mostafazadeh Davani, A., Díaz, M., & Prabhakaran, V. (2022). Dealing with Disagreements: Looking Beyond the Majority Vote in Subjective Annotations. Transactions of the Association for Computational Linguistics, 10, 92–110.",
        url: "https://doi.org/10.1162/tacl_a_00449"
      },
      {
        cite: "Plank, 2022",
        apa: "Plank, B. (2022). The “problem” of human label variation: On ground truth in data, modeling and evaluation. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing (pp. 10671–10682). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2022.emnlp-main.731"
      },
      {
        cite: "Ribeiro et al., 2020",
        apa: "Ribeiro, M. T., Wu, T., Guestrin, C., & Singh, S. (2020). Beyond Accuracy: Behavioral Testing of NLP Models with CheckList. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics (pp. 4902–4912). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2020.acl-main.442"
      },
      {
        cite: "Tong et al., 2007",
        apa: "Tong, A., Sainsbury, P., & Craig, J. (2007). Consolidated criteria for reporting qualitative research (COREQ): A 32-item checklist for interviews and focus groups. International Journal for Quality in Health Care, 19(6), 349–357.",
        url: "https://doi.org/10.1093/intqhc/mzm042"
      },
      {
        cite: "UK Data Service, n.d.",
        apa: "UK Data Service. (n.d.). Anonymisation for text data. Retrieved December 30, 2026, from",
        url: "https://ukdataservice.ac.uk/learning-hub/data-producer-support/preparing-data-for-sharing-and-reuse/anonymising-data-and-protecting-participants/anonymisationfortextdata/"
      },
      {
        cite: "Zapf et al., 2016",
        apa: "Zapf, A., Zapf, A., Castell, S., Morawietz, L., & Karch, A. (2016). Measuring inter-rater reliability for nominal data - which coefficients and confidence intervals are appropriate? BMC Medical Research Methodology, 16, 93.",
        url: "https://doi.org/10.1186/s12874-016-0200-9"
      }
    ],
    dictionarySlugs: [
      "cohens-kappa-coefficient",
      "krippendorffs-alpha",
      "qualitative-codebook",
      "missing-completely-at-random-mcar",
      "reflexive-thematic-analysis-braun-clarke-2019",
      "coreq-checklist"
    ],
    relatedArticleIds: ["ai-art-08", "ai-art-06", "ai-art-12"],
    actionLabHref: "/phuong-phap-nghien-cuu/chon-kiem-dinh",
    actionLabLabel: {
      vi: "Chọn phép kiểm định",
      en: "Test selection",
      zh: "选择检验"
    }
  },
  {
    id: "ai-art-08",
    slug: "ai-trong-nghien-cuu-dinh-tinh-gioia-va-phien-am-phong-van",
    category: "ai-qualitative-coding",
    paradigm: "qualitative",
    level: "masters",
    readingTimeMin: 20,
    publishedAt: "2026-12-27",
    updatedAt: "2026-12-30",
    title: {
      vi: "Từ lời phỏng vấn đến chủ đề nghiên cứu. AI có thể hỗ trợ đến đâu?",
      en: "From interview to theme: where can AI help?",
      zh: "从访谈到主题，人工智能可以协助哪些环节？"
    },
    keywords: {
      vi: "Gioia, phiên âm, phản tư, chủ đề, diễn giải",
      en: "Gioia, transcription, reflexivity, themes, interpretation",
      zh: "焦亚方法, 转录, 反思性, 主题, 诠释"
    },
    revisionNote: {
      vi: "Đã phân biệt phân tích theo Gioia với phân tích chủ đề phản tư và nêu rõ vai trò diễn giải của người nghiên cứu.",
      en: "Distinguished Gioia analysis from reflexive thematic analysis and clarified researcher interpretation.",
      zh: "区分焦亚方法和反思性主题分析，说明研究者的解释作用。"
    },
    abstractSummary: {
      vi: "Một nhân viên nói “Tôi cứ ở lại đến khi sếp về”. Mô hình gợi ý mã “tận tâm”. Người phỏng vấn nhớ người nói đã cười ngượng. Có ít nhất hai cách đọc và bản phiên âm thuần chữ chưa đủ để quyết định.",
      en: "An employee says, “I stay until my manager leaves.” A model suggests dedication. The interviewer remembers an uneasy laugh. A plain transcript cannot settle the interpretation.",
      zh: "员工说自己总等经理走后才离开。模型建议标为敬业，访谈者却记得尴尬的笑声。纯文字无法裁定。"
    },
    directAnswer: {
      vi: "AI có thể giúp tìm đoạn liên quan và so sánh các cách đọc nếu dữ liệu được phép xử lý. Hãy lưu đường dẫn từ lời kể đến diễn giải, ghi vai trò của nhà nghiên cứu và chọn tiêu chí chất lượng phù hợp với phương pháp đã công bố.",
      en: "AI can locate passages and contrast readings when processing is authorized. Preserve the path from speech to interpretation, document the researcher’s role and select quality criteria that fit the declared method.",
      zh: "获准处理资料后，可用工具定位段落、对照解读。保留从叙述到解释的路径，说明研究者角色并选择符合方法的质量标准。"
    },
    executiveTakeaways: [
      {
        vi: "Giữ câu gốc và mốc âm thanh.",
        en: "Keep the transcript and timestamp.",
        zh: "保留原句及音频位置。"
      },
      {
        vi: "Thử ít nhất một cách diễn giải khác.",
        en: "Explore an alternative reading.",
        zh: "探索另一种解释。"
      },
      {
        vi: "Giải thích vai trò của người phân tích.",
        en: "Make the analyst’s role explicit.",
        zh: "说明分析者的角色。"
      }
    ],
    comparisonTable: {
      caption: {
        vi: "Bảng 1. Rủi ro và cách kiểm tra",
        en: "Table 1. Risks and checks",
        zh: "表1 风险与核查"
      },
      headers: [
        {
          vi: "Khâu",
          en: "Stage",
          zh: "环节"
        },
        {
          vi: "Rủi ro",
          en: "Risk",
          zh: "风险"
        },
        {
          vi: "Cách kiểm tra",
          en: "Check",
          zh: "核查方法"
        }
      ],
      rows: [
        [
          {
            vi: "Phiên âm",
            en: "Transcript",
            zh: "转录"
          },
          {
            vi: "Bỏ sót từ phủ định",
            en: "Lost negation",
            zh: "遗漏否定"
          },
          {
            vi: "Đối chiếu mốc thời gian",
            en: "Verify timestamps",
            zh: "核对时间戳"
          }
        ],
        [
          {
            vi: "Mã hóa",
            en: "Coding",
            zh: "编码"
          },
          {
            vi: "Áp đặt động cơ",
            en: "Imputed motives",
            zh: "强加动机"
          },
          {
            vi: "Phân biệt lời kể và suy luận",
            en: "Separate speech from inference",
            zh: "区分原话和推论"
          }
        ],
        [
          {
            vi: "Chủ đề",
            en: "Theme",
            zh: "主题"
          },
          {
            vi: "Chỉ giữ lời xác nhận",
            en: "Confirmation bias",
            zh: "仅留支持材料"
          },
          {
            vi: "Lưu trường hợp trái chiều",
            en: "Retain a counterexample",
            zh: "保留反例"
          }
        ]
      ]
    },
    sections: [
      {
        id: "evidence",
        heading: {
          vi: "Khi một lời kể có hai cách hiểu",
          en: "When a statement has two readings",
          zh: "一句话的两种解读"
        },
        leadAnswer: {
          vi: "Theo cách tiếp cận Gioia, khái niệm bậc một giữ gần cách diễn đạt của người tham gia. Ở bậc hai, nhà nghiên cứu đề xuất quan hệ lý thuyết và có thể tập hợp thành chiều khái quát. Bước chuyển này cần lập luận truy được về dữ liệu (Gioia et al., 2013).",
          en: "In the Gioia approach, first-order concepts stay close to informants’ terms. Researchers develop second-order themes and aggregate dimensions. Each move needs a traceable argument (Gioia et al., 2013).",
          zh: "焦亚方法的一阶概念贴近受访者表达，研究者再形成二阶主题和聚合维度。每次转化都需有据可查。 (Gioia et al., 2013)"
        },
        paragraphs: [
          {
            vi: "Trong phân tích chủ đề phản tư, vị thế và giả định của người phân tích góp phần tạo nghĩa. Đòi mọi người đạt cùng một mã có thể che đi khác biệt diễn giải đáng nghiên cứu (Braun & Clarke, 2021).",
            en: "Reflexive thematic analysis treats the analyst’s position as part of meaning making. Requiring identical codes can obscure informative differences (Braun & Clarke, 2021).",
            zh: "反思性主题分析把研究者立场视为意义建构的一部分，强求一致编码可能掩盖有价值的分歧。 (Braun & Clarke, 2021)"
          },
          {
            vi: "Một tệp đã bỏ tên vẫn có thể lộ người nói qua chức vụ và chi nhánh. Nếu khái quát hóa làm mất quan hệ cấp bậc cần phân tích, hãy giữ bản chi tiết trong môi trường được duyệt và chỉ dùng tình huống tự dựng để thử công cụ (UK Data Service, n.d.-a).",
            en: "Role and branch can identify a speaker. If redaction destroys hierarchy relevant to analysis, retain detail in the approved environment and pilot with fictional material (UK Data Service, n.d.-a).",
            zh: "职位和分支机构仍可暴露身份。若脱敏破坏关键层级信息，原文仅留在获批环境，试用工具时采用虚构案例。 (UK Data Service, n.d.-a)"
          }
        ]
      },
      {
        id: "example",
        heading: {
          vi: "Ví dụ mô phỏng",
          en: "Worked example with simulated data",
          zh: "模拟案例"
        },
        leadAnswer: {
          vi: "Giữ mã gần lời kể là “đợi sếp về”. Thử hai diễn giải “học việc ngoài giờ” và “áp lực phải hiện diện”. Câu tiếp theo “tôi sợ bị ghi là về sớm” nghiêng về cách thứ hai. Ghi rõ câu nào đã làm thay đổi nhận định.",
          en: "Keep “waiting for the boss to leave” as the initial code. Contrast after-hours learning with pressure to be seen. A later fear of being recorded as leaving early supports the latter. Log what changed the reading.",
          zh: "先编码为等待领导离开，对比加班学习和在场压力。后文提到怕被记早退，更支持后者。记录改变判断的语句。"
        },
        paragraphs: [
          {
            vi: "Tìm người cũng ở lại muộn nhưng kể rằng họ chờ chuyến xe cuối cùng. Nếu cả hai cùng bị gán “áp lực hiện diện”, chủ đề đang bao trùm quá rộng. Viết lại điều kiện để một phát ngôn được xem là bằng chứng của áp lực, đồng thời giữ trường hợp chờ xe trong nhật ký.",
            en: "Find a late worker who stays to catch a bus. Coding both accounts as pressure may overextend the theme. State what warrants that reading and preserve the transport case in the memo.",
            zh: "若另一人留下只是为了等车，把两者都归为在场压力会过度概括。注明支持压力解读的条件，并保留等车反例。"
          }
        ]
      },
      {
        id: "application",
        heading: {
          vi: "Cách áp dụng và giới hạn",
          en: "Application and limits",
          zh: "应用与局限"
        },
        leadAnswer: {
          vi: "Nghe lại đoạn có phủ định, ngập ngừng và chuyển người nói. Đánh dấu thời gian, ghi cách hiểu ban đầu trước khi xem gợi ý máy. Tìm một trường hợp làm lung lay chủ đề rồi cập nhật bản ghi nhớ phân tích.",
          en: "Replay negations, pauses and speaker changes. Timestamp the passage and write your initial reading before seeing model suggestions. Find a counterexample and update the analytic memo.",
          zh: "重听否定、停顿和说话人切换处。标时间并先写初步理解，再看模型建议。寻找反例并更新备忘录。"
        },
        paragraphs: [
          {
            vi: "Tiếng cười cũng có thể do quan hệ với người phỏng vấn. Không gán cảm xúc chắc chắn từ một tín hiệu. Một cụm từ xuất hiện nhiều lần chưa đủ để khẳng định tầm quan trọng lý thuyết.",
            en: "Laughter may reflect the interview relationship. Avoid assigning emotion from one cue or theoretical importance from frequency alone.",
            zh: "笑声可能源于访谈关系。勿凭单一线索断定情绪，也勿仅靠频率判断理论价值。"
          }
        ]
      },
      {
        id: "reporting",
        heading: {
          vi: "Đưa quá trình diễn giải vào báo cáo",
          en: "Reporting the interpretive process",
          zh: "呈现解释过程"
        },
        leadAnswer: {
          vi: "COREQ là bảng kiểm 32 mục cho phỏng vấn và thảo luận nhóm. Khi có hỗ trợ tự động, có thể bổ sung mô tả các bước có AI từ GAMER rồi giải thích sự khác nhau giữa thay đổi bản ghi và thay đổi cách diễn giải (EQUATOR Network, n.d.; Tong et al., 2007).",
          en: "COREQ provides 32 reporting items for interviews and focus groups. Add AI-specific details from GAMER and distinguish transcript corrections from interpretive changes (EQUATOR Network, n.d.; Tong et al., 2007).",
          zh: "COREQ为访谈和焦点小组提供32项报告内容。可借助GAMER补充工具使用并区分转录修正和解释变化。 (EQUATOR Network, n.d.; Tong et al., 2007)"
        },
        paragraphs: [
          {
            vi: "Chẳng hạn, sửa “tôi muốn nghỉ” thành “tôi không muốn nghỉ” sau khi nghe lại là sửa dữ liệu. Đổi chủ đề “thiếu động lực” thành “tìm cách duy trì công việc” là thay đổi phân tích. Ghi hai quyết định ở hai dòng khác nhau để đồng nghiệp biết cần nghe lại âm thanh hay đọc lập luận.",
            en: "Restoring a dropped “not” after replay corrects data. Replacing low motivation with efforts to stay employed revises interpretation. Log these separately so a colleague knows whether to replay audio or inspect reasoning.",
            zh: "重听后补回否定词是修正数据，将缺乏动力改为努力保住工作是修正解释。分行记录，便于同事决定核查录音还是论证。"
          }
        ]
      },
      {
        id: "conclusion",
        heading: {
          vi: "Kết luận",
          en: "Conclusion",
          zh: "结论"
        },
        leadAnswer: {
          vi: "Trong báo cáo, trình bày một chuỗi diễn giải và một trường hợp ngoại lệ. Người đọc cần thấy vì sao nhóm chọn cách đọc cuối cùng và AI đã tác động ở bước nào.",
          en: "Show an interpretive chain and an exception. Explain why the final reading prevailed and where AI influenced it.",
          zh: "展示解释链及例外，说明最终判断依据和工具介入环节。"
        },
        paragraphs: []
      }
    ],
    samplePrompt: {
      title: {
        vi: "Bài tập với prompt mẫu",
        en: "Practice prompt",
        zh: "提示词练习"
      },
      modelParams: {
        vi: "Ghi công cụ, phiên bản, ngày chạy và thiết lập thực tế. Chỉ dùng dữ liệu được phép.",
        en: "Record tool, version, date and actual settings. Use authorized inputs only.",
        zh: "记录工具、版本、日期和实际设置，仅用获准数据。"
      },
      promptText: {
        vi: "Với [đoạn hư cấu], tách lời kể và suy luận. Đưa hai cách đọc, bằng chứng phản bác và câu hỏi cần hỏi thêm.",
        en: "For [fictional passage], separate speech and inference. Offer two readings, counterevidence and a follow-up question.",
        zh: "对虚构段落区分原话和推论，列两种解释、反证和追问。"
      },
      hitlCheck: {
        vi: "Đối chiếu từng kết quả với dữ liệu đầu vào. Ghi lại lỗi và quyết định sửa của người phụ trách.",
        en: "Check each result against the inputs. Record errors and the responsible person’s corrections.",
        zh: "逐项核对输入，记录错误和负责人作出的修正。"
      }
    },
    checklist: [
      {
        vi: "Đối chiếu mốc thời gian",
        en: "Verify timestamps",
        zh: "核对时间戳"
      },
      {
        vi: "Phân biệt lời kể và suy luận",
        en: "Separate speech from inference",
        zh: "区分原话和推论"
      },
      {
        vi: "Lưu trường hợp trái chiều",
        en: "Retain a counterexample",
        zh: "保留反例"
      }
    ],
    faq: [
      {
        q: {
          vi: "Dùng κ cho mọi bài?",
          en: "Always use kappa?",
          zh: "都用卡帕吗？"
        },
        a: {
          vi: "Chọn theo mục tiêu và quan điểm phân tích.",
          en: "Match the analytic aim and stance.",
          zh: "视分析目标和立场而定。"
        }
      },
      {
        q: {
          vi: "Sửa câu trích cho trôi chảy?",
          en: "Polish quotations?",
          zh: "润色引文吗？"
        },
        a: {
          vi: "Giữ bản gốc và ghi minh bạch mọi lược bỏ.",
          en: "Retain originals and mark omissions.",
          zh: "保留原文并标明删节。"
        }
      },
      {
        q: {
          vi: "Máy đề xuất chủ đề mới?",
          en: "New machine theme?",
          zh: "模型提出新主题？"
        },
        a: {
          vi: "Quay lại toàn bộ ngữ cảnh trước khi dùng.",
          en: "Check the full context first.",
          zh: "先复核完整语境。"
        }
      }
    ],
    keyReferences: [
      {
        cite: "Birt et al., 2016",
        apa: "Birt, L., Scott, S., Cavers, D., Campbell, C., & Walter, F. (2016). Member Checking: A Tool to Enhance Trustworthiness or Merely a Nod to Validation? Qualitative Health Research, 26(13), 1802–1811.",
        url: "https://doi.org/10.1177/1049732316654870"
      },
      {
        cite: "Braun & Clarke, 2021",
        apa: "Braun, V., & Clarke, V. (2021). One size fits all? What counts as quality practice in (reflexive) thematic analysis? Qualitative Research in Psychology, 18(3), 328–352.",
        url: "https://doi.org/10.1080/14780887.2020.1769238"
      },
      {
        cite: "Braun & Clarke, 2023",
        apa: "Braun, V., & Clarke, V. (2023). Is thematic analysis used well in health psychology? A critical review of published research, with recommendations for quality practice and reporting. Health Psychology Review, 17(4), 695–718.",
        url: "https://doi.org/10.1080/17437199.2022.2161594"
      },
      {
        cite: "EQUATOR Network, n.d.",
        apa: "EQUATOR Network. (n.d.). GAMER checklist. Retrieved December 30, 2026, from",
        url: "https://equator-network.org/reporting-guidelines/gamer/gamer-checklist.html"
      },
      {
        cite: "Garfinkel, 2015",
        apa: "Garfinkel, S. L.. (2015). De-identification of personal information (NISTIR 8053). National Institute of Standards and Technology.",
        url: "https://csrc.nist.gov/pubs/ir/8053/final"
      },
      {
        cite: "Gioia et al., 2013",
        apa: "Gioia, D. A., Corley, K. G., & Hamilton, A. L. (2013). Seeking qualitative rigor in inductive research: Notes on the Gioia methodology. Organizational Research Methods, 16(1), 15–31.",
        url: "https://doi.org/10.1177/1094428112452151"
      },
      {
        cite: "Information Commissioner’s Office, n.d.-a",
        apa: "Information Commissioner’s Office. (n.d.-a). Principle (c): Data minimisation. Retrieved December 30, 2026, from",
        url: "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-protection-principles/a-guide-to-the-data-protection-principles/data-minimisation/"
      },
      {
        cite: "Information Commissioner’s Office, n.d.-b",
        apa: "Information Commissioner’s Office. (n.d.-b). Principle (e): Storage limitation. Retrieved December 30, 2026, from",
        url: "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-protection-principles/a-guide-to-the-data-protection-principles/storage-limitation/"
      },
      {
        cite: "International Committee of Medical Journal Editors, n.d.",
        apa: "International Committee of Medical Journal Editors. (n.d.). Protection of research participants. Retrieved December 30, 2026, from",
        url: "https://icmje.org/recommendations/browse/roles-and-responsibilities/protection-of-research-participants.html"
      },
      {
        cite: "Jiang et al., 2023",
        apa: "Jiang, N.-J., Tan, C., & de Marneffe, M.-C. (2023). Ecologically Valid Explanations for Label Variation in NLI. In Findings of the Association for Computational Linguistics: EMNLP 2023 (pp. 10622–10633). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2023.findings-emnlp.712"
      },
      {
        cite: "King, 2021",
        apa: "King, O. (2021). Two sets of qualitative research reporting guidelines: An analysis of the shortfalls. Research in Nursing & Health, 44(4), 715–723.",
        url: "https://doi.org/10.1002/nur.22157"
      },
      {
        cite: "MacLean et al., 2004",
        apa: "MacLean, L. M., Meyer, M., & Estable, A. (2004). Improving accuracy of transcripts in qualitative research. Qualitative Health Research, 14(1), 113–123.",
        url: "https://doi.org/10.1177/1049732303259804"
      },
      {
        cite: "Malterud et al., 2016",
        apa: "Malterud, K., Siersma, V. D., & Guassora, A. D. (2016). Sample Size in Qualitative Interview Studies: Guided by Information Power. Qualitative Health Research, 26(13), 1753–1760.",
        url: "https://doi.org/10.1177/1049732315617444"
      },
      {
        cite: "Maynez et al., 2020",
        apa: "Maynez, J., Narayan, S., Bohnet, B., & McDonald, R. (2020). On Faithfulness and Factuality in Abstractive Summarization. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics (pp. 1906–1919). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2020.acl-main.173"
      },
      {
        cite: "Mehta et al., 2025",
        apa: "Mehta, S. D., Paul, S., Awiti, E., Young, S., Zulaika, G., Otieno, F. O., Phillips-Howard, P. A., Mason, L., & Bhaumik, R. (2025). Evaluation of large language models within GenAI in qualitative research. Scientific Reports, 15(1), 34993.",
        url: "https://doi.org/10.1038/s41598-025-18969-w"
      },
      {
        cite: "National Institute of Standards and Technology, 2024",
        apa: "National Institute of Standards and Technology. (2024). Artificial intelligence risk management framework: Generative artificial intelligence profile (NIST AI 600-1).",
        url: "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf"
      },
      {
        cite: "O'Brien et al., 2014",
        apa: "O'Brien, B. C., Harris, I. B., Beckman, T. J., Reed, D. A., & Cook, D. A. (2014). Standards for reporting qualitative research: a synthesis of recommendations. Academic Medicine : Journal of The Association of American Medical Colleges, 89(9), 1245–1251.",
        url: "https://doi.org/10.1097/acm.0000000000000388"
      },
      {
        cite: "Plank, 2022",
        apa: "Plank, B. (2022). The “problem” of human label variation: On ground truth in data, modeling and evaluation. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing (pp. 10671–10682). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2022.emnlp-main.731"
      },
      {
        cite: "Tong et al., 2007",
        apa: "Tong, A., Sainsbury, P., & Craig, J. (2007). Consolidated criteria for reporting qualitative research (COREQ): A 32-item checklist for interviews and focus groups. International Journal for Quality in Health Care, 19(6), 349–357.",
        url: "https://doi.org/10.1093/intqhc/mzm042"
      },
      {
        cite: "UK Data Service, n.d.-a",
        apa: "UK Data Service. (n.d.-a). Anonymisation for text data. Retrieved December 30, 2026, from",
        url: "https://ukdataservice.ac.uk/learning-hub/data-producer-support/preparing-data-for-sharing-and-reuse/anonymising-data-and-protecting-participants/anonymisationfortextdata/"
      },
      {
        cite: "UK Data Service, n.d.-b",
        apa: "UK Data Service. (n.d.-b). Quality considerations for recorded and qualitative data. Retrieved December 30, 2026, from",
        url: "https://ukdataservice.ac.uk/learning-hub/data-producer-support/managing-data-during-the-project/data-quality-and-integrity/qualityconsiderationsforrecordedandqualitativedata/"
      },
      {
        cite: "UK Data Service, n.d.-c",
        apa: "UK Data Service. (n.d.-c). What is the Five Safes framework? Retrieved December 30, 2026, from",
        url: "https://ukdataservice.ac.uk/help/secure-lab/what-is-the-five-safes-framework/"
      },
      {
        cite: "Willis, 2006",
        apa: "Willis, G. (2006). Cognitive interviewing as a tool for improving the informed consent process. Journal of Empirical Research On Human Research Ethics : JERHRE, 1(1), 9–24.",
        url: "https://doi.org/10.1525/jer.2006.1.1.9"
      }
    ],
    dictionarySlugs: [
      "gioia-methodology",
      "reflexive-thematic-analysis-braun-clarke-2019",
      "coreq-checklist",
      "srqr-checklist",
      "cognitive-interviewing-tourangeau",
      "information-power-qualitative",
      "large-language-models-in-research",
      "data-minimisation",
      "five-safes-framework",
      "gamer-checklist"
    ],
    relatedArticleIds: ["ai-art-07", "ai-art-02", "ai-art-09"],
    actionLabHref: "/hoc-vien/giai-phau-q1",
    actionLabLabel: {
      vi: "Phân tích cấu trúc bài báo",
      en: "Paper analysis",
      zh: "论文分析"
    }
  },
  {
    id: "ai-art-09",
    slug: "silicon-sampling-dap-vien-ao-co-thay-the-khao-sat-nguoi-that",
    category: "ai-quantitative-code",
    paradigm: "causal",
    level: "phd",
    readingTimeMin: 20,
    publishedAt: "2026-12-28",
    updatedAt: "2026-12-30",
    title: {
      vi: "Đáp viên ảo giúp thử bảng hỏi tới đâu?",
      en: "What can simulated respondents tell us about a questionnaire?",
      zh: "模拟受访者能怎样帮助预测试问卷？"
    },
    keywords: {
      vi: "đáp viên ảo, khảo sát, phương sai, suy luận, thử nghiệm",
      en: "silicon sampling, surveys, variance, inference, piloting",
      zh: "模拟抽样, 调查, 方差, 推断, 预测试"
    },
    revisionNote: {
      vi: "Đã sửa nguồn Sarstedt và cộng sự sang DOI 10.1002/mar.21982 và giới hạn suy luận theo đại lượng đích.",
      en: "Corrected the Sarstedt reference to DOI 10.1002/mar.21982 and qualified inference by estimand.",
      zh: "更正文献为 DOI 10.1002/mar.21982，按估计目标限定推论。"
    },
    abstractSummary: {
      vi: "Một nhóm muốn chọn giá bán bằng 1.000 câu trả lời từ cùng một mô hình. Con số này đếm số lần sinh đầu ra. Muốn biết ai được đại diện, phải quay lại cách xây dựng hồ sơ và nguồn dữ liệu đối chiếu.",
      en: "A team prices a product using 1,000 outputs from one model. That counts generations. Representation depends on persona construction and validation data.",
      zh: "团队依据同一模型的1000次回答定价。次数只代表生成量，代表性取决于人物设定和验证数据。"
    },
    directAnswer: {
      vi: "Đáp viên ảo có ích khi nhóm muốn phát hiện câu mơ hồ hoặc thử đường đi trong bảng hỏi. Muốn suy luận về khách hàng thật, cần chứng minh dữ liệu mô phỏng phù hợp với dân số và đại lượng cần ước lượng. Khớp trung bình chỉ là một phép kiểm tra.",
      en: "Simulated respondents can expose ambiguous wording and routing errors. Inference about actual customers requires validation for the population and estimand. Matching a mean is only one check.",
      zh: "模拟受访者可发现歧义与跳转错误。推断真实顾客时需针对目标群体和估计量验证，仅比较均值远远不够。"
    },
    executiveTakeaways: [
      {
        vi: "Thử đường đi trước khi khảo sát thật.",
        en: "Pilot routing before fieldwork.",
        zh: "调查前测试跳转。"
      },
      {
        vi: "Đối chiếu cả độ phân tán lẫn trung bình.",
        en: "Compare spread as well as means.",
        zh: "同时比较离散程度和均值。"
      },
      {
        vi: "Đếm riêng người tham gia và lần sinh.",
        en: "Count people and generations separately.",
        zh: "分别统计人员与生成次数。"
      }
    ],
    comparisonTable: {
      caption: {
        vi: "Bảng 1. Rủi ro và cách kiểm tra",
        en: "Table 1. Risks and checks",
        zh: "表1 风险与核查"
      },
      headers: [
        {
          vi: "Khâu",
          en: "Stage",
          zh: "环节"
        },
        {
          vi: "Rủi ro",
          en: "Risk",
          zh: "风险"
        },
        {
          vi: "Cách kiểm tra",
          en: "Check",
          zh: "核查方法"
        }
      ],
      rows: [
        [
          {
            vi: "Thử câu",
            en: "Pilot",
            zh: "预测试"
          },
          {
            vi: "Diễn giải đa nghĩa",
            en: "Ambiguity",
            zh: "歧义"
          },
          {
            vi: "So sánh cách hiểu",
            en: "Compare interpretations",
            zh: "比较理解"
          }
        ],
        [
          {
            vi: "Đối chiếu",
            en: "Validation",
            zh: "验证"
          },
          {
            vi: "Giảm phương sai",
            en: "Reduced variance",
            zh: "方差降低"
          },
          {
            vi: "Kiểm tra phân phối từng nhóm",
            en: "Check subgroup distributions",
            zh: "比较各组分布"
          }
        ],
        [
          {
            vi: "Suy luận",
            en: "Inference",
            zh: "推断"
          },
          {
            vi: "Sai quần thể đích",
            en: "Wrong population",
            zh: "总体错置"
          },
          {
            vi: "Tách người và lượt sinh",
            en: "Separate people and draws",
            zh: "区分人员与生成次数"
          }
        ]
      ]
    },
    sections: [
      {
        id: "evidence",
        heading: {
          vi: "Mô hình đang đại diện cho ai?",
          en: "Whom does the model represent?",
          zh: "模型代表谁？"
        },
        leadAnswer: {
          vi: "Khi thay đổi mô tả nhân khẩu học trong prompt, ta đang khảo sát phân phối phản hồi có điều kiện của mô hình. Khoảng cách đến phân phối của khách hàng có thể khác nhau theo nhóm tuổi, câu hỏi và thời điểm.",
          en: "Changing demographic descriptions in a prompt probes the model’s conditional response distribution. Its distance from the distribution of customer responses may vary by age group, question and time.",
          zh: "在提示词中改变人口统计特征描述，是在考察模型的条件回答分布。它与顾客实际回答分布之间的差距可能因年龄组、问题和时间而异。"
        },
        paragraphs: [
          {
            vi: "Với GPT-3 và thông tin nền về các nhóm dân số, nghiên cứu của Argyle và cộng sự cho thấy có thể tái hiện một số khuôn mẫu thái độ. Tổng hợp trong marketing nhận thấy kết quả khác nhau giữa lĩnh vực và đề xuất tận dụng ở giai đoạn thử ban đầu (Argyle et al., 2023; Sarstedt et al., 2024).",
            en: "Conditioned GPT-3 reproduced some subgroup patterns in attitude data. A marketing review found variation across domains and identified potential in early pretesting (Argyle et al., 2023; Sarstedt et al., 2024).",
            zh: "带背景条件的模型再现了部分群体态度模式。营销综述发现跨领域表现不同，建议探索早期预测试用途。 (Argyle et al., 2023; Sarstedt et al., 2024)"
          },
          {
            vi: "So sánh với khảo sát ANES cho thấy trung bình có thể gần nhau trong khi câu trả lời mô phỏng ít phân tán hơn và nhiều hệ số hồi quy khác đi. Một kiểm tra phù hợp cho dự báo trung bình có thể không đủ cho phân tích quan hệ (Bisbee et al., 2024).",
            en: "Against ANES data, similar averages coexisted with lower synthetic variation and different regression coefficients. Validation for a mean may be insufficient for associations (Bisbee et al., 2024).",
            zh: "与美国选举调查比较时，均值相近却伴随较小的模拟离散程度和不同的回归系数。验证均值不足以验证关联。 (Bisbee et al., 2024)"
          }
        ]
      },
      {
        id: "example",
        heading: {
          vi: "Ví dụ mô phỏng",
          en: "Worked example with simulated data",
          zh: "模拟案例"
        },
        leadAnswer: {
          vi: "Xét hai dãy điểm giả lập 1, 3, 5 và 3, 3, 3. Cả hai có trung bình 3. Phương sai mẫu lần lượt là 4 và 0. Nếu ngưỡng mua là 4 điểm, dãy thứ nhất có một người đạt ngưỡng, dãy thứ hai không có ai.",
          en: "Two invented sets, 1, 3, 5 and 3, 3, 3, both average three. Sample variances are four and zero. At a purchase threshold of four, one qualifies in the first set and none in the second.",
          zh: "虚构的两组分数为1、3、5和3、3、3。均值都是3，样本方差分别为4和0。购买门槛为4时，第一组一人达到，第二组无人达到。"
        },
        paragraphs: [
          {
            vi: "Thử đổi câu “bạn có thường mua hàng xanh không” thành câu hỏi về số lần mua trong bốn tuần. Nếu người thật hiểu “xanh” là bao bì còn mô hình hiểu là phát thải, sửa định nghĩa trước khi so tần suất. Hai nhóm đang trả lời hai câu khác nhau.",
            en: "Replace “often buy green products” with purchases over four weeks. If people interpret green as packaging and the model as emissions, clarify the construct before comparing counts.",
            zh: "将经常购买绿色产品改成过去四周购买次数。若人理解为包装、模型理解为排放，应先统一概念再比较次数。"
          }
        ]
      },
      {
        id: "application",
        heading: {
          vi: "Cách áp dụng và giới hạn",
          en: "Application and limits",
          zh: "应用与局限"
        },
        leadAnswer: {
          vi: "Chạy thử câu hỏi với các hồ sơ đối lập. Ghi chỗ mô hình hiểu sai đơn vị hoặc chọn phương án không có. Sau khi sửa, phỏng vấn thử người thuộc nhóm đích và yêu cầu họ diễn đạt lại câu hỏi. So sánh hai danh sách lỗi.",
          en: "Test contrasting personas. Log unit errors and unavailable choices. After revision, ask actual target participants to paraphrase the item and compare problem lists.",
          zh: "用不同人物设定测试，记录单位误读和选项缺失。修改后请目标人群复述题意，对比两份问题清单。"
        },
        paragraphs: [
          {
            vi: "Không cộng lượt sinh vào cỡ mẫu người trả lời. Khi chính mô hình là đối tượng nghiên cứu, có thể phân tích đầu ra nhưng phải mô tả sự phụ thuộc giữa lần chạy, phiên bản và biến thể prompt.",
            en: "Keep generations outside human sample counts. When studying model behavior itself, describe dependence across runs, versions and prompt variants.",
            zh: "生成次数不得计入真人样本。若研究模型本身，应交代运行、版本和提示变体间的依赖。"
          }
        ]
      },
      {
        id: "reporting",
        heading: {
          vi: "Kiểm tra cách hiểu của người trả lời",
          en: "Checking respondent understanding",
          zh: "核查受访者的理解"
        },
        leadAnswer: {
          vi: "Phỏng vấn nhận thức giúp tìm hiểu cách người tham gia hiểu câu hỏi và hình thành câu trả lời. Đây là một cách để kiểm tra xem lỗi mà mô hình dự đoán có xuất hiện ở người thuộc nhóm đích hay không (Centers for Disease Control and Prevention, 2024).",
          en: "Cognitive interviewing explores how respondents understand questions and form answers. Use it to examine whether anticipated problems actually occur in the target group (Centers for Disease Control and Prevention, 2024).",
          zh: "认知访谈探查受访者如何理解题意并形成回答，可用来核实模型预判的问题是否出现。 (Centers for Disease Control and Prevention, 2024)"
        },
        paragraphs: [
          {
            vi: "Hỏi “Anh chị đã nhớ lại lần mua nào khi chọn đáp án này?” trước khi nêu cách hiểu của mô hình. Nếu gợi ý ngay hai cách diễn giải, người tham gia có thể chọn một trong hai dù ban đầu nghĩ đến điều khác. Giữ cả những cách hiểu mà mô hình không dự đoán được.",
            en: "Ask “Which purchase did you recall when choosing this answer?” before presenting the model’s interpretation. Offering two interpretations immediately may lead participants to choose one even though they initially had something else in mind. Retain interpretations the model did not anticipate.",
            zh: "在介绍模型的解读之前，先问“您选择这个答案时，想起的是哪次购买？”若立即给出两种解释，参与者即使最初另有想法，也可能从中选一种。请保留模型未能预料的理解。"
          }
        ]
      },
      {
        id: "conclusion",
        heading: {
          vi: "Kết luận",
          en: "Conclusion",
          zh: "结论"
        },
        leadAnswer: {
          vi: "Trước khi thu dữ liệu, viết rõ đại lượng đích là hành vi của mô hình hay hành vi của người. Lựa chọn này quyết định cách lấy mẫu và ý nghĩa của mỗi khoảng tin cậy.",
          en: "Before collecting data, specify whether the estimand concerns model behaviour or human behaviour. This choice determines how to sample and how to interpret each confidence interval.",
          zh: "收集数据前，应明确目标量描述的是模型行为还是人的行为。这一选择决定如何抽样，以及如何解释每个置信区间。"
        },
        paragraphs: []
      }
    ],
    samplePrompt: {
      title: {
        vi: "Bài tập với prompt mẫu",
        en: "Practice prompt",
        zh: "提示词练习"
      },
      modelParams: {
        vi: "Ghi công cụ, phiên bản, ngày chạy và thiết lập thực tế. Chỉ dùng dữ liệu được phép.",
        en: "Record tool, version, date and actual settings. Use authorized inputs only.",
        zh: "记录工具、版本、日期和实际设置，仅用获准数据。"
      },
      promptText: {
        vi: "Thử [bảng hỏi] với hai hồ sơ hư cấu trái ngược. Chỉ liệt kê chỗ mơ hồ, lỗi chuyển câu và lựa chọn thiếu. Không dự báo thị phần.",
        en: "Test [survey] with two contrasting fictional personas. Report ambiguities, routing errors and missing options only. Do not forecast market share.",
        zh: "用两个相反的虚构人物测试问卷，仅列歧义、跳转错误和缺失选项，不预测份额。"
      },
      hitlCheck: {
        vi: "Đối chiếu từng kết quả với dữ liệu đầu vào. Ghi lại lỗi và quyết định sửa của người phụ trách.",
        en: "Check each result against the inputs. Record errors and the responsible person’s corrections.",
        zh: "逐项核对输入，记录错误和负责人作出的修正。"
      }
    },
    checklist: [
      {
        vi: "So sánh cách hiểu",
        en: "Compare interpretations",
        zh: "比较理解"
      },
      {
        vi: "Kiểm tra phân phối từng nhóm",
        en: "Check subgroup distributions",
        zh: "比较各组分布"
      },
      {
        vi: "Tách người và lượt sinh",
        en: "Separate people and draws",
        zh: "区分人员与生成次数"
      }
    ],
    faq: [
      {
        q: {
          vi: "Tăng lượt sinh có hết lệch?",
          en: "More runs remove bias?",
          zh: "多生成能消除偏差吗？"
        },
        a: {
          vi: "Sai lệch hệ thống có thể còn nguyên.",
          en: "Systematic discrepancies can persist.",
          zh: "系统偏差可能保留。"
        }
      },
      {
        q: {
          vi: "Có chạy hồi quy được?",
          en: "Can I regress outputs?",
          zh: "能做回归吗？"
        },
        a: {
          vi: "Xác định rõ hệ số mô tả dữ liệu nào.",
          en: "Specify what population the coefficient describes.",
          zh: "先说明系数描述的总体。"
        }
      },
      {
        q: {
          vi: "Cần ghi ngày chạy?",
          en: "Record dates?",
          zh: "记录日期吗？"
        },
        a: {
          vi: "Có, để kiểm tra thay đổi theo thời gian.",
          en: "Yes, to check temporal drift.",
          zh: "需要，以检查时间漂移。"
        }
      }
    ],
    keyReferences: [
      {
        cite: "Aczel et al., 2021",
        apa: "Aczel, B., Szaszi, B., Nilsonne, G., van den Akker, O. R., Albers, C. J., van Assen, M. A., Bastiaansen, J. A., Benjamin, D., Boehm, U., Botvinik-Nezer, R., Bringmann, L. F., Busch, N. A., Caruyer, E., Cataldo, A. M., Cowan, N., Delios, A., van Dongen, N. N., Donkin, C., van Doorn, J. B., . . . Wagenmakers, E. J. (2021). Consensus-based guidance for conducting and reporting multi-analyst studies. ELife, 10, e72185.",
        url: "https://doi.org/10.7554/elife.72185"
      },
      {
        cite: "Argyle et al., 2023",
        apa: "Argyle, L. P., Busby, E. C., Fulda, N., Gubler, J. R., Rytting, C., & Wingate, D. (2023). Out of one, many: Using language models to simulate human samples. Political Analysis, 31(3), 337–351.",
        url: "https://doi.org/10.1017/pan.2023.2"
      },
      {
        cite: "Bisbee et al., 2024",
        apa: "Bisbee, J., Clinton, J. D., Dorff, C., Kenkel, B., & Larson, J. M. (2024). Synthetic replacements for human survey data? The perils of large language models. Political Analysis, 32(4), 401–416.",
        url: "https://doi.org/10.1017/pan.2024.5"
      },
      {
        cite: "Brown et al., 2020",
        apa: "Brown, T. B., Mann, B., Ryder, N., Subbiah, M., Kaplan, J., Dhariwal, P., Neelakantan, A., Shyam, P., Sastry, G., Askell, A., Agarwal, S., Herbert-Voss, A., Krueger, G., Henighan, T., Child, R., Ramesh, A., Ziegler, D. M., Wu, J., Winter, C., . . . Amodei, D. (2020). Language models are few-shot learners. Advances in Neural Information Processing Systems, 33, 1877–1901.",
        url: "https://arxiv.org/abs/2005.14165"
      },
      {
        cite: "Centers for Disease Control and Prevention, 2024",
        apa: "Centers for Disease Control and Prevention. (2024, April 16). Cognitive interviewing.",
        url: "https://www.cdc.gov/nchs/ccqder/question-evaluation/cognitive-interviewing.html"
      },
      {
        cite: "Chatterjee et al., 2024",
        apa: "Chatterjee, A., Renduchintala, H. S. V. N. S. K., Bhatia, S., & Chakraborty, T. (2024). POSIX: A Prompt Sensitivity Index For Large Language Models. In Findings of the Association for Computational Linguistics: EMNLP 2024 (pp. 14550–14565). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2024.findings-emnlp.852"
      },
      {
        cite: "Coutinho-Almeida et al., 2022",
        apa: "Coutinho-Almeida, J., Cruz-Correia, R. J., & Rodrigues, P. P. (2022). Dataset Comparison Tool: Utility and Privacy. Studies in Health Technology and Informatics, 294, 23–27.",
        url: "https://doi.org/10.3233/shti220389"
      },
      {
        cite: "EQUATOR Network, n.d.",
        apa: "EQUATOR Network. (n.d.). GAMER checklist. Retrieved December 30, 2026, from",
        url: "https://equator-network.org/reporting-guidelines/gamer/gamer-checklist.html"
      },
      {
        cite: "Gnambs & Kaspar, 2017",
        apa: "Gnambs, T., & Kaspar, K. (2017). Socially Desirable Responding in Web-Based Questionnaires: A Meta-Analytic Review of the Candor Hypothesis. Assessment, 24(6), 746–762.",
        url: "https://doi.org/10.1177/1073191115624547"
      },
      {
        cite: "Heymans & Twisk, 2022",
        apa: "Heymans, M. W., & Twisk, J. W. R. (2022). Handling missing data in clinical research. Journal of Clinical Epidemiology, 151, 185–188.",
        url: "https://doi.org/10.1016/j.jclinepi.2022.08.016"
      },
      {
        cite: "Information Commissioner’s Office, n.d.",
        apa: "Information Commissioner’s Office. (n.d.). Principle (c): Data minimisation. Retrieved December 30, 2026, from",
        url: "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-protection-principles/a-guide-to-the-data-protection-principles/data-minimisation/"
      },
      {
        cite: "Krsteski et al., 2026",
        apa: "Krsteski, S., Russo, G., Chang, S., West, R., & Gligorić, K. (2026). Valid Survey Simulations with Limited Human Data: The Roles of Prompting, Fine-Tuning, and Rectification. In Proceedings of the 64th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers) (pp. 10887–10906). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2026.acl-long.498"
      },
      {
        cite: "Liu et al., 2024",
        apa: "Liu, N. F., Lin, K., Hewitt, J., Paranjape, A., Bevilacqua, M., Petroni, F., & Liang, P. (2024). Lost in the middle: How language models use long contexts. Transactions of the Association for Computational Linguistics, 12, 157–173.",
        url: "https://doi.org/10.1162/tacl_a_00638"
      },
      {
        cite: "Lu et al., 2022",
        apa: "Lu, Y., Bartolo, M., Moore, A., Riedel, S., & Stenetorp, P. (2022). Fantastically ordered prompts and where to find them: Overcoming few-shot prompt order sensitivity. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Vol. 1, pp. 8086–8098). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2022.acl-long.556"
      },
      {
        cite: "Min et al., 2022",
        apa: "Min, S., Lyu, X., Holtzman, A., Artetxe, M., Lewis, M., Hajishirzi, H., & Zettlemoyer, L. (2022). Rethinking the Role of Demonstrations: What Makes In-Context Learning Work? In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing (pp. 11048–11064). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2022.emnlp-main.759"
      },
      {
        cite: "Newton et al., 2024",
        apa: "Newton, L. E., Predovic, M., & Wong, S. L. (2024). Systematic Review Assessing Quality of the Survey Literature in Surgery. The Journal of Surgical Research, 300, 133–140.",
        url: "https://doi.org/10.1016/j.jss.2024.04.051"
      },
      {
        cite: "Perez et al., 2026",
        apa: "Perez, C. J., Vasquez, M. P., Jr., Giabbanelli, P., & Wu, P. Y. (2026). Simulating Social Attitudes with LLMs: Accuracy, Demographic Effects, and Refusal Behavior in the Sensitive Domain of Suicide Prevention. In Proceedings of the Seventh Workshop on Natural Language Processing and Computational Social Science (pp. 176–189). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2026.nlpcss-1.12"
      },
      {
        cite: "Ribeiro et al., 2020",
        apa: "Ribeiro, M. T., Wu, T., Guestrin, C., & Singh, S. (2020). Beyond Accuracy: Behavioral Testing of NLP Models with CheckList. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics (pp. 4902–4912). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2020.acl-main.442"
      },
      {
        cite: "Sarstedt et al., 2024",
        apa: "Sarstedt, M., Adler, S., Rau, L., & Schmitt, B. (2024). Using large language models to generate silicon samples in consumer and marketing research: Challenges, opportunities, and guidelines. Psychology & Marketing, 41(6), 1254–1270.",
        url: "https://doi.org/10.1002/mar.21982"
      },
      {
        cite: "Willis, 2006",
        apa: "Willis, G. (2006). Cognitive interviewing as a tool for improving the informed consent process. Journal of Empirical Research On Human Research Ethics : JERHRE, 1(1), 9–24.",
        url: "https://doi.org/10.1525/jer.2006.1.1.9"
      },
      {
        cite: "Wilson et al., 2017",
        apa: "Wilson, G., Bryan, J., Cranston, K., Kitzes, J., Nederbragt, L., & Teal, T. K. (2017). Good enough practices in scientific computing. PLOS Computational Biology, 13(6), Article e1005510.",
        url: "https://doi.org/10.1371/journal.pcbi.1005510"
      },
      {
        cite: "Yu et al., 2026",
        apa: "Yu, S.-Z., Suh, J., Chang, S., & Chan, D. M. (2026). Anamnesis: An Open-Source Platform for Large-Scale Backstory-Conditioned Survey Simulation. In Proceedings of the 2026 Conference on Empirical Methods in Natural Language Processing: System Demonstrations (pp. 456–465). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/2026.emnlp-demos.44"
      }
    ],
    dictionarySlugs: [
      "silicon-sampling-synthetic-respondents",
      "cognitive-interviewing-tourangeau",
      "prompt-engineering-research",
      "missing-data",
      "cross-survey-reporting",
      "gamer-checklist",
      "sample-variance",
      "confidence-interval"
    ],
    relatedArticleIds: ["ai-art-08", "ai-art-06", "ai-art-10"],
    actionLabHref: "/thi-nghiem",
    actionLabLabel: {
      vi: "Thiết kế thí nghiệm",
      en: "Experiment design",
      zh: "实验设计"
    }
  },
  {
    id: "ai-art-10",
    slug: "ai-ho-tro-lap-trinh-r-python-stata-va-tai-lap-khoa-hoc",
    category: "ai-quantitative-code",
    paradigm: "quantitative",
    level: "masters",
    readingTimeMin: 20,
    publishedAt: "2026-12-28",
    updatedAt: "2026-12-30",
    title: {
      vi: "Kiểm tra mã R, Python và Stata do AI viết trước khi tin vào kết quả",
      en: "Auditing AI-generated R, Python and Stata before trusting results",
      zh: "如何审查人工智能生成的统计代码"
    },
    keywords: {
      vi: "tái lập, mã nguồn, dữ liệu thiếu, kiểm thử, ước lượng",
      en: "reproducibility, code, missing data, testing, estimation",
      zh: "可复现性, 代码, 缺失数据, 测试, 估计"
    },
    revisionNote: {
      vi: "Đã bỏ cam kết tái lập 100% và tách kiểm thử mã khỏi đánh giá thiết kế nghiên cứu.",
      en: "Removed the 100% reproducibility guarantee and separated code tests from design checks.",
      zh: "撤回百分之百复现承诺，区分代码测试与设计评估。"
    },
    abstractSummary: {
      vi: "Bảng hồi quy có 920 quan sát trong khi tệp khảo sát có 1.000 dòng. Trước khi diễn giải hệ số, hãy truy xem 80 dòng mất ở bước nối bảng, xử lý giá trị thiếu hay chọn mẫu.",
      en: "A regression uses 920 of 1,000 survey rows. Trace the missing 80 to joins, missingness or sample rules before interpreting coefficients.",
      zh: "调查有1000行但回归只用了920行。先追查合并、缺失处理或筛选在哪一步减少了80行。"
    },
    directAnswer: {
      vi: "Hãy tính trước một kết quả nhỏ bằng tay, chạy mã trên dữ liệu thử và kiểm tra số dòng qua từng bước. Sau đó dựng lại bảng kết quả từ đầu trong môi trường sạch. Một quy trình chạy ổn định vẫn có thể ước lượng sai đại lượng nghiên cứu.",
      en: "Calculate a small example by hand, run the code on test data and check row counts at each step. Then rebuild the table in a clean environment. A stable workflow can still estimate the wrong quantity.",
      zh: "先手算小例子，在测试数据上运行代码并逐步核对行数，再在干净环境重建结果表。稳定运行仍可能估错目标。"
    },
    executiveTakeaways: [
      {
        vi: "Tính tay một trường hợp đã biết.",
        en: "Hand-check a known case.",
        zh: "手算已知案例。"
      },
      {
        vi: "Kiểm tra mã định danh khi nối dữ liệu.",
        en: "Audit identifiers across joins.",
        zh: "合并时核查标识符。"
      },
      {
        vi: "Phân biệt tái lập bảng với xác nhận mô hình.",
        en: "Separate table reproduction from model validation.",
        zh: "区分表格复现与模型验证。"
      }
    ],
    comparisonTable: {
      caption: {
        vi: "Bảng 1. Rủi ro và cách kiểm tra",
        en: "Table 1. Risks and checks",
        zh: "表1 风险与核查"
      },
      headers: [
        {
          vi: "Khâu",
          en: "Stage",
          zh: "环节"
        },
        {
          vi: "Rủi ro",
          en: "Risk",
          zh: "风险"
        },
        {
          vi: "Cách kiểm tra",
          en: "Check",
          zh: "核查方法"
        }
      ],
      rows: [
        [
          {
            vi: "Dữ liệu",
            en: "Data",
            zh: "数据"
          },
          {
            vi: "Loại dòng âm thầm",
            en: "Silent exclusions",
            zh: "无提示排除"
          },
          {
            vi: "Đối chiếu mẫu số",
            en: "Reconcile denominators",
            zh: "核对分母"
          }
        ],
        [
          {
            vi: "Mã",
            en: "Code",
            zh: "代码"
          },
          {
            vi: "Điền sai giá trị thiếu",
            en: "Wrong imputation",
            zh: "错误填补"
          },
          {
            vi: "Chạy ca có đáp án",
            en: "Run known-answer tests",
            zh: "运行已知答案测试"
          }
        ],
        [
          {
            vi: "Thiết kế",
            en: "Design",
            zh: "设计"
          },
          {
            vi: "Hiệu ứng khác biệt",
            en: "Heterogeneous effects",
            zh: "效应异质性"
          },
          {
            vi: "Đọc lại giả định nhận dạng",
            en: "Revisit identifying assumptions",
            zh: "复核识别假设"
          }
        ]
      ]
    },
    sections: [
      {
        id: "evidence",
        heading: {
          vi: "Ba lớp kiểm tra một bảng hồi quy",
          en: "Three checks on a regression table",
          zh: "回归表的三层检查"
        },
        leadAnswer: {
          vi: "Tách ba câu hỏi. Mã có chạy đến cuối không? Kết quả có khớp đặc tả đã viết không? Đặc tả đó có trả lời câu hỏi khoa học không? Nhật ký chạy giải đáp phần đầu, còn hai phần sau cần phép thử và lập luận.",
          en: "Separate three questions. Does the code run to completion? Does the result match the written specification? Does that specification answer the scientific question? Execution logs address the first. The other two require tests and substantive reasoning.",
          zh: "分开问三个问题。代码能运行到最后吗？结果符合书面规范吗？该规范能回答研究问题吗？运行日志回答第一个问题，后两个还需要测试与论证。"
        },
        paragraphs: [
          {
            vi: "Hướng dẫn về thực hành tính toán khoa học đề xuất tổ chức dữ liệu và ghi lại các bước xử lý. Có thể vận dụng bằng cách tách thư mục dữ liệu gốc, mã nguồn và kết quả, rồi dùng một lệnh gọi toàn bộ quy trình (Wilson et al., 2017).",
            en: "Scientific computing guidance recommends organized data and documented processing. One implementation separates raw data, scripts and outputs under a single entry point (Wilson et al., 2017).",
            zh: "科学计算指南建议组织数据并记录处理步骤。可分别保存原始数据、脚本和输出，再用一个入口执行。 (Wilson et al., 2017)"
          },
          {
            vi: "Với nghiên cứu sự kiện có thời điểm can thiệp khác nhau, Sun và Abraham chỉ ra hệ số ở một thời điểm có thể lẫn hiệu ứng của thời điểm khác khi tác động không đồng nhất. Chạy lại cùng mã không giải quyết vấn đề nhận dạng này (Sun & Abraham, 2021).",
            en: "In staggered event studies, heterogeneous effects can contaminate a lead or lag with effects from other periods. Rerunning the same specification cannot resolve identification (Sun & Abraham, 2021).",
            zh: "分期干预的事件研究中，异质效应可能使某期系数混入其他时期的影响。重跑无法解决识别问题。 (Sun & Abraham, 2021)"
          }
        ]
      },
      {
        id: "example",
        heading: {
          vi: "Ví dụ mô phỏng",
          en: "Worked example with simulated data",
          zh: "模拟案例"
        },
        leadAnswer: {
          vi: "Ba giá trị là 10, thiếu và 20. Trung bình trên hai dòng quan sát được bằng 15. Mã tự đổi ô thiếu thành 0 cho trung bình 10. Cả hai đều chạy được. Muốn chọn cách tính, phải biết ô trống đại diện cho không phát sinh hay chưa được ghi nhận.",
          en: "For 10, missing and 20, the observed mean is 15. Replacing missing with zero gives 10. Both run. Decide whether a blank means no event or no measurement.",
          zh: "数据为10、缺失、20，观测均值15，缺失填零后为10。需分清空白表示未发生还是未记录。"
        },
        paragraphs: [
          {
            vi: "Một phép nối còn có thể giữ nguyên tổng số dòng mà vẫn làm sai mẫu. Nếu mất một mã A và nhân đôi mã B, tổng số không đổi. Hãy so tập mã trước và sau cùng số lần xuất hiện của từng mã. Với dữ liệu bảng, dùng cặp mã cá nhân và thời điểm.",
            en: "A join can distort the sample without changing the total row count. Losing one occurrence of A and duplicating B leaves the total unchanged. Compare the sets of identifiers before and after the join and the frequency of each one. For panel data use a person–time key.",
            zh: "连接操作可能在总行数不变的情况下改变样本。若丢失一条 A 又重复一条 B，总数不变。应比较连接前后的编号集合及各编号的出现次数。面板数据应使用个人编号与时间点组成的联合键。"
          }
        ]
      },
      {
        id: "application",
        heading: {
          vi: "Cách áp dụng và giới hạn",
          en: "Application and limits",
          zh: "应用与局限"
        },
        leadAnswer: {
          vi: "Với biến x, thử mean(x, na.rm = TRUE) trong R, df[\"x\"].mean(skipna=True) trong pandas hoặc summarize x, meanonly rồi xem r(N) và r(mean) trong Stata. Trên bộ thử, yêu cầu đồng thời n = 2 và trung bình = 15. Thêm một ca toàn giá trị thiếu để thử cảnh báo.",
          en: "For x, try mean(x, na.rm = TRUE) in R, df[\"x\"].mean(skipna=True) in pandas, or summarize x, meanonly and inspect r(N) and r(mean) in Stata. Require n = 2 and mean = 15. Add an all-missing warning test.",
          zh: "在R中用 mean(x, na.rm = TRUE)，在 pandas 用 df[\"x\"].mean(skipna=True)，或在 Stata 用 summarize x, meanonly 后检查 r(N) 和 r(mean)。要求有效数2、均值15，再测试全缺失情况。"
        },
        paragraphs: [
          {
            vi: "Lưu phiên bản phần mềm, thư viện, hạt giống nếu có ngẫu nhiên và quy tắc làm tròn. Chia sẻ dữ liệu mô phỏng kèm hướng dẫn truy cập hợp lệ nếu dữ liệu gốc bị hạn chế.",
            en: "Record software, dependencies, random seeds when relevant and rounding rules. For restricted inputs share a mock dataset and lawful access instructions.",
            zh: "记录软件、依赖、随机种子和舍入规则。原始数据受限时提供模拟数据及合规访问说明。"
          }
        ]
      },
      {
        id: "reporting",
        heading: {
          vi: "Lưu bản mã thực sự đã tạo ra bảng",
          en: "Archiving the code behind a table",
          zh: "归档生成表格的实际代码"
        },
        leadAnswer: {
          vi: "Ghi lại chính xác phiên bản chương trình bên ngoài và mô tả những phần do AI tạo hoặc sửa. Khi có thể, giữ cả bản đề xuất và bản đã chạy để thấy nhà nghiên cứu can thiệp ở đâu (EQUATOR Network, n.d.; Sandve et al., 2013).",
          en: "Record exact external program versions and describe AI-generated or edited components. Where feasible preserve proposed and executed code so interventions are visible (EQUATOR Network, n.d.; Sandve et al., 2013).",
          zh: "记录外部程序版本并说明工具生成或修改的部分。尽量同时保存建议稿和执行稿以显示人工干预。 (EQUATOR Network, n.d.; Sandve et al., 2013)"
        },
        paragraphs: [
          {
            vi: "Chọn một ô trong bảng cuối, ghi tên tập lệnh sinh ô đó, phiên bản dữ liệu, cột nguồn và quy tắc chọn mẫu. Nhờ đồng nghiệp chạy từ thư mục mới chỉ với tài liệu kèm theo. Nếu họ phải xin thêm một tệp trung gian, gói tái lập đang thiếu một bước hoặc thiếu mô tả quyền truy cập.",
            en: "Trace one final cell to its script, dataset version, input columns and sample rule. Ask a colleague to start in a new folder. A missing intermediate file signals an undocumented step or access condition.",
            zh: "追踪一个单元格的脚本、数据版本、列和筛选规则。请同事在新目录重做，若缺中间文件，应补步骤或访问说明。"
          }
        ]
      },
      {
        id: "conclusion",
        heading: {
          vi: "Kết luận",
          en: "Conclusion",
          zh: "结论"
        },
        leadAnswer: {
          vi: "Một gói tái lập hữu ích cho phép đồng nghiệp xác định bước đầu tiên tạo ra khác biệt. Kèm bảng số dòng và kết quả kỳ vọng thay vì chỉ gửi tệp mã cuối.",
          en: "A useful reproduction package lets colleagues identify the first step where results diverge. Along with the final script, provide a table showing expected row counts and results.",
          zh: "有用的复现材料能让同事定位首次产生差异的步骤。除最终脚本外，还应附上列出预期行数和结果的表格。"
        },
        paragraphs: []
      }
    ],
    samplePrompt: {
      title: {
        vi: "Bài tập với prompt mẫu",
        en: "Practice prompt",
        zh: "提示词练习"
      },
      modelParams: {
        vi: "Ghi công cụ, phiên bản, ngày chạy và thiết lập thực tế. Chỉ dùng dữ liệu được phép.",
        en: "Record tool, version, date and actual settings. Use authorized inputs only.",
        zh: "记录工具、版本、日期和实际设置，仅用获准数据。"
      },
      promptText: {
        vi: "Đối chiếu [mã] với [đặc tả]. Chỉ ra bước đổi mẫu số, đề xuất ca kiểm thử nhỏ và kết quả kỳ vọng. Phân biệt dự đoán với kết quả đã chạy.",
        en: "Compare [code] to [specification]. Identify denominator changes and propose small tests with expected results. Distinguish predictions from executed results.",
        zh: "对照代码与设定，指出分母变化，设计小测试并列预期结果，区分预测与实测。"
      },
      hitlCheck: {
        vi: "Đối chiếu từng kết quả với dữ liệu đầu vào. Ghi lại lỗi và quyết định sửa của người phụ trách.",
        en: "Check each result against the inputs. Record errors and the responsible person’s corrections.",
        zh: "逐项核对输入，记录错误和负责人作出的修正。"
      }
    },
    checklist: [
      {
        vi: "Đối chiếu mẫu số",
        en: "Reconcile denominators",
        zh: "核对分母"
      },
      {
        vi: "Chạy ca có đáp án",
        en: "Run known-answer tests",
        zh: "运行已知答案测试"
      },
      {
        vi: "Đọc lại giả định nhận dạng",
        en: "Revisit identifying assumptions",
        zh: "复核识别假设"
      }
    ],
    faq: [
      {
        q: {
          vi: "Đặt seed là đủ?",
          en: "Is a seed enough?",
          zh: "固定种子够吗？"
        },
        a: {
          vi: "Còn cần môi trường và phiên bản dữ liệu.",
          en: "Record environment and data versions too.",
          zh: "还需环境和数据版本。"
        }
      },
      {
        q: {
          vi: "Khi nối bảng?",
          en: "After joins?",
          zh: "合并后查什么？"
        },
        a: {
          vi: "Kiểm tra khóa trùng và số dòng tăng.",
          en: "Check duplicate keys and row inflation.",
          zh: "检查重复键和行数膨胀。"
        }
      },
      {
        q: {
          vi: "Khác chữ số cuối?",
          en: "Last digit differs?",
          zh: "末位不同？"
        },
        a: {
          vi: "Đặt sai số cho phép theo mục tiêu phân tích.",
          en: "Define tolerance for the analytic purpose.",
          zh: "按分析目标设容差。"
        }
      }
    ],
    keyReferences: [
      {
        cite: "Aczel et al., 2021",
        apa: "Aczel, B., Szaszi, B., Nilsonne, G., van den Akker, O. R., Albers, C. J., van Assen, M. A., Bastiaansen, J. A., Benjamin, D., Boehm, U., Botvinik-Nezer, R., Bringmann, L. F., Busch, N. A., Caruyer, E., Cataldo, A. M., Cowan, N., Delios, A., van Dongen, N. N., Donkin, C., van Doorn, J. B., . . . Wagenmakers, E. J. (2021). Consensus-based guidance for conducting and reporting multi-analyst studies. ELife, 10, e72185.",
        url: "https://doi.org/10.7554/elife.72185"
      },
      {
        cite: "Chatterjee et al., 2024",
        apa: "Chatterjee, A., Renduchintala, H. S. V. N. S. K., Bhatia, S., & Chakraborty, T. (2024). POSIX: A Prompt Sensitivity Index For Large Language Models. In Findings of the Association for Computational Linguistics: EMNLP 2024 (pp. 14550–14565). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2024.findings-emnlp.852"
      },
      {
        cite: "Crossref, n.d.",
        apa: "Crossref. (n.d.). Crossmark: Registering updates. Retrieved December 30, 2026, from",
        url: "https://support.crossref.org/hc/en-us/articles/115000501246-Crossmark-registering-updates"
      },
      {
        cite: "EQUATOR Network, n.d.",
        apa: "EQUATOR Network. (n.d.). GAMER checklist. Retrieved December 30, 2026, from",
        url: "https://equator-network.org/reporting-guidelines/gamer/gamer-checklist.html"
      },
      {
        cite: "Heymans & Twisk, 2022",
        apa: "Heymans, M. W., & Twisk, J. W. R. (2022). Handling missing data in clinical research. Journal of Clinical Epidemiology, 151, 185–188.",
        url: "https://doi.org/10.1016/j.jclinepi.2022.08.016"
      },
      {
        cite: "Hopewell et al., 2025",
        apa: "Hopewell, S., Chan, A. W., Collins, G. S., Hróbjartsson, A., Moher, D., Schulz, K. F., Tunn, R., Aggarwal, R., Berkwits, M., Berlin, J. A., Bhandari, N., Butcher, N. J., Campbell, M. K., Chidebe, R. C. W., Elbourne, D., Farmer, A., Fergusson, D. A., Golub, R. M., Goodman, S. N., . . . Boutron, I. (2025). CONSORT 2025 statement: Updated guideline for reporting randomised trials. PLoS Medicine, 22(4), e1004587.",
        url: "https://doi.org/10.1371/journal.pmed.1004587"
      },
      {
        cite: "International Committee of Medical Journal Editors, n.d.-a",
        apa: "International Committee of Medical Journal Editors. (n.d.-a). Corrections and version control. Retrieved December 30, 2026, from",
        url: "https://www.icmje.org/recommendations/browse/publishing-and-editorial-issues/corrections-and-version-control.html"
      },
      {
        cite: "International Committee of Medical Journal Editors, n.d.-b",
        apa: "International Committee of Medical Journal Editors. (n.d.-b). Defining the role of authors and contributors. Retrieved December 30, 2026, from",
        url: "https://www.icmje.org/recommendations/browse/roles-and-responsibilities/defining-the-role-of-authors-and-contributors.html"
      },
      {
        cite: "Lu et al., 2022",
        apa: "Lu, Y., Bartolo, M., Moore, A., Riedel, S., & Stenetorp, P. (2022). Fantastically ordered prompts and where to find them: Overcoming few-shot prompt order sensitivity. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Vol. 1, pp. 8086–8098). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2022.acl-long.556"
      },
      {
        cite: "Lubowitz et al., 2021",
        apa: "Lubowitz, J. H., Brand, J. C., & Rossi, M. J. (2021). What Happens to a Published Article if a Cited Article Is Corrected? Arthroscopy : the Journal of Arthroscopic & Related Surgery : Official Publication of The Arthroscopy Association of North America and The International Arthroscopy Association, 37(2), 425–426.",
        url: "https://doi.org/10.1016/j.arthro.2020.12.196"
      },
      {
        cite: "National Institutes of Health, n.d.",
        apa: "National Institutes of Health. (n.d.). Designating scientific data for controlled access. Retrieved December 30, 2026, from",
        url: "https://grants.nih.gov/policy-and-compliance/policy-topics/sharing-policies/dms/privacy/designating-scientific-data-controlled-access"
      },
      {
        cite: "NISO, n.d.",
        apa: "NISO. (n.d.). CRediT: Contributor Role Taxonomy. Retrieved December 30, 2026, from",
        url: "https://credit.niso.org/"
      },
      {
        cite: "Ribeiro et al., 2020",
        apa: "Ribeiro, M. T., Wu, T., Guestrin, C., & Singh, S. (2020). Beyond Accuracy: Behavioral Testing of NLP Models with CheckList. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics (pp. 4902–4912). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2020.acl-main.442"
      },
      {
        cite: "Samuel & Mietchen, 2024",
        apa: "Samuel, S., & Mietchen, D. (2024). Computational reproducibility of Jupyter notebooks from biomedical publications. GigaScience, 13, giad113.",
        url: "https://doi.org/10.1093/gigascience/giad113"
      },
      {
        cite: "Sandve et al., 2013",
        apa: "Sandve, G. K., Nekrutenko, A., Taylor, J., & Hovig, E. (2013). Ten simple rules for reproducible computational research. PLOS Computational Biology, 9(10), Article e1003285.",
        url: "https://doi.org/10.1371/journal.pcbi.1003285"
      },
      {
        cite: "Sun & Abraham, 2021",
        apa: "Sun, L., & Abraham, S. (2021). Estimating dynamic treatment effects in event studies with heterogeneous treatment effects. Journal of Econometrics, 225(2), 175–199.",
        url: "https://doi.org/10.1016/j.jeconom.2020.09.006"
      },
      {
        cite: "UK Data Service, n.d.",
        apa: "UK Data Service. (n.d.). What is the Five Safes framework? Retrieved December 30, 2026, from",
        url: "https://ukdataservice.ac.uk/help/secure-lab/what-is-the-five-safes-framework/"
      },
      {
        cite: "Vandenbroucke et al., 2014",
        apa: "Vandenbroucke, J. P., von Elm, E., Altman, D. G., Gøtzsche, P. C., Mulrow, C. D., Pocock, S. J., Poole, C., Schlesselman, J. J., Egger, M., & STROBE Initiative (2014). Strengthening the Reporting of Observational Studies in Epidemiology (STROBE): explanation and elaboration. International Journal of Surgery (London, England), 12(12), 1500–1524.",
        url: "https://doi.org/10.1016/j.ijsu.2014.07.014"
      },
      {
        cite: "Wilson et al., 2017",
        apa: "Wilson, G., Bryan, J., Cranston, K., Kitzes, J., Nederbragt, L., & Teal, T. K. (2017). Good enough practices in scientific computing. PLOS Computational Biology, 13(6), Article e1005510.",
        url: "https://doi.org/10.1371/journal.pcbi.1005510"
      },
      {
        cite: "Winberg et al., 2026",
        apa: "Winberg, D., Tsai, E., Tang, T., Xuan, D., Marchi, N., & Shi, L. (2026). Can AI write your code? A case study of chatgpt's statistical coding capabilities for quantitative research. Health Economics Review, 16(1), 17.",
        url: "https://doi.org/10.1186/s13561-025-00714-8"
      },
      {
        cite: "Zeng et al., 2025",
        apa: "Zeng, Q., Jin, C., Wang, X., Zheng, Y., & Li, Q. (2025). AIRepr: An Analyst-Inspector Framework for Evaluating Reproducibility of LLMs in Data Science. In Findings of the Association for Computational Linguistics: EMNLP 2025 (pp. 10170–10201). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2025.findings-emnlp.539"
      },
      {
        cite: "Zenodo, n.d.",
        apa: "Zenodo. (n.d.). What is DOI versioning? Retrieved December 30, 2026, from",
        url: "https://support.zenodo.org/help/en-gb/1/97"
      }
    ],
    dictionarySlugs: [
      "missing-data",
      "strobe-statement",
      "cluster-robust-standard-errors",
      "airepr",
      "crossmark",
      "consort-2025-statement",
      "confidence-interval",
      "two-way-fixed-effects",
      "control-variable",
      "reproducible-research-workflow"
    ],
    relatedArticleIds: ["ai-art-09", "ai-art-11", "ai-art-04"],
    actionLabHref: "/phuong-phap-nghien-cuu/kiem-toan-csv",
    actionLabLabel: {
      vi: "Kiểm tra dữ liệu CSV",
      en: "CSV audit",
      zh: "检查数据"
    }
  },
  {
    id: "ai-art-11",
    slug: "dung-ai-mo-phong-phan-bien-reviewer-2-va-soan-rebuttal",
    category: "ai-publishing-review",
    paradigm: "publishing",
    level: "q1-scholar",
    readingTimeMin: 20,
    publishedAt: "2026-12-29",
    updatedAt: "2026-12-30",
    title: {
      vi: "Dùng AI phản biện thử và viết thư giải trình có thể kiểm chứng",
      en: "Using AI for mock review and a verifiable response letter",
      zh: "用人工智能模拟审稿并撰写可核对的回复"
    },
    keywords: {
      vi: "phản biện, thư giải trình, bản thảo, bảo mật, sửa bài",
      en: "peer review, response letter, manuscript, confidentiality, revision",
      zh: "同行评审, 回复信, 稿件, 保密, 修订"
    },
    revisionNote: {
      vi: "Đã tách độ trùng ý kiến khỏi chất lượng phản biện và bổ sung điều kiện bảo mật.",
      en: "Separated overlap from review quality and added confidentiality checks.",
      zh: "区分意见重合度与审稿质量，补充保密检查。"
    },
    abstractSummary: {
      vi: "Phản biện yêu cầu giải thích vì sao 12 quan sát bị loại. AI viết ngay “chúng tôi đã thực hiện kiểm tra độ bền”. Câu lịch sự này tạo ra một cam kết sai nếu nhóm chưa chạy lại phân tích.",
      en: "A reviewer asks why 12 observations were excluded. AI replies that robustness checks were performed. That courteous sentence is false if the analysis never ran.",
      zh: "审稿人询问为何排除12条记录。模型回复已做稳健性检验。若尚未执行，礼貌措辞仍是错误陈述。"
    },
    directAnswer: {
      vi: "Hãy dùng bản thảo mà bạn có quyền xử lý để thử tìm lỗ hổng lập luận. Với mỗi góp ý, đối chiếu văn bản gốc, quyết định sửa hay giải thích và ghi vị trí thay đổi. Trong thư giải trình, chỉ xác nhận những việc đã hoàn thành.",
      en: "Use only material you are authorized to process. Check each criticism against the text, decide whether to revise or explain, and locate the change. Claim only completed work in the response letter.",
      zh: "仅使用获准处理的材料。逐条核对意见，决定修改还是解释，标出位置。回复信只能确认已完成的工作。"
    },
    executiveTakeaways: [
      {
        vi: "Góp ý mô phỏng cần kiểm chứng.",
        en: "Verify simulated criticism.",
        zh: "核实模拟意见。"
      },
      {
        vi: "Mỗi thay đổi cần một vị trí cụ thể.",
        en: "Locate each revision precisely.",
        zh: "标明每处修改。"
      },
      {
        vi: "Giữ kín nhận xét chưa được phép chia sẻ.",
        en: "Protect confidential reviews.",
        zh: "保护保密评语。"
      }
    ],
    comparisonTable: {
      caption: {
        vi: "Bảng 1. Rủi ro và cách kiểm tra",
        en: "Table 1. Risks and checks",
        zh: "表1 风险与核查"
      },
      headers: [
        {
          vi: "Khâu",
          en: "Stage",
          zh: "环节"
        },
        {
          vi: "Rủi ro",
          en: "Risk",
          zh: "风险"
        },
        {
          vi: "Cách kiểm tra",
          en: "Check",
          zh: "核查方法"
        }
      ],
      rows: [
        [
          {
            vi: "Yêu cầu",
            en: "Request",
            zh: "要求"
          },
          {
            vi: "Bỏ sót câu hỏi phụ",
            en: "Missed subquestion",
            zh: "遗漏子问题"
          },
          {
            vi: "Tách ý và gán mã",
            en: "Split and assign IDs",
            zh: "拆分并编号"
          }
        ],
        [
          {
            vi: "Thay đổi",
            en: "Revision",
            zh: "修订"
          },
          {
            vi: "Trang đã đổi số",
            en: "Shifted pagination",
            zh: "页码变化"
          },
          {
            vi: "Kiểm tra bản sạch",
            en: "Inspect the clean copy",
            zh: "核对净稿"
          }
        ],
        [
          {
            vi: "Phản hồi",
            en: "Reply",
            zh: "回复"
          },
          {
            vi: "Khẳng định chưa kiểm tra",
            en: "Unverified claim",
            zh: "未经验证的断言"
          },
          {
            vi: "Đối chiếu từng cam kết",
            en: "Verify every commitment",
            zh: "逐项核实承诺"
          }
        ]
      ]
    },
    sections: [
      {
        id: "evidence",
        heading: {
          vi: "Góp ý thử và yêu cầu sửa thật",
          en: "Mock criticism and actual requests",
          zh: "模拟意见与真实要求"
        },
        leadAnswer: {
          vi: "Tách đọc phản biện thử trước khi nộp khỏi trả lời nhận xét chính thức. Bước đầu tạo giả thuyết về điểm yếu. Bước sau phải bám sát từng yêu cầu thật và các thay đổi trong phiên bản nộp lại.",
          en: "Mock review generates hypotheses about weaknesses. A formal reply must track actual requests and changes in the resubmitted version.",
          zh: "模拟评审提出潜在弱点，正式回复则须对应真实要求和重投稿的具体修改。"
        },
        paragraphs: [
          {
            vi: "Khi so sánh ý kiến GPT-4 và người phản biện, mức trùng trung bình về các điểm được nêu là 30,85% ở nhóm tạp chí Nature và 39,23% ở ICLR. Độ trùng không đo xác suất bài được chấp nhận hay tính đúng của từng nhận xét (Liang et al., 2024).",
            en: "Average overlap between GPT-4 and human review points was 30.85% for Nature journals and 39.23% for ICLR. Overlap measures neither acceptance probability nor correctness (Liang et al., 2024).",
            zh: "模型与人工意见的平均重合度在自然系列期刊为30.85%，在ICLR为39.23%。重合度不能表示录用率或正确性。 (Liang et al., 2024)"
          },
          {
            vi: "Noble khuyến nghị trả lời đủ từng ý và để thư tự giải thích được thay đổi. Một góp ý không phù hợp vẫn đáng được giải đáp. Có thể nêu vì sao đề nghị đổi câu hỏi nghiên cứu rồi đề xuất cách làm rõ phạm vi (Noble, 2017).",
            en: "Noble recommends complete, self-contained replies. Even an unsuitable request merits an explanation of how it changes the question and a clarification of scope (Noble, 2017).",
            zh: "Noble建议逐条且完整地回复。即使建议不适用，也应解释它如何改变研究问题并澄清范围。 (Noble, 2017)"
          }
        ]
      },
      {
        id: "example",
        heading: {
          vi: "Ví dụ mô phỏng",
          en: "Worked example with simulated data",
          zh: "模拟案例"
        },
        leadAnswer: {
          vi: "Giả sử nhật ký cho thấy 12 dòng trùng mã trong 312 dòng và nhóm đã cập nhật trang 6. Có thể trả lời “Chúng tôi đã bổ sung quy tắc giữ bản ghi đầu tiên ở trang 6. Sau khi loại 12 dòng trùng, còn 300 dòng”. Chưa có căn cứ để nói hệ số không đổi.",
          en: "Suppose a log confirms 12 duplicates among 312 rows and page 6 was updated. Report the first-record rule on page 6 and the remaining 300 rows. Unchanged coefficients would require a separate comparison.",
          zh: "若日志确认312行中有12行重复并已修改第6页，可说明保留首条的规则及剩余300行。系数是否不变需另行比较。"
        },
        paragraphs: [
          {
            vi: "Nếu phản biện yêu cầu kết luận nhân quả từ khảo sát cắt ngang, câu trả lời có thể nêu giới hạn về thứ tự thời gian, dẫn vị trí đã sửa từ “tác động” thành “liên hệ” và giải thích vì sao phân tích thêm không thể tự khôi phục mốc thời gian chưa đo.",
            en: "If asked to infer causality from a cross-sectional survey, explain missing temporal order, locate the change from effect to association and state why further analysis cannot recover unmeasured timing.",
            zh: "若要求横断面调查得出因果结论，应解释时间顺序缺失，指出把效应改为关联的位置，并说明追加分析无法补回未测时间。"
          }
        ]
      },
      {
        id: "application",
        heading: {
          vi: "Cách áp dụng và giới hạn",
          en: "Application and limits",
          zh: "应用与局限"
        },
        leadAnswer: {
          vi: "Tách mỗi nhận xét thành một yêu cầu. Gắn mã R2.1, ghi bằng chứng, người phụ trách, trạng thái và trang mới. Trước khi gửi, tìm từng câu “đã bổ sung” trong thư rồi mở đúng vị trí trong bản sạch.",
          en: "Split comments into requests. Assign IDs such as R2.1, evidence, owner, status and revised page. Verify every claim of an addition against the clean manuscript.",
          zh: "拆分要求，分配编号、证据、责任人、状态和新页码。提交前逐一核对净稿中声称新增的内容。"
        },
        paragraphs: [
          {
            vi: "Quyền xử lý bản thảo của nhóm không tự động bao gồm thư phản biện mật. APA có hướng dẫn riêng cho người nhận bản thảo để đánh giá. Khi chưa rõ quyền chia sẻ, giữ tài liệu trong kênh được phép và tự dựng câu hỏi tương tự (American Psychological Association, n.d.).",
            en: "Control over your draft does not extend automatically to confidential reports. APA provides role-specific reviewer guidance. When permissions are unclear, keep materials within approved channels and invent analogous questions (American Psychological Association, n.d.).",
            zh: "自己的稿件权限不自动涵盖保密审稿信。美国心理学会另有审稿要求。权限不明时保留在获准渠道，另拟类似问题。 (American Psychological Association, n.d.)"
          }
        ]
      },
      {
        id: "reporting",
        heading: {
          vi: "Khi bản sửa có thêm nội dung do AI hỗ trợ",
          en: "When AI contributes to the revision",
          zh: "修订时新增人工智能辅助"
        },
        leadAnswer: {
          vi: "Khi nhóm dùng công cụ để viết lại đoạn phương pháp hoặc tạo thêm phân tích, kiểm tra xem khai báo ban đầu còn đúng không. Hướng dẫn ICMJE phân biệt vai trò hỗ trợ viết và vai trò phân tích, còn GAMER gợi ý mô tả cách xác minh (EQUATOR Network, n.d.; International Committee of Medical Journal Editors, n.d.-b).",
          en: "Revisit disclosure when tools revise methods prose or contribute analyses. ICMJE distinguishes writing and analysis. GAMER prompts documentation of verification (EQUATOR Network, n.d.; International Committee of Medical Journal Editors, n.d.-b).",
          zh: "若工具改写方法或参与分析，应复核原声明。医学期刊指南区分写作与分析，GAMER提示记录核查过程。 (EQUATOR Network, n.d.; International Committee of Medical Journal Editors, n.d.-b)"
        },
        paragraphs: [
          {
            vi: "Lập hai cột cho mỗi nhận xét. Cột thứ nhất ghi hành động trong bản thảo. Cột thứ hai ghi hành động với dữ liệu hoặc mã. Sửa diễn đạt ở cột đầu không được biến thành tuyên bố đã chạy thêm mô hình ở cột sau. Kiểm tra lại cả phụ lục và thư gửi tòa soạn.",
            en: "Use separate columns for manuscript changes and data or code changes. A wording edit cannot be reported as a new model run. Check supplements and the cover letter too.",
            zh: "分列稿件修改与数据或代码修改。改写文字不能写成重新估计模型，同时复核附录和投稿信。"
          }
        ]
      },
      {
        id: "conclusion",
        heading: {
          vi: "Kết luận",
          en: "Conclusion",
          zh: "结论"
        },
        leadAnswer: {
          vi: "Đọc lại thư như một danh sách cam kết có địa chỉ kiểm tra. Một bất đồng được giải thích bằng bằng chứng hữu ích hơn lời đồng ý chưa có hành động.",
          en: "Read the letter as a set of verifiable commitments. An evidenced disagreement is more useful than agreement without action.",
          zh: "把回复信视作可核实的承诺。基于证据的异议优于尚未落实的同意。"
        },
        paragraphs: []
      }
    ],
    samplePrompt: {
      title: {
        vi: "Bài tập với prompt mẫu",
        en: "Practice prompt",
        zh: "提示词练习"
      },
      modelParams: {
        vi: "Ghi công cụ, phiên bản, ngày chạy và thiết lập thực tế. Chỉ dùng dữ liệu được phép.",
        en: "Record tool, version, date and actual settings. Use authorized inputs only.",
        zh: "记录工具、版本、日期和实际设置，仅用获准数据。"
      },
      promptText: {
        vi: "Đọc [đoạn được phép]. Nêu một phản ví dụ, câu bị ảnh hưởng và phép kiểm tra cần làm. Không viết rằng nhóm đã thực hiện phép thử.",
        en: "Read [authorized passage]. Give one counterexample, affected sentence and needed check. Do not claim it was run.",
        zh: "阅读获准段落，列一个反例、受影响句子和待做检验，不得声称已经完成。"
      },
      hitlCheck: {
        vi: "Đối chiếu từng kết quả với dữ liệu đầu vào. Ghi lại lỗi và quyết định sửa của người phụ trách.",
        en: "Check each result against the inputs. Record errors and the responsible person’s corrections.",
        zh: "逐项核对输入，记录错误和负责人作出的修正。"
      }
    },
    checklist: [
      {
        vi: "Tách ý và gán mã",
        en: "Split and assign IDs",
        zh: "拆分并编号"
      },
      {
        vi: "Kiểm tra bản sạch",
        en: "Inspect the clean copy",
        zh: "核对净稿"
      },
      {
        vi: "Đối chiếu từng cam kết",
        en: "Verify every commitment",
        zh: "逐项核实承诺"
      }
    ],
    faq: [
      {
        q: {
          vi: "Phản biện hiểu sai?",
          en: "Misreading?",
          zh: "遇到误解？"
        },
        a: {
          vi: "Sửa câu dễ gây nhầm và chỉ rõ vị trí.",
          en: "Clarify the ambiguous sentence and locate it.",
          zh: "修改歧义并标位置。"
        }
      },
      {
        q: {
          vi: "Hai ý kiến trái nhau?",
          en: "Conflicting requests?",
          zh: "意见冲突？"
        },
        a: {
          vi: "Nêu mâu thuẫn và giải thích lựa chọn với biên tập viên.",
          en: "Explain the conflict and choice to the editor.",
          zh: "向编辑说明冲突和选择。"
        }
      },
      {
        q: {
          vi: "Thiếu phân tích?",
          en: "Pending analysis?",
          zh: "分析未完成？"
        },
        a: {
          vi: "Ghi đang chờ cho đến khi có kết quả.",
          en: "Keep it pending until results exist.",
          zh: "有结果前标为待办。"
        }
      }
    ],
    keyReferences: [
      {
        cite: "Aczel et al., 2021",
        apa: "Aczel, B., Szaszi, B., Nilsonne, G., van den Akker, O. R., Albers, C. J., van Assen, M. A., Bastiaansen, J. A., Benjamin, D., Boehm, U., Botvinik-Nezer, R., Bringmann, L. F., Busch, N. A., Caruyer, E., Cataldo, A. M., Cowan, N., Delios, A., van Dongen, N. N., Donkin, C., van Doorn, J. B., . . . Wagenmakers, E. J. (2021). Consensus-based guidance for conducting and reporting multi-analyst studies. ELife, 10, e72185.",
        url: "https://doi.org/10.7554/elife.72185"
      },
      {
        cite: "American Psychological Association, n.d.",
        apa: "American Psychological Association. (n.d.). APA Journals policy on generative AI: Additional guidance. Retrieved December 30, 2026, from",
        url: "https://www.apa.org/pubs/journals/resources/publishing-tips/policy-generative-ai"
      },
      {
        cite: "Biswas et al., 2023",
        apa: "Biswas, S., Dobaria, D., & Cohen, H. L. (2023). ChatGPT and the Future of Journal Reviews: A Feasibility Study. The Yale Journal of Biology and Medicine, 96(3), 415–420.",
        url: "https://doi.org/10.59249/skdh9286"
      },
      {
        cite: "BMJ, n.d.",
        apa: "BMJ. (n.d.). AI use. Retrieved December 30, 2026, from",
        url: "https://authors.bmj.com/policies/ai-use/"
      },
      {
        cite: "Committee on Publication Ethics, 2025",
        apa: "Committee on Publication Ethics. (2025). Retraction guidelines for scholarly articles.",
        url: "https://publicationethics.org/sites/default/files/2025-09/retraction-guidelines-cope.pdf"
      },
      {
        cite: "Elsevier, n.d.",
        apa: "Elsevier. (n.d.). Generative AI policies for journals. Retrieved December 30, 2026, from",
        url: "https://www.elsevier.com/about/policies-and-standards/generative-ai-policies-for-journals"
      },
      {
        cite: "EQUATOR Network, n.d.",
        apa: "EQUATOR Network. (n.d.). GAMER checklist. Retrieved December 30, 2026, from",
        url: "https://equator-network.org/reporting-guidelines/gamer/gamer-checklist.html"
      },
      {
        cite: "Idahl & Ahmadi, 2025",
        apa: "Idahl, M., & Ahmadi, Z. (2025). OpenReviewer: A Specialized Large Language Model for Generating Critical Scientific Paper Reviews. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (System Demonstrations) (pp. 550–562). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2025.naacl-demo.44"
      },
      {
        cite: "International Committee of Medical Journal Editors, n.d.-a",
        apa: "International Committee of Medical Journal Editors. (n.d.-a). Corrections and version control. Retrieved December 30, 2026, from",
        url: "https://www.icmje.org/recommendations/browse/publishing-and-editorial-issues/corrections-and-version-control.html"
      },
      {
        cite: "International Committee of Medical Journal Editors, n.d.-b",
        apa: "International Committee of Medical Journal Editors. (n.d.-b). Defining the role of authors and contributors. Retrieved December 30, 2026, from",
        url: "https://www.icmje.org/recommendations/browse/roles-and-responsibilities/defining-the-role-of-authors-and-contributors.html"
      },
      {
        cite: "International Committee of Medical Journal Editors, n.d.-c",
        apa: "International Committee of Medical Journal Editors. (n.d.-c). Protection of research participants. Retrieved December 30, 2026, from",
        url: "https://icmje.org/recommendations/browse/roles-and-responsibilities/protection-of-research-participants.html"
      },
      {
        cite: "Liang et al., 2024",
        apa: "Liang, W., Zhang, Y., Cao, H., Wang, B., Ding, D. Y., Yang, X., Vodrahalli, K., He, S., Smith, D. S., Yin, Y., McFarland, D. A., & Zou, J. (2024). Can large language models provide useful feedback on research papers? A large-scale empirical analysis. NEJM AI, 1(8), AIoa2400196.",
        url: "https://doi.org/10.1056/AIoa2400196"
      },
      {
        cite: "McNutt et al., 1990",
        apa: "McNutt, R. A., Evans, A. T., Fletcher, R. H., & Fletcher, S. W. (1990). The effects of blinding on the quality of peer review. A randomized trial. JAMA, 263(10), 1371–1376.",
        url: "https://doi.org/10.1001/jama.1990.03440100079012"
      },
      {
        cite: "Min et al., 2023",
        apa: "Min, S., Krishna, K., Lyu, X., Lewis, M., Yih, W.-t., Koh, P., Iyyer, M., Zettlemoyer, L., & Hajishirzi, H. (2023). FActScore: Fine-grained Atomic Evaluation of Factual Precision in Long Form Text Generation. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing (pp. 12076–12100). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2023.emnlp-main.741"
      },
      {
        cite: "National Institutes of Health, 2023",
        apa: "National Institutes of Health. (2023). The use of generative artificial intelligence technologies is prohibited for the NIH peer review process (NOT-OD-23-149).",
        url: "https://grants.nih.gov/grants/guide/notice-files/NOT-OD-23-149.html"
      },
      {
        cite: "Nature Portfolio, n.d.",
        apa: "Nature Portfolio. (n.d.). Artificial intelligence (AI). Retrieved December 30, 2026, from",
        url: "https://www.nature.com/nature-portfolio/editorial-policies/ai"
      },
      {
        cite: "NISO, n.d.",
        apa: "NISO. (n.d.). CRediT: Contributor Role Taxonomy. Retrieved December 30, 2026, from",
        url: "https://credit.niso.org/"
      },
      {
        cite: "Noble, 2017",
        apa: "Noble, W. S. (2017). Ten simple rules for writing a response to reviewers. PLOS Computational Biology, 13(10), Article e1005730.",
        url: "https://doi.org/10.1371/journal.pcbi.1005730"
      },
      {
        cite: "Office of Research Integrity, n.d.",
        apa: "Office of Research Integrity. (n.d.). Authorship. Retrieved December 30, 2026, from",
        url: "https://ori.hhs.gov/content/Chapter-9-Authorship-and-Publication-Authorship"
      },
      {
        cite: "Rashkin et al., 2023",
        apa: "Rashkin, H., Nikolaev, V., Lamm, M., Aroyo, L., Collins, M., Das, D., Petrov, S., Tomar, G. S., Turc, I., & Reitter, D. (2023). Measuring Attribution in Natural Language Generation Models. Computational Linguistics, 49(4), 777–840.",
        url: "https://doi.org/10.1162/coli_a_00486"
      },
      {
        cite: "Sandve et al., 2013",
        apa: "Sandve, G. K., Nekrutenko, A., Taylor, J., & Hovig, E. (2013). Ten simple rules for reproducible computational research. PLOS Computational Biology, 9(10), Article e1003285.",
        url: "https://doi.org/10.1371/journal.pcbi.1003285"
      },
      {
        cite: "Springer Nature, n.d.",
        apa: "Springer Nature. (n.d.). AI guidance for researchers, editors, reviewers. Retrieved December 30, 2026, from",
        url: "https://group.springernature.com/gp/group/ai/ai-guidance-for-researchers-editors-reviewers"
      },
      {
        cite: "Wiley, n.d.",
        apa: "Wiley. (n.d.). Best practice guidelines on publishing ethics. Retrieved December 30, 2026, from",
        url: "https://authors.wiley.com/ethics-guidelines/index.html"
      },
      {
        cite: "Wilson et al., 2017",
        apa: "Wilson, G., Bryan, J., Cranston, K., Kitzes, J., Nederbragt, L., & Teal, T. K. (2017). Good enough practices in scientific computing. PLOS Computational Biology, 13(6), Article e1005510.",
        url: "https://doi.org/10.1371/journal.pcbi.1005510"
      },
      {
        cite: "Zenodo, n.d.",
        apa: "Zenodo. (n.d.). What is DOI versioning? Retrieved December 30, 2026, from",
        url: "https://support.zenodo.org/help/en-gb/1/97"
      }
    ],
    dictionarySlugs: [
      "rebuttal-response-to-reviewers",
      "openreviewer",
      "control-variable",
      "authorship-contributorship-matrix-credit",
      "cope-flowcharts-committee-on-publication-ethics",
      "gamer-checklist",
      "confounder"
    ],
    relatedArticleIds: ["ai-art-01", "ai-art-03", "ai-art-10"],
    actionLabHref: "/phuong-phap-nghien-cuu/soan-phuong-phap",
    actionLabLabel: {
      vi: "Soạn phần phương pháp",
      en: "Methods writing",
      zh: "方法写作"
    }
  },
  {
    id: "ai-art-12",
    slug: "phat-hien-van-ban-ai-va-sai-so-duong-tinh-gia-o-tac-gia-esl",
    category: "ai-publishing-review",
    paradigm: "publishing",
    level: "undergrad",
    readingTimeMin: 20,
    publishedAt: "2026-12-29",
    updatedAt: "2026-12-30",
    title: {
      vi: "Khi bộ dò AI gắn cờ một bài viết tiếng Anh, cần kiểm tra điều gì?",
      en: "What to check when an AI detector flags an English paper",
      zh: "英文论文被人工智能检测器标记后如何核查"
    },
    keywords: {
      vi: "dương tính giả, bộ dò AI, tỷ lệ nền, tiếng Anh, công bằng",
      en: "false positives, AI detection, base rates, English, fairness",
      zh: "假阳性, 人工智能检测, 基础率, 英语, 公平性"
    },
    revisionNote: {
      vi: "Đã phân biệt hai mẫu số của sai số và giới hạn kết luận theo bộ dữ liệu đánh giá.",
      en: "Distinguished the two error denominators and limited conclusions to evaluated datasets.",
      zh: "区分两种误差的分母，限定证据适用范围。"
    },
    abstractSummary: {
      vi: "Báo cáo hiển thị 70%. Con số này có thể mô tả tỷ lệ văn bản thuộc diện được đánh giá mà công cụ đánh dấu. Không thể tự đổi nó thành “70% khả năng tác giả gian lận” khi chưa biết định nghĩa và cách hiệu chuẩn.",
      en: "A displayed 70% might describe the share of eligible text flagged. It cannot be read as a 70% probability of misconduct without knowing the definition and calibration.",
      zh: "界面上的70%可能表示被标记文本占比。未了解定义与校准前，不能解读为作者有70%的概率违规。"
    },
    directAnswer: {
      vi: "Một cảnh báo cần được xem xét cùng quy định của đơn vị, bản nháp và lịch sử viết. Trước khi suy luận về tác giả, hãy tìm hiểu công cụ đo gì, được thử trên nhóm nào và có thể báo sai bao nhiêu trường hợp trong bối cảnh tương tự.",
      en: "Review a flag alongside institutional rules, drafts and writing history. Before drawing conclusions about authorship, check what the tool measures, which groups it was tested on and how often it errs in comparable settings.",
      zh: "结合机构规定、草稿及写作记录审查标记。判断作者身份前应查明工具测量对象、验证人群和相似场景中的误差。"
    },
    executiveTakeaways: [
      {
        vi: "Đọc định nghĩa trước khi giải thích điểm.",
        en: "Define the score first.",
        zh: "先明确分数定义。"
      },
      {
        vi: "Phân biệt tỷ lệ báo nhầm với tỷ lệ sai trong nhóm cảnh báo.",
        en: "Distinguish false-positive rate from false discovery proportion.",
        zh: "区分假阳性率与标记中误报比例。"
      },
      {
        vi: "Cho người viết cơ hội giải thích bằng chứng.",
        en: "Give writers a chance to explain.",
        zh: "给予作者解释机会。"
      }
    ],
    comparisonTable: {
      caption: {
        vi: "Bảng 1. Rủi ro và cách kiểm tra",
        en: "Table 1. Risks and checks",
        zh: "表1 风险与核查"
      },
      headers: [
        {
          vi: "Khâu",
          en: "Stage",
          zh: "环节"
        },
        {
          vi: "Rủi ro",
          en: "Risk",
          zh: "风险"
        },
        {
          vi: "Cách kiểm tra",
          en: "Check",
          zh: "核查方法"
        }
      ],
      rows: [
        [
          {
            vi: "Điểm số",
            en: "Score",
            zh: "分数"
          },
          {
            vi: "Nhầm đơn vị đo",
            en: "Wrong scale",
            zh: "尺度误读"
          },
          {
            vi: "Xác định mẫu số",
            en: "Identify denominator",
            zh: "确定分母"
          }
        ],
        [
          {
            vi: "Cảnh báo",
            en: "Flag",
            zh: "标记"
          },
          {
            vi: "Quy kết từ một tín hiệu",
            en: "Single-signal attribution",
            zh: "单一信号归因"
          },
          {
            vi: "Đối chiếu bằng chứng độc lập",
            en: "Seek independent evidence",
            zh: "查独立证据"
          }
        ],
        [
          {
            vi: "Kết luận",
            en: "Decision",
            zh: "结论"
          },
          {
            vi: "Bỏ qua bối cảnh viết",
            en: "Missing context",
            zh: "忽略写作背景"
          },
          {
            vi: "Ghi giới hạn và quyền giải trình",
            en: "Document limits and right to respond",
            zh: "记录局限及申辩机会"
          }
        ]
      ]
    },
    sections: [
      {
        id: "evidence",
        heading: {
          vi: "Hai câu hỏi có mẫu số khác nhau",
          en: "Two questions with different denominators",
          zh: "两个问题的不同分母"
        },
        leadAnswer: {
          vi: "Tỷ lệ dương tính giả lấy số văn bản do người viết bị gắn cờ chia cho tổng số văn bản do người viết. Câu hỏi “trong các bài bị gắn cờ có bao nhiêu bài do người viết” dùng mẫu số khác. Tỷ lệ nền ảnh hưởng mạnh đến câu trả lời thứ hai.",
          en: "The false-positive rate divides flagged human texts by all human texts. The share of human texts among flags uses a different denominator and depends on prevalence.",
          zh: "假阳性率以全部人工文本为分母。被标记文本中人工文本的比例使用另一分母，受基础率影响。"
        },
        paragraphs: [
          {
            vi: "Liang và cộng sự so sánh 91 bài TOEFL và 88 bài của học sinh lớp 8 tại Mỹ trên bảy bộ dò. Nhiều bài TOEFL do người viết bị gắn cờ. Hai nhóm khác cả nhiệm vụ viết và bối cảnh học tập, nên cần thận trọng khi quy toàn bộ chênh lệch cho tiếng mẹ đẻ (Liang et al., 2023).",
            en: "Seven detectors were tested on 91 TOEFL essays and 88 US eighth-grade essays. Many human TOEFL essays were flagged. Task and educational context also differed, limiting attribution to native language alone (Liang et al., 2023).",
            zh: "七个检测器测试了91篇托福作文与88篇美国八年级作文。许多人工托福作文被标记。写作任务和教育背景也不同，不能把差异全归于母语。 (Liang et al., 2023)"
          },
          {
            vi: "Trong một phép đánh giá khác với 12 công cụ công khai và hai hệ thống thương mại, các tác giả cũng ghi nhận lỗi bỏ sót văn bản do AI tạo. Một bộ dò có thể gây cả hai loại lỗi. Không thể gán kết quả năm 2023 cho mọi phiên bản hiện hành (Weber-Wulff et al., 2023).",
            en: "A separate evaluation of 12 public tools and two commercial systems also found missed generated text. Both errors matter. Findings from 2023 cannot characterize every current version (Weber-Wulff et al., 2023).",
            zh: "另一研究测试12个公开工具和两个商业系统，也发现漏检。两种错误都重要，2023年的结果不能代表所有现行版本。 (Weber-Wulff et al., 2023)"
          }
        ]
      },
      {
        id: "example",
        heading: {
          vi: "Ví dụ mô phỏng",
          en: "Worked example with simulated data",
          zh: "模拟案例"
        },
        leadAnswer: {
          vi: "Giả sử 1.000 bài gồm 950 bài người viết và 50 bài máy tạo. Với tỷ lệ báo nhầm 4% và độ nhạy 80%, sẽ có 38 cảnh báo nhầm và 40 cảnh báo đúng. Trong 78 bài bị đánh dấu, 38/78 tức khoảng 49% là bài do người viết.",
          en: "Suppose 950 of 1,000 essays are human and 50 generated. A 4% false-positive rate and 80% sensitivity yield 38 false and 40 true flags. Human essays account for 38/78, about 49% of flags.",
          zh: "假设1000篇中950篇人工、50篇生成。误报率4%、敏感度80%时有38次误报和40次正确标记。78篇中约49%为人工文本。"
        },
        paragraphs: [
          {
            vi: "Giữ nguyên hai tỷ lệ lỗi trên nhưng đổi cơ cấu thành 500 bài mỗi loại. Sẽ có 20 cảnh báo nhầm và 400 cảnh báo đúng. Tỷ lệ bài người viết trong nhóm cảnh báo còn 20/420, khoảng 4,8%. Công cụ không đổi, thành phần tập bài đã đổi.",
            en: "Keep the same rates with 500 essays in each class. There are 20 false and 400 true flags. The human share among flags falls to 20/420, about 4.8%. Only prevalence changed.",
            zh: "维持相同比率，改为两类各500篇。误报20、正确标记400，人工文本在标记中占20/420，约4.8%。变化来自基础率。"
          }
        ]
      },
      {
        id: "application",
        heading: {
          vi: "Cách áp dụng và giới hạn",
          en: "Application and limits",
          zh: "应用与局限"
        },
        leadAnswer: {
          vi: "Lưu báo cáo gốc và định nghĩa điểm. Xác định đoạn bị nghi ngờ, đối chiếu ghi chú đọc tài liệu, các bản sửa và nguồn dẫn. Mời người viết giải thích quá trình lập luận rồi ghi nhận cả bằng chứng thuận lẫn nghịch theo thủ tục của đơn vị.",
          en: "Preserve the original report and score definition. Compare flagged passages with research notes, revisions and citations. Invite an account of the reasoning and record evidence on both sides under local procedures.",
          zh: "保存报告和分数定义，对照阅读笔记、版本和引文，邀请作者说明论证过程，按机构程序记录正反证据。"
        },
        paragraphs: [
          {
            vi: "Ví dụ số học giả định hai nhóm tách biệt. Bản thảo người viết có dùng hỗ trợ ngôn ngữ không nhất thiết thuộc một trong hai nhóm đó. Không tải bài chưa công bố lên dịch vụ khác để thử lại khi chưa được phép.",
            en: "The calculation assumes distinct groups. A human draft with language assistance may fit neither. Avoid unauthorized uploads of unpublished work to other services.",
            zh: "算例假设两类分明，人工起草后使用润色工具的稿件未必符合。未经许可不要向其他服务上传未发表稿件。"
          }
        ]
      },
      {
        id: "reporting",
        heading: {
          vi: "Có thể áp dụng kết quả thử nghiệm ở nơi khác không?",
          en: "Can a detector result travel to another setting?",
          zh: "能否跨场景套用检测结果？"
        },
        leadAnswer: {
          vi: "Nghiên cứu M4 kiểm tra nhiều nguồn sinh văn bản, lĩnh vực và ngôn ngữ. Các bộ dò gặp khó khi chuyển sang lĩnh vực hoặc mô hình chưa gặp. Cần biết bộ thử có tương đồng với bài đang xét về thể loại và ngôn ngữ hay không (Wang et al., 2024).",
          en: "M4 examined multiple generators, domains and languages. Detectors struggled on unseen domains or generators. Check whether genre and language match the evaluated setting (Wang et al., 2024).",
          zh: "M4研究覆盖多个生成器、领域和语言。检测器在陌生领域或模型上泛化困难，应核对体裁与语言是否匹配。 (Wang et al., 2024)"
        },
        paragraphs: [
          {
            vi: "Tách hai câu hỏi trong biên bản. Công cụ có dấu hiệu gì về văn bản? Quy định áp dụng cho phép người viết dùng hỗ trợ nào? Nếu chính sách cho phép kiểm tra ngữ pháp, bằng chứng người viết đã dùng công cụ sửa lỗi chưa chứng minh họ đã giao việc lập luận cho máy (Wiley, n.d.).",
            en: "Record two questions separately. What signal does the tool report about the text? What assistance do the applicable rules permit? If grammar checking is allowed, evidence that the writer used a correction tool does not establish that the machine developed the argument (Wiley, n.d.).",
            zh: "在记录中分开回答两个问题。工具发现了哪些文本特征？适用规则允许作者接受哪些帮助？若政策允许语法检查，有证据表明作者用了纠错工具，也不能证明作者把论证工作交给了机器 (Wiley, n.d.)。"
          }
        ]
      },
      {
        id: "conclusion",
        heading: {
          vi: "Kết luận",
          en: "Conclusion",
          zh: "结论"
        },
        leadAnswer: {
          vi: "Nếu chưa có chứng cứ độc lập về hành vi vi phạm, ghi rõ kết quả chưa xác định. Mục tiêu của việc xem xét là hiểu quá trình tạo văn bản và mức tuân thủ quy định áp dụng.",
          en: "Without independent evidence of a breach, record the finding as unresolved. Assess the writing process against the applicable rules.",
          zh: "没有独立违规证据时应记为未确定，依据适用规则审查写作过程。"
        },
        paragraphs: []
      }
    ],
    samplePrompt: {
      title: {
        vi: "Bài tập với prompt mẫu",
        en: "Practice prompt",
        zh: "提示词练习"
      },
      modelParams: {
        vi: "Ghi công cụ, phiên bản, ngày chạy và thiết lập thực tế. Chỉ dùng dữ liệu được phép.",
        en: "Record tool, version, date and actual settings. Use authorized inputs only.",
        zh: "记录工具、版本、日期和实际设置，仅用获准数据。"
      },
      promptText: {
        vi: "Dựa trên [định nghĩa điểm] và [bảng đếm mô phỏng], tính hai tỷ lệ với mẫu số rõ ràng. Liệt kê dữ kiện còn thiếu. Không suy đoán danh tính.",
        en: "Using [score definition] and [simulated counts], calculate both rates with explicit denominators. List gaps without inferring identity.",
        zh: "根据分数定义和模拟计数计算两种比例，写明分母并列出缺失信息，不推断身份。"
      },
      hitlCheck: {
        vi: "Đối chiếu từng kết quả với dữ liệu đầu vào. Ghi lại lỗi và quyết định sửa của người phụ trách.",
        en: "Check each result against the inputs. Record errors and the responsible person’s corrections.",
        zh: "逐项核对输入，记录错误和负责人作出的修正。"
      }
    },
    checklist: [
      {
        vi: "Xác định mẫu số",
        en: "Identify denominator",
        zh: "确定分母"
      },
      {
        vi: "Đối chiếu bằng chứng độc lập",
        en: "Seek independent evidence",
        zh: "查独立证据"
      },
      {
        vi: "Ghi giới hạn và quyền giải trình",
        en: "Document limits and right to respond",
        zh: "记录局限及申辩机会"
      }
    ],
    faq: [
      {
        q: {
          vi: "Không bị gắn cờ thì sao?",
          en: "No flag?",
          zh: "没有标记？"
        },
        a: {
          vi: "Vẫn có thể có lỗi bỏ sót.",
          en: "False negatives remain possible.",
          zh: "仍可能漏检。"
        }
      },
      {
        q: {
          vi: "Bản nháp có đủ không?",
          en: "Are drafts sufficient?",
          zh: "草稿够吗？"
        },
        a: {
          vi: "Đối chiếu thêm nguồn và lịch sử sửa.",
          en: "Check sources and revisions too.",
          zh: "还应核对来源和修订。"
        }
      },
      {
        q: {
          vi: "Thiếu lịch sử phiên bản?",
          en: "Missing versions?",
          zh: "缺版本记录？"
        },
        a: {
          vi: "Xem ghi chú, dữ liệu và lời giải thích sẵn có.",
          en: "Consider notes, data and explanations.",
          zh: "查看笔记、数据和说明。"
        }
      }
    ],
    keyReferences: [
      {
        cite: "Akobeng, 2007",
        apa: "Akobeng, A. K. (2007). Understanding diagnostic tests 1: sensitivity, specificity and predictive values. Acta Paediatrica (Oslo, Norway : 1992), 96(3), 338–341.",
        url: "https://doi.org/10.1111/j.1651-2227.2006.00180.x"
      },
      {
        cite: "American Psychological Association, n.d.",
        apa: "American Psychological Association. (n.d.). APA Journals policy on generative AI: Additional guidance. Retrieved December 30, 2026, from",
        url: "https://www.apa.org/pubs/journals/resources/publishing-tips/policy-generative-ai"
      },
      {
        cite: "Bossuyt et al., 2015",
        apa: "Bossuyt, P. M., Reitsma, J. B., Bruns, D. E., Gatsonis, C. A., Glasziou, P. P., Irwig, L., Lijmer, J. G., Moher, D., Rennie, D., de Vet, H. C., Kressel, H. Y., Rifai, N., Golub, R. M., Altman, D. G., Hooft, L., Korevaar, D. A., Cohen, J. F., & STARD Group (2015). STARD 2015: An Updated List of Essential Items for Reporting Diagnostic Accuracy Studies. Radiology, 277(3), 826–832.",
        url: "https://doi.org/10.1148/radiol.2015151516"
      },
      {
        cite: "Cohen, 1960",
        apa: "Cohen, J. (1960). A coefficient of agreement for nominal scales. Educational and Psychological Measurement, 20(1), 37–46.",
        url: "https://doi.org/10.1177/001316446002000104"
      },
      {
        cite: "Dugan et al., 2024",
        apa: "Dugan, L., Hwang, A., Trhlík, F., Zhu, A., Ludan, J. M., Xu, H., Ippolito, D., & Callison-Burch, C. (2024). RAID: A Shared Benchmark for Robust Evaluation of Machine-Generated Text Detectors. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers) (pp. 12463–12492). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2024.acl-long.674"
      },
      {
        cite: "EQUATOR Network, n.d.",
        apa: "EQUATOR Network. (n.d.). GAMER checklist. Retrieved December 30, 2026, from",
        url: "https://equator-network.org/reporting-guidelines/gamer/gamer-checklist.html"
      },
      {
        cite: "Feinstein & Cicchetti, 1990",
        apa: "Feinstein, A. R., & Cicchetti, D. V. (1990). High agreement but low kappa: I. The problems of two paradoxes. Journal of Clinical Epidemiology, 43(6), 543–549.",
        url: "https://doi.org/10.1016/0895-4356(90)90158-l"
      },
      {
        cite: "Habibzadeh, 2023",
        apa: "Habibzadeh, F. (2023). GPTZero Performance in Identifying Artificial Intelligence-Generated Medical Texts: A Preliminary Study. Journal of Korean Medical Science, 38(38), e319.",
        url: "https://doi.org/10.3346/jkms.2023.38.e319"
      },
      {
        cite: "Hallgren, 2012",
        apa: "Hallgren, K. A. (2012). Computing Inter-Rater Reliability for Observational Data: An Overview and Tutorial. Tutorials in Quantitative Methods for Psychology, 8(1), 23–34.",
        url: "https://doi.org/10.20982/tqmp.08.1.p023"
      },
      {
        cite: "Information Commissioner’s Office, n.d.-a",
        apa: "Information Commissioner’s Office. (n.d.-a). Principle (c): Data minimisation. Retrieved December 30, 2026, from",
        url: "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-protection-principles/a-guide-to-the-data-protection-principles/data-minimisation/"
      },
      {
        cite: "Information Commissioner’s Office, n.d.-b",
        apa: "Information Commissioner’s Office. (n.d.-b). Principle (e): Storage limitation. Retrieved December 30, 2026, from",
        url: "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-protection-principles/a-guide-to-the-data-protection-principles/storage-limitation/"
      },
      {
        cite: "International Committee of Medical Journal Editors, n.d.-a",
        apa: "International Committee of Medical Journal Editors. (n.d.-a). Defining the role of authors and contributors. Retrieved December 30, 2026, from",
        url: "https://www.icmje.org/recommendations/browse/roles-and-responsibilities/defining-the-role-of-authors-and-contributors.html"
      },
      {
        cite: "International Committee of Medical Journal Editors, n.d.-b",
        apa: "International Committee of Medical Journal Editors. (n.d.-b). Protection of research participants. Retrieved December 30, 2026, from",
        url: "https://icmje.org/recommendations/browse/roles-and-responsibilities/protection-of-research-participants.html"
      },
      {
        cite: "Liang et al., 2023",
        apa: "Liang, W., Yuksekgonul, M., Mao, Y., Wu, E., & Zou, J. (2023). GPT detectors are biased against non-native English writers. Patterns, 4(7), 100779.",
        url: "https://doi.org/10.1016/j.patter.2023.100779"
      },
      {
        cite: "Miao & Holmes, 2023",
        apa: "Miao, F., & Holmes, W. (2023). Guidance for generative AI in education and research. UNESCO.",
        url: "https://unesdoc.unesco.org/ark:/48223/pf0000386693"
      },
      {
        cite: "Mostafazadeh Davani et al., 2022",
        apa: "Mostafazadeh Davani, A., Díaz, M., & Prabhakaran, V. (2022). Dealing with Disagreements: Looking Beyond the Majority Vote in Subjective Annotations. Transactions of the Association for Computational Linguistics, 10, 92–110.",
        url: "https://doi.org/10.1162/tacl_a_00449"
      },
      {
        cite: "NISO, n.d.",
        apa: "NISO. (n.d.). CRediT: Contributor Role Taxonomy. Retrieved December 30, 2026, from",
        url: "https://credit.niso.org/"
      },
      {
        cite: "Plank, 2022",
        apa: "Plank, B. (2022). The “problem” of human label variation: On ground truth in data, modeling and evaluation. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing (pp. 10671–10682). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2022.emnlp-main.731"
      },
      {
        cite: "Rashidi et al., 2023",
        apa: "Rashidi, H. H., Fennell, B. D., Albahra, S., Hu, B., & Gorbett, T. (2023). The ChatGPT conundrum: Human-generated scientific manuscripts misidentified as AI creations by AI text detection tool. Journal of Pathology Informatics, 14, 100342.",
        url: "https://doi.org/10.1016/j.jpi.2023.100342"
      },
      {
        cite: "Rashkin et al., 2023",
        apa: "Rashkin, H., Nikolaev, V., Lamm, M., Aroyo, L., Collins, M., Das, D., Petrov, S., Tomar, G. S., Turc, I., & Reitter, D. (2023). Measuring Attribution in Natural Language Generation Models. Computational Linguistics, 49(4), 777–840.",
        url: "https://doi.org/10.1162/coli_a_00486"
      },
      {
        cite: "UK Data Service, n.d.",
        apa: "UK Data Service. (n.d.). What is the Five Safes framework? Retrieved December 30, 2026, from",
        url: "https://ukdataservice.ac.uk/help/secure-lab/what-is-the-five-safes-framework/"
      },
      {
        cite: "Walters & Wilder, 2023",
        apa: "Walters, W. H., & Wilder, E. I. (2023). Fabrication and errors in the bibliographic citations generated by ChatGPT. Scientific Reports, 13, Article 14045.",
        url: "https://doi.org/10.1038/s41598-023-41032-5"
      },
      {
        cite: "Wang et al., 2024",
        apa: "Wang, Y., Mansurov, J., Ivanov, P., Su, J., Shelmanov, A., Tsvigun, A., Whitehouse, C., Mohammed Afzal, O., Mahmoud, T., Sasaki, T., Arnold, T., Aji, A. F., Habash, N., Gurevych, I., & Nakov, P. (2024). M4: Multi-generator, multi-domain, and multi-lingual black-box machine-generated text detection. In Proceedings of the 18th Conference of the European Chapter of the Association for Computational Linguistics (Vol. 1, pp. 1369–1407). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2024.eacl-long.83"
      },
      {
        cite: "Weber-Wulff et al., 2023",
        apa: "Weber-Wulff, D., Anohina-Naumeca, A., Bjelobaba, S., Foltýnek, T., Guerrero-Dib, J., Popoola, O., Šigut, P., & Waddington, L. (2023). Testing of detection tools for AI-generated text. International Journal for Educational Integrity, 19(1), Article 26.",
        url: "https://doi.org/10.1007/s40979-023-00146-z"
      },
      {
        cite: "Wiley, n.d.",
        apa: "Wiley. (n.d.). Best practice guidelines on publishing ethics. Retrieved December 30, 2026, from",
        url: "https://authors.wiley.com/ethics-guidelines/index.html"
      },
      {
        cite: "Zhang et al., 2024",
        apa: "Zhang, H., Zhang, Y., Yu, Y., Madeka, D., Foster, D., Xing, E., Lakkaraju, H., & Kakade, S. (2024). A Study on the Calibration of In-context Learning. In Proceedings of the 2024 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers) (pp. 6118–6136). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2024.naacl-long.340"
      }
    ],
    dictionarySlugs: [
      "false-positive-rate",
      "ai-text-detection",
      "probability-calibration",
      "m4-text-detection",
      "raid-detection-benchmark",
      "diagnostic-sensitivity",
      "specificity",
      "positive-predictive-value",
      "stard-2015-statement",
      "cohens-kappa-coefficient",
      "confidence-interval",
      "base-rate"
    ],
    relatedArticleIds: ["ai-art-07", "ai-art-01", "ai-art-11"],
    actionLabHref: "/ai-nghien-cuu/cam-nang",
    actionLabLabel: {
      vi: "Cẩm nang AI",
      en: "AI handbook",
      zh: "人工智能指南"
    }
  }
];

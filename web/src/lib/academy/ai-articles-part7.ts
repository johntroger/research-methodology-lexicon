import type { AiResearchArticle } from "./ai-articles-types.ts";

export const AI_ARTICLES_PART_7: AiResearchArticle[] = [
  {
    "id": "ai-art-25",
    "slug": "ai-kiem-chung-khoang-trong-nghien-cuu-finer",
    "category": "ai-literature-rag",
    "paradigm": "synthesis",
    "level": "masters",
    "readingTimeMin": 20,
    "publishedAt": "2026-12-31",
    "updatedAt": "2026-12-31",
    "title": {
      "vi": "AI nói “chưa có nghiên cứu nào”. Khoảng trống đó có thật không?",
      "en": "AI says no studies exist. Is the research gap real?",
      "zh": "AI说无人研究，研究缺口是真的吗？"
    },
    "keywords": {
      "vi": "khoảng trống nghiên cứu, thực tập, FINER, bản đồ tài liệu, tài liệu xám, AI",
      "en": "research gap, internships, FINER, literature map, grey literature, AI",
      "zh": "研究缺口, 实习, FINER, 文献地图, 灰色文献, AI"
    },
    "revisionNote": {
      "vi": "Phiên bản 1.0. Codex hỗ trợ soạn thảo và dịch. Ví dụ tự xây dựng, chưa qua phản biện độc lập.",
      "en": "Version 1.0. Codex assisted drafting and translation. Original worked example, no independent review yet.",
      "zh": "版本1.0。Codex辅助起草与翻译。原创示例，尚未经独立评审。"
    },
    "abstractSummary": {
      "vi": "Kiểm tra nhận định của AI về thực tập và việc làm bằng bảy dự án mô phỏng, một thí nghiệm tuyển dụng và năm tiêu chí FINER.",
      "en": "Test AI’s internship and employment claim with seven simulated projects, a recruitment experiment and FINER.",
      "zh": "用七个模拟项目、招聘实验及FINER五项检验AI的实习就业判断。"
    },
    "directAnswer": {
      "vi": "Giới hạn kết luận theo nguồn, thời gian và kết quả đo. Tìm công trình có thể bác câu của AI, kiểm tra phụ lục rồi nêu chính xác phép so sánh còn thiếu. Một bảng chưa tìm thấy chưa đủ để kết luận chưa ai nghiên cứu.",
      "en": "Bound the claim by sources, timing and outcome. Seek counterexamples, inspect appendices and name the unavailable comparison. A missing table cannot establish that nobody studied the topic.",
      "zh": "按来源、时间与结局限定判断。找反例、查附录并指出缺哪项比较。未见表不足以断言无人研究。"
    },
    "executiveTakeaways": [
      {
        "vi": "Thử truy vấn với bài đã biết.",
        "en": "Test with a known paper.",
        "zh": "用已知论文测试。"
      },
      {
        "vi": "Nối báo cáo trước khi đếm dự án.",
        "en": "Link reports before counting projects.",
        "zh": "先关联报告再数项目。"
      },
      {
        "vi": "Ghi điều kiện rút lại tuyên bố.",
        "en": "State when to withdraw the claim.",
        "zh": "说明撤回条件。"
      }
    ],
    "comparisonTable": {
      "caption": {
        "vi": "Bảng 1. Bảy dự án mô phỏng của ban biên tập theo kết quả chính",
        "en": "Table 1. Seven editorial simulations by primary outcome",
        "zh": "表1. 编辑模拟七项目按主结局分类"
      },
      "headers": [
        {
          "vi": "Kết quả",
          "en": "Outcome",
          "zh": "结局"
        },
        {
          "vi": "Thời điểm",
          "en": "Timing",
          "zh": "时间"
        },
        {
          "vi": "Số dự án",
          "en": "Projects",
          "zh": "项目数"
        }
      ],
      "rows": [
        [
          {
            "vi": "Lời mời phỏng vấn",
            "en": "Interview invitation",
            "zh": "面试邀请"
          },
          {
            "vi": "Nộp đơn",
            "en": "Application",
            "zh": "申请"
          },
          {
            "vi": "Ba",
            "en": "Three",
            "zh": "三项"
          }
        ],
        [
          {
            "vi": "Có việc bất kỳ",
            "en": "Any employment",
            "zh": "任意就业"
          },
          {
            "vi": "Tháng 3 và 6",
            "en": "Months 3 and 6",
            "zh": "第3与6月"
          },
          {
            "vi": "Hai",
            "en": "Two",
            "zh": "两项"
          }
        ],
        [
          {
            "vi": "Đúng ngành",
            "en": "Field match",
            "zh": "专业对口"
          },
          {
            "vi": "Tháng 6 và 12",
            "en": "Months 6 and 12",
            "zh": "第6与12月"
          },
          {
            "vi": "Hai",
            "en": "Two",
            "zh": "两项"
          }
        ]
      ]
    },
    "sections": [
      {
        "id": "study-25-1",
        "heading": {
          "vi": "Từ một câu khẳng định đến một việc phải kiểm tra",
          "en": "Turning a claim into a check",
          "zh": "把断言变成可核查的任务"
        },
        "paragraphs": [
          {
            "vi": "Một học viên đang viết đề cương nghiên cứu (research proposal) về sinh viên đi thực tập trước khi tốt nghiệp. Trợ lý đọc một thư mục gồm các bài do học viên tải lên rồi viết rằng chưa có nghiên cứu nào về ảnh hưởng của thực tập đến việc làm. Câu ấy có thể giúp mở đầu bản thảo rất nhanh. Nó cũng có thể khiến người hướng dẫn dừng đọc ngay khi nhận ra công trình mình vừa giảng tuần trước. Đâu là phần thông tin đáng giữ trong câu trả lời của trợ lý?",
            "en": "A graduate student is writing a research proposal on internships before graduation. After reading an uploaded folder the assistant declares that no study has examined internships and employment. This makes for a quick opening but a supervisor who taught such a paper last week may stop there. What is worth keeping from the assistant’s response?",
            "zh": "研究生正写毕业前实习的研究计划书。助手读过上传文件夹后声称尚无研究考察实习对就业的影响。这样开篇很快，但导师上周刚讲过一项相关研究，可能读到这里就停下。回答中有什么值得保留？"
          },
          {
            "vi": "Phần có thể kiểm tra là kết quả tìm trong một tập xác định tại một thời điểm. Học viên có thể lưu danh sách tệp, ghi tệp nào chỉ có tóm tắt và kiểm tra tài liệu nào không đọc được vì bản quét thiếu lớp văn bản. Nếu một tệp gồm ảnh chụp bảng kết quả, việc công cụ không trích ra con số nào chưa cho biết tác giả có báo cáo kết quả hay không. Hãy mở trang đó trước khi ghi ô trống vào bảng.",
            "en": "What can be checked is a result within a defined collection at a particular time. Save the file list, identify abstract-only documents and scans without a text layer. If results are an image, failure to extract numbers says little about reporting. Open the page before marking an empty cell.",
            "zh": "可核查的是特定时间、特定资料集内的结果。保存文件清单，标明只有摘要或扫描件无文字层的资料。若结果表是图片，提取不到数字不能说明作者未报告。标空白前应打开该页。"
          },
          {
            "vi": "Khoảng trống nghiên cứu (research gap) có thể nằm ngay trong một chủ đề đã có nhiều kết quả. Thông tin hiện có đôi khi thiếu chính xác, chịu sai lệch, chưa nhất quán hoặc trả lời một điều khác với điều người đọc cần biết. Cách phân loại lý do thiếu bằng chứng giúp người viết đề xuất công việc tiếp theo. Nếu các nghiên cứu không thống nhất về định nghĩa việc làm đúng ngành, tăng số người được hỏi mà giữ nguyên câu hỏi mơ hồ sẽ khó giải quyết vấn đề (Robinson et al., 2011).",
            "en": "A research gap may occur in a well-studied field. Evidence can lack precision, be biased, disagree or address the wrong issue. Classifying why it falls short guides further work. Where definitions of field-related employment differ, surveying more people with the same vague wording may do little (Robinson et al., 2011).",
            "zh": "研究缺口也会出现在成果丰富的领域。证据可能不够精确、有偏、相互矛盾或答非所问。按不足原因分类有助决定下一步。若专业对口定义不一，沿用模糊问法增加人数恐难解决问题 (Robinson et al., 2011)。"
          },
          {
            "vi": "Chuyên khảo này tổng hợp có chủ đích tài liệu về cách đặt vấn đề, thiết kế tổng quan, kiểm tra truy vấn và bản đồ bằng chứng. Chúng tôi đối chiếu các nghiên cứu đánh giá công cụ tìm kiếm với một thí nghiệm tuyển dụng để minh họa hai bước kiểm tra khác nhau. Chỉ dùng nhận xét trong phạm vi văn bản tiếp cận được, kể cả khi chỉ có tóm tắt. Bộ hồ sơ sinh viên và số lượng tài liệu trong bài tập là mô phỏng. Chúng tôi không tiến hành tổng quan hệ thống về kết quả thực tập.",
            "en": "This purposive synthesis addresses framing, review design, search checks and evidence mapping. Search evaluations and a recruitment experiment illustrate different checks. Claims stay within the accessible text, sometimes only an abstract. Student records and exercise counts are simulated. We did not conduct a systematic review of internship outcomes.",
            "zh": "本文有目的地综合问题界定、综述设计、检索核查及证据制图文献，以检索评价和招聘实验说明不同核查。主张限于能读到的文本，有时仅有摘要。练习中的学生档案及文献数量均为模拟。本文未对实习结果开展系统综述。"
          }
        ],
        "leadAnswer": {
          "vi": "Khi AI nói chưa có ai nghiên cứu một chủ đề, việc đầu tiên là yêu cầu chỉ ra tập tài liệu mà nó đã xem. Một câu trả lời có ích phải cho biết đã tìm ở đâu, tìm bằng cách nào và loại bằng chứng nào sẽ khiến người viết đổi ý.",
          "en": "When AI says nobody has studied a topic, first ask which records it examined. A useful answer specifies where and how it searched and what evidence would change the writer’s mind.",
          "zh": "当AI称无人研究某个主题时，先问它看过哪些资料。有用的回答应交代检索地点、方法，以及什么证据能让作者改变判断。"
        }
      }
    ],
    "samplePrompt": {
      "title": {
        "vi": "Tìm phản chứng cho đề cương",
        "en": "Seek counterevidence",
        "zh": "找反证"
      },
      "modelParams": {
        "vi": "Dùng phiên mới của trợ lý văn bản, tắt truy xuất ngoài và đặt nhiệt độ 0 nếu có. Ghi tên, phiên bản và ngày. Chỉ dùng thẻ mô phỏng.",
        "en": "Use a fresh text assistant session, retrieval off and temperature 0 if available. Record name, version and date. Simulated cards only.",
        "zh": "新开文本助手会话，关闭外部检索，可用时温度设0。记录名称、版本和日期。仅用模拟卡。"
      },
      "promptText": {
        "vi": "P6 đo đúng ngành ở tháng sáu theo thực tập. R10 cùng mẫu chỉ cho số người khó khăn theo ngành. Kiểm câu “chưa ai đo đúng ngành”. Liệt kê bảng cần xin, giữ nguyên mã và không suy số còn thiếu.",
        "en": "P6 measures six-month field match by internship. Same-sample R10 gives hardship by major only. Test “nobody measured field match.” Name the table to request, retain IDs and infer no counts.",
        "zh": "P6按实习报告六个月对口，同样本R10只按专业报困难人数。核查“无人测对口”。列所需表，保留编号，不补数。"
      },
      "hitlCheck": {
        "vi": "P6 bác câu rộng. Xin số đúng ngành và tổng theo thực tập trong nhóm đủ điều kiện, kiểm quyền truy cập.",
        "en": "P6 refutes the claim. Request matches and totals by internship among eligible students and check access.",
        "zh": "P6推翻断言。申请合资格组按实习的对口数与总数，核对权限。"
      }
    },
    "checklist": [
      {
        "vi": "Đã lưu truy vấn và ngày?",
        "en": "Query and date saved?",
        "zh": "已存检索式与日期？"
      },
      {
        "vi": "Đã phân biệt báo cáo và dự án?",
        "en": "Reports and projects separated?",
        "zh": "区分报告与项目了吗？"
      },
      {
        "vi": "Đã kiểm tra bảng phụ?",
        "en": "Appendices checked?",
        "zh": "查附表了吗？"
      }
    ],
    "faq": [
      {
        "q": {
          "vi": "Có cần loại luận văn?",
          "en": "Exclude theses?",
          "zh": "要排除学位论文吗？"
        },
        "a": {
          "vi": "Xét theo tiêu chí và kiểm mẫu trùng trước khi đếm.",
          "en": "Apply criteria and check overlap first.",
          "zh": "依标准判断并先查重叠。"
        }
      },
      {
        "q": {
          "vi": "Một bài có đủ để bác AI?",
          "en": "Can one study refute AI?",
          "zh": "一篇能反驳AI吗？"
        },
        "a": {
          "vi": "Có, nếu đúng phạm vi của tuyên bố tuyệt đối.",
          "en": "Yes, within the scope of an absolute claim.",
          "zh": "若在绝对断言范围内就可以。"
        }
      },
      {
        "q": {
          "vi": "Khi nào cần sửa đề cương?",
          "en": "When should the proposal change?",
          "zh": "何时改计划？"
        },
        "a": {
          "vi": "Khi có bảng trả lời đúng câu hỏi, xem lại đóng góp dự kiến.",
          "en": "Revisit contributions when a table answers the question.",
          "zh": "表已回答问题就重审贡献。"
        }
      }
    ],
    "keyReferences": [
      {
        "cite": "Adams et al., 2017",
        "apa": "Adams, R. J., Smart, P., & Huff, A. S. (2017). Shades of grey: Guidelines for working with the grey literature in systematic reviews for management and organizational studies. International Journal of Management Reviews, 19(4), 432–454.",
        "url": "https://doi.org/10.1111/ijmr.12102"
      },
      {
        "cite": "Alvesson & Sandberg, 2011",
        "apa": "Alvesson, M., & Sandberg, J. (2011). Generating research questions through problematization. Academy of Management Review, 36(2), 247–271.",
        "url": "https://doi.org/10.5465/amr.2009.0188"
      },
      {
        "cite": "Arksey & O'Malley, 2005",
        "apa": "Arksey, H., & O'Malley, L. (2005). Scoping studies: Towards a methodological framework. International Journal of Social Research Methodology, 8(1), 19–32.",
        "url": "https://doi.org/10.1080/1364557032000119616"
      },
      {
        "cite": "Baert et al., 2021",
        "apa": "Baert, S., Neyt, B., Siedler, T., Tobback, I., & Verhaest, D. (2021). Student internships and employment opportunities after graduation: A field experiment. Economics of Education Review, 83, Article 102141.",
        "url": "https://doi.org/10.1016/j.econedurev.2021.102141"
      },
      {
        "cite": "Baumeister & Leary, 1997",
        "apa": "Baumeister, R. F., & Leary, M. R. (1997). Writing narrative literature reviews. Review of General Psychology, 1(3), 311–320.",
        "url": "https://doi.org/10.1037/1089-2680.1.3.311"
      },
      {
        "cite": "Bramer et al., 2017",
        "apa": "Bramer, W. M., Rethlefsen, M. L., Kleijnen, J., & Franco, O. H. (2017). Optimal database combinations for literature searches in systematic reviews: A prospective exploratory study. Systematic Reviews, 6(1), Article 245.",
        "url": "https://doi.org/10.1186/s13643-017-0644-y"
      },
      {
        "cite": "Cooper et al., 2017",
        "apa": "Cooper, C., Booth, A., Britten, N., & Garside, R. (2017). A comparison of results of empirical studies of supplementary search techniques and recommendations in review methodology handbooks: A methodological review. Systematic Reviews, 6(1), Article 234.",
        "url": "https://doi.org/10.1186/s13643-017-0625-1"
      },
      {
        "cite": "Farrugia et al., 2010",
        "apa": "Farrugia, P., Petrisor, B. A., Farrokhyar, F., & Bhandari, M. (2010). Research questions, hypotheses and objectives. Canadian Journal of Surgery, 53(4), 278–281.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/pmid/20646403/"
      },
      {
        "cite": "Grant & Booth, 2009",
        "apa": "Grant, M. J., & Booth, A. (2009). A typology of reviews: An analysis of 14 review types and associated methodologies. Health Information & Libraries Journal, 26(2), 91–108.",
        "url": "https://doi.org/10.1111/j.1471-1842.2009.00848.x"
      },
      {
        "cite": "Gusenbauer & Haddaway, 2020",
        "apa": "Gusenbauer, M., & Haddaway, N. R. (2020). Which academic search systems are suitable for systematic reviews or meta‐analyses? Evaluating retrieval qualities of Google Scholar, PubMed, and 26 other resources. Research Synthesis Methods, 11(2), 181–217.",
        "url": "https://doi.org/10.1002/jrsm.1378"
      },
      {
        "cite": "Haddaway et al., 2015",
        "apa": "Haddaway, N. R., Collins, A. M., Coughlin, D., & Kirk, S. (2015). The role of Google Scholar in evidence reviews and its applicability to grey literature searching. PLOS ONE, 10(9), Article e0138237.",
        "url": "https://doi.org/10.1371/journal.pone.0138237"
      },
      {
        "cite": "Horsley et al., 2011",
        "apa": "Horsley, T., Dingwall, O., & Sampson, M. (2011). Checking reference lists to find additional studies for systematic reviews. Cochrane Database of Systematic Reviews, 2011(8), Article MR000026.",
        "url": "https://doi.org/10.1002/14651858.mr000026.pub2"
      },
      {
        "cite": "McGowan et al., 2016",
        "apa": "McGowan, J., Sampson, M., Salzwedel, D. M., Cogo, E., Foerster, V., & Lefebvre, C. (2016). PRESS peer review of electronic search strategies: 2015 guideline statement. Journal of Clinical Epidemiology, 75, 40–46.",
        "url": "https://doi.org/10.1016/j.jclinepi.2016.01.021"
      },
      {
        "cite": "Miake-Lye et al., 2016",
        "apa": "Miake-Lye, I. M., Hempel, S., Shanman, R., & Shekelle, P. G. (2016). What is an evidence map? A systematic review of published evidence maps and their definitions, methods, and products. Systematic Reviews, 5(1), Article 28.",
        "url": "https://doi.org/10.1186/s13643-016-0204-x"
      },
      {
        "cite": "Page et al., 2021",
        "apa": "Page, M. J., McKenzie, J. E., Bossuyt, P. M., Boutron, I., Hoffmann, T. C., Mulrow, C. D., Shamseer, L., Tetzlaff, J. M., Akl, E. A., Brennan, S. E., Chou, R., Glanville, J., Grimshaw, J. M., Hróbjartsson, A., Lalu, M. M., Li, T., Loder, E. W., Mayo-Wilson, E., McDonald, S., … Moher, D. (2021). The PRISMA 2020 statement: An updated guideline for reporting systematic reviews. BMJ, 372, Article n71.",
        "url": "https://doi.org/10.1136/bmj.n71"
      },
      {
        "cite": "Rethlefsen et al., 2021",
        "apa": "Rethlefsen, M. L., Kirtley, S., Waffenschmidt, S., Ayala, A. P., Moher, D., Page, M. J., Koffel, J. B., & PRISMA-S Group (2021). PRISMA-S: An extension to the PRISMA Statement for reporting literature searches in systematic reviews. Systematic Reviews, 10(1), Article 39.",
        "url": "https://doi.org/10.1186/s13643-020-01542-z"
      },
      {
        "cite": "Robinson et al., 2011",
        "apa": "Robinson, K. A., Saldanha, I. J., & Mckoy, N. A. (2011). Development of a framework to identify research gaps from systematic reviews. Journal of Clinical Epidemiology, 64(12), 1325–1330.",
        "url": "https://doi.org/10.1016/j.jclinepi.2011.06.009"
      },
      {
        "cite": "Snyder, 2019",
        "apa": "Snyder, H. (2019). Literature review as a research methodology: An overview and guidelines. Journal of Business Research, 104, 333–339.",
        "url": "https://doi.org/10.1016/j.jbusres.2019.07.039"
      },
      {
        "cite": "Torraco, 2005",
        "apa": "Torraco, R. J. (2005). Writing integrative literature reviews: Guidelines and examples. Human Resource Development Review, 4(3), 356–367.",
        "url": "https://doi.org/10.1177/1534484305278283"
      },
      {
        "cite": "Tranfield et al., 2003",
        "apa": "Tranfield, D., Denyer, D., & Smart, P. (2003). Towards a methodology for developing evidence‐informed management knowledge by means of systematic review. British Journal of Management, 14(3), 207–222.",
        "url": "https://doi.org/10.1111/1467-8551.00375"
      },
      {
        "cite": "Whittemore & Knafl, 2005",
        "apa": "Whittemore, R., & Knafl, K. (2005). The integrative review: Updated methodology. Journal of Advanced Nursing, 52(5), 546–553.",
        "url": "https://doi.org/10.1111/j.1365-2648.2005.03621.x"
      }
    ],
    "dictionarySlugs": [
      "research-gap",
      "integrative-review",
      "narrative-review",
      "critical-review",
      "finer-criteria",
      "research-proposal",
      "research-problem",
      "research-question",
      "literature-map",
      "grey-literature"
    ],
    "relatedArticleIds": [
      "ai-art-04",
      "ai-art-14",
      "ai-art-26"
    ],
    "actionLabHref": "/research-lab",
    "actionLabLabel": {
      "vi": "Thử lập kế hoạch tìm tài liệu",
      "en": "Plan a literature search",
      "zh": "规划检索"
    }
  },
  {
    "id": "ai-art-26",
    "slug": "ai-kiem-tra-bao-cao-ket-qua-jars-quant",
    "category": "ai-publishing-review",
    "paradigm": "publishing",
    "level": "masters",
    "readingTimeMin": 20,
    "publishedAt": "2026-12-31",
    "updatedAt": "2026-12-31",
    "title": {
      "vi": "AI viết phần kết quả. Bảng số liệu có thực sự ủng hộ câu kết luận?",
      "en": "AI drafts the results. Does the table support the conclusion?",
      "zh": "AI写结果，数据表支持结论吗？"
    },
    "keywords": {
      "vi": "báo cáo định lượng, JARS–Quant, statcheck, hồi quy, điểm ảnh hưởng, AI",
      "en": "quantitative reporting, JARS–Quant, statcheck, regression, influence, AI",
      "zh": "定量报告, JARS–Quant, statcheck, 回归, 影响点, AI"
    },
    "revisionNote": {
      "vi": "Phiên bản 1.0. Codex hỗ trợ soạn thảo và dịch. Ví dụ tự xây dựng, chưa qua phản biện độc lập.",
      "en": "Version 1.0. Codex assisted drafting and translation. Original worked example, no independent review yet.",
      "zh": "版本1.0。Codex辅助起草与翻译。原创示例，尚未经独立评审。"
    },
    "abstractSummary": {
      "vi": "Tính lại hồi quy của chín lớp, phát hiện câu ghép sai hai lần chạy và đối chiếu giới hạn của statcheck trước khi nộp bài.",
      "en": "Refit a nine-class regression, catch a splice across runs and examine statcheck’s limits before submission.",
      "zh": "重算九班回归，识别跨次拼接，投稿前核对statcheck的边界。"
    },
    "directAnswer": {
      "vi": "Câu kết luận chỉ đứng vững khi mẫu, hệ số, độ bất định và đơn vị cùng thuộc một phân tích phù hợp câu hỏi. Tính lại từng dòng rồi kiểm tra chủ ngữ và động từ. Phép kiểm số học có thể bỏ qua lỗi đổi mẫu.",
      "en": "Require one relevant analysis for sample, slope, uncertainty and units. Recompute rows and inspect subject and verb. Arithmetic checks can miss a sample switch.",
      "zh": "样本、系数、不确定性与单位须来自同一项切题分析。逐行复算并核查主语动词。算术检查可能漏掉换样本。"
    },
    "executiveTakeaways": [
      {
        "vi": "Giữ mã lần chạy trên từng dòng.",
        "en": "Keep run IDs on rows.",
        "zh": "逐行保留编号。"
      },
      {
        "vi": "Đối chiếu sổ trước khi loại lớp.",
        "en": "Check registers before exclusion.",
        "zh": "删班前查原簿。"
      },
      {
        "vi": "Ghi số phép phần mềm đọc được.",
        "en": "Count parsed tests.",
        "zh": "记录识别数。"
      }
    ],
    "comparisonTable": {
      "caption": {
        "vi": "Bảng 1. Đối chiếu hồi quy mô phỏng của ban biên tập, hệ số theo điểm mỗi giờ, sai số chuẩn trong ngoặc",
        "en": "Table 1. Editorial simulation, points per hour with standard errors in parentheses",
        "zh": "表1. 编辑模拟，每小时分数，括号为标准误"
      },
      "headers": [
        {
          "vi": "Phiên bản",
          "en": "Version",
          "zh": "版本"
        },
        {
          "vi": "Hệ số và sai số",
          "en": "Slope and error",
          "zh": "斜率与误差"
        },
        {
          "vi": "Kiểm tra",
          "en": "Check",
          "zh": "核对"
        }
      ],
      "rows": [
        [
          {
            "vi": "A, chín lớp",
            "en": "A, nine classes",
            "zh": "A九班"
          },
          {
            "vi": "0,167 (0,302)",
            "en": "0.167 (0.302)",
            "zh": "斜率0.167 (0.302)"
          },
          {
            "vi": "p xấp xỉ 0,598",
            "en": "p about .598",
            "zh": "p约0.598"
          }
        ],
        [
          {
            "vi": "B, tám lớp",
            "en": "B, eight classes",
            "zh": "B八班"
          },
          {
            "vi": "0,667 (0,115)",
            "en": "0.667 (0.115)",
            "zh": "斜率0.667 (0.115)"
          },
          {
            "vi": "p xấp xỉ 0,001155",
            "en": "p about .001155",
            "zh": "p约0.001155"
          }
        ],
        [
          {
            "vi": "Câu ghép sai",
            "en": "Invalid splice",
            "zh": "错误拼接"
          },
          {
            "vi": "Chín lớp, hệ số 0,667",
            "en": "Nine classes, slope 0.667",
            "zh": "九班斜率0.667"
          },
          {
            "vi": "Không có lần chạy khớp",
            "en": "No matching run",
            "zh": "无匹配运行"
          }
        ]
      ]
    },
    "sections": [
      {
        "id": "study-26-1",
        "heading": {
          "vi": "Một câu đúng số vẫn có thể sai mẫu",
          "en": "Correct numbers from the wrong sample",
          "zh": "数字正确，样本却错了"
        },
        "paragraphs": [
          {
            "vi": "Hãy đọc câu sau như một phản biện nhận bản thảo lần đầu. “Trong chín lớp học, thêm một giờ luyện tập giúp điểm trung bình tăng 0,667 điểm, p < 0,001.” Tác giả có một bảng chín lớp và một bảng tám lớp. Trong cả hai bảng, hệ số đều mang dấu dương. Dấu giống nhau khiến người biên tập dễ bỏ qua lỗi ghép bảng. Từ “giúp” lại đặt lên vai phép hồi quy một câu hỏi về nguyên nhân mà cách thu thập dữ liệu chưa trả lời được.",
            "en": "Read a submission as a new reviewer. “Across nine classes, an extra practice hour raised mean scores by 0.667 points, p < .001.” The authors have nine-class and eight-class tables. Both slopes are positive, hiding a splice. “Raised” also asks the regression to answer a causal question beyond data collection.",
            "zh": "初审时读到“九个班中每多练习一小时使均分提高0.667分，p < 0.001”。作者有九班表和八班表。斜率均为正，掩盖拼接错误。“使”还让回归回答采集方式无法解决的因果问题。"
          },
          {
            "vi": "Lỗi kiểu này khó nhận ra hơn một tài liệu tham khảo không tồn tại. Mỗi con số có thể tìm thấy ở đâu đó trong hồ sơ, còn câu mô tả thì không có một đầu ra nào ủng hộ trọn vẹn. Yêu cầu trợ lý đánh dấu vị trí của từng số thường chỉ giải quyết một nửa công việc. Người kiểm tra cần thêm một khóa chung gồm mã tập dữ liệu, quy tắc chọn mẫu, mô hình, biến kết quả và cách tính độ bất định trước khi chấp nhận câu văn.",
            "en": "Unlike a nonexistent source, each number may occur somewhere while no output supports the sentence in full. Asking the assistant to locate each number does half the work. Require a joint key of dataset, inclusion rule, model, outcome and uncertainty method before accepting prose.",
            "zh": "与虚构来源不同，每个数字可能都有出处，却没有一份输出支持整句话。让助手标出数字位置只做了一半。接受文字前还要核对数据版本、纳入规则、模型、结局与不确定性算法组成的共同标识。"
          },
          {
            "vi": "Chuyên khảo đối chiếu có chủ đích các chuẩn báo cáo định lượng, khảo sát lỗi trên bài đã đăng và nghiên cứu phương pháp về điểm ảnh hưởng (influential cases), diễn giải kiểm định và chia sẻ dữ liệu. Những phát hiện chỉ tiếp cận qua tóm tắt được dùng trong giới hạn tác giả nêu. Chín lớp, điểm thi và bản thảo mắc lỗi đều do ban biên tập dựng để bạn đọc có thể tính bằng bảng tính thông thường. Tần suất lỗi ở các tạp chí tâm lý học không cho biết xác suất AI viết sai một bản thảo cụ thể.",
            "en": "This purposive synthesis compares quantitative standards, audits of published papers and methods on influence, tests and sharing. Abstract-only findings stay within authors’ statements. Editors invented nine classes, scores and a flawed text for spreadsheet replication. Error frequencies in psychology journals cannot estimate an AI error probability for one manuscript.",
            "zh": "本文有目的地比较定量规范、已刊论文审计及影响点、检验与共享方法。仅见摘要时限于作者表述。编辑虚构九班、分数和错误稿供电子表格复算。心理学期刊差错频率不能估计AI写错这篇稿件的概率。"
          }
        ],
        "leadAnswer": {
          "vi": "Khi AI viết phần kết quả, hãy chọn câu quan trọng nhất trong tóm tắt và tìm đúng dòng đầu ra tạo nên câu ấy. Cỡ mẫu, đơn vị, hệ số và sai số phải thuộc cùng lần chạy. Chỉ cần một con số lấy từ phiên bản khác, người đọc đã khó tái lập nhận định.",
          "en": "When AI drafts results, trace the main abstract sentence to its output row. Sample size, units, coefficient and uncertainty must share a run. A single number from a different version can make the claim hard to reproduce.",
          "zh": "AI写结果时，把摘要核心句追溯到输出行。样本量、单位、系数和误差须来自同一次分析。混入另一版本的一个数字就可能难以复现判断。"
        }
      }
    ],
    "samplePrompt": {
      "title": {
        "vi": "Tách câu theo mã",
        "en": "Trace clauses by ID",
        "zh": "按编号拆句"
      },
      "modelParams": {
        "vi": "Dùng phiên mới của trợ lý văn bản, tắt truy xuất ngoài và đặt nhiệt độ 0 nếu có. Ghi tên, phiên bản và ngày. Chỉ dùng thẻ mô phỏng.",
        "en": "Use a fresh text assistant session, retrieval off and temperature 0 if available. Record name, version and date. Simulated cards only.",
        "zh": "新开文本助手会话，关闭外部检索，可用时温度设0。记录名称、版本和日期。仅用模拟卡。"
      },
      "promptText": {
        "vi": "A có 9 lớp, b = 0,167 và p = 0,598. B có 8 lớp, b = 0,667 và p = 0,001155. Gắn A, B hoặc thiếu căn cứ cho từng phần câu “Chín lớp cho thấy luyện thêm giúp tăng 0,667 điểm, p < 0,001”.",
        "en": "A has 9 classes, b = .167 and p = .598. B has 8, b = .667 and p = .001155. Assign A, B or unsupported to each clause of “Nine classes show extra practice raised scores by .667, p < .001.”",
        "zh": "A九班b为0.167，p为0.598。B八班b为0.667，p为0.001155。逐项标A、B或依据不足：“九班显示多练使分数升0.667，p < 0.001”。"
      },
      "hitlCheck": {
        "vi": "Chín thuộc A, hệ số thuộc B. Bác dấu nhỏ hơn và diễn giải nhân quả.",
        "en": "Nine belongs to A and slope to B. Reject the inequality and causality.",
        "zh": "九属A，斜率属B。拒绝小于号及因果表述。"
      }
    },
    "checklist": [
      {
        "vi": "Mã mẫu có khớp?",
        "en": "Sample IDs match?",
        "zh": "样本编号一致吗？"
      },
      {
        "vi": "Đã ghi lý do loại?",
        "en": "Exclusions justified?",
        "zh": "写明排除理由了吗？"
      },
      {
        "vi": "Đã so bản dịch với bảng?",
        "en": "Translations checked against tables?",
        "zh": "译文核对表了吗？"
      }
    ],
    "faq": [
      {
        "q": {
          "vi": "Cook lớn có buộc xóa dòng?",
          "en": "Does large Cook’s distance force deletion?",
          "zh": "库克距离大必删吗？"
        },
        "a": {
          "vi": "Kiểm chứng từ và tiêu chí trước khi quyết định.",
          "en": "Check records and criteria first.",
          "zh": "先查凭证和标准。"
        }
      },
      {
        "q": {
          "vi": "p lớn có chứng minh tương đương?",
          "en": "Does large p establish equivalence?",
          "zh": "大p证明等效吗？"
        },
        "a": {
          "vi": "Cần biên có lý do và phép kiểm thích hợp.",
          "en": "Justify bounds and use an appropriate test.",
          "zh": "需论证界值并适当检验。"
        }
      },
      {
        "q": {
          "vi": "statcheck đọc được ảnh bảng không?",
          "en": "Can statcheck read a table image?",
          "zh": "statcheck能读表格图吗？"
        },
        "a": {
          "vi": "Hãy đối chiếu bản trích xuất và tự kiểm phần hình.",
          "en": "Inspect extracted text and check images manually.",
          "zh": "查提取文字，手核图片。"
        }
      }
    ],
    "keyReferences": [
      {
        "cite": "Aguinis et al., 2013",
        "apa": "Aguinis, H., Gottfredson, R. K., & Joo, H. (2013). Best-practice recommendations for defining, identifying, and handling outliers. Organizational Research Methods, 16(2), 270–301.",
        "url": "https://doi.org/10.1177/1094428112470848"
      },
      {
        "cite": "American Psychological Association, n.d.",
        "apa": "American Psychological Association. (n.d.). Journal article reporting standards for quantitative research: Table 1.",
        "url": "https://apastyle.apa.org/jars/quant-table-1.pdf"
      },
      {
        "cite": "Amrhein et al., 2019",
        "apa": "Amrhein, V., Greenland, S., & McShane, B. (2019). Scientists rise up against statistical significance. Nature, 567(7748), 305–307.",
        "url": "https://doi.org/10.1038/d41586-019-00857-9"
      },
      {
        "cite": "Appelbaum et al., 2018",
        "apa": "Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. American Psychologist, 73(1), 3–25.",
        "url": "https://doi.org/10.1037/amp0000191"
      },
      {
        "cite": "Bakker & Wicherts, 2011",
        "apa": "Bakker, M., & Wicherts, J. M. (2011). The (mis)reporting of statistical results in psychology journals. Behavior Research Methods, 43(3), 666–678.",
        "url": "https://doi.org/10.3758/s13428-011-0089-5"
      },
      {
        "cite": "Cook, 1977",
        "apa": "Cook, R. D. (1977). Detection of influential observation in linear regression. Technometrics, 19(1), 15–18.",
        "url": "https://doi.org/10.1080/00401706.1977.10489493"
      },
      {
        "cite": "Cumming, 2014",
        "apa": "Cumming, G. (2014). The new statistics: Why and how. Psychological Science, 25(1), 7–29.",
        "url": "https://doi.org/10.1177/0956797613504966"
      },
      {
        "cite": "Greenland et al., 2016",
        "apa": "Greenland, S., Senn, S. J., Rothman, K. J., Carlin, J. B., Poole, C., Goodman, S. N., & Altman, D. G. (2016). Statistical tests, P values, confidence intervals, and power: A guide to misinterpretations. European Journal of Epidemiology, 31(4), 337–350.",
        "url": "https://doi.org/10.1007/s10654-016-0149-3"
      },
      {
        "cite": "Lakens, 2017",
        "apa": "Lakens, D. (2017). Equivalence tests: A practical primer for t tests, correlations, and meta-analyses. Social Psychological and Personality Science, 8(4), 355–362.",
        "url": "https://doi.org/10.1177/1948550617697177"
      },
      {
        "cite": "Lakens et al., 2018",
        "apa": "Lakens, D., Scheel, A. M., & Isager, P. M. (2018). Equivalence testing for psychological research: A tutorial. Advances in Methods and Practices in Psychological Science, 1(2), 259–269.",
        "url": "https://doi.org/10.1177/2515245918770963"
      },
      {
        "cite": "McShane et al., 2019",
        "apa": "McShane, B. B., Gal, D., Gelman, A., Robert, C., & Tackett, J. L. (2019). Abandon statistical significance. The American Statistician, 73(sup1), 235–245.",
        "url": "https://doi.org/10.1080/00031305.2018.1527253"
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
        "cite": "Nuijten & Polanin, 2020",
        "apa": "Nuijten, M. B., & Polanin, J. R. (2020). “statcheck”: Automatically detect statistical reporting inconsistencies to increase reproducibility ofmeta‐analyses. Research Synthesis Methods, 11(5), 574–579.",
        "url": "https://doi.org/10.1002/jrsm.1408"
      },
      {
        "cite": "Nuijten et al., 2016",
        "apa": "Nuijten, M. B., Hartgerink, C. H. J., van Assen, M. A. L. M., Epskamp, S., & Wicherts, J. M. (2016). The prevalence of statistical reporting errors in psychology (1985–2013). Behavior Research Methods, 48(4), 1205–1226.",
        "url": "https://doi.org/10.3758/s13428-015-0664-2"
      },
      {
        "cite": "Simmons et al., 2011",
        "apa": "Simmons, J. P., Nelson, L. D., & Simonsohn, U. (2011). False-positive psychology: Undisclosed flexibility in data collection and analysis allows presenting anything as significant. Psychological Science, 22(11), 1359–1366.",
        "url": "https://doi.org/10.1177/0956797611417632"
      },
      {
        "cite": "von Elm et al., 2007",
        "apa": "von Elm, E., Altman, D. G., Egger, M., Pocock, S. J., Gøtzsche, P. C., & Vandenbroucke, J. P. (2007). The strengthening the reporting of observational studies in epidemiology (STROBE) statement: Guidelines for reporting observational studies. PLoS Medicine, 4(10), Article e296.",
        "url": "https://doi.org/10.1371/journal.pmed.0040296"
      },
      {
        "cite": "Wasserstein & Lazar, 2016",
        "apa": "Wasserstein, R. L., & Lazar, N. A. (2016). The ASA statement on p-values: Context, process, and purpose. The American Statistician, 70(2), 129–133.",
        "url": "https://doi.org/10.1080/00031305.2016.1154108"
      },
      {
        "cite": "Wilkinson & Task Force on Statistical Inference, 1999",
        "apa": "Wilkinson, L., & Task Force on Statistical Inference (1999). Statistical methods in psychology journals: Guidelines and explanations. American Psychologist, 54(8), 594–604.",
        "url": "https://doi.org/10.1037/0003-066x.54.8.594"
      }
    ],
    "dictionarySlugs": [
      "imrad-structure",
      "jars-quant-reporting-standards",
      "manuscript-pre-submission-audit",
      "statcheck-statistical-consistency",
      "mahalanobis-distance",
      "standard-errors-in-parentheses",
      "p-value",
      "diem-di-biet-anh-huong-outliers-influential-cases",
      "robustness-check-results",
      "data-availability-statement-das"
    ],
    "relatedArticleIds": [
      "ai-art-10",
      "ai-art-11",
      "ai-art-27"
    ],
    "actionLabHref": "/phuong-phap-nghien-cuu/soan-phuong-phap",
    "actionLabLabel": {
      "vi": "Soạn phương pháp phân tích",
      "en": "Draft analysis methods",
      "zh": "撰写分析方法"
    }
  },
  {
    "id": "ai-art-27",
    "slug": "ai-thi-nghiem-lua-chon-gia-ve-xe-buyt",
    "category": "ai-prompt-design",
    "paradigm": "quantitative",
    "level": "masters",
    "readingTimeMin": 20,
    "publishedAt": "2026-12-31",
    "updatedAt": "2026-12-31",
    "title": {
      "vi": "AI thiết kế gói vé xe buýt. Hành khách sẵn lòng trả thêm bao nhiêu để bớt chờ?",
      "en": "AI designs bus fares. What would riders pay to wait less?",
      "zh": "AI设计公交票，少等一会乘客愿多付多少？"
    },
    "keywords": {
      "vi": "lựa chọn rời rạc, xe buýt, mức sẵn lòng chi trả, logit hỗn hợp, thời gian chờ, AI",
      "en": "discrete choice, bus fares, willingness to pay, mixed logit, waiting time, AI",
      "zh": "离散选择, 公交票, 支付意愿, 混合Logit, 等候时间, AI"
    },
    "revisionNote": {
      "vi": "Phiên bản 1.0. Codex hỗ trợ soạn thảo và dịch. Ví dụ tự xây dựng, chưa qua phản biện độc lập.",
      "en": "Version 1.0. Codex assisted drafting and translation. Original worked example, no independent review yet.",
      "zh": "版本1.0。Codex辅助起草与翻译。原创示例，尚未经独立评审。"
    },
    "abstractSummary": {
      "vi": "Thử ba thẻ vé xe buýt, tính giá trị năm phút chờ và kiểm tra khi nào cần dừng trước khi công bố mức sẵn lòng chi trả.",
      "en": "Test three bus fare cards, value five minutes and check when to withhold a willingness-to-pay figure.",
      "zh": "试三张公交票选择卡，计算五分钟价值，检查何时暂缓发布支付意愿。"
    },
    "directAnswer": {
      "vi": "Theo hệ số mô phỏng, năm phút tương ứng 2.000 đồng mỗi lượt. Kiểm tra đơn vị, dấu và độ ổn định của hệ số giá trước khi chia. Chỉ dữ liệu từ người đi xe mới giúp đánh giá họ thực sự chọn vé nào.",
      "en": "Simulated slopes imply VND 2,000 per trip for five minutes. Check units, sign and fare stability before division. Rider data are needed to assess actual choices.",
      "zh": "模拟系数下五分钟每次值2,000盾。相除前查单位、符号和价格系数稳定性。实际选择须用乘客数据评估。"
    },
    "executiveTakeaways": [
      {
        "vi": "Hiển thị tổng giá vé.",
        "en": "Show full fares.",
        "zh": "显示全价。"
      },
      {
        "vi": "Giữ mọi thẻ cùng người khi lấy mẫu lại.",
        "en": "Resample whole riders.",
        "zh": "重抽保留整人各卡。"
      },
      {
        "vi": "Tách lựa chọn giả định khỏi giao dịch.",
        "en": "Separate intentions from sales.",
        "zh": "分开意向和交易。"
      }
    ],
    "comparisonTable": {
      "caption": {
        "vi": "Bảng 1. Thẻ mô phỏng của ban biên tập, giá theo nghìn đồng và phút chờ, C luôn giá 8 và chờ 12 phút",
        "en": "Table 1. Editorial cards, thousands of VND and wait minutes, C always 8 and 12 minutes",
        "zh": "表1. 编辑模拟卡，千盾与分钟，C固定8千盾等12分钟"
      },
      "headers": [
        {
          "vi": "Thẻ",
          "en": "Card",
          "zh": "卡"
        },
        {
          "vi": "Vé A",
          "en": "Fare A",
          "zh": "票A"
        },
        {
          "vi": "Vé B",
          "en": "Fare B",
          "zh": "票B"
        }
      ],
      "rows": [
        [
          {
            "vi": "Thẻ một",
            "en": "Card one",
            "zh": "第一卡"
          },
          {
            "vi": "10 nghìn, 7 phút",
            "en": "10 thousand, 7 min",
            "zh": "10千盾，7分钟"
          },
          {
            "vi": "11 nghìn, 5 phút",
            "en": "11 thousand, 5 min",
            "zh": "11千盾，5分钟"
          }
        ],
        [
          {
            "vi": "Thẻ hai",
            "en": "Card two",
            "zh": "第二卡"
          },
          {
            "vi": "10 nghìn, 9 phút",
            "en": "10 thousand, 9 min",
            "zh": "10千盾，9分钟"
          },
          {
            "vi": "12 nghìn, 4 phút",
            "en": "12 thousand, 4 min",
            "zh": "12千盾，4分钟"
          }
        ],
        [
          {
            "vi": "Thẻ ba",
            "en": "Card three",
            "zh": "第三卡"
          },
          {
            "vi": "9 nghìn, 8 phút",
            "en": "9 thousand, 8 min",
            "zh": "9千盾，8分钟"
          },
          {
            "vi": "12 nghìn, 6 phút",
            "en": "12 thousand, 6 min",
            "zh": "12千盾，6分钟"
          }
        ]
      ]
    },
    "sections": [
      {
        "id": "study-27-1",
        "heading": {
          "vi": "Năm phút ở trạm đáng giá bao nhiêu?",
          "en": "What are five minutes at the stop worth?",
          "zh": "站台五分钟值多少钱"
        },
        "paragraphs": [
          {
            "vi": "Một đơn vị vận tải cân nhắc bán vé cho tuyến tăng cường vào giờ cao điểm. Trên tuyến thường, khách mua vé lẻ giá 8.000 đồng và chờ trung bình mười hai phút. Nhóm lập kế hoạch muốn biết liệu rút ngắn năm phút có đủ hấp dẫn để khách trả thêm 2.000 đồng mỗi lượt. Nếu chỉ hỏi có thích chờ ít hơn hay không, gần như toàn bộ chi phí của lựa chọn đã bị giấu khỏi người trả lời. Hãy đặt lại câu hỏi từ góc nhìn của người đứng ở trạm.",
            "en": "An operator considers peak-hour extra service. Regular single rides cost VND 8,000 with a twelve-minute average wait. Would five minutes saved attract riders at VND 2,000 extra per trip? Asking only whether shorter waits appeal hides nearly all costs. Reframe from the stop.",
            "zh": "运营方考虑高峰加班线。普通单程8,000越南盾，平均等十二分钟。少等五分钟值得每次多付2,000盾吗？只问是否喜欢少等几乎隐藏全部代价。应站在站台乘客角度提问。"
          },
          {
            "vi": "Trong thí nghiệm lựa chọn rời rạc (discrete choice experiment), người tham gia xem một số phương án và chọn một phương án cho cùng chuyến đi. Với ví dụ này, cả giá lẫn thời gian đều có thể thay đổi qua các thẻ. Tần suất chọn khi mức giá đổi giúp nhận ra hành khách nhạy với tiền tới đâu. Tần suất chọn khi thời gian đổi giúp ước lượng phần đánh đổi còn lại. Nếu mọi phút tiết kiệm luôn đi với một mức phụ thu cố định, rất khó biết thuộc tính nào đã dẫn đến lựa chọn (Bridges et al., 2011; Johnson et al., 2013).",
            "en": "In a discrete choice experiment participants choose one alternative for a given trip. Fares and waits vary across cards. Responses to price changes reveal money sensitivity and responses to wait changes supply the other side of the trade-off. A fixed surcharge per minute makes attributes hard to separate (Bridges et al., 2011; Johnson et al., 2013).",
            "zh": "离散选择实验要求为同一出行选一个方案。各卡票价和等候均变化。价格变化下的选择反映金钱敏感性，时间变化提供权衡另一面。每分钟固定加价会使属性难分 (Bridges et al., 2011; Johnson et al., 2013)。"
          },
          {
            "vi": "Phân tích kết hợp (conjoint analysis) có nhiều cách thu thập đánh giá về một gói thuộc tính. Trong trường hợp này, việc chọn một vé giống với quyết định tại quầy hơn việc cho từng vé từ một đến mười điểm. Đổi lại, ta chỉ biết phương án được chọn đứng trên hai phương án còn lại trong lần đó theo hành vi quan sát được. Ta chưa biết người trả lời thích phương án đứng thứ hai tới đâu. Đừng tự điền thứ hạng hai vé bị bỏ qua vào bảng phân tích.",
            "en": "Conjoint analysis can elicit package evaluations in different ways. Picking one ticket resembles a counter decision more than rating each from one to ten. Observed choice puts one above the other two for that occasion. It leaves preference for the runner-up unknown. Do not invent ranks for rejected tickets.",
            "zh": "联合分析可用不同方式评估属性组合。选一张票比每张打一至十分更像柜台决策。该次只观察到一项胜出，次选偏好未知。不要给落选两票虚构排名。"
          },
          {
            "vi": "Một nghiên cứu về lựa chọn xe buýt của Pan và cộng sự đặt hành khách trước việc chờ chuyến sau với các khuyến khích khác nhau, trong đó có cơ hội có chỗ ngồi. Phân tích bằng mô hình có hệ số thay đổi cho thấy cần chú ý khác biệt sở thích. Bài học cho người soạn thẻ là kiểm tra xem hai vé có vô tình khác cả về khả năng được ngồi hay không. Giá trị chỗ ngồi trên tuyến của nghiên cứu đó không thể tự động chuyển thành giá trị phút chờ ở trạm này (Pan et al., 2022).",
            "en": "Pan and colleagues studied waiting for the next bus under incentives including seating. Their random-coefficient analysis highlights preference differences. Check whether tickets inadvertently change seating prospects. Seat value on their service cannot automatically price waiting minutes here (Pan et al., 2022).",
            "zh": "Pan等研究座位等激励下是否等下一班，随机系数分析提示偏好差异。应查两票是否无意中改变有座机会。原线路座位价值不能直接给本站等待定价 (Pan et al., 2022)。"
          },
          {
            "vi": "Chúng tôi chọn có chủ đích hướng dẫn thiết kế, nghiên cứu về cách người tham gia hiểu câu hỏi, tài liệu ước lượng và các tổng hợp so sánh ý định với hành vi. Khi chỉ đọc được tóm tắt, giới hạn nhận xét ở phần tác giả công bố trong đó. Tuyến xe, thẻ, hệ số và độ bất định dưới đây đều là ví dụ mô phỏng để kiểm phép tính. Chưa có hành khách nào được phỏng vấn cho chuyên khảo. Mục tiêu là chuẩn bị một quy trình thử trước khi đề xuất giá vé.",
            "en": "We purposively selected design guidance, question interpretation studies, estimation methods and syntheses comparing intentions with behaviour. Abstract-only comments stay within reported findings. Route, cards, coefficients and uncertainty are simulated for calculation checks. No passengers were interviewed for this article. The goal is a pilot procedure before pricing.",
            "zh": "本文有目的选设计指南、题意理解研究、估计方法及意向与行为综述。仅读摘要时限于所述发现。线路、卡片、系数和不确定性均为模拟验算，未访谈乘客。目标是定价前准备试测流程。"
          }
        ],
        "leadAnswer": {
          "vi": "Một hành khách có thể thích xe đến sớm nhưng vẫn chọn vé rẻ khi phải trả tiền. Muốn biết người ấy đánh đổi bao nhiêu, hãy cho xem cả giá mới, thời gian chờ mới và phương án đang dùng. AI có thể soạn thẻ. Câu trả lời phải đến từ hành khách.",
          "en": "A passenger may prefer early arrivals yet choose a cheaper fare when paying. Show new prices, waits and the current option to elicit trade-offs. AI can draft cards. Passengers must supply answers.",
          "zh": "乘客喜欢早到的车，付钱时却可能选便宜票。须同时展示新价格、新等候时间和现用选项。AI可拟卡，回答须来自乘客。"
        }
      }
    ],
    "samplePrompt": {
      "title": {
        "vi": "Kiểm tra đổi đơn vị",
        "en": "Check unit conversion",
        "zh": "核对单位"
      },
      "modelParams": {
        "vi": "Dùng phiên mới của trợ lý văn bản, tắt truy xuất ngoài và đặt nhiệt độ 0 nếu có. Ghi tên, phiên bản và ngày. Chỉ dùng thẻ mô phỏng.",
        "en": "Use a fresh text assistant session, retrieval off and temperature 0 if available. Record name, version and date. Simulated cards only.",
        "zh": "新开文本助手会话，关闭外部检索，可用时温度设0。记录名称、版本和日期。仅用模拟卡。"
      },
      "promptText": {
        "vi": "Hệ số phút −0,08, hệ số nghìn đồng −0,20. Tính tiền cho năm phút bớt chờ ở hai thang đồng và nghìn đồng. Nếu hệ số giá bằng không, dừng và giải thích. Không suy doanh số.",
        "en": "Minute slope −0.08, per thousand −0.20. Price five saved minutes in dong and thousands. Stop and explain for zero fare slope. Infer no sales.",
        "zh": "每分钟−0.08，每千盾−0.20。用盾和千盾算省五分钟。价格系数为零就停止解释原因，不推销量。"
      },
      "hitlCheck": {
        "vi": "Thế lại hai nghìn đồng và năm phút, kiểm tổng thay đổi bằng không.",
        "en": "Substitute two thousand and five minutes for zero net utility change.",
        "zh": "代入两千与五分钟核查净变化为零。"
      }
    },
    "checklist": [
      {
        "vi": "Đã thử với người thật?",
        "en": "Tested with riders?",
        "zh": "乘客试过吗？"
      },
      {
        "vi": "Hệ số giá có ổn định?",
        "en": "Stable fare coefficient?",
        "zh": "价格系数稳定吗？"
      },
      {
        "vi": "Đã kiểm giao dịch?",
        "en": "Purchases verified?",
        "zh": "核对交易了吗？"
      }
    ],
    "faq": [
      {
        "q": {
          "vi": "Ba thẻ đủ để bán vé chưa?",
          "en": "Can three cards justify launch?",
          "zh": "三卡足以开售吗？"
        },
        "a": {
          "vi": "Chúng chỉ để thử câu chữ.",
          "en": "They test wording only.",
          "zh": "仅供试读。"
        }
      },
      {
        "q": {
          "vi": "Chọn C có phải bỏ chuyến?",
          "en": "Does C mean no trip?",
          "zh": "选C是放弃出行吗？"
        },
        "a": {
          "vi": "C vẫn là vé thường.",
          "en": "C is regular service.",
          "zh": "C仍为普通票。"
        }
      },
      {
        "q": {
          "vi": "Khoảng 95% có mô tả 95% hành khách?",
          "en": "Does the interval cover 95% of riders?",
          "zh": "区间代表95%乘客吗？"
        },
        "a": {
          "vi": "Khoảng mô tả bất định của ước lượng.",
          "en": "It describes estimation uncertainty.",
          "zh": "它描述估计不确定性。"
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
        "cite": "Bridges et al., 2011",
        "apa": "Bridges, J. F. P., Hauber, A. B., Marshall, D., Lloyd, A., Prosser, L. A., Regier, D. A., Johnson, F. R., & Mauskopf, J. (2011). Conjoint analysis applications in health—a checklist: A report of the ISPOR Good Research Practices for Conjoint Analysis Task Force. Value in Health, 14(4), 403–413.",
        "url": "https://doi.org/10.1016/j.jval.2010.11.013"
      },
      {
        "cite": "Crowne & Marlowe, 1960",
        "apa": "Crowne, D. P., & Marlowe, D. (1960). A new scale of social desirability independent of psychopathology. Journal of Consulting Psychology, 24(4), 349–354.",
        "url": "https://doi.org/10.1037/h0047358"
      },
      {
        "cite": "Daly et al., 2012",
        "apa": "Daly, A., Hess, S., & Train, K. (2012). Assuring finite moments for willingness to pay in random coefficient models. Transportation, 39(1), 19–31.",
        "url": "https://doi.org/10.1007/s11116-011-9331-3"
      },
      {
        "cite": "de Bekker-Grob et al., 2015",
        "apa": "de Bekker-Grob, E. W., Donkers, B., Jonker, M. F., & Stolk, E. A. (2015). Sample size requirements for discrete-choice experiments in healthcare: A practical guide. The Patient - Patient-Centered Outcomes Research, 8(5), 373–384.",
        "url": "https://doi.org/10.1007/s40271-015-0118-z"
      },
      {
        "cite": "de Quidt et al., 2018",
        "apa": "de Quidt, J., Haushofer, J., & Roth, C. (2018). Measuring and bounding experimenter demand. American Economic Review, 108(11), 3266–3302.",
        "url": "https://doi.org/10.1257/aer.20171330"
      },
      {
        "cite": "Efron, 1979",
        "apa": "Efron, B. (1979). Bootstrap methods: Another look at the jackknife. The Annals of Statistics, 7(1), 1–26.",
        "url": "https://doi.org/10.1214/aos/1176344552"
      },
      {
        "cite": "Hauber et al., 2016",
        "apa": "Hauber, A. B., González, J. M., Groothuis-Oudshoorn, C. G. M., Prior, T., Marshall, D. A., Cunningham, C., IJzerman, M. J., & Bridges, J. F. P. (2016). Statistical methods for the analysis of discrete choice experiments: A report of the ISPOR Conjoint Analysis Good Research Practices Task Force. Value in Health, 19(4), 300–315.",
        "url": "https://doi.org/10.1016/j.jval.2016.04.004"
      },
      {
        "cite": "Johnson et al., 2013",
        "apa": "Johnson, F. R., Lancsar, E., Marshall, D., Kilambi, V., Mühlbacher, A., Regier, D. A., Bresnahan, B. W., Kanninen, B., & Bridges, J. F. P. (2013). Constructing experimental designs for discrete-choice experiments: Report of the ISPOR Conjoint Analysis Experimental Design Good Research Practices Task Force. Value in Health, 16(1), 3–13.",
        "url": "https://doi.org/10.1016/j.jval.2012.08.2223"
      },
      {
        "cite": "Loomis, 2011",
        "apa": "Loomis, J. (2011). What's to know about hypothetical bias in stated preference valuation studies? Journal of Economic Surveys, 25(2), 363–370.",
        "url": "https://doi.org/10.1111/j.1467-6419.2010.00675.x"
      },
      {
        "cite": "Meyer, 2018",
        "apa": "Meyer, M. N. (2018). Practical tips for ethical data sharing. Advances in Methods and Practices in Psychological Science, 1(1), 131–144.",
        "url": "https://doi.org/10.1177/2515245917747656"
      },
      {
        "cite": "Mood, 2010",
        "apa": "Mood, C. (2010). Logistic regression: Why we cannot do what we think we can do, and what we can do about it. European Sociological Review, 26(1), 67–82.",
        "url": "https://doi.org/10.1093/esr/jcp006"
      },
      {
        "cite": "Nosek et al., 2018",
        "apa": "Nosek, B. A., Ebersole, C. R., DeHaven, A. C., & Mellor, D. T. (2018). The preregistration revolution. Proceedings of the National Academy of Sciences, 115(11), 2600–2606.",
        "url": "https://doi.org/10.1073/pnas.1708274114"
      },
      {
        "cite": "Pan et al., 2022",
        "apa": "Pan, L., Waygood, E. O. D., & Patterson, Z. (2022). Would you wait? Bus choice behavior analysis considering various incentives. Transportation Research Record, 2676(7), 117–127.",
        "url": "https://doi.org/10.1177/03611981221076843"
      },
      {
        "cite": "Quaife et al., 2018",
        "apa": "Quaife, M., Terris-Prestholt, F., Di Tanna, G. L., & Vickerman, P. (2018). How well do discrete choice experiments predict health choices? A systematic review and meta-analysis of external validity. The European Journal of Health Economics, 19(8), 1053–1066.",
        "url": "https://doi.org/10.1007/s10198-018-0954-6"
      },
      {
        "cite": "Schmidt & Bijmolt, 2020",
        "apa": "Schmidt, J., & Bijmolt, T. H. A. (2020). Accurately measuring willingness to pay for consumer goods: A meta-analysis of the hypothetical bias. Journal of the Academy of Marketing Science, 48(3), 499–518.",
        "url": "https://doi.org/10.1007/s11747-019-00666-6"
      },
      {
        "cite": "Train, 2009",
        "apa": "Train, K. E. (2009). Discrete choice methods with simulation (2nd ed.). Cambridge University Press.",
        "url": "https://doi.org/10.1017/CBO9780511805271"
      },
      {
        "cite": "Williams, 1949",
        "apa": "Williams, E. J. (1949). Experimental designs balanced for the estimation of residual effects of treatments. Australian Journal of Scientific Research Series A: Physical Sciences, 2(2), 149–168.",
        "url": "https://doi.org/10.1071/ch9490149"
      },
      {
        "cite": "Williams, 2012",
        "apa": "Williams, R. (2012). Using the margins command to estimate and interpret adjusted predictions and marginal effects. The Stata Journal: Promoting communications on statistics and Stata, 12(2), 308–331.",
        "url": "https://doi.org/10.1177/1536867x1201200209"
      },
      {
        "cite": "Zhang et al., 2025",
        "apa": "Zhang, Y., Ho, T. Q. A., Terris-Prestholt, F., Quaife, M., de Bekker-Grob, E., Vickerman, P., & Ong, J. J. (2025). Prediction accuracy of discrete choice experiments in health-related research: A systematic review and meta-analysis. eClinicalMedicine, 79, Article 102965.",
        "url": "https://doi.org/10.1016/j.eclinm.2024.102965"
      },
      {
        "cite": "Zizzo, 2010",
        "apa": "Zizzo, D. J. (2010). Experimenter demand effects in economic experiments. Experimental Economics, 13(1), 75–98.",
        "url": "https://doi.org/10.1007/s10683-009-9230-z"
      }
    ],
    "dictionarySlugs": [
      "discrete-choice-experiment-dce",
      "mixed-logit-willingness-to-pay",
      "conjoint-analysis",
      "multinomial-logistic-regression",
      "within-subjects-design",
      "incentive-compatibility-experiments",
      "counterbalancing-latin-square",
      "cognitive-pre-testing-think-aloud-protocol",
      "social-desirability-bias",
      "bootstrapping",
      "average-marginal-effects-ame",
      "experimenter-demand-effects"
    ],
    "relatedArticleIds": [
      "ai-art-09",
      "ai-art-21",
      "ai-art-25"
    ],
    "actionLabHref": "/thi-nghiem",
    "actionLabLabel": {
      "vi": "Thiết kế thí nghiệm",
      "en": "Design an experiment",
      "zh": "设计实验"
    }
  }
];

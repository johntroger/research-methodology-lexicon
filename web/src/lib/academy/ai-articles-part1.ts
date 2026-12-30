import type { AiResearchArticle } from "./ai-articles-types.ts";

export const AI_ARTICLES_PART_1: AiResearchArticle[] = [
  {
    id: "ai-art-01",
    slug: "chinh-sach-ai-elsevier-nature-springer-apa-cope",
    category: "ai-governance",
    paradigm: "publishing",
    level: "q1-scholar",
    readingTimeMin: 20,
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-30",
    title: {
      vi: "Khai báo việc dùng AI khi nộp bài báo khoa học",
      en: "Where and how should authors disclose AI use?",
      zh: "投稿时应在哪里、如何披露人工智能的使用？"
    },
    keywords: {
      vi: "quyền tác giả, khai báo AI, công bố, phản biện, trách nhiệm",
      en: "authorship, AI disclosure, publishing, peer review, accountability",
      zh: "作者资格, 人工智能披露, 出版, 同行评议, 责任"
    },
    revisionNote: {
      vi: "Đã thay khẳng định sáu nhà xuất bản có cùng quy định bằng đối chiếu theo từng nhiệm vụ và vai trò.",
      en: "Replaced a blanket claim about six publishers with role-specific guidance.",
      zh: "按任务与角色区分政策，撤回六家出版方要求相同的说法。"
    },
    abstractSummary: {
      vi: "Một nhóm ghi “AI chỉ hỗ trợ ngôn ngữ”, nhưng lại dùng mô hình để loại các tóm tắt không phù hợp. Nếu bỏ công cụ, tập nghiên cứu được chọn có thể thay đổi. Đó là lý do cần tách hai công việc trong hồ sơ nộp bài.",
      en: "A team declares language editing but also lets a model exclude abstracts. Removing the model could change the included studies. Those two activities need separate entries in the submission record.",
      zh: "团队声称仅用工具润色，却让模型排除摘要。移除模型可能改变纳入研究的范围，因此应分开记录这两项工作。"
    },
    directAnswer: {
      vi: "Hãy bắt đầu từ công việc AI thực sự đã làm. Kiểm tra chính sách của tạp chí đích cho từng việc, từ sửa chính tả đến phân tích dữ liệu. Tác giả cần chịu trách nhiệm về bản cuối và mô tả đủ để người đọc đánh giá phần việc có ảnh hưởng đến kết quả.",
      en: "Start with what the tool actually did. Check the target journal’s instructions separately for proofreading, drafting and data analysis. Authors remain responsible for the final text and should describe consequential uses in enough detail for readers to assess their impact.",
      zh: "先确定工具实际完成的任务，再分别核对目标期刊对校对、起草和数据分析的规定。作者对终稿负责，并应说明可能影响研究结果的操作，便于读者评估。"
    },
    executiveTakeaways: [
      {
        vi: "Ghi công việc trước khi ghi tên công cụ.",
        en: "Log tasks before tool names.",
        zh: "先记任务再记工具。"
      },
      {
        vi: "Phân biệt biên tập câu chữ và thay đổi dữ liệu.",
        en: "Separate prose edits from data changes.",
        zh: "区分文字编辑和数据变更。"
      },
      {
        vi: "Kiểm tra chính sách vào ngày nộp bài.",
        en: "Check policies on submission day.",
        zh: "投稿当日复核政策。"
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
            vi: "Ngôn ngữ",
            en: "Language",
            zh: "语言"
          },
          {
            vi: "Nội dung mới phát sinh",
            en: "New content",
            zh: "新增内容"
          },
          {
            vi: "So sánh bản trước và sau",
            en: "Compare drafts",
            zh: "对照前后稿"
          }
        ],
        [
          {
            vi: "Phương pháp",
            en: "Methods",
            zh: "方法"
          },
          {
            vi: "Quyết định có thể thay đổi",
            en: "Decisions may change",
            zh: "决策可能变化"
          },
          {
            vi: "Ghi quyết định bị ảnh hưởng",
            en: "Log affected decisions",
            zh: "记录受影响决策"
          }
        ],
        [
          {
            vi: "Nộp bài",
            en: "Submission",
            zh: "投稿"
          },
          {
            vi: "Thông tin không nhất quán",
            en: "Inconsistent account",
            zh: "陈述不一致"
          },
          {
            vi: "Đối chiếu ba nơi khai báo",
            en: "Reconcile all three declarations",
            zh: "核对三处声明"
          }
        ]
      ]
    },
    sections: [
      {
        id: "evidence",
        heading: {
          vi: "Phân loại công việc trước khi khai báo",
          en: "Classifying the actual work",
          zh: "按实际任务分类"
        },
        leadAnswer: {
          vi: "Quyền tác giả gắn với khả năng giải trình. Trong hướng dẫn y sinh, ICMJE phân biệt hỗ trợ viết ở lời cảm ơn với thu thập, phân tích dữ liệu hay tạo hình ở phần phương pháp. Chatbot không thể đứng tên để chịu trách nhiệm thay nhóm nghiên cứu (International Committee of Medical Journal Editors, n.d.-b).",
          en: "Authorship entails accountability. In biomedical publishing, ICMJE distinguishes writing help in acknowledgments from data collection, analysis or figure generation in Methods. A chatbot cannot assume authorship responsibility (International Committee of Medical Journal Editors, n.d.-b).",
          zh: "作者身份意味着承担责任。医学期刊编辑委员会区分致谢中的写作辅助与方法中的数据收集、分析或制图。聊天机器人无法承担作者责任。 (International Committee of Medical Journal Editors, n.d.-b)"
        },
        paragraphs: [
          {
            vi: "Với Elsevier, đọc mục khai báo dành cho tác giả và ngoại lệ cho công cụ kiểm tra cơ bản. Wiley phân biệt sửa chính tả, ngữ pháp, biên tập thông thường với tạo nội dung. IEEE chỉ dẫn ghi nhận nội dung do AI tạo trong lời cảm ơn. Một câu khai báo dùng lại cho mọi nơi dễ bỏ sót khác biệt này (Elsevier, n.d.; IEEE, 2024; Wiley, n.d.).",
            en: "Check Elsevier’s author declaration and basic-checking exceptions. Wiley distinguishes ordinary editing from generation. IEEE directs authors to acknowledge generated content. A single stock declaration can miss these differences (Elsevier, n.d.; IEEE, 2024; Wiley, n.d.).",
            zh: "核对爱思唯尔的作者声明和基础检查例外。威立区分一般编辑和内容生成。IEEE要求在致谢中披露生成内容。通用声明容易遗漏差异。 (Elsevier, n.d.; IEEE, 2024; Wiley, n.d.)"
          },
          {
            vi: "Nature Portfolio và Springer Nature cùng đặt vấn đề trách nhiệm theo vai trò. Đừng đếm hai trang chính sách liên quan như hai nghiên cứu độc lập. APA Journals còn nêu giới hạn bảo mật đối với biên tập viên và phản biện nhận bản thảo của người khác (American Psychological Association, n.d.; Nature Portfolio, n.d.; Springer Nature, n.d.).",
            en: "Nature Portfolio and Springer Nature frame risks by role. Their related policies are not independent studies. APA Journals also restricts editors and reviewers from submitting confidential manuscripts to generative systems (American Psychological Association, n.d.; Nature Portfolio, n.d.; Springer Nature, n.d.).",
            zh: "自然系列与施普林格自然按角色评估风险，两份相关政策不是独立研究。美国心理学会期刊还限制编辑和审稿人向生成工具输入保密稿件。 (American Psychological Association, n.d.; Nature Portfolio, n.d.; Springer Nature, n.d.)"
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
          vi: "Nhóm dùng công cụ X để xếp thứ tự 200 tóm tắt. Hai người đọc đủ 200 bản. Hãy viết “X sắp thứ tự đọc, hai thành viên quyết định tính đủ điều kiện của từng hồ sơ”. Nếu 40 bản cuối chưa được đọc, câu thứ hai sai. Cần công khai quy tắc dừng và số bản chưa xem.",
          en: "Tool X ranks 200 abstracts. Two readers examine all 200. Report that X ranked records and the readers assessed every record. If the last 40 went unread, report the stopping rule and unexamined count instead.",
          zh: "工具给200份摘要排序，两名成员逐条审查。可说明工具只排序，成员决定是否纳入。若末尾40份未读，就应报告停止规则和未读数量。"
        },
        paragraphs: [
          {
            vi: "Nếu X vừa dịch vừa tóm lược phát hiện, hãy chọn một câu có số liệu, đối chiếu ba bản gốc, bản dịch và bản nộp. Kiểm tra xem “có liên hệ” có bị đổi thành “gây ra” không. Ghi tên người đối chiếu và lưu phần sửa. Đây là bằng chứng cụ thể cho trách nhiệm mà nhóm nhận trong tuyên bố.",
            en: "If X both translates and summarises findings, select a sentence containing numerical results and compare the original, the translation and the submitted text. Check whether “is associated with” has become “causes”. Record the reviewer’s name and keep the revision. This provides concrete evidence of the responsibility the team accepts in its disclosure.",
            zh: "若 X 既翻译又概括研究发现，请选一句含数字的表述，对照原文、译文和投稿稿件。核查“有关联”是否变成了“导致”。记录核查者姓名并保留修改内容。这些记录能具体说明团队如何履行披露声明中承担的责任。"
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
          vi: "Tạo một dòng cho từng thao tác, ghi tên công cụ, phiên bản biết được, ngày chạy, loại đầu vào, ảnh hưởng tới quyết định và người kiểm tra. Lưu lại hướng dẫn nộp bài tại ngày tra cứu. Đối chiếu từng dòng với thư gửi biên tập viên, bản thảo và biểu mẫu trực tuyến.",
          en: "Log tool, available version, date, input type, decision impact and reviewer for each action. Archive the dated instructions and reconcile the cover letter, manuscript and submission form.",
          zh: "逐项记录工具、可得版本、日期、输入类别、对决策的影响及核查人。保存当日指南，核对投稿信、正文和在线表单。"
        },
        paragraphs: [
          {
            vi: "Một tuyên bố minh bạch vẫn không cấp quyền tải dữ liệu mật. Nếu hướng dẫn giữa trang nhà xuất bản và tạp chí mâu thuẫn, giữ bản chụp hai văn bản và hỏi tòa soạn trước khi chuyển dữ liệu.",
            en: "Even a transparent disclosure does not authorise uploading confidential data. If the publisher’s website and the journal give conflicting instructions, retain copies of both and consult the editorial office before transferring data.",
            zh: "即使充分披露，也不等于获准上传保密数据。若出版商网站与期刊的要求冲突，请保留两份文件的截图，在传输数据前咨询编辑部。"
          }
        ]
      },
      {
        id: "reporting",
        heading: {
          vi: "Viết một khai báo có thể kiểm tra",
          en: "Writing a verifiable disclosure",
          zh: "撰写可核查的声明"
        },
        leadAnswer: {
          vi: "Bảng GAMER gợi ý ghi bước có AI tham gia, phần văn bản chịu ảnh hưởng và cách kiểm tra kết quả. Dùng các câu hỏi đó để rà soát quy trình nội bộ, sau đó điều chỉnh cách trình bày theo tạp chí (EQUATOR Network, n.d.).",
          en: "The GAMER checklist asks which steps and passages involved AI and how outputs were verified. Use those prompts internally, then adapt presentation to the journal (EQUATOR Network, n.d.).",
          zh: "GAMER清单询问使用环节、受影响段落和核验方式。可先内部检查，再按期刊要求呈现。 (EQUATOR Network, n.d.)"
        },
        paragraphs: [
          {
            vi: "Một mẫu để điền theo việc đã làm là “Trong [giai đoạn], nhóm dùng [công cụ và phiên bản] để [nhiệm vụ]. [Vai trò] đã đối chiếu [đầu ra] với [nguồn] và xử lý [loại lỗi]. Quyết định cuối cùng do [vai trò] thực hiện”. Xóa các phần không áp dụng. Nếu có bước chưa kiểm tra, hãy ghi đúng tình trạng thay vì dùng câu mẫu như một cam kết đã hoàn thành.",
            en: "Adapt this to actual work. “During [stage] we used [tool and version] for [task]. [Role] compared [output] with [source] and addressed [error type]. [Role] made the final decision.” Remove inapplicable clauses and identify outstanding checks.",
            zh: "按实际情况填写：“在[阶段]使用[工具及版本]完成[任务]。[角色]对照[来源]核查[输出]，处理[错误]。最终决定由[角色]作出。”删除不适用项，注明未核查步骤。"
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
          vi: "Phép thử cuối cùng là người đọc có xác định được ai đã đưa ra từng quyết định nghiên cứu hay không. Nếu câu trả lời còn mơ hồ, hãy sửa mô tả công việc trước khi sửa văn phong.",
          en: "The final test is whether readers can identify who made each research decision. If the answer remains unclear, revise the account of who did what before polishing the prose.",
          zh: "最后要看读者能否确定每项研究决策由谁作出。若答案仍然模糊，应先修改分工说明，再润色文字。"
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
        vi: "Đối chiếu [nhật ký đã lược dữ liệu] với [hướng dẫn tạp chí]. Trích điều khoản và đề xuất vị trí khai báo cho từng việc. Đánh dấu điểm chưa rõ.",
        en: "Compare [redacted log] with [journal instructions]. Quote the relevant clause, suggest placement for each use and flag gaps.",
        zh: "对照脱敏日志和期刊指南，逐项列出条款、披露位置和疑点。"
      },
      hitlCheck: {
        vi: "Đối chiếu từng kết quả với dữ liệu đầu vào. Ghi lại lỗi và quyết định sửa của người phụ trách.",
        en: "Check each result against the inputs. Record errors and the responsible person’s corrections.",
        zh: "逐项核对输入，记录错误和负责人作出的修正。"
      }
    },
    checklist: [
      {
        vi: "So sánh bản trước và sau",
        en: "Compare drafts",
        zh: "对照前后稿"
      },
      {
        vi: "Ghi quyết định bị ảnh hưởng",
        en: "Log affected decisions",
        zh: "记录受影响决策"
      },
      {
        vi: "Đối chiếu ba nơi khai báo",
        en: "Reconcile all three declarations",
        zh: "核对三处声明"
      }
    ],
    faq: [
      {
        q: {
          vi: "Sửa lỗi gõ có cần khai?",
          en: "Disclose typos?",
          zh: "纠错要披露吗？"
        },
        a: {
          vi: "Kiểm tra ngoại lệ cụ thể cho biên tập cơ bản.",
          en: "Check the journal’s exception for basic editing.",
          zh: "查阅基础编辑的豁免条款。"
        }
      },
      {
        q: {
          vi: "Đổi tạp chí thì sao?",
          en: "Changing journals?",
          zh: "转投怎么办？"
        },
        a: {
          vi: "Đối chiếu lại cả biểu mẫu nộp bài.",
          en: "Recheck the submission form too.",
          zh: "重新核对投稿表。"
        }
      },
      {
        q: {
          vi: "Thiếu phiên bản?",
          en: "Unknown version?",
          zh: "版本不明怎么办？"
        },
        a: {
          vi: "Ghi ngày và thông tin quan sát được, tránh đoán.",
          en: "Report the date and observable details.",
          zh: "记录日期和可见信息。"
        }
      }
    ],
    keyReferences: [
      {
        cite: "ACM RESPECT, 2026",
        apa: "ACM RESPECT. (2026). Policies on generative AI, LLMs, and related tools.",
        url: "https://respect.acm.org/2026/index.php/policies-on-generative-ai-llms-and-related-tools/"
      },
      {
        cite: "American Psychological Association, n.d.",
        apa: "American Psychological Association. (n.d.). APA Journals policy on generative AI: Additional guidance. Retrieved December 30, 2026, from",
        url: "https://www.apa.org/pubs/journals/resources/publishing-tips/policy-generative-ai"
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
        cite: "Crossref, n.d.",
        apa: "Crossref. (n.d.). Crossmark: Registering updates. Retrieved December 30, 2026, from",
        url: "https://support.crossref.org/hc/en-us/articles/115000501246-Crossmark-registering-updates"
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
        cite: "Gao et al., 2023",
        apa: "Gao, T., Yen, H., Yu, J., & Chen, D. (2023). Enabling large language models to generate text with citations. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing (pp. 6465–6488). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2023.emnlp-main.398"
      },
      {
        cite: "IEEE, 2024",
        apa: "IEEE. (2024, April 16). Author guidelines for artificial intelligence (AI)-generated text.",
        url: "https://open.ieee.org/author-guidelines-for-artificial-intelligence-ai-generated-text/"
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
        cite: "National Institute of Standards and Technology, 2024",
        apa: "National Institute of Standards and Technology. (2024). Artificial intelligence risk management framework: Generative artificial intelligence profile (NIST AI 600-1).",
        url: "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf"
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
        cite: "Office of Research Integrity, n.d.",
        apa: "Office of Research Integrity. (n.d.). Authorship. Retrieved December 30, 2026, from",
        url: "https://ori.hhs.gov/content/Chapter-9-Authorship-and-Publication-Authorship"
      },
      {
        cite: "Page et al., 2021",
        apa: "Page, M. J., McKenzie, J. E., Bossuyt, P. M., Boutron, I., Hoffmann, T. C., Mulrow, C. D., Shamseer, L., Tetzlaff, J. M., Akl, E. A., Brennan, S. E., Chou, R., Glanville, J., Grimshaw, J. M., Hróbjartsson, A., Lalu, M. M., Li, T., Loder, E. W., Mayo-Wilson, E., McDonald, S., . . . Moher, D. (2021). The PRISMA 2020 statement: An updated guideline for reporting systematic reviews. BMJ, 372, n71.",
        url: "https://doi.org/10.1136/bmj.n71"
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
        cite: "van de Schoot et al., 2021",
        apa: "van de Schoot, R., de Bruin, J., Schram, R., Zahedi, P., de Boer, J., Weijdema, F., Kramer, B., Huijts, M., Hoogerwerf, M., Ferdinands, G., Harkema, A., Willemsen, J., Ma, Y., Fang, Q., Hindriks, S., Tummers, L., & Oberski, D. L. (2021). An open source machine learning framework for efficient and transparent systematic reviews. Nature Machine Intelligence, 3(2), 125–133.",
        url: "https://doi.org/10.1038/s42256-020-00287-7"
      },
      {
        cite: "Walters & Wilder, 2023",
        apa: "Walters, W. H., & Wilder, E. I. (2023). Fabrication and errors in the bibliographic citations generated by ChatGPT. Scientific Reports, 13, Article 14045.",
        url: "https://doi.org/10.1038/s41598-023-41032-5"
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
      "ai-disclosure-statement",
      "authorship-contributorship-matrix-credit",
      "cope-flowcharts-committee-on-publication-ethics",
      "prisma-2020-statement",
      "asreview",
      "alce-citations",
      "gamer-checklist"
    ],
    relatedArticleIds: ["ai-art-11", "ai-art-02", "ai-art-03"],
    actionLabHref: "/ai-nghien-cuu/khai-bao",
    actionLabLabel: {
      vi: "Khai báo AI",
      en: "AI disclosure",
      zh: "人工智能披露"
    }
  },
  {
    id: "ai-art-02",
    slug: "khung-quan-tri-uy-quyen-ai-va-bao-mat-du-lieu-irb",
    category: "ai-governance",
    paradigm: "publishing",
    level: "phd",
    readingTimeMin: 20,
    publishedAt: "2026-12-21",
    updatedAt: "2026-12-30",
    title: {
      vi: "Ai được phép đưa dữ liệu phỏng vấn vào AI?",
      en: "Who may send interview data to an AI system?",
      zh: "谁可以将访谈资料交给人工智能？"
    },
    keywords: {
      vi: "đồng thuận, bảo mật, IRB, ẩn danh, ủy quyền",
      en: "consent, confidentiality, IRB, anonymisation, delegation",
      zh: "知情同意, 保密, 伦理审查, 匿名化, 授权"
    },
    revisionNote: {
      vi: "Đã giới hạn thông báo NIH vào đúng hoạt động phản biện tài trợ và tách riêng việc xử lý phỏng vấn.",
      en: "Separated NIH grant review restrictions from interview processing.",
      zh: "区分资助评审限制与访谈处理。"
    },
    abstractSummary: {
      vi: "Người tham gia cho phép nhóm nghiên cứu nghe phỏng vấn. Dịch vụ phiên âm thuê ngoài có thuộc nhóm đó không? Một biểu mẫu đồng thuận chỉ ghi “phục vụ nghiên cứu” chưa giải đáp được câu hỏi về bên xử lý.",
      en: "Participants allow the team to hear interviews. Does that include an outside transcription service? Consent for research alone leaves the processor question open.",
      zh: "受访者允许研究团队听录音，是否也包括外部转录服务？仅写研究用途无法回答处理方问题。"
    },
    directAnswer: {
      vi: "Trước khi gửi bản ghi cho AI, hãy kiểm tra mục đích đã được chấp thuận, người được quyền tiếp cận và nơi xử lý. Nếu chưa xác định được bên nhận có quyền xem dữ liệu hay không, hãy dừng chuyển tệp và thử quy trình bằng dữ liệu giả lập.",
      en: "Before sending a transcript, verify the approved purpose, authorized recipients and processing environment. If permission for the recipient is unclear, suspend the transfer and test the workflow with invented data.",
      zh: "发送记录前先确认获批目的、授权对象与处理环境。接收方权限不明时，暂停传输，用虚构资料测试流程。"
    },
    executiveTakeaways: [
      {
        vi: "Tên giả vẫn có thể đi kèm dấu hiệu nhận diện.",
        en: "Pseudonyms can leave identifying clues.",
        zh: "化名仍可能留下线索。"
      },
      {
        vi: "Theo dõi bản sao từ thu âm đến xóa tệp.",
        en: "Track copies from capture to deletion.",
        zh: "从录制到删除追踪副本。"
      },
      {
        vi: "Giảm dữ liệu nhưng giữ biến cần phân tích.",
        en: "Minimize data while retaining analytic variables.",
        zh: "精简数据并保留分析变量。"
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
            vi: "Đầu vào",
            en: "Input",
            zh: "输入"
          },
          {
            vi: "Mục đích phát sinh",
            en: "New purpose",
            zh: "新增用途"
          },
          {
            vi: "Xác minh phạm vi đồng thuận",
            en: "Verify consent scope",
            zh: "核对同意范围"
          }
        ],
        [
          {
            vi: "Xử lý",
            en: "Processing",
            zh: "处理"
          },
          {
            vi: "Lưu tệp ngoài hợp đồng",
            en: "Unapproved retention",
            zh: "未经批准的留存"
          },
          {
            vi: "Kiểm tra quyền của bên nhận",
            en: "Check recipient access",
            zh: "核查接收权限"
          }
        ],
        [
          {
            vi: "Đầu ra",
            en: "Output",
            zh: "输出"
          },
          {
            vi: "Trích đoạn lộ địa điểm",
            en: "Location clues",
            zh: "地点线索"
          },
          {
            vi: "Rà soát nguy cơ nhận diện lại",
            en: "Review disclosure risk",
            zh: "复核识别风险"
          }
        ]
      ]
    },
    sections: [
      {
        id: "evidence",
        heading: {
          vi: "Ai có quyền xem bản ghi?",
          en: "Who can access a recording?",
          zh: "谁可访问录音？"
        },
        leadAnswer: {
          vi: "Tách ba lớp quyết định. Người tham gia đồng ý điều gì, hội đồng đạo đức đã xem xét quy trình nào, và hệ thống kỹ thuật thực tế lưu những bản sao nào? Đối chiếu cả tệp gốc, bản phiên âm, câu lệnh và nhật ký đầu ra.",
          en: "Separate three levels of decision-making. What did the participants agree to? Which procedure did the ethics committee review? Which copies does the actual technical system retain? Check the original file, transcript, prompt and output logs against all three.",
          zh: "区分三个层面的决定。参与者同意了什么？伦理委员会审查了哪套流程？技术系统实际上保留了哪些副本？逐一核对原始文件、转写稿、提示词及输出日志。"
        },
        paragraphs: [
          {
            vi: "Hướng dẫn của UNESCO đặt bảo vệ riêng tư trong quản trị AI. UK Data Service chỉ ra rủi ro nhận diện gián tiếp qua tổ hợp thuộc tính. Hai nguồn giúp đặt câu hỏi kiểm tra nhưng không thay thế quyết định của hội đồng phụ trách đề tài (Miao & Holmes, 2023; UK Data Service, n.d.-a).",
            en: "UNESCO emphasizes privacy in AI governance. UK Data Service describes indirect identification through combinations of attributes. Neither decides whether a particular protocol is approved (Miao & Holmes, 2023; UK Data Service, n.d.-a).",
            zh: "联合国教科文组织强调隐私保护，英国数据服务指出属性组合可间接识别个人。两者均不能代替本项目的伦理审批。 (Miao & Holmes, 2023; UK Data Service, n.d.-a)"
          },
          {
            vi: "Thông báo của NIH năm 2023 cấm người phản biện khoa học của NIH dùng AI tạo sinh để phân tích và soạn nhận xét hồ sơ thuộc phạm vi thông báo. Suy rộng quy định này thành lệnh cấm phiên âm cho mọi luận án sẽ nhầm vai trò và đối tượng dữ liệu (National Institutes of Health, 2023).",
            en: "The NIH notice bars its scientific reviewers from using generative AI to analyze and formulate critiques of covered proposals. It does not establish a universal ban on dissertation transcription (National Institutes of Health, 2023).",
            zh: "美国国立卫生研究院的通知限制其科学评审人员用生成工具分析和撰写相关申请评语，不能据此认定所有学位论文都禁止转录。 (National Institutes of Health, 2023)"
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
          vi: "Trong lời kể “tôi là nữ hiệu trưởng duy nhất của đảo năm 2018”, đổi tên thành P07 vẫn để lại dấu hiệu nhận diện. Nếu câu hỏi chỉ liên quan đến phân bổ thời gian, có thể thử “một cán bộ quản lý trường học”. Nếu giới là biến phân tích, cách sửa này làm mất dữ kiện cần thiết.",
          en: "Replacing the only female principal on an island in 2018 with P07 leaves identifying clues. A school administrator may suffice for a time-use question but erase essential evidence for a gender study.",
          zh: "把某岛2018年唯一的女校长改名为P07仍可能暴露身份。研究时间分配可试用学校管理者，研究性别时这样做会损失关键信息。"
        },
        paragraphs: [
          {
            vi: "Thử một tình huống rút đồng thuận trong thời hạn đề cương cho phép. Từ mã P07, nhóm có tìm được bản ghi âm, đoạn cắt, tệp tạm, bản dịch và bản đã chuyển cho nhà cung cấp không? Chỗ nào không xác định được người phụ trách là chỗ cần làm rõ trước khi thu âm.",
            en: "Simulate a withdrawal of consent within the period allowed by the protocol. Starting from code P07, can the team locate the recording, clips, temporary files, translation and copies sent to the provider? Identify who is responsible wherever ownership remains unclear before recording begins.",
            zh: "在研究方案允许的期限内模拟撤回同意。团队能否从编号 P07 找到录音、片段、临时文件、译本以及已交给服务商的副本？凡是无法确定负责人的环节，都应在录音前澄清。"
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
          vi: "Lập sơ đồ từ máy ghi âm đến bản phân tích. Với từng chặng, ghi người giữ khóa đối chiếu, thời hạn lưu, nơi sao lưu và cách xóa. Nhờ một người biết bối cảnh thử nhận diện trên bản đã xử lý trong môi trường được phép.",
          en: "Map recording to analysis. Record who controls the linkage key, retention, backups and deletion at each stage. Arrange an authorized contextual disclosure review.",
          zh: "绘制录音到分析的流程图，逐段记录密钥保管人、保留期、备份和删除方式。在授权环境中请熟悉情境的人评估识别风险。"
        },
        paragraphs: [
          {
            vi: "Chạy cục bộ có thể giảm truyền dữ liệu ra ngoài nhưng thư mục đồng bộ và bản sao lưu vẫn cần kiểm tra. Khi thay nhà cung cấp, hỏi đơn vị quản lý xem có cần sửa hồ sơ trước khi triển khai.",
            en: "Local processing may reduce transfers to outside services, but synchronised folders and backups still need checking. When switching providers, ask the responsible office whether the documentation must be amended before deployment.",
            zh: "本地运行可能减少向外部传输数据，但仍须检查同步文件夹和备份。更换服务商时，请向管理部门确认是否须在实施前修订相关文件。"
          }
        ]
      },
      {
        id: "reporting",
        heading: {
          vi: "Công khai phương pháp mà vẫn giữ kín lời kể",
          en: "Documenting methods without exposing testimony",
          zh: "公开方法并保护叙述"
        },
        leadAnswer: {
          vi: "Một báo cáo phỏng vấn cần đủ chi tiết để độc giả hiểu quá trình thu thập và phân tích. Có thể đối chiếu COREQ cho thiết kế phỏng vấn và GAMER cho các bước có AI. Cả hai là công cụ hỗ trợ báo cáo (EQUATOR Network, n.d.; Tong et al., 2007).",
          en: "Use COREQ for interview reporting and GAMER for AI-assisted steps. Together they help describe collection and analysis without requiring publication of raw transcripts (EQUATOR Network, n.d.; Tong et al., 2007).",
          zh: "用COREQ核对访谈报告，用GAMER说明人工智能环节。报告方法无需公开原始访谈。 (EQUATOR Network, n.d.; Tong et al., 2007)"
        },
        paragraphs: [
          {
            vi: "Lập hai bản nhật ký. Bản nội bộ ghi mã hồ sơ, môi trường xử lý, quyền truy cập và thời điểm xóa dự kiến. Bản công khai chỉ mô tả vai trò, loại dữ liệu và bước kiểm tra. Đừng chép nguyên câu lệnh có chứa trích đoạn phỏng vấn vào phụ lục công khai chỉ để minh họa khả năng tái lập.",
            en: "Keep two logs. The internal log records the file ID, processing environment, access permissions and planned deletion date. The public log describes only roles, data types and verification steps. Avoid reproducing a prompt containing interview excerpts in a public appendix merely to demonstrate reproducibility.",
            zh: "保留两份日志。内部日志记录档案编号、处理环境、访问权限和预计删除日期。公开日志只描述角色、数据类型和核查步骤。不要仅为展示可复现性，就把含访谈摘录的提示词原样放入公开附录。"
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
          vi: "Chỉ chuyển phần tối thiểu đã được phép và giữ được ý nghĩa phân tích. Nếu hai điều kiện xung đột, đổi quy trình hoặc phân tích thủ công trong môi trường đã duyệt.",
          en: "Transfer the smallest authorized extract that preserves meaning. Otherwise change the workflow or analyze within the approved setting.",
          zh: "只传输获准且保留分析意义的最小片段，否则改用已获批环境内的人工分析。"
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
        vi: "Với [tình huống hư cấu], liệt kê tổ hợp có thể nhận diện, cách khái quát và thông tin phân tích bị mất. Không đoán danh tính.",
        en: "For [fictional case], list identifying combinations, generalizations and lost meaning. Do not infer identities.",
        zh: "对虚构案例列出识别线索、概括方式和信息损失，勿猜测身份。"
      },
      hitlCheck: {
        vi: "Đối chiếu từng kết quả với dữ liệu đầu vào. Ghi lại lỗi và quyết định sửa của người phụ trách.",
        en: "Check each result against the inputs. Record errors and the responsible person’s corrections.",
        zh: "逐项核对输入，记录错误和负责人作出的修正。"
      }
    },
    checklist: [
      {
        vi: "Xác minh phạm vi đồng thuận",
        en: "Verify consent scope",
        zh: "核对同意范围"
      },
      {
        vi: "Kiểm tra quyền của bên nhận",
        en: "Check recipient access",
        zh: "核查接收权限"
      },
      {
        vi: "Rà soát nguy cơ nhận diện lại",
        en: "Review disclosure risk",
        zh: "复核识别风险"
      }
    ],
    faq: [
      {
        q: {
          vi: "Có thể dùng tên giả?",
          en: "Are pseudonyms enough?",
          zh: "化名够吗？"
        },
        a: {
          vi: "Có, nhưng cần đánh giá cả bối cảnh.",
          en: "Assess context too.",
          zh: "还要评估背景。"
        }
      },
      {
        q: {
          vi: "Ai duyệt thay đổi?",
          en: "Who approves changes?",
          zh: "谁审批变更？"
        },
        a: {
          vi: "Tra hồ sơ và hỏi đơn vị phụ trách đạo đức.",
          en: "Check the protocol and ethics office.",
          zh: "查方案并询问伦理部门。"
        }
      },
      {
        q: {
          vi: "Thử công cụ thế nào?",
          en: "How to pilot?",
          zh: "如何试用？"
        },
        a: {
          vi: "Dùng lời thoại tự viết không dựa vào cá nhân thật.",
          en: "Use wholly invented dialogue.",
          zh: "使用完全虚构的对话。"
        }
      }
    ],
    keyReferences: [
      {
        cite: "Braun & Clarke, 2021",
        apa: "Braun, V., & Clarke, V. (2021). One size fits all? What counts as quality practice in (reflexive) thematic analysis? Qualitative Research in Psychology, 18(3), 328–352.",
        url: "https://doi.org/10.1080/14780887.2020.1769238"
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
        cite: "Information Commissioner’s Office, 2025",
        apa: "Information Commissioner’s Office. (2025). Anonymisation.",
        url: "https://ico.org.uk/media2/aahlfdke/anonymisation-all-1-0-21.pdf"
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
        cite: "Miao & Holmes, 2023",
        apa: "Miao, F., & Holmes, W. (2023). Guidance for generative AI in education and research. UNESCO.",
        url: "https://unesdoc.unesco.org/ark:/48223/pf0000386693"
      },
      {
        cite: "National Institute of Standards and Technology, 2024",
        apa: "National Institute of Standards and Technology. (2024). Artificial intelligence risk management framework: Generative artificial intelligence profile (NIST AI 600-1).",
        url: "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf"
      },
      {
        cite: "National Institutes of Health, 2023",
        apa: "National Institutes of Health. (2023). The use of generative artificial intelligence technologies is prohibited for the NIH peer review process (NOT-OD-23-149).",
        url: "https://grants.nih.gov/grants/guide/notice-files/NOT-OD-23-149.html"
      },
      {
        cite: "National Institutes of Health, n.d.",
        apa: "National Institutes of Health. (n.d.). Designating scientific data for controlled access. Retrieved December 30, 2026, from",
        url: "https://grants.nih.gov/policy-and-compliance/policy-topics/sharing-policies/dms/privacy/designating-scientific-data-controlled-access"
      },
      {
        cite: "Office for Human Research Protections, 2008",
        apa: "Office for Human Research Protections. (2008). Guidance on research involving coded private information or biological specimens.",
        url: "https://www.hhs.gov/ohrp/regulations-and-policy/guidance/research-involving-coded-private-information/index.html"
      },
      {
        cite: "Office for Human Research Protections, n.d.",
        apa: "Office for Human Research Protections. (n.d.). Assurance training. Retrieved December 30, 2026, from",
        url: "https://www.hhs.gov/ohrp/education-and-outreach/assurance-training/index.html"
      },
      {
        cite: "Tong et al., 2007",
        apa: "Tong, A., Sainsbury, P., & Craig, J. (2007). Consolidated criteria for reporting qualitative research (COREQ): A 32-item checklist for interviews and focus groups. International Journal for Quality in Health Care, 19(6), 349–357.",
        url: "https://doi.org/10.1093/intqhc/mzm042"
      },
      {
        cite: "UK Data Service, 2017",
        apa: "UK Data Service. (2017). UK Data Service perspectives: Research data management.",
        url: "https://ukdataservice.ac.uk/app/uploads/ukds_perspective_-whiterose_ss_5nov17.pdf"
      },
      {
        cite: "UK Data Service, 2018",
        apa: "UK Data Service. (2018). Secure storage and encryption of data.",
        url: "https://ukdataservice.ac.uk/app/uploads/ukds_securestorageencryption.pdf"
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
        cite: "Wilson et al., 2017",
        apa: "Wilson, G., Bryan, J., Cranston, K., Kitzes, J., Nederbragt, L., & Teal, T. K. (2017). Good enough practices in scientific computing. PLOS Computational Biology, 13(6), Article e1005510.",
        url: "https://doi.org/10.1371/journal.pcbi.1005510"
      }
    ],
    dictionarySlugs: [
      "institutional-review-board-ethical-approval",
      "informed-consent",
      "de-identification-anonymization",
      "five-safes-framework",
      "gioia-methodology",
      "reflexive-thematic-analysis-braun-clarke-2019",
      "coreq-checklist",
      "gamer-checklist"
    ],
    relatedArticleIds: ["ai-art-08", "ai-art-01", "ai-art-11"],
    actionLabHref: "/ai-nghien-cuu/hoach-dinh",
    actionLabLabel: {
      vi: "Lập kế hoạch nghiên cứu",
      en: "Research planning",
      zh: "研究计划"
    }
  },
  {
    id: "ai-art-03",
    slug: "ao-giac-ai-va-quy-trinh-kiem-toan-trich-dan-5-lop",
    category: "ai-literature-rag",
    paradigm: "synthesis",
    level: "undergrad",
    readingTimeMin: 20,
    publishedAt: "2026-12-22",
    updatedAt: "2026-12-30",
    title: {
      vi: "Vì sao DOI có thật mà trích dẫn vẫn sai?",
      en: "How can a real DOI lead to a false citation?",
      zh: "真实的 DOI 为什么仍会引错？"
    },
    keywords: {
      vi: "trích dẫn, DOI, ảo giác, bằng chứng, đính chính",
      en: "citation, DOI, hallucination, evidence, correction",
      zh: "引文, 数字标识符, 幻觉, 证据, 更正"
    },
    revisionNote: {
      vi: "Đã tách tỷ lệ trích dẫn bịa theo từng điều kiện thử và bổ sung bước kiểm tra nội dung.",
      en: "Reported fabrication by test condition and added a support check.",
      zh: "按测试条件报告虚构比例并增加内容核验。"
    },
    abstractSummary: {
      vi: "Một sinh viên nhập danh mục AI đề xuất vào phần mềm quản lý tài liệu. Tất cả đường dẫn đều mở được nhưng một bài bàn về hoạt động từ thiện lại xuất hiện dưới tiêu đề nghiên cứu người tiêu dùng. Sai sót xảy ra ngay ở bước ghép danh tính tài liệu.",
      en: "A student imports generated references. All links work, yet a philanthropy paper appears under a consumer research title. The first failure is identity matching.",
      zh: "学生导入生成的文献，链接都能打开，慈善研究却被冠以消费者研究的题名。首个错误是文献身份错配。"
    },
    directAnswer: {
      vi: "Một DOI mở được chỉ giúp tìm bản ghi. Hãy so tên bài và tác giả, kiểm tra phiên bản, đọc đúng đoạn bằng chứng rồi đối chiếu kết luận với thiết kế nghiên cứu. Nếu nguồn chỉ ghi nhận tương quan, câu trích dẫn phải giữ giới hạn đó.",
      en: "A working DOI locates a record. Match the title and authors, check the version, read the supporting passage and compare your claim with the design. Preserve the limits of correlational evidence.",
      zh: "可用的 DOI 仅定位记录。核对题名、作者和版本，阅读证据段落，再根据研究设计判断论断。相关性证据不能写成因果结论。"
    },
    executiveTakeaways: [
      {
        vi: "Mở được đường dẫn mới là bước đầu.",
        en: "A working link is one check.",
        zh: "有效链接只是起点。"
      },
      {
        vi: "Kiểm tra từng mệnh đề trong câu ghép.",
        en: "Audit each clause separately.",
        zh: "逐一核对复合论断。"
      },
      {
        vi: "Ghi rõ khi chỉ tiếp cận được tóm tắt.",
        en: "Disclose abstract-only access.",
        zh: "注明仅查摘要的情况。"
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
            vi: "Danh tính",
            en: "Identity",
            zh: "身份"
          },
          {
            vi: "Nguồn gán nhầm",
            en: "Record mismatch",
            zh: "文献错配"
          },
          {
            vi: "Khớp DOI với nhan đề",
            en: "Match DOI to title",
            zh: "匹配题名"
          }
        ],
        [
          {
            vi: "Hiệu lực",
            en: "Status",
            zh: "状态"
          },
          {
            vi: "Bản đã rút",
            en: "Withdrawal",
            zh: "已撤稿"
          },
          {
            vi: "Đọc thông báo cập nhật",
            en: "Check notices",
            zh: "查阅更新"
          }
        ],
        [
          {
            vi: "Nội dung",
            en: "Support",
            zh: "内容"
          },
          {
            vi: "Suy diễn nhân quả",
            en: "Causal overreach",
            zh: "因果夸大"
          },
          {
            vi: "Lưu đoạn và giới hạn suy luận",
            en: "Record passage and limits",
            zh: "记录段落与推论边界"
          }
        ]
      ]
    },
    sections: [
      {
        id: "evidence",
        heading: {
          vi: "Ba kiểu sai trong một danh mục",
          en: "Three ways a reference can fail",
          zh: "三种引文错误"
        },
        leadAnswer: {
          vi: "Phân biệt ba lỗi để sửa đúng chỗ. Nguồn bịa không có bản ghi xác thực, nguồn gán nhầm có bản ghi khác với mô tả, còn nguồn trích sai ý có thông tin thư mục đúng nhưng không chứng minh câu đang viết.",
          en: "Distinguish an invented work, a mismatched record and a real paper cited for an unsupported claim. Each needs a different correction.",
          zh: "区分虚构文献、记录错配和真实文献不支持论点三种错误，分别处理。"
        },
        paragraphs: [
          {
            vi: "Trong 84 bài tổng hợp ngắn về 42 chủ đề, nhóm tác giả kiểm tra 636 trích dẫn. Tỷ lệ trích dẫn bịa ở hai điều kiện GPT-3.5 và GPT-4 lần lượt là 55% và 18%. Mẫu số ở đây là trích dẫn của từng điều kiện, không phải số bài tổng hợp (Walters & Wilder, 2023).",
            en: "Across 84 short reviews on 42 topics, researchers checked 636 citations. Fabrications accounted for 55% of GPT-3.5 citations and 18% of GPT-4 citations. Denominators were citations by condition, not reviews (Walters & Wilder, 2023).",
            zh: "研究检查了42个主题、84篇短综述的636条引文。两组虚构比例分别为55%和18%，分母为各组引文数。 (Walters & Wilder, 2023)"
          },
          {
            vi: "Các con số trên gắn với phiên bản và yêu cầu cụ thể. Một hệ thống truy xuất có thể cung cấp văn bản nguồn cho mô hình, song kết quả tốt trên nhiệm vụ hỏi đáp chưa cho biết từng câu tổng hợp có bám sát nguồn hay không (Lewis et al., 2020).",
            en: "Rates depend on model and task. Retrieval can supply source passages, yet gains in question answering do not establish support for every synthesis sentence (Lewis et al., 2020).",
            zh: "比例受版本和任务影响。检索可提供原文，但问答成绩不能证明综述中每句话都有依据。 (Lewis et al., 2020)"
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
          vi: "Một tổng quan về mẫu mô phỏng nêu triển vọng ở giai đoạn thử nghiệm và ghi nhận kết quả khác nhau theo lĩnh vực. Nếu bản thảo viết “mô hình thay thế được người mua trong mọi khảo sát”, hãy thu hẹp thành “có thể dùng để phát hiện vấn đề khi thử bảng hỏi” (Sarstedt et al., 2024).",
          en: "A review identifies promise in pretesting and variation across domains. Replace “models can replace buyers in every survey” with a narrower proposal to flag questionnaire issues during piloting (Sarstedt et al., 2024).",
          zh: "综述指出预测试潜力和领域差异。应将全面替代消费者的说法收窄为在预测试中发现问卷问题。 (Sarstedt et al., 2024)"
        },
        paragraphs: [
          {
            vi: "Lấy một câu chứa hai mệnh đề, chẳng hạn “công cụ tiết kiệm thời gian và tăng độ chính xác”. Đánh dấu riêng bằng chứng về số phút và tỷ lệ lỗi. Nếu nghiên cứu chỉ đo thời gian, giữ mệnh đề đầu và ghi phần chưa biết thay vì suy từ tốc độ sang chất lượng.",
            en: "Split “the tool saves time and improves accuracy” into two claims. Locate elapsed minutes and error rates separately. Keep only the time claim if that was all the study measured.",
            zh: "把节省时间与提高准确性拆成两项，分别寻找耗时与错误率证据。仅测时间时只保留第一项。"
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
          vi: "Kiểm tra năm lớp theo thứ tự. Tìm bản ghi độc lập, đối chiếu trường thư mục, tra tình trạng sửa hoặc rút bài, đánh dấu đoạn hỗ trợ và cuối cùng đọc ngược từ đoạn đó về câu văn. Lưu trang hoặc số bảng cùng ngày kiểm tra.",
          en: "Check five layers in order. Locate an independent record, match metadata, inspect correction or withdrawal notices, locate the passage and test the wording against it. Save the page or table and date.",
          zh: "依次查独立记录、核对元数据、查看更正或撤稿、定位原文、反查措辞。保存页码或表号及日期。"
        },
        paragraphs: [
          {
            vi: "Không tìm thấy sau một lượt tìm kiếm chưa đủ kết luận tài liệu bịa. Thử tên tác giả, nhan đề khác và kho lưu trữ. Nếu chỉ đọc được tóm tắt, đừng dùng nó để xác nhận một hệ số không xuất hiện ở đó.",
            en: "One unsuccessful search is insufficient to establish that a publication was fabricated. Try author names, alternative titles and repositories. If you can access only the abstract, do not use it to verify a coefficient that does not appear there.",
            zh: "一次检索无果不足以认定文献系虚构。请尝试作者姓名、其他题名及存档库。若只能读到摘要，不可用它来证实摘要中没有出现的系数。"
          }
        ]
      },
      {
        id: "reporting",
        heading: {
          vi: "Đo độ bao phủ của trích dẫn",
          en: "Measuring citation coverage",
          zh: "测量引文覆盖度"
        },
        leadAnswer: {
          vi: "Khung ALCE đánh giá độ trôi chảy, độ đúng và chất lượng trích dẫn riêng biệt. Trong thực hành, một đoạn đọc rất thuyết phục vẫn cần được tách thành những phát biểu có thể xác minh (Gao et al., 2023).",
          en: "ALCE evaluates fluency, correctness and citation quality separately. Even persuasive prose must be decomposed into verifiable claims (Gao et al., 2023).",
          zh: "ALCE分别评估流畅性、正确性与引文质量。表述流畅仍需拆分出可验证的论断。 (Gao et al., 2023)"
        },
        paragraphs: [
          {
            vi: "Giả sử có tám nhận định cần nguồn. Sáu nhận định gắn trích dẫn nhưng hai trong sáu chỉ được hỗ trợ một phần. Báo cáo riêng tỷ lệ có nguồn 6/8 và tỷ lệ được hỗ trợ đầy đủ 4/8. Lưu cả danh sách bốn câu cần sửa cùng lý do. Hai tỷ lệ này minh họa cách tự kiểm tra của ban biên tập, không phải điểm ALCE chính thức.",
            en: "If six of eight claims carry citations and two of those six have only partial support, report citation presence of 6/8 and full support of 4/8. List the four claims needing work. These are illustrative editorial checks, not official ALCE scores.",
            zh: "八项中六项有引文，其中两项仅获部分支持。有引文比例为6/8，充分支持比例为4/8。列出需修订的四项。此为编辑示例，并非官方评分。"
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
          vi: "Đơn vị cần duyệt là cặp luận điểm và nguồn. Một bài báo có thể hỗ trợ câu thứ nhất nhưng không hỗ trợ câu thứ hai ngay bên cạnh.",
          en: "Audit each claim–source pair. A paper may support one sentence and fail to support the next.",
          zh: "逐对审核论点和来源，同一文献未必支持相邻两句。"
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
        vi: "Đối chiếu [câu] với [đoạn nguồn]. Chỉ ra từ vượt quá bằng chứng và đề xuất câu hẹp hơn. Không thêm nguồn.",
        en: "Compare [claim] with [passage]. Flag overstatements and propose narrower wording. Add no sources.",
        zh: "对照论断和原文，标出夸大之处并缩小范围，勿补造来源。"
      },
      hitlCheck: {
        vi: "Đối chiếu từng kết quả với dữ liệu đầu vào. Ghi lại lỗi và quyết định sửa của người phụ trách.",
        en: "Check each result against the inputs. Record errors and the responsible person’s corrections.",
        zh: "逐项核对输入，记录错误和负责人作出的修正。"
      }
    },
    checklist: [
      {
        vi: "Khớp DOI với nhan đề",
        en: "Match DOI to title",
        zh: "匹配题名"
      },
      {
        vi: "Đọc thông báo cập nhật",
        en: "Check notices",
        zh: "查阅更新"
      },
      {
        vi: "Lưu đoạn và giới hạn suy luận",
        en: "Record passage and limits",
        zh: "记录段落与推论边界"
      }
    ],
    faq: [
      {
        q: {
          vi: "Sách thiếu DOI?",
          en: "No book DOI?",
          zh: "图书无 DOI？"
        },
        a: {
          vi: "Kiểm tra ấn bản, nhà xuất bản và trang.",
          en: "Check edition, publisher and page.",
          zh: "查版次、出版社和页码。"
        }
      },
      {
        q: {
          vi: "Hai phiên bản khác nhau?",
          en: "Versions differ?",
          zh: "版本不同？"
        },
        a: {
          vi: "Dẫn đúng bản đã đọc và giải thích thay đổi quan trọng.",
          en: "Cite the version read and explain material changes.",
          zh: "引用所读版本并说明重大差异。"
        }
      },
      {
        q: {
          vi: "Có thể dẫn tóm tắt?",
          en: "Abstract only?",
          zh: "只有摘要？"
        },
        a: {
          vi: "Giới hạn câu viết ở điều tóm tắt nêu rõ.",
          en: "Limit the claim to explicit findings.",
          zh: "仅采用明确列出的发现。"
        }
      }
    ],
    keyReferences: [
      {
        cite: "Bhattacharyya et al., 2023",
        apa: "Bhattacharyya, M., Miller, V. M., Bhattacharyya, D., & Miller, L. E. (2023). High Rates of Fabricated and Inaccurate References in ChatGPT-Generated Medical Content. Cureus, 15(5), e39238.",
        url: "https://doi.org/10.7759/cureus.39238"
      },
      {
        cite: "Bramer et al., 2017",
        apa: "Bramer, W. M., Rethlefsen, M. L., Kleijnen, J., & Franco, O. H. (2017). Optimal database combinations for literature searches in systematic reviews: a prospective exploratory study. Systematic Reviews, 6(1), 245.",
        url: "https://doi.org/10.1186/s13643-017-0644-y"
      },
      {
        cite: "Cheng et al., 2025",
        apa: "Cheng, A., Nagesh, V., Eller, S., Grant, V., & Lin, Y. (2025). Exploring AI Hallucinations of ChatGPT: Reference Accuracy and Citation Relevance of ChatGPT Models and Training Conditions. Simulation in Healthcare : Journal of The Society for Simulation in Healthcare, 20(6), 413–418.",
        url: "https://doi.org/10.1097/sih.0000000000000877"
      },
      {
        cite: "Committee on Publication Ethics, 2025",
        apa: "Committee on Publication Ethics. (2025). Retraction guidelines for scholarly articles.",
        url: "https://publicationethics.org/sites/default/files/2025-09/retraction-guidelines-cope.pdf"
      },
      {
        cite: "Crossref, n.d.",
        apa: "Crossref. (n.d.). Crossmark: Registering updates. Retrieved December 30, 2026, from",
        url: "https://support.crossref.org/hc/en-us/articles/115000501246-Crossmark-registering-updates"
      },
      {
        cite: "Duyx et al., 2017",
        apa: "Duyx, B., Urlings, M. J. E., Swaen, G. M. H., Bouter, L. M., & Zeegers, M. P. (2017). Scientific citations favor positive results: a systematic review and meta-analysis. Journal of Clinical Epidemiology, 88, 92–101.",
        url: "https://doi.org/10.1016/j.jclinepi.2017.06.002"
      },
      {
        cite: "Es et al., 2024",
        apa: "Es, S., James, J., Espinosa Anke, L., & Schockaert, S. (2024). RAGAs: Automated Evaluation of Retrieval Augmented Generation. In Proceedings of the 18th Conference of the European Chapter of the Association for Computational Linguistics: System Demonstrations (pp. 150–158). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2024.eacl-demo.16"
      },
      {
        cite: "Gao et al., 2023",
        apa: "Gao, T., Yen, H., Yu, J., & Chen, D. (2023). Enabling large language models to generate text with citations. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing (pp. 6465–6488). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2023.emnlp-main.398"
      },
      {
        cite: "International Committee of Medical Journal Editors, n.d.",
        apa: "International Committee of Medical Journal Editors. (n.d.). Corrections and version control. Retrieved December 30, 2026, from",
        url: "https://www.icmje.org/recommendations/browse/publishing-and-editorial-issues/corrections-and-version-control.html"
      },
      {
        cite: "Jergas & Baethge, 2015",
        apa: "Jergas, H., & Baethge, C. (2015). Quotation accuracy in medical journal articles-a systematic review and meta-analysis. PeerJ, 3, e1364.",
        url: "https://doi.org/10.7717/peerj.1364"
      },
      {
        cite: "Karpukhin et al., 2020",
        apa: "Karpukhin, V., Oguz, B., Min, S., Lewis, P., Wu, L., Edunov, S., Chen, D., & Yih, W.-t. (2020). Dense Passage Retrieval for Open-Domain Question Answering. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP) (pp. 6769–6781). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2020.emnlp-main.550"
      },
      {
        cite: "Lewis et al., 2020",
        apa: "Lewis, P., Perez, E., Piktus, A., Petroni, F., Karpukhin, V., Goyal, N., Küttler, H., Lewis, M., Yih, W., Rocktäschel, T., Riedel, S., & Kiela, D. (2020). Retrieval-augmented generation for knowledge-intensive NLP tasks. Advances in Neural Information Processing Systems, 33, 9459–9474.",
        url: "https://arxiv.org/abs/2005.11401"
      },
      {
        cite: "Liu et al., 2024",
        apa: "Liu, N. F., Lin, K., Hewitt, J., Paranjape, A., Bevilacqua, M., Petroni, F., & Liang, P. (2024). Lost in the middle: How language models use long contexts. Transactions of the Association for Computational Linguistics, 12, 157–173.",
        url: "https://doi.org/10.1162/tacl_a_00638"
      },
      {
        cite: "Liu et al., 2023",
        apa: "Liu, N., Zhang, T., & Liang, P. (2023). Evaluating Verifiability in Generative Search Engines. In Findings of the Association for Computational Linguistics: EMNLP 2023 (pp. 7001–7025). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2023.findings-emnlp.467"
      },
      {
        cite: "Lubowitz et al., 2021",
        apa: "Lubowitz, J. H., Brand, J. C., & Rossi, M. J. (2021). What Happens to a Published Article if a Cited Article Is Corrected? Arthroscopy : the Journal of Arthroscopic & Related Surgery : Official Publication of The Arthroscopy Association of North America and The International Arthroscopy Association, 37(2), 425–426.",
        url: "https://doi.org/10.1016/j.arthro.2020.12.196"
      },
      {
        cite: "Maynez et al., 2020",
        apa: "Maynez, J., Narayan, S., Bohnet, B., & McDonald, R. (2020). On Faithfulness and Factuality in Abstractive Summarization. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics (pp. 1906–1919). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2020.acl-main.173"
      },
      {
        cite: "Min et al., 2023",
        apa: "Min, S., Krishna, K., Lyu, X., Lewis, M., Yih, W.-t., Koh, P., Iyyer, M., Zettlemoyer, L., & Hajishirzi, H. (2023). FActScore: Fine-grained Atomic Evaluation of Factual Precision in Long Form Text Generation. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing (pp. 12076–12100). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2023.emnlp-main.741"
      },
      {
        cite: "Niu et al., 2024",
        apa: "Niu, C., Wu, Y., Zhu, J., Xu, S., Shum, K., Zhong, R., Song, J., & Zhang, T. (2024). RAGTruth: A Hallucination Corpus for Developing Trustworthy Retrieval-Augmented Language Models. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers) (pp. 10862–10878). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2024.acl-long.585"
      },
      {
        cite: "Rashkin et al., 2023",
        apa: "Rashkin, H., Nikolaev, V., Lamm, M., Aroyo, L., Collins, M., Das, D., Petrov, S., Tomar, G. S., Turc, I., & Reitter, D. (2023). Measuring Attribution in Natural Language Generation Models. Computational Linguistics, 49(4), 777–840.",
        url: "https://doi.org/10.1162/coli_a_00486"
      },
      {
        cite: "Rethlefsen et al., 2021",
        apa: "Rethlefsen, M. L., Kirtley, S., Waffenschmidt, S., Ayala, A. P., Moher, D., Page, M. J., Koffel, J. B., & PRISMA-S Group. (2021). PRISMA-S: An extension to the PRISMA statement for reporting literature searches in systematic reviews. Systematic Reviews, 10, Article 39.",
        url: "https://doi.org/10.1186/s13643-020-01542-z"
      },
      {
        cite: "Sarstedt et al., 2024",
        apa: "Sarstedt, M., Adler, S., Rau, L., & Schmitt, B. (2024). Using large language models to generate silicon samples in consumer and marketing research: Challenges, opportunities, and guidelines. Psychology & Marketing, 41(6), 1254–1270.",
        url: "https://doi.org/10.1002/mar.21982"
      },
      {
        cite: "Walters & Wilder, 2023",
        apa: "Walters, W. H., & Wilder, E. I. (2023). Fabrication and errors in the bibliographic citations generated by ChatGPT. Scientific Reports, 13, Article 14045.",
        url: "https://doi.org/10.1038/s41598-023-41032-5"
      },
      {
        cite: "Zenodo, n.d.",
        apa: "Zenodo. (n.d.). What is DOI versioning? Retrieved December 30, 2026, from",
        url: "https://support.zenodo.org/help/en-gb/1/97"
      }
    ],
    dictionarySlugs: [
      "digital-object-identifier-doi",
      "ai-hallucination",
      "citation-misattribution-faithfulness",
      "factscore",
      "ais-attribution",
      "ragas-evaluation",
      "ragtruth-corpus",
      "prisma-s-search-reporting",
      "crossmark",
      "cope-flowcharts-committee-on-publication-ethics",
      "alce-citations"
    ],
    relatedArticleIds: ["ai-art-04", "ai-art-05", "ai-art-11"],
    actionLabHref: "/tap-chi",
    actionLabLabel: {
      vi: "Tra cứu tạp chí",
      en: "Journal lookup",
      zh: "查询期刊"
    }
  },
  {
    id: "ai-art-04",
    slug: "rag-va-tong-quan-he-thong-prisma-2020-bang-ai",
    category: "ai-literature-rag",
    paradigm: "synthesis",
    level: "masters",
    readingTimeMin: 20,
    publishedAt: "2026-12-23",
    updatedAt: "2026-12-30",
    title: {
      vi: "Dùng RAG ở bước nào của tổng quan hệ thống?",
      en: "Where does RAG fit in a systematic review?",
      zh: "系统综述在哪一步使用检索增强生成？"
    },
    keywords: {
      vi: "tổng quan hệ thống, RAG, PRISMA, sàng lọc, truy xuất",
      en: "systematic review, RAG, PRISMA, screening, retrieval",
      zh: "系统综述, 检索增强生成, 报告规范, 筛选, 检索"
    },
    revisionNote: {
      vi: "Đã tách hướng dẫn báo cáo PRISMA khỏi việc thẩm định công cụ RAG.",
      en: "Distinguished PRISMA reporting guidance from RAG validation.",
      zh: "区分报告规范与检索系统验证。"
    },
    abstractSummary: {
      vi: "Nhóm muốn biết làm việc từ xa có giảm ý định nghỉ việc không. Câu hỏi đưa vào công cụ chỉ chứa từ “giảm”. Nếu đoạn mô tả “không thay đổi” xếp ở cuối, phần tổng hợp có thể thiên về lợi ích dù văn bản trích dẫn đều chính xác.",
      en: "A query asks how remote work reduces turnover intentions. If passages reporting no change rank last, a synthesis can favor benefits despite accurate citations.",
      zh: "询问远程办公如何降低离职意愿时，描述无变化的段落可能排名靠后，导致准确引文形成偏向性结论。"
    },
    directAnswer: {
      vi: "Hãy dùng RAG để tìm đoạn liên quan trong kho tài liệu đã xác định. Tách riêng quá trình tìm nghiên cứu, quyết định đưa vào và trích xuất kết quả. Một câu trả lời kèm ba nguồn đúng vẫn có thể bỏ qua nghiên cứu thứ tư có kết quả trái chiều.",
      en: "Use RAG to locate passages within a defined collection. Keep study discovery, inclusion decisions and extraction separate. An answer with three sound citations may still omit a fourth study with contrary findings.",
      zh: "用检索增强生成在限定库内定位段落。独立记录研究发现、纳入决定与结果提取。三条正确引文仍可能遗漏第四项相反证据。"
    },
    executiveTakeaways: [
      {
        vi: "Tách tìm tài liệu khỏi tìm đoạn văn.",
        en: "Distinguish studies from passages.",
        zh: "区分找研究与找段落。"
      },
      {
        vi: "Thử cả những kết quả trái chiều.",
        en: "Test retrieval of contrary evidence.",
        zh: "测试相反证据。"
      },
      {
        vi: "Giữ mã cho từng nghiên cứu và từng báo cáo.",
        en: "Identify studies and reports separately.",
        zh: "分别标识研究与报告。"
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
            vi: "Tìm kiếm",
            en: "Search",
            zh: "检索"
          },
          {
            vi: "Thiếu từ đồng nghĩa",
            en: "Missing synonyms",
            zh: "遗漏同义词"
          },
          {
            vi: "Lưu truy vấn và ngày chạy",
            en: "Save query and date",
            zh: "保存检索式和日期"
          }
        ],
        [
          {
            vi: "Sàng lọc",
            en: "Screening",
            zh: "筛选"
          },
          {
            vi: "Dừng đọc quá sớm",
            en: "Premature stopping",
            zh: "过早停止"
          },
          {
            vi: "Ghi lý do loại",
            en: "Log exclusions",
            zh: "记录排除原因"
          }
        ],
        [
          {
            vi: "Trích xuất",
            en: "Extraction",
            zh: "提取"
          },
          {
            vi: "Sai nhóm đối chứng",
            en: "Wrong comparator",
            zh: "对照组错误"
          },
          {
            vi: "Đối chiếu đoạn với toàn văn",
            en: "Compare passage with paper",
            zh: "核对全文"
          }
        ]
      ]
    },
    sections: [
      {
        id: "evidence",
        heading: {
          vi: "Tìm đoạn và chọn nghiên cứu",
          en: "Retrieving passages and selecting studies",
          zh: "检索片段与筛选研究"
        },
        leadAnswer: {
          vi: "Khi dùng RAG trong tổng quan hệ thống, bộ truy xuất chọn đoạn cho mô hình sinh câu trả lời. Nghiên cứu nền tảng đánh giá các tác vụ xử lý ngôn ngữ như hỏi đáp mở. Tìm đúng một đoạn và tìm đủ mọi nghiên cứu đủ điều kiện là hai mục tiêu khác nhau (Lewis et al., 2020).",
          en: "When using RAG in a systematic review, a retriever supplies passages to a generator. The original work evaluated tasks including open-domain questions. Finding a relevant passage differs from finding every eligible study (Lewis et al., 2020).",
          zh: "在系统综述中使用 RAG 时，检索器为生成器提供段落。原研究测试了开放域问答等任务。找到相关段落与找全合格研究的目标不同。 (Lewis et al., 2020)"
        },
        paragraphs: [
          {
            vi: "PRISMA 2020 hướng dẫn mô tả việc chọn nghiên cứu và công cụ tự động tham gia ra sao. PRISMA-S bổ sung 16 mục về báo cáo tìm kiếm. Giữ cả chiến lược truy vấn cơ sở dữ liệu và lịch sử tìm đoạn trong kho nội bộ (Page et al., 2021; Rethlefsen et al., 2021).",
            en: "PRISMA 2020 addresses selection and the role of automation. PRISMA-S adds 16 search reporting items. Keep database strategies and internal passage queries separately (Page et al., 2021; Rethlefsen et al., 2021).",
            zh: "PRISMA 2020要求说明筛选及自动化环节，PRISMA-S 检索扩展提供16项报告内容。分别保留数据库检索式与库内段落查询。 (Page et al., 2021; Rethlefsen et al., 2021)"
          },
          {
            vi: "ASReview dùng học chủ động để ưu tiên hồ sơ cho người đọc. Kết quả mô phỏng về tiết kiệm công sức của công cụ này không xác nhận độ bao phủ của một hệ thống RAG khác. Hãy đánh giá từng phần trên đúng nhiệm vụ. (van de Schoot et al., 2021)",
            en: "ASReview uses active learning to prioritize records. Its simulated efficiency gains do not establish recall for a separate RAG system. Evaluate each component on its own task. (van de Schoot et al., 2021)",
            zh: "ASReview利用主动学习排序。其模拟效率不能证明另一个检索系统的召回率，应分任务评估。 (van de Schoot et al., 2021)"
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
          vi: "Chọn 10 nghiên cứu đã biết đủ điều kiện. Hệ thống trả về 8 nghiên cứu trong 20 kết quả đầu. Độ bao phủ trên bộ thử là 8/10. Chưa thể tính độ chính xác bằng 8/20 vì 12 kết quả còn lại chưa được đánh giá.",
          en: "Eight of ten known eligible studies appear in the first 20 hits. Recall on that test set is 8/10. Precision remains unknown because the other 12 hits are unjudged.",
          zh: "前20条找回10项已知合格研究中的8项。测试集召回率为8/10，另12条未评估，无法确定精确率。"
        },
        paragraphs: [
          {
            vi: "Khi một bài cho thấy tác động sau ba tháng nhưng không còn tác động sau một năm, chia thành hai dòng cùng mã nghiên cứu. Gắn mốc đo, mẫu số và bảng gốc cho từng dòng. Truy vấn chỉ trả về mốc đầu sẽ làm sai câu trả lời về độ bền của tác động.",
            en: "For an effect at three months that disappears at a year, create two rows under one study ID. Attach time, denominator and table to each. A retrieval limited to the first row distorts persistence.",
            zh: "若三个月有效、一年后消失，同一研究编号下分两行记录时间、分母和表号。只找回首行会误判持续性。"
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
          vi: "Kiểm tra hai bài bị bỏ sót từ tệp gốc đến đoạn được lập chỉ mục. Nếu bảng trong PDF bị mất khi tách chữ, sửa bước đọc tệp trước khi đổi câu hỏi. Sau đó chạy lại trên một bộ kiểm tra khác.",
          en: "Trace both misses from original file to indexed passage. If PDF extraction lost tables, repair ingestion before changing the query. Retest on a fresh set.",
          zh: "从原文件追查两项遗漏。若解析时丢失表格，先修复读取步骤，再用新测试集复核。"
        },
        paragraphs: [
          {
            vi: "Các bài mốc dễ tìm có thể làm kết quả trông tốt hơn thực tế. Bổ sung nghiên cứu khác ngôn ngữ, kết quả âm và nhiều báo cáo của cùng một nghiên cứu để thử liên kết hồ sơ.",
            en: "Easy sentinel studies inflate apparent performance. Include other languages, null results and multiple reports of one study to test linkage.",
            zh: "容易找到的样本会高估表现。加入不同语言、无效结果和同一研究的多份报告以测试关联。"
          }
        ]
      },
      {
        id: "reporting",
        heading: {
          vi: "Kiểm tra câu trả lời sau truy xuất",
          en: "Auditing answers after retrieval",
          zh: "检索后的答案核查"
        },
        leadAnswer: {
          vi: "Đánh giá riêng việc chọn đúng đoạn và việc viết câu có nguồn hỗ trợ. ALCE cung cấp một tiền lệ về đánh giá chất lượng trích dẫn trong câu trả lời do mô hình tạo. Việc phân tách này giúp tìm đúng bước cần sửa (Gao et al., 2023).",
          en: "Assess passage retrieval separately from citation support in the generated answer. ALCE provides a precedent for evaluating citation quality. Separate checks localize the failure (Gao et al., 2023).",
          zh: "分别评估片段检索和生成回答的引文支持。ALCE提供引文质量评估先例，分开核查有助定位错误。 (Gao et al., 2023)"
        },
        paragraphs: [
          {
            vi: "Thử bỏ đoạn duy nhất chứa số người hoàn thành theo dõi. Một hệ thống thận trọng sẽ báo thiếu dữ liệu. Nếu vẫn trả con số bằng số người tuyển ban đầu, hãy bổ sung hai trường riêng cho số tuyển và số phân tích, rồi kiểm tra việc trích dẫn đến từng trường.",
            en: "Remove the only passage reporting follow-up completion. If the answer substitutes enrollment, split enrollment and analysis counts into separate fields and require evidence for each. Missing data should remain missing.",
            zh: "移除唯一报告完成随访人数的段落。若系统改填入组人数，分设入组和分析人数并逐项核查证据。缺失应保留。"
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
          vi: "Khi báo cáo, nêu rõ đơn vị đếm là đoạn, báo cáo hay nghiên cứu. Giữ quyết định loại và lý do ở cấp hồ sơ để có thể dựng lại luồng tuyển chọn.",
          en: "Report whether counts refer to passages, reports or studies. Preserve record-level exclusions and reasons to reconstruct selection.",
          zh: "明确计数单位是段落、报告还是研究，保留逐条排除依据以还原筛选。"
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
        vi: "Từ [đoạn có mã], trích kết quả thuận, nghịch và không rõ. Ghi mã nguồn và vị trí. Đánh dấu ô thiếu thay vì tự điền.",
        en: "Extract positive, adverse and unclear findings from [tagged passages]. Cite identifiers and locations. Flag gaps.",
        zh: "从带编号段落提取正向、负向及不明结果，标注位置和缺失项。"
      },
      hitlCheck: {
        vi: "Đối chiếu từng kết quả với dữ liệu đầu vào. Ghi lại lỗi và quyết định sửa của người phụ trách.",
        en: "Check each result against the inputs. Record errors and the responsible person’s corrections.",
        zh: "逐项核对输入，记录错误和负责人作出的修正。"
      }
    },
    checklist: [
      {
        vi: "Lưu truy vấn và ngày chạy",
        en: "Save query and date",
        zh: "保存检索式和日期"
      },
      {
        vi: "Ghi lý do loại",
        en: "Log exclusions",
        zh: "记录排除原因"
      },
      {
        vi: "Đối chiếu đoạn với toàn văn",
        en: "Compare passage with paper",
        zh: "核对全文"
      }
    ],
    faq: [
      {
        q: {
          vi: "RAG chọn bài được không?",
          en: "Can RAG select studies?",
          zh: "能自动选文吗？"
        },
        a: {
          vi: "Chỉ dùng trong phạm vi đã thử và công bố.",
          en: "Stay within validated and disclosed uses.",
          zh: "限于已验证并披露的用途。"
        }
      },
      {
        q: {
          vi: "Không thấy đoạn?",
          en: "Missing passage?",
          zh: "缺少段落？"
        },
        a: {
          vi: "Mở toàn văn và phụ lục.",
          en: "Inspect the full text and supplement.",
          zh: "查全文及附录。"
        }
      },
      {
        q: {
          vi: "Hai báo cáo trùng mẫu?",
          en: "Shared sample?",
          zh: "样本重复？"
        },
        a: {
          vi: "Liên kết chúng trước khi đếm nghiên cứu.",
          en: "Link reports before counting studies.",
          zh: "先关联报告再计数。"
        }
      }
    ],
    keyReferences: [
      {
        cite: "Bramer et al., 2017",
        apa: "Bramer, W. M., Rethlefsen, M. L., Kleijnen, J., & Franco, O. H. (2017). Optimal database combinations for literature searches in systematic reviews: a prospective exploratory study. Systematic Reviews, 6(1), 245.",
        url: "https://doi.org/10.1186/s13643-017-0644-y"
      },
      {
        cite: "Duyx et al., 2017",
        apa: "Duyx, B., Urlings, M. J. E., Swaen, G. M. H., Bouter, L. M., & Zeegers, M. P. (2017). Scientific citations favor positive results: a systematic review and meta-analysis. Journal of Clinical Epidemiology, 88, 92–101.",
        url: "https://doi.org/10.1016/j.jclinepi.2017.06.002"
      },
      {
        cite: "EQUATOR Network, n.d.",
        apa: "EQUATOR Network. (n.d.). GAMER checklist. Retrieved December 30, 2026, from",
        url: "https://equator-network.org/reporting-guidelines/gamer/gamer-checklist.html"
      },
      {
        cite: "Es et al., 2024",
        apa: "Es, S., James, J., Espinosa Anke, L., & Schockaert, S. (2024). RAGAs: Automated Evaluation of Retrieval Augmented Generation. In Proceedings of the 18th Conference of the European Chapter of the Association for Computational Linguistics: System Demonstrations (pp. 150–158). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2024.eacl-demo.16"
      },
      {
        cite: "Gao et al., 2023",
        apa: "Gao, T., Yen, H., Yu, J., & Chen, D. (2023). Enabling large language models to generate text with citations. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing (pp. 6465–6488). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2023.emnlp-main.398"
      },
      {
        cite: "Karpukhin et al., 2020",
        apa: "Karpukhin, V., Oguz, B., Min, S., Lewis, P., Wu, L., Edunov, S., Chen, D., & Yih, W.-t. (2020). Dense Passage Retrieval for Open-Domain Question Answering. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP) (pp. 6769–6781). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2020.emnlp-main.550"
      },
      {
        cite: "Khraisha et al., 2024",
        apa: "Khraisha, Q., Put, S., Kappenberg, J., Warraitch, A., & Hadfield, K. (2024). Can large language models replace humans in systematic reviews? Evaluating GPT-4's efficacy in screening and extracting data from peer-reviewed and grey literature in multiple languages. Research Synthesis Methods, 15(4), 616–626.",
        url: "https://doi.org/10.1002/jrsm.1715"
      },
      {
        cite: "Lewis et al., 2020",
        apa: "Lewis, P., Perez, E., Piktus, A., Petroni, F., Karpukhin, V., Goyal, N., Küttler, H., Lewis, M., Yih, W., Rocktäschel, T., Riedel, S., & Kiela, D. (2020). Retrieval-augmented generation for knowledge-intensive NLP tasks. Advances in Neural Information Processing Systems, 33, 9459–9474.",
        url: "https://arxiv.org/abs/2005.11401"
      },
      {
        cite: "Liu et al., 2023",
        apa: "Liu, N., Zhang, T., & Liang, P. (2023). Evaluating Verifiability in Generative Search Engines. In Findings of the Association for Computational Linguistics: EMNLP 2023 (pp. 7001–7025). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2023.findings-emnlp.467"
      },
      {
        cite: "McGowan et al., 2016",
        apa: "McGowan, J., Sampson, M., Salzwedel, D. M., Cogo, E., Foerster, V., & Lefebvre, C. (2016). PRESS Peer Review of Electronic Search Strategies: 2015 Guideline Statement. Journal of Clinical Epidemiology, 75, 40–46.",
        url: "https://doi.org/10.1016/j.jclinepi.2016.01.021"
      },
      {
        cite: "Min et al., 2023",
        apa: "Min, S., Krishna, K., Lyu, X., Lewis, M., Yih, W.-t., Koh, P., Iyyer, M., Zettlemoyer, L., & Hajishirzi, H. (2023). FActScore: Fine-grained Atomic Evaluation of Factual Precision in Long Form Text Generation. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing (pp. 12076–12100). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2023.emnlp-main.741"
      },
      {
        cite: "Moher et al., 2015",
        apa: "Moher, D., Shamseer, L., Clarke, M., Ghersi, D., Liberati, A., Petticrew, M., Shekelle, P., Stewart, L. A., & PRISMA-P Group (2015). Preferred reporting items for systematic review and meta-analysis protocols (PRISMA-P) 2015 statement. Systematic Reviews, 4, 1.",
        url: "https://doi.org/10.1186/2046-4053-4-1"
      },
      {
        cite: "Niu et al., 2024",
        apa: "Niu, C., Wu, Y., Zhu, J., Xu, S., Shum, K., Zhong, R., Song, J., & Zhang, T. (2024). RAGTruth: A Hallucination Corpus for Developing Trustworthy Retrieval-Augmented Language Models. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers) (pp. 10862–10878). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2024.acl-long.585"
      },
      {
        cite: "Ouzzani et al., 2016",
        apa: "Ouzzani, M., Hammady, H., Fedorowicz, Z., & Elmagarmid, A. (2016). Rayyan-a web and mobile app for systematic reviews. Systematic Reviews, 5(1), 210.",
        url: "https://doi.org/10.1186/s13643-016-0384-4"
      },
      {
        cite: "Page et al., 2021",
        apa: "Page, M. J., McKenzie, J. E., Bossuyt, P. M., Boutron, I., Hoffmann, T. C., Mulrow, C. D., Shamseer, L., Tetzlaff, J. M., Akl, E. A., Brennan, S. E., Chou, R., Glanville, J., Grimshaw, J. M., Hróbjartsson, A., Lalu, M. M., Li, T., Loder, E. W., Mayo-Wilson, E., McDonald, S., . . . Moher, D. (2021). The PRISMA 2020 statement: An updated guideline for reporting systematic reviews. BMJ, 372, n71.",
        url: "https://doi.org/10.1136/bmj.n71"
      },
      {
        cite: "Rashkin et al., 2023",
        apa: "Rashkin, H., Nikolaev, V., Lamm, M., Aroyo, L., Collins, M., Das, D., Petrov, S., Tomar, G. S., Turc, I., & Reitter, D. (2023). Measuring Attribution in Natural Language Generation Models. Computational Linguistics, 49(4), 777–840.",
        url: "https://doi.org/10.1162/coli_a_00486"
      },
      {
        cite: "Rethlefsen et al., 2021",
        apa: "Rethlefsen, M. L., Kirtley, S., Waffenschmidt, S., Ayala, A. P., Moher, D., Page, M. J., Koffel, J. B., & PRISMA-S Group. (2021). PRISMA-S: An extension to the PRISMA statement for reporting literature searches in systematic reviews. Systematic Reviews, 10, Article 39.",
        url: "https://doi.org/10.1186/s13643-020-01542-z"
      },
      {
        cite: "Sandve et al., 2013",
        apa: "Sandve, G. K., Nekrutenko, A., Taylor, J., & Hovig, E. (2013). Ten simple rules for reproducible computational research. PLOS Computational Biology, 9(10), Article e1003285.",
        url: "https://doi.org/10.1371/journal.pcbi.1003285"
      },
      {
        cite: "Swab, 2026",
        apa: "Swab, M. (2026). Comparing the performance of narrow vs. broad search strategies when using machine learning-based software for title/abstract screening. Journal of The Medical Library Association : JMLA, 114(2), 105–115.",
        url: "https://doi.org/10.5195/jmla.2026.2286"
      },
      {
        cite: "van de Schoot et al., 2021",
        apa: "van de Schoot, R., de Bruin, J., Schram, R., Zahedi, P., de Boer, J., Weijdema, F., Kramer, B., Huijts, M., Hoogerwerf, M., Ferdinands, G., Harkema, A., Willemsen, J., Ma, Y., Fang, Q., Hindriks, S., Tummers, L., & Oberski, D. L. (2021). An open source machine learning framework for efficient and transparent systematic reviews. Nature Machine Intelligence, 3(2), 125–133.",
        url: "https://doi.org/10.1038/s42256-020-00287-7"
      },
      {
        cite: "Wei et al., 2026",
        apa: "Wei, Z., Ngongoma, L., Cols, J., Bogdan, A. L., Lin, A., Zhang, C., Su, Y., de Jesus Ximenes, N., Zhu, C., Ackerman, Y., Bullock, H. L., Hu, J., & Su, Y. (2026). Artificial Intelligence (AI) Readiness to Support Evidence Synthesis by Workflow: Findings From a Review of Reviews. Campbell Systematic Reviews, 22(2), 18911803261454702.",
        url: "https://doi.org/10.1177/18911803261454702"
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
      "retrieval-augmented-generation-rag",
      "systematic-literature-review",
      "prisma-2020-statement",
      "prisma-s-search-reporting",
      "prisma-p-protocol",
      "asreview",
      "rayyan-screening",
      "press-2015-search-peer-review",
      "factscore",
      "ais-attribution",
      "ragas-evaluation",
      "ragtruth-corpus",
      "diagnostic-sensitivity",
      "alce-citations",
      "active-learning-screening-tfidf"
    ],
    relatedArticleIds: ["ai-art-03", "ai-art-05", "ai-art-06"],
    actionLabHref: "/research-lab",
    actionLabLabel: {
      vi: "Phòng thực hành tổng quan",
      en: "Review lab",
      zh: "综述实验室"
    }
  },
  {
    id: "ai-art-05",
    slug: "hieu-ung-lost-in-the-middle-va-chien-luoc-batching-llm",
    category: "ai-prompt-design",
    paradigm: "foundations",
    level: "masters",
    readingTimeMin: 20,
    publishedAt: "2026-12-24",
    updatedAt: "2026-12-30",
    title: {
      vi: "Đọc 50 bài bằng AI mà không bỏ quên bằng chứng ở giữa",
      en: "How to check for missed evidence across 50 papers",
      zh: "阅读50篇论文时如何检查中段遗漏"
    },
    keywords: {
      vi: "ngữ cảnh dài, vị trí, truy xuất, chia lô, độ bao phủ",
      en: "long context, position, retrieval, batching, coverage",
      zh: "长上下文, 位置, 检索, 分批, 覆盖"
    },
    revisionNote: {
      vi: "Đã thay khuyến nghị chia lô cố định bằng phép thử theo vị trí.",
      en: "Replaced a fixed batch recommendation with a position test.",
      zh: "以位置测试替代固定分批建议。"
    },
    abstractSummary: {
      vi: "Một tổng hợp 50 bài dẫn đủ hai nghiên cứu đầu và cuối nhưng bỏ qua ngoại lệ ở bài 25. Có thể mô hình bỏ sót vì vị trí, cũng có thể phần phụ lục đã mất khi chuyển PDF thành văn bản. Cần loại trừ nguyên nhân thứ hai trước.",
      en: "A synthesis cites the first and last studies but loses an exception in paper 25. Check whether PDF extraction dropped its appendix before blaming position.",
      zh: "综述引用了首尾研究，却漏掉第25篇的例外。先检查文本提取是否丢失附录，再判断是否与位置有关。"
    },
    directAnswer: {
      vi: "Cửa sổ ngữ cảnh cho biết lượng văn bản có thể đưa vào một lượt. Muốn biết mô hình có dùng được phần giữa hay không, hãy di chuyển cùng một bằng chứng qua nhiều vị trí và đo tỷ lệ tìm đúng trước khi chọn cách chia lô.",
      en: "Context length describes input capacity. To test whether a model uses the middle, move identical evidence between positions and measure retrieval before choosing a batch size.",
      zh: "上下文长度表示输入容量。将同一证据放在不同位置并测量找回率，再确定分批大小。"
    },
    executiveTakeaways: [
      {
        vi: "Đo bằng chứng tìm đúng ở từng vị trí.",
        en: "Measure retrieval by position.",
        zh: "分位置测量检索。"
      },
      {
        vi: "Đổi một yếu tố trong mỗi lần thử.",
        en: "Change one factor at a time.",
        zh: "每次改变一个因素。"
      },
      {
        vi: "Kiểm tra lại sau khi ghép các lô.",
        en: "Audit the merged output.",
        zh: "复核合并结果。"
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
            vi: "Trước khi đọc",
            en: "Before reading",
            zh: "阅读前"
          },
          {
            vi: "Mất bảng khi tách chữ",
            en: "Lost tables",
            zh: "表格丢失"
          },
          {
            vi: "Kiểm tra phụ lục",
            en: "Inspect appendices",
            zh: "检查附录"
          }
        ],
        [
          {
            vi: "Trong từng lô",
            en: "Per batch",
            zh: "批内"
          },
          {
            vi: "Nhầm đơn vị đo",
            en: "Unit mismatch",
            zh: "单位错配"
          },
          {
            vi: "Giữ mã và đơn vị",
            en: "Preserve IDs and units",
            zh: "保留编号和单位"
          }
        ],
        [
          {
            vi: "Khi ghép",
            en: "Merge",
            zh: "合并时"
          },
          {
            vi: "Đếm trùng mẫu",
            en: "Double counting",
            zh: "重复计数"
          },
          {
            vi: "Đếm mã thiếu và trùng",
            en: "Count missing and duplicate IDs",
            zh: "统计缺失和重复"
          }
        ]
      ]
    },
    sections: [
      {
        id: "evidence",
        heading: {
          vi: "Dung lượng đầu vào và trí nhớ theo vị trí",
          en: "Input capacity and position effects",
          zh: "输入容量与位置效应"
        },
        leadAnswer: {
          vi: "Hiệu ứng vị trí là chênh lệch hiệu suất khi thông tin cần tìm đổi vị trí trong đầu vào. Muốn tách nó khỏi độ khó của tài liệu, phải dùng lại cùng câu hỏi, cùng bằng chứng và cùng tập đoạn gây nhiễu.",
          en: "A position effect is a performance change when evidence moves within an input. Hold the question, target and distractor set fixed to separate position from difficulty.",
          zh: "位置效应指目标信息移动后表现发生变化。固定问题、目标和干扰段落，以排除难度差异。"
        },
        paragraphs: [
          {
            vi: "Ở bài toán hỏi đáp nhiều tài liệu và tìm giá trị theo khóa, nhiều mô hình được thử đạt kết quả tốt hơn khi thông tin nằm gần đầu hoặc cuối. Mức suy giảm phụ thuộc mô hình và tác vụ (Liu et al., 2024).",
            en: "On multi-document questions and key–value retrieval, tested models often performed better near the edges. The size of the decline depended on model and task (Liu et al., 2024).",
            zh: "在多文档问答与键值检索中，受测模型常在首尾表现较好，降幅取决于模型和任务。 (Liu et al., 2024)"
          },
          {
            vi: "Thứ tự ví dụ trong prompt cũng có thể đổi kết quả phân loại. Khi vừa chuyển tài liệu vừa đảo ví dụ, ta không biết thay đổi nào gây ra chênh lệch. Hãy kiểm tra hai yếu tố riêng (Lu et al., 2022).",
            en: "Demonstration order can also change classification. Moving documents and shuffling examples together confounds the test. Change one factor at a time (Lu et al., 2022).",
            zh: "提示示例顺序也可改变分类。文档位置与示例顺序同时变化会混淆结果，应分别测试。 (Lu et al., 2022)"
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
          vi: "Với 10 câu có đáp án đã kiểm tra, mô hình tìm đúng cả giá trị lẫn mã nguồn ở 9 câu khi đặt đầu, 6 khi đặt giữa và 8 khi đặt cuối. Chênh lệch đầu và giữa là 30 điểm phần trăm. Đây là dấu hiệu cần kiểm tra thêm trên mẫu lớn hơn.",
          en: "For ten verified questions, value and source are both right on nine at the start, six in the middle and eight at the end. The 30 percentage point start–middle gap warrants a larger test.",
          zh: "10题中数值和来源均正确的题数在首、中、尾分别为9、6、8。首中相差30个百分点，需扩大测试。"
        },
        paragraphs: [
          {
            vi: "Để biết lỗi phát sinh ở đâu, lưu hai điểm kiểm tra. Nếu bài 25 đã có trong bảng từng lô mà biến mất ở đoạn kết, sửa bước tổng hợp. Nếu ngay từ đầu bảng không có dòng 25, chạy lại khâu trích xuất. Đổi kích thước lô chưa chắc sửa được lỗi thứ nhất.",
            en: "Use two checkpoints. If paper 25 appears in its batch table but vanishes in the conclusion, repair synthesis. If its row is already missing, rerun extraction. Batch size alone may not fix synthesis.",
            zh: "设两个检查点。第25篇在批内表中却未进入结论时修正汇总；表内已缺失时重做提取。修改批量未必解决汇总问题。"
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
          vi: "Thử chia 50 bài thành 5 lô, mỗi bài một dòng gồm mã, mẫu, kết quả, đơn vị và ngoại lệ. Khi ghép, đối chiếu đủ 50 mã trước khi tổng hợp. Dùng lại cùng bộ câu hỏi cho phương án đọc một lượt để so sánh.",
          en: "Try five batches of ten. Record an ID, sample, result, unit and exception per paper. Reconcile all 50 IDs before synthesis. Compare a single pass on the same questions.",
          zh: "试分为5批，每篇记录编号、样本、结果、单位和例外。核齐50个编号后汇总，并用相同问题比较一次性阅读。"
        },
        paragraphs: [
          {
            vi: "Chia nhỏ có thể làm mất quan hệ giữa các bài. Nếu hai báo cáo dùng chung mẫu, liên kết bằng mã nghiên cứu trước khi đếm số bằng chứng độc lập. Lưu cả lỗi phát sinh khi ghép.",
            en: "Batching can hide links across papers. Link shared samples by study ID before counting independent evidence, and log merge errors.",
            zh: "分批可能拆散相关报告。按研究编号关联重复样本，记录合并错误。"
          }
        ]
      },
      {
        id: "reporting",
        heading: {
          vi: "Phân biệt lỗi tìm với lỗi viết",
          en: "Separating retrieval from writing errors",
          zh: "区分检索与写作错误"
        },
        leadAnswer: {
          vi: "Nếu có bộ truy xuất đứng trước mô hình sinh, một bài có thể biến mất ngay khi hệ thống chọn đoạn. Phân biệt hai bước theo kiến trúc RAG rồi kiểm tra độ đúng của từng trích dẫn trong câu trả lời (Gao et al., 2023; Lewis et al., 2020).",
          en: "With a retriever upstream, a study can disappear during passage selection. Separate the stages of RAG and evaluate citation support in the answer (Gao et al., 2023; Lewis et al., 2020).",
          zh: "加入检索器后，研究可能在选段时消失。分开检索和生成阶段，再核查回答中的引文支持。 (Gao et al., 2023; Lewis et al., 2020)"
        },
        paragraphs: [
          {
            vi: "Lưu danh sách mã của ba tập gồm bài đầu vào, đoạn được chọn và bài được nhắc trong kết quả. Nếu mã có ở tập đầu và cuối nhưng vắng trong tập giữa, hãy truy lại đường dẫn nguồn. Câu trả lời có thể đã lấy thông tin từ bản tóm tắt thứ cấp hoặc gán nhầm mã.",
            en: "Save IDs at input, retrieval and output. When an ID appears at input and output but not in retrieved passages, trace the path. A secondary summary or a mismatched ID could explain it.",
            zh: "保存输入、检索与输出三个编号集合。若编号在首尾出现却未被检索，应追查二手摘要或错配编号。"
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
          vi: "Chọn kích thước lô theo số bằng chứng truy ngược được và chi phí kiểm tra. Không có căn cứ từ phép thử nhỏ này để ấn định mười bài cho mọi dự án.",
          en: "Select batches by traceable evidence and review cost. This pilot cannot establish ten papers as a universal size.",
          zh: "根据可追溯证据和复核成本选择批量，不能把十篇定为通用标准。"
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
        vi: "Với [lô có mã], trả một dòng cho mỗi mã, kèm giá trị, đơn vị, ngoại lệ và vị trí. Ghi rõ mã không tìm thấy kết quả.",
        en: "Return one row per [batch ID], with value, unit, exception and location. Mark missing results.",
        zh: "为每个编号返回一行，含数值、单位、例外和位置，标注缺失。"
      },
      hitlCheck: {
        vi: "Đối chiếu từng kết quả với dữ liệu đầu vào. Ghi lại lỗi và quyết định sửa của người phụ trách.",
        en: "Check each result against the inputs. Record errors and the responsible person’s corrections.",
        zh: "逐项核对输入，记录错误和负责人作出的修正。"
      }
    },
    checklist: [
      {
        vi: "Kiểm tra phụ lục",
        en: "Inspect appendices",
        zh: "检查附录"
      },
      {
        vi: "Giữ mã và đơn vị",
        en: "Preserve IDs and units",
        zh: "保留编号和单位"
      },
      {
        vi: "Đếm mã thiếu và trùng",
        en: "Count missing and duplicate IDs",
        zh: "统计缺失和重复"
      }
    ],
    faq: [
      {
        q: {
          vi: "Đủ mã là đủ bằng chứng?",
          en: "All IDs present?",
          zh: "编号齐全就够吗？"
        },
        a: {
          vi: "Còn phải so nội dung với bản gốc.",
          en: "Check extracted values too.",
          zh: "仍要核对数值。"
        }
      },
      {
        q: {
          vi: "Xử lý bảng dài?",
          en: "Long tables?",
          zh: "长表如何处理？"
        },
        a: {
          vi: "Giữ tiêu đề cột và chú thích cùng dữ liệu.",
          en: "Keep headings and notes with rows.",
          zh: "保留表头和脚注。"
        }
      },
      {
        q: {
          vi: "Có cần chạy lại?",
          en: "When to retest?",
          zh: "何时重测？"
        },
        a: {
          vi: "Có khi đổi mô hình hoặc cách tách tệp.",
          en: "After model or extraction changes.",
          zh: "更换模型或提取方式后。"
        }
      }
    ],
    keyReferences: [
      {
        cite: "Bai et al., 2024",
        apa: "Bai, Y., Lv, X., Zhang, J., Lyu, H., Tang, J., Huang, Z., Du, Z., Liu, X., Zeng, A., Hou, L., Dong, Y., Tang, J., & Li, J. (2024). LongBench: A Bilingual, Multitask Benchmark for Long Context Understanding. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers) (pp. 3119–3137). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2024.acl-long.172"
      },
      {
        cite: "Banerjee et al., 2026",
        apa: "Banerjee, D., Aijaz, O., Tabassum, A., Xie, Z., Nakov, P., & Stoyanov, V. (2026). The Bottleneck Is Retrieval, Not Reading: Diagnosing Evidence-Based Generation with RAG for Long Context Question Answering. In Findings of the Association for Computational Linguistics: EMNLP 2026 (pp. 47578–47613). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/2026.findings-emnlp.2222"
      },
      {
        cite: "Chatterjee et al., 2024",
        apa: "Chatterjee, A., Renduchintala, H. S. V. N. S. K., Bhatia, S., & Chakraborty, T. (2024). POSIX: A Prompt Sensitivity Index For Large Language Models. In Findings of the Association for Computational Linguistics: EMNLP 2024 (pp. 14550–14565). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2024.findings-emnlp.852"
      },
      {
        cite: "EQUATOR Network, n.d.",
        apa: "EQUATOR Network. (n.d.). GAMER checklist. Retrieved December 30, 2026, from",
        url: "https://equator-network.org/reporting-guidelines/gamer/gamer-checklist.html"
      },
      {
        cite: "Es et al., 2024",
        apa: "Es, S., James, J., Espinosa Anke, L., & Schockaert, S. (2024). RAGAs: Automated Evaluation of Retrieval Augmented Generation. In Proceedings of the 18th Conference of the European Chapter of the Association for Computational Linguistics: System Demonstrations (pp. 150–158). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2024.eacl-demo.16"
      },
      {
        cite: "Fabbri et al., 2021",
        apa: "Fabbri, A. R., Kryściński, W., McCann, B., Xiong, C., Socher, R., & Radev, D. (2021). SummEval: Re-evaluating Summarization Evaluation. Transactions of the Association for Computational Linguistics, 9, 391–409.",
        url: "https://doi.org/10.1162/tacl_a_00373"
      },
      {
        cite: "Gao et al., 2023",
        apa: "Gao, T., Yen, H., Yu, J., & Chen, D. (2023). Enabling large language models to generate text with citations. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing (pp. 6465–6488). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2023.emnlp-main.398"
      },
      {
        cite: "Karpukhin et al., 2020",
        apa: "Karpukhin, V., Oguz, B., Min, S., Lewis, P., Wu, L., Edunov, S., Chen, D., & Yih, W.-t. (2020). Dense Passage Retrieval for Open-Domain Question Answering. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP) (pp. 6769–6781). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2020.emnlp-main.550"
      },
      {
        cite: "Lewis et al., 2020",
        apa: "Lewis, P., Perez, E., Piktus, A., Petroni, F., Karpukhin, V., Goyal, N., Küttler, H., Lewis, M., Yih, W., Rocktäschel, T., Riedel, S., & Kiela, D. (2020). Retrieval-augmented generation for knowledge-intensive NLP tasks. Advances in Neural Information Processing Systems, 33, 9459–9474.",
        url: "https://arxiv.org/abs/2005.11401"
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
        cite: "Maynez et al., 2020",
        apa: "Maynez, J., Narayan, S., Bohnet, B., & McDonald, R. (2020). On Faithfulness and Factuality in Abstractive Summarization. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics (pp. 1906–1919). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2020.acl-main.173"
      },
      {
        cite: "Min et al., 2023",
        apa: "Min, S., Krishna, K., Lyu, X., Lewis, M., Yih, W.-t., Koh, P., Iyyer, M., Zettlemoyer, L., & Hajishirzi, H. (2023). FActScore: Fine-grained Atomic Evaluation of Factual Precision in Long Form Text Generation. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing (pp. 12076–12100). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2023.emnlp-main.741"
      },
      {
        cite: "Min et al., 2022",
        apa: "Min, S., Lyu, X., Holtzman, A., Artetxe, M., Lewis, M., Hajishirzi, H., & Zettlemoyer, L. (2022). Rethinking the Role of Demonstrations: What Makes In-Context Learning Work? In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing (pp. 11048–11064). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2022.emnlp-main.759"
      },
      {
        cite: "Page et al., 2021",
        apa: "Page, M. J., McKenzie, J. E., Bossuyt, P. M., Boutron, I., Hoffmann, T. C., Mulrow, C. D., Shamseer, L., Tetzlaff, J. M., Akl, E. A., Brennan, S. E., Chou, R., Glanville, J., Grimshaw, J. M., Hróbjartsson, A., Lalu, M. M., Li, T., Loder, E. W., Mayo-Wilson, E., McDonald, S., . . . Moher, D. (2021). The PRISMA 2020 statement: An updated guideline for reporting systematic reviews. BMJ, 372, n71.",
        url: "https://doi.org/10.1136/bmj.n71"
      },
      {
        cite: "Pandia & Ettinger, 2021",
        apa: "Pandia, L., & Ettinger, A. (2021). Sorting through the noise: Testing robustness of information processing in pre-trained language models. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing (pp. 1583–1596). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2021.emnlp-main.119"
      },
      {
        cite: "Plank, 2022",
        apa: "Plank, B. (2022). The “problem” of human label variation: On ground truth in data, modeling and evaluation. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing (pp. 10671–10682). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2022.emnlp-main.731"
      },
      {
        cite: "Rahimi et al., 2025",
        apa: "Rahimi, E., Sajjad, H., Rosati, D., Badawi, A., Dolatabadi, E., & Rudzicz, F. (2025). Not Lost After All: How Cross-Encoder Attribution Challenges Position Bias Assumptions in LLM Summarization. In Findings of the Association for Computational Linguistics: EMNLP 2025 (pp. 15625–15641). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2025.findings-emnlp.846"
      },
      {
        cite: "Rashkin et al., 2023",
        apa: "Rashkin, H., Nikolaev, V., Lamm, M., Aroyo, L., Collins, M., Das, D., Petrov, S., Tomar, G. S., Turc, I., & Reitter, D. (2023). Measuring Attribution in Natural Language Generation Models. Computational Linguistics, 49(4), 777–840.",
        url: "https://doi.org/10.1162/coli_a_00486"
      },
      {
        cite: "Ribeiro et al., 2020",
        apa: "Ribeiro, M. T., Wu, T., Guestrin, C., & Singh, S. (2020). Beyond Accuracy: Behavioral Testing of NLP Models with CheckList. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics (pp. 4902–4912). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2020.acl-main.442"
      },
      {
        cite: "Sandve et al., 2013",
        apa: "Sandve, G. K., Nekrutenko, A., Taylor, J., & Hovig, E. (2013). Ten simple rules for reproducible computational research. PLOS Computational Biology, 9(10), Article e1003285.",
        url: "https://doi.org/10.1371/journal.pcbi.1003285"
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
      "lost-in-the-middle-llm-context",
      "longbench",
      "summeval",
      "checklist-nlp",
      "ais-attribution",
      "alce-citations",
      "ragas-evaluation",
      "large-language-models-in-research",
      "gamer-checklist"
    ],
    relatedArticleIds: ["ai-art-04", "ai-art-06", "ai-art-03"],
    actionLabHref: "/ai-nghien-cuu/prompt",
    actionLabLabel: {
      vi: "Thư viện prompt",
      en: "Prompt library",
      zh: "提示词库"
    }
  },
  {
    id: "ai-art-06",
    slug: "prompt-engineering-chuan-khoa-hoc-zero-shot-few-shot-rubric",
    category: "ai-prompt-design",
    paradigm: "foundations",
    level: "undergrad",
    readingTimeMin: 20,
    publishedAt: "2026-12-25",
    updatedAt: "2026-12-30",
    title: {
      vi: "Kiểm thử prompt học thuật bằng những trường hợp dễ phân loại sai",
      en: "Testing academic prompts on difficult cases",
      zh: "用易错案例测试学术提示词"
    },
    keywords: {
      vi: "prompt, ví dụ mẫu, tiêu chí, tập kiểm tra, tái lập",
      en: "prompt, demonstrations, rubric, test set, reproducibility",
      zh: "提示词, 示例, 评分规则, 测试集, 可复现性"
    },
    revisionNote: {
      vi: "Đã chuyển từ công thức prompt cố định sang so sánh trên tập kiểm tra độc lập.",
      en: "Replaced a fixed prompt recipe with held-out evaluation.",
      zh: "以独立测试取代固定提示模板。"
    },
    abstractSummary: {
      vi: "Khi sàng lọc, một bài bị loại nhầm có thể biến mất khỏi toàn bộ tổng quan. Một bài giữ thừa thường chỉ làm tăng thời gian đọc. Cách chấm cần thể hiện sự khác nhau này.",
      en: "A false exclusion can remove a study from a review. A false inclusion often costs another reading. Scoring should reflect that asymmetry.",
      zh: "误排可能让研究从综述中消失，误留往往只增加阅读时间。评分应反映这种差异。"
    },
    directAnswer: {
      vi: "Muốn so sánh hai prompt, hãy cố định nhiệm vụ, dữ liệu kiểm tra và cách chấm. Chạy bản chỉ có chỉ dẫn trước, sau đó thêm ví dụ hoặc tiêu chí. Chọn bản giảm loại lỗi gây hại cho nghiên cứu, kể cả khi độ chính xác chung bằng nhau.",
      en: "Fix the task, test data and scoring. Start with instructions alone, then add examples or a rubric. When overall accuracy ties, prefer the version reducing the errors most costly to the study.",
      zh: "固定任务、测试数据和评分。先测试纯指令，再添加示例或规则。总准确率相同时优先减少代价最高的错误。"
    },
    executiveTakeaways: [
      {
        vi: "Tách dữ liệu dùng để sửa prompt khỏi dữ liệu chấm.",
        en: "Separate prompt tuning from testing.",
        zh: "分开调试与测试数据。"
      },
      {
        vi: "Độ đúng chung có thể che lỗi bỏ sót.",
        en: "Overall accuracy can hide misses.",
        zh: "总体准确率可能掩盖漏选。"
      },
      {
        vi: "Lưu cả kết quả bất lợi cho phương án đã chọn.",
        en: "Preserve unfavorable results too.",
        zh: "保留不利结果。"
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
            vi: "Thiết kế",
            en: "Design",
            zh: "设计"
          },
          {
            vi: "Bỏ sót bài đủ điều kiện",
            en: "Missed studies",
            zh: "漏掉合格研究"
          },
          {
            vi: "Chốt chi phí lỗi",
            en: "Specify error costs",
            zh: "确定错误代价"
          }
        ],
        [
          {
            vi: "Thử nghiệm",
            en: "Test",
            zh: "测试"
          },
          {
            vi: "Ví dụ lộ đáp án",
            en: "Example leakage",
            zh: "示例泄漏"
          },
          {
            vi: "Tách tập kiểm tra",
            en: "Isolate test records",
            zh: "隔离测试集"
          }
        ],
        [
          {
            vi: "Báo cáo",
            en: "Report",
            zh: "报告"
          },
          {
            vi: "Che mất ca chưa rõ",
            en: "Hidden abstentions",
            zh: "隐藏待审案例"
          },
          {
            vi: "Tách lỗi bỏ sót và giữ thừa",
            en: "Separate misses and extras",
            zh: "分列漏选和误留"
          }
        ]
      ]
    },
    sections: [
      {
        id: "evidence",
        heading: {
          vi: "Chọn thước đo theo hậu quả của lỗi",
          en: "Scoring by the cost of errors",
          zh: "按错误代价评分"
        },
        leadAnswer: {
          vi: "Zero-shot mô tả nhiệm vụ mà không minh họa đáp án. Few-shot thêm các cặp đầu vào và nhãn. Rubric xác định ranh giới giữa các nhãn. Có thể dùng rubric với cả hai cách, vì tiêu chí và ví dụ giải quyết hai vấn đề khác nhau (Brown et al., 2020).",
          en: "Zero-shot prompting describes the task without showing an example answer. Few-shot prompting adds input–label pairs. A rubric defines the boundaries between labels. It can accompany either approach because criteria and examples address different problems (Brown et al., 2020).",
          zh: "零样本提示描述任务而不展示示范答案。少样本提示增加输入与标签的配对示例。评分细则界定标签之间的边界。两种方式都可以配合评分细则使用，因为标准与示例解决的是不同问题 (Brown et al., 2020)。"
        },
        paragraphs: [
          {
            vi: "Trong thử nghiệm phân loại, đổi thứ tự cùng một nhóm ví dụ có thể làm thay đổi kết quả. Vì vậy, nếu bản B chỉ thắng với một thứ tự, nên thử thêm các hoán vị trước khi kết luận (Lu et al., 2022).",
            en: "Reordering the same demonstrations changed classification performance in experiments. A win under one ordering merits checks under other permutations (Lu et al., 2022).",
            zh: "研究发现仅改变示例顺序即可改变分类效果。若只在一种排序下胜出，应测试其他排列。 (Lu et al., 2022)"
          },
          {
            vi: "Kết quả khả quan của ví dụ giải từng bước trên bài toán số học và suy luận ký hiệu không chứng minh mô hình đọc đúng một bài báo. Khi chấm sàng lọc, hãy yêu cầu vị trí bằng chứng để kiểm tra độc lập (Wei et al., 2022).",
            en: "Improvements from worked examples on arithmetic and symbolic tasks do not establish accurate paper screening. Request an independently checkable evidence location (Wei et al., 2022).",
            zh: "分步示例在算术与符号任务上的改善不能证明筛选准确。应索取可独立核对的证据位置。 (Wei et al., 2022)"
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
          vi: "Trong 40 hồ sơ có 8 bài đủ điều kiện. A bỏ sót 3 bài và giữ thừa 1, B bỏ sót 1 và giữ thừa 3. Cả hai đúng 36/40. Độ nhạy tăng từ 5/8 lên 7/8, đổi lại nhóm phải đọc thêm hai bài không phù hợp.",
          en: "Among 40 records, eight qualify. A misses three and retains one extra. B misses one and retains three extra. Both score 36/40. Sensitivity rises from 5/8 to 7/8 at the cost of two more ineligible reads.",
          zh: "40条中8条合格。甲漏3误留1，乙漏1误留3。均答对36条，但敏感度从5/8升至7/8，代价是多审两条不合格记录。"
        },
        paragraphs: [
          {
            vi: "Để cô lập hiệu quả của rubric, so bản A chỉ có yêu cầu với bản B thêm tiêu chí nhưng giữ nguyên ví dụ. Sau đó thử bản C thêm một ví dụ sát ngưỡng. Nếu đổi cả tiêu chí lẫn ví dụ ngay từ đầu, kết quả chỉ cho phép so hai gói hướng dẫn.",
            en: "To isolate the effect of a rubric, compare A, which gives only the instructions, with B, which adds criteria while holding examples fixed. Then try C, adding one borderline example. Changing both criteria and examples from the outset lets you compare only the two instruction packages.",
            zh: "为了单独考察评分细则的作用，比较仅给出要求的 A 版和在示例不变的情况下增加标准的 B 版。再试 C 版，增加一个接近判定边界的例子。若一开始就同时修改标准和示例，结果只能用于比较两套整体指令。"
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
          vi: "Tách tập phát triển khỏi tập kiểm tra. Trên tập phát triển, viết riêng quy tắc cho trường hợp thiếu tuổi hoặc thiếu thời gian theo dõi. Khóa phiên bản prompt rồi chấm tập còn lại. Lưu cả lần chạy thất bại.",
          en: "Separate development and test records. Define how missing age or follow-up affects the label during development. Freeze the prompt before testing and keep unsuccessful runs.",
          zh: "分开开发集和测试集。开发时规定年龄或随访缺失的处理，测试前冻结提示词并保留失败记录。"
        },
        paragraphs: [
          {
            vi: "Nếu dùng lỗi trên tập kiểm tra để sửa prompt, tập đó đã tham gia phát triển. Cần một tập khác để đánh giá bản sửa hoặc ghi rõ kết quả chỉ có tính thăm dò.",
            en: "Once test errors guide edits, those records are development data. Evaluate on fresh records or label results exploratory.",
            zh: "据测试错误改写提示后，原测试集已参与开发。另取样本评估或标明探索性质。"
          }
        ]
      },
      {
        id: "reporting",
        heading: {
          vi: "Viết hồ sơ để người khác thử lại",
          en: "Keeping a reusable test record",
          zh: "保留可重复测试的记录"
        },
        leadAnswer: {
          vi: "GAMER đặt câu hỏi về kỹ thuật prompting và cách xác minh đầu ra. Với công việc tính toán, Sandve và cộng sự nhấn mạnh lưu phiên bản phần mềm. Có thể kết hợp hai yêu cầu trong nhật ký thử nghiệm prompt (EQUATOR Network, n.d.; Sandve et al., 2013).",
          en: "GAMER addresses prompting and output verification. Sandve and colleagues emphasize software version archiving. Combine them in the experiment log (EQUATOR Network, n.d.; Sandve et al., 2013).",
          zh: "GAMER关注提示方法与输出核查，计算研究指南强调归档软件版本。可合并到试验日志中。 (EQUATOR Network, n.d.; Sandve et al., 2013)"
        },
        paragraphs: [
          {
            vi: "Lưu nguyên chỉ dẫn, thứ tự ví dụ, tên mô hình hiển thị, ngày, tham số có thể điều chỉnh và hàm chấm. Đối với dịch vụ không công khai phiên bản nền, ghi rõ giới hạn đó. Khi kết quả thay đổi, chạy lại một số hồ sơ mốc trước khi kết luận lời nhắc mới tốt hơn.",
            en: "Save the exact instructions, example order, displayed model name, date, adjustable parameters and scoring function. If a service does not disclose the underlying version, state that limitation. When results change, rerun several benchmark records before concluding that the new prompt is better.",
            zh: "保存完整指令、示例顺序、显示的模型名称、日期、可调参数和评分函数。若服务商不公开底层版本，请说明这一限制。结果变化时，应先重跑若干基准记录，再判断新提示词是否更好。"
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
          vi: "Chọn prompt theo chi phí sai sót đã định trước. Báo cáo riêng số hồ sơ chuyển người đọc vì thiếu dữ kiện để tránh che giấu sai số trong nhóm chưa quyết định.",
          en: "Choose the prompt according to error costs specified in advance. Report separately how many records were referred to human readers because of missing information, so that errors among undecided cases remain visible.",
          zh: "根据事先确定的错误代价选择提示词。单独报告有多少记录因信息不足转交人工阅读，以免掩盖未决组中的错误。"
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
        vi: "Áp dụng [tiêu chí] cho [tóm tắt]. Trả một nhãn giữ, loại hoặc cần đọc thêm, kèm câu bằng chứng và tiêu chí liên quan. Không suy đoán tuổi.",
        en: "Apply [criteria] to [abstract]. Return include, exclude or review with the evidence sentence and rule. Do not infer age.",
        zh: "按标准给摘要标注纳入、排除或待审，附原句与规则，勿推测年龄。"
      },
      hitlCheck: {
        vi: "Đối chiếu từng kết quả với dữ liệu đầu vào. Ghi lại lỗi và quyết định sửa của người phụ trách.",
        en: "Check each result against the inputs. Record errors and the responsible person’s corrections.",
        zh: "逐项核对输入，记录错误和负责人作出的修正。"
      }
    },
    checklist: [
      {
        vi: "Chốt chi phí lỗi",
        en: "Specify error costs",
        zh: "确定错误代价"
      },
      {
        vi: "Tách tập kiểm tra",
        en: "Isolate test records",
        zh: "隔离测试集"
      },
      {
        vi: "Tách lỗi bỏ sót và giữ thừa",
        en: "Separate misses and extras",
        zh: "分列漏选和误留"
      }
    ],
    faq: [
      {
        q: {
          vi: "Bao nhiêu ví dụ?",
          en: "How many examples?",
          zh: "多少示例？"
        },
        a: {
          vi: "Chọn theo lỗi trên tập phát triển.",
          en: "Use development errors to decide.",
          zh: "根据开发集错误决定。"
        }
      },
      {
        q: {
          vi: "Thiếu tuổi có loại?",
          en: "Missing age?",
          zh: "缺年龄就排除吗？"
        },
        a: {
          vi: "Tra quy tắc đã định cho dữ liệu thiếu.",
          en: "Apply the prespecified missing-data rule.",
          zh: "按预设缺失规则处理。"
        }
      },
      {
        q: {
          vi: "Chỉ lưu bản tốt nhất?",
          en: "Keep only the winner?",
          zh: "只存最佳版？"
        },
        a: {
          vi: "Lưu các bản so sánh để giải thích lựa chọn.",
          en: "Retain comparisons to justify selection.",
          zh: "保留比较记录。"
        }
      }
    ],
    keyReferences: [
      {
        cite: "Brown et al., 2020",
        apa: "Brown, T. B., Mann, B., Ryder, N., Subbiah, M., Kaplan, J., Dhariwal, P., Neelakantan, A., Shyam, P., Sastry, G., Askell, A., Agarwal, S., Herbert-Voss, A., Krueger, G., Henighan, T., Child, R., Ramesh, A., Ziegler, D. M., Wu, J., Winter, C., . . . Amodei, D. (2020). Language models are few-shot learners. Advances in Neural Information Processing Systems, 33, 1877–1901.",
        url: "https://arxiv.org/abs/2005.14165"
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
        cite: "Gilardi et al., 2023",
        apa: "Gilardi, F., Alizadeh, M., & Kubli, M. (2023). ChatGPT outperforms crowd workers for text-annotation tasks. Proceedings of the National Academy of Sciences, 120(30), e2305016120.",
        url: "https://doi.org/10.1073/pnas.2305016120"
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
        cite: "Khraisha et al., 2024",
        apa: "Khraisha, Q., Put, S., Kappenberg, J., Warraitch, A., & Hadfield, K. (2024). Can large language models replace humans in systematic reviews? Evaluating GPT-4's efficacy in screening and extracting data from peer-reviewed and grey literature in multiple languages. Research Synthesis Methods, 15(4), 616–626.",
        url: "https://doi.org/10.1002/jrsm.1715"
      },
      {
        cite: "Liu et al., 2025",
        apa: "Liu, H., Wang, W., Sun, H., Tian, C. X., Kong, C., Dong, X., & Li, H. (2025). Unraveling the Mechanics of Learning-Based Demonstration Selection for In-Context Learning. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers) (pp. 2623–2641). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2025.acl-long.132"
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
        cite: "Min et al., 2023",
        apa: "Min, S., Krishna, K., Lyu, X., Lewis, M., Yih, W.-t., Koh, P., Iyyer, M., Zettlemoyer, L., & Hajishirzi, H. (2023). FActScore: Fine-grained Atomic Evaluation of Factual Precision in Long Form Text Generation. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing (pp. 12076–12100). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2023.emnlp-main.741"
      },
      {
        cite: "Min et al., 2022",
        apa: "Min, S., Lyu, X., Holtzman, A., Artetxe, M., Lewis, M., Hajishirzi, H., & Zettlemoyer, L. (2022). Rethinking the Role of Demonstrations: What Makes In-Context Learning Work? In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing (pp. 11048–11064). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2022.emnlp-main.759"
      },
      {
        cite: "Moher et al., 2015",
        apa: "Moher, D., Shamseer, L., Clarke, M., Ghersi, D., Liberati, A., Petticrew, M., Shekelle, P., Stewart, L. A., & PRISMA-P Group (2015). Preferred reporting items for systematic review and meta-analysis protocols (PRISMA-P) 2015 statement. Systematic Reviews, 4, 1.",
        url: "https://doi.org/10.1186/2046-4053-4-1"
      },
      {
        cite: "Page et al., 2021",
        apa: "Page, M. J., McKenzie, J. E., Bossuyt, P. M., Boutron, I., Hoffmann, T. C., Mulrow, C. D., Shamseer, L., Tetzlaff, J. M., Akl, E. A., Brennan, S. E., Chou, R., Glanville, J., Grimshaw, J. M., Hróbjartsson, A., Lalu, M. M., Li, T., Loder, E. W., Mayo-Wilson, E., McDonald, S., . . . Moher, D. (2021). The PRISMA 2020 statement: An updated guideline for reporting systematic reviews. BMJ, 372, n71.",
        url: "https://doi.org/10.1136/bmj.n71"
      },
      {
        cite: "Pandia & Ettinger, 2021",
        apa: "Pandia, L., & Ettinger, A. (2021). Sorting through the noise: Testing robustness of information processing in pre-trained language models. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing (pp. 1583–1596). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2021.emnlp-main.119"
      },
      {
        cite: "Plank, 2022",
        apa: "Plank, B. (2022). The “problem” of human label variation: On ground truth in data, modeling and evaluation. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing (pp. 10671–10682). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2022.emnlp-main.731"
      },
      {
        cite: "Rashkin et al., 2023",
        apa: "Rashkin, H., Nikolaev, V., Lamm, M., Aroyo, L., Collins, M., Das, D., Petrov, S., Tomar, G. S., Turc, I., & Reitter, D. (2023). Measuring Attribution in Natural Language Generation Models. Computational Linguistics, 49(4), 777–840.",
        url: "https://doi.org/10.1162/coli_a_00486"
      },
      {
        cite: "Ribeiro et al., 2020",
        apa: "Ribeiro, M. T., Wu, T., Guestrin, C., & Singh, S. (2020). Beyond Accuracy: Behavioral Testing of NLP Models with CheckList. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics (pp. 4902–4912). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2020.acl-main.442"
      },
      {
        cite: "Sandve et al., 2013",
        apa: "Sandve, G. K., Nekrutenko, A., Taylor, J., & Hovig, E. (2013). Ten simple rules for reproducible computational research. PLOS Computational Biology, 9(10), Article e1003285.",
        url: "https://doi.org/10.1371/journal.pcbi.1003285"
      },
      {
        cite: "Wei et al., 2022",
        apa: "Wei, J., Wang, X., Schuurmans, D., Bosma, M., Ichter, B., Xia, F., Chi, E., Le, Q. V., & Zhou, D. (2022). Chain-of-thought prompting elicits reasoning in large language models. Advances in Neural Information Processing Systems, 35, 24824–24837.",
        url: "https://arxiv.org/abs/2201.11903"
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
      },
      {
        cite: "Zhang et al., 2024",
        apa: "Zhang, H., Zhang, Y., Yu, Y., Madeka, D., Foster, D., Xing, E., Lakkaraju, H., & Kakade, S. (2024). A Study on the Calibration of In-context Learning. In Proceedings of the 2024 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers) (pp. 6118–6136). Association for Computational Linguistics.",
        url: "https://doi.org/10.18653/v1/2024.naacl-long.340"
      }
    ],
    dictionarySlugs: [
      "few-shot-zero-shot-prompting",
      "prompt-engineering-research",
      "prisma-p-protocol",
      "prisma-2020-statement",
      "posix-prompt-sensitivity",
      "checklist-nlp",
      "probability-calibration",
      "diagnostic-sensitivity",
      "cohens-kappa-coefficient",
      "gamer-checklist"
    ],
    relatedArticleIds: ["ai-art-05", "ai-art-07", "ai-art-04"],
    actionLabHref: "/ai-nghien-cuu/prompt",
    actionLabLabel: {
      vi: "Thư viện prompt",
      en: "Prompt library",
      zh: "提示词库"
    }
  }
];

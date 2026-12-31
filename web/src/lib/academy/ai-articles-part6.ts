import type { AiResearchArticle } from "./ai-articles-types.ts";

export const AI_ARTICLES_PART_6: AiResearchArticle[] = [
  {
    "id": "ai-art-22",
    "slug": "ai-phan-tich-gop-khoang-du-bao",
    "category": "ai-literature-rag",
    "paradigm": "synthesis",
    "level": "masters",
    "readingTimeMin": 20,
    "publishedAt": "2026-12-31",
    "updatedAt": "2026-12-31",
    "title": {
      "vi": "AI gộp kết quả của 20 nghiên cứu. Con số trung bình có ích cho địa phương mới không?",
      "en": "AI pools 20 studies. How useful is the mean for a new district?",
      "zh": "AI合并20项研究，均值对新地区有多大用处？"
    },
    "keywords": {
      "vi": "biểu đồ rừng, tác động ngẫu nhiên, phương sai giữa các nghiên cứu, khoảng dự báo, hồi quy tổng hợp, thiên lệch xuất bản",
      "en": "forest plot, random effects, between-study variance, prediction interval, meta-regression, publication bias",
      "zh": "森林图, 随机效应, 研究间方差, 预测区间, 元回归, 发表偏倚"
    },
    "revisionNote": {
      "vi": "Phiên bản 1.0. Codex hỗ trợ soạn thảo và dịch. Ví dụ tự xây dựng, chưa qua phản biện độc lập.",
      "en": "Version 1.0. Codex assisted drafting and translation. Original worked example, no independent review yet.",
      "zh": "版本1.0。Codex辅助起草与翻译。原创示例，尚未经独立评审。"
    },
    "abstractSummary": {
      "vi": "Tự tính mức tăng trung bình và khoảng dự báo từ 20 nghiên cứu mô phỏng, rồi kiểm tra kết luận AI viết cho một địa phương mới.",
      "en": "Compute the mean gain and prediction interval from 20 simulated studies and check AI advice for a new district.",
      "zh": "从20项模拟研究复算平均增益与预测区间，核查AI对新地区的建议。"
    },
    "directAnswer": {
      "vi": "Trung bình giúp định hướng khi các nghiên cứu cùng đo một kết quả phù hợp. Để dự báo cho nơi mới, hãy xét thêm khác biệt giữa các địa bàn, khoảng dự báo cho tác động thực và khả năng thực hiện chương trình trong điều kiện địa phương.",
      "en": "The mean guides decisions when studies measure a relevant common outcome. For local prediction also assess site differences, the true-effect prediction interval and local feasibility.",
      "zh": "研究测量共同且相关的结果时，均值可供参考。当地预测还须看地区差异、真实效应预测区间和实施可行性。"
    },
    "executiveTakeaways": [
      {
        "vi": "Đối chiếu mã dự án trước khi đếm số nghiên cứu.",
        "en": "Check project IDs before counting studies.",
        "zh": "统计前核对项目号。"
      },
      {
        "vi": "Cùng trung bình có thể đi với hai mức bất định.",
        "en": "Equal means can carry different uncertainty.",
        "zh": "相同均值可有不同不确定性。"
      },
      {
        "vi": "Kiểm tra nơi mới có điều kiện tương tự hay không.",
        "en": "Check whether the new site is comparable.",
        "zh": "核查新地点是否可比。"
      }
    ],
    "comparisonTable": {
      "caption": {
        "vi": "Bảng 1. Ba khoảng 95% trong mô phỏng của ban biên tập, đơn vị điểm",
        "en": "Table 1. Three 95% intervals in the editorial simulation, points",
        "zh": "表1. 编辑模拟中的三种95%区间，单位分"
      },
      "headers": [
        {
          "vi": "Đích",
          "en": "Target",
          "zh": "目标"
        },
        {
          "vi": "Cận dưới",
          "en": "Lower",
          "zh": "下限"
        },
        {
          "vi": "Cận trên",
          "en": "Upper",
          "zh": "上限"
        }
      ],
      "rows": [
        [
          {
            "vi": "Tác động chung",
            "en": "Common effect",
            "zh": "共同效应"
          },
          {
            "vi": "2,12 điểm",
            "en": "2.12 points",
            "zh": "2.12分"
          },
          {
            "vi": "3,88 điểm",
            "en": "3.88 points",
            "zh": "3.88分"
          }
        ],
        [
          {
            "vi": "Trung bình ngẫu nhiên",
            "en": "Random-effects mean",
            "zh": "随机效应均值"
          },
          {
            "vi": "1,51 điểm",
            "en": "1.51 points",
            "zh": "1.51分"
          },
          {
            "vi": "4,49 điểm",
            "en": "4.49 points",
            "zh": "4.49分"
          }
        ],
        [
          {
            "vi": "Nơi mới tương tự",
            "en": "Comparable new site",
            "zh": "类似新地点"
          },
          {
            "vi": "-3 điểm",
            "en": "-3 points",
            "zh": "-3分"
          },
          {
            "vi": "9 điểm",
            "en": "9 points",
            "zh": "9分"
          }
        ]
      ]
    },
    "sections": [
      {
        "id": "study-22-1",
        "heading": {
          "vi": "Một địa phương cần biết điều gì trước khi mua chương trình?",
          "en": "What should a district know before buying a program?",
          "zh": "采购项目前，地方需要知道什么？"
        },
        "paragraphs": [
          {
            "vi": "Một phòng giáo dục giả định đang chọn giữa mua quyền sử dụng phần mềm luyện đọc và tiếp tục chương trình hiện hành. Người phụ trách đưa cho AI bảng kết quả của hai mươi nghiên cứu đã qua sàng lọc. Bản tóm tắt nói trẻ em có thể tăng trung bình ba điểm. Kế toán lập tức nhân số học sinh với ba để tính chi phí cho mỗi điểm tăng thêm. Một hiệu trưởng hỏi vì sao trong bảng lại có những trường mà nhóm dùng phần mềm đạt điểm thấp hơn nhóm học theo cách cũ.",
            "en": "A hypothetical education office is choosing between buying reading software and retaining current instruction. Its manager gives AI a table of twenty screened studies. The summary suggests an average gain of three points. An accountant immediately multiplies enrollment by three to calculate cost per point gained. A principal asks why some schools in the table scored lower with software than with usual instruction.",
            "zh": "某教育部门考虑购买阅读软件还是沿用原课程。负责人把筛选后的二十项研究交给AI。摘要称学生平均可能提高三分。会计马上用学生人数乘三来算每增加一分的成本。校长却问，表中为何有些学校用软件后得分低于常规教学组？"
          },
          {
            "vi": "Câu hỏi của hiệu trưởng dẫn tới ba đại lượng. Thứ nhất là trung bình của những tác động thực trong tập bối cảnh mà ta coi các nghiên cứu là đại diện. Thứ hai là tác động thực ở địa phương sắp mua chương trình. Thứ ba là chênh lệch điểm sẽ quan sát được nếu chỉ chọn một số trường tại đó để thử. Đại lượng cuối còn dao động do cách chọn trường và đo điểm, ngay cả khi đã biết chính xác tác động thực của địa phương (Higgins et al., 2009; IntHout et al., 2016).",
            "en": "The question separates three quantities. First is the mean true effect across settings represented by the studies. Second is the true effect in the purchasing district. Third is the observed difference if a few local schools pilot it. The last varies with school selection and testing even given the true local effect (Higgins et al., 2009; IntHout et al., 2016).",
            "zh": "这个问题区分三个量。第一是研究所代表的情境中真实效应的均值。第二是采购地区的真实效应。第三是当地选几所学校试点时观察到的分差。即使已知当地真实效应，第三个量也会随选校和测量波动 (Higgins et al., 2009; IntHout et al., 2016)。"
          },
          {
            "vi": "Bài này bắt đầu sau khi nhóm tổng quan đã quyết định giữ nghiên cứu nào. Chúng tôi dùng một bộ số tự dựng để người đọc có thể kiểm lại bằng bảng tính. Tài liệu phương pháp được chọn có chủ đích theo các quyết định trích xuất, gộp, kiểm tra khác biệt và diễn giải dự báo. Các nghiên cứu mô phỏng được đặt cạnh phân tích trên những tổng quan đã công bố. Khi chỉ có tóm tắt, chúng tôi giới hạn nhận xét ở kết quả được nêu trong đó.",
            "en": "We start after inclusion decisions. An original simulation allows spreadsheet checks. We purposively selected methods addressing extraction, pooling, differences and prediction, comparing simulations with analyses of published reviews. Where only abstracts were available, comments stay within reported results.",
            "zh": "本文从纳入决定之后开始。自拟模拟数据可用表格复算。按提取、合并、差异检查及预测解释有目的地选取方法文献，对照模拟和已发表综述再分析。只有摘要时，评论限于摘要所述结果。"
          },
          {
            "vi": "Quyết định mua còn phụ thuộc giá, thời gian của giáo viên và quyền tiếp cận thiết bị. Giả sử phòng giáo dục chỉ xem xét mở rộng nếu có lý do tin rằng mức tăng ở địa phương đạt ít nhất hai điểm trên cùng thang một trăm. Ngưỡng này là lựa chọn minh họa của bài, được đặt trước khi xem kết quả. Nếu người ra quyết định thực ra quan tâm số trẻ vượt chuẩn đọc tối thiểu, phải quay lại dữ liệu phân phối điểm hoặc số trẻ vượt chuẩn ở từng nhóm.",
            "en": "Purchase also depends on price, teacher time and device access. Suppose expansion requires grounds to expect at least two local points on a common hundred-point scale. This illustrative threshold precedes results. If officials care about children passing a reading standard, return to score distributions or pass counts by arm.",
            "zh": "采购还取决于价格、教师时间和设备条件。假设扩大项目须有理由期待当地百分制至少提高两分。这是看结果前设定的示例门槛。若关心达到最低阅读标准的儿童数，则须回查各组分数分布或达标人数。"
          }
        ],
        "leadAnswer": {
          "vi": "Điểm trung bình của nhiều nghiên cứu là điểm xuất phát để bàn về một địa phương mới. Trước khi dùng nó để tính lợi ích, hãy kiểm tra các địa phương cũ đã thử cùng một việc chưa, cách tính điểm có giống nhau không và kết quả thực giữa các nơi có thể khác nhau bao nhiêu.",
          "en": "A mean across studies starts the discussion for a new district. Before costing benefits, check whether earlier districts tried the same intervention, scored outcomes alike and how much true results might vary across sites.",
          "zh": "多项研究的均值是讨论新地区的起点。估算收益前，要核对各地是否试行同一种干预、评分是否一致，以及真实效果可能相差多大。"
        }
      }
    ],
    "samplePrompt": {
      "title": {
        "vi": "Phân biệt hai câu hỏi về hiệu ứng",
        "en": "Distinguish two effect questions",
        "zh": "区分两种效应问题"
      },
      "modelParams": {
        "vi": "Bài tập cho trợ lý văn bản. Dùng phiên mới, tắt truy xuất ngoài, đặt nhiệt độ 0 nếu có. Ghi công cụ, phiên bản và ngày chạy. Đáp án tính tay.",
        "en": "Text assistant exercise. Use a fresh session, no external retrieval and temperature 0 if supported. Record tool, version and date. Manual answer key.",
        "zh": "文本助手练习。新建会话，关闭外部检索，支持时设温度0。记录工具、版本和日期。答案人工推导。"
      },
      "promptText": {
        "vi": "Lặp hai lần dãy −2, −1, 0, 1, 2, 4, 5, 6, 7, 8. Mỗi dòng độc lập có sai số chuẩn 2. Tính Q, τ², khoảng chuẩn cho trung bình và khoảng dự báo cho tác động thực với t có 18 bậc tự do ở mức 95%.",
        "en": "Repeat −2, −1, 0, 1, 2, 4, 5, 6, 7, 8 twice. Each independent row has standard error 2. Compute Q, τ², a normal mean interval and a true-effect prediction interval using t with 18 degrees of freedom at 95%.",
        "zh": "将−2、−1、0、1、2、4、5、6、7、8列两遍。每行独立，标准误2。求Q、τ²、均值正态区间及自由度18的t真实效应预测区间，水平95%。"
      },
      "hitlCheck": {
        "vi": "Đối chiếu tổng bình phương 220 và Q bằng 55. Xem khoảng nào cắt số không.",
        "en": "Verify squared deviations total 220 and Q is 55. Check which interval crosses zero.",
        "zh": "核对离差平方和220及Q为55。检查哪个区间跨零。"
      }
    },
    "checklist": [
      {
        "vi": "Các dòng độc lập?",
        "en": "Independent rows?",
        "zh": "各行独立吗？"
      },
      {
        "vi": "Đúng đơn vị phương sai?",
        "en": "Correct variance units?",
        "zh": "方差单位正确吗？"
      },
      {
        "vi": "Đủ dữ liệu vận hành địa phương?",
        "en": "Local implementation documented?",
        "zh": "本地实施资料齐全吗？"
      }
    ],
    "faq": [
      {
        "q": {
          "vi": "I² là tỷ lệ nơi được lợi?",
          "en": "Is I² the share benefiting?",
          "zh": "I²是受益比例吗？"
        },
        "a": {
          "vi": "I² mô tả bất nhất tương đối giữa các ước lượng.",
          "en": "I² describes relative inconsistency among estimates.",
          "zh": "I²描述估计间相对不一致性。"
        }
      },
      {
        "q": {
          "vi": "Có dự báo được điểm từng trẻ?",
          "en": "Can we predict individual scores?",
          "zh": "能预测每个儿童成绩吗？"
        },
        "a": {
          "vi": "Khoảng ở đây dành cho tác động thực của địa bàn.",
          "en": "This interval targets the true site effect.",
          "zh": "此区间针对当地真实效应。"
        }
      },
      {
        "q": {
          "vi": "Biểu đồ phễu có ích trong ví dụ này?",
          "en": "Is a funnel plot informative here?",
          "zh": "本例漏斗图有用吗？"
        },
        "a": {
          "vi": "Mọi sai số chuẩn bằng nhau nên không thể so theo độ chính xác.",
          "en": "Equal standard errors prevent comparisons by precision.",
          "zh": "标准误相同，无法按精度比较。"
        }
      }
    ],
    "keyReferences": [
      {
        "cite": "Borenstein et al., 2010",
        "apa": "Borenstein, M., Hedges, L. V., Higgins, J. P. T., & Rothstein, H. R. (2010). A basic introduction to fixed-effect and random-effects models for meta-analysis. Research Synthesis Methods, 1(2), 97–111.",
        "url": "https://doi.org/10.1002/jrsm.12"
      },
      {
        "cite": "Borenstein et al., 2017",
        "apa": "Borenstein, M., Higgins, J. P. T., Hedges, L. V., & Rothstein, H. R. (2017). Basics of meta‐analysis: I² is not an absolute measure of heterogeneity. Research Synthesis Methods, 8(1), 5–18.",
        "url": "https://doi.org/10.1002/jrsm.1230"
      },
      {
        "cite": "Curtin, 2017",
        "apa": "Curtin, F. (2017). Meta‐analysis combining parallel and crossover trials using generalised estimating equation method. Research Synthesis Methods, 8(3), 312–320.",
        "url": "https://doi.org/10.1002/jrsm.1242"
      },
      {
        "cite": "DerSimonian & Laird, 1986",
        "apa": "DerSimonian, R., & Laird, N. (1986). Meta-analysis in clinical trials. Controlled Clinical Trials, 7(3), 177–188.",
        "url": "https://doi.org/10.1016/0197-2456(86)90046-2"
      },
      {
        "cite": "Egger et al., 1997",
        "apa": "Egger, M., Smith, G. D., Schneider, M., & Minder, C. (1997). Bias in meta-analysis detected by a simple, graphical test. BMJ, 315(7109), 629–634.",
        "url": "https://doi.org/10.1136/bmj.315.7109.629"
      },
      {
        "cite": "Higgins & Thompson, 2002",
        "apa": "Higgins, J. P. T., & Thompson, S. G. (2002). Quantifying heterogeneity in a meta‐analysis. Statistics in Medicine, 21(11), 1539–1558.",
        "url": "https://doi.org/10.1002/sim.1186"
      },
      {
        "cite": "Higgins & Thompson, 2004",
        "apa": "Higgins, J. P. T., & Thompson, S. G. (2004). Controlling the risk of spurious findings from meta‐regression. Statistics in Medicine, 23(11), 1663–1682.",
        "url": "https://doi.org/10.1002/sim.1752"
      },
      {
        "cite": "Higgins et al., 2009",
        "apa": "Higgins, J. P. T., Thompson, S. G., & Spiegelhalter, D. J. (2009). A re-evaluation of random-effects meta-analysis. Journal of the Royal Statistical Society Series A: Statistics in Society, 172(1), 137–159.",
        "url": "https://doi.org/10.1111/j.1467-985x.2008.00552.x"
      },
      {
        "cite": "Higgins et al., 2003",
        "apa": "Higgins, J. P. T., Thompson, S. G., Deeks, J. J., & Altman, D. G. (2003). Measuring inconsistency in meta-analyses. BMJ, 327(7414), 557–560.",
        "url": "https://doi.org/10.1136/bmj.327.7414.557"
      },
      {
        "cite": "IntHout et al., 2016",
        "apa": "IntHout, J., Ioannidis, J. P. A., Rovers, M. M., & Goeman, J. J. (2016). Plea for routinely presenting prediction intervals in meta-analysis. BMJ Open, 6(7), Article e010247.",
        "url": "https://doi.org/10.1136/bmjopen-2015-010247"
      },
      {
        "cite": "IntHout et al., 2014",
        "apa": "IntHout, J., Ioannidis, J. P., & Borm, G. F. (2014). The Hartung-Knapp-Sidik-Jonkman method for random effects meta-analysis is straightforward and considerably outperforms the standard DerSimonian-Laird method. BMC Medical Research Methodology, 14(1), Article 25.",
        "url": "https://doi.org/10.1186/1471-2288-14-25"
      },
      {
        "cite": "Langan et al., 2019",
        "apa": "Langan, D., Higgins, J. P. T., Jackson, D., Bowden, J., Veroniki, A. A., Kontopantelis, E., Viechtbauer, W., & Simmonds, M. (2019). A comparison of heterogeneity variance estimators in simulated random‐effects meta‐analyses. Research Synthesis Methods, 10(1), 83–98.",
        "url": "https://doi.org/10.1002/jrsm.1316"
      },
      {
        "cite": "Lewis & Clarke, 2001",
        "apa": "Lewis, S., & Clarke, M. (2001). Forest plots: Trying to see the wood and the trees. BMJ, 322(7300), 1479–1480.",
        "url": "https://doi.org/10.1136/bmj.322.7300.1479"
      },
      {
        "cite": "Page et al., 2021",
        "apa": "Page, M. J., McKenzie, J. E., Bossuyt, P. M., Boutron, I., Hoffmann, T. C., Mulrow, C. D., Shamseer, L., Tetzlaff, J. M., Akl, E. A., Brennan, S. E., Chou, R., Glanville, J., Grimshaw, J. M., Hróbjartsson, A., Lalu, M. M., Li, T., Loder, E. W., Mayo-Wilson, E., McDonald, S., … Moher, D. (2021). The PRISMA 2020 statement: An updated guideline for reporting systematic reviews. BMJ, 372, Article n71.",
        "url": "https://doi.org/10.1136/bmj.n71"
      },
      {
        "cite": "Rosenthal, 1979",
        "apa": "Rosenthal, R. (1979). The file drawer problem and tolerance for null results. Psychological Bulletin, 86(3), 638–641.",
        "url": "https://doi.org/10.1037/0033-2909.86.3.638"
      },
      {
        "cite": "Sterne et al., 2011",
        "apa": "Sterne, J. A. C., Sutton, A. J., Ioannidis, J. P. A., Terrin, N., Jones, D. R., Lau, J., Carpenter, J., Rucker, G., Harbord, R. M., Schmid, C. H., Tetzlaff, J., Deeks, J. J., Peters, J., Macaskill, P., Schwarzer, G., Duval, S., Altman, D. G., Moher, D., & Higgins, J. P. T. (2011). Recommendations for examining and interpreting funnel plot asymmetry in meta-analyses of randomised controlled trials. BMJ, 343, Article d4002.",
        "url": "https://doi.org/10.1136/bmj.d4002"
      },
      {
        "cite": "Sun et al., 2010",
        "apa": "Sun, X., Briel, M., Walter, S. D., & Guyatt, G. H. (2010). Is a subgroup effect believable? Updating criteria to evaluate the credibility of subgroup analyses. BMJ, 340, Article c117.",
        "url": "https://doi.org/10.1136/bmj.c117"
      },
      {
        "cite": "van Houwelingen et al., 2002",
        "apa": "van Houwelingen, H. C., Arends, L. R., & Stijnen, T. (2002). Advanced methods in meta‐analysis: Multivariate approach and meta‐regression. Statistics in Medicine, 21(4), 589–624.",
        "url": "https://doi.org/10.1002/sim.1040"
      },
      {
        "cite": "Verde & Ohmann, 2015",
        "apa": "Verde, P. E., & Ohmann, C. (2015). Combining randomized and non‐randomized evidence in clinical research: A review of methods and applications. Research Synthesis Methods, 6(1), 45–62.",
        "url": "https://doi.org/10.1002/jrsm.1122"
      },
      {
        "cite": "Veroniki et al., 2016",
        "apa": "Veroniki, A. A., Jackson, D., Viechtbauer, W., Bender, R., Bowden, J., Knapp, G., Kuss, O., Higgins, J. P., Langan, D., & Salanti, G. (2016). Methods to estimate the between‐study variance and its uncertainty in meta‐analysis. Research Synthesis Methods, 7(1), 55–79.",
        "url": "https://doi.org/10.1002/jrsm.1164"
      },
      {
        "cite": "Viechtbauer, 2005",
        "apa": "Viechtbauer, W. (2005). Bias and efficiency of meta-analytic variance estimators in the random-effects model. Journal of Educational and Behavioral Statistics, 30(3), 261–293.",
        "url": "https://doi.org/10.3102/10769986030003261"
      },
      {
        "cite": "Viechtbauer, 2010",
        "apa": "Viechtbauer, W. (2010). Conducting meta-analyses in R with the metafor package. Journal of Statistical Software, 36(3), 1–36.",
        "url": "https://doi.org/10.18637/jss.v036.i03"
      },
      {
        "cite": "von Hippel, 2015",
        "apa": "von Hippel, P. T. (2015). The heterogeneity statistic I² can be biased in small meta-analyses. BMC Medical Research Methodology, 15(1), Article 35.",
        "url": "https://doi.org/10.1186/s12874-015-0024-z"
      }
    ],
    "dictionarySlugs": [
      "forest-plot",
      "heterogeneity-in-meta-analysis",
      "fixed-effect-vs-random-effects-meta-analysis",
      "between-study-variance-tau-metric",
      "i-squared-statistic",
      "prediction-interval-in-meta-analysis",
      "restricted-maximum-likelihood-reml-in-meta-analysis",
      "subgroup-meta-analysis-and-meta-regression",
      "publication-bias",
      "funnel-plot"
    ],
    "relatedArticleIds": [
      "ai-art-05",
      "ai-art-20",
      "ai-art-23"
    ],
    "actionLabHref": "/research-lab",
    "actionLabLabel": {
      "vi": "Mở phòng thực hành nghiên cứu",
      "en": "Open the research lab",
      "zh": "打开研究实验室"
    }
  },
  {
    "id": "ai-art-23",
    "slug": "ai-did-lech-thoi-diem-nhom-doi-chung",
    "category": "ai-quantitative-code",
    "paradigm": "causal",
    "level": "masters",
    "readingTimeMin": 20,
    "publishedAt": "2026-12-31",
    "updatedAt": "2026-12-31",
    "title": {
      "vi": "Chính sách triển khai khác năm giữa các tỉnh. AI đã chọn đúng nhóm đối chứng chưa?",
      "en": "Provinces adopt a policy in different years. Did AI choose valid controls?",
      "zh": "各省分年实施政策，AI选对对照组了吗？"
    },
    "keywords": {
      "vi": "sai phân của sai phân, xu hướng song song, dữ liệu bảng, tác động cố định, DiD lệch thời điểm, quỹ đạo phản thực",
      "en": "difference-in-differences, parallel trends, panel data, fixed effects, staggered adoption, counterfactual trajectory",
      "zh": "双重差分法, 平行趋势, 面板数据, 固定效应, 交错实施, 反事实轨迹"
    },
    "revisionNote": {
      "vi": "Phiên bản 1.0. Codex hỗ trợ soạn thảo và dịch. Ví dụ tự xây dựng, chưa qua phản biện độc lập.",
      "en": "Version 1.0. Codex assisted drafting and translation. Original worked example, no independent review yet.",
      "zh": "版本1.0。Codex辅助起草与翻译。原创示例，尚未经独立评审。"
    },
    "abstractSummary": {
      "vi": "Kiểm tra mã DiD bằng lịch áp dụng của ba tỉnh và tính lại từng tác động theo nhóm, thời điểm và trọng số.",
      "en": "Audit DiD code with a three-province calendar and reconstruct effects by cohort, time and weight.",
      "zh": "用三省日历核查双重差分代码，按组、时间和权重复算效应。"
    },
    "directAnswer": {
      "vi": "Hãy kiểm tra từng cặp năm và loại đối chứng đã chịu ảnh hưởng trong phép so sánh cần nhóm chưa can thiệp. Chỉ diễn giải chênh lệch là tác động khi có căn cứ cho xu hướng song song, không phản ứng trước và không lan truyền giữa tỉnh.",
      "en": "Audit each pair of years and exclude affected controls when untreated comparisons are needed. A causal reading requires support for parallel trends, no anticipation and no spillovers.",
      "zh": "逐对检查年份，需要未处理对照时排除已受影响者。因果解释须有平行趋势、无预期与无溢出依据。"
    },
    "executiveTakeaways": [
      {
        "vi": "Tư cách đối chứng thay đổi theo năm.",
        "en": "Control eligibility changes by year.",
        "zh": "对照资格随年份变。"
      },
      {
        "vi": "Chọn trọng số theo câu hỏi.",
        "en": "Match weights to the question.",
        "zh": "按问题选权重。"
      },
      {
        "vi": "Kiểm tra riêng phụ thuộc theo tỉnh.",
        "en": "Audit provincial dependence separately.",
        "zh": "另查省内依赖。"
      }
    ],
    "comparisonTable": {
      "caption": {
        "vi": "Bảng 1. Ma trận nhóm và thời điểm mô phỏng của ban biên tập, hiệu tính bằng điểm phần trăm",
        "en": "Table 1. Editorial simulated group-time matrix, percentage point effects",
        "zh": "表1. 编辑模拟组别时期矩阵，效应单位为百分点"
      },
      "headers": [
        {
          "vi": "Tỉnh và năm",
          "en": "Province and year",
          "zh": "省与年份"
        },
        {
          "vi": "Năm gốc và đối chứng",
          "en": "Baseline and controls",
          "zh": "基年与对照"
        },
        {
          "vi": "Hiệu",
          "en": "Effect",
          "zh": "效应"
        }
      ],
      "rows": [
        [
          {
            "vi": "A năm 2020",
            "en": "A in 2020",
            "zh": "A省2020年"
          },
          {
            "vi": "2019 và B, C",
            "en": "2019 with B, C",
            "zh": "2019年与B, C"
          },
          {
            "vi": "4 điểm",
            "en": "4 points",
            "zh": "4个百分点"
          }
        ],
        [
          {
            "vi": "A năm 2021",
            "en": "A in 2021",
            "zh": "A省2021年"
          },
          {
            "vi": "2019 và B, C",
            "en": "2019 with B, C",
            "zh": "2019年与B, C"
          },
          {
            "vi": "6 điểm",
            "en": "6 points",
            "zh": "6个百分点"
          }
        ],
        [
          {
            "vi": "A năm 2022",
            "en": "A in 2022",
            "zh": "A省2022年"
          },
          {
            "vi": "2019 và C",
            "en": "2019 with C",
            "zh": "2019年与C"
          },
          {
            "vi": "9 điểm",
            "en": "9 points",
            "zh": "9个百分点"
          }
        ],
        [
          {
            "vi": "B năm 2022",
            "en": "B in 2022",
            "zh": "B省2022年"
          },
          {
            "vi": "2021 và C",
            "en": "2021 with C",
            "zh": "2021年与C"
          },
          {
            "vi": "3 điểm",
            "en": "3 points",
            "zh": "3个百分点"
          }
        ]
      ]
    },
    "sections": [
      {
        "id": "study-23-1",
        "heading": {
          "vi": "Một dòng mã đã chọn tỉnh nào làm đối chứng?",
          "en": "Which province did the code choose as control?",
          "zh": "代码选了哪个省作对照？"
        },
        "paragraphs": [
          {
            "vi": "Một nhóm nghiên cứu giả định xem xét việc mở bộ phận hỗ trợ nộp hồ sơ trực tuyến. Tỉnh A mở đầu năm 2020, tỉnh B đầu năm 2022 và tỉnh C chưa mở trong thời gian theo dõi. Câu hỏi của tỉnh B rất cụ thể. Trong năm đầu hoạt động, bộ phận mới giúp tỷ lệ hồ sơ hoàn thành đúng hẹn thay đổi bao nhiêu điểm phần trăm so với tình huống tỉnh vẫn duy trì cách tiếp nhận cũ? Lãnh đạo cần câu trả lời cho B trước khi xét báo cáo toàn chương trình.",
            "en": "A hypothetical team studies online filing assistance desks. Province A opened in early 2020, B in early 2022 and C never during observation. B asks how many percentage points timely completion changed in year one relative to retaining the old intake process. Officials need B’s answer before a program-wide report.",
            "zh": "假设团队研究网上申报服务台。A省2020年初开设，B省2022年初开设，C省观察期间未开。B省要问首年按时完成率相对沿用旧受理方式改变多少个百分点。负责人要先看B省再看项目总体。"
          },
          {
            "vi": "AI có thể viết đúng cú pháp cho một hồi quy có biến chỉ báo bộ phận đã mở, hiệu ứng tỉnh và hiệu ứng năm. Tuy vậy, đầu ra thường chỉ có một hệ số cho biến chỉ báo. Nếu không biết hệ số dùng những thay đổi nào giữa các năm, người đọc khó nhận ra rằng một tỉnh có bộ phận hoạt động lâu năm cũng có thể tham gia vào việc ước lượng xu hướng cho tỉnh mới mở. Dòng mã ngắn đã để lại một câu hỏi về thiết kế (Goodman-Bacon, 2021; Roth et al., 2023).",
            "en": "AI may produce valid regression syntax with an open-desk indicator, province effects and year effects. Output often gives one indicator coefficient. Without tracing year-to-year comparisons readers may miss that a long-running desk helps estimate the trend for a newcomer. Short code leaves a design question open (Goodman-Bacon, 2021; Roth et al., 2023).",
            "zh": "AI可写出含开设指标、省效应和年效应的正确回归语法。输出通常只有一个开设系数。不追查跨年比较，就难发现已运行多年的省也可能参与估计新开省份的趋势。简短代码留下了设计问题 (Goodman-Bacon, 2021; Roth et al., 2023)。"
          },
          {
            "vi": "Phương pháp sai phân của sai phân (difference-in-differences, DiD) dùng thay đổi của một nhóm để ước lượng phần thay đổi lẽ ra cũng xảy ra ở nhóm kia nếu không can thiệp. Phép trừ lần đầu loại phần mức nền ổn định. Phép trừ lần sau loại biến động chung trên thang đã chọn nếu giả định so sánh phù hợp. Có thể thực hiện đủ hai phép trừ mà vẫn chọn nhầm biến động cần loại. Bài tập này cho thấy chính xác chỗ nhầm đó bằng số (Callaway & Sant’Anna, 2021).",
            "en": "Difference-in-differences (DiD) uses one group’s change to estimate what would also have changed in another without intervention. First differences remove stable levels. Subtracting them removes common movements on the chosen scale under the comparison assumption. Both subtractions can be correct while removing the wrong movement. We locate that error numerically (Callaway & Sant’Anna, 2021).",
            "zh": "双重差分法（DiD）用一组变化估计另一组未干预时本会出现的变化。第一次差分消除稳定水平，第二次在比较假设下消除选定尺度的共同波动。两次减法都对也可能扣错变化。下文用数字定位错误 (Callaway & Sant’Anna, 2021)。"
          },
          {
            "vi": "Phạm vi là chính sách được áp dụng một lần rồi duy trì. Chúng tôi chọn có chủ đích nghiên cứu về thời điểm áp dụng, trọng số, suy luận và cách đánh giá độ nhạy. Các kết quả phương pháp được đối chiếu với thí nghiệm giả dược và nghiên cứu ứng dụng đã công bố, giới hạn nhận xét ở phần đã đọc khi chỉ có tóm tắt. Tên tỉnh, thời gian và tỷ lệ trong bài tập đều do ban biên tập đặt để minh họa. Không có đánh giá thực tế về chính sách hành chính của tỉnh nào.",
            "en": "Scope is one-time adoption maintained thereafter. We purposively selected research on timing, weights, inference and sensitivity, comparing methods with published placebo experiments and applications. Abstract-only claims stay within the text consulted. Province labels, dates and rates are editorial inventions. No actual provincial policy is evaluated.",
            "zh": "范围是一次采用后持续的政策。有目的地选择时点、权重、推断及敏感性文献，对照已发表的安慰剂实验与应用。仅见摘要时限于已读内容。省名、日期和比率均为编辑模拟，不评价真实省政。"
          }
        ],
        "leadAnswer": {
          "vi": "Khi các tỉnh bắt đầu cùng một chương trình vào những năm khác nhau, tư cách đối chứng có thể thay đổi theo năm. Hãy yêu cầu AI viết ra tên nhóm đang được đánh giá, năm gốc và nhóm dùng để dựng diễn biến nếu chưa có chương trình trước khi yêu cầu hệ số.",
          "en": "When provinces start the same program in different years, eligibility as a control can change over time. Before requesting coefficients ask AI to name the group evaluated, baseline year and group reconstructing what would have happened without the program.",
          "zh": "各省在不同年份启动同一项目时，对照资格会随年份变化。索取系数前，先请AI列出被评估组、基准年及用于重建无项目走势的组。"
        }
      }
    ],
    "samplePrompt": {
      "title": {
        "vi": "Kiểm tra nhóm đối chứng cho B",
        "en": "Audit B’s controls",
        "zh": "核查B的对照"
      },
      "modelParams": {
        "vi": "Bài tập cho trợ lý văn bản. Dùng phiên mới, tắt truy xuất ngoài, đặt nhiệt độ 0 nếu có. Ghi công cụ, phiên bản và ngày chạy. Đáp án tính tay.",
        "en": "Text assistant exercise. Use a fresh session, no external retrieval and temperature 0 if supported. Record tool, version and date. Manual answer key.",
        "zh": "文本助手练习。新建会话，关闭外部检索，支持时设温度0。记录工具、版本和日期。答案人工推导。"
      },
      "promptText": {
        "vi": "A mở 2020, B mở 2022, C chưa mở. Từ 2021 sang 2022 tỷ lệ A từ 52 lên 57, B từ 56 lên 61, C từ 36 lên 38. Tính hai phép so cho B và nêu điều kiện dùng C.",
        "en": "A opened in 2020, B in 2022, C remains untreated. From 2021 to 2022 A rises from 52 to 57, B from 56 to 61 and C from 36 to 38. Compute both comparisons for B and state conditions for C.",
        "zh": "A于2020年开，B于2022年开，C未开。2021至2022年A从52到57，B从56到61，C从36到38。计算B的两种比较并说明用C的条件。"
      },
      "hitlCheck": {
        "vi": "Kiểm tra B trừ C cho 3 điểm, B trừ A cho 0 điểm phần trăm.",
        "en": "Verify 3 percentage points against C and 0 against A.",
        "zh": "核对比C多3个百分点，比A多0个百分点。"
      }
    },
    "checklist": [
      {
        "vi": "Đã kiểm tra năm đầu?",
        "en": "First years verified?",
        "zh": "核对首年了吗？"
      },
      {
        "vi": "Đã kiểm tra phản ứng sớm?",
        "en": "Anticipation checked?",
        "zh": "查过预期反应吗？"
      },
      {
        "vi": "Đã ghi trọng số từng ô?",
        "en": "Cell weights recorded?",
        "zh": "记录各格权重了吗？"
      }
    ],
    "faq": [
      {
        "q": {
          "vi": "Tỉnh mở muộn làm đối chứng được không?",
          "en": "Can late adopters serve as controls?",
          "zh": "晚开省可作对照吗？"
        },
        "a": {
          "vi": "Có thể trước khi bị ảnh hưởng nếu xu hướng phù hợp.",
          "en": "Before exposure if trends support it.",
          "zh": "受影响前且趋势合适时可以。"
        }
      },
      {
        "q": {
          "vi": "Xu hướng trước giống nhau có đủ?",
          "en": "Are similar pretrends sufficient?",
          "zh": "事前趋势相似够吗？"
        },
        "a": {
          "vi": "Còn phải xem cú sốc riêng và điều kiện sau đó.",
          "en": "Also examine subsequent conditions and shocks.",
          "zh": "还须查后续条件与冲击。"
        }
      },
      {
        "q": {
          "vi": "Thiếu tỉnh chưa mở ở cuối kỳ thì sao?",
          "en": "What if all have opened by the end?",
          "zh": "末期全开怎么办？"
        },
        "a": {
          "vi": "Giới hạn thời gian hoặc biện minh giả định bổ sung.",
          "en": "Shorten the horizon or justify extra assumptions.",
          "zh": "缩短时段或论证附加假设。"
        }
      }
    ],
    "keyReferences": [
      {
        "cite": "Abadie, 2021",
        "apa": "Abadie, A. (2021). Using synthetic controls: Feasibility, data requirements, and methodological aspects. Journal of Economic Literature, 59(2), 391–425.",
        "url": "https://doi.org/10.1257/jel.20191450"
      },
      {
        "cite": "Abadie et al., 2010",
        "apa": "Abadie, A., Diamond, A., & Hainmueller, J. (2010). Synthetic control methods for comparative case studies: Estimating the effect of California’s tobacco control program. Journal of the American Statistical Association, 105(490), 493–505.",
        "url": "https://doi.org/10.1198/jasa.2009.ap08746"
      },
      {
        "cite": "Arkhangelsky et al., 2021",
        "apa": "Arkhangelsky, D., Athey, S., Hirshberg, D. A., Imbens, G. W., & Wager, S. (2021). Synthetic difference-in-differences. American Economic Review, 111(12), 4088–4118.",
        "url": "https://doi.org/10.1257/aer.20190159"
      },
      {
        "cite": "Bertrand et al., 2004",
        "apa": "Bertrand, M., Duflo, E., & Mullainathan, S. (2004). How much should we trust differences-in-differences estimates? The Quarterly Journal of Economics, 119(1), 249–275.",
        "url": "https://doi.org/10.1162/003355304772839588"
      },
      {
        "cite": "Borusyak et al., 2024",
        "apa": "Borusyak, K., Jaravel, X., & Spiess, J. (2024). Revisiting event-study designs: Robust and efficient estimation. Review of Economic Studies, 91(6), 3253–3285.",
        "url": "https://doi.org/10.1093/restud/rdae007"
      },
      {
        "cite": "Callaway & Sant’Anna, 2021",
        "apa": "Callaway, B., & Sant’Anna, P. H. C. (2021). Difference-in-differences with multiple time periods. Journal of Econometrics, 225(2), 200–230.",
        "url": "https://doi.org/10.1016/j.jeconom.2020.12.001"
      },
      {
        "cite": "Cameron & Miller, 2015",
        "apa": "Cameron, A. C., & Miller, D. L. (2015). A practitioner’s guide to cluster-robust inference. Journal of Human Resources, 50(2), 317–372.",
        "url": "https://doi.org/10.3368/jhr.50.2.317"
      },
      {
        "cite": "Chang, 2020",
        "apa": "Chang, N.-C. (2020). Double/debiased machine learning for difference-in-differences models. The Econometrics Journal, 23(2), 177–191.",
        "url": "https://doi.org/10.1093/ectj/utaa001"
      },
      {
        "cite": "de Chaisemartin & D’Haultfœuille, 2020",
        "apa": "de Chaisemartin, C., & D’Haultfœuille, X. (2020). Two-way fixed effects estimators with heterogeneous treatment effects. American Economic Review, 110(9), 2964–2996.",
        "url": "https://doi.org/10.1257/aer.20181169"
      },
      {
        "cite": "Goodman-Bacon, 2021",
        "apa": "Goodman-Bacon, A. (2021). Difference-in-differences with variation in treatment timing. Journal of Econometrics, 225(2), 254–277.",
        "url": "https://doi.org/10.1016/j.jeconom.2021.03.014"
      },
      {
        "cite": "Heckman et al., 1997",
        "apa": "Heckman, J. J., Ichimura, H., & Todd, P. E. (1997). Matching as an econometric evaluation estimator: Evidence from evaluating a job training programme. The Review of Economic Studies, 64(4), 605–654.",
        "url": "https://doi.org/10.2307/2971733"
      },
      {
        "cite": "Meyer, 2018",
        "apa": "Meyer, M. N. (2018). Practical tips for ethical data sharing. Advances in Methods and Practices in Psychological Science, 1(1), 131–144.",
        "url": "https://doi.org/10.1177/2515245917747656"
      },
      {
        "cite": "Miller, 2023",
        "apa": "Miller, D. L. (2023). An introductory guide to event study models. Journal of Economic Perspectives, 37(2), 203–230.",
        "url": "https://doi.org/10.1257/jep.37.2.203"
      },
      {
        "cite": "Mundlak, 1978",
        "apa": "Mundlak, Y. (1978). On the pooling of time series and cross section data. Econometrica, 46(1), 69–85.",
        "url": "https://doi.org/10.2307/1913646"
      },
      {
        "cite": "Nosek et al., 2018",
        "apa": "Nosek, B. A., Ebersole, C. R., DeHaven, A. C., & Mellor, D. T. (2018). The preregistration revolution. Proceedings of the National Academy of Sciences, 115(11), 2600–2606.",
        "url": "https://doi.org/10.1073/pnas.1708274114"
      },
      {
        "cite": "Rambachan & Roth, 2023",
        "apa": "Rambachan, A., & Roth, J. (2023). A more credible approach to parallel trends. Review of Economic Studies, 90(5), 2555–2591.",
        "url": "https://doi.org/10.1093/restud/rdad018"
      },
      {
        "cite": "Roth, 2022",
        "apa": "Roth, J. (2022). Pretest with caution: Event-study estimates after testing for parallel trends. American Economic Review: Insights, 4(3), 305–322.",
        "url": "https://doi.org/10.1257/aeri.20210236"
      },
      {
        "cite": "Roth et al., 2023",
        "apa": "Roth, J., Sant’Anna, P. H. C., Bilinski, A., & Poe, J. (2023). What’s trending in difference-in-differences? A synthesis of the recent econometrics literature. Journal of Econometrics, 235(2), 2218–2244.",
        "url": "https://doi.org/10.1016/j.jeconom.2023.03.008"
      },
      {
        "cite": "Sant’Anna & Zhao, 2020",
        "apa": "Sant’Anna, P. H. C., & Zhao, J. (2020). Doubly robust difference-in-differences estimators. Journal of Econometrics, 219(1), 101–122.",
        "url": "https://doi.org/10.1016/j.jeconom.2020.06.003"
      },
      {
        "cite": "Sun & Abraham, 2021",
        "apa": "Sun, L., & Abraham, S. (2021). Estimating dynamic treatment effects in event studies with heterogeneous treatment effects. Journal of Econometrics, 225(2), 175–199.",
        "url": "https://doi.org/10.1016/j.jeconom.2020.09.006"
      }
    ],
    "dictionarySlugs": [
      "difference-in-differences",
      "parallel-trends-assumption-verification",
      "staggered-difference-in-differences",
      "goodman-bacon-decomposition",
      "callaway-santanna-staggered-did",
      "average-treatment-effect-on-treated-att",
      "counterfactual-trajectory",
      "panel-data-analysis",
      "fixed-effects-estimator-within-estimator",
      "synthetic-difference-in-differences-sdid"
    ],
    "relatedArticleIds": [
      "ai-art-16",
      "ai-art-13",
      "ai-art-24"
    ],
    "actionLabHref": "/phuong-phap-nghien-cuu/kiem-toan-csv",
    "actionLabLabel": {
      "vi": "Kiểm tra dữ liệu CSV",
      "en": "Audit CSV data",
      "zh": "核查CSV数据"
    }
  },
  {
    "id": "ai-art-24",
    "slug": "ai-nghien-cuu-da-truong-hop-tai-lap",
    "category": "ai-qualitative-coding",
    "paradigm": "qualitative",
    "level": "masters",
    "readingTimeMin": 20,
    "publishedAt": "2026-12-31",
    "updatedAt": "2026-12-31",
    "title": {
      "vi": "Từ một doanh nghiệp đến nhiều trường hợp. AI có thể giúp kiểm tra lời giải thích nào?",
      "en": "From one firm to multiple cases. Which explanation can AI help test?",
      "zh": "从一家企业到多个案例，AI能帮助检验什么解释？"
    },
    "keywords": {
      "vi": "nghiên cứu trường hợp, tái lập trực tiếp, tái lập lý thuyết, đối chiếu mẫu hình, xây dựng lời giải thích, khái quát hóa phân tích",
      "en": "case study, literal replication, theoretical replication, pattern matching, explanation building, analytical generalization",
      "zh": "案例研究, 直接复制, 理论复制, 模式匹配, 解释建构, 分析性推广"
    },
    "revisionNote": {
      "vi": "Phiên bản 1.0. Codex hỗ trợ soạn thảo và dịch. Ví dụ tự xây dựng, chưa qua phản biện độc lập.",
      "en": "Version 1.0. Codex assisted drafting and translation. Original worked example, no independent review yet.",
      "zh": "版本1.0。Codex辅助起草与翻译。原创示例，尚未经独立评审。"
    },
    "abstractSummary": {
      "vi": "Đối chiếu sáu sự kiện kho ở ba doanh nghiệp để kiểm tra lời giải thích của AI về chuyển đổi số và tìm phản chứng.",
      "en": "Compare six warehouse events at three firms to check AI explanations of digital change and find counterevidence.",
      "zh": "对照三家企业六起仓库事件，核查AI对数字转型的解释并寻找反证。"
    },
    "directAnswer": {
      "vi": "AI có thể giúp tìm sự kiện trái dự đoán về quyền duyệt và đường truyền. Hãy kiểm tra từng gợi ý với nhật ký quyền, thời điểm xe đi và lời kể độc lập trước khi sửa lời giải thích hoặc mở rộng sang doanh nghiệp khác.",
      "en": "AI can seek events contradicting predictions about authority and connectivity. Check each suggestion against permission logs, departure times and independent accounts before revising or extending the explanation.",
      "zh": "AI可寻找与审批权和网络预测相反的事件。修订解释或扩展到其他企业前，应对照权限日志、发车时间和独立陈述。"
    },
    "executiveTakeaways": [
      {
        "vi": "Vẽ ranh giới doanh nghiệp và ca.",
        "en": "Bound firms and shifts.",
        "zh": "划定企业与班次边界。"
      },
      {
        "vi": "Lưu dự đoán trước khi chọn nơi.",
        "en": "Record predictions before site selection.",
        "zh": "选点前记录预测。"
      },
      {
        "vi": "Giữ cả sự kiện trái dự đoán.",
        "en": "Keep counterexamples.",
        "zh": "保留反例。"
      }
    ],
    "comparisonTable": {
      "caption": {
        "vi": "Bảng 1. Ma trận sáu sự kiện mô phỏng của ban biên tập",
        "en": "Table 1. Six-event matrix simulated by the editors",
        "zh": "表1. 编辑模拟的六起事件矩阵"
      },
      "headers": [
        {
          "vi": "Doanh nghiệp",
          "en": "Firm",
          "zh": "企业"
        },
        {
          "vi": "Sự kiện đầu",
          "en": "First event",
          "zh": "首事件"
        },
        {
          "vi": "Sự kiện sau",
          "en": "Second event",
          "zh": "第二事件"
        }
      ],
      "rows": [
        [
          {
            "vi": "An, A1 và A2",
            "en": "An, A1 and A2",
            "zh": "安，A1与A2"
          },
          {
            "vi": "Duyệt trước khi đi",
            "en": "Approved before departure",
            "zh": "发车前批准"
          },
          {
            "vi": "Duyệt sáng hôm sau",
            "en": "Approved next morning",
            "zh": "翌晨批准"
          }
        ],
        [
          {
            "vi": "Bình, B1 và B2",
            "en": "Binh, B1 and B2",
            "zh": "平，B1与B2"
          },
          {
            "vi": "Người mới dùng mã",
            "en": "Novice uses code",
            "zh": "新人用码"
          },
          {
            "vi": "Mất mạng, dùng giấy",
            "en": "Offline, paper fallback",
            "zh": "断网改纸"
          }
        ],
        [
          {
            "vi": "Chi, C1 và C2",
            "en": "Chi, C1 and C2",
            "zh": "芝，C1与C2"
          },
          {
            "vi": "Đêm dùng giấy",
            "en": "Paper at night",
            "zh": "夜间用纸"
          },
          {
            "vi": "Ủy quyền từ xa",
            "en": "Remote delegation",
            "zh": "远程授权"
          }
        ]
      ]
    },
    "sections": [
      {
        "id": "study-24-1",
        "heading": {
          "vi": "Chiếc sổ vẫn nằm cạnh máy quét",
          "en": "The notebook beside the scanner",
          "zh": "扫描仪旁的本子"
        },
        "paragraphs": [
          {
            "vi": "Trong hồ sơ mô phỏng của doanh nghiệp An, người phụ trách dự án báo cáo mọi nhân viên đều có tài khoản. Một bức ảnh chụp bàn giao ca lại cho thấy cuốn sổ ghi số thùng thiếu nằm ngay cạnh máy quét. AI đọc hai mô tả rồi gợi ý rằng nhân viên lớn tuổi ngại công nghệ. Trong hồ sơ chưa có tuổi người dùng, thậm chí chưa rõ ai viết sổ. Người nghiên cứu có thể biến gợi ý ấy thành một câu hỏi có thể kiểm tra bằng cách nào?",
            "en": "In the simulated An file the project lead reports universal staff accounts. A handover photo shows a notebook recording missing cartons beside the scanner. AI suggests older staff resist technology. The file contains no ages and even the writer is unknown. How can a researcher turn the suggestion into a testable question?",
            "zh": "模拟企业安的项目负责人报告全员有账号。交班照片显示扫描仪旁有记录缺箱的本子。AI猜测年长员工抵触技术。档案既无年龄也不知谁写的。研究者如何把猜测改成可检验的问题？"
          },
          {
            "vi": "Thử hỏi trong những điều kiện nào nhân viên dùng bản ghi điện tử để giải quyết sai lệch tồn kho trước khi xuất hàng. Câu hỏi giữ lại điều quan sát được ở bàn giao ca và để mở khả năng người viết sổ chính là người sử dụng máy thành thạo nhất. Họ có thể ghi tạm vì phần mềm khóa số lượng ngay khi đóng đơn. Cũng có thể quy định của quản đốc yêu cầu chữ ký tay. Hai lý do dẫn tới hai cách sửa quy trình hoàn toàn khác nhau.",
            "en": "Ask when staff use electronic records to resolve stock discrepancies before dispatch. This preserves the handover observation and allows the writer to be the most skilled operator. They may jot down figures because closing an order locks quantities. A supervisor may instead require handwritten signatures. Each calls for a different process change.",
            "zh": "可问员工在什么条件下会在发货前用电子记录解决库存差异。这保留了交班观察，也允许记录者恰是最熟练的操作者。关单锁定数量可能迫使暂记，主管也可能要求手签。两种理由需要完全不同的流程调整。"
          },
          {
            "vi": "Nghiên cứu trường hợp (case study) cho phép khảo sát một quá trình gắn với bối cảnh vận hành của nó. Trong bài này, trường hợp là quá trình đưa hệ thống quản lý kho vào sử dụng tại một doanh nghiệp trong tám tuần sau ngày chuyển đổi. Khoảng quan sát bắt đầu khi hệ thống cũ ngừng nhận đơn mới. Các giao dịch đang xử lý ở ngày đó được gắn cờ riêng vì chúng có thể phải đi hết quy trình cũ theo hợp đồng (Crowe et al., 2011; Gerring, 2004).",
            "en": "A case study examines a process in its operating context. Our case is the introduction of warehouse management at one firm over eight weeks after switchover. Observation starts when the old system stops accepting new orders. Flag orders already underway because contracts may require the old workflow (Crowe et al., 2011; Gerring, 2004).",
            "zh": "案例研究法把过程放在运作环境中考察。本例以一家企业切换后八周内启用仓储系统的过程为案例。旧系统停止接新单时开始观察。对在途单另标，因为合同可能要求走完旧流程 (Crowe et al., 2011; Gerring, 2004)。"
          },
          {
            "vi": "Chúng tôi chọn có chủ đích tài liệu về thiết kế của Yin, xây dựng lý thuyết từ trường hợp, kiểm tra trình tự và nghiên cứu thực địa về tổ chức. Mục đích là so sánh những cách đánh giá lời giải thích trước khi mở rộng số nơi khảo sát. Với công trình chỉ tiếp cận tóm tắt, bài giới hạn nhận định ở phần tác giả báo cáo tại đó. Tất cả tên gọi doanh nghiệp, mã sự kiện và bằng chứng về kho sau đây đều là ví dụ tự dựng để thực hành.",
            "en": "We purposively selected Yin’s design work, theory building from cases, sequence checks and organizational fieldwork to compare ways to assess explanations before expanding sites. With abstract-only access we use only reported claims. All firm names, event codes and warehouse evidence below are original exercises.",
            "zh": "本文有目的地选取Yin的设计、案例建构理论、顺序核查及组织田野研究，比较扩大现场前如何评估解释。仅见摘要时只用其中报告的主张。下文企业名、事件号和仓库证据均为自拟练习。"
          }
        ],
        "leadAnswer": {
          "vi": "Một doanh nghiệp mua phần mềm mới có thể vẫn điều hành kho bằng sổ tay. Để biết điều gì đã thay đổi, hãy đi theo một giao dịch từ lúc nhân viên phát hiện chênh lệch tới lúc người có thẩm quyền chấp nhận số liệu và cho xuất hàng.",
          "en": "A company buying new software may still run its warehouse on paper. To see what changed, follow a transaction from discovery of a discrepancy to acceptance of the count and authorization to ship.",
          "zh": "企业买了新软件，仓库仍可能靠手写本运转。要了解变化，应从员工发现差异跟到负责人认可数量并批准发货。"
        }
      }
    ],
    "samplePrompt": {
      "title": {
        "vi": "Tìm phản chứng theo mã",
        "en": "Find counterevidence by ID",
        "zh": "按编号找反证"
      },
      "modelParams": {
        "vi": "Dùng phiên mới của trợ lý văn bản, tắt truy xuất ngoài và đặt nhiệt độ 0 nếu có. Ghi tên, phiên bản và ngày. Chỉ dùng thẻ mô phỏng.",
        "en": "Use a fresh text assistant session, retrieval off and temperature 0 if available. Record name, version and date. Simulated cards only.",
        "zh": "新开文本助手会话，关闭外部检索，可用时温度设0。记录名称、版本和日期。仅用模拟卡。"
      },
      "promptText": {
        "vi": "A2 xe đi trước lúc duyệt. B2 có người duyệt nhưng mất mạng và dùng giấy. C2 duyệt từ xa trước khi đi. Kiểm tra mệnh đề có người duyệt tại kho là cần và đủ. Ghi điều chưa biết.",
        "en": "A2 leaves before approval. B2 has an approver but uses paper offline. C2 receives remote approval before dispatch. Test whether on-site approval staff are necessary and sufficient. List unknowns.",
        "zh": "A2发车后获批。B2有人审批却断网用纸。C2发车前远批。检验现场审批人是否必要且充分。列未知。"
      },
      "hitlCheck": {
        "vi": "B2 thách thức tính đủ, C2 thách thức tính cần. Kiểm tra nhật ký độc lập.",
        "en": "B2 challenges sufficiency and C2 necessity. Verify independent logs.",
        "zh": "B2挑战充分性，C2挑战必要性。核查独立日志。"
      }
    },
    "checklist": [
      {
        "vi": "Đã xác định đơn vị?",
        "en": "Unit defined?",
        "zh": "单位明确吗？"
      },
      {
        "vi": "Đã kiểm tra giờ và múi giờ?",
        "en": "Clocks and zones checked?",
        "zh": "已核对时间和时区吗？"
      },
      {
        "vi": "Có lưu lời giải thích cũ?",
        "en": "Prior explanation preserved?",
        "zh": "保留原解释了吗？"
      }
    ],
    "faq": [
      {
        "q": {
          "vi": "Hai ca là hai trường hợp?",
          "en": "Are two shifts two cases?",
          "zh": "两班算两个案例吗？"
        },
        "a": {
          "vi": "Ở đây chúng là đơn vị lồng trong doanh nghiệp.",
          "en": "Here they are units within a firm.",
          "zh": "本例是企业内嵌单位。"
        }
      },
      {
        "q": {
          "vi": "Có sổ là chuyển đổi thất bại?",
          "en": "Does paper prove failure?",
          "zh": "用纸就是失败吗？"
        },
        "a": {
          "vi": "Cần biết bản nào thực sự cho phép xuất hàng.",
          "en": "Check which record authorizes release.",
          "zh": "须查哪份记录决定放行。"
        }
      },
      {
        "q": {
          "vi": "Ba nơi có đại diện toàn ngành?",
          "en": "Do three sites represent the industry?",
          "zh": "三处代表行业吗？"
        },
        "a": {
          "vi": "Chọn theo dự đoán không cho tỷ lệ toàn ngành.",
          "en": "Prediction-based selection cannot estimate prevalence.",
          "zh": "按预测选点不能估计行业比例。"
        }
      }
    ],
    "keyReferences": [
      {
        "cite": "Baxter & Jack, 2008",
        "apa": "Baxter, P., & Jack, S. (2008). Qualitative case study methodology: Study design and implementation for novice researchers. The Qualitative Report, 13(4), 544–559.",
        "url": "https://doi.org/10.46743/2160-3715/2008.1573"
      },
      {
        "cite": "Beatty & Willis, 2007",
        "apa": "Beatty, P. C., & Willis, G. B. (2007). Research synthesis: The practice of cognitive interviewing. Public Opinion Quarterly, 71(2), 287–311.",
        "url": "https://doi.org/10.1093/poq/nfm006"
      },
      {
        "cite": "Campbell, 1975",
        "apa": "Campbell, D. T. (1975). “Degrees of freedom” and the case study. Comparative Political Studies, 8(2), 178–193.",
        "url": "https://doi.org/10.1177/001041407500800204"
      },
      {
        "cite": "Collier, 2011",
        "apa": "Collier, D. (2011). Understanding process tracing. PS: Political Science & Politics, 44(4), 823–830.",
        "url": "https://doi.org/10.1017/s1049096511001429"
      },
      {
        "cite": "Crowe et al., 2011",
        "apa": "Crowe, S., Cresswell, K., Robertson, A., Huby, G., Avery, A., & Sheikh, A. (2011). The case study approach. BMC Medical Research Methodology, 11(1), Article 100.",
        "url": "https://doi.org/10.1186/1471-2288-11-100"
      },
      {
        "cite": "Eisenhardt, 1989",
        "apa": "Eisenhardt, K. M. (1989). Making fast strategic decisions in high-velocity environments. Academy of Management Journal, 32(3), 543–576.",
        "url": "https://doi.org/10.2307/256434"
      },
      {
        "cite": "Eisenhardt & Graebner, 2007",
        "apa": "Eisenhardt, K. M., & Graebner, M. E. (2007). Theory building from cases: Opportunities and challenges. Academy of Management Journal, 50(1), 25–32.",
        "url": "https://doi.org/10.5465/amj.2007.24160888"
      },
      {
        "cite": "Flyvbjerg, 2006",
        "apa": "Flyvbjerg, B. (2006). Five misunderstandings about case-study research. Qualitative Inquiry, 12(2), 219–245.",
        "url": "https://doi.org/10.1177/1077800405284363"
      },
      {
        "cite": "Gerring, 2004",
        "apa": "Gerring, J. (2004). What is a case study and what is it good for? American Political Science Review, 98(2), 341–354.",
        "url": "https://doi.org/10.1017/s0003055404001182"
      },
      {
        "cite": "Gersick, 1988",
        "apa": "Gersick, C. J. G. (1988). Time and transition in work teams: Toward a new model of group development. Academy of Management Journal, 31(1), 9–41.",
        "url": "https://doi.org/10.2307/256496"
      },
      {
        "cite": "Gioia et al., 2013",
        "apa": "Gioia, D. A., Corley, K. G., & Hamilton, A. L. (2013). Seeking qualitative rigor in inductive research: Notes on the Gioia methodology. Organizational Research Methods, 16(1), 15–31.",
        "url": "https://doi.org/10.1177/1094428112452151"
      },
      {
        "cite": "Guenette & Marshall, 2009",
        "apa": "Guenette, F., & Marshall, A. (2009). Time line drawings: Enhancing participant voice in narrative interviews on sensitive topics. International Journal of Qualitative Methods, 8(1), 85–92.",
        "url": "https://doi.org/10.1177/160940690900800108"
      },
      {
        "cite": "Meyer, 2018",
        "apa": "Meyer, M. N. (2018). Practical tips for ethical data sharing. Advances in Methods and Practices in Psychological Science, 1(1), 131–144.",
        "url": "https://doi.org/10.1177/2515245917747656"
      },
      {
        "cite": "Nowell et al., 2017",
        "apa": "Nowell, L. S., Norris, J. M., White, D. E., & Moules, N. J. (2017). Thematic analysis: Striving to meet the trustworthiness criteria. International Journal of Qualitative Methods, 16(1), Article 1609406917733847.",
        "url": "https://doi.org/10.1177/1609406917733847"
      },
      {
        "cite": "Orlikowski, 1992",
        "apa": "Orlikowski, W. J. (1992). The duality of technology: Rethinking the concept of technology in organizations. Organization Science, 3(3), 398–427.",
        "url": "https://doi.org/10.1287/orsc.3.3.398"
      },
      {
        "cite": "Orlikowski, 2000",
        "apa": "Orlikowski, W. J. (2000). Using technology and constituting structures: A practice lens for studying technology in organizations. Organization Science, 11(4), 404–428.",
        "url": "https://doi.org/10.1287/orsc.11.4.404.14600"
      },
      {
        "cite": "Prasad, 1993",
        "apa": "Prasad, P. (1993). Symbolic processes in the implementation of technological change: A symbolic interactionist study of work computerization. Academy of Management Journal, 36(6), 1400–1429.",
        "url": "https://doi.org/10.2307/256817"
      },
      {
        "cite": "Rashid et al., 2019",
        "apa": "Rashid, Y., Rashid, A., Warraich, M. A., Sabir, S. S., & Waseem, A. (2019). Case study method: A step-by-step guide for business researchers. International Journal of Qualitative Methods, 18, Article 1609406919862424.",
        "url": "https://doi.org/10.1177/1609406919862424"
      },
      {
        "cite": "Ryan & Bernard, 2003",
        "apa": "Ryan, G. W., & Bernard, H. R. (2003). Techniques to identify themes. Field Methods, 15(1), 85–109.",
        "url": "https://doi.org/10.1177/1525822x02239569"
      },
      {
        "cite": "Seawright & Gerring, 2008",
        "apa": "Seawright, J., & Gerring, J. (2008). Case selection techniques in case study research: A menu of qualitative and quantitative options. Political Research Quarterly, 61(2), 294–308.",
        "url": "https://doi.org/10.1177/1065912907313077"
      },
      {
        "cite": "Tracy, 2010",
        "apa": "Tracy, S. J. (2010). Qualitative quality: Eight “big-tent” criteria for excellent qualitative research. Qualitative Inquiry, 16(10), 837–851.",
        "url": "https://doi.org/10.1177/1077800410383121"
      },
      {
        "cite": "Yin, 2018",
        "apa": "Yin, R. K. (2018). Case study research and applications: Design and methods (6th ed.). SAGE Publications.",
        "url": "https://us2.sagepub.com/en-us/nam/case-study-research-and-applications/book250150"
      }
    ],
    "dictionarySlugs": [
      "case-study",
      "type-1-single-case-holistic-design",
      "type-2-single-case-embedded-design",
      "type-4-multiple-case-embedded-design",
      "literal-replication-tai-lap-truc-tiep",
      "theoretical-replication-tai-lap-ly-thuyet",
      "within-case-analysis-vs-cross-case-synthesis",
      "pattern-matching",
      "explanation-building",
      "analytical-generalization-vs-statistical-generalization"
    ],
    "relatedArticleIds": [
      "ai-art-17",
      "ai-art-15",
      "ai-art-22"
    ],
    "actionLabHref": "/phuong-phap-nghien-cuu/soan-phuong-phap",
    "actionLabLabel": {
      "vi": "Soạn phần phương pháp",
      "en": "Draft the methods",
      "zh": "撰写方法"
    }
  }
];

export default {
  "abstract": {
    "vi": "Một hệ số hồi quy chung có thể che mất việc tỉnh đã triển khai chính sách được dùng làm đối chứng cho tỉnh mới tham gia. Chuyên khảo dùng bảng mô phỏng ba tỉnh trong năm năm để truy vết các phép so sánh và đối chiếu nghiên cứu phương pháp với bằng chứng từ thí nghiệm giả dược. Người đọc lập lịch áp dụng, tính tác động trung bình trên nhóm được can thiệp tại từng năm rồi dựng lại hồi quy có hiệu ứng tỉnh và năm. Trong ví dụ, tác động năm đầu ở tỉnh B được ước lượng là ba điểm phần trăm khi so với C nhưng bằng không nếu dùng thay đổi cùng kỳ của A. Hệ số hồi quy chung bằng 4,25 trong khi trung bình năm đầu là 3,5. Bài phân tích vai trò của xu hướng song song, phản ứng trước, cơ cấu hồ sơ và phụ thuộc theo thời gian. Ba tỉnh chỉ đủ minh họa số học, chưa cho phép suy luận dựa trên nhiều cụm.",
    "en": "A pooled coefficient can hide a treated province serving as a newcomer’s control. We use a simulated five-year panel of three provinces to trace comparisons and contrast methods with placebo evidence. Readers construct the calendar, compute group-time effects on treated units and reconstruct province and year fixed effects regression. B’s first-year estimate is three percentage points against C but zero using A’s contemporaneous change. The regression gives 4.25 while the first-year average is 3.5. We examine parallel trends, anticipation, filing composition and serial dependence. Three provinces illustrate arithmetic without enabling many-cluster inference.",
    "zh": "总体系数可能掩盖已实施省作为新省对照的情况。本文用三省五年模拟面板追踪比较，对照方法文献与安慰剂证据。读者构建日历，计算组别时期处理效应，重建省和年固定效应回归。B首年对C估计三个百分点，用A同期变化却为零。回归系数4.25，首年均值3.5。文章讨论平行趋势、预期反应、申请构成和时间依赖。三省只演示算术，不支持多聚类推断。"
  },
  "sections": [
    {
      "id": "study-23-2",
      "heading": {
        "vi": "Tạo lịch áp dụng có thể kiểm tra",
        "en": "Building an auditable adoption calendar",
        "zh": "建立可核查的实施日历"
      },
      "paragraphs": [
        {
          "vi": "Tạo các cột tỉnh, năm, năm đầu mở, trạng thái hoạt động, số hồ sơ đủ điều kiện và số hoàn thành đúng hạn. Đặt năm từ 2018 đến 2022 theo thứ tự tăng dần. Để tính đơn giản, cho mỗi ô có một trăm hồ sơ và coi số hoàn thành đúng hạn cũng là trị số phần trăm. A lần lượt có 40, 42, 48, 52, 57. B có 50, 52, 54, 56, 61. C có 30, 32, 34, 36, 38. Không có hàng trống.",
          "en": "Create province, year, first opening year, operating status, eligible files and on-time completions. Order years 2018 through 2022. Give each cell one hundred files so counts are also percentages. A has 40, 42, 48, 52, 57. B has 50, 52, 54, 56, 61. C has 30, 32, 34, 36, 38. No rows are missing.",
          "zh": "建省、年、首开年、运营状态、合格申请数与按时完成数列。2018至2022年升序排列。各格一百件，完成数也等于百分数。A为40、42、48、52、57。B为50、52、54、56、61。C为30、32、34、36、38。没有缺行。"
        },
        {
          "vi": "Mã hóa trạng thái A thành 0, 0, 1, 1, 1 và B thành 0, 0, 0, 0, 1. C có năm số không. Lưu năm đầu dưới dạng riêng để có thể tạo lại biến trạng thái. Nếu dùng số không làm mã nhóm chưa từng áp dụng trong một thư viện, đừng so trực tiếp năm lịch lớn hơn hoặc bằng năm đầu mà quên điều kiện năm đầu khác không. Lỗi này biến C thành tỉnh đã áp dụng ở mọi năm. Hãy đếm bốn ô đang hoạt động trước khi chạy tiếp.",
          "en": "Code A as 0, 0, 1, 1, 1 and B as 0, 0, 0, 0, 1. C has five zeros. Store first year separately for reconstruction. If software codes never treated as zero, require a nonzero first year before testing calendar year greater than or equal to it. Otherwise C becomes treated throughout. Count four active cells before continuing.",
          "zh": "A编码0、0、1、1、1，B为0、0、0、0、1。C有五个零。另存首年以便重建。软件若用零表示从未处理，比较年份大于等于首年前须先要求首年非零。否则C会始终算已处理。继续前数出四个运营格。"
        },
        {
          "vi": "Cần phân biệt ngày ký quyết định, ngày thông báo cho người dân và ngày nhân viên thực sự nhận hồ sơ. Nếu thông báo sớm khiến doanh nghiệp hoãn nộp để chờ được hướng dẫn, năm ngay trước ngày mở đã bị ảnh hưởng. Hãy tra nhật ký nhận hồ sơ theo tháng, lịch tập huấn và thông báo của từng tỉnh. Khi có căn cứ về phản ứng trước, xác định lại khoảng thời gian có thể dùng làm nền và loại khỏi nhóm đối chứng những tỉnh đã bước vào khoảng phản ứng đó (Callaway & Sant’Anna, 2021; Miller, 2023).",
          "en": "Distinguish signing, public notice and actual intake dates. Early announcements may induce delayed filing, affecting the preceding year. Check monthly intake logs, training schedules and local notices. Where anticipation is credible redefine usable baseline periods and exclude controls already within their anticipation window (Callaway & Sant’Anna, 2021; Miller, 2023).",
          "zh": "区分签署、公告和实际受理日期。提前公告可能使企业推迟申报，影响开设前一年。查月度日志、培训日程和各省公告。有预期反应依据时重定基期，排除已进入预期窗口的对照省 (Callaway & Sant’Anna, 2021; Miller, 2023)。"
        },
        {
          "vi": "Mẫu số một trăm cố định giúp nhìn rõ phép trừ nhưng che một khó khăn thực địa. Bộ phận mới có thể khiến nhiều người từng bỏ cuộc nay nộp hồ sơ khó hơn. Tỷ lệ đúng hạn trong số hồ sơ đã nộp có thể giảm dù cùng một loại hồ sơ được xử lý nhanh hơn. Cần báo thêm số người bắt đầu, số nộp thành công và cơ cấu hồ sơ. Nếu mục tiêu là khả năng tiếp cận của toàn dân, chỉ theo dõi hồ sơ đã nộp sẽ bỏ mất một phần quan trọng.",
          "en": "A constant hundred clarifies arithmetic but hides field difficulty. The desk may bring complex filings from people who once gave up. Timeliness among submissions may fall despite faster processing for comparable files. Report starts, successful submissions and case mix. Submitted files miss an important part of population access.",
          "zh": "固定一百便于看减法，却隐藏现实困难。服务台可能让原本放弃者提交复杂申请。同类办得更快，已提交件的按时率仍可能下降。应另报启动数、成功提交数及构成。若目标是全民可及性，只看提交件会遗漏重要部分。"
        }
      ],
      "leadAnswer": {
        "vi": "Phân tích dữ liệu bảng (panel data analysis) cần một quy tắc nhận diện đơn vị giữ nguyên qua thời gian. Trong ví dụ, mỗi hàng ứng với một tỉnh trong một năm. Mỗi tỉnh có năm hàng ngay cả khi chưa từng mở bộ phận hỗ trợ (Mundlak, 1978).",
        "en": "Panel data analysis requires a stable unit identifier over time. Each row is one province-year. Every province has five rows even if it never opens a desk (Mundlak, 1978).",
        "zh": "面板数据分析需要跨期稳定的单位标识。本例每行是一个省年。每省都有五行，即使从未开设服务台 (Mundlak, 1978)。"
      }
    },
    {
      "id": "study-23-3",
      "heading": {
        "vi": "Tính từng ô trước khi gộp",
        "en": "Calculate cells before aggregation",
        "zh": "合并前逐格计算"
      },
      "paragraphs": [
        {
          "vi": "Tác động trung bình lên nhóm được can thiệp (average treatment effect on the treated, ATT) tại ô nhóm g và năm t so sánh hai kết quả tiềm năng cho chính nhóm bắt đầu năm g. Một kết quả gắn với việc áp dụng theo lịch thực, kết quả kia gắn với việc chưa áp dụng đến hết t. Chỉ kết quả đầu được quan sát khi t từ g trở đi. Dùng chữ trung bình ở đây đòi hỏi nói rõ trung bình trên tỉnh hay trên hồ sơ và điều kiện để một tỉnh vào nhóm (Callaway & Sant’Anna, 2021; Heckman et al., 1997).",
          "en": "The average treatment effect on the treated (ATT) for group g at t contrasts two potential outcomes for that same adoption cohort, actual rollout versus remaining untreated through t. Only the former is observed from g onward. Specify whether averaging over provinces or files and what makes a province eligible (Callaway & Sant’Anna, 2021; Heckman et al., 1997).",
          "zh": "组g在t年的处理组平均处理效应（ATT）比较同一首年组的两个潜在结果，即按实际日历采用与截至t仍未采用。自g起只见前者。须说明按省还是按申请平均，以及入组条件 (Callaway & Sant’Anna, 2021; Heckman et al., 1997)。"
        },
        {
          "vi": "Với A trong năm 2020, lấy 2019 làm nền. A tăng từ 42 lên 48, tức sáu điểm phần trăm. B từ 52 lên 54 và C từ 32 lên 34, đều tăng hai điểm. Dùng một trong hai hoặc trung bình cả hai cho quỹ đạo phản thực (counterfactual trajectory) ở A cho kết quả 42 cộng hai bằng 44. Chênh lệch giữa 48 quan sát và 44 dựng lại là bốn. Việc B và C cho cùng đáp số trong bài tập không bảo đảm chúng giống nhau ở các đặc điểm khác.",
          "en": "For A in 2020 use 2019. A rises from 42 to 48, six percentage points. B rises from 52 to 54 and C from 32 to 34, both two. Either change or their mean gives a counterfactual trajectory for A reaching 42 plus two, or 44. Observed 48 minus reconstructed 44 gives four. Agreement between B and C here cannot establish similarity elsewhere.",
          "zh": "A在2020年用2019作基期。A从42到48，升六个百分点。B从52到54，C从32到34，均升二。用任一变化或两者平均，A的反事实轨迹到42加二即44。实际48减重建44得四。B、C答案相同不保证其他特征相同。"
        },
        {
          "vi": "Tiếp tục giữ năm gốc 2019 cho A trong hai năm sau. Đến 2021, mức tăng của A là mười trong khi B và C tăng bốn, cho hiệu sáu. Năm 2022, B mở bộ phận nên chỉ còn C làm đối chứng. A tăng mười lăm và C tăng sáu, cho hiệu chín. Nếu thay năm gốc mỗi lần bằng năm ngay trước đó, năm 2022 ta chỉ thấy năm trừ hai bằng ba. Con số ba là thay đổi thêm trong năm của chênh lệch đã tích lũy.",
          "en": "Keep 2019 for A. By 2021 A gains ten versus four in B and C, yielding six. B opens in 2022 so only C remains. A gains fifteen and C six, yielding nine. Rolling the baseline to the preceding year gives only five minus two, or three in 2022. That is the annual increment in the accumulated gap.",
          "zh": "A继续以2019为基期。到2021年A增十，B、C增四，差六。2022年B开设，仅余C。A增十五，C增六，差九。若滚动改用上一年，2022年只得五减二即三，这是累计差距当年新增量。"
        },
        {
          "vi": "Với B, dùng năm 2021 làm nền. B tăng năm điểm phần trăm còn C tăng hai nên ước lượng cho năm đầu là ba. Giả sử AI thấy A có cùng mức tăng hai điểm với B trước năm 2020 và quyết định dùng A thay C. Trong 2022, A tăng từ 52 lên 57, đúng bằng mức tăng của B. Phép trừ cho số không. Chênh lệch ba điểm giữa hai đáp án bằng đúng phần tác động ở A tăng từ sáu lên chín theo cách dựng của ví dụ.",
          "en": "For B use 2021. B gains five points versus C’s two, giving three in year one. Suppose AI notices A and B both gained two before 2020 and substitutes A for C. A rises from 52 to 57 in 2022, exactly B’s increase. Subtraction gives zero. The three-point discrepancy equals A’s effect growing from six to nine in the example.",
          "zh": "B用2021为基期。B增五点，C增两点，首年估计三。假设AI因2020年前A与B同升两点而改用A。2022年A从52到57，恰与B同增，相减为零。两答案相差三点，恰等于例中A效应从六增至九。"
        },
        {
          "vi": "Cách tiếp cận Callaway và Sant’Anna (Callaway and Sant’Anna approach) tổ chức việc ước lượng theo nhóm và thời gian rồi gộp theo câu hỏi. Trong bảng nhỏ này ta có thể dùng riêng C từ đầu để giữ đối chứng ổn định. Cũng có thể dùng cả nhóm chưa đến lượt khi còn phù hợp. Quy tắc thứ hai tăng số đơn vị có thể dùng ở đầu kỳ nhưng thay thành phần so sánh về cuối kỳ. Báo cáo cần cho biết lựa chọn nào đã tạo ra từng ô và lý do chấp nhận nó (Callaway & Sant’Anna, 2021).",
          "en": "The Callaway and Sant’Anna approach estimates group-time effects and aggregates by question. Here use C throughout for a stable comparison or add eligible not-yet adopters. The latter enlarges early comparisons but changes composition later. Report which choice generated each cell and why (Callaway & Sant’Anna, 2021).",
          "zh": "Callaway与Sant’Anna方法按组和时间估计，再按问题汇总。可始终仅用C保持对照稳定，或加入尚未轮到的合格组。后者增加前期单位但后期构成改变。应逐格说明选择和理由 (Callaway & Sant’Anna, 2021)。"
        }
      ],
      "leadAnswer": {
        "vi": "Trong DiD lệch thời điểm (staggered difference-in-differences), hãy nhóm tỉnh theo năm đầu áp dụng. Đối với mỗi năm cần đánh giá, xác định tỉnh nào còn chưa chịu ảnh hưởng trong cả năm gốc lẫn năm đang xét. Danh sách hợp lệ thường ngắn dần về cuối kỳ (Callaway & Sant’Anna, 2021; Goodman-Bacon, 2021).",
        "en": "In staggered difference-in-differences group provinces by first adoption year. For each evaluation year identify provinces unaffected in both baseline and evaluation years. Eligible lists often shrink over time (Callaway & Sant’Anna, 2021; Goodman-Bacon, 2021).",
        "zh": "交错双重差分法按首年分省组。对每个评价年确定哪些省在基期及评价年都未受影响。合格名单常随时间缩短 (Callaway & Sant’Anna, 2021; Goodman-Bacon, 2021)。"
      }
    },
    {
      "id": "study-23-4",
      "heading": {
        "vi": "Ba cách tính trung bình và một hệ số hồi quy",
        "en": "Three averages and a regression coefficient",
        "zh": "三种平均与一个回归系数"
      },
      "paragraphs": [
        {
          "vi": "Nếu quan tâm năm đầu triển khai, lấy bốn của A năm 2020 và ba của B năm 2022, cho mỗi tỉnh trọng số một nửa. Kết quả là 3,5 điểm phần trăm. Nếu quan tâm riêng năm lịch 2022, lấy chín của A và ba của B, trung bình sáu. Nếu muốn trung bình trên mọi năm tỉnh đã triển khai quan sát được, cộng bốn, sáu, chín, ba rồi chia bốn, được 5,5. Khi ấy A chiếm ba phần tư vì có nhiều năm theo dõi hơn.",
          "en": "For first years average A’s four in 2020 and B’s three in 2022 equally to get 3.5 percentage points. For calendar 2022 average nine and three for six. Across observed treated province-years sum four, six, nine and three and divide by four for 5.5. A now contributes three quarters through longer follow-up.",
          "zh": "首年取A的2020年四点与B的2022年三点，各半得3.5个百分点。仅看2022年取九与三，平均六。全部已实施省年取四、六、九、三之和除四得5.5。因随访长，A占四分之三。"
        },
        {
          "vi": "Bây giờ dựng lại ước lượng tác động cố định (fixed effects estimator) có cả hiệu ứng tỉnh và năm trên bảng cân bằng, không thêm biến giải thích khác và cho từng hàng trọng số như nhau. Gọi D là trạng thái hoạt động. Lấy D trừ trung bình theo tỉnh, trừ tiếp trung bình theo năm rồi cộng lại trung bình chung. Đây là phần biến thiên còn lại sau khi đã loại hai tập chỉ báo. Tính tương tự cho kết quả Y để có thể hồi quy hai phần còn lại qua gốc (Mundlak, 1978; de Chaisemartin & D’Haultfœuille, 2020).",
          "en": "Reconstruct the fixed effects estimator with province and year effects on a balanced panel, equal row weights and no additional controls. From operating status D subtract its province and year means and add the grand mean. This residual removes both indicator sets. Do likewise for outcome Y and regress residuals through the origin (Mundlak, 1978; de Chaisemartin & D’Haultfœuille, 2020).",
          "zh": "在平衡面板上重建省与年份双向固定效应估计量，等行权且无其他控制。运营状态D减省均值再减年均值，加回总均值，得到剔除两套指标后的残差。对结果Y同样处理，残差过原点回归 (Mundlak, 1978; de Chaisemartin & D’Haultfœuille, 2020)。"
        },
        {
          "vi": "Trung bình D của A là ba phần năm, của B là một phần năm, của C bằng không. Theo năm, hai năm đầu bằng không, hai năm tiếp bằng một phần ba và năm cuối bằng hai phần ba. Trung bình chung bằng bốn phần mười lăm. Thử ô A năm 2022. Một trừ ba phần năm trừ hai phần ba cộng bốn phần mười lăm đúng bằng không. Ô có ước lượng tác động lớn nhất lại không có phần dư D để góp trực tiếp vào tử số hồi quy.",
          "en": "D averages three fifths in A, one fifth in B and zero in C. Annual means are zero twice, one third twice and two thirds last. Overall it is four fifteenths. In A in 2022 one minus three fifths minus two thirds plus four fifteenths is zero. The largest effect cell has zero D residual for direct contribution to the numerator.",
          "zh": "D的省均值A为五分之三，B为五分之一，C为零。年均值前两年零，随后两年三分之一，最后三分之二。总均值十五分之四。A在2022年一减五分之三减三分之二加十五分之四恰为零。最大效应格的D残差为零，不直接贡献回归分子。"
        },
        {
          "vi": "Để kiểm lại toàn bộ, nhân phần dư D với mười lăm cho dễ ghi. A có dãy −5, −5, 5, 5, 0. B có 1, 1, −4, −4, 6. C có 4, 4, −1, −1, −6. Mọi tổng hàng và tổng cột đều bằng không. Nhân từng số với Y gốc rồi cộng được 68. Nhân từng số với D gốc rồi cộng được 16. Tỷ số 68 chia 16 bằng 4,25. Hệ số nhân mười lăm đã triệt tiêu ở tỷ số.",
          "en": "For audit multiply D residuals by fifteen. A gives −5, −5, 5, 5, 0. B gives 1, 1, −4, −4, 6. C gives 4, 4, −1, −1, −6. Every row and column sums to zero. Products with raw Y sum to 68, with raw D to 16. The ratio is 4.25. The scale factor cancels.",
          "zh": "为复核把D残差乘十五。A为−5、−5、5、5、0。B为1、1、−4、−4、6。C为4、4、−1、−1、−6。各行列和均为零。与原Y逐项乘积和68，与原D为16。比值4.25，十五倍抵消。"
        },
        {
          "vi": "Theo cấu trúc mô phỏng với xu hướng chung, có thể viết lại 4,25 bằng cách lấy các tác động bốn, sáu, chín và ba nhân lần lượt với 5, 5, 0 và 6 rồi chia 16. Trong bảng này không có trọng số âm trên bốn tác động, dù nhiều phần dư ở các hàng chưa can thiệp là âm. Trong thiết kế khác, ngay cả trọng số trên tác động cũng có thể âm. Vì vậy chỉ nhìn dấu của phần dư ở một hàng đối chứng rồi kết luận ngay là sai (de Chaisemartin & D’Haultfœuille, 2020).",
          "en": "With the simulated common trend, weight four, six, nine and three by 5, 5, 0 and 6 respectively and divide by 16 to recover 4.25. No effect weight is negative here despite negative untreated residuals. Other designs can have negative effect weights. A control row’s residual sign alone cannot diagnose this (de Chaisemartin & D’Haultfœuille, 2020).",
          "zh": "在模拟共同趋势下，四、六、九、三分别乘5、5、0、6再除16得4.25。虽有未处理行负残差，四项效应权重均非负。其他设计的效应权重也可能为负。不能只凭对照行残差符号判断 (de Chaisemartin & D’Haultfœuille, 2020)。"
        },
        {
          "vi": "Phân rã Goodman-Bacon (Goodman-Bacon decomposition) cung cấp một góc nhìn bổ sung bằng các so sánh hai nhóm qua hai khoảng thời gian. Hãy liệt kê A với C, B với C, A với B khi B chưa mở và B với A khi A đã mở. Một khoảng có thể gồm nhiều năm lấy trung bình. Vì vậy số không ở phép so B với A chỉ dùng 2021 và 2022 phía trên minh họa cơ chế nhiễm, không tự động bằng giá trị của cả thành phần dùng nhiều năm (Goodman-Bacon, 2021).",
          "en": "The Goodman-Bacon decomposition offers another view through two-group, two-period comparisons. List A against C, B against C, A against not-yet B and B against already treated A. Periods may average multiple years. The zero from B against A using just 2021 and 2022 illustrates contamination without necessarily equaling a multiyear component (Goodman-Bacon, 2021).",
          "zh": "Goodman-Bacon分解从两组两期比较提供另一视角。列A对C、B对C、A对尚未开的B及B对已开的A。每期可平均多年。前面只用2021和2022的B对A得零，说明污染机制，未必等于多年分量 (Goodman-Bacon, 2021)。"
        },
        {
          "vi": "Có thể tính ngay thành phần cuối bằng cách gộp 2020 và 2021 làm khoảng trước của B khi A đã mở. Trung bình của B là 55, của A là 50. Đến 2022, B tăng sáu so với khoảng này và A tăng bảy. Hiệu bằng âm một. Như vậy so sánh dùng đối chứng đã mở còn có thể đảo dấu trong cùng ví dụ. Điều này không mâu thuẫn với hệ số chung dương, bởi các so sánh khác cũng góp phần hình thành nó.",
          "en": "Compute the last component using 2020 and 2021 as B’s preperiod after A opened. B averages 55 and A 50. By 2022 B gains six and A seven. The difference is minus one. An already treated control can even reverse sign here. The positive overall coefficient includes other comparisons too.",
          "zh": "最后一项把A已开而B未开的2020与2021合为前期。B均值55，A为50。到2022年B增六，A增七，差负一。已处理对照甚至可令符号反转。总系数为正还因为有其他比较。"
        }
      ],
      "leadAnswer": {
        "vi": "Cùng bốn ô tác động có thể trả lời nhiều câu hỏi khác nhau. Muốn kiểm tra mã gộp của AI, hãy viết trọng số bên cạnh từng ô trước khi tính tổng. Trọng số cho biết một tỉnh được tính bao nhiêu lần và năm nào đang quyết định kết quả.",
        "en": "Four effects can answer several questions. To audit AI aggregation write a weight beside each cell before summing. Weights show how often each province counts and which years drive results.",
        "zh": "四个效应格能回答不同问题。核查AI汇总代码时先在每格旁写权重再求和。权重显示各省计算几次及哪些年份决定结果。"
      }
    },
    {
      "id": "study-23-5",
      "heading": {
        "vi": "Kiểm tra xu hướng trước khi tin nhóm đối chứng",
        "en": "Examining trends before trusting a control",
        "zh": "相信对照前检查趋势"
      },
      "paragraphs": [
        {
          "vi": "Từ 2018 đến 2019, tất cả tỉnh tăng hai điểm phần trăm. Đó là một thay đổi duy nhất để xem xét A trước khi mở. Với B và C có thể tính thêm các thay đổi đến 2021. Hãy vẽ mức và chênh lệch từng năm, ghi những lần đổi phần mềm đếm hồ sơ hay thay chuẩn đúng hạn. Một biểu đồ đẹp với hai chấm trước can thiệp không phân biệt được xu hướng bền vững với sự trùng hợp trong một năm.",
          "en": "All provinces gained two points from 2018 to 2019. That gives only one pre-opening change for A. Compare B and C further through 2021. Plot annual levels and gaps, marking software or deadline changes. A neat graph with two prepoints cannot distinguish durable trends from one year’s coincidence.",
          "zh": "2018至2019各省升两点，A开设前仅这一段变化。B与C还能比较至2021年。画逐年水平和差距，标记计数软件或时限调整。两个政策前点的漂亮图形无法区分长期趋势与一年巧合。"
        },
        {
          "vi": "Hãy hỏi điều gì đã quyết định lịch mở. Nếu tỉnh A được ưu tiên vì tồn đọng tăng mạnh cuối năm 2019, mức tăng sau đó có thể phản ánh việc giải quyết một đợt bất thường. Nếu C phải chờ do thiếu mạng cáp và cùng lúc nhận một dự án hạ tầng khác, xu hướng của C cũng có thể khác. Tìm biên bản xếp thứ tự, quy định phân bổ kinh phí và lịch dự án liên quan. Những thông tin ấy tạo căn cứ đánh giá khả năng so sánh mà biểu đồ khó cung cấp.",
          "en": "Ask what determined rollout. A’s priority after a late 2019 backlog could mean subsequent recovery reflects an unusual episode. C might wait for cables while receiving another infrastructure project, changing its trend. Seek priority minutes, funding rules and project calendars. These inform comparability beyond a graph.",
          "zh": "要问实施顺序由何决定。若A因2019年底积压而优先，随后反弹可能是异常事件消退。C若因缺光缆等待却同时获其他基建项目，趋势也可能改变。查排序记录、拨款规定和项目日程，补充图形难以提供的可比依据。"
        },
        {
          "vi": "Trong một phân tích theo thời gian sự kiện, đặt năm mở là mốc không, năm trước đó là âm một và năm tiếp theo là một. Ở mốc không có cả A và B, còn mốc một và hai chỉ có A. Đường nối trung bình 3,5 với sáu rồi chín có thể gợi cảm giác hiệu quả tăng dần cho mọi tỉnh. Hãy vẽ thêm đường chỉ gồm A từ bốn lên sáu rồi chín. Ghi bên dưới số nhóm đóng góp tại mỗi mốc để người đọc thấy B chưa có cơ hội cung cấp số liệu dài hạn (Callaway & Sant’Anna, 2021; Miller, 2023).",
          "en": "Set opening year to event zero, preceding year to minus one and following year to one. Zero includes A and B while one and two include only A. Connecting 3.5, six and nine suggests universal growth. Also plot A alone at four, six and nine. Show contributing cohorts per date to reveal B lacks long follow-up (Callaway & Sant’Anna, 2021; Miller, 2023).",
          "zh": "事件时间以开设年为零，前一年负一，后一年一。零期有A和B，一期二期仅A。连接3.5、六、九像是普遍递增。还应画仅A的四、六、九，并标各期组数，表明B尚无长期数据 (Callaway & Sant’Anna, 2021; Miller, 2023)。"
        },
        {
          "vi": "Với hồi quy có biến chỉ báo cho các năm quanh sự kiện và hai bộ hiệu ứng cố định, hệ số của một mốc trước khi mở có thể chịu ảnh hưởng của tác động ở mốc khác khi các nhóm phản ứng khác nhau. Sun và Abraham phân tích cơ chế này. Do đó một dấu hiệu khác thường trước năm mở cần được xem xét cả về lịch phản ứng thật lẫn cách ước lượng. Ngược lại, việc kiểm định không phát hiện khác biệt có thể đơn giản vì không đủ khả năng phát hiện (Roth, 2022; Sun & Abraham, 2021).",
          "en": "In two-way fixed effects event regressions a pre-opening coefficient may reflect other periods’ effects when cohorts respond differently. Sun and Abraham analyze this mechanism. Investigate anomalous leads through actual anticipation and estimation choices. Conversely, undetected differences may just reflect low power (Roth, 2022; Sun & Abraham, 2021).",
          "zh": "双向固定效应事件回归中，若组间反应不同，开设前系数可能受其他时期效应影响。Sun和Abraham分析了这一机制。异常提前项须同时查真实预期行为与估计方法。反之，未检出差异也可能仅因检验力低 (Roth, 2022; Sun & Abraham, 2021)。"
        },
        {
          "vi": "Một phép thử độ nhạy cho B là giả định nếu chưa mở, B vẫn tăng nhanh hơn C một điểm phần trăm do quy trình cũ đang được cải tiến. Khi đó B lẽ ra tăng ba thay vì hai, nên phần còn lại là hai. Nếu mức vượt xu hướng là ba, ước lượng trở về không. Đây là bài toán hòa vốn cho một sai lệch giả định. Muốn đưa ra khoảng suy luận có tính đến sai lệch, cần nêu lớp hạn chế có căn cứ trên đường xu hướng và ước lượng cả bất định lấy mẫu (Rambachan & Roth, 2023).",
          "en": "For B suppose ongoing reforms would have produced a gain one point faster than C without opening. B would rise three instead of two, leaving two. Three extra trend points bring the estimate to zero. This break-even exercise assumes bias. Inference allowing violations needs justified trend restrictions and sampling uncertainty (Rambachan & Roth, 2023).",
          "zh": "对B假设旧流程改革使其未开设也比C多升一点。则本应增三而非二，剩两点。额外趋势达三点时估计归零。这是设定偏离的临界练习。容许偏离的正式推断还须论证趋势限制并估计抽样不确定性 (Rambachan & Roth, 2023)。"
        }
      ],
      "leadAnswer": {
        "vi": "Kiểm tra giả định xu hướng song song (parallel trends assessment) đòi hỏi nêu rõ kết quả sẽ diễn biến ra sao nếu các tỉnh không mở bộ phận. Điểm trước chính sách cho ta cơ hội phát hiện mâu thuẫn với giả định, còn diễn biến sau đó khi không mở vẫn là phản thực (Rambachan & Roth, 2023; Roth, 2022).",
        "en": "A parallel trends assessment must specify what outcomes would do without desks. Pretreatment data can reveal contradictions while untreated outcomes after opening remain counterfactual (Rambachan & Roth, 2023; Roth, 2022).",
        "zh": "平行趋势假设检验须说明不开设时结果如何变化。政策前数据可揭示矛盾，开设后的未处理走势仍为反事实 (Rambachan & Roth, 2023; Roth, 2022)。"
      }
    },
    {
      "id": "study-23-6",
      "heading": {
        "vi": "Đọc bằng chứng và chọn cách ước lượng",
        "en": "Reading evidence and choosing an estimator",
        "zh": "读证据与选择估计法"
      },
      "paragraphs": [
        {
          "vi": "Bertrand và cộng sự gán luật giả ngẫu nhiên vào dữ liệu tiền lương nữ theo bang tại Hoa Kỳ. Trong một thiết kế với sai số chuẩn thông thường, tỷ lệ phát hiện hiệu ứng ở các luật giả có thể lên tới khoảng 45% ở mức danh nghĩa 5%. Đó là phép thử quy trình khi luật giả không tạo tác động theo cách xây dựng. Nó cho thấy vì sao phải xem xét sự phụ thuộc qua các năm. Không có căn cứ dùng 45% làm xác suất kết luận sai cho một tỉnh cụ thể (Bertrand et al., 2004).",
          "en": "Bertrand and colleagues randomly assigned placebo laws to US state-level female wage data. In a conventional standard-error setup apparent effects could reach about 45% of placebo laws at a nominal 5% level. Assignment creates no law effect by construction. This motivates examining serial dependence without assigning a 45% error probability to one province (Bertrand et al., 2004).",
          "zh": "Bertrand等在美国州级女性工资数据中随机赋予虚拟法律。一种常规标准误设定下，名义5%水平的虚拟法检出率可达约45%。按构造虚拟法没有效应。这说明须检查跨年依赖，不能把45%当某省误判概率 (Bertrand et al., 2004)。"
        },
        {
          "vi": "De Chaisemartin và D’Haultfœuille xem xét một vấn đề khác khi phân tích lại hai ứng dụng. Họ báo cáo khác biệt có ý nghĩa giữa ước lượng thay thế và ước lượng hồi quy tuyến tính trong cả hai trường hợp. Ở đây câu hỏi nằm ở tổ hợp tác động mà hệ số phản ánh. Thay sai số chuẩn giữ nguyên tổ hợp đó. Ngược lại, thay tổ hợp bằng những so sánh phù hợp cũng chưa giải quyết hết tương quan qua thời gian. Hai việc cần hai mục kiểm tra riêng trong hồ sơ (de Chaisemartin & D’Haultfœuille, 2020).",
          "en": "De Chaisemartin and D’Haultfœuille revisited two applications and reported significant differences between their alternative and linear regression estimates in both. Here the issue is the combination of effects represented. Changing standard errors preserves that combination. Replacing comparisons still leaves serial correlation. Audit these separately (de Chaisemartin & D’Haultfœuille, 2020).",
          "zh": "De Chaisemartin和D’Haultfœuille重看两项应用，两者中替代估计与线性回归估计均显著不同。这里问题是系数代表何种效应组合。改标准误保留原组合，换比较也未解决时间相关。应分项核查 (de Chaisemartin & D’Haultfœuille, 2020)。"
        },
        {
          "vi": "Với ba tỉnh mô phỏng, không thể dựa vào lập luận có nhiều cụm độc lập để đọc kết quả như một đánh giá chính xác. Có thêm hàng nghìn hồ sơ trong mỗi tỉnh vẫn không tạo thêm tỉnh nhận quyết định mở. Trong nghiên cứu thật, xác định cấp ra quyết định, nguồn cú sốc chung và số cụm có thay đổi trạng thái. Nếu tỉnh liền kề cùng dùng một trung tâm xử lý, giả định các tỉnh độc lập cũng cần biện minh. Bài này dừng ở số học của ước lượng điểm (Cameron & Miller, 2015).",
          "en": "Three simulated provinces cannot support many-independent-cluster inference. Thousands more files per province add no assignment units. Identify decision level, shared shocks and switching clusters. Neighboring provinces sharing a processing center also challenge independence. We stop at point-estimate arithmetic (Cameron & Miller, 2015).",
          "zh": "三个模拟省不能依赖大量独立聚类推断。省内再多几千件也不增加分配单位。须识别决策层级、共同冲击和切换状态的聚类数。邻省共用处理中心也挑战独立性。本文止于点估计算术 (Cameron & Miller, 2015)。"
        },
        {
          "vi": "Nếu xu hướng chung chỉ hợp lý sau khi xét các đặc điểm có trước chương trình, kiểm tra xem mỗi tỉnh can thiệp có tỉnh so sánh với đặc điểm tương ứng hay không. Ước lượng vững kép kết hợp mô hình thay đổi kết quả và mô hình xác suất thuộc nhóm, có thể nhất quán khi một trong hai được đặc tả đúng dưới các điều kiện nhận diện cần thiết. Dùng học máy ở bước phụ trợ không sinh ra đối chứng có đặc điểm còn thiếu. Với ba đơn vị, đừng huấn luyện một bộ phân loại tỉnh (Chang, 2020; Sant’Anna & Zhao, 2020).",
          "en": "If parallel trends require prior characteristics, check comparison support for each treated unit. Doubly robust estimation combines outcome change and propensity models and can be consistent when one is correctly specified under identification conditions. Machine learning for nuisance functions cannot create missing comparable controls. Avoid fitting a classifier on three provinces (Chang, 2020; Sant’Anna & Zhao, 2020).",
          "zh": "若平行趋势以事前特征为条件，要查各处理省有无相应对照。双重稳健估计结合结果变化和倾向模型，在识别条件下其中之一正确可获一致性。用机器学习估辅助函数无法创造缺少的对照。别拿三省训练分类器 (Chang, 2020; Sant’Anna & Zhao, 2020)。"
        },
        {
          "vi": "Một cách kiểm tra chéo là chỉ dùng các ô chưa can thiệp để ước lượng kết quả nếu chưa mở, rồi dự đoán cho từng ô đã mở và lấy hiệu với số quan sát. Cần kiểm tra mô hình có thông tin cho cả tỉnh lẫn năm cần dự báo. Nếu đến năm cuối tất cả tỉnh đều đã mở, hiệu ứng riêng năm đó trong mô hình cộng đơn giản không còn hàng chưa mở để ước lượng. Việc phần mềm điền ra một con số cần được truy lại xem đã áp đặt thêm hạn chế gì (Borusyak et al., 2024).",
          "en": "For a cross-check estimate untreated outcomes using untreated cells alone, predict treated cells and subtract from observations. Check support for each province and year. If all open by the final year, an additive model has no untreated row for that year effect. Trace any software-filled number to extra restrictions (Borusyak et al., 2024).",
          "zh": "可只用未处理格估计无政策结果，再预测已处理格并从观测中扣除。检查各省各年有无支持。若末年全开，简单加法模型无未处理行估该年效应。软件若填值，须追查额外限制 (Borusyak et al., 2024)。"
        }
      ],
      "leadAnswer": {
        "vi": "Cần tách sai số do chọn đối chứng khỏi sai số do đánh giá quá cao lượng thông tin độc lập. Một phương pháp cho đúng phép so sánh vẫn có thể báo khoảng tin cậy quá hẹp nếu coi nhiều năm của cùng tỉnh là những lần quan sát độc lập.",
        "en": "Separate control selection errors from overstated independent information. A suitable comparison can still yield narrow intervals if repeated years within a province are treated as independent.",
        "zh": "应区分对照选择错误与高估独立信息量。即使比较合适，把同省多年当独立观测仍可能使区间过窄。"
      }
    },
    {
      "id": "study-23-7",
      "heading": {
        "vi": "Nộp kèm báo cáo một bản truy vết",
        "en": "Attach an audit trail to the report",
        "zh": "随报告附上追溯记录"
      },
      "paragraphs": [
        {
          "vi": "Trước khi giao việc cho AI, chốt câu hỏi chính, năm gốc, điều kiện loại tỉnh đã phản ứng sớm, trọng số và khoảng theo dõi. Giữ một bản kế hoạch có thời điểm ghi nhận. Sau khi xem kết quả, nếu muốn chuyển sang câu hỏi về riêng năm cuối vì số liệu đầy đủ hơn, hãy báo đó là phân tích bổ sung và giữ lại câu hỏi ban đầu. Một lịch sử thay đổi rõ ràng giúp người đọc hiểu vì sao 3,5 và sáu cùng xuất hiện trong báo cáo (Nosek et al., 2018).",
          "en": "Before AI use fix question, baseline, anticipation exclusions, weights and follow-up. Timestamp the plan. If completeness later prompts a final-year question, label it additional and retain the original. Change history explains why both 3.5 and six appear (Nosek et al., 2018).",
          "zh": "使用AI前确定主问题、基期、预期反应排除、权重和随访，保存带时间计划。若看结果后因资料更全改看末年，标为补充分析并保留原问题。变更记录解释3.5与六为何并列 (Nosek et al., 2018)。"
        },
        {
          "vi": "Hãy thử cố ý đổi năm mở của B sang 2021 trong một bản sao. Lúc này chương trình kiểm tra phải loại B khỏi đối chứng của A trong năm đó và cập nhật năm gốc của B về 2020 khi không có phản ứng sớm. Nếu chỉ con số ở cột tên nhóm thay đổi còn danh sách đối chứng giữ nguyên, có thể mã đã ghi cứng tên tỉnh. Chạy phép thử trên dữ liệu mô phỏng. Nhật ký hồ sơ cá nhân chỉ được xử lý trong môi trường có quyền truy cập phù hợp (Meyer, 2018).",
          "en": "In a copy shift B’s opening to 2021. The audit should remove B as A’s control that year and move B’s baseline to 2020 absent anticipation. If only labels change, province names may be hard-coded. Test with simulated data. Keep individual file logs within authorized systems (Meyer, 2018).",
          "zh": "副本把B开设改2021年。核查应把B从该年A的对照中移除，无预期时把B基期移至2020年。若仅标签变化，省名可能写死。用模拟数据测试。个人日志限获准环境处理 (Meyer, 2018)。"
        },
        {
          "vi": "Nếu không có một tỉnh đơn lẻ đủ giống, có thể xem xét tổ hợp tỉnh đối chứng và kiểm tra khả năng tái hiện lịch sử trước chính sách. Phương pháp sai phân kép tổng hợp (synthetic difference-in-differences, SDID) còn sử dụng trọng số theo thời gian. Đây là hướng nghiên cứu riêng đòi hỏi xem lại cấu trúc triển khai, tập đối chứng và độ dài lịch sử. Hai năm trước của A và một tỉnh C còn lại vào cuối kỳ cho rất ít cơ hội kiểm tra khả năng dự đoán ngoài mẫu (Abadie et al., 2010; Abadie, 2021; Arkhangelsky et al., 2021).",
          "en": "If no province is close, consider combinations of controls and check prepolicy fit. Synthetic difference-in-differences (SDID) also uses time weights. This separate design requires reviewing rollout, donors and history. A’s two preyears and only C remaining at the end offer little opportunity for out-of-sample validation (Abadie et al., 2010; Abadie, 2021; Arkhangelsky et al., 2021).",
          "zh": "若单省不够相似，可考虑对照组合并检查政策前拟合。合成双重差分法（SDID）还使用时间权重。这需另审实施结构、供体和历史长度。A仅两年政策前数据，末期只余C，样本外验证机会很少 (Abadie et al., 2010; Abadie, 2021; Arkhangelsky et al., 2021)。"
        },
        {
          "vi": "Trở lại tỉnh B, báo cáo nên ghi năm đầu tăng thêm ba điểm phần trăm so với xu hướng của C, với điều kiện không có phản ứng trước, không có ảnh hưởng lan sang C và hai tỉnh có cùng xu hướng khi không mở. Nếu B có thể tự cải thiện nhanh hơn C ba điểm, dữ liệu minh họa không loại trừ tác động bằng không. Đó là lý do hồ sơ về các cải cách cùng thời điểm quan trọng hơn việc thêm một chữ số thập phân vào hệ số.",
          "en": "Report B’s first-year gain of three percentage points relative to C conditional on no anticipation, no spillovers to C and parallel untreated trends. If B could improve three points faster anyway, the illustration cannot rule out zero. Records of concurrent reforms matter more than another decimal place.",
          "zh": "B首年相对C趋势多增三个百分点，条件是无预期、无对C的溢出且未开设走势平行。若B本就能多增三点，示例不能排除零效应。同期改革记录比多一位小数重要。"
        }
      ],
      "leadAnswer": {
        "vi": "Một bản truy vết hữu ích cho phép người khác đi từ kết luận về B về đúng bốn ô tạo ra phép so sánh. Bên cạnh mã và phiên bản công cụ, hãy ghi phương án đã loại, bằng chứng khiến nhóm loại nó và điều kiện để mở lại quyết định.",
        "en": "A useful audit trail lets others trace B’s conclusion to four cells. Alongside code and tool version record rejected options, supporting evidence and conditions for reconsideration.",
        "zh": "有效记录应能把B的结论追溯至四格。除代码和工具版本外，记录否决方案、理由及重新考虑的条件。"
      }
    }
  ],
  "words": 3621
};

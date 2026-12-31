# Phiếu CK29 · AI gắn nhãn 100.000 phản ánh. Cần kiểm tra thủ công thế nào để ước lượng tỷ lệ khiếu nại?

| Trường | Ghi nhận |
|---|---|
| Bài | ai-gan-nhan-uoc-luong-ty-le-khieu-nai-dsl · ai-governance · chuyên khảo phương pháp, cao học, 20 phút |
| Câu hỏi và độc giả | AI gắn nhãn 100.000 phản ánh. Cần kiểm tra thủ công thế nào để ước lượng tỷ lệ khiếu nại? Dành cho học viên, giảng viên và người làm nghiên cứu. Từ 1.400 tin kiểm thủ công, tính tỷ lệ khiếu nại có trọng số, sai số chuẩn và giới hạn của F1. |
| Tác giả | VNEconomics Research Methodology Editorial Board theo metadata VNEconomics. Chưa xác minh ORCID cá nhân hoặc người duyệt. |
| Phiên bản | 1.0 · đăng, sửa và rà nguồn 2027-01-01 |
| Tìm và chọn | Tổng hợp có chủ đích. Cụm tra cứu chính “design-based supervised learning surrogate labels, stratified accuracy estimation, double machine learning”. So khớp DOI ở Crossref, đối chiếu OpenAlex và trang nguồn theo khả năng truy cập. Kế thừa nguồn phương pháp phù hợp từ chuyên khảo trước. Chọn nghiên cứu trả lời được một bước trong ví dụ, loại sai chủ đề và trùng DOI trong bài. Không tuyên bố tìm toàn diện. |
| Phản chứng, dữ liệu và tái lập | Nhãn máy 10% và tỷ lệ mẫu 31,8% không thay thế ước lượng theo thiết kế. Từ bốn ô tự tạo tính 400 × 20 + 45 × 100 = 12.500. Đường sai khác 10.000 − 2.000 + 4.500 cũng cho 12.500. Phương sai 0,000045416. Khoảng không bao gồm sai số chuẩn tham chiếu. Không có dữ liệu khách thật. |
| AI, quyền và lợi ích | Codex soạn, dịch, rà ý nghĩa, phép tính và liên kết. Bảng, ví dụ và SVG tự xây dựng. Các lệnh mẫu là bài tập, chưa kiểm chuẩn một mô hình cụ thể. Trang khai CC BY 4.0. Chưa xác minh tài trợ hoặc xung đột của cá nhân. |
| Thẩm định | Chưa có phản biện chuyên gia độc lập. |
| Trích dẫn | 21 nguồn theo APA 7, đối ứng tác giả–năm cùng đoạn ở ba bản. Rà định danh và trường cập nhật có sẵn ở Crossref. Chưa xác minh toàn văn và lịch sử đính chính của mọi nguồn. |
| Ba ngôn ngữ | 3659 từ thân bài Việt theo cách đếm dự án. Đối chiếu dưới đây. Đã thống nhất xác suất chọn gấp năm lần, đơn vị điểm phần trăm và cỡ mẫu. Chờ rà độc lập của người bản ngữ. |
| Banner | Hình riêng, đã xem bản thu nhỏ. WebP 1200 × 630 và 600 × 315 lần lượt 46.996 và 21.122 byte. |
| Kỹ thuật | npm test, npx tsc --noEmit, npm run build. Edge 390 và 1366 px, không tràn trang, đã kiểm tiêu đề, canonical, hreflang, og:image, ScholarlyArticle, FAQPage và liên kết tài liệu. |
| Lexicon-First | Mỗi bản vi, en, zh có 10 liên kết trong bài và 10 liên kết ngược. Đã kiểm đích, tên và tính duy nhất của liên kết về bài trên máy. Toàn bộ mục đã có, không đổi dữ liệu từ điển. |
| Đọc tiếp và thực hành | ai-art-07, ai-art-21, ai-art-30 · /research-lab. Đã kiểm đích cả ba bản. Liên kết chéo giữa ba bài để so cách diễn giải mẫu, nhãn và phép đo. |
| Quyết định | Xuất bản với nhãn hỗ trợ AI và giới hạn mô phỏng. Chưa có đính chính sau đăng. |
| GitHub và Vercel | [Bản xuất bản](https://github.com/johntroger/research-methodology-lexicon/commit/1b689cb018d1096a29d7ce6275be49b7f23f29f6). Đã kiểm ba URL công khai, WebP khớp tệp, hai cỡ màn hình, metadata, đích từ điển, liên kết về bài, đọc tiếp và thực hành. |

[Việt](https://vnresearch-dictionary.vercel.app/hoc-vien/bai-viet/ai-gan-nhan-uoc-luong-ty-le-khieu-nai-dsl) · [English](https://vnresearch-dictionary.vercel.app/en/hoc-vien/bai-viet/ai-gan-nhan-uoc-luong-ty-le-khieu-nai-dsl) · [简体中文](https://vnresearch-dictionary.vercel.app/zh/hoc-vien/bai-viet/ai-gan-nhan-uoc-luong-ty-le-khieu-nai-dsl)

## Đối chiếu Việt, Anh và Trung giản thể bằng AI

| Mục | Số đoạn mỗi bản | Nội dung đã so |
|---|---:|---|
| Mười nghìn nhãn đỏ có nghĩa gì? | 4 | Tỷ lệ tin khác tỷ lệ khách · khớp |
| Chốt đơn vị và quy tắc trước khi xem nhãn | 5 | Định nghĩa nội bộ, cùng ngữ cảnh, nhãn khóa · khớp |
| Chia ngân sách đọc cho cả hai phía | 5 | Hai xác suất 0,05 và 0,01, trọng số 20 và 100 · khớp |
| Đọc độc lập rồi mới cho thấy nhãn máy | 4 | Đọc mù và phân xử, bốn ô · khớp |
| Khôi phục bảng của cả quý | 6 | Ước lượng 12,5%, F1 0,847 và 0,711 · khớp |
| Đặt sai số bên cạnh tỷ lệ | 5 | Sai số 0,674 điểm phần trăm, giả định khoảng · khớp |
| Dùng phần máy đọc sai để sửa tổng | 4 | Phần sai khác và giới hạn DSL · khớp |
| Khi câu hỏi chuyển thành tác động của chính sách | 8 | DML, điều kiện nhân quả, kịch bản 10 và 20 tin thiếu · khớp |

Đã đối chiếu tiêu đề, từ khóa, hai tóm tắt, câu trả lời, ba ý chính, bảng ba hàng, hướng dẫn AI, kiểm tra của người đọc, ba câu tự kiểm, ba FAQ và thao tác thực hành. Kiểm thử tự động đối chiếu trích dẫn từng đoạn.

## Mục từ

- [design-based-supervised-learning-dsl](https://vnresearch-dictionary.vercel.app/tra-cuu-tu-dien/design-based-supervised-learning-dsl)
- [neyman-orthogonality-cross-fitting](https://vnresearch-dictionary.vercel.app/tra-cuu-tu-dien/neyman-orthogonality-cross-fitting)
- [double-machine-learning](https://vnresearch-dictionary.vercel.app/tra-cuu-tu-dien/double-machine-learning)
- [supervised-learning-paradigm](https://vnresearch-dictionary.vercel.app/tra-cuu-tu-dien/supervised-learning-paradigm)
- [confusion-matrix-metrics-f1-precision-recall](https://vnresearch-dictionary.vercel.app/tra-cuu-tu-dien/confusion-matrix-metrics-f1-precision-recall)
- [human-in-the-loop-ai](https://vnresearch-dictionary.vercel.app/tra-cuu-tu-dien/human-in-the-loop-ai)
- [measurement-error-in-dependent-variable](https://vnresearch-dictionary.vercel.app/tra-cuu-tu-dien/measurement-error-in-dependent-variable)
- [inverse-probability-weighting](https://vnresearch-dictionary.vercel.app/tra-cuu-tu-dien/inverse-probability-weighting)
- [disproportionate-stratified-sampling](https://vnresearch-dictionary.vercel.app/tra-cuu-tu-dien/disproportionate-stratified-sampling)
- [random-forest-algorithm-leo-breiman](https://vnresearch-dictionary.vercel.app/tra-cuu-tu-dien/random-forest-algorithm-leo-breiman)

## Bảng bằng chứng

Với nguồn ghi tóm tắt, chỉ dùng ở mức nhận định khái quát. Phép tính, mô phỏng và lựa chọn triển khai là của ban biên tập.

| Luận điểm trong mục | Nguồn | Vị trí đối chiếu | Thiết kế và mẫu | Kết quả | Giới hạn | Kết luận biên tập |
|---|---|---|---|---|---|---|
| Mười nghìn nhãn đỏ có nghĩa gì? | [Bethlehem, 2010](https://doi.org/10.1111/j.1751-5823.2010.00112.x) | Tóm tắt | Chọn mẫu qua mạng | Người vắng trong khung gây giới hạn | Không ước lượng khách im lặng | Giữ làm căn cứ phương pháp |
| Mười nghìn nhãn đỏ có nghĩa gì? | [Groves, 2006](https://doi.org/10.1093/poq/nfl033) | Tóm tắt | Tổng hợp về không trả lời | Không suy sai lệch chỉ từ tỷ lệ thiếu | Kịch bản do bài đặt | Giữ làm căn cứ phương pháp |
| Chốt đơn vị và quy tắc trước khi xem nhãn | [Biemer, 2010](https://doi.org/10.1093/poq/nfq058) | Tóm tắt | Khung sai số khảo sát | Tách sai số đo và bao phủ | Quy tắc nội bộ | Giữ làm căn cứ phương pháp |
| Chốt đơn vị và quy tắc trước khi xem nhãn | [Nosek et al., 2018](https://doi.org/10.1073/pnas.1708274114) | Tóm tắt | Bài phương pháp đăng ký trước | Ghi trước đích đánh giá | Không hồi tố | Giữ làm căn cứ phương pháp |
| Chốt đơn vị và quy tắc trước khi xem nhãn | [Breiman, 2001](https://doi.org/10.1023/a:1010933404324) | Giới thiệu random forests | Thuật toán phân loại | Rừng ngẫu nhiên làm bộ dự đoán | Không ước lượng tỷ lệ trực tiếp | Giữ làm căn cứ phương pháp |
| Chốt đơn vị và quy tắc trước khi xem nhãn | [Gilardi et al., 2023](https://doi.org/10.1073/pnas.2305016120) | Tóm tắt | Bốn mẫu tin và bài đăng | Mô hình có lợi thế trong tác vụ được thử | Chưa thử tiếng địa phương | Giữ trong phạm vi mẫu |
| Chia ngân sách đọc cho cả hai phía | [Neyman, 1934](https://doi.org/10.2307/2342192) | Phần về chọn phân tầng | Lý thuyết chọn mẫu | Phân bổ theo quy mô và độ phân tán | Chi phí đều, ví dụ không tối ưu | Giữ làm căn cứ phương pháp |
| Chia ngân sách đọc cho cả hai phía | [Horvitz & Thompson, 1952](https://doi.org/10.1080/01621459.1952.10483446) | Tóm tắt | Ước lượng tổng xác suất khác nhau | Trọng số nghịch đảo | Cần cơ hội dương | Giữ làm căn cứ phương pháp |
| Chia ngân sách đọc cho cả hai phía | [Neyman, 1934](https://doi.org/10.2307/2342192) | Phần về chọn phân tầng | Lý thuyết chọn mẫu | Phân bổ theo quy mô và độ phân tán | Chi phí đều, ví dụ không tối ưu | Giữ làm căn cứ phương pháp |
| Chia ngân sách đọc cho cả hai phía | [Bethlehem, 2010](https://doi.org/10.1111/j.1751-5823.2010.00112.x) | Tóm tắt | Chọn mẫu qua mạng | Người vắng trong khung gây giới hạn | Không ước lượng khách im lặng | Giữ làm căn cứ phương pháp |
| Đọc độc lập rồi mới cho thấy nhãn máy | [Messeri & Crockett, 2024](https://doi.org/10.1038/s41586-024-07146-0) | Giới thiệu và lập luận | Bình luận về AI trong khoa học | Cảnh giác ngộ nhận hiểu biết | Không phải đánh giá sản phẩm cụ thể | Giữ làm căn cứ phương pháp |
| Đọc độc lập rồi mới cho thấy nhãn máy | [Artstein & Poesio, 2008](https://doi.org/10.1162/coli.07-034-r2) | Tóm tắt | Tổng quan độ nhất trí mã hóa | Kiểm tra bất đồng | Nhất trí không đồng nghĩa với đúng | Giữ làm căn cứ phương pháp |
| Đọc độc lập rồi mới cho thấy nhãn máy | [Biemer, 2010](https://doi.org/10.1093/poq/nfq058) | Tóm tắt | Khung sai số khảo sát | Tách sai số đo và bao phủ | Quy tắc nội bộ | Giữ làm căn cứ phương pháp |
| Đọc độc lập rồi mới cho thấy nhãn máy | [Fawcett, 2006](https://doi.org/10.1016/j.patrec.2005.10.010) | Tóm tắt | Giới thiệu phân loại nhị phân | Phân biệt ô đúng sai | Chú ý hướng ma trận | Giữ làm căn cứ phương pháp |
| Khôi phục bảng của cả quý | [Olofsson et al., 2014](https://doi.org/10.1016/j.rse.2014.02.015) | Khuyến nghị thiết kế và phân tích | Hướng dẫn đánh giá diện tích | Suy luận theo tầng và sai số | Vận dụng cho kho tin giả định | Giữ làm căn cứ phương pháp |
| Khôi phục bảng của cả quý | [Olofsson et al., 2013](https://doi.org/10.1016/j.rse.2012.10.031) | Ước lượng theo tầng | Đánh giá bản đồ | Hiệu chỉnh diện tích từ mẫu tham chiếu | Chỉ mượn nguyên tắc thiết kế | Giữ làm căn cứ phương pháp |
| Khôi phục bảng của cả quý | [Olofsson et al., 2014](https://doi.org/10.1016/j.rse.2014.02.015) | Khuyến nghị thiết kế và phân tích | Hướng dẫn đánh giá diện tích | Suy luận theo tầng và sai số | Vận dụng cho kho tin giả định | Giữ làm căn cứ phương pháp |
| Khôi phục bảng của cả quý | [Saito & Rehmsmeier, 2015](https://doi.org/10.1371/journal.pone.0118432) | Tóm tắt | So sánh chỉ số phân loại | Quy mô lớp ảnh hưởng độ chính xác nhãn dương | F1 do bài tự tính | Giữ làm căn cứ phương pháp |
| Đặt sai số bên cạnh tỷ lệ | [Neyman, 1934](https://doi.org/10.2307/2342192) | Phần về chọn phân tầng | Lý thuyết chọn mẫu | Phân bổ theo quy mô và độ phân tán | Chi phí đều, ví dụ không tối ưu | Giữ làm căn cứ phương pháp |
| Đặt sai số bên cạnh tỷ lệ | [Olofsson et al., 2014](https://doi.org/10.1016/j.rse.2014.02.015) | Khuyến nghị thiết kế và phân tích | Hướng dẫn đánh giá diện tích | Suy luận theo tầng và sai số | Vận dụng cho kho tin giả định | Giữ làm căn cứ phương pháp |
| Dùng phần máy đọc sai để sửa tổng | [Egami et al., 2023](https://doi.org/10.52202/075280-3000) | Tóm tắt NeurIPS | Phương pháp DSL, mô phỏng và ứng dụng | Độ đúng 80–90% vẫn có thể lệch suy luận | Ví dụ trung bình dùng nhãn cố định | Giữ trong phạm vi mẫu |
| Dùng phần máy đọc sai để sửa tổng | [Angelopoulos et al., 2023](https://doi.org/10.1126/science.adi6000) | Tóm tắt | Lý thuyết và ứng dụng dự đoán | Dùng nhãn để sửa ước lượng | Cần đúng cơ chế lấy mẫu | Giữ làm căn cứ phương pháp |
| Dùng phần máy đọc sai để sửa tổng | [Egami et al., 2023](https://doi.org/10.52202/075280-3000) | Tóm tắt NeurIPS | Phương pháp DSL, mô phỏng và ứng dụng | Độ đúng 80–90% vẫn có thể lệch suy luận | Ví dụ trung bình dùng nhãn cố định | Giữ trong phạm vi mẫu |
| Dùng phần máy đọc sai để sửa tổng | [Hopkins & King, 2010](https://doi.org/10.1111/j.1540-5907.2009.00428.x) | Tóm tắt | Phân tích văn bản tổng hợp | Mục tiêu tỷ lệ khác dự đoán từng tin | Không thay mẫu kiểm chứng | Giữ làm căn cứ phương pháp |
| Khi câu hỏi chuyển thành tác động của chính sách | [Chernozhukov et al., 2018](https://doi.org/10.1111/ectj.12097) | Tóm tắt | Lý thuyết DML và ví dụ | Trực giao và khớp chéo | Cần điều kiện nhận dạng | Giữ làm căn cứ phương pháp |
| Khi câu hỏi chuyển thành tác động của chính sách | [Funk et al., 2011](https://doi.org/10.1093/aje/kwq439) | Tóm tắt | Phương pháp ước lượng nhân quả | Phân biệt mô hình phụ và mục tiêu | Không thay giả định so sánh | Giữ làm căn cứ phương pháp |
| Khi câu hỏi chuyển thành tác động của chính sách | [Chernozhukov et al., 2018](https://doi.org/10.1111/ectj.12097) | Tóm tắt | Lý thuyết DML và ví dụ | Trực giao và khớp chéo | Cần điều kiện nhận dạng | Giữ làm căn cứ phương pháp |
| Khi câu hỏi chuyển thành tác động của chính sách | [Meyer, 2018](https://doi.org/10.1177/2515245917747656) | Tóm tắt | Đạo đức chia sẻ | Giảm nguy cơ nhận diện | Cần xem đồng ý cụ thể | Giữ làm căn cứ phương pháp |
| Khi câu hỏi chuyển thành tác động của chính sách | [Groves, 2006](https://doi.org/10.1093/poq/nfl033) | Tóm tắt | Tổng hợp về không trả lời | Không suy sai lệch chỉ từ tỷ lệ thiếu | Kịch bản do bài đặt | Giữ làm căn cứ phương pháp |
| Khi câu hỏi chuyển thành tác động của chính sách | [Deville & Särndal, 1992](https://doi.org/10.1080/01621459.1992.10475217) | Tóm tắt | Ước lượng cân chỉnh | Tận dụng tổng phụ trợ | Không bảo đảm loại bỏ thiếu | Giữ làm căn cứ phương pháp |

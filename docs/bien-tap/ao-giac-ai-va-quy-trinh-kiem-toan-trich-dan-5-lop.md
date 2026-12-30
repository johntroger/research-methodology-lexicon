# Vì sao DOI có thật mà trích dẫn vẫn sai?

[Bài viết](https://vnresearch-dictionary.vercel.app/hoc-vien/bai-viet/ao-giac-ai-va-quy-trinh-kiem-toan-trich-dan-5-lop) · ai-literature-rag · Hướng dẫn thực hành ngắn · Phiên bản 2.0

Đăng lần đầu 2026-12-22. Biên tập và tra nguồn 2026-12-30.

## Phạm vi và quyết định

Dành cho học viên và nhóm nghiên cứu. Một DOI mở được chỉ giúp tìm bản ghi. Hãy so tên bài và tác giả, kiểm tra phiên bản, đọc đúng đoạn bằng chứng rồi đối chiếu kết luận với thiết kế nghiên cứu. Nếu nguồn chỉ ghi nhận tương quan, câu trích dẫn phải giữ giới hạn đó.

Bản trước có tiêu đề “Ảo giác AI (AI Hallucination) & Bịa đặt Trích dẫn: Quy trình Kiểm toán Trung thực Trích dẫn 5 Lớp Chuẩn Q1”. Đã tách tỷ lệ trích dẫn bịa theo từng điều kiện thử và bổ sung bước kiểm tra nội dung.

## Đối chiếu bằng chứng

Tìm chọn lọc theo tiêu đề, DOI và câu hỏi phương pháp. Đối chiếu các đoạn liên quan hoặc tóm tắt công khai. Phạm vi hỗ trợ chỉ gồm phần mô tả tương ứng của mỗi nguồn. Các đề xuất áp dụng là diễn giải biên tập.

| Nguồn | Phạm vi đã đọc | Đoạn sử dụng bằng chứng |
|---|---|---|
| [Walters & Wilder, 2023](https://doi.org/10.1038/s41598-023-41032-5) | Tóm tắt nghiên cứu | Trong 84 bài tổng hợp ngắn về 42 chủ đề, nhóm tác giả kiểm tra 636 trích dẫn. Tỷ lệ trích dẫn bịa ở hai điều kiện GPT-3.5 và GPT-4 lần lượt là 55% và 18%. Mẫu số ở đây là trích dẫn của từng điều kiện, không phải số bài tổng hợp (Walters & Wilder, 2023). |
| [Lewis et al., 2020](https://arxiv.org/abs/2005.11401) | Tóm tắt nghiên cứu | Các con số trên gắn với phiên bản và yêu cầu cụ thể. Một hệ thống truy xuất có thể cung cấp văn bản nguồn cho mô hình, song kết quả tốt trên nhiệm vụ hỏi đáp chưa cho biết từng câu tổng hợp có bám sát nguồn hay không (Lewis et al., 2020). |
| [Sarstedt et al., 2024](https://doi.org/10.1002/mar.21982) | Tóm tắt nghiên cứu | Một tổng quan về mẫu mô phỏng nêu triển vọng ở giai đoạn thử nghiệm và ghi nhận kết quả khác nhau theo lĩnh vực. Nếu bản thảo viết “mô hình thay thế được người mua trong mọi khảo sát”, hãy thu hẹp thành “có thể dùng để phát hiện vấn đề khi thử bảng hỏi” (Sarstedt et al., 2024). |
| [Gao et al., 2023](https://doi.org/10.18653/v1/2023.emnlp-main.398) | Tóm tắt nghiên cứu | Khung ALCE đánh giá độ trôi chảy, độ đúng và chất lượng trích dẫn riêng biệt. Trong thực hành, một đoạn đọc rất thuyết phục vẫn cần được tách thành những phát biểu có thể xác minh (Gao et al., 2023). |

**Giới hạn.** Không tìm thấy sau một lượt tìm kiếm chưa đủ kết luận tài liệu bịa. Thử tên tác giả, nhan đề khác và kho lưu trữ. Nếu chỉ đọc được tóm tắt, đừng dùng nó để xác nhận một hệ số không xuất hiện ở đó.

## Bài tập và kiểm tra

Một tổng quan về mẫu mô phỏng nêu triển vọng ở giai đoạn thử nghiệm và ghi nhận kết quả khác nhau theo lĩnh vực. Nếu bản thảo viết “mô hình thay thế được người mua trong mọi khảo sát”, hãy thu hẹp thành “có thể dùng để phát hiện vấn đề khi thử bảng hỏi” (Sarstedt et al., 2024).

Lấy một câu chứa hai mệnh đề, chẳng hạn “công cụ tiết kiệm thời gian và tăng độ chính xác”. Đánh dấu riêng bằng chứng về số phút và tỷ lệ lỗi. Nếu nghiên cứu chỉ đo thời gian, giữ mệnh đề đầu và ghi phần chưa biết thay vì suy từ tốc độ sang chất lượng.

- Khớp DOI với nhan đề — nguồn gán nhầm.
- Đọc thông báo cập nhật — bản đã rút.
- Lưu đoạn và giới hạn suy luận — suy diễn nhân quả.

## Thông tin xuất bản

Đơn vị đứng tên theo metadata có sẵn là VNEconomics Research Methodology Editorial Board. Chưa xác minh tác giả cá nhân, ORCID, tài trợ, xung đột lợi ích hoặc phản biện độc lập. Codex hỗ trợ viết lại, dịch và đối chiếu nguồn. Ví dụ do ban biên tập mô phỏng, prompt chưa được đánh giá thực nghiệm.

Bản Việt, Anh và Trung dùng chung [danh mục nguồn và metadata](../../web/src/lib/academy/ai-articles-part1.ts). [Banner](../../web/public/article-banners/ao-giac-ai-va-quy-trinh-kiem-toan-trich-dan-5-lop.webp) · [Thực hành](https://vnresearch-dictionary.vercel.app/tap-chi). Xem [nhật ký kiểm tra chung](README.md) và lịch sử Git của phiếu để truy phiên bản.

# Dùng RAG ở bước nào của tổng quan hệ thống?

[Bài viết](https://vnresearch-dictionary.vercel.app/hoc-vien/bai-viet/rag-va-tong-quan-he-thong-prisma-2020-bang-ai) · ai-literature-rag · Hướng dẫn thực hành ngắn · Phiên bản 2.0

Đăng lần đầu 2026-12-23. Biên tập và tra nguồn 2026-12-30.

## Phạm vi và quyết định

Dành cho học viên và nhóm nghiên cứu. Hãy dùng RAG để tìm đoạn liên quan trong kho tài liệu đã xác định. Tách riêng quá trình tìm nghiên cứu, quyết định đưa vào và trích xuất kết quả. Một câu trả lời kèm ba nguồn đúng vẫn có thể bỏ qua nghiên cứu thứ tư có kết quả trái chiều.

Bản trước có tiêu đề “Ứng dụng RAG & AI trong Tổng quan Hệ thống (SLR) chuẩn PRISMA 2020 & PRISMA-S: Tối ưu Độ nhạy Recall ≥ 95%”. Đã tách hướng dẫn báo cáo PRISMA khỏi việc thẩm định công cụ RAG.

## Đối chiếu bằng chứng

Tìm chọn lọc theo tiêu đề, DOI và câu hỏi phương pháp. Đối chiếu các đoạn liên quan hoặc tóm tắt công khai. Phạm vi hỗ trợ chỉ gồm phần mô tả tương ứng của mỗi nguồn. Các đề xuất áp dụng là diễn giải biên tập.

| Nguồn | Phạm vi đã đọc | Đoạn sử dụng bằng chứng |
|---|---|---|
| [Lewis et al., 2020](https://arxiv.org/abs/2005.11401) | Tóm tắt nghiên cứu | Trong RAG, bộ truy xuất chọn đoạn cho mô hình sinh câu trả lời. Nghiên cứu nền tảng đánh giá các tác vụ xử lý ngôn ngữ như hỏi đáp mở. Tìm đúng một đoạn và tìm đủ mọi nghiên cứu đủ điều kiện là hai mục tiêu khác nhau (Lewis et al., 2020). |
| [Page et al., 2021](https://doi.org/10.1136/bmj.n71) | Checklist mở rộng, mục 8 | PRISMA 2020 hướng dẫn mô tả việc chọn nghiên cứu và công cụ tự động tham gia ra sao. PRISMA-S bổ sung 16 mục về báo cáo tìm kiếm. Giữ cả chiến lược truy vấn cơ sở dữ liệu và lịch sử tìm đoạn trong kho nội bộ (Page et al., 2021; Rethlefsen et al., 2021). |
| [Rethlefsen et al., 2021](https://doi.org/10.1186/s13643-020-01542-z) | PRISMA-Search, checklist | PRISMA 2020 hướng dẫn mô tả việc chọn nghiên cứu và công cụ tự động tham gia ra sao. PRISMA-S bổ sung 16 mục về báo cáo tìm kiếm. Giữ cả chiến lược truy vấn cơ sở dữ liệu và lịch sử tìm đoạn trong kho nội bộ (Page et al., 2021; Rethlefsen et al., 2021). |
| [van de Schoot et al., 2021](https://doi.org/10.1038/s42256-020-00287-7) | Tóm tắt nghiên cứu | ASReview dùng học chủ động để ưu tiên hồ sơ cho người đọc. Kết quả mô phỏng về tiết kiệm công sức của công cụ này không xác nhận độ bao phủ của một hệ thống RAG khác. Hãy đánh giá từng phần trên đúng nhiệm vụ. (van de Schoot et al., 2021) |
| [Gao et al., 2023](https://doi.org/10.18653/v1/2023.emnlp-main.398) | Tóm tắt nghiên cứu | Đánh giá riêng việc chọn đúng đoạn và việc viết câu có nguồn hỗ trợ. ALCE cung cấp một tiền lệ về đánh giá chất lượng trích dẫn trong câu trả lời do mô hình tạo. Việc phân tách này giúp tìm đúng bước cần sửa (Gao et al., 2023). |

**Giới hạn.** Các bài mốc dễ tìm có thể làm kết quả trông tốt hơn thực tế. Bổ sung nghiên cứu khác ngôn ngữ, kết quả âm và nhiều báo cáo của cùng một nghiên cứu để thử liên kết hồ sơ.

## Bài tập và kiểm tra

Chọn 10 nghiên cứu đã biết đủ điều kiện. Hệ thống trả về 8 nghiên cứu trong 20 kết quả đầu. Độ bao phủ trên bộ thử là 8/10. Chưa thể tính độ chính xác bằng 8/20 vì 12 kết quả còn lại chưa được đánh giá.

Khi một bài cho thấy tác động sau ba tháng nhưng không còn tác động sau một năm, chia thành hai dòng cùng mã nghiên cứu. Gắn mốc đo, mẫu số và bảng gốc cho từng dòng. Truy vấn chỉ trả về mốc đầu sẽ làm sai câu trả lời về độ bền của tác động.

- Lưu truy vấn và ngày chạy — thiếu từ đồng nghĩa.
- Ghi lý do loại — dừng đọc quá sớm.
- Đối chiếu đoạn với toàn văn — sai nhóm đối chứng.

## Thông tin xuất bản

Đơn vị đứng tên theo metadata có sẵn là VNEconomics Research Methodology Editorial Board. Chưa xác minh tác giả cá nhân, ORCID, tài trợ, xung đột lợi ích hoặc phản biện độc lập. Codex hỗ trợ viết lại, dịch và đối chiếu nguồn. Ví dụ do ban biên tập mô phỏng, prompt chưa được đánh giá thực nghiệm.

Bản Việt, Anh và Trung dùng chung [danh mục nguồn và metadata](../../web/src/lib/academy/ai-articles-part1.ts). [Banner](../../web/public/article-banners/rag-va-tong-quan-he-thong-prisma-2020-bang-ai.webp) · [Thực hành](https://vnresearch-dictionary.vercel.app/research-lab). Xem [nhật ký kiểm tra chung](README.md) và lịch sử Git của phiếu để truy phiên bản.

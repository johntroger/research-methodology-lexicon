# Kiểm thử prompt học thuật bằng những trường hợp dễ phân loại sai

[Bài viết](https://vnresearch-dictionary.vercel.app/hoc-vien/bai-viet/prompt-engineering-chuan-khoa-hoc-zero-shot-few-shot-rubric) · ai-prompt-design · Hướng dẫn thực hành ngắn · Phiên bản 2.0

Đăng lần đầu 2026-12-25. Biên tập và tra nguồn 2026-12-30.

## Phạm vi và quyết định

Dành cho học viên và nhóm nghiên cứu. Muốn so sánh hai prompt, hãy cố định nhiệm vụ, dữ liệu kiểm tra và cách chấm. Chạy bản chỉ có chỉ dẫn trước, sau đó thêm ví dụ hoặc tiêu chí. Chọn bản giảm loại lỗi gây hại cho nghiên cứu, kể cả khi độ chính xác chung bằng nhau.

Bản trước có tiêu đề “Kỹ thuật Prompt Học thuật Chuẩn Tái lập: Zero-Shot, Few-Shot, Chain-of-Thought & Rubric-Guided Prompting”. Đã chuyển từ công thức prompt cố định sang so sánh trên tập kiểm tra độc lập.

## Đối chiếu bằng chứng

Tìm chọn lọc theo tiêu đề, DOI và câu hỏi phương pháp. Đối chiếu các đoạn liên quan hoặc tóm tắt công khai. Phạm vi hỗ trợ chỉ gồm phần mô tả tương ứng của mỗi nguồn. Các đề xuất áp dụng là diễn giải biên tập.

| Nguồn | Phạm vi đã đọc | Đoạn sử dụng bằng chứng |
|---|---|---|
| [Brown et al., 2020](https://arxiv.org/abs/2005.14165) | Tóm tắt nghiên cứu | Zero-shot mô tả nhiệm vụ mà không minh họa đáp án. Few-shot thêm các cặp đầu vào và nhãn. Rubric xác định ranh giới giữa các nhãn. Có thể dùng rubric với cả hai cách, vì tiêu chí và ví dụ giải quyết hai vấn đề khác nhau (Brown et al., 2020). |
| [Lu et al., 2022](https://doi.org/10.18653/v1/2022.acl-long.556) | Tóm tắt nghiên cứu | Trong thử nghiệm phân loại, đổi thứ tự cùng một nhóm ví dụ có thể làm thay đổi kết quả. Vì vậy, nếu bản B chỉ thắng với một thứ tự, nên thử thêm các hoán vị trước khi kết luận (Lu et al., 2022). |
| [Wei et al., 2022](https://arxiv.org/abs/2201.11903) | Tóm tắt nghiên cứu | Kết quả khả quan của ví dụ giải từng bước trên bài toán số học và suy luận ký hiệu không chứng minh mô hình đọc đúng một bài báo. Khi chấm sàng lọc, hãy yêu cầu vị trí bằng chứng để kiểm tra độc lập (Wei et al., 2022). |
| [EQUATOR Network, n.d.](https://equator-network.org/reporting-guidelines/gamer/gamer-checklist.html) | GAMER, mục 3, 5–7 | GAMER đặt câu hỏi về kỹ thuật prompting và cách xác minh đầu ra. Với công việc tính toán, Sandve và cộng sự nhấn mạnh lưu phiên bản phần mềm. Có thể kết hợp hai yêu cầu trong nhật ký thử nghiệm prompt (EQUATOR Network, n.d.; Sandve et al., 2013). |
| [Sandve et al., 2013](https://doi.org/10.1371/journal.pcbi.1003285) | Quy tắc 3 | GAMER đặt câu hỏi về kỹ thuật prompting và cách xác minh đầu ra. Với công việc tính toán, Sandve và cộng sự nhấn mạnh lưu phiên bản phần mềm. Có thể kết hợp hai yêu cầu trong nhật ký thử nghiệm prompt (EQUATOR Network, n.d.; Sandve et al., 2013). |

**Giới hạn.** Nếu dùng lỗi trên tập kiểm tra để sửa prompt, tập đó đã tham gia phát triển. Cần một tập khác để đánh giá bản sửa hoặc ghi rõ kết quả chỉ có tính thăm dò.

## Bài tập và kiểm tra

Trong 40 hồ sơ có 8 bài đủ điều kiện. A bỏ sót 3 bài và giữ thừa 1, B bỏ sót 1 và giữ thừa 3. Cả hai đúng 36/40. Độ nhạy tăng từ 5/8 lên 7/8, đổi lại nhóm phải đọc thêm hai bài không phù hợp.

Để cô lập hiệu quả của rubric, so bản A chỉ có yêu cầu với bản B thêm tiêu chí nhưng giữ nguyên ví dụ. Sau đó thử bản C thêm một ví dụ sát ngưỡng. Nếu đổi cả tiêu chí lẫn ví dụ ngay từ đầu, kết quả chỉ cho phép so hai gói hướng dẫn.

- Chốt chi phí lỗi — bỏ sót bài đủ điều kiện.
- Tách tập kiểm tra — ví dụ lộ đáp án.
- Tách lỗi bỏ sót và giữ thừa — che mất ca chưa rõ.

## Thông tin xuất bản

Đơn vị đứng tên theo metadata có sẵn là VNEconomics Research Methodology Editorial Board. Chưa xác minh tác giả cá nhân, ORCID, tài trợ, xung đột lợi ích hoặc phản biện độc lập. Codex hỗ trợ viết lại, dịch và đối chiếu nguồn. Ví dụ do ban biên tập mô phỏng, prompt chưa được đánh giá thực nghiệm.

Bản Việt, Anh và Trung dùng chung [danh mục nguồn và metadata](../../web/src/lib/academy/ai-articles-part1.ts). [Banner](../../web/public/article-banners/prompt-engineering-chuan-khoa-hoc-zero-shot-few-shot-rubric.webp) · [Thực hành](https://vnresearch-dictionary.vercel.app/ai-nghien-cuu/prompt). Xem [nhật ký kiểm tra chung](README.md) và lịch sử Git của phiếu để truy phiên bản.

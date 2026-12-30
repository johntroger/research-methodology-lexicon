# Khi người và AI cùng mã hóa, 90% đồng thuận có đủ không?

[Bài viết](https://vnresearch-dictionary.vercel.app/hoc-vien/bai-viet/llm-as-a-coder-ma-hoa-dinh-tinh-va-krippendorff-alpha) · ai-qualitative-coding · Hướng dẫn thực hành ngắn · Phiên bản 2.0

Đăng lần đầu 2026-12-26. Biên tập và tra nguồn 2026-12-30.

## Phạm vi và quyết định

Dành cho học viên và nhóm nghiên cứu. Độ đồng thuận 90% có thể che việc bỏ sót toàn bộ nhãn hiếm. Hãy đọc bảng chéo trước khi chọn hệ số, xác định đơn vị mã hóa và phân biệt sự nhất trí với độ đúng so với một bộ nhãn đã được thẩm định.

Bản trước có tiêu đề “LLM-as-a-Coder trong Mã hóa Định tính & Phân tích Nội dung: Thiết kế Codebook, Few-Shot & Kiểm định Độ tin cậy (κ, α)”. Đã bỏ yêu cầu chung về tỷ lệ mẫu và ngưỡng 0,80 để được nhận đăng. Bổ sung ví dụ κ bằng 0.

## Đối chiếu bằng chứng

Tìm chọn lọc theo tiêu đề, DOI và câu hỏi phương pháp. Đối chiếu các đoạn liên quan hoặc tóm tắt công khai. Phạm vi hỗ trợ chỉ gồm phần mô tả tương ứng của mỗi nguồn. Các đề xuất áp dụng là diễn giải biên tập.

| Nguồn | Phạm vi đã đọc | Đoạn sử dụng bằng chứng |
|---|---|---|
| [Cohen, 1960](https://doi.org/10.1177/001316446002000104) | Định nghĩa hệ số, kiểm tra bằng phép tính | Với hai người hoặc hệ thống gán nhãn danh nghĩa, κ của Cohen hiệu chỉnh theo mức trùng kỳ vọng từ tỷ lệ nhãn của từng bên. Tính κ bằng cách lấy đồng thuận quan sát trừ đồng thuận kỳ vọng rồi chia cho một trừ đồng thuận kỳ vọng (Cohen, 1960). |
| [Gilardi et al., 2023](https://doi.org/10.1073/pnas.2305016120) | Tóm tắt nghiên cứu | Một nghiên cứu trên bốn mẫu gồm 6.183 bài đăng Twitter và bài báo ghi nhận ChatGPT vượt người làm nhiệm vụ trên nền tảng cộng đồng ở một số tác vụ chú giải. Kết quả không trả lời câu hỏi về bản ghi phỏng vấn tiếng Việt hoặc chuyên gia ngành (Gilardi et al., 2023). |
| [Krippendorff, 2004](https://doi.org/10.1111/j.1468-2958.2004.tb00738.x) | Tóm tắt nghiên cứu | Khi số người mã hóa khác nhau giữa các đơn vị, có thể cân nhắc α của Krippendorff và nêu cách xử lý thiếu cùng thang đo. Không được biến một ngưỡng quen dùng thành điều kiện nhận đăng chung cho mọi ngành (Krippendorff, 2004). |
| [Plank, 2022](https://doi.org/10.18653/v1/2022.emnlp-main.731) | Tóm tắt nghiên cứu | Trong các tác vụ chủ quan, nhiều nhãn có thể hợp lý. Plank lập luận rằng biến thiên giữa người gán nhãn có thể mang thông tin. Trước khi ép chọn một nhãn duy nhất, hãy xác định nhóm đang đo hành vi quan sát được hay cảm nhận của người đọc (Plank, 2022). |

**Giới hạn.** Một người đọc cũng có thể nhầm. Nếu chưa có nhãn chuẩn độc lập, chỉ nói “bất đồng ở 10 câu”. Khi cả hai luôn chọn cùng một nhãn, mẫu số của κ bằng 0 và hệ số không xác định.

## Bài tập và kiểm tra

Trong 100 câu, người mã hóa đánh dấu 10 câu có đe dọa, AI đánh dấu 0. Hai bên cùng ghi “không” ở 90 câu. Mức trùng kỳ vọng là 0,10 × 0 + 0,90 × 1 = 0,90. Do đó κ = (0,90 − 0,90)/(1 − 0,90) = 0.

Thử thay dữ liệu bằng bảng cân bằng hơn. Hai bên cùng ghi có ở 45 câu, cùng ghi không ở 45 câu và bất đồng mỗi chiều ở 5 câu. Tỷ lệ trùng vẫn là 90% nhưng mức kỳ vọng là 50%, do đó κ bằng 0,80. Sự khác biệt nằm ở phân phối biên.

- Khóa quy tắc tách câu — ranh giới khác nhau.
- Đọc các ô bất đồng — mất nhãn hiếm.
- Xác định nguồn nhãn chuẩn — chọn chuẩn thiên lệch.

## Thông tin xuất bản

Đơn vị đứng tên theo metadata có sẵn là VNEconomics Research Methodology Editorial Board. Chưa xác minh tác giả cá nhân, ORCID, tài trợ, xung đột lợi ích hoặc phản biện độc lập. Codex hỗ trợ viết lại, dịch và đối chiếu nguồn. Ví dụ do ban biên tập mô phỏng, prompt chưa được đánh giá thực nghiệm.

Bản Việt, Anh và Trung dùng chung [danh mục nguồn và metadata](../../web/src/lib/academy/ai-articles-part2.ts). [Banner](../../web/public/article-banners/llm-as-a-coder-ma-hoa-dinh-tinh-va-krippendorff-alpha.webp) · [Thực hành](https://vnresearch-dictionary.vercel.app/phuong-phap-nghien-cuu/chon-kiem-dinh). Xem [nhật ký kiểm tra chung](README.md) và lịch sử Git của phiếu để truy phiên bản.

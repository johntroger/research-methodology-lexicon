# Project Rules: Research Vocabulary

## Quy tắc Đa ngôn ngữ Bắt buộc — 3 Phiên bản VI / EN / ZH
Áp dụng cho toàn bộ mã nguồn, giao diện, SEO và nội dung trong thư mục `web/` (mô phỏng kiến trúc VNEconomics):

1. **Cấu trúc Đường dẫn Ba Ngôn ngữ**:
   - **Tiếng Việt (`vi` — mặc định)**: `/` và `/<slug>` (`<html lang="vi">`).
   - **Tiếng Anh (`en`)**: `/en` và `/en/<slug>` (`<html lang="en">`).
   - **Tiếng Trung Giản thể (`zh`)**: `/zh` và `/zh/<slug>` (`<html lang="zh-CN">`, không tải Google Analytics trên `/zh`).
2. **Nguyên tắc Tinh khiết Ngôn ngữ (Language Purity Matrix)**:
   - **Tiếng Việt (`vi`)**: Được phép xuất hiện thuật ngữ chuyên ngành tiếng Anh. **Tuyệt đối không** có chữ Hán / ký tự CJK (`[\u4e00-\u9fff]`).
   - **Tiếng Anh (`en`)**: **Chỉ có tiếng Anh 100%**. **Tuyệt đối không** có ký tự/dấu tiếng Việt (kể cả `đ/Đ`) và **không** có chữ Hán / CJK. Tên riêng tiếng Việt dùng dạng không dấu (vd: `Tran Thanh Tung`, `HDGSNN`).
   - **Tiếng Trung Giản thể (`zh`)**: **Tuyệt đối không** có ký tự/dấu tiếng Việt. Tiếng Anh chỉ được phép dùng cho thuật ngữ chuyên ngành, viết tắt học thuật, tên riêng hoặc chuẩn quốc tế bắt buộc (`Scopus`, `WoS`, `APA 7th`, `BibTeX`, `DOI`, `OLS`, `IV`, `2SLS`, `DID`, `RDD`, `SEM`, `PLS-SEM`, `PRISMA`, `AI`, `LLM`, `Ko-fi`...).
3. **Ngoại lệ Tra cứu Từ điển (`/tra-cuu-tu-dien`)**:
   - Kho nội dung từ điển hiện chỉ cần **Tiếng Việt** và **Tiếng Anh** (tiếng Trung triển khai ở giai đoạn sau).
   - Khi mở `/zh/tra-cuu-tu-dien`, Header/Navigation hiển thị Tiếng Trung Giản thể kèm thông báo rõ ràng bằng Tiếng Trung, còn phần nội dung từ điển hiển thị **Tiếng Anh thuần túy** (tuyệt đối không rò rỉ Tiếng Việt).
4. **Kiểm tra tự động**: Chạy `cd web; npm run test:i18n` trước khi commit cùng `npx tsc --noEmit`.

## Tự động Đồng bộ Git & Deploy Vercel
Sau khi hoàn thành việc chỉnh sửa mã nguồn trong thư mục `web/` (hoặc các tệp cấu hình triển khai liên quan):
1. Chạy kiểm tra TypeScript (`cd web; npx tsc --noEmit`) để đảm bảo không có lỗi biên dịch trước khi đồng bộ.
2. Nếu kiểm tra thành công và có thay đổi hợp lệ trong workspace, chủ động thực hiện `git add` (chỉ thêm các tệp liên quan đến tác vụ, tránh thêm file tạm/nháp), `git commit` với thông điệp rõ ràng theo chuẩn Conventional Commits, và `git push` lên nhánh `main` để Vercel tự động build và deploy.
3. Báo cáo lại mã commit hash và danh sách tệp đã push cho người dùng.

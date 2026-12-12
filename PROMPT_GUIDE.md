# Hướng Dẫn Sử Dụng Các File `.MD` Trong Antigravity (PROMPT_GUIDE.md)

Bộ tài liệu `.md` trong thư mục dự án đã được cấu hình sẵn để **Antigravity** tự động hiểu toàn bộ yêu cầu và quy tắc thiết kế của bạn.

## Danh Sách File Đã Tạo
1. **[GEMINI.md](./GEMINI.md)** — File rule tự động nạp của Antigravity (quy định tech stack HTML/CSS/JS thuần, không backend, tông trắng + màu `#006494`).
2. **[PRD.md](./PRD.md)** — Đặc tả chi tiết tất cả các trang (Trang chủ, Chuyến bay, Chi tiết chuyến bay, Tour, Chi tiết tour, Giỏ hàng).
3. **[DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md)** — Bảng màu `#006494`, typography, kích thước thumbnail tour `600x400`, layout filter và thẻ hạng vé.
4. **[ARCHITECTURE.md](./ARCHITECTURE.md)** — Cấu trúc thư mục, schema dữ liệu mẫu và cách lưu Giỏ hàng bằng `localStorage`.
5. **[IMPLEMENTATION_PLAN.md](./IMPLEMENTATION_PLAN.md)** — Lộ trình 5 giai đoạn để code và kiểm thử.

---

## Cách Ra Lệnh Cho Antigravity Tạo Website

### Cách 1: Build Toàn Bộ Trong Một Lần (Nhanh Nhất)
Mở chat Antigravity tại thư mục dự án này và gửi prompt:
> *"Hãy đọc kỹ `GEMINI.md`, `PRD.md`, `DESIGN_SYSTEM.md`, `ARCHITECTURE.md` và `IMPLEMENTATION_PLAN.md`, sau đó triển khai đầy đủ website Vietnam Airlines theo đúng tất cả các giai đoạn trong `IMPLEMENTATION_PLAN.md`. Kiểm tra lại trên trình duyệt sau khi làm xong."*

### Cách 2: Build Từng Giai Đoạn (Dễ Kiểm Soát Từng Phần)
- **Bước 1**: *"Thực hiện Giai đoạn 1 và Giai đoạn 2 trong `IMPLEMENTATION_PLAN.md`."*
- **Bước 2**: *"Thực hiện Giai đoạn 3 (Trang Chuyến Bay & Chi Tiết Chuyến Bay)."*
- **Bước 3**: *"Thực hiện Giai đoạn 4 (Trang Tour & Chi Tiết Tour)."*
- **Bước 4**: *"Thực hiện Giai đoạn 5 (Giỏ Hàng) và kiểm tra responsive trên Desktop + Mobile."*

---

## Mẹo Quan Trọng Về Phần "Giống Trong Hình" (Hạng Phổ Thông / Thương Gia)
Ở yêu cầu ban đầu bạn có nhắc chọn giá vé **Hạng Phổ Thông / Hạng Thương Gia (giống trong hình)** nhưng hiện chưa có ảnh mẫu trong thư mục dự án.
- Nếu bạn có ảnh chụp màn hình mẫu, hãy **kéo thả ảnh trực tiếp vào khung chat Antigravity** (hoặc lưu vào `assets/reference-fare.png`) và nhắn:
  > *"Phần chọn Hạng Phổ Thông và Hạng Thương Gia ở trang `flight-detail.html` hãy thiết kế giao diện giống trong hình này."*
- Nếu không gửi ảnh, Antigravity sẽ tự thiết kế theo chuẩn **2 thẻ so sánh đặt cạnh nhau** đã mô tả trong `DESIGN_SYSTEM.md`.

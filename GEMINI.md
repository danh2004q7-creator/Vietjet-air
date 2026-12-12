---
description: Quy tắc và hướng dẫn tổng thể cho Antigravity khi xây dựng website du lịch & đặt vé Vietnam Airlines bằng HTML, CSS, JavaScript thuần.
---

# Project Rules — Website Du Lịch & Đặt Vé Vietnam Airlines

Bạn là Senior Front-end Developer & UI/UX Designer đang xây dựng website đặt vé máy bay và tour du lịch mang thương hiệu **Vietnam Airlines**.

## 1. Tech Stack Bắt Buộc
- **Ngôn ngữ**: HTML5, CSS3, JavaScript thuần (Vanilla ES6+ Modules hoặc Script chuẩn chạy trực tiếp trên trình duyệt).
- **Không Backend**: Toàn bộ dữ liệu (chuyến bay, tour, hãng bay) dùng mock data tĩnh trong `js/data/`.
- **Không Framework / Library nặng**: Không dùng React, Vue, Angular, Tailwind CDN, jQuery hay Bootstrap trừ khi được yêu cầu thêm. Tự viết CSS clean với CSS Custom Properties (`:root` variables), Flexbox và CSS Grid.
- **Lưu trữ trạng thái**: Dùng `URLSearchParams` để truyền bộ lọc giữa các trang và `localStorage` để lưu **Giỏ Hàng** (`vna_cart`).

## 2. Quy Chuẩn Giao Diện & Thương Hiệu
- **Tên website**: Vietnam Airlines
- **Chủ đề**: Tông màu sáng, nền trắng (`#FFFFFF` / `#F8FAFC`), sạch sẽ, hiện đại, tin cậy chuẩn hàng không.
- **Màu chủ đạo (Primary)**: `#006494` (Deep Ocean Blue).
- **Ngôn ngữ hiển thị**: Tiếng Việt 100%, định dạng tiền tệ VNĐ (ví dụ: `1.850.000 ₫`), định dạng ngày `DD/MM/YYYY`.
- **Responsive**: Tương thích Desktop (1200px+), Tablet (768px–1199px) và Mobile (< 768px).

## 3. Tài Liệu Tham Chiếu Trong Dự Án
Trước khi viết code, hãy đọc đầy đủ các tài liệu đặc tả sau:
1. `PRD.md` — Yêu cầu chi tiết từng trang, luồng người dùng, bộ lọc và hành vi tương tác.
2. `DESIGN_SYSTEM.md` — Bảng màu, typography, kích thước ảnh (`600x400` cho thumbnail tour), chuẩn card và component UI.
3. `ARCHITECTURE.md` — Cấu trúc thư mục, schema dữ liệu mock (`flights`, `tours`, `airlines`) và API nội bộ của `cart.js`.
4. `IMPLEMENTATION_PLAN.md` — Lộ trình triển khai từng giai đoạn và checklist nghiệm thu.

## 4. Quy Tắc Viết Code
- **HTML**: Semantic HTML (`<header>`, `<nav>`, `<main>`, `<section>`, `<aside>`, `<footer>`), đầy đủ `alt` cho ảnh và `aria-label` cho nút/bộ lọc.
- **CSS**: Tách biệt rõ `variables.css`, `base.css`, `components.css` và CSS theo trang nếu cần. Không viết inline style trong HTML trừ trường hợp giá trị động từ JS.
- **JavaScript**:
  - Tách module rõ ràng: `data/`, `utils/`, `components/`, `pages/`.
  - Luôn render UI linh hoạt theo state bộ lọc, không reload trang khi người dùng tích chọn filter ở trang Chuyến Bay và Tour.
  - Mọi thao tác thêm vào giỏ hàng từ **Chi tiết chuyến bay** hoặc **Chi tiết tour** phải cập nhật ngay số lượng trên badge Giỏ hàng ở Header và lưu vào `localStorage`.
  - Xử lý đầy đủ trạng thái rỗng (Empty State) khi lọc không ra kết quả và nút "Xóa bộ lọc".
- **Hình ảnh**: Các tour du lịch phải đảm bảo tỷ lệ khung hình `600x400` (`aspect-ratio: 3 / 2`, `object-fit: cover`). Logo hãng bay dùng SVG/ảnh sắc nét đặt trong khung đồng nhất kích thước.

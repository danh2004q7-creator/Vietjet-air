# Hệ Thống Thiết Kế UI/UX (DESIGN_SYSTEM.md)

## 1. Bảng Màu (Color Palette)

Website sử dụng tông màu **sáng (Light Mode)**, nền trắng sạch sẽ kết hợp màu xanh dương đậm `#006494` làm màu nhận diện chính, tạo cảm giác chuyên nghiệp, tin cậy và thoáng đãng.

| Token CSS | Mã Màu | Vai Trò Sử Dụng |
| :--- | :--- | :--- |
| `--color-primary` | `#006494` | Màu chủ đạo: nút CTA chính, tiêu đề nổi bật, active tab/filter, icon nhấn |
| `--color-primary-hover` | `#004E75` | Trạng thái hover của nút chính và liên kết |
| `--color-primary-light` | `#E6F2F8` | Nền nhấn nhẹ cho badge, tag, thẻ đang được chọn |
| `--color-secondary` | `#0582CA` | Điểm nhấn phụ, gradient hero, icon thông tin |
| `--color-accent` | `#F59E0B` | Huy hiệu nổi bật, nhãn "Tiết kiệm" / "Thương gia" (tạo điểm nhấn ấm áp) |
| `--color-bg-page` | `#FFFFFF` | Nền trắng chính toàn trang |
| `--color-bg-subtle` | `#F8FAFC` | Nền phụ cho section xen kẽ, sidebar filter, khung tóm tắt |
| `--color-surface` | `#FFFFFF` | Nền các thẻ (Flight Card, Tour Card, Fare Card) |
| `--color-text-main` | `#0F172A` | Văn bản chính, tiêu đề |
| `--color-text-muted` | `#475569` | Văn bản phụ, mô tả lịch trình, giờ bay |
| `--color-text-light` | `#64748B` | Nhãn nhỏ, placeholder |
| `--color-border` | `#E2E8F0` | Đường viền card, input, bảng |
| `--color-success` | `#10B981` | Trạng thái thêm giỏ hàng thành công, quyền lợi bao gồm |
| `--color-danger` | `#EF4444` | Nút xóa, thông báo lỗi form |

### Gợi ý `css/variables.css`:
```css
:root {
  --color-primary: #006494;
  --color-primary-hover: #004e75;
  --color-primary-light: #e6f2f8;
  --color-secondary: #0582ca;
  --color-accent: #f59e0b;

  --color-bg-page: #ffffff;
  --color-bg-subtle: #f8fafc;
  --color-surface: #ffffff;

  --color-text-main: #0f172a;
  --color-text-muted: #475569;
  --color-text-light: #64748b;

  --color-border: #e2e8f0;
  --color-success: #10b981;
  --color-danger: #ef4444;

  --font-sans: 'Inter', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  --radius-sm: 6px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-full: 9999px;

  --shadow-sm: 0 1px 3px rgba(15, 23, 42, 0.06);
  --shadow-md: 0 4px 16px rgba(0, 100, 148, 0.08);
  --shadow-lg: 0 10px 30px rgba(0, 100, 148, 0.12);

  --container-max: 1240px;
}
```

---

## 2. Typography & Định Dạng Số
- **Font chữ**: Google Font `Inter` (fallback `'Segoe UI', sans-serif`) hỗ trợ dấu Tiếng Việt sắc nét.
- **Tỷ lệ chữ**:
  - `H1` (Hero / Tiêu đề trang): `2rem – 2.5rem` (32px–40px), `font-weight: 700`
  - `H2` (Tiêu đề section): `1.5rem – 1.75rem` (24px–28px), `font-weight: 700`
  - `H3` (Tiêu đề card): `1.125rem` (18px), `font-weight: 600`
  - `Body`: `0.95rem – 1rem` (15px–16px), `line-height: 1.6`
  - `Caption / Tag`: `0.8125rem` (13px)
- **Giá tiền**: Font-weight `700`, màu `#006494`, dùng `tabular-nums`, hậu tố `₫` (ví dụ: `1.850.000 ₫`).

---

## 3. Quy Chuẩn Component UI

### 3.1. Header (Thanh Điều Hướng)
- Chiều cao `72px`, nền `#FFFFFF`, viền dưới `1px solid #E2E8F0`, `position: sticky; top: 0; z-index: 100`.
- Logo **Vietnam Airlines** màu `#006494` kèm biểu tượng máy bay/hoa sen cách điệu.
- Link active có gạch chân hoặc pill nền `--color-primary-light`, chữ `--color-primary`.
- Nút Giỏ hàng có icon túi/xe đẩy + badge tròn đỏ hoặc `#006494` hiển thị số lượng item.

### 3.2. Search Box Trang Chủ
- Đặt đè nhẹ lên phần Hero banner (nền trắng `#FFFFFF`, bo góc `16px`, đổ bóng `--shadow-lg`).
- Hàng trên: Toggle radio pill **Vé khứ hồi** / **Vé một chiều**.
- Hàng dưới: Grid 5 phần: `Điểm đi` | `Điểm đến` | `Ngày đi` | `Ngày về` | `Nút Tìm Kiếm (#006494)`.

### 3.3. Tour Card (Trang Chủ & Trang Tour)
- Ảnh thumbnail cố định tỷ lệ **`600x400`** (`aspect-ratio: 3 / 2; width: 100%; object-fit: cover;`).
- Góc trên ảnh có badge số ngày/đêm (ví dụ: `4N3Đ`, nền trắng mờ hoặc `#006494` chữ trắng).
- Thân card:
  - Tên hãng du lịch (chữ nhỏ màu `#006494`, font-weight 600).
  - Tên tour (tối đa 2 dòng, `line-clamp: 2`).
  - (Ở trang Tour có thêm: Hãng bay, Ngày cất cánh, Thời gian bay, Tags dịch vụ).
  - Chân card: Giá tour nổi bật bên trái + nhãn/nút *Xem chi tiết* bên phải.
- Hiệu ứng hover: `transform: translateY(-4px)` + `--shadow-md`.

### 3.4. Logo Hãng Hàng Không (Trang Chủ)
- Grid 6 cột trên Desktop (3 cột Tablet, 2 cột Mobile).
- Mỗi ô logo nằm trong khung trắng có viền mảnh `#E2E8F0`, bo góc `12px`, padding `20px`, căn giữa logo + tên hãng bên dưới.
- Hover đổi viền sang `#006494`, nền `--color-primary-light`.

### 3.5. Flight Card (Trang Chuyến Bay)
- Bố cục ngang (Flex/Grid 3 vùng trên Desktop):
  1. **Trái**: Logo hãng bay + Tên hãng + Mã chuyến + Ngày cất cánh.
  2. **Giữa**: Giờ đi (`08:30 HAN`) ── `2g 10p • Bay thẳng` ── Giờ đến (`10:40 SGN`) + Tags dịch vụ bên dưới.
  3. **Phải**: Giá từ (`1.850.000 ₫`) + Nút **Chọn chuyến bay** (`#006494`).

### 3.6. Thẻ Chọn Hạng Vé (Trang Chi Tiết Chuyến Bay)
- Bố cục 2 cột bằng nhau:
  - Thẻ 1: **Hạng Phổ Thông** — Thanh tiêu đề màu xanh nhạt / `#006494` viền mảnh.
  - Thẻ 2: **Hạng Thương Gia** — Nhấn bằng badge vàng `#F59E0B` hoặc viền `#006494` đậm hơn.
- Bên trong mỗi thẻ:
  - Giá vé lớn, rõ ràng.
  - Danh sách gạch đầu dòng với icon check xanh (`✓`) cho từng quyền lợi.
  - Nút chọn hạng vé ở đáy thẻ (khi đang chọn đổi thành trạng thái *"Đang chọn ✓"*).

---

## 4. Breakpoints Responsive
- **Desktop**: `>= 1024px` (Layout 2 cột Sidebar + List, lưới 4 cột cho 8 Tour nổi bật).
- **Tablet**: `768px – 1023px` (Sidebar thu gọn hoặc chuyển thành thanh filter ngang, lưới 2 cột cho Tour).
- **Mobile**: `< 768px` (1 cột toàn bộ, có nút "Bộ lọc" mở drawer/accordion trên trang Chuyến bay và Tour).

# Kế Hoạch Triển Khai (IMPLEMENTATION_PLAN.md)

Tài liệu này chia quá trình xây dựng website **Vietnam Airlines** thành 5 giai đoạn tuần tự để đảm bảo code sạch, dễ kiểm thử và bám sát `PRD.md` + `DESIGN_SYSTEM.md`.

---

## Giai Đoạn 1: Thiết Lập Nền Tảng, CSS & Dữ Liệu Mock
1. Tạo cấu trúc thư mục `css/`, `js/data/`, `js/utils/`, `js/components/`, `js/state/`, `js/pages/`, `assets/`.
2. Viết `css/variables.css`, `css/base.css`, `css/components.css`, `css/pages.css` theo đúng bảng màu `#006494` trên nền trắng.
3. Tạo dữ liệu SVG logo các hãng hàng không trong `assets/logos/` (hoặc inline SVG helper trong `airlines.js`) để không bị lỗi ảnh chết.
4. Tạo bộ ảnh placeholder/URL chất lượng cao hoặc SVG minh họa chuẩn tỷ lệ `600x400` cho 8+ tour du lịch.
5. Hoàn thiện 3 file dữ liệu:
   - `js/data/airlines.js` (Vietnam Airlines, VietJet Air, Singapore Airlines, Bamboo Airways, Pacific Airlines, ANA).
   - `js/data/flights.js` (tối thiểu 12 chuyến bay phủ đủ các chặng, khung giờ sáng/chiều/tối, bay thẳng/nhiều thành phố, khứ hồi/một chiều, Boeing/Airbus).
   - `js/data/tours.js` (tối thiểu 8–10 tour, trong đó 8 tour `featured: true` với đầy đủ lịch trình từng ngày).
6. Viết `js/utils/format.js`, `js/utils/storage.js`, `js/utils/url.js` và `js/state/cart.js`.

**Tiêu chí xong Giai đoạn 1**: Có thể gọi hàm từ `cart.js` và `format.js` trên Console trình duyệt không lỗi.

---

## Giai Đoạn 2: Component Dùng Chung & Trang Chủ (`index.html`)
1. Viết `js/components/navbar.js`, `js/components/footer.js`, `js/components/toast.js` (tự động render Header với badge giỏ hàng đồng bộ `localStorage`).
2. Xây dựng `index.html` và `js/pages/home.js`:
   - Form tìm kiếm chuyến bay (Khứ hồi / Một chiều, Điểm đi, Điểm đến, Ngày đi, Ngày về, nút Tìm Kiếm).
   - Section **8 Tour du lịch nổi bật** (thumbnail `600x400`, hãng du lịch, số ngày/đêm, giá tour, click sang `tours.html`).
   - Section **Logo Hãng hàng không** (click logo hãng nào chuyển sang `flights.html?airline=<id>`).

**Tiêu chí xong Giai đoạn 2**:
- Bấm "Một chiều" ẩn/disable "Ngày về"; bấm "Khứ hồi" hiện lại.
- Bấm "Tìm Kiếm" chuyển đúng sang `flights.html` kèm URL params.
- Đếm đủ 8 tour nổi bật và hiển thị logo các hãng bay.

---

## Giai Đoạn 3: Trang Chuyến Bay & Chi Tiết Chuyến Bay
1. Xây dựng `flights.html` và `js/pages/flights.js`:
   - Sidebar filter bên trái: sắp xếp giá tăng/giảm dần, vé khứ hồi, vé một chiều, bay thẳng, nhiều thành phố, các hãng hàng không, khung giờ cất cánh, hạng dịch vụ (Phổ thông / Thương gia).
   - Danh sách bên phải: hiển thị ngày cất cánh, thời gian bay, giá tiền, dịch vụ.
   - Đọc URL params từ Trang chủ (`origin`, `dest`, `trip`, `airline`) để lọc sẵn ngay khi vào trang.
2. Xây dựng `flight-detail.html` và `js/pages/flight-detail.js`:
   - Hiển thị điểm đi, điểm đến, thời gian bay, hãng bay, loại máy bay (Boeing/Airbus...).
   - 2 thẻ chọn giá vé: **Hạng Phổ Thông** và **Hạng Thương Gia** kèm bảng quyền lợi so sánh.
   - Nút chọn chuyến bay lưu vào **Giỏ Hàng** (`localStorage`) + Toast thông báo.

**Tiêu chí xong Giai đoạn 3**:
- Tích chọn filter bên trái cập nhật danh sách bên phải tức thì.
- Chọn Hạng Thương Gia ở Chi tiết chuyến bay và bấm lưu -> badge Giỏ hàng tăng lên, `localStorage.getItem('vna_cart')` có đúng giá Thương Gia.

---

## Giai Đoạn 4: Trang Tour & Chi Tiết Tour
1. Xây dựng `tours.html` và `js/pages/tours.js`:
   - Sidebar filter bên trái: sắp xếp giá tăng/giảm dần, các hãng hàng không, thời gian cất cánh (giờ).
   - Danh sách bên phải: hiển thị thumbnail `600x400`, hãng bay, ngày cất cánh, thời gian bay, giá tiền, dịch vụ.
2. Xây dựng `tour-detail.html` và `js/pages/tour-detail.js`:
   - Hiển thị điểm đi, điểm đến, thời gian bay, hãng bay, loại máy bay.
   - Hiển thị **Lịch trình chuyến đi** theo từng ngày (Accordion mở/đóng mượt mà).
   - Nút chọn tour lưu vào **Giỏ Hàng** (`localStorage`) + Toast thông báo.

**Tiêu chí xong Giai đoạn 4**:
- Lọc tour theo hãng bay / giờ cất cánh / giá hoạt động chính xác.
- Lưu tour vào Giỏ hàng thành công và hiển thị đúng thông tin tour.

---

## Giai Đoạn 5: Trang Giỏ Hàng (`cart.html`) & Kiểm Thử Tổng Thể
1. Xây dựng `cart.html` và `js/pages/cart.js`:
   - Hiển thị cả Vé máy bay và Tour du lịch đã lưu.
   - Tăng/giảm số lượng, xóa item, tự động tính lại tổng tiền.
   - Form thông tin hành khách + nút **Xác nhận đặt chỗ** giả lập.
2. Kiểm thử toàn bộ luồng E2E trên trình duyệt (Desktop & Mobile):
   - Trang chủ -> Tìm kiếm -> Lọc Chuyến bay -> Chi tiết Chuyến bay -> Lưu Giỏ hàng.
   - Trang chủ -> Click Logo hãng -> Trang Chuyến bay đã lọc hãng đó.
   - Trang chủ -> Click Tour nổi bật -> Trang Tour -> Chi tiết Tour -> Lưu Giỏ hàng.
   - Kiểm tra tải lại trang (F5) dữ liệu Giỏ hàng vẫn được giữ nguyên.

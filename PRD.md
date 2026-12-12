# Đặc Tả Yêu Cầu Sản Phẩm (PRD.md)

## 1. Tổng Quan Dự Án
- **Tên website**: Vietnam Airlines
- **Lĩnh vực**: Du lịch, đặt vé máy bay trực tuyến và tour du lịch trọn gói.
- **Công nghệ**: HTML5, CSS3, JavaScript thuần (Vanilla JS), chạy hoàn toàn phía client (không có backend).
- **Phong cách**: Tông màu sáng, nền trắng (`#FFFFFF`), màu chủ đạo `#006494`.

---

## 2. Yêu Cầu Chi Tiết Từng Trang

### 2.1. Trang Chủ (`index.html`)
1. **Header & Navigation**:
   - Logo **Vietnam Airlines** (bên trái).
   - Menu điều hướng: `Trang chủ`, `Chuyến bay`, `Tour du lịch`.
   - Nút/Icon **Giỏ hàng** (bên phải) hiển thị badge số lượng vé/tour đang lưu trong `localStorage`.
2. **Hero & Form Tìm Kiếm Chuyến Bay**:
   - Chế độ chọn loại vé: **Vé khứ hồi** (hiển thị ô Ngày đi + Ngày về) và **Vé một chiều** (ẩn/khóa ô Ngày về).
   - Các trường nhập liệu:
     - **Điểm xuất phát** (Select/Autocomplete các sân bay phổ biến: Hà Nội - HAN, TP. Hồ Chí Minh - SGN, Đà Nẵng - DAD, Nha Trang - CXR, Phú Quốc - PQC, Singapore - SIN, Tokyo - NRT...).
     - **Điểm đến** (có nút đảo chiều Điểm đi ↔ Điểm đến).
     - **Ngày đi** và **Ngày về** (`<input type="date">`, mặc định không cho chọn ngày quá khứ).
   - Nút **Tìm Kiếm**: Khi click sẽ chuyển hướng sang `flights.html` kèm query string các thông tin đã chọn (`origin`, `dest`, `date`, `returnDate`, `trip`).
3. **Phần Tour Du Lịch Nổi Bật (8 Tours)**:
   - Tiêu đề section: *Tour Du Lịch Nổi Bật*.
   - Hiển thị lưới **đúng 8 tour du lịch nổi bật** (4 cột trên Desktop, 2 cột trên Tablet, 1 cột trên Mobile).
   - Mỗi card tour bắt buộc có:
     - Hình thumbnail kích thước chuẩn tỷ lệ **`600x400`** (`aspect-ratio: 3 / 2`).
     - Tên tour du lịch.
     - **Hãng du lịch** (Travel Agency, ví dụ: *Vietnam Airlines Holidays*, *Saigontourist*, *Vietravel*...).
     - **Số ngày / đêm** (ví dụ: *4 Ngày 3 Đêm*).
     - **Giá tour** nổi bật (VNĐ/khách).
   - **Tương tác**: Click vào card tour sẽ dẫn đến trang **Tour** (`tours.html`). *(Có thể truyền `?highlight=<tourId>` để cuộn/làm nổi bật tour vừa chọn tại trang Tour).*
4. **Phần Đối Tác Hãng Hàng Không**:
   - Tiêu đề section: *Các Hãng Hàng Không Đối Tác*.
   - Hiển thị logo sắc nét của các hãng bay: **Vietnam Airlines**, **VietJet Air**, **Singapore Airlines**, **Bamboo Airways**, **Pacific Airlines**, **ANA**...
   - **Tương tác**: Click vào logo hãng bay nào sẽ dẫn đến trang **Chuyến Bay** (`flights.html?airline=<airlineId>`) và tự động lọc hiển thị các chuyến bay của hãng đó.

---

### 2.2. Trang Chuyến Bay (`flights.html`)
Layout chia 2 cột rõ ràng (Sidebar bên trái ~280px–300px, Danh sách kết quả bên phải chiếm phần còn lại).

1. **Cột Bên Trái (Bộ Lọc - Filter Sidebar)**:
   - **Sắp xếp giá vé**: Giá tăng dần / Giá giảm dần.
   - **Loại hành trình & điểm dừng**:
     - Vé khứ hồi
     - Vé một chiều
     - Bay thẳng
     - Nhiều thành phố
   - **Hãng hàng không**: Checkbox chọn 1 hoặc nhiều hãng (*Vietnam Airlines*, *VietJet Air*, *Singapore Airlines*, *Bamboo Airways*, *Pacific Airlines*, *ANA*).
   - **Thời gian cất cánh (giờ)**:
     - Sáng sớm (`00:00 - 06:00`)
     - Buổi sáng (`06:00 - 12:00`)
     - Buổi chiều (`12:00 - 18:00`)
     - Buổi tối (`18:00 - 24:00`)
   - **Hạng dịch vụ**:
     - Phổ thông (Economy)
     - Thương gia (Business)
   - Nút **Xóa tất cả bộ lọc** (Reset filters).

2. **Cột Bên Phải (Danh Sách Chuyến Bay)**:
   - Thanh tóm tắt kết quả tìm kiếm (hiển thị số chuyến bay tìm thấy theo bộ lọc hiện tại).
   - Mỗi thẻ chuyến bay hiển thị đầy đủ:
     - Logo & tên hãng hàng không + mã chuyến bay (vd: `VN 243`).
     - **Ngày cất cánh** (`DD/MM/YYYY`).
     - Giờ cất cánh → Giờ hạ cánh, **Thời gian bay** (vd: `2g 10p`), điểm đi → điểm đến, nhãn *Bay thẳng* hoặc *Nhiều chặng*.
     - **Dịch vụ** đi kèm (vd: Hành lý ký gửi, Suất ăn, Đổi vé...).
     - **Giá tiền** (hiển thị giá từ hạng Phổ thông hoặc theo hạng đang lọc).
     - Nút **Chọn chuyến bay** (hoặc click toàn thẻ).
   - **Tương tác**: Click chọn chuyến bay sẽ dẫn đến trang **Chi tiết chuyến bay** (`flight-detail.html?id=<flightId>`).

---

### 2.3. Trang Chi Tiết Chuyến Bay (`flight-detail.html`)
1. **Thông Tin Chuyến Bay**:
   - Breadcrumb quay lại `Chuyến bay`.
   - Hiển thị đầy đủ: Hãng bay (kèm logo), mã chuyến bay, **Điểm đi**, **Điểm đến**, ngày cất cánh, giờ đi – giờ đến, **Thời gian bay**, **Loại máy bay** (ví dụ: *Boeing 787-9 Dreamliner*, *Airbus A350-900*, *Airbus A321neo*).
2. **Phần Chọn Giá Vé (Fare Class Selection)**:
   - Trình bày 2 thẻ so sánh trực quan đặt cạnh nhau (side-by-side) gồm:
     - **Hạng Phổ Thông** (Economy)
     - **Hạng Thương Gia** (Business)
   - Mỗi thẻ gồm: Tên hạng vé, giá vé chi tiết (VNĐ), danh sách quyền lợi rõ ràng (hành lý xách tay, hành lý ký gửi, suất ăn, phòng chờ, chính sách đổi/hoàn vé), trạng thái radio/nút chọn (Active border `#006494` khi được chọn).
   - *(Ghi chú: Nếu người dùng cung cấp ảnh mẫu giao diện chọn hạng vé cho phần "giống trong hình", điều chỉnh bố cục thẻ theo đúng ảnh mẫu đó).*
3. **Chọn Số Lượng Hành Khách & Lưu Vào Giỏ Hàng**:
   - Bộ chọn số lượng vé (1, 2, 3...).
   - Hiển thị tổng tạm tính = `Giá hạng vé đã chọn × Số lượng`.
   - Nút **Chọn Chuyến Bay / Thêm Vào Giỏ Hàng**:
     - Lưu thông tin chuyến bay + hạng vé đã chọn vào `localStorage` (`vna_cart`).
     - Cập nhật ngay badge số lượng trên Header và hiện thông báo Toast xác nhận (kèm nút "Xem Giỏ Hàng").

---

### 2.4. Trang Tour (`tours.html`)
Layout chia 2 cột tương tự trang Chuyến Bay.

1. **Cột Bên Trái (Bộ Lọc - Filter Sidebar)**:
   - **Sắp xếp giá tour**: Giá tăng dần / Giá giảm dần.
   - **Các hãng hàng không**: Checkbox lọc theo hãng bay liên kết của tour.
   - **Thời gian cất cánh (giờ)**: Khung giờ cất cánh (`00:00 - 06:00`, `06:00 - 12:00`, `12:00 - 18:00`, `18:00 - 24:00`).
   - Nút **Xóa bộ lọc**.

2. **Cột Bên Phải (Danh Sách Tour Du Lịch)**:
   - Hiển thị danh sách tour khớp bộ lọc.
   - Mỗi thẻ tour hiển thị:
     - Hình ảnh thumbnail chuẩn `600x400`.
     - Tên tour, hãng du lịch, số ngày/đêm.
     - **Hãng bay** (logo + tên hãng).
     - **Ngày cất cánh** & **Thời gian bay**.
     - **Dịch vụ** bao gồm (tag/icon: Khách sạn, Vé máy bay, Hướng dẫn viên, Bữa ăn...).
     - **Giá tiền** (VNĐ).
   - **Tương tác**: Click chọn tour sẽ dẫn đến trang **Chi tiết Tour** (`tour-detail.html?id=<tourId>`).

---

### 2.5. Trang Chi Tiết Tour (`tour-detail.html`)
1. **Thông Tin Tổng Quan Tour**:
   - Ảnh cover lớn (tỷ lệ `600x400` / banner sắc nét), tên tour, hãng du lịch, số ngày/đêm, giá tour.
   - Box thông tin chuyến bay đi kèm tour:
     - **Điểm đi**, **Điểm đến**.
     - **Ngày cất cánh**, **Thời gian bay**.
     - **Hãng bay** (logo + tên).
     - **Loại máy bay** (Boeing / Airbus...).
2. **Lịch Trình Chuyến Đi (Itinerary)**:
   - Hiển thị theo dạng Timeline hoặc Accordion từng ngày (`Ngày 1`, `Ngày 2`, `Ngày 3`...).
   - Mỗi ngày liệt kê các mốc thời gian và hoạt động tham quan chi tiết.
3. **Lưu Tour Vào Giỏ Hàng**:
   - Bộ chọn số lượng khách.
   - Nút **Chọn Tour / Thêm Vào Giỏ Hàng**: Lưu tour vào `localStorage` (`vna_cart`), cập nhật badge Header và hiển thị Toast xác nhận.

---

### 2.6. Trang Giỏ Hàng (`cart.html`)
*(Đảm bảo vòng đời đặt vé/tour hoàn chỉnh khi người dùng lưu từ Chi tiết chuyến bay và Chi tiết tour)*
- Liệt kê tất cả Chuyến bay & Tour đã chọn.
- Cho phép tăng/giảm số lượng, xóa từng mục hoặc xóa toàn bộ.
- Hiển thị tổng tiền thanh toán (VNĐ).
- Form thông tin liên hệ (Họ tên, Email, SĐT) và nút **Xác nhận đặt chỗ** (hiển thị modal/thông báo đặt chỗ thành công kèm mã đặt chỗ giả lập, xóa giỏ hàng sau khi hoàn tất).

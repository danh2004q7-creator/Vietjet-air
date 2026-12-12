# Kiến Trúc Hệ Thống (ARCHITECTURE.md)

## 1. Cấu Trúc Thư Mục Đề Xuất

```text
vietnam-airlines-travel/
├── GEMINI.md                  # Rule cho Antigravity
├── PRD.md                     # Đặc tả yêu cầu sản phẩm
├── DESIGN_SYSTEM.md           # Hệ thống giao diện & UI tokens
├── ARCHITECTURE.md            # Tài liệu này
├── IMPLEMENTATION_PLAN.md     # Kế hoạch triển khai từng bước
├── index.html                 # Trang chủ
├── flights.html               # Trang danh sách & lọc chuyến bay
├── flight-detail.html         # Trang chi tiết chuyến bay & chọn hạng vé
├── tours.html                 # Trang danh sách & lọc tour du lịch
├── tour-detail.html           # Trang chi tiết tour & lịch trình
├── cart.html                  # Trang giỏ hàng & xác nhận đặt chỗ (mock)
├── css/
│   ├── variables.css          # Màu sắc (#006494), font, spacing, shadow
│   ├── base.css               # Reset CSS, typography, container, utility classes
│   ├── components.css         # Header, Footer, Buttons, Cards, Filters, Badges, Toast
│   └── pages.css              # Layout đặc thù của từng trang (Hero, 2-col layout, Detail)
├── js/
│   ├── data/
│   │   ├── airlines.js        # Danh sách hãng hàng không & logo
│   │   ├── flights.js         # Dữ liệu chuyến bay mock (tối thiểu 12-16 chuyến)
│   │   └── tours.js           # Dữ liệu tour du lịch mock (tối thiểu 8-12 tour)
│   ├── utils/
│   │   ├── format.js          # Format tiền VNĐ, ngày giờ, thời lượng bay
│   │   ├── storage.js         # Đọc/ghi localStorage an toàn
│   │   └── url.js             # Đọc/cập nhật URLSearchParams
│   ├── components/
│   │   ├── navbar.js          # Render Header + cập nhật badge Giỏ hàng
│   │   ├── footer.js          # Render Footer đồng nhất các trang
│   │   └── toast.js           # Thông báo nổi khi thêm vào Giỏ hàng
│   ├── state/
│   │   └── cart.js            # Logic Giỏ hàng (add, remove, updateQty, getTotal, clear)
│   └── pages/
│       ├── home.js            # Logic tìm kiếm trang chủ, render 8 tour & logo hãng bay
│       ├── flights.js         # Logic bộ lọc bên trái & render chuyến bay bên phải
│       ├── flight-detail.js   # Logic hiển thị chi tiết, chọn Phổ Thông/Thương Gia, lưu Giỏ hàng
│       ├── tours.js           # Logic bộ lọc bên trái & render danh sách tour bên phải
│       ├── tour-detail.js     # Logic hiển thị chi tiết tour, lịch trình & lưu Giỏ hàng
│       └── cart.js            # Hiển thị giỏ hàng, tính tổng tiền & mô phỏng đặt chỗ
└── assets/
    ├── images/
    │   ├── tours/             # Ảnh thumbnail tour (tỷ lệ 600x400)
    │   └── hero/              # Ảnh nền hero trang chủ
    └── logos/                 # Logo SVG các hãng hàng không
```

> **Lưu ý chạy Local**: Nếu dùng `<script type="module">`, một số trình duyệt chặn ES Modules khi mở trực tiếp qua `file://`. Để website mở được cả qua `file://` lẫn Live Server, ưu tiên:
> - Dùng Live Server / `npx serve` khi phát triển, **HOẶC** dùng cấu trúc script thường gắn vào namespace `window.VNA = window.VNA || {}` để người dùng có thể double-click mở `index.html` trực tiếp không lỗi CORS. (Ưu tiên dùng namespace `window.VNA` hoặc hướng dẫn rõ cách chạy).

---

## 2. Mô Hình Dữ Liệu (Data Schema)

### 2.1. Hãng Hàng Không (`airlines.js`)
```js
{
  id: "vietnam-airlines",
  name: "Vietnam Airlines",
  code: "VN",
  logo: "assets/logos/vietnam-airlines.svg",
  tagline: "Sải cánh vươn cao"
}
```
Danh sách tối thiểu:
1. `vietnam-airlines` — Vietnam Airlines (`VN`)
2. `vietjet-air` — VietJet Air (`VJ`)
3. `singapore-airlines` — Singapore Airlines (`SQ`)
4. `bamboo-airways` — Bamboo Airways (`QH`)
5. `pacific-airlines` — Pacific Airlines (`BL`)
6. `ana` — All Nippon Airways (`NH`)

### 2.2. Chuyến Bay (`flights.js`)
```js
{
  id: "FL001",
  airlineId: "vietnam-airlines",
  flightNumber: "VN 243",
  originCode: "HAN",
  originCity: "Hà Nội",
  destinationCode: "SGN",
  destinationCity: "TP. Hồ Chí Minh",
  departureDate: "2026-12-20",
  departureTime: "08:30",      // Dùng để lọc khung giờ cất cánh
  arrivalTime: "10:40",
  durationMinutes: 130,        // "2g 10p"
  tripType: "round-trip",      // "one-way" | "round-trip" | "multi-city"
  stops: 0,                    // 0 = Bay thẳng, >= 1 = Nhiều điểm dừng / nhiều thành phố
  aircraft: "Airbus A350-900", // Boeing 787-9, Airbus A321neo...
  services: ["Hành lý 23kg", "Suất ăn nóng", "Chọn chỗ miễn phí"],
  fares: {
    economy: {
      name: "Hạng Phổ Thông",
      price: 1850000,
      benefits: [
        "Hành lý xách tay 10kg",
        "Hành lý ký gửi 23kg",
        "Suất ăn & đồ uống tiêu chuẩn",
        "Đổi vé có tính phí"
      ]
    },
    business: {
      name: "Hạng Thương Gia",
      price: 4650000,
      benefits: [
        "Hành lý xách tay 18kg",
        "Hành lý ký gửi 32kg",
        "Phòng chờ Bông Sen / Thương Gia",
        "Suất ăn cao cấp & đồ uống hảo hạng",
        "Ưu tiên làm thủ tục & lên máy bay",
        "Đổi/hoàn vé linh hoạt miễn phí"
      ]
    }
  }
}
```

### 2.3. Tour Du Lịch (`tours.js`)
```js
{
  id: "TR001",
  title: "Khám Phá Đà Nẵng – Bà Nà Hills – Hội An",
  thumbnail: "assets/images/tours/danang-600x400.jpg", // Tỷ lệ chuẩn 600x400
  travelAgency: "Vietnam Airlines Holidays",
  airlineId: "vietnam-airlines",
  aircraft: "Airbus A321neo",
  originCity: "Hà Nội",
  destinationCity: "Đà Nẵng",
  departureDate: "2026-12-22",
  departureTime: "07:15",
  flightDuration: "1g 20p",
  durationLabel: "4 Ngày 3 Đêm",
  daysCount: 4,
  nightsCount: 3,
  price: 5490000,
  featured: true,              // Top 8 featured hiển thị ở Trang chủ
  services: ["Vé máy bay khứ hồi", "Khách sạn 4 sao", "Xe đưa đón", "Hướng dẫn viên", "Bữa ăn theo chương trình"],
  itinerary: [
    {
      day: 1,
      title: "Hà Nội – Đà Nẵng – Bán đảo Sơn Trà – Hội An",
      activities: [
        "07:15: Đáp chuyến bay Vietnam Airlines từ Nội Bài đi Đà Nẵng.",
        "10:00: Tham quan Chùa Linh Ứng – Bán đảo Sơn Trà.",
        "15:00: Di chuyển vào Phố cổ Hội An, ngắm đèn lồng về đêm."
      ]
    },
    {
      day: 2,
      title: "Khu du lịch Bà Nà Hills – Cầu Vàng",
      activities: [
        "08:00: Lên cáp treo Bà Nà Hills, check-in Cầu Vàng.",
        "12:00: Buffet trưa tại nhà hàng 4 sao trên đỉnh Bà Nà.",
        "16:00: Trở về trung tâm, tự do tắm biển Mỹ Khê."
      ]
    }
    // ... Ngày 3, Ngày 4
  ]
}
```

### 2.4. Cấu Trúc Giỏ Hàng (`localStorage` key: `vna_cart`)
```js
[
  {
    cartItemId: "FL001_business", // duy nhất theo loại + id + hạng vé
    type: "flight",               // "flight" | "tour"
    itemId: "FL001",
    title: "Hà Nội (HAN) → TP. Hồ Chí Minh (SGN)",
    subtitle: "Vietnam Airlines • VN 243 • Hạng Thương Gia",
    departureDate: "2026-12-20",
    unitPrice: 4650000,
    quantity: 1,
    meta: {
      cabinClass: "business",
      aircraft: "Airbus A350-900"
    }
  },
  {
    cartItemId: "TR001",
    type: "tour",
    itemId: "TR001",
    title: "Khám Phá Đà Nẵng – Bà Nà Hills – Hội An",
    subtitle: "Vietnam Airlines Holidays • 4 Ngày 3 Đêm",
    departureDate: "2026-12-22",
    unitPrice: 5490000,
    quantity: 2,
    meta: {
      airlineName: "Vietnam Airlines",
      aircraft: "Airbus A321neo"
    }
  }
]
```

---

## 3. Luồng Điều Hướng URL Query Parameters

| Hành động nguồn | URL đích | Hành vi trang đích |
| :--- | :--- | :--- |
| Click **Tìm Kiếm** ở Trang chủ | `flights.html?origin=HAN&dest=SGN&date=2026-12-20&returnDate=2026-12-24&trip=round-trip` | Tự động điền & lọc chuyến bay khớp điểm đi, điểm đến, loại vé |
| Click logo hãng bay ở Trang chủ | `flights.html?airline=vietjet-air` | Tự động tích checkbox hãng bay đó ở sidebar bên trái & lọc |
| Click chọn 1 chuyến bay | `flight-detail.html?id=FL001` | Hiển thị đầy đủ chi tiết chuyến bay & 2 thẻ giá Phổ Thông / Thương Gia |
| Click tour nổi bật ở Trang chủ | `tours.html?highlight=TR001` (hoặc `tours.html`) | Mở trang Tour (cuộn/highlight hoặc lọc tour tương ứng) |
| Click chọn 1 tour ở trang Tour | `tour-detail.html?id=TR001` | Hiển thị chi tiết tour, thông tin bay & lịch trình từng ngày |
| Click icon Giỏ hàng trên Header | `cart.html` | Hiển thị danh sách vé & tour đã lưu, cho phép sửa số lượng / xóa / đặt chỗ |

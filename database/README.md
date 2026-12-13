# Cơ Sở Dữ Liệu SQLite (`vna_travel.db`)

Thư mục này chứa schema, dữ liệu khởi tạo và script Python dùng để tạo database SQLite cho dự án **Vietnam Airlines Travel & Booking**.

## 1. Cấu trúc tệp

- [`schema.sql`](./schema.sql) — Định nghĩa toàn bộ bảng, khóa ngoại (`FOREIGN KEY`), ràng buộc (`CHECK`), chỉ mục (`INDEX`) và `VIEW`.
- [`seed.sql`](./seed.sql) — Dữ liệu mẫu đồng bộ từ `js/data/airlines.js`, `js/data/flights.js`, `js/data/tours.js` cùng 1 đơn đặt chỗ mẫu.
- [`init_db.py`](./init_db.py) — Script Python (dùng thư viện chuẩn `sqlite3`) để tạo mới hoặc tái tạo file `vna_travel.db`.
- [`vna_travel.db`](./vna_travel.db) — File cơ sở dữ liệu SQLite đã được khởi tạo sẵn.

## 2. Danh sách bảng & View

| Bảng / View | Mô tả |
| :--- | :--- |
| `airlines` | Hãng hàng không (`id`, `name`, `code`, `logo`, `tagline`) |
| `airports` | Sân bay (`code`, `city`, `airport`) |
| `flights` | Chuyến bay (`FL001`–`FL014`) |
| `flight_services` | Dịch vụ đi kèm của từng chuyến bay |
| `flight_fares` | Hạng vé (`economy`, `business`) và giá VNĐ của từng chuyến bay |
| `flight_fare_benefits` | Quyền lợi chi tiết theo từng hạng vé |
| `tours` | Tour du lịch (`TR001`–`TR010`) |
| `tour_services` | Dịch vụ bao gồm trong tour |
| `tour_itinerary_days` | Lịch trình theo ngày của tour |
| `tour_itinerary_activities` | Chi tiết hoạt động trong từng ngày |
| `bookings` | Đơn đặt chỗ của khách hàng (tương ứng form checkout ở `cart.html`) |
| `booking_items` | Chi tiết từng vé máy bay / tour trong đơn đặt chỗ |
| `v_flights_with_fares` | View tổng hợp chuyến bay kèm tên hãng và giá Phổ Thông / Thương Gia |
| `v_tours_overview` | View tổng hợp thông tin tour kèm tên hãng bay |

## 3. Cách tạo lại Database

Yêu cầu Python 3 (không cần cài thêm thư viện ngoài):

```bash
python database/init_db.py
```

## 4. Ví dụ truy vấn nhanh

```bash
python -c "import sqlite3; c=sqlite3.connect('database/vna_travel.db'); print(c.execute('SELECT id, flight_number, origin_code, destination_code, economy_price FROM v_flights_with_fares').fetchall())"
```

# Supabase PostgreSQL SQL Files

Thư mục này chứa các file `.sql` chuẩn **PostgreSQL** để triển khai cơ sở dữ liệu **Vietnam Airlines Travel & Booking** lên **Supabase**.

## 1. Danh sách file

1. [`01_schema.sql`](./01_schema.sql) — Tạo 12 bảng (`airlines`, `airports`, `flights`, `flight_services`, `flight_fares`, `flight_fare_benefits`, `tours`, `tour_services`, `tour_itinerary_days`, `tour_itinerary_activities`, `bookings`, `booking_items`), các chỉ mục (`INDEX`) và 2 `VIEW` (`v_flights_with_fares`, `v_tours_overview`).
2. [`02_seed.sql`](./02_seed.sql) — Nạp dữ liệu mẫu ban đầu (6 hãng bay, 8 sân bay, 14 chuyến bay, 10 tour và 1 đơn đặt chỗ mẫu), hỗ trợ `ON CONFLICT DO NOTHING` để chạy lại an toàn.
3. [`03_rls_policies.sql`](./03_rls_policies.sql) — Bật **Row Level Security (RLS)**, cho phép đọc công khai (`SELECT`) các bảng danh mục, bảo vệ dữ liệu `bookings`/`booking_items` và tạo hàm RPC `public.create_booking(...)` để đặt chỗ an toàn từ client.

## 2. Cách chạy trên Supabase

1. Đăng nhập **Supabase Dashboard** → chọn project của bạn → mở **SQL Editor**.
2. Chạy lần lượt từng file theo đúng thứ tự:
   - Bước 1: Copy toàn bộ nội dung [`01_schema.sql`](./01_schema.sql) → **Run**.
   - Bước 2: Copy toàn bộ nội dung [`02_seed.sql`](./02_seed.sql) → **Run**.
   - Bước 3: Copy toàn bộ nội dung [`03_rls_policies.sql`](./03_rls_policies.sql) → **Run**.
3. Vào **Table Editor** để kiểm tra toàn bộ 12 bảng đã có đủ dữ liệu.

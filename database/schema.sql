-- ============================================================================
-- Vietnam Airlines Travel & Booking - SQLite Database Schema
-- Phù hợp với cấu trúc dữ liệu trong js/data/ và js/state/cart.js
-- ============================================================================

PRAGMA foreign_keys = ON;

-- 1. Bảng Hãng Hàng Không (airlines)
CREATE TABLE IF NOT EXISTS airlines (
    id      TEXT PRIMARY KEY,
    name    TEXT NOT NULL,
    code    TEXT NOT NULL UNIQUE,
    logo    TEXT NOT NULL,
    tagline TEXT NOT NULL
);

-- 2. Bảng Sân Bay (airports)
CREATE TABLE IF NOT EXISTS airports (
    code    TEXT PRIMARY KEY,
    city    TEXT NOT NULL,
    airport TEXT NOT NULL
);

-- 3. Bảng Chuyến Bay (flights)
CREATE TABLE IF NOT EXISTS flights (
    id               TEXT PRIMARY KEY,
    airline_id       TEXT NOT NULL,
    flight_number    TEXT NOT NULL,
    origin_code      TEXT NOT NULL,
    origin_city      TEXT NOT NULL,
    destination_code TEXT NOT NULL,
    destination_city TEXT NOT NULL,
    departure_date   TEXT NOT NULL, -- Định dạng ISO: YYYY-MM-DD
    departure_time   TEXT NOT NULL, -- Định dạng HH:MM
    arrival_time     TEXT NOT NULL, -- Định dạng HH:MM
    duration_minutes INTEGER NOT NULL CHECK (duration_minutes > 0),
    trip_type        TEXT NOT NULL CHECK (trip_type IN ('one-way', 'round-trip', 'multi-city')),
    stops            INTEGER NOT NULL DEFAULT 0 CHECK (stops >= 0),
    stop_label       TEXT NOT NULL,
    aircraft         TEXT NOT NULL,
    FOREIGN KEY (airline_id) REFERENCES airlines(id) ON UPDATE CASCADE ON DELETE RESTRICT,
    FOREIGN KEY (origin_code) REFERENCES airports(code) ON UPDATE CASCADE ON DELETE RESTRICT,
    FOREIGN KEY (destination_code) REFERENCES airports(code) ON UPDATE CASCADE ON DELETE RESTRICT
);

-- 4. Bảng Dịch Vụ Chuyến Bay (flight_services)
CREATE TABLE IF NOT EXISTS flight_services (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    flight_id    TEXT NOT NULL,
    service_name TEXT NOT NULL,
    sort_order   INTEGER NOT NULL DEFAULT 0,
    FOREIGN KEY (flight_id) REFERENCES flights(id) ON UPDATE CASCADE ON DELETE CASCADE
);

-- 5. Bảng Hạng Vé & Giá Chuyến Bay (flight_fares)
CREATE TABLE IF NOT EXISTS flight_fares (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    flight_id   TEXT NOT NULL,
    cabin_class TEXT NOT NULL CHECK (cabin_class IN ('economy', 'business')),
    name        TEXT NOT NULL,
    subtitle    TEXT NOT NULL,
    price       INTEGER NOT NULL CHECK (price >= 0), -- VNĐ
    UNIQUE (flight_id, cabin_class),
    FOREIGN KEY (flight_id) REFERENCES flights(id) ON UPDATE CASCADE ON DELETE CASCADE
);

-- 6. Bảng Quyền Lợi Theo Hạng Vé (flight_fare_benefits)
CREATE TABLE IF NOT EXISTS flight_fare_benefits (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    fare_id    INTEGER NOT NULL,
    benefit    TEXT NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0,
    FOREIGN KEY (fare_id) REFERENCES flight_fares(id) ON UPDATE CASCADE ON DELETE CASCADE
);

-- 7. Bảng Tour Du Lịch (tours)
CREATE TABLE IF NOT EXISTS tours (
    id               TEXT PRIMARY KEY,
    title            TEXT NOT NULL,
    thumbnail        TEXT NOT NULL,
    travel_agency    TEXT NOT NULL,
    airline_id       TEXT NOT NULL,
    aircraft         TEXT NOT NULL,
    origin_city      TEXT NOT NULL,
    destination_city TEXT NOT NULL,
    departure_date   TEXT NOT NULL, -- Định dạng ISO: YYYY-MM-DD
    departure_time   TEXT NOT NULL, -- Định dạng HH:MM
    flight_duration  TEXT NOT NULL,
    duration_label   TEXT NOT NULL,
    days_count       INTEGER NOT NULL CHECK (days_count > 0),
    nights_count     INTEGER NOT NULL CHECK (nights_count >= 0),
    price            INTEGER NOT NULL CHECK (price >= 0), -- VNĐ
    featured         INTEGER NOT NULL DEFAULT 0 CHECK (featured IN (0, 1)),
    FOREIGN KEY (airline_id) REFERENCES airlines(id) ON UPDATE CASCADE ON DELETE RESTRICT
);

-- 8. Bảng Dịch Vụ Bao Gồm Trong Tour (tour_services)
CREATE TABLE IF NOT EXISTS tour_services (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    tour_id      TEXT NOT NULL,
    service_name TEXT NOT NULL,
    sort_order   INTEGER NOT NULL DEFAULT 0,
    FOREIGN KEY (tour_id) REFERENCES tours(id) ON UPDATE CASCADE ON DELETE CASCADE
);

-- 9. Bảng Lịch Trình Theo Ngày Của Tour (tour_itinerary_days)
CREATE TABLE IF NOT EXISTS tour_itinerary_days (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    tour_id    TEXT NOT NULL,
    day_number INTEGER NOT NULL CHECK (day_number > 0),
    title      TEXT NOT NULL,
    UNIQUE (tour_id, day_number),
    FOREIGN KEY (tour_id) REFERENCES tours(id) ON UPDATE CASCADE ON DELETE CASCADE
);

-- 10. Bảng Hoạt Động Trong Ngày Của Tour (tour_itinerary_activities)
CREATE TABLE IF NOT EXISTS tour_itinerary_activities (
    id               INTEGER PRIMARY KEY AUTOINCREMENT,
    itinerary_day_id INTEGER NOT NULL,
    activity         TEXT NOT NULL,
    sort_order       INTEGER NOT NULL DEFAULT 0,
    FOREIGN KEY (itinerary_day_id) REFERENCES tour_itinerary_days(id) ON UPDATE CASCADE ON DELETE CASCADE
);

-- 11. Bảng Đơn Đặt Chỗ (bookings - lưu thông tin form checkout ở cart.html)
CREATE TABLE IF NOT EXISTS bookings (
    id               INTEGER PRIMARY KEY AUTOINCREMENT,
    booking_code     TEXT NOT NULL UNIQUE, -- Ví dụ: VNA-123456
    customer_name    TEXT NOT NULL,
    customer_phone   TEXT NOT NULL,
    customer_email   TEXT NOT NULL,
    total_passengers INTEGER NOT NULL DEFAULT 1 CHECK (total_passengers > 0),
    total_amount     INTEGER NOT NULL DEFAULT 0 CHECK (total_amount >= 0),
    status           TEXT NOT NULL DEFAULT 'confirmed' CHECK (status IN ('pending', 'confirmed', 'cancelled')),
    created_at       TEXT NOT NULL DEFAULT (datetime('now', '+7 hours'))
);

-- 12. Bảng Chi Tiết Mục Đặt Chỗ (booking_items - tương ứng các item trong vna_cart)
CREATE TABLE IF NOT EXISTS booking_items (
    id             INTEGER PRIMARY KEY AUTOINCREMENT,
    booking_id     INTEGER NOT NULL,
    cart_item_id   TEXT NOT NULL,
    item_type      TEXT NOT NULL CHECK (item_type IN ('flight', 'tour')),
    item_id        TEXT NOT NULL, -- Tham chiếu FLxxx hoặc TRxxx
    title          TEXT NOT NULL,
    subtitle       TEXT NOT NULL,
    departure_date TEXT NOT NULL,
    unit_price     INTEGER NOT NULL CHECK (unit_price >= 0),
    quantity       INTEGER NOT NULL DEFAULT 1 CHECK (quantity > 0),
    cabin_class    TEXT,          -- 'economy' | 'business' (với flight)
    aircraft       TEXT,
    airline_name   TEXT,
    FOREIGN KEY (booking_id) REFERENCES bookings(id) ON UPDATE CASCADE ON DELETE CASCADE
);

-- ============================================================================
-- Indexes phục vụ truy vấn & bộ lọc
-- ============================================================================
CREATE INDEX IF NOT EXISTS idx_flights_route_date
    ON flights (origin_code, destination_code, departure_date);

CREATE INDEX IF NOT EXISTS idx_flights_airline
    ON flights (airline_id);

CREATE INDEX IF NOT EXISTS idx_flights_trip_type
    ON flights (trip_type, stops);

CREATE INDEX IF NOT EXISTS idx_flight_fares_flight
    ON flight_fares (flight_id, cabin_class);

CREATE INDEX IF NOT EXISTS idx_tours_featured
    ON tours (featured, departure_date);

CREATE INDEX IF NOT EXISTS idx_tours_airline
    ON tours (airline_id);

CREATE INDEX IF NOT EXISTS idx_bookings_code
    ON bookings (booking_code);

CREATE INDEX IF NOT EXISTS idx_booking_items_booking
    ON booking_items (booking_id);

-- ============================================================================
-- Views tiện ích tổng hợp chuyến bay & tour
-- ============================================================================
CREATE VIEW IF NOT EXISTS v_flights_with_fares AS
SELECT
    f.id,
    f.flight_number,
    a.id AS airline_id,
    a.name AS airline_name,
    a.code AS airline_code,
    f.origin_code,
    f.origin_city,
    f.destination_code,
    f.destination_city,
    f.departure_date,
    f.departure_time,
    f.arrival_time,
    f.duration_minutes,
    f.trip_type,
    f.stops,
    f.stop_label,
    f.aircraft,
    MAX(CASE WHEN ff.cabin_class = 'economy' THEN ff.price END) AS economy_price,
    MAX(CASE WHEN ff.cabin_class = 'business' THEN ff.price END) AS business_price
FROM flights f
JOIN airlines a ON a.id = f.airline_id
LEFT JOIN flight_fares ff ON ff.flight_id = f.id
GROUP BY f.id;

CREATE VIEW IF NOT EXISTS v_tours_overview AS
SELECT
    t.id,
    t.title,
    t.travel_agency,
    a.name AS airline_name,
    t.origin_city,
    t.destination_city,
    t.departure_date,
    t.departure_time,
    t.duration_label,
    t.price,
    t.featured
FROM tours t
JOIN airlines a ON a.id = t.airline_id;

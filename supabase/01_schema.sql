-- ============================================================================
-- Vietnam Airlines Travel & Booking - Supabase (PostgreSQL) Schema
-- Chạy file này đầu tiên trong Supabase Dashboard > SQL Editor
-- ============================================================================

-- 1. Hãng Hàng Không (airlines)
CREATE TABLE IF NOT EXISTS public.airlines (
    id      TEXT PRIMARY KEY,
    name    TEXT NOT NULL,
    code    TEXT NOT NULL UNIQUE,
    logo    TEXT NOT NULL,
    tagline TEXT NOT NULL
);

-- 2. Sân Bay (airports)
CREATE TABLE IF NOT EXISTS public.airports (
    code    TEXT PRIMARY KEY,
    city    TEXT NOT NULL,
    airport TEXT NOT NULL
);

-- 3. Chuyến Bay (flights)
CREATE TABLE IF NOT EXISTS public.flights (
    id               TEXT PRIMARY KEY,
    airline_id       TEXT NOT NULL REFERENCES public.airlines(id) ON UPDATE CASCADE ON DELETE RESTRICT,
    flight_number    TEXT NOT NULL,
    origin_code      TEXT NOT NULL REFERENCES public.airports(code) ON UPDATE CASCADE ON DELETE RESTRICT,
    origin_city      TEXT NOT NULL,
    destination_code TEXT NOT NULL REFERENCES public.airports(code) ON UPDATE CASCADE ON DELETE RESTRICT,
    destination_city TEXT NOT NULL,
    departure_date   DATE NOT NULL,
    departure_time   TEXT NOT NULL,
    arrival_time     TEXT NOT NULL,
    duration_minutes INTEGER NOT NULL CHECK (duration_minutes > 0),
    trip_type        TEXT NOT NULL CHECK (trip_type IN ('one-way', 'round-trip', 'multi-city')),
    stops            INTEGER NOT NULL DEFAULT 0 CHECK (stops >= 0),
    stop_label       TEXT NOT NULL,
    aircraft         TEXT NOT NULL
);

-- 4. Dịch Vụ Chuyến Bay (flight_services)
CREATE TABLE IF NOT EXISTS public.flight_services (
    id           BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    flight_id    TEXT NOT NULL REFERENCES public.flights(id) ON UPDATE CASCADE ON DELETE CASCADE,
    service_name TEXT NOT NULL,
    sort_order   INTEGER NOT NULL DEFAULT 0,
    UNIQUE (flight_id, sort_order)
);

-- 5. Hạng Vé & Giá Chuyến Bay (flight_fares)
CREATE TABLE IF NOT EXISTS public.flight_fares (
    id          BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    flight_id   TEXT NOT NULL REFERENCES public.flights(id) ON UPDATE CASCADE ON DELETE CASCADE,
    cabin_class TEXT NOT NULL CHECK (cabin_class IN ('economy', 'business')),
    name        TEXT NOT NULL,
    subtitle    TEXT NOT NULL,
    price       BIGINT NOT NULL CHECK (price >= 0), -- VNĐ
    UNIQUE (flight_id, cabin_class)
);

-- 6. Quyền Lợi Theo Hạng Vé (flight_fare_benefits)
CREATE TABLE IF NOT EXISTS public.flight_fare_benefits (
    id         BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    fare_id    BIGINT NOT NULL REFERENCES public.flight_fares(id) ON UPDATE CASCADE ON DELETE CASCADE,
    benefit    TEXT NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0,
    UNIQUE (fare_id, sort_order)
);

-- 7. Tour Du Lịch (tours)
CREATE TABLE IF NOT EXISTS public.tours (
    id               TEXT PRIMARY KEY,
    title            TEXT NOT NULL,
    thumbnail        TEXT NOT NULL,
    travel_agency    TEXT NOT NULL,
    airline_id       TEXT NOT NULL REFERENCES public.airlines(id) ON UPDATE CASCADE ON DELETE RESTRICT,
    aircraft         TEXT NOT NULL,
    origin_city      TEXT NOT NULL,
    destination_city TEXT NOT NULL,
    departure_date   DATE NOT NULL,
    departure_time   TEXT NOT NULL,
    flight_duration  TEXT NOT NULL,
    duration_label   TEXT NOT NULL,
    days_count       INTEGER NOT NULL CHECK (days_count > 0),
    nights_count     INTEGER NOT NULL CHECK (nights_count >= 0),
    price            BIGINT NOT NULL CHECK (price >= 0), -- VNĐ
    featured         BOOLEAN NOT NULL DEFAULT FALSE
);

-- 8. Dịch Vụ Bao Gồm Trong Tour (tour_services)
CREATE TABLE IF NOT EXISTS public.tour_services (
    id           BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    tour_id      TEXT NOT NULL REFERENCES public.tours(id) ON UPDATE CASCADE ON DELETE CASCADE,
    service_name TEXT NOT NULL,
    sort_order   INTEGER NOT NULL DEFAULT 0,
    UNIQUE (tour_id, sort_order)
);

-- 9. Lịch Trình Theo Ngày Của Tour (tour_itinerary_days)
CREATE TABLE IF NOT EXISTS public.tour_itinerary_days (
    id         BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    tour_id    TEXT NOT NULL REFERENCES public.tours(id) ON UPDATE CASCADE ON DELETE CASCADE,
    day_number INTEGER NOT NULL CHECK (day_number > 0),
    title      TEXT NOT NULL,
    UNIQUE (tour_id, day_number)
);

-- 10. Hoạt Động Trong Ngày Của Tour (tour_itinerary_activities)
CREATE TABLE IF NOT EXISTS public.tour_itinerary_activities (
    id               BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    itinerary_day_id BIGINT NOT NULL REFERENCES public.tour_itinerary_days(id) ON UPDATE CASCADE ON DELETE CASCADE,
    activity         TEXT NOT NULL,
    sort_order       INTEGER NOT NULL DEFAULT 0,
    UNIQUE (itinerary_day_id, sort_order)
);

-- 11. Đơn Đặt Chỗ (bookings)
CREATE TABLE IF NOT EXISTS public.bookings (
    id               BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    booking_code     TEXT NOT NULL UNIQUE, -- Ví dụ: VNA-684210
    customer_name    TEXT NOT NULL,
    customer_phone   TEXT NOT NULL,
    customer_email   TEXT NOT NULL,
    total_passengers INTEGER NOT NULL DEFAULT 1 CHECK (total_passengers > 0),
    total_amount     BIGINT NOT NULL DEFAULT 0 CHECK (total_amount >= 0),
    status           TEXT NOT NULL DEFAULT 'confirmed' CHECK (status IN ('pending', 'confirmed', 'cancelled')),
    created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 12. Chi Tiết Mục Đặt Chỗ (booking_items)
CREATE TABLE IF NOT EXISTS public.booking_items (
    id             BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    booking_id     BIGINT NOT NULL REFERENCES public.bookings(id) ON UPDATE CASCADE ON DELETE CASCADE,
    cart_item_id   TEXT NOT NULL,
    item_type      TEXT NOT NULL CHECK (item_type IN ('flight', 'tour')),
    item_id        TEXT NOT NULL, -- Tham chiếu FLxxx hoặc TRxxx
    title          TEXT NOT NULL,
    subtitle       TEXT NOT NULL,
    departure_date DATE NOT NULL,
    unit_price     BIGINT NOT NULL CHECK (unit_price >= 0),
    quantity       INTEGER NOT NULL DEFAULT 1 CHECK (quantity > 0),
    cabin_class    TEXT CHECK (cabin_class IN ('economy', 'business') OR cabin_class IS NULL),
    aircraft       TEXT,
    airline_name   TEXT,
    UNIQUE (booking_id, cart_item_id)
);

-- ============================================================================
-- Indexes phục vụ tìm kiếm & bộ lọc
-- ============================================================================
CREATE INDEX IF NOT EXISTS idx_flights_route_date
    ON public.flights (origin_code, destination_code, departure_date);

CREATE INDEX IF NOT EXISTS idx_flights_airline
    ON public.flights (airline_id);

CREATE INDEX IF NOT EXISTS idx_flights_trip_type
    ON public.flights (trip_type, stops);

CREATE INDEX IF NOT EXISTS idx_flight_fares_flight
    ON public.flight_fares (flight_id, cabin_class);

CREATE INDEX IF NOT EXISTS idx_tours_featured
    ON public.tours (featured, departure_date);

CREATE INDEX IF NOT EXISTS idx_tours_airline
    ON public.tours (airline_id);

CREATE INDEX IF NOT EXISTS idx_bookings_code
    ON public.bookings (booking_code);

CREATE INDEX IF NOT EXISTS idx_booking_items_booking
    ON public.booking_items (booking_id);

-- ============================================================================
-- Views tổng hợp (security_invoker = true để tuân thủ RLS trên Supabase)
-- ============================================================================
CREATE OR REPLACE VIEW public.v_flights_with_fares
WITH (security_invoker = true) AS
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
FROM public.flights f
JOIN public.airlines a ON a.id = f.airline_id
LEFT JOIN public.flight_fares ff ON ff.flight_id = f.id
GROUP BY f.id, a.id, a.name, a.code;

CREATE OR REPLACE VIEW public.v_tours_overview
WITH (security_invoker = true) AS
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
FROM public.tours t
JOIN public.airlines a ON a.id = t.airline_id;

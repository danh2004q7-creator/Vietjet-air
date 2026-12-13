-- ============================================================================
-- Vietnam Airlines Travel & Booking - Supabase RLS Policies & Booking RPC
-- Chạy file này thứ ba trong Supabase Dashboard > SQL Editor
-- ============================================================================

-- 1. Bật Row Level Security (RLS) trên toàn bộ các bảng
ALTER TABLE public.airlines ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.airports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.flights ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.flight_services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.flight_fares ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.flight_fare_benefits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tours ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tour_services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tour_itinerary_days ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tour_itinerary_activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.booking_items ENABLE ROW LEVEL SECURITY;

-- 2. Cấp quyền đọc (GRANT SELECT + RLS Policy) cho anon, authenticated đối với dữ liệu danh mục
GRANT USAGE ON SCHEMA public TO anon, authenticated;

GRANT SELECT ON
    public.airlines,
    public.airports,
    public.flights,
    public.flight_services,
    public.flight_fares,
    public.flight_fare_benefits,
    public.tours,
    public.tour_services,
    public.tour_itinerary_days,
    public.tour_itinerary_activities
TO anon, authenticated;

DO $$
DECLARE
    tbl TEXT;
    catalog_tables TEXT[] := ARRAY[
        'airlines',
        'airports',
        'flights',
        'flight_services',
        'flight_fares',
        'flight_fare_benefits',
        'tours',
        'tour_services',
        'tour_itinerary_days',
        'tour_itinerary_activities'
    ];
BEGIN
    FOREACH tbl IN ARRAY catalog_tables LOOP
        EXECUTE format('DROP POLICY IF EXISTS "Public read %s" ON public.%I;', tbl, tbl);
        EXECUTE format(
            'CREATE POLICY "Public read %s" ON public.%I FOR SELECT TO anon, authenticated USING (true);',
            tbl,
            tbl
        );
    END LOOP;
END $$;

-- 3. Quyền xem Views tổng hợp
GRANT SELECT ON public.v_flights_with_fares TO anon, authenticated;
GRANT SELECT ON public.v_tours_overview TO anon, authenticated;

-- 4. Bảo vệ bảng bookings & booking_items: không cho anon SELECT dữ liệu khách khác;
--    việc đặt chỗ từ frontend thực hiện an toàn qua RPC public.create_booking()
DROP POLICY IF EXISTS "Deny public read bookings" ON public.bookings;
DROP POLICY IF EXISTS "Deny public read booking_items" ON public.booking_items;

CREATE OR REPLACE FUNCTION public.create_booking(
    p_customer_name  TEXT,
    p_customer_phone TEXT,
    p_customer_email TEXT,
    p_items          JSONB
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_booking_code     TEXT;
    v_booking_id       BIGINT;
    v_total_passengers INTEGER := 0;
    v_total_amount     BIGINT := 0;
    v_item             JSONB;
    v_item_type        TEXT;
    v_item_id          TEXT;
    v_qty              INTEGER;
    v_cabin            TEXT;
    v_unit_price       BIGINT;
    v_attempts         INTEGER := 0;
BEGIN
    IF COALESCE(TRIM(p_customer_name), '') = ''
       OR COALESCE(TRIM(p_customer_phone), '') = ''
       OR COALESCE(TRIM(p_customer_email), '') = '' THEN
        RAISE EXCEPTION 'Vui lòng nhập đầy đủ họ tên, số điện thoại và email.';
    END IF;

    IF p_items IS NULL OR jsonb_typeof(p_items) <> 'array' OR jsonb_array_length(p_items) = 0 THEN
        RAISE EXCEPTION 'Giỏ hàng trống, không thể tạo đơn đặt chỗ.';
    END IF;

    -- Sinh mã đặt chỗ duy nhất VNA-XXXXXX
    LOOP
        v_attempts := v_attempts + 1;
        v_booking_code := 'VNA-' || FLOOR(100000 + RANDOM() * 900000)::TEXT;
        EXIT WHEN NOT EXISTS (
            SELECT 1 FROM public.bookings WHERE booking_code = v_booking_code
        );
        IF v_attempts >= 15 THEN
            RAISE EXCEPTION 'Không thể tạo mã đặt chỗ duy nhất.';
        END IF;
    END LOOP;

    -- Tạo đơn đặt chỗ tạm với tổng = 0, sau đó cộng dồn từng mục
    INSERT INTO public.bookings (
        booking_code,
        customer_name,
        customer_phone,
        customer_email,
        total_passengers,
        total_amount,
        status
    )
    VALUES (
        v_booking_code,
        TRIM(p_customer_name),
        TRIM(p_customer_phone),
        TRIM(p_customer_email),
        1,
        0,
        'confirmed'
    )
    RETURNING id INTO v_booking_id;

    FOR v_item IN SELECT * FROM jsonb_array_elements(p_items) LOOP
        v_item_type := v_item ->> 'type';
        v_item_id   := TRIM(COALESCE(v_item ->> 'itemId', ''));
        v_qty       := COALESCE((v_item ->> 'quantity')::INTEGER, 1);
        v_cabin     := COALESCE(v_item -> 'meta' ->> 'cabinClass', v_item ->> 'cabinClass');

        IF v_qty <= 0 OR v_item_type NOT IN ('flight', 'tour') OR v_item_id = '' THEN
            RAISE EXCEPTION 'Dữ liệu mục đặt chỗ không hợp lệ.';
        END IF;

        v_unit_price := COALESCE((v_item ->> 'unitPrice')::BIGINT, 0);

        -- Lấy giá chính thức từ database để tránh sai lệch giá phía client
        IF v_item_type = 'tour' THEN
            SELECT price INTO v_unit_price
            FROM public.tours
            WHERE id = v_item_id;
            IF NOT FOUND THEN
                RAISE EXCEPTION 'Không tìm thấy tour %', v_item_id;
            END IF;
        ELSIF v_item_type = 'flight' THEN
            IF v_cabin NOT IN ('economy', 'business') THEN
                v_cabin := 'economy';
            END IF;
            SELECT price INTO v_unit_price
            FROM public.flight_fares
            WHERE flight_id = v_item_id AND cabin_class = v_cabin;
            IF NOT FOUND THEN
                RAISE EXCEPTION 'Không tìm thấy giá vé cho chuyến bay % (%)', v_item_id, v_cabin;
            END IF;
        END IF;

        v_total_passengers := v_total_passengers + v_qty;
        v_total_amount     := v_total_amount + (v_unit_price * v_qty);

        INSERT INTO public.booking_items (
            booking_id,
            cart_item_id,
            item_type,
            item_id,
            title,
            subtitle,
            departure_date,
            unit_price,
            quantity,
            cabin_class,
            aircraft,
            airline_name
        )
        VALUES (
            v_booking_id,
            COALESCE(v_item ->> 'cartItemId', v_item_id),
            v_item_type,
            v_item_id,
            COALESCE(v_item ->> 'title', ''),
            COALESCE(v_item ->> 'subtitle', ''),
            COALESCE((v_item ->> 'departureDate')::DATE, CURRENT_DATE),
            v_unit_price,
            v_qty,
            CASE WHEN v_item_type = 'flight' THEN v_cabin ELSE NULL END,
            COALESCE(v_item -> 'meta' ->> 'aircraft', v_item ->> 'aircraft'),
            COALESCE(v_item -> 'meta' ->> 'airlineName', v_item ->> 'airlineName')
        );
    END LOOP;

    UPDATE public.bookings
    SET total_passengers = v_total_passengers,
        total_amount     = v_total_amount
    WHERE id = v_booking_id;

    RETURN jsonb_build_object(
        'bookingCode', v_booking_code,
        'totalPassengers', v_total_passengers,
        'totalAmount', v_total_amount
    );
END;
$$;

REVOKE ALL ON FUNCTION public.create_booking(TEXT, TEXT, TEXT, JSONB) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.create_booking(TEXT, TEXT, TEXT, JSONB) TO anon, authenticated;

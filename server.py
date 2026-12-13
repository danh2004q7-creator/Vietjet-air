"""Backend HTTP server & REST API kết nối trực tiếp tới SQLite (database/vna_travel.db)."""

from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
import random
import sqlite3
from urllib.parse import unquote, urlparse

from database.init_db import init_database

ROOT_DIR = Path(__file__).resolve().parent
DB_PATH = ROOT_DIR / "database" / "vna_travel.db"


def get_db_connection() -> sqlite3.Connection:
    """Mở kết nối tới SQLite database với foreign keys và Row factory."""
    if not DB_PATH.exists():
        init_database(db_path=DB_PATH)
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON;")
    return conn


def fetch_airlines(conn: sqlite3.Connection) -> list[dict]:
    rows = conn.execute(
        "SELECT id, name, code, logo, tagline FROM airlines ORDER BY rowid;"
    ).fetchall()
    return [dict(r) for r in rows]


def fetch_airports(conn: sqlite3.Connection) -> list[dict]:
    rows = conn.execute(
        "SELECT code, city, airport FROM airports ORDER BY rowid;"
    ).fetchall()
    return [dict(r) for r in rows]


def fetch_flights(conn: sqlite3.Connection, flight_id: str | None = None) -> list[dict]:
    sql = """
        SELECT id, airline_id, flight_number, origin_code, origin_city,
               destination_code, destination_city, departure_date, departure_time,
               arrival_time, duration_minutes, trip_type, stops, stop_label, aircraft
        FROM flights
    """
    params: tuple = ()
    if flight_id is not None:
        sql += " WHERE id = ?"
        params = (flight_id,)
    sql += " ORDER BY id;"

    flight_rows = conn.execute(sql, params).fetchall()
    if not flight_rows:
        return []

    services_by_flight: dict[str, list[str]] = {}
    for s in conn.execute(
        "SELECT flight_id, service_name FROM flight_services ORDER BY sort_order, id;"
    ).fetchall():
        services_by_flight.setdefault(s["flight_id"], []).append(s["service_name"])

    benefits_by_fare: dict[int, list[str]] = {}
    for b in conn.execute(
        "SELECT fare_id, benefit FROM flight_fare_benefits ORDER BY sort_order, id;"
    ).fetchall():
        benefits_by_fare.setdefault(b["fare_id"], []).append(b["benefit"])

    fares_by_flight: dict[str, dict] = {}
    for fare in conn.execute(
        "SELECT id, flight_id, cabin_class, name, subtitle, price FROM flight_fares ORDER BY id;"
    ).fetchall():
        fares_by_flight.setdefault(fare["flight_id"], {})[fare["cabin_class"]] = {
            "name": fare["name"],
            "subtitle": fare["subtitle"],
            "price": fare["price"],
            "benefits": benefits_by_fare.get(fare["id"], []),
        }

    result = []
    for f in flight_rows:
        fid = f["id"]
        result.append(
            {
                "id": fid,
                "airlineId": f["airline_id"],
                "flightNumber": f["flight_number"],
                "originCode": f["origin_code"],
                "originCity": f["origin_city"],
                "destinationCode": f["destination_code"],
                "destinationCity": f["destination_city"],
                "departureDate": f["departure_date"],
                "departureTime": f["departure_time"],
                "arrivalTime": f["arrival_time"],
                "durationMinutes": f["duration_minutes"],
                "tripType": f["trip_type"],
                "stops": f["stops"],
                "stopLabel": f["stop_label"],
                "aircraft": f["aircraft"],
                "services": services_by_flight.get(fid, []),
                "fares": fares_by_flight.get(fid, {}),
            }
        )
    return result


def fetch_tours(conn: sqlite3.Connection, tour_id: str | None = None) -> list[dict]:
    sql = """
        SELECT id, title, thumbnail, travel_agency, airline_id, aircraft,
               origin_city, destination_city, departure_date, departure_time,
               flight_duration, duration_label, days_count, nights_count,
               price, featured
        FROM tours
    """
    params: tuple = ()
    if tour_id is not None:
        sql += " WHERE id = ?"
        params = (tour_id,)
    sql += " ORDER BY id;"

    tour_rows = conn.execute(sql, params).fetchall()
    if not tour_rows:
        return []

    services_by_tour: dict[str, list[str]] = {}
    for s in conn.execute(
        "SELECT tour_id, service_name FROM tour_services ORDER BY sort_order, id;"
    ).fetchall():
        services_by_tour.setdefault(s["tour_id"], []).append(s["service_name"])

    activities_by_day: dict[int, list[str]] = {}
    for act in conn.execute(
        "SELECT itinerary_day_id, activity FROM tour_itinerary_activities ORDER BY sort_order, id;"
    ).fetchall():
        activities_by_day.setdefault(act["itinerary_day_id"], []).append(act["activity"])

    itinerary_by_tour: dict[str, list[dict]] = {}
    for day in conn.execute(
        "SELECT id, tour_id, day_number, title FROM tour_itinerary_days ORDER BY day_number, id;"
    ).fetchall():
        itinerary_by_tour.setdefault(day["tour_id"], []).append(
            {
                "day": day["day_number"],
                "title": day["title"],
                "activities": activities_by_day.get(day["id"], []),
            }
        )

    result = []
    for t in tour_rows:
        tid = t["id"]
        result.append(
            {
                "id": tid,
                "title": t["title"],
                "thumbnail": t["thumbnail"],
                "travelAgency": t["travel_agency"],
                "airlineId": t["airline_id"],
                "aircraft": t["aircraft"],
                "originCity": t["origin_city"],
                "destinationCity": t["destination_city"],
                "departureDate": t["departure_date"],
                "departureTime": t["departure_time"],
                "flightDuration": t["flight_duration"],
                "durationLabel": t["duration_label"],
                "daysCount": t["days_count"],
                "nightsCount": t["nights_count"],
                "price": t["price"],
                "featured": bool(t["featured"]),
                "services": services_by_tour.get(tid, []),
                "itinerary": itinerary_by_tour.get(tid, []),
            }
        )
    return result


def fetch_bookings(conn: sqlite3.Connection) -> list[dict]:
    booking_rows = conn.execute(
        """
        SELECT id, booking_code, customer_name, customer_phone, customer_email,
               total_passengers, total_amount, status, created_at
        FROM bookings
        ORDER BY id DESC;
        """
    ).fetchall()

    items_by_booking: dict[int, list[dict]] = {}
    for item in conn.execute(
        """
        SELECT booking_id, cart_item_id, item_type, item_id, title, subtitle,
               departure_date, unit_price, quantity, cabin_class, aircraft, airline_name
        FROM booking_items
        ORDER BY id;
        """
    ).fetchall():
        items_by_booking.setdefault(item["booking_id"], []).append(
            {
                "cartItemId": item["cart_item_id"],
                "type": item["item_type"],
                "itemId": item["item_id"],
                "title": item["title"],
                "subtitle": item["subtitle"],
                "departureDate": item["departure_date"],
                "unitPrice": item["unit_price"],
                "quantity": item["quantity"],
                "cabinClass": item["cabin_class"],
                "aircraft": item["aircraft"],
                "airlineName": item["airline_name"],
            }
        )

    return [
        {
            "id": b["id"],
            "bookingCode": b["booking_code"],
            "customerName": b["customer_name"],
            "customerPhone": b["customer_phone"],
            "customerEmail": b["customer_email"],
            "totalPassengers": b["total_passengers"],
            "totalAmount": b["total_amount"],
            "status": b["status"],
            "createdAt": b["created_at"],
            "items": items_by_booking.get(b["id"], []),
        }
        for b in booking_rows
    ]


def create_booking(conn: sqlite3.Connection, payload: dict) -> dict:
    customer_name = str(payload.get("customerName", "")).strip()
    customer_phone = str(payload.get("customerPhone", "")).strip()
    customer_email = str(payload.get("customerEmail", "")).strip()
    raw_items = payload.get("items") or []

    if not customer_name or not customer_phone or not customer_email:
        raise ValueError("Vui lòng nhập đầy đủ họ tên, số điện thoại và email.")
    if not isinstance(raw_items, list) or len(raw_items) == 0:
        raise ValueError("Giỏ hàng trống, không thể tạo đơn đặt chỗ.")

    # Generate unique booking code
    booking_code = ""
    for _ in range(10):
        candidate = f"VNA-{random.randint(100000, 999999)}"
        exists = conn.execute(
            "SELECT 1 FROM bookings WHERE booking_code = ?;", (candidate,)
        ).fetchone()
        if not exists:
            booking_code = candidate
            break
    if not booking_code:
        raise RuntimeError("Không thể tạo mã đặt chỗ duy nhất.")

    normalized_items = []
    total_passengers = 0
    total_amount = 0

    for item in raw_items:
        item_type = item.get("type")
        item_id = str(item.get("itemId", "")).strip()
        qty = int(item.get("quantity") or 1)
        if qty <= 0 or item_type not in ("flight", "tour") or not item_id:
            raise ValueError("Dữ liệu mục đặt chỗ không hợp lệ.")

        meta = item.get("meta") or {}
        cabin_class = meta.get("cabinClass") or item.get("cabinClass")

        # Lấy giá hiện hành từ database nếu tìm thấy bản ghi tương ứng
        unit_price = int(item.get("unitPrice") or 0)
        if item_type == "tour":
            row = conn.execute(
                "SELECT price FROM tours WHERE id = ?;", (item_id,)
            ).fetchone()
            if row:
                unit_price = int(row["price"])
        elif item_type == "flight" and cabin_class in ("economy", "business"):
            row = conn.execute(
                "SELECT price FROM flight_fares WHERE flight_id = ? AND cabin_class = ?;",
                (item_id, cabin_class),
            ).fetchone()
            if row:
                unit_price = int(row["price"])

        total_passengers += qty
        total_amount += unit_price * qty
        normalized_items.append(
            {
                "cart_item_id": str(item.get("cartItemId") or item_id),
                "item_type": item_type,
                "item_id": item_id,
                "title": str(item.get("title", "")),
                "subtitle": str(item.get("subtitle", "")),
                "departure_date": str(item.get("departureDate", "")),
                "unit_price": unit_price,
                "quantity": qty,
                "cabin_class": cabin_class,
                "aircraft": meta.get("aircraft") or item.get("aircraft"),
                "airline_name": meta.get("airlineName") or item.get("airlineName"),
            }
        )

    with conn:
        cur = conn.execute(
            """
            INSERT INTO bookings (
                booking_code, customer_name, customer_phone, customer_email,
                total_passengers, total_amount, status
            )
            VALUES (?, ?, ?, ?, ?, ?, 'confirmed');
            """,
            (
                booking_code,
                customer_name,
                customer_phone,
                customer_email,
                total_passengers,
                total_amount,
            ),
        )
        booking_id = cur.lastrowid

        for it in normalized_items:
            conn.execute(
                """
                INSERT INTO booking_items (
                    booking_id, cart_item_id, item_type, item_id, title, subtitle,
                    departure_date, unit_price, quantity, cabin_class, aircraft, airline_name
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);
                """,
                (
                    booking_id,
                    it["cart_item_id"],
                    it["item_type"],
                    it["item_id"],
                    it["title"],
                    it["subtitle"],
                    it["departure_date"],
                    it["unit_price"],
                    it["quantity"],
                    it["cabin_class"],
                    it["aircraft"],
                    it["airline_name"],
                ),
            )

    return {
        "bookingCode": booking_code,
        "totalPassengers": total_passengers,
        "totalAmount": total_amount,
    }


class VnaRequestHandler(SimpleHTTPRequestHandler):
    """Phục vụ file tĩnh và các endpoint REST API từ SQLite."""

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT_DIR), **kwargs)

    def end_headers(self):
        if self.path.startswith("/api/"):
            self.send_header("Cache-Control", "no-store, no-cache, must-revalidate")
        super().end_headers()

    def send_json(self, status_code: int, data: dict) -> None:
        body = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self) -> None:
        parsed = urlparse(self.path)
        path = parsed.path

        if not path.startswith("/api/"):
            # Ngăn truy cập trực tiếp file database hoặc thông tin cấu hình nhạy cảm qua HTTP
            if path.startswith("/database/") or path.startswith("/supabase/") or path == "/server.py":
                self.send_error(403, "Forbidden")
                return
            super().do_GET()
            return

        conn = get_db_connection()
        try:
            if path == "/api/health":
                self.send_json(200, {"status": "ok", "database": str(DB_PATH.name)})
            elif path == "/api/bootstrap":
                self.send_json(
                    200,
                    {
                        "airlines": fetch_airlines(conn),
                        "airports": fetch_airports(conn),
                        "flights": fetch_flights(conn),
                        "tours": fetch_tours(conn),
                    },
                )
            elif path == "/api/airlines":
                self.send_json(
                    200,
                    {
                        "airlines": fetch_airlines(conn),
                        "airports": fetch_airports(conn),
                    },
                )
            elif path == "/api/flights":
                self.send_json(200, {"flights": fetch_flights(conn)})
            elif path.startswith("/api/flights/"):
                flight_id = unquote(path[len("/api/flights/") :]).strip("/")
                items = fetch_flights(conn, flight_id=flight_id)
                if not items:
                    self.send_json(404, {"error": "Flight not found"})
                else:
                    self.send_json(200, {"flight": items[0]})
            elif path == "/api/tours":
                self.send_json(200, {"tours": fetch_tours(conn)})
            elif path.startswith("/api/tours/"):
                tour_id = unquote(path[len("/api/tours/") :]).strip("/")
                items = fetch_tours(conn, tour_id=tour_id)
                if not items:
                    self.send_json(404, {"error": "Tour not found"})
                else:
                    self.send_json(200, {"tour": items[0]})
            elif path == "/api/bookings":
                self.send_json(200, {"bookings": fetch_bookings(conn)})
            else:
                self.send_json(404, {"error": "Endpoint not found"})
        except Exception as exc:
            self.send_json(500, {"error": str(exc)})
        finally:
            conn.close()

    def do_POST(self) -> None:
        parsed = urlparse(self.path)
        if parsed.path != "/api/bookings":
            self.send_json(404, {"error": "Endpoint not found"})
            return

        content_length = int(self.headers.get("Content-Length") or 0)
        raw_body = self.rfile.read(content_length) if content_length > 0 else b"{}"
        try:
            payload = json.loads(raw_body.decode("utf-8"))
        except json.JSONDecodeError:
            self.send_json(400, {"error": "Invalid JSON body"})
            return

        conn = get_db_connection()
        try:
            created = create_booking(conn, payload)
            self.send_json(201, created)
        except ValueError as exc:
            self.send_json(400, {"error": str(exc)})
        except Exception as exc:
            self.send_json(500, {"error": str(exc)})
        finally:
            conn.close()


def main() -> None:
    port = int(os.environ.get("PORT", "8000"))
    server = ThreadingHTTPServer(("127.0.0.1", port), VnaRequestHandler)
    print(f"Vietnam Airlines server running at http://127.0.0.1:{port}")
    print(f"Using SQLite database: {DB_PATH}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()

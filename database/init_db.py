"""Khởi tạo và nạp dữ liệu mẫu cho SQLite database (database/vna_travel.db)."""

from pathlib import Path
import sqlite3

BASE_DIR = Path(__file__).resolve().parent
DB_PATH = BASE_DIR / "vna_travel.db"
SCHEMA_PATH = BASE_DIR / "schema.sql"
SEED_PATH = BASE_DIR / "seed.sql"


def init_database(
    db_path: Path = DB_PATH,
    schema_path: Path = SCHEMA_PATH,
    seed_path: Path = SEED_PATH,
) -> None:
    """Xóa database cũ (nếu có), tạo schema và nạp dữ liệu từ schema.sql & seed.sql."""
    if db_path.exists():
        db_path.unlink()

    schema_sql = schema_path.read_text(encoding="utf-8")
    seed_sql = seed_path.read_text(encoding="utf-8")

    conn = sqlite3.connect(db_path)
    try:
        conn.execute("PRAGMA foreign_keys = ON;")
        conn.executescript(schema_sql)
        conn.executescript(seed_sql)

        fk_violations = conn.execute("PRAGMA foreign_key_check;").fetchall()
        if fk_violations:
            raise RuntimeError(f"Foreign key violations detected: {fk_violations}")

        tables = [
            "airlines",
            "airports",
            "flights",
            "flight_services",
            "flight_fares",
            "flight_fare_benefits",
            "tours",
            "tour_services",
            "tour_itinerary_days",
            "tour_itinerary_activities",
            "bookings",
            "booking_items",
        ]
        print(f"Database created: {db_path}")
        for table in tables:
            count = conn.execute(f"SELECT COUNT(*) FROM {table};").fetchone()[0]
            print(f"  - {table}: {count} rows")
    finally:
        conn.close()


if __name__ == "__main__":
    init_database()

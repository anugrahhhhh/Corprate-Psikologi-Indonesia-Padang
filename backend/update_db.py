from app import create_app
from app.extensions import db
from sqlalchemy import text

app = create_app()
with app.app_context():
    try:
        db.session.execute(text("ALTER TABLE articles ADD COLUMN source_url VARCHAR(500) NULL AFTER psychologist_validator"))
        db.session.commit()
        print("[OK] Successfully added source_url column to articles table!")
    except Exception as e:
        db.session.rollback()
        if "Duplicate column name" in str(e):
            print("[OK] Column source_url already exists in articles table.")
        else:
            print(f"[ERROR] {e}")

    try:
        db.session.execute(text("ALTER TABLE services ADD COLUMN duration_minutes INT NOT NULL DEFAULT 60"))
        db.session.commit()
        print("[OK] Successfully added duration_minutes column to services table!")
    except Exception as e:
        db.session.rollback()
        if "Duplicate column name" in str(e):
            print("[OK] Column duration_minutes already exists in services table.")
        else:
            print(f"[ERROR] {e}")

    try:
        db.session.execute(text("ALTER TABLE services ADD COLUMN price FLOAT NOT NULL DEFAULT 0"))
        db.session.commit()
        print("[OK] Successfully added price column to services table!")
    except Exception as e:
        db.session.rollback()
        if "Duplicate column name" in str(e):
            print("[OK] Column price already exists in services table.")
        else:
            print(f"[ERROR] {e}")

    try:
        db.session.execute(text("ALTER TABLE services ADD COLUMN is_active BOOLEAN DEFAULT 1"))
        db.session.commit()
        print("[OK] Successfully added is_active column to services table!")
    except Exception as e:
        db.session.rollback()
        if "Duplicate column name" in str(e):
            print("[OK] Column is_active already exists in services table.")
        else:
            print(f"[ERROR] {e}")

    try:
        db.session.execute(text("ALTER TABLE services ADD COLUMN created_at DATETIME DEFAULT CURRENT_TIMESTAMP"))
        db.session.commit()
        print("[OK] Successfully added created_at column to services table!")
    except Exception as e:
        db.session.rollback()
        if "Duplicate column name" in str(e):
            print("[OK] Column created_at already exists in services table.")
        else:
            print(f"[ERROR] {e}")

    columns_to_add = [
        ("schedule_id", "VARCHAR(36)"),
        ("total_price", "FLOAT"),
        ("dp_amount", "FLOAT"),
        ("remaining_amount", "FLOAT"),
        ("cancellation_reason", "TEXT"),
        ("dp_deadline", "DATETIME"),
        ("payment_deadline", "DATETIME"),
        ("cancelled_at", "DATETIME"),
        ("completed_at", "DATETIME"),
    ]
    
    for col_name, col_type in columns_to_add:
        try:
            db.session.execute(text(f"ALTER TABLE bookings ADD COLUMN {col_name} {col_type}"))
            db.session.commit()
            print(f"[OK] Successfully added {col_name} column to bookings table!")
        except Exception as e:
            db.session.rollback()
            if "Duplicate column name" in str(e):
                print(f"[OK] Column {col_name} already exists in bookings table.")
            else:
                print(f"[ERROR] {col_name}: {e}")

    try:
        db.session.execute(text("ALTER TABLE bookings MODIFY COLUMN status VARCHAR(50)"))
        db.session.commit()
        print("[OK] Modified status column to VARCHAR(50)")
    except Exception as e:
        db.session.rollback()
        print(f"[ERROR] status column: {e}")

    extra_columns = [
        "psychologist_id",
        "booking_date", 
        "booking_time"
    ]
    
    for col in extra_columns:
        try:
            db.session.execute(text(f"ALTER TABLE bookings MODIFY COLUMN {col} VARCHAR(36) DEFAULT NULL"))
            db.session.commit()
            print(f"[OK] Modified {col} column to allow NULL default")
        except Exception as e:
            db.session.rollback()
            if "check that column exists" in str(e).lower() or "unknown column" in str(e).lower():
                print(f"[OK] Column {col} not in bookings table")
            else:
                print(f"[ERROR] {col}: {e}")

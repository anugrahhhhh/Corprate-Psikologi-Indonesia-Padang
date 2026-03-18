from app import create_app
from app.extensions import db
from sqlalchemy import text

app = create_app()
with app.app_context():
    try:
        with db.engine.connect() as conn:
            # Check midtrans_order_id
            result = conn.execute(text("SHOW COLUMNS FROM bookings LIKE 'midtrans_order_id'"))
            if not result.fetchone():
                print("Adding midtrans_order_id column...")
                conn.execute(text("ALTER TABLE bookings ADD COLUMN midtrans_order_id VARCHAR(100) NULL UNIQUE"))
                conn.commit()
                print("Added midtrans_order_id.")
            else:
                print("midtrans_order_id already exists.")
    except Exception as e:
        print(f"Error: {str(e)}")

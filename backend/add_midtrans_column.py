from app import create_app
from app.extensions import db
from sqlalchemy import text

app = create_app()
with app.app_context():
    try:
        # Check if column exists
        with db.engine.connect() as conn:
            result = conn.execute(text("SHOW COLUMNS FROM bookings LIKE 'midtrans_token'"))
            column_exists = result.fetchone() is not None
            
            if not column_exists:
                print("Adding midtrans_token column to bookings table...")
                conn.execute(text("ALTER TABLE bookings ADD COLUMN midtrans_token VARCHAR(255) NULL"))
                conn.commit()
                print("Column added successfully.")
            else:
                print("Column midtrans_token already exists.")
    except Exception as e:
        print(f"Error: {str(e)}")

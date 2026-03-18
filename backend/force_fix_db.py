from app import create_app
from app.extensions import db
from sqlalchemy import text

app = create_app()
with app.app_context():
    try:
        with db.engine.connect() as conn:
            print("Force adding midtrans_token...")
            conn.execute(text("ALTER TABLE bookings ADD COLUMN midtrans_token VARCHAR(255) NULL"))
            conn.commit()
            print("Successfully added midtrans_token.")
    except Exception as e:
        print(f"Error adding midtrans_token: {str(e)}")

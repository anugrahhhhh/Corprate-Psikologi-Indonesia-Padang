from app import create_app
from app.extensions import db
from sqlalchemy import text

app = create_app()
with app.app_context():
    try:
        with db.engine.connect() as conn:
            result = conn.execute(text("SHOW COLUMNS FROM bookings"))
            columns = [row[0] for row in result.fetchall()]
            print(f"Columns in bookings table: {columns}")
    except Exception as e:
        print(f"Error: {str(e)}")

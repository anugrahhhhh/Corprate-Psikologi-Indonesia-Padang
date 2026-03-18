from app import create_app
from app.extensions import db
from sqlalchemy import text

app = create_app()
with app.app_context():
    try:
        with db.engine.connect() as conn:
            result = conn.execute(text("SELECT * FROM bookings"))
            rows = result.fetchall()
            print(f"Total bookings: {len(rows)}")
            for row in rows:
                print(row)
            
            result = conn.execute(text("SELECT id, psychologist_id FROM service_schedules"))
            schedules = result.fetchall()
            print(f"Schedules: {schedules}")
    except Exception as e:
        print(f"Error: {str(e)}")

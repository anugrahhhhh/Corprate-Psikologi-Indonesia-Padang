from app import create_app
from app.extensions import db
from sqlalchemy import text

app = create_app()
with app.app_context():
    try:
        with db.engine.connect() as conn:
            result = conn.execute(text("SELECT id, psychologist_id, day_of_week, specific_date, start_time FROM service_schedules"))
            schedules = result.fetchall()
            print(f"Schedules Details: {schedules}")
    except Exception as e:
        print(f"Error: {str(e)}")

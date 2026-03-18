
import sys
import os
sys.path.append('.')
from app import create_app
from app.models.booking import ServiceSchedule
from app.extensions import db
from sqlalchemy import text

app = create_app()
with app.app_context():
    # Use raw SQL to see exactly what's in the DB
    result = db.session.execute(text("SELECT id, day_of_week, specific_date, start_time, end_time FROM service_schedules")).fetchall()
    print("Raw service_schedules data:")
    for row in result:
        print(f"Row: {row}")

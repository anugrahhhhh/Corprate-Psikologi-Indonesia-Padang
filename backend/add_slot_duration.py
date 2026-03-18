#!/usr/bin/env python
from app import create_app
from app.extensions import db
from sqlalchemy import text

app = create_app()

with app.app_context():
    try:
        db.session.execute(text("ALTER TABLE service_schedules ADD COLUMN slot_duration INT DEFAULT 60"))
        db.session.commit()
        print("Added slot_duration column to service_schedules table")
    except Exception as e:
        print(f"Error adding column: {e}")
        db.session.rollback()
